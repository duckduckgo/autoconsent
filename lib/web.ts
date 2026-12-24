import { MessageSender, AutoCMP, RuleBundle, Config, ConsentState } from './types';
import { AutoConsentCMPRule, SUPPORTED_RULE_STEP_VERSION } from './rules';
import { BackgroundMessage, InitMessage } from './messages';
import { evalState, resolveEval } from './eval-handler';
import { getRandomID } from './random';
import { dynamicCMPs } from './cmps/all';
import { AutoConsentCMP, AutoConsentHeuristicCMP } from './cmps/base';
import { DomActions } from './dom-actions';
import { isTopFrame, normalizeConfig, scheduleWhenIdle, yieldToMain } from './utils';
import { checkHeuristicPatterns } from './heuristic-classify';
import { decodeRules } from './encoding';

// Re-export types and functions for external use
export { snippets as evalSnippets } from './eval-snippets';
export { filterCompactRules, encodeRules, decodeRules } from './encoding';
export type { CompactRuleStep, CompactCMPRuleStep, CompactCMPRule, CompactCMPRuleset, IndexedCMPRuleset } from './encoding';
export type { ConsentState, Config, RuleBundle } from './types';
export type * from './rules';
export type * from './messages';

export function filterCMPs(rules: AutoCMP[], config: Config) {
    return rules.filter((cmp) => {
        return (
            (!config.disabledCmps || !config.disabledCmps.includes(cmp.name)) && // CMP is not disabled
            (config.enableCosmeticRules || !cmp.isCosmetic) && // CMP is not cosmetic or cosmetic rules are enabled
            (config.enableGeneratedRules || !cmp.name.startsWith('auto_')) // CMP is not generated or generated rules are enabled
        );
    });
}

/**
 * How long a batch of detectCmp checks, started at `start`, blocked the page, in ms.
 * Calling a check runs its first step right away, but its later steps (such as an `any`'s other branches) run as microtasks
 * in the same task, so timing the call alone would miss them. The batch blocks the page until the last check that settles
 * before the next task starts. Checks still waiting on a timer or an eval by then don't count.
 */
async function timeBatch(cmpDetections: Promise<void>[], start: number): Promise<number> {
    let end = performance.now(); // the first step in every CMP detection is already done synchronously by now
    for (const check of cmpDetections) {
        check.then(() => {
            // after every CMP, update the end mark
            // these will trigger in the same macrotask unless the steps contain evals or timers, see below
            end = performance.now();
        });
    }
    await yieldToMain(); // this will queue a new macrotask, but microtasks including the checks above will finish before the other scripts kick in
    // after the await, we're now in the next macrotask: there might still be checks pending evals or waits, but we won't count them towards this batch
    return end - start;
}

export default class AutoConsent {
    id = getRandomID();
    rules: AutoCMP[] = [];
    #config?: Config;
    foundCmp?: AutoCMP;
    state: ConsentState = {
        lifecycle: 'loading',
        prehideOn: false,
        findCmpAttempts: 0,
        detectedCmps: [],
        detectedPopups: [],
        heuristicPatterns: [],
        heuristicSnippets: [],
        selfTest: null,
        clicks: 0,
        startTime: 0,
        endTime: 0,
    };
    domActions: DomActions;
    sendContentMessage: MessageSender;
    protected focusedElement?: HTMLElement;
    fundingChoicesCheck?: Promise<void>; // the background check started after the first successful opt-out

    constructor(
        sendContentMessage: MessageSender,
        config: Partial<Config> | null = null,
        declarativeRules: RuleBundle | null = null,
        defaults: Record<string, unknown> | null = null,
    ) {
        evalState.sendContentMessage = sendContentMessage;
        this.sendContentMessage = sendContentMessage;
        this.rules = [];

        this.updateState({ lifecycle: 'loading' });

        this.addDynamicRules();
        if (config) {
            this.initialize(config, declarativeRules, defaults);
        } else {
            if (declarativeRules) {
                this.parseDeclarativeRules(declarativeRules);
            }
            const initMsg: InitMessage = {
                type: 'init',
                url: window.location.href,
            };
            sendContentMessage(initMsg);
            this.updateState({ lifecycle: 'waitingForInitResponse' });
        }
        this.domActions = new DomActions(this);
    }

