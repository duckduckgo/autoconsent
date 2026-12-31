import { expect } from '@esm-bundle/chai';
import sinon from 'sinon';
import { AutoConsentCMP } from '../../lib/cmps/base';
import TrustArcTop from '../../lib/cmps/trustarc-top';
import { AutoConsentCMPRule } from '../../lib/rules';
import AutoConsent from '../../lib/web';
import newcmRule from '../../rules/autoconsent/trustarc-newcm.json';

const COOKIE_NAMES = ['notice_preferences', 'renamed_prefs'];

// stores the choice in TrustArc's preference cookie: 0 is required only, 2 is everything
function storeChoice(level: number, name = COOKIE_NAMES[0]) {
    (window as any).truste.eu.COOKIE_PREF_NAME = name;
    document.cookie = `${name}=${level}:; path=/`;
}

// renders the preference center the way TrustArc does: inside a shadow root
function addPreferenceCenter(html: string): ShadowRoot {
    const container = document.createElement('div');
    container.className = 'truste_popframe trustarc_newcm_container';
    container.style.cssText = 'display: block; width: 300px; height: 200px;';
    document.body.appendChild(container);
    const root = container.attachShadow({ mode: 'open' });
    root.innerHTML = html;
    return root;
}

// a stand-in for TrustArc's consent API, which stores the choice after the call has returned
function addApi(calls: unknown[][], { saves = true } = {}) {
    (window as any).truste.cma = {
        callApi: (...args: unknown[]) => {
            calls.push(args);
            if (saves) setTimeout(() => storeChoice(0), 1000);
        },
    };
}

