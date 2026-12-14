import { expect } from '@esm-bundle/chai';
import Autoconsent, { hasSyncDetection } from '../../lib/web';
import { AutoConsentCMP } from '../../lib/cmps/base';
import { AutoConsentRuleStep } from '../../lib/rules';

describe('rule stage blocking measure', () => {
    let autoconsent: Autoconsent;

    beforeEach(() => {
        performance.clearMeasures();
        autoconsent = new Autoconsent((msg) => Promise.resolve(), {
            enabled: false, // bypass initialization
            autoAction: null,
            heuristicMode: 'off',
            performanceLoggingEnabled: true,
        });
        autoconsent.addDeclarativeCMP({
            name: 'test',
            detectCmp: [{ exists: '#test-cmp' }],
            detectPopup: [],
            optIn: [],
            optOut: [],
        });
    });

    it('records the longest blocking time of each rule stage that ran', async () => {
        await autoconsent.findCmp(0);
        const perf = autoconsent.measurePerformance();
        expect(perf.findCmpBlockingSiteSpecific).to.have.length(1);
        expect(perf.findCmpBlockingGeneric).to.have.length(1);
        expect(perf.findCmpBlockingGeneric[0]).to.be.at.least(0);
    });

    it('records the blocking time with slicing disabled', async () => {
        autoconsent.config.detectionTimeSlice = 0;
        await autoconsent.findCmp(0);
        await Promise.resolve(); // the unsliced measure is recorded once the synchronous checks settle
        const perf = autoconsent.measurePerformance();
        expect(perf.findCmpBlockingSiteSpecific).to.have.length(1);
        expect(perf.findCmpBlockingGeneric).to.have.length(1);
    });

    it('yields between CMPs only when slicing is enabled', async function () {
        this.timeout(5000); // each attempt waits for the code-based CMPs' eval timeout
        for (let i = 0; i < 5; i++) {
            autoconsent.addDeclarativeCMP({
                name: `test-${i}`,
                detectCmp: [{ exists: `#test-cmp-${i}` }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
        }
        const scheduler = (globalThis as unknown as { scheduler: { postTask: (...args: unknown[]) => Promise<void> } }).scheduler;
        const postTask = scheduler.postTask;
        let yields = 0;
        scheduler.postTask = (...args: unknown[]) => {
            yields++;
            return postTask.apply(scheduler, args);
        };
        try {
            autoconsent.config.detectionTimeSlice = 0;
            await autoconsent.findCmp(0);
            expect(yields).to.equal(0);
            autoconsent.config.detectionTimeSlice = Number.MIN_VALUE; // every slice is over budget
            await autoconsent.findCmp(0);
            expect(yields).to.be.greaterThan(0);
        } finally {
            scheduler.postTask = postTask;
        }
    });

    it('records nothing without performance logging', async () => {
        autoconsent.config.performanceLoggingEnabled = false;
        await autoconsent.findCmp(0);
        expect(performance.getEntriesByName('findCmpBlocking_generic')).to.have.length(0);
    });
});

describe('hasSyncDetection', () => {
    const autoconsent = new Autoconsent((msg) => Promise.resolve(), { enabled: false, autoAction: null });
    const rule = (detectCmp: AutoConsentRuleStep[]) =>
        new AutoConsentCMP({ name: 'test', detectCmp, detectPopup: [], optIn: [], optOut: [] }, autoconsent);

    it('is true for declarative rules whose steps never wait', () => {
        expect(hasSyncDetection(rule([{ exists: '#a' }, { visible: '#b' }]))).to.be.true;
        expect(hasSyncDetection(rule([{ if: { exists: '#a' }, then: [{ exists: '#b' }], else: [{ click: '#c' }] }]))).to.be.true;
    });

    it('is false when any step, including a nested one, waits', () => {
        for (const step of [
            { eval: 'EVAL_0' },
            { wait: 100 },
            { waitFor: '#a' },
            { waitForVisible: '#a' },
            { waitForThenClick: '#a' },
            { click: '#a', all: true },
        ] as AutoConsentRuleStep[]) {
            expect(hasSyncDetection(rule([{ exists: '#a' }, step])), JSON.stringify(step)).to.be.false;
            expect(hasSyncDetection(rule([{ any: [{ exists: '#a' }, step] }])), `any ${JSON.stringify(step)}`).to.be.false;
            expect(hasSyncDetection(rule([{ if: { exists: '#a' }, then: [step] }])), `then ${JSON.stringify(step)}`).to.be.false;
        }
    });

    it('is false for code-based CMPs', () => {
        expect(autoconsent.rules.length).to.be.greaterThan(0);
        for (const cmp of autoconsent.rules) {
            expect(hasSyncDetection(cmp), cmp.name).to.be.false;
        }
    });
});