    get config() {
        if (!this.#config) {
            throw new Error('AutoConsent is not initialized yet');
        }
        return this.#config;
    }

    initialize(config: Partial<Config>, declarativeRules: RuleBundle | null, defaults: Record<string, unknown> | null = null) {
        const normalizedConfig = normalizeConfig(config, defaults);
        normalizedConfig.logs.lifecycle && console.log('autoconsent init', window.location.href);
        this.#config = normalizedConfig;
        if (!normalizedConfig.enabled) {
            normalizedConfig.logs.lifecycle && console.log('autoconsent is disabled');
            return;
        }

        if (declarativeRules) {
            this.parseDeclarativeRules(declarativeRules);
        }

        this.rules = filterCMPs(this.rules, normalizedConfig);

        if (this.shouldPrehide) {
            if (document.documentElement) {
                this.prehideElements(); // prehide as early as possible to prevent flickering
            } else {
                // we're injected really early
                const delayedPrehide = () => {
                    window.removeEventListener('DOMContentLoaded', delayedPrehide);
                    this.prehideElements();
                };
                window.addEventListener('DOMContentLoaded', delayedPrehide);
            }
        }

        // start detection
        if (document.readyState === 'loading') {
            const onReady = () => {
                window.removeEventListener('DOMContentLoaded', onReady);
                this.start();
            };
            window.addEventListener('DOMContentLoaded', onReady);
        } else {
            this.start();
        }
        this.updateState({ lifecycle: 'initialized' });
    }

    get shouldPrehide() {
        return this.config.enablePrehide && !this.config.visualTest;
    }

    saveFocus() {
        this.focusedElement = document.activeElement as HTMLElement;
        if (this.focusedElement) {
            this.config.logs.lifecycle && console.log('saving focus', this.focusedElement, location.href);
        }
    }

    restoreFocus() {
        if (this.focusedElement) {
            this.config.logs.lifecycle && console.log('restoring focus', this.focusedElement, location.href);
            try {
                this.focusedElement.focus({ preventScroll: true }); // preventScroll doesn't work on Android https://issues.chromium.org/issues/41453122
            } catch (e) {
                this.config.logs.errors && console.warn('error restoring focus', e);
            }
            this.focusedElement = undefined;
        }
    }

    addDynamicRules() {
        dynamicCMPs.forEach((Cmp) => {
            this.rules.push(new Cmp(this));
        });
    }

    parseDeclarativeRules(declarativeRules: RuleBundle) {
        const perfEnabled = this.#config?.performanceLoggingEnabled;
        perfEnabled && performance.mark('parseDeclarativeRulesStart');

        if (declarativeRules.autoconsent) {
            declarativeRules.autoconsent.forEach((ruleset) => {
                this.addDeclarativeCMP(ruleset);
            });
        }

        if (declarativeRules.compact) {
            try {
                const rules = decodeRules(declarativeRules.compact);
                rules.forEach(this.addDeclarativeCMP.bind(this));
            } catch (e) {
                this.#config?.logs.errors && console.error(e);
            }
        }
        perfEnabled && performance.mark('parseDeclarativeRulesEnd');
        perfEnabled && performance.measure('parseDeclarativeRules', 'parseDeclarativeRulesStart', 'parseDeclarativeRulesEnd');
    }

    addDeclarativeCMP(ruleset: AutoConsentCMPRule) {
        // Filter out any rules that need newer step/eval support
        if ((ruleset.minimumRuleStepVersion || 1) <= SUPPORTED_RULE_STEP_VERSION) {
            this.rules.push(new AutoConsentCMP(ruleset, this));
        }
    }

    // start the detection process, possibly with a delay
    start() {
        scheduleWhenIdle(() => this._start());
    }