describe('TrustArc', () => {
    let autoconsent: AutoConsent;

    beforeEach(() => {
        (window as any).truste = { eu: { bindMap: { behavior: 'implied' }, COOKIE_PREF_NAME: COOKIE_NAMES[0] } };
        autoconsent = new AutoConsent(() => Promise.resolve(), { enabled: false, isMainWorld: true }, null);
    });

    afterEach(() => {
        delete (window as any).truste;
        document
            .querySelectorAll('.trustarc_newcm_container, #truste-show-consent, #teconsent, #autoconsent-css-rules')
            .forEach((e) => e.remove());
        COOKIE_NAMES.forEach((name) => (document.cookie = `${name}=; max-age=0; path=/`));
    });

    describe('TrustArc-newcm', () => {
        let cmp: AutoConsentCMP;

        beforeEach(() => {
            cmp = new AutoConsentCMP(newcmRule as AutoConsentCMPRule, autoconsent);
        });

        it('detects the preference center when no choice is stored', async () => {
            addPreferenceCenter('<a class="required" href="#">Required only</a>');
            expect(await cmp.detectPopup()).to.equal(true);
        });

        COOKIE_NAMES.forEach((name) => {
            it(`leaves a reopened preference center alone when a choice is stored in ${name}`, async () => {
                storeChoice(0, name);
                addPreferenceCenter('<a class="required" href="#">Required only</a>');
                expect(await cmp.detectPopup()).to.equal(false);
            });
        });

        it('declines in the IAB version of the preference center', async () => {
            const clicks: string[] = [];
            const root = addPreferenceCenter('<button class="rejectAll">Reject all</button><button class="acceptAll">Accept all</button>');
            root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => clicks.push(b.className)));
            expect(await cmp.detectCmp()).to.equal(true);
            expect(await cmp.detectPopup()).to.equal(true);
            expect(await cmp.optOut()).to.equal(true);
            expect(clicks).to.deep.equal(['rejectAll']);
        });

        it('declines, then closes the confirmation dialog', async () => {
            const clicks: string[] = [];
            const root = addPreferenceCenter('<a class="call">Accept</a><a class="required">Required only</a>');
            root.querySelector('.call')!.addEventListener('click', () => clicks.push('accept'));
            root.querySelector('.required')!.addEventListener('click', () => {
                clicks.push('decline');
                setTimeout(() => {
                    root.innerHTML = '<a id="gwt-debug-close_id" class="close">Close</a>';
                    root.querySelector('.close')!.addEventListener('click', () => clicks.push('close'));
                }, 60);
            });
            expect(await cmp.optOut()).to.equal(true);
            expect(clicks).to.deep.equal(['decline', 'close']);
        });
    });

    describe('TrustArc-top without a notice', () => {
        let cmp: TrustArcTop;
        let clock: sinon.SinonFakeTimers;

        beforeEach(() => {
            clock = sinon.useFakeTimers();
            cmp = new TrustArcTop(autoconsent);
        });

        afterEach(() => clock.restore());

        // repeats the popup check the way the engine does
        async function detect() {
            if (!(await cmp.detectCmp())) return false;
            for (let i = 0; i < 10; i++) {
                if (await cmp.detectPopup()) return true;
                await clock.tickAsync(500);
            }
            return false;
        }

        async function optOut() {
            expect(await detect()).to.equal(true);
            const result = cmp.optOut();
            await clock.tickAsync(4000);
            return await result;
        }

        it('opts out through the API once no notice has been shown for a while', async () => {
            const calls: unknown[][] = [];
            addApi(calls);
            expect(await optOut()).to.equal(true);
            expect(cmp.isIntermediate).to.equal(false);
            expect(calls).to.deep.equal([['setConsentLevels', window.location.hostname, [1]]]);
        });

        it('reports failure when the API stores nothing', async () => {
            addApi([], { saves: false });
            expect(await optOut()).to.equal(false);
        });

        it('leaves a notice that appears a little later to the other rules', async () => {
            setTimeout(() => addPreferenceCenter(''), 2000);
            expect(await detect()).to.equal(false);
        });

        describe('with a banner that the site hides', () => {
            let banner: HTMLElement;

            beforeEach(() => {
                banner = document.createElement('div');
                banner.id = 'truste-consent-track';
                banner.style.cssText = 'display: none; width: 300px; height: 100px;';
                banner.innerHTML = '<button id="truste-consent-required">Required only</button>';
                document.body.appendChild(banner);
            });

            afterEach(() => banner.remove());

            it('opts out through the API', async () => {
                const calls: unknown[][] = [];
                addApi(calls);
                expect(await optOut()).to.equal(true);
                expect(calls).to.have.length(1);
            });

            it('clicks when the banner becomes visible after all', async () => {
                const calls: unknown[][] = [];
                const clicks: string[] = [];
                addApi(calls);
                banner.querySelector('button')!.addEventListener('click', () => clicks.push('decline'));
                expect(await detect()).to.equal(true);
                banner.style.display = 'block';
                expect(await cmp.detectPopup()).to.equal(true);
                expect(await cmp.optOut()).to.equal(true);
                expect(cmp.isIntermediate).to.equal(false);
                expect(clicks).to.deep.equal(['decline']);
                expect(calls).to.deep.equal([]);
            });
        });

        it('leaves expressed consent to the rule for the preference center', async () => {
            (window as any).truste.eu.bindMap.behavior = 'expressed';
            expect(await detect()).to.equal(false);
        });

        it('does not claim a page with an open preference center', async () => {
            addPreferenceCenter('');
            expect(await cmp.detectCmp()).to.equal(false);
        });

        it('leaves pages without TrustArc alone', async () => {
            delete (window as any).truste;
            expect(await detect()).to.equal(false);
        });

        it('leaves regions alone where TrustArc sets no consent', async () => {
            delete (window as any).truste.eu.COOKIE_PREF_NAME;
            expect(await detect()).to.equal(false);
        });

        it('keeps a stored choice', async () => {
            storeChoice(2);
            expect(await detect()).to.equal(false);
        });

        it('does not call an API that would queue the choice', async () => {
            const calls: unknown[][] = [];
            addApi(calls);
            (window as any).truste.util = { needsCategoryIndexes: () => true };
            expect(await optOut()).to.equal(false);
            expect(calls).to.deep.equal([]);
        });
    });

    describe('TrustArc-top', () => {
        let clicks: string[];
        let clock: sinon.SinonFakeTimers;

        const DECLINE = '<a data-button-key="decline_all" style="display: none">Decline All</a>';

        // adds TrustArc's banner button, or its footer link, that opens a preference center with the given controls
        function addOpener(html: string, { footer = false, saves = true } = {}) {
            const opener = document.createElement(footer ? 'a' : 'button');
            opener.id = footer ? 'icon-id0123' : 'truste-show-consent';
            opener.addEventListener('click', () => {
                clicks.push('open');
                const root = addPreferenceCenter(html);
                root.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => clicks.push(a.dataset.buttonKey || a.id)));
                root.querySelector('[data-button-key="decline_all"]')?.addEventListener('click', () => {
                    if (saves) storeChoice(0);
                });
            });
            if (footer) {
                document.querySelector('#teconsent')!.appendChild(opener);
            } else {
                document.body.appendChild(opener);
            }
        }

        async function optOut() {
            const cmp = new TrustArcTop(autoconsent);
            const result = cmp.optOut();
            await clock.tickAsync(6000);
            return { result: await result, cmp };
        }

        beforeEach(() => {
            clicks = [];
            clock = sinon.useFakeTimers();
            const footer = document.createElement('div');
            footer.id = 'teconsent';
            document.body.appendChild(footer);
        });

        afterEach(() => clock.restore());

        it('clicks a hidden "Decline All" link', async () => {
            addOpener(`<a data-button-key="submit">Submit</a>${DECLINE}`);
            const { result, cmp } = await optOut();
            expect(result).to.equal(true);
            expect(cmp.isIntermediate).to.equal(false);
            expect(clicks).to.deep.equal(['open', 'decline_all']);
        });

        it('reports a click on a visible decline button at once, because the page may reload', async () => {
            addOpener('<a data-button-key="decline_all">Decline All</a>', { saves: false });
            const { result, cmp } = await optOut();
            expect(result).to.equal(true);
            expect(cmp.isIntermediate).to.equal(false);
            expect(clicks).to.deep.equal(['open', 'decline_all']);
        });

        it('reports failure when a hidden decline control saves nothing', async () => {
            addOpener(DECLINE, { saves: false });
            const { result, cmp } = await optOut();
            expect(result).to.equal(false);
            expect(cmp.isIntermediate).to.equal(true);
        });

        it("uses TrustArc's own link when the banner has no settings button, not other links next to it", async () => {
            document.querySelector('#teconsent')!.innerHTML = '<a href="#privacy" id="privacy">Privacy policy</a>';
            document.querySelector('#privacy')!.addEventListener('click', () => clicks.push('privacy'));
            addOpener(DECLINE, { footer: true });
            expect((await optOut()).result).to.equal(true);
            expect(clicks).to.deep.equal(['open', 'decline_all']);
        });

        it('without a decline control, clicks nothing, reports failure and lets TrustArc close the preference center it opened', async () => {
            addOpener('<a data-button-key="accept_all">Accept All</a>');
            (window as any).truste.eu.prefclose = () => document.querySelector('.truste_popframe')!.remove();
            expect((await optOut()).result).to.equal(false);
            expect(clicks).to.deep.equal(['open']);
            expect(document.querySelector('.truste_popframe')).to.equal(null);
            // one that the user opens afterwards stays
            addPreferenceCenter('');
            await clock.tickAsync(10000);
            expect(document.querySelector('.truste_popframe')).to.not.equal(null);
            expect(document.querySelector('#autoconsent-css-rules')).to.equal(null);
        });
    });
});
