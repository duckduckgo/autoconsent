import { expect } from '@esm-bundle/chai';
import Autoconsent from '../../lib/web';

describe('generic stage blocking measure', () => {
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

    it('records the longest blocking time of the generic stage', async () => {
        await autoconsent.findCmp(0);
        const perf = autoconsent.measurePerformance();
        expect(perf).not.to.have.property('findCmpBlockingSiteSpecific');
        expect(perf.findCmpBlockingGeneric).to.have.length(1);
        expect(perf.findCmpBlockingGeneric[0]).to.be.at.least(0);
    });

    it('counts steps that run after an await in the same task', async () => {
        const cmp = autoconsent.rules.find((r) => r.name === 'test')!;
        cmp.detectCmp = async () => {
            await Promise.resolve(); // like a rule's second step, or an `any`'s second branch
            const start = performance.now();
            while (performance.now() - start < 30) {
                // block the main thread
            }
            return false;
        };
        await autoconsent.findCmp(0);
        expect(autoconsent.measurePerformance().findCmpBlockingGeneric[0]).to.be.at.least(30);
    });

    it('records the blocking time with batching disabled', async () => {
        autoconsent.config.detectionBatchSize = 0;
        await autoconsent.findCmp(0);
        const perf = autoconsent.measurePerformance();
        expect(perf.findCmpBlockingGeneric).to.have.length(1);
    });

    it('yields between batches only when batching is enabled', async function () {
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
            autoconsent.config.performanceLoggingEnabled = false; // the blocking measure schedules tasks of its own
            autoconsent.config.detectionBatchSize = 0;
            await autoconsent.findCmp(0);
            expect(yields).to.equal(0);
            autoconsent.config.detectionBatchSize = 1;
            await autoconsent.findCmp(0);
            expect(yields).to.be.greaterThan(0);
        } finally {
            scheduler.postTask = postTask;
        }
    });

    it('checks other CMPs while one waits', async function () {
        this.timeout(5000);
        const detected: Record<string, number> = {};
        const start = performance.now();
        autoconsent = new Autoconsent(
            (msg) => {
                if (msg.type === 'cmpDetected') detected[msg.cmp] = performance.now() - start;
                return Promise.resolve();
            },
            { enabled: false, autoAction: null, heuristicMode: 'off' },
        );
        autoconsent.rules = [];
        autoconsent.addDeclarativeCMP({
            name: 'slow',
            detectCmp: [{ wait: 500 }, { exists: '#test-cmp' }],
            detectPopup: [],
            optIn: [],
            optOut: [],
        });
        autoconsent.addDeclarativeCMP({ name: 'fast', detectCmp: [{ exists: '#test-cmp' }], detectPopup: [], optIn: [], optOut: [] });
        await autoconsent.findCmp(0);
        expect(detected.fast).to.be.below(200);
        expect(detected.slow).to.be.at.least(500);
    });

    it('records nothing without performance logging', async () => {
        autoconsent.config.performanceLoggingEnabled = false;
        await autoconsent.findCmp(0);
        expect(performance.getEntriesByName('findCmpBlocking_generic')).to.have.length(0);
    });
});