    async _start() {
        const logsConfig = this.config.logs;
        logsConfig.lifecycle && console.log(`Detecting CMPs on ${window.location.href}`);
        this.updateState({ lifecycle: 'started' });
        const foundCmps = await this.findCmp(this.config.detectRetries);
        this.updateState({ detectedCmps: foundCmps.map((c) => c.name) });
        if (this.config.performanceLoggingEnabled) {
            this.updateState({ performance: this.measurePerformance() });
        }
        if (foundCmps.length === 0) {
            logsConfig.lifecycle && console.log('no CMP found', location.href);
            if (this.shouldPrehide) {
                this.undoPrehide();
            }

            this.updateState({ lifecycle: 'nothingDetected' });
            return false;
        }

        this.updateState({ lifecycle: 'cmpDetected' });

        // we resort to cosmetic rules only if no non-cosmetic rules are found
        const staticCmps: AutoCMP[] = [];
        const cosmeticCmps: AutoCMP[] = [];

        for (const cmp of foundCmps) {
            if (cmp.isCosmetic) {
                cosmeticCmps.push(cmp);
            } else {
                staticCmps.push(cmp);
            }
        }

        let result = false;

        let foundPopups = await this.detectPopups(staticCmps, async (cmp) => {
            result = await this.handlePopup(cmp);
        });
        if (foundPopups.length === 0) {
            foundPopups = await this.detectPopups(cosmeticCmps, async (cmp) => {
                result = await this.handlePopup(cmp);
            });
        }

        if (foundPopups.length === 0) {
            logsConfig.lifecycle && console.log('no popup found');
            if (this.shouldPrehide) {
                this.undoPrehide();
            }
            return false;
        }

        if (foundPopups.length > 1) {
            const errorDetails = {
                msg: `Found multiple CMPs, check the detection rules.`,
                cmps: foundPopups.map((cmp) => cmp.name),
            };
            logsConfig.errors && console.warn(errorDetails.msg, errorDetails.cmps);
            this.sendContentMessage({
                type: 'autoconsentError',
                details: errorDetails,
            });
        }

        return result;
    }

    async findCmp(retries: number): Promise<AutoCMP[]> {
        const logsConfig = this.config.logs;
        this.updateState({ findCmpAttempts: this.state.findCmpAttempts + 1 });
        const foundCMPs: AutoCMP[] = [];
        const isTop = isTopFrame();

        // refilter relevant rules for this context
        const siteSpecificRules: AutoCMP[] = [];
        const genericRules: AutoCMP[] = [];
        this.rules.forEach((cmp) => {
            // first filter out rules that don't run in this frame-type.
            if (cmp.checkFrameContext(isTop)) {
                // Pull out any rule that has a urlPattern that matches here to be prioritized.
                const isSiteSpecific = !!cmp.runContext.urlPattern;
                if (cmp.hasMatchingUrlPattern()) {
                    siteSpecificRules.push(cmp);
                } else if (!isSiteSpecific) {
                    genericRules.push(cmp);
                }
            }
        });
        // heuristic CMP is only run in the top frame and only if heuristic action is enabled and retries is odd
        const heuristicEnabled = isTop && this.config.heuristicMode !== 'off';
        const heuristicRules =
            heuristicEnabled && this.state.findCmpAttempts % 2 === 0 ? [new AutoConsentHeuristicCMP(this, this.config.heuristicMode)] : [];

        const rulesPriorityStages: [string, AutoCMP[]][] = [
            ['site-specific', siteSpecificRules],
            ['generic', genericRules],
            ['heuristic', heuristicRules],
        ];
        const runDetectCmp = async (cmp: AutoCMP) => {
            try {
                const result = await cmp.detectCmp();
                if (result) {
                    logsConfig.lifecycle && console.log(`Found CMP: ${cmp.name} ${window.location.href}`);
                    this.sendContentMessage({
                        type: 'cmpDetected',
                        url: location.href,
                        cmp: cmp.name,
                    }); // notify the browser
                    foundCMPs.push(cmp);
                }
            } catch (e) {
                logsConfig.errors && console.warn(`error detecting ${cmp.name}`, e);
            }
        };

        const mutationObserver = this.domActions.waitForMutation('html');
        mutationObserver.catch(() => {}); // ensure promise rejection is caught

        for (const [stageName, ruleGroup] of rulesPriorityStages) {
            logsConfig.lifecycle &&
                ruleGroup.length > 0 &&
                console.log(
                    `Trying ${stageName} rules`,
                    ruleGroup.map((r) => r.name),
                );
            this.config.performanceLoggingEnabled && performance.mark(`findCmpStage_${stageName}`);
            if (stageName === 'generic') {
                await this.runGenericStage(stageName, ruleGroup, runDetectCmp);
            } else {
                // site-specific rules are few, and the heuristic CMP keeps its own time budget
                await Promise.all(ruleGroup.map(runDetectCmp));
            }
            this.config.performanceLoggingEnabled && performance.mark(`findCmpStageEnd_${stageName}`);
            this.config.performanceLoggingEnabled &&
                performance.measure(`findCmp_${stageName}`, `findCmpStage_${stageName}`, `findCmpStageEnd_${stageName}`);

            // exit early if we already found a CMP
            if (foundCMPs.length > 0) {
                break;
            }
        }

        this.detectHeuristics(); // run heuristics after trying rules

        if (foundCMPs.length === 0 && retries > 0) {
            // if we didn't find a CMP, try again
            // We wait 500ms, and also for some kind of dom mutation to happen before
            // rerunning the findCmp check
            const waitFor: Promise<boolean>[] = [this.domActions.wait(500)];
            // a skipped heuristic has not seen the current DOM yet, so the next attempt must not wait for another mutation
            const heuristicSkipped = heuristicEnabled && heuristicRules.length === 0;
            if (this.state.findCmpAttempts > 1 && !heuristicSkipped) {
                waitFor.push(mutationObserver);
            }
            try {
                await Promise.all(waitFor);
            } catch (e) {
                // timeout waiting for mutation - break out of detection
                return [];
            }

            return this.findCmp(retries - 1);
        }

        return foundCMPs;
    }

