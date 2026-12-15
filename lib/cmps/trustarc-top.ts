import { RunContext } from '../rules';
import { getStyleElement, hideElements } from '../utils';
import AutoConsent from '../web';
import AutoConsentCMPBase from './base';

const cookieSettingsButton = '#truste-show-consent';
const shortcutOptOut = '#truste-consent-required';
const shortcutOptIn = '#truste-consent-button';
const popupContent = '#truste-consent-content';
const bannerOverlay = '#trustarc-banner-overlay';
const bannerContainer = '#truste-consent-track';
const prefCenterDeclineAll = ['.truste_popframe.trustarc_newcm_container', '[data-button-key="decline_all"], .trustarc-declineall-btn'];
const prefCenterClose = ['.truste_popframe.trustarc_newcm_container', '[data-button-key="close"]'];

export default class TrustArcTop extends AutoConsentCMPBase {
    name = 'TrustArc-top';
    prehideSelectors = ['.trustarc-banner-container', `.truste_popframe,.truste_overlay,.truste_box_overlay,${bannerContainer}`];
    runContext: RunContext = {
        main: true,
        frame: false,
    };

    _shortcutButton: HTMLElement | null;
    _optInDone: boolean;
    _optOutDone: boolean;

    constructor(autoconsentInstance: AutoConsent) {
        super(autoconsentInstance);
        this._shortcutButton = null; // indicates if the "reject all" button is detected
        this._optInDone = false;
        this._optOutDone = false;
    }

    get hasSelfTest(): boolean {
        return true;
    }

    get isIntermediate(): boolean {
        if (this._optInDone || this._optOutDone) {
            return false;
        }
        return !this._shortcutButton;
    }

    get isCosmetic(): boolean {
        return false;
    }

    async detectCmp() {
        const result = this.elementExists(`${cookieSettingsButton},${bannerContainer}`);
        if (result) {
            // additionally detect the opt-out button
            this._shortcutButton = document.querySelector(shortcutOptOut);
        }
        return result;
    }

    async detectPopup() {
        // not every element should exist, but if it does, it's a popup
        return this.elementVisible(`${popupContent},${bannerOverlay},${bannerContainer}`, 'any');
    }

    async optOut() {
        if (this.elementExists(shortcutOptOut)) {
            const shortcutVisible = this.elementVisible(shortcutOptOut, 'any');
            await this.click(shortcutOptOut);
            // a hidden reject button is not always wired up; when it is, the banner is dismissed synchronously
            if (shortcutVisible || !this.elementExists(`${bannerContainer}.ta-show`)) {
                return true;
            }
            // the shortcut did nothing, so only a preference center click below counts as done
            this._shortcutButton = null;
        }

        // hide elements permanently, so user doesn't see the popup
        hideElements(getStyleElement(), `.truste_popframe, .truste_overlay, .truste_box_overlay, ${bannerContainer}`);
        await this.click(cookieSettingsButton);

        // newer versions render the preference center in a shadow root on the main page instead of an iframe
        if (await this.waitForElement(prefCenterDeclineAll, 5000)) {
            this._optOutDone = true;
            await this.click(prefCenterDeclineAll);
            // close the "settings submitted" confirmation some setups show; not awaited, as others reload on decline
            this.waitForElement(prefCenterClose, 3000).then((found) => found && this.click(prefCenterClose));
        }

        // schedule cleanup
        setTimeout(() => {
            getStyleElement().remove();
        }, 10000);

        return true;
    }

    async optIn() {
        this._optInDone = true; // just a hack to force autoconsentDone
        return await this.click(shortcutOptIn);
    }

    async test() {
        // Test JS variable to check the user's preference
        // PrefCookie = undefined means no consent is set, PrefCookie = '0' means consent is set to required only
        await this.wait(500);
        return await this.mainWorldEval('EVAL_TRUSTARC_TOP');
    }
}
