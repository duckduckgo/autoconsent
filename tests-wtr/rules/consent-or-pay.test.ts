import { expect } from '@esm-bundle/chai';
import Onetrust from '../../lib/cmps/onetrust';
import SourcePoint from '../../lib/cmps/sourcepoint-frame';
import { AutoConsentCMP } from '../../lib/cmps/base';
import type { AutoConsentCMPRule } from '../../lib/rules';
import AutoConsent from '../../lib/web';

type Popup = (reject: string) => string;

// Each popup is reduced to its container and buttons; the argument is the text of the reject button.
const POPUPS: Record<string, Popup> = {
    didomi: (reject) => `<div id="didomi-host"><div id="didomi-notice">
        <button id="didomi-notice-agree-button">Tout accepter</button><button id="didomi-notice-disagree-button">${reject}</button></div></div>`,
    'didomi with a link': (reject) => `<div id="didomi-host"><div id="didomi-notice">
        <button id="didomi-notice-agree-button">Tout accepter</button><a href="#" id="didomi-notice-disagree-button">${reject}</a></div></div>`,
    quantcast: (reject) => `<div id="qc-cmp2-container"><div id="qc-cmp2-ui"><div class="qc-cmp2-summary-buttons">
        <button id="more-options-btn" mode="secondary">More Options</button><button>${reject}</button><button mode="primary">I Accept</button></div></div></div>`,
    iubenda: (reject) => `<div id="iubenda-cs-banner"><button class="iubenda-cs-reject-btn iubenda-cs-btn-primary">${reject}</button>
        <button class="iubenda-cs-accept-btn iubenda-cs-btn-primary">Accetta</button></div>`,
    Onetrust: (reject) => `<div id="onetrust-banner-sdk"><button id="onetrust-reject-all-handler">${reject}</button>
        <button id="onetrust-accept-btn-handler">Accepter</button></div>`,
    'Sourcepoint-frame': (reject) => `<div><button class="message-button sp_choice_type_13">${reject}</button>
        <button class="message-button sp_choice_type_11">Accepter</button></div>`,
};

const PAID = [
    "Refuser et s'abonner",
    "Refuser et s'abonner (0,99€)",
    'Rifiuta e abbonati',
    'Rechaza y suscríbete por 9€/mes',
    'Reject and subscribe',
    'Reject for £2 per month',
];
const FREE = ['Tout refuser', 'Rifiuta', 'Rechazar todo', 'Reject all', 'Continue without accepting', 'Alle ablehnen'];

describe('consent-or-pay popups', () => {
    let rules: AutoConsentCMPRule[];
    let host: HTMLElement;
    let autoconsent: AutoConsent;

    before(async () => {
        // built by `npm run build-rules`; a variable path keeps lint from resolving the generated file
        const rulesPath = '../../rules/rules.json';
        rules = (await import(rulesPath)).default.autoconsent;
        autoconsent = new AutoConsent(() => Promise.resolve(), { enabled: false } as any, null);
    });

    beforeEach(() => {
        host = document.createElement('div');
        document.body.append(host);
    });

    afterEach(() => host.remove());

    function cmpFor(name: string) {
        if (name === 'Onetrust') return new Onetrust(autoconsent);
        if (name === 'Sourcepoint-frame') return new SourcePoint(autoconsent);
        return new AutoConsentCMP(
            rules.find((r) => r.name === name)!,
            autoconsent,
        );
    }

    function appConsentFrame(reject: string, cls: string) {
        const frame = document.createElement('iframe');
        frame.setAttribute('srcdoc', '<!-- cdn.appconsent.io/tcf2-clear/ -->');
        host.append(frame);
        return new Promise<void>((resolve) => {
            frame.onload = () => {
                frame.contentDocument!.body.innerHTML = `<button class="button ${cls}">${reject}</button><button class="button button__acceptAll">Accepter</button>`;
                resolve();
            };
        });
    }

    for (const [name, popup] of Object.entries(POPUPS)) {
        const cmp = name.split(' ')[0];
        for (const text of name === 'quantcast' ? [...PAID, 'Reject and Pay'] : PAID) {
            it(`${name}: leaves "${text}" to the user`, async () => {
                host.innerHTML = popup(text);
                expect(await cmpFor(cmp).detectPopup()).to.equal(false);
            });
        }
        for (const text of FREE) {
            it(`${name}: still handles "${text}"`, async () => {
                host.innerHTML = popup(text);
                expect(await cmpFor(cmp).detectPopup()).to.equal(true);
            });
        }
    }

    it('quantcast: does not judge the popup before its texts are loaded', async () => {
        host.innerHTML = POPUPS.quantcast('Reject all').replace('I Accept', '');
        expect(await cmpFor('quantcast').detectPopup()).to.equal(false);
    });

    it('quantcast: handles a dialog whose only labelled button rejects', async () => {
        host.innerHTML = '<div id="qc-cmp2-container"><div id="qc-cmp2-ui"><button id="disagree-btn">Disagree</button></div></div>';
        expect(await cmpFor('quantcast').detectPopup()).to.equal(true);
    });

    it('quantcast: still handles the US dialog', async () => {
        host.innerHTML = '<div id="qc-cmp2-container"><div id="qc-cmp2-usp"><button mode="primary">Confirm</button></div></div>';
        expect(await cmpFor('quantcast').detectPopup()).to.equal(true);
    });

    it('quantcast: leaves the popup to the user before the site has added its paid button', async () => {
        host.innerHTML = `<div id="qc-cmp2-container"><div id="qc-cmp2-ui"><p>If you click Reject and Pay, you will need to subscribe.</p>
            <button id="more-options-btn" mode="secondary">More Options</button><button mode="primary">I Accept</button></div></div>`;
        expect(await cmpFor('quantcast').detectPopup()).to.equal(false);
    });

    for (const cls of ['button__refuseAll', 'button__skip']) {
        it(`AppConsent: leaves a paid .${cls} to the user, and handles a free one`, async () => {
            await appConsentFrame("Refuser et s'abonner", cls);
            expect(await cmpFor('AppConsent').detectPopup()).to.equal(false);
            host.innerHTML = '';
            await appConsentFrame('Continuer sans accepter', cls);
            expect(await cmpFor('AppConsent').detectPopup()).to.equal(true);
        });
    }
});