    /**
     * Run the generic stage's detectCmp checks in batches of config.detectionBatchSize rules, yielding to the event loop
     * between batches, so a large ruleset doesn't block the page in one long task. Checks in a batch start together and are
     * not awaited, so a check that waits on a timer or an eval doesn't hold up later batches. In a hidden document, where
     * timers are throttled, there is no pause. With detectionBatchSize 0, every check starts at once, in one task.
     */
    async runGenericStage(stageName: string, ruleGroup: AutoCMP[], runDetectCmp: (cmp: AutoCMP) => Promise<void>) {
        const batchSize = this.config.detectionBatchSize > 0 ? this.config.detectionBatchSize : ruleGroup.length;
        const stageStart = performance.now();
        const checks: Promise<void>[] = [];
        const batchTimes: Promise<number>[] = [];
        for (let i = 0; i < ruleGroup.length; i += batchSize) {
            if (i > 0 && document.visibilityState !== 'hidden') {
                await yieldToMain();
            }
            const batchStart = performance.now();
            const batch = ruleGroup.slice(i, i + batchSize).map(runDetectCmp);
            checks.push(...batch);
            this.config.performanceLoggingEnabled && batchTimes.push(timeBatch(batch, batchStart));
        }
        await Promise.all(checks);
        if (this.config.performanceLoggingEnabled) {
            const longestBatch = Math.max(0, ...(await Promise.all(batchTimes)));
            performance.measure(`findCmpBlocking_${stageName}`, { start: stageStart, duration: longestBatch });
        }
    }

    detectHeuristics() {
        if (this.config.enableHeuristicDetection) {
            this.config.performanceLoggingEnabled && performance.mark('detectHeuristicsStart');
            const { patterns, snippets } = checkHeuristicPatterns(document.documentElement?.innerText || '', 'page');
            if (
                patterns.length > 0 &&
                (patterns.length !== this.state.heuristicPatterns.length || this.state.heuristicPatterns.some((p, i) => p !== patterns[i]))
            ) {
                this.config.logs.lifecycle && console.log('Heuristic patterns found', patterns, snippets);
                this.updateState({ heuristicPatterns: patterns, heuristicSnippets: snippets }); // we don't care about previously found patterns
            }
            this.config.performanceLoggingEnabled && performance.mark('detectHeuristicsEnd');
            this.config.performanceLoggingEnabled &&
                performance.measure('detectHeuristics', 'detectHeuristicsStart', 'detectHeuristicsEnd');
        }
    }

