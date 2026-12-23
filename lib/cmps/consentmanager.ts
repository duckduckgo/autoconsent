import { isElementVisible, waitFor } from '../utils';
import AutoConsentCMPBase from './base';

// Note: JS API is also available:
// https://help.consentmanager.net/books/cmp/page/javascript-api
export default class ConsentManager extends AutoConsentCMPBase {
    name = 'consentmanager.net';

    prehideSelectors = ['#cmpbox,#cmpbox2'];
    apiAvailable = false;

    get hasSelfTest(): boolean {
        return this.apiAvailable;
    }

    get isIntermediate(): boolean {
        return false;
    }

    get isCosmetic(): boolean {
        return false;
    }

    // the box is in a shadow root on #cmpwrapper on some sites
    isBoxVisible(selector = '#cmpbox') {
        return [...this.elementSelector(selector), ...this.elementSelector(['#cmpwrapper', selector])].some(
            // contentpass keeps the box at visibility: hidden behind its own wall
            (el) => isElementVisible(el) && getComputedStyle(el).visibility !== 'hidden',
        );
    }

    async detectCmp() {
        this.apiAvailable = await this.mainWorldEval('EVAL_CONSENTMANAGER_1');
        if (!this.apiAvailable) {
            return this.elementExists('#cmpbox');
        } else {
            return true;
        }
    }

    async detectPopup() {
        if (!this.apiAvailable && this.isBoxVisible()) {
            // the box can be shown before the API has finished loading
            this.apiAvailable = await this.mainWorldEval('EVAL_CONSENTMANAGER_1');
        }
        if (!this.apiAvailable) {
            return this.elementVisible('#cmpbox .cmpmore', 'any');
        }
        // the API can report an existing choice while an opt-out (CCPA-style) notice is still shown
        if (this.isBoxVisible('#cmpbox .cmpmore')) {
            // pay-or-consent walls must not be handled
            return await this.mainWorldEval('EVAL_CONSENTMANAGER_NO_PUR');
        }
        const boxVisible = this.isBoxVisible();
        if (!boxVisible) {
            // wait before making this check because early in the page lifecycle this may incorrectly return
            // true, causing an opt-out when it is not needed.
            await this.wait(500);
        }
        return (
            (await this.mainWorldEval('EVAL_CONSENTMANAGER_2')) &&
            (await this.mainWorldEval('EVAL_CONSENTMANAGER_NO_PUR')) &&
            // contentpass shows its own pay-or-consent wall instead of the CMP's box, sometimes seconds later
            (boxVisible || (await this.mainWorldEval('EVAL_CONSENTMANAGER_NO_CONTENTPASS')))
        );
    }

    async optOut() {
        await this.wait(500);
        if (this.apiAvailable) {
            // a notice that renders after consent is set stays open, so let it render first
            await waitFor(() => this.isBoxVisible(), 10, 200);
            return await this.mainWorldEval('EVAL_CONSENTMANAGER_3');
        }

        if (await this.click('.cmpboxbtnno')) {
            return true;
        }

        if (this.elementExists('.cmpwelcomeprpsbtn')) {
            await this.click('.cmpwelcomeprpsbtn > a[aria-checked=true]', true);
            await this.click('.cmpboxbtnsave');
            return true;
        }

        await this.click('.cmpboxbtncustom');
        await this.waitForElement('.cmptblbox', 2000);
        await this.click('.cmptdchoice > a[aria-checked=true]', true);
        await this.click('.cmpboxbtnyescustomchoices');

        this.hide('#cmpwrapper,#cmpbox', 'display');
        return true;
    }

    async optIn() {
        if (this.apiAvailable) {
            return await this.mainWorldEval('EVAL_CONSENTMANAGER_4');
        }
        return await this.click('.cmpboxbtnyes');
    }

    async test() {
        if (this.apiAvailable) {
            return await this.mainWorldEval('EVAL_CONSENTMANAGER_5');
        }
        return false;
    }
}
