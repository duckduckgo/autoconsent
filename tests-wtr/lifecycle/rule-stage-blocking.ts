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