    /**
     * Detect if a CMP has a popup open. Fullfils with the CMP if a popup is open, otherwise rejects.
     */
    async detectPopup(cmp: AutoCMP): Promise<AutoCMP> {
        const isOpen = await this.waitForPopup(cmp).catch((error) => {
            this.config.logs.errors && console.warn(`error waiting for a popup for ${cmp.name}`, error);
            return false;
        });

        if (isOpen) {
            this.updateState({ detectedPopups: this.state.detectedPopups.concat([cmp.name]) });
            this.sendContentMessage({
                type: 'popupFound',
                cmp: cmp.name,
                url: location.href,
            }); // notify the browser
            return cmp;
        }
        throw new Error('Popup is not shown');
    }

    /**
     * Detect if any of the CMPs has a popup open. Returns a list of CMPs with open popups.
     */
    async detectPopups(cmps: AutoCMP[], onFirstPopupAppears: (cmp: AutoCMP) => Promise<unknown>) {
        const tasks = cmps.map((cmp) => this.detectPopup(cmp));

        await Promise.any(tasks)
            .then((cmp) => {
                this.detectHeuristics();
                onFirstPopupAppears(cmp);
            })
            .catch(() => {});

        const results = await Promise.allSettled(tasks);
        const popups: AutoCMP[] = [];

        for (const result of results) {
            if (result.status === 'fulfilled') {
                popups.push(result.value);
            }
        }

        return popups;
    }

    async handlePopup(cmp: AutoCMP): Promise<boolean> {
        this.updateState({ lifecycle: 'openPopupDetected', startTime: Date.now() });
        if (this.shouldPrehide && !this.state.prehideOn) {
            // prehide might have timeouted by this time, apply it again
            this.prehideElements();
        }
        this.foundCmp = cmp;

        if (this.config.autoAction === 'optOut') {
            return await this.doOptOut();
        } else if (this.config.autoAction === 'optIn') {
            return await this.doOptIn();
        } else {
            this.config.logs.lifecycle && console.log('waiting for opt-out signal...', location.href);
            return true;
        }
    }

    async doOptOut(): Promise<boolean> {
        const logsConfig = this.config.logs;
        this.updateState({ lifecycle: 'runningOptOut' });
        this.saveFocus();

        let optOutResult;
        if (!this.foundCmp) {
            logsConfig.errors && console.log('no CMP to opt out');
            optOutResult = false;
        } else {
            logsConfig.lifecycle && console.log(`CMP ${this.foundCmp.name}: opt out on ${window.location.href}`);
            optOutResult = await this.foundCmp.optOut();
            logsConfig.lifecycle && console.log(`${this.foundCmp.name}: opt out result ${optOutResult}`);
        }

        if (this.shouldPrehide) {
            this.undoPrehide();
        }

        this.sendContentMessage({
            type: 'optOutResult',
            cmp: this.foundCmp ? this.foundCmp.name : 'none',
            result: optOutResult,
            scheduleSelfTest: Boolean(this.foundCmp && this.foundCmp.hasSelfTest),
            url: location.href,
        });

        if (optOutResult && this.foundCmp && !this.foundCmp.isIntermediate) {
            this.state.endTime = Date.now();
            logsConfig.lifecycle &&
                console.log(
                    `${this.foundCmp.name}: done in ${this.state.endTime - this.state.startTime}ms with ${this.state.clicks} clicks`,
                );
            this.sendContentMessage({
                type: 'autoconsentDone',
                cmp: this.foundCmp?.name,
                isCosmetic: this.foundCmp?.isCosmetic,
                url: location.href,
                duration: this.state.endTime - this.state.startTime,
                totalClicks: this.state.clicks,
            });
            this.updateState({ lifecycle: 'done' });
        } else {
            this.updateState({ lifecycle: optOutResult ? 'optOutSucceeded' : 'optOutFailed' });
        }

        if (
            optOutResult &&
            this.config.detectMultipleCmps &&
            this.foundCmp &&
            this.foundCmp.name !== 'funding-choices' &&
            isTopFrame() &&
            !this.fundingChoicesCheck
        ) {
            // not awaited, so it delays neither the result nor the focus restore
            this.fundingChoicesCheck = this.optOutFundingChoices(this.foundCmp);
        }

        this.restoreFocus();
        return optOutResult;
    }

