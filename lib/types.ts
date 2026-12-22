import { ContentScriptMessage } from './messages';
import { AutoConsentCMPRule, ElementSelector, HideMethod, RunContext, VisibilityCheck } from './rules';
import { CompactCMPRuleset } from './encoding';
import type { ButtonRegexClassification, ClassifiableButton, PopupClassification } from './heuristic-classify';

export type MessageSender = (message: ContentScriptMessage) => Promise<void>;

export interface AutoCMP {
    name: string;
    hasSelfTest: boolean;
    isIntermediate: boolean;
    isCosmetic: boolean;
    prehideSelectors?: string[];
    runContext: RunContext;
    checkRunContext(): boolean;
    checkFrameContext(isTop: boolean): boolean;
    hasMatchingUrlPattern(): boolean;
    detectCmp(): Promise<boolean>;
    detectPopup(): Promise<boolean>;
    optOut(): Promise<boolean>;
    optIn(): Promise<boolean>;
    test(): Promise<boolean>;
}

export interface DomActionsProvider {
    click(selector: ElementSelector, all: boolean): Promise<boolean>;
    clickElement(element: HTMLElement): Promise<boolean>;
    elementExists(selector: ElementSelector): boolean;
    elementVisible(selector: ElementSelector, check: VisibilityCheck): boolean;
    waitForElement(selector: ElementSelector, timeout?: number): Promise<boolean>;
    waitForVisible(selector: ElementSelector, timeout?: number, check?: VisibilityCheck): Promise<boolean>;
    waitForThenClick(
        selector: ElementSelector,
        timeout?: number,
        all?: boolean,
        retries?: number,
        retryInterval?: number,
    ): Promise<boolean>;
    wait(ms: number): Promise<true>;
    hide(selector: string, method: HideMethod): boolean;
    removeClass(selector: ElementSelector, className: string): boolean;
    setStyle(selector: ElementSelector, css: string): boolean;
    addStyle(selector: ElementSelector, css: string): boolean;
    prehide(selector: string): boolean;
    undoPrehide(): void;
    querySingleReplySelector(selector: string, parent?: any): HTMLElement[];
    querySelectorChain(selectors: string[]): HTMLElement[];
    elementSelector(selector: ElementSelector): HTMLElement[];
    waitForMutation(selector: ElementSelector): Promise<boolean>;
}

export type RuleBundle = {
    autoconsent: AutoConsentCMPRule[];
    compact?: CompactCMPRuleset;
};

export type AutoAction = 'optOut' | 'optIn' | null;

export type Config = {
    enabled: boolean;
    autoAction: AutoAction;
    disabledCmps: string[];
    enablePrehide: boolean;
    enableCosmeticRules: boolean;
    enableGeneratedRules: boolean;
    detectRetries: number;
    isMainWorld: boolean;
    prehideTimeout: number;
    enableHeuristicDetection: boolean;
    enablePopupMutationObserver: boolean;
    visualTest: boolean; // If true, the script will delay before every click action
    logs: {
        lifecycle: boolean;
        rulesteps: boolean;
        detectionsteps: boolean;
        evals: boolean;
        errors: boolean;
        messages: boolean;
        waits: boolean;
    };
    performanceLoggingEnabled: boolean;
    heuristicPopupSearchTimeout: number;
    detectionBatchSize: number; // generic detection rules to check before yielding to the event loop; 0 checks them all in one task
    enableHeuristicHitTest: boolean; // hit-test the viewport before the DOM walk, to find popups the walk misses (e.g. not fixed, sticky or dialog-like)
    heuristicMode: HeuristicLevel; // controls the behavior of the heuristic popup detection.
    detectMultipleCmps: boolean; // after a successful opt-out, also opt out of a Funding Choices dialog shown on top of it
};

/**
 * The config an app passes in. `remoteDefaults` is the `settings` object of the autoconsent feature in the remote config.
 * Its values replace the built-in defaults of the config keys that the app doesn't set, so they need no app changes.
 */
export type ProvidedConfig = Partial<Config> & {
    remoteDefaults?: Record<string, unknown>;
};

export type LifecycleState =
    | 'loading'
    | 'initialized'
    | 'waitingForInitResponse'
    | 'started'
    | 'nothingDetected'
    | 'cmpDetected'
    | 'openPopupDetected'
    | 'runningOptOut'
    | 'runningOptIn'
    | 'optOutSucceeded'
    | 'optOutFailed'
    | 'optInSucceeded'
    | 'optInFailed'
    | 'done';

export type ConsentState = {
    lifecycle: LifecycleState; // What point in the autoconsent lifecycle this script is at.
    prehideOn: boolean; // If the script is currently hiding preHide elements.
    findCmpAttempts: number; // Number of times we tried to find CMPs in this frame.
    detectedCmps: string[]; // Names of CMP rules where `detectCmp` returned true.
    detectedPopups: string[]; // Names of CMP rules where `detectPopup` returned true.
    heuristicPatterns: string[]; // Matched heuristic patterns
    heuristicSnippets: string[]; // Matched heuristic snippets
    selfTest: boolean | null; // null if no self test was run, otherwise it holds the result of the self test.
    clicks: number; // Number of clicks the script has made.
    startTime: number; // The time the script started.
    endTime: number; // The time the script ended.
    performance?: Record<string, number[]>;
};

export type { ButtonRegexClassification, PopupClassification };

export interface ButtonData extends ClassifiableButton {
    element: HTMLElement;
}

export interface PopupData {
    text: string;
    element: HTMLElement;
    buttons: ButtonData[];
    // from the buttons alone; whether the popup text is consent text is checked separately
    regexClassification: PopupClassification;
    // which search found the popup: the DOM walk, the viewport hit test, or the whole document of a frame
    source?: 'walk' | 'hitTest' | 'frame';
    // viewport points ([x, y] in CSS px) whose hit test reached this popup
    hitPoints?: [number, number][];
}

/**
 * Points to hit-test: columns are fractions of the viewport width, and rows are distances in px from both the top
 * and the bottom edge. The middle row of the viewport is always tested.
 */
export interface HitTestGrid {
    columns: number[];
    edgeRows: number[];
}

/**
 * The user setting for autoconsent and heuristic detection.
 *  - off: Heuristic detection is disabled.
 *  - reject: Heuristic detection is enabled, and will click the reject button on a popup if it exists.
 *  - tier1: Heuristic detection is enabled, and will click the acknowledge button on a popup if it exists, and no Reject or Settings button exists.
 *  - tier2: Heuristic detection is enabled, and will click the accept button on a popup if it exists, and no Reject, Acknowledge, or Settings button exists.
 */
export type HeuristicLevel = 'off' | 'reject' | 'tier1' | 'tier2';
