import { expect } from '@esm-bundle/chai';
import Autoconsent from '../../lib/web';
import Onetrust from '../../lib/cmps/onetrust';

describe('Autoconsent.findCmp', () => {
    let autoconsent: Autoconsent;

    describe('heuristicMode = off', () => {
        beforeEach(() => {
            autoconsent = new Autoconsent((msg) => Promise.resolve(), {
                enabled: false, // bypass initialization
                autoAction: null,
                heuristicMode: 'off',
            });
        });

        it('should detect a CMP in a page', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('test');
        });

        it('can return more than 1 match', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'test2',
                detectCmp: [{ exists: '#reject-all' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(2);
        });

        it('returns empty if no rules match', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#privacy-test-page-cmp-test2' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'test2',
                detectCmp: [{ exists: '#reject-all2' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(0);
        });

        it('does not match Onetrust for a hidden preference center without a banner', async () => {
            autoconsent.rules.push(new Onetrust(autoconsent));
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(0);
        });

        it('does not return a rule if the runContext does not match: frame-only rule', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'runContextRule',
                runContext: { main: false, frame: true },
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#reject-all' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('test');
        });

        it('does not return a rule if the runContext does not match: urlPattern', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'runContextRule',
                runContext: { urlPattern: '^https://(www\\.)?example\\.com/' },
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#reject-all' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('test');
        });

        it('only matches the site-specific rule if urlPattern matches', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'runContextRule',
                runContext: { urlPattern: '^http://localhost' },
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#reject-all' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const found = await autoconsent.findCmp(0);
            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('runContextRule');
        });
    });

    describe('heuristicMode = reject', function () {
        // unanswered eval checks of the built-in rules time out after 1s, and a heuristic match rechecks the rules once
        this.timeout(5000);

        beforeEach(() => {
            autoconsent = new Autoconsent((msg) => Promise.resolve(), {
                enabled: false,
                autoAction: null,
                heuristicMode: 'reject',
            });
        });

        afterEach(() => {
            const heuristicPopup = document.getElementById('heuristic-popup');
            if (heuristicPopup) {
                heuristicPopup.style.display = '';
            }
            document.getElementById('heuristic-popup-acknowledge-only')!.style.display = 'none';
            document.getElementById('heuristic-popup-accept-only')!.style.display = 'none';
        });

        it('returns heuristic CMP when no declarative rules match', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#privacy-test-page-cmp-test-not-existing' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            // force findCmpAttempts to 1 so heuristic CMP is run on the first attempt
            autoconsent.state.findCmpAttempts = 1;
            const found = await autoconsent.findCmp(1);

            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('HEURISTIC-REJECT');
        });

        it('prefers declarative rules over heuristic CMP', async () => {
            autoconsent.addDeclarativeCMP({
                name: 'test',
                detectCmp: [{ exists: '#privacy-test-page-cmp-test' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });

            const found = await autoconsent.findCmp(0);

            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('test');
        });

        it('prefers a declarative rule that starts matching while the rule stages run', async () => {
            const lateCmp = document.createElement('div');
            lateCmp.id = 'late-cmp-root';
            autoconsent.addDeclarativeCMP({
                name: 'slow',
                detectCmp: [{ wait: 100 }, { exists: '#privacy-test-page-cmp-test-not-existing' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            autoconsent.addDeclarativeCMP({
                name: 'late',
                detectCmp: [{ exists: '#late-cmp-root' }],
                detectPopup: [],
                optIn: [],
                optOut: [],
            });
            const messages: string[] = [];
            autoconsent.sendContentMessage = async (msg) => {
                if (msg.type === 'cmpDetected') {
                    messages.push(msg.cmp);
                }
            };
            autoconsent.state.findCmpAttempts = 1;
            setTimeout(() => document.body.appendChild(lateCmp), 20);
            try {
                const found = await autoconsent.findCmp(0);
                expect(found).to.have.length(1);
                expect(found[0].name).to.equal('late');
                expect(messages).to.deep.equal(['late']);
            } finally {
                lateCmp.remove();
            }
        });

        it('returns HEURISTIC-TIER1 for acknowledge-only popup when mode is Tier1', async () => {
            document.getElementById('heuristic-popup')!.style.display = 'none';
            document.getElementById('heuristic-popup-acknowledge-only')!.style.display = 'block';

            autoconsent = new Autoconsent((msg) => Promise.resolve(), {
                enabled: false,
                autoAction: null,
                heuristicMode: 'tier1',
            });
            autoconsent.state.findCmpAttempts = 1;

            const found = await autoconsent.findCmp(1);

            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('HEURISTIC-TIER1');
        });

        it('returns HEURISTIC-TIER2 for accept-only popup when mode is Tier2', async () => {
            document.getElementById('heuristic-popup')!.style.display = 'none';
            document.getElementById('heuristic-popup-accept-only')!.style.display = 'block';

            autoconsent = new Autoconsent((msg) => Promise.resolve(), {
                enabled: false,
                autoAction: null,
                heuristicMode: 'tier2',
            });
            autoconsent.state.findCmpAttempts = 1;

            const found = await autoconsent.findCmp(1);

            expect(found).to.have.length(1);
            expect(found[0].name).to.equal('HEURISTIC-TIER2');
        });

        it('does not wait for a DOM mutation after an attempt that skipped the heuristic', async function () {
            this.timeout(10000);
            // the next attempt is odd, so it skips the heuristic; the popup is already shown and the page stays quiet
            autoconsent.state.findCmpAttempts = 2;

            const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000));
            const found = await Promise.race([autoconsent.findCmp(1), timeout]);

            expect(found, 'detection is stuck waiting for a DOM mutation').to.not.equal(null);
            expect(found).to.have.length(1);
            expect(found![0].name).to.equal('HEURISTIC-REJECT');
        });
    });
});