    /**
     * Opt out of a Funding Choices dialog left on screen after another CMP's opt-out.
     * It sends no messages, and its result does not change the first CMP's result.
     */
    async optOutFundingChoices(handledCmp: AutoCMP): Promise<void> {
        // Google Funding Choices can show its dialog on top of another CMP's popup, so it is checked after that CMP's opt-out
        const ruleName = 'funding-choices';
        // the dialog can arrive a few seconds after the first opt-out, so poll for 5 s
        const waitAttempts = 11;
        const waitInterval = 500;

        const logsConfig = this.config.logs;
        const fundingChoices = this.rules.find((cmp) => cmp.name === ruleName);
        if (!fundingChoices) {
            return;
        }
        try {
            let isOpen = false;
            for (let attempt = 0; attempt < waitAttempts && !isOpen; attempt++) {
                if (attempt > 0) {
                    await this.domActions.wait(waitInterval);
                }
                isOpen = (await fundingChoices.detectCmp()) && (await fundingChoices.detectPopup());
            }
            if (!isOpen) {
                logsConfig.lifecycle && console.log(`no ${ruleName} popup after ${handledCmp.name} opt-out`);
                return;
            }
            logsConfig.lifecycle && console.log(`CMP ${ruleName}: opt out after ${handledCmp.name} on ${window.location.href}`);
            const result = await fundingChoices.optOut();
            logsConfig.lifecycle && console.log(`${ruleName}: opt out result ${result}`);
        } catch (e) {
            logsConfig.errors && console.warn(`error opting out of ${ruleName}`, e);
        }
    }

    async doOptIn(): Promise<boolean> {
        const logsConfig = this.config.logs;
        this.updateState({ lifecycle: 'runningOptIn' });
        this.saveFocus();

        let optInResult;
        if (!this.foundCmp) {
            logsConfig.errors && console.log('no CMP to opt in');
            optInResult = false;
        } else {
            logsConfig.lifecycle && console.log(`CMP ${this.foundCmp.name}: opt in on ${window.location.href}`);
            optInResult = await this.foundCmp.optIn();
            logsConfig.lifecycle && console.log(`${this.foundCmp.name}: opt in result ${optInResult}`);
        }

        if (this.shouldPrehide) {
            this.undoPrehide();
        }

        this.sendContentMessage({
            type: 'optInResult',
            cmp: this.foundCmp ? this.foundCmp.name : 'none',
            result: optInResult,
            scheduleSelfTest: false, // self-tests are only for opt-out at the moment
            url: location.href,
        });

        if (optInResult && this.foundCmp && !this.foundCmp.isIntermediate) {
            this.state.endTime = Date.now();
            logsConfig.lifecycle &&
                console.log(
                    `${this.foundCmp.name}: done in ${this.state.endTime - this.state.startTime}ms with ${this.state.clicks} clicks`,
                );
            this.sendContentMessage({
                type: 'autoconsentDone',
                cmp: this.foundCmp.name,
                isCosmetic: this.foundCmp.isCosmetic,
                url: location.href,
                duration: this.state.endTime - this.state.startTime,
                totalClicks: this.state.clicks,
            });
            this.updateState({ lifecycle: 'done' });
        } else {
            this.updateState({ lifecycle: optInResult ? 'optInSucceeded' : 'optInFailed' });
        }

        this.restoreFocus();
        return optInResult;
    }

    async doSelfTest(): Promise<boolean> {
        const logsConfig = this.config.logs;
        let selfTestResult;
        if (!this.foundCmp) {
            logsConfig.errors && console.log('no CMP to self test');
            selfTestResult = false;
        } else {
            logsConfig.lifecycle && console.log(`CMP ${this.foundCmp.name}: self-test on ${window.location.href}`);
            selfTestResult = await this.foundCmp.test();
        }

        this.sendContentMessage({
            type: 'selfTestResult',
            cmp: this.foundCmp ? this.foundCmp.name : 'none',
            result: selfTestResult,
            url: location.href,
        });
        this.updateState({ selfTest: selfTestResult });
        return selfTestResult;
    }

    async waitForPopup(cmp: AutoCMP, retries = 10, interval = 500): Promise<boolean> {
        const logsConfig = this.config.logs;
        logsConfig.lifecycle && console.log('checking if popup is open...', cmp.name);

        let mutationObserver: Promise<boolean> | null = null;
        if (this.config.enablePopupMutationObserver) {
            mutationObserver = this.domActions.waitForMutation('html', 10000);
            mutationObserver.catch(() => {});
        }

        const isOpen = await cmp.detectPopup().catch((e) => {
            logsConfig.errors && console.warn(`error detecting popup for ${cmp.name}`, e);
            return false;
        });
        if (!isOpen && retries > 0) {
            if (mutationObserver) {
                try {
                    await Promise.all([this.domActions.wait(interval), mutationObserver]);
                } catch (e) {
                    logsConfig.lifecycle && console.log(cmp.name, 'popup detection timed out waiting for DOM mutation');
                }
            } else {
                await this.domActions.wait(interval);
            }
            return this.waitForPopup(cmp, retries - 1, interval);
        }
        logsConfig.lifecycle && console.log(cmp.name, `popup is ${isOpen ? 'open' : 'not open'}`);
        return isOpen;
    }

    prehideElements(): boolean {
        const logsConfig = this.config.logs;
        // hide rules not specific to a single CMP rule
        const globalHidden = [
            '#didomi-popup,.didomi-popup-container,.didomi-popup-notice,.didomi-consent-popup-preferences,#didomi-notice,.didomi-popup-backdrop,.didomi-screen-medium',
        ];

        const selectors = this.rules
            .filter((rule) => rule.prehideSelectors && rule.checkRunContext())
            .reduce((selectorList, rule) => [...(selectorList || []), ...(rule.prehideSelectors || [])], globalHidden);

        this.updateState({ prehideOn: true });
        setTimeout(() => {
            // unhide things if we are still looking for a pop-up
            if (this.shouldPrehide && this.state.prehideOn && !['runningOptOut', 'runningOptIn'].includes(this.state.lifecycle)) {
                logsConfig.lifecycle && console.log('Process is taking too long, unhiding elements');
                this.undoPrehide();
            }
        }, this.config.prehideTimeout || 2000);
        return this.domActions.prehide(selectors.join(','));
    }

    undoPrehide(): void {
        this.updateState({ prehideOn: false });
        this.domActions.undoPrehide();
    }

    updateState(change: Partial<ConsentState>) {
        Object.assign(this.state, change);
        this.sendContentMessage({
            type: 'report',
            instanceId: this.id,
            url: window.location.href,
            mainFrame: isTopFrame(),
            state: this.state,
        });
    }

    async receiveMessageCallback(message: BackgroundMessage) {
        const logsConfig = this.#config?.logs;
        if (logsConfig?.messages) {
            console.log('received from background', message, window.location.href);
        }
        switch (message.type) {
            case 'initResp':
                this.initialize(message.config, message.rules, message.defaults);
                break;
            case 'optIn':
                await this.doOptIn();
                break;
            case 'optOut':
                await this.doOptOut();
                break;
            case 'selfTest':
                await this.doSelfTest();
                break;
            case 'evalResp':
                resolveEval(message.id, message.result);
                break;
            case 'measurePerformance':
                this.updateState({ performance: this.measurePerformance() });
                break;
        }
    }

    measurePerformance() {
        const getRoundedPerformanceEntries = (name: string) => performance.getEntriesByName(name).map((m) => Number(m.duration.toFixed(3)));
        return {
            detectHeuristics: getRoundedPerformanceEntries('detectHeuristics'),
            heuristicDetector: getRoundedPerformanceEntries('heuristicDetector'),
            findCmpSiteSpecific: getRoundedPerformanceEntries('findCmp_site-specific'),
            findCmpGeneric: getRoundedPerformanceEntries('findCmp_generic'),
            findCmpHeuristic: getRoundedPerformanceEntries('findCmp_heuristic'),
            findCmpBlockingGeneric: getRoundedPerformanceEntries('findCmpBlocking_generic'),
            parseDeclarativeRules: getRoundedPerformanceEntries('parseDeclarativeRules'),
        };
    }
}
