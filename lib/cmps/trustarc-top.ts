import { RunContext } from '../rules';
import { getStyleElement, hideElements, waitFor } from '../utils';
import AutoConsent from '../web';
import AutoConsentCMPBase from './base';

const cookieSettingsButton = '#truste-show-consent';
// TrustArc generates this id for its own link, so other links in the container do not match
const cookieSettingsLink = '#teconsent [id^="icon-id"]';
const prefCenter = '.truste_popframe, .truste_overlay, .truste_box_overlay, .truste_cm_outerdiv';
const shortcutOptOut = '#truste-consent-required';
const shortcutOptIn = '#truste-consent-button';
const popupContent = '#truste-consent-content';
const bannerOverlay = '#trustarc-banner-overlay';
const bannerContainer = '#truste-consent-track';
const prefWindow = '.truste_popframe';
const prefCenterDeclineAll = [
    '.truste_popframe.trustarc_newcm_container',
    '[data-button-key="decline_all"], .trustarc-declineall-btn, .rejectAll',
];

const QUIET_PERIOD = 2500;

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
    _noNotice: boolean;
    _quietSince: number | null;

    constructor(autoconsentInstance: AutoConsent) {
        super(autoconsentInstance);
        this._shortcutButton = null; // indicates if the "reject all" button is detected
        this._optInDone = false;
        this._optOutDone = false;
        this._noNotice = false; // indicates that TrustArc runs on the page without a visible notice
        this._quietSince = null;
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
        // separate queries: a selector list loses the engines' id lookup and scans the whole page
        const result = this.elementExists(cookieSettingsButton) || this.elementExists(bannerContainer);
        if (result) {
            // additionally detect the opt-out button
            this._shortcutButton = document.querySelector(shortcutOptOut);
        }
        return result || (await this.isWithoutNotice());
    }

    async isWithoutNotice() {
        // an open preference center has its own rule
        return !this.elementExists(prefWindow) && (await this.mainWorldEval('EVAL_TRUSTARC_IMPLIED_CONSENT_OPEN'));
    }

    async detectPopup() {
        // not every element should exist, but if it does, it's a popup
        if (this.elementVisible(`${popupContent},${bannerOverlay},${bannerContainer}`, 'any')) {
            this._noNotice = false;
            this._shortcutButton = document.querySelector(shortcutOptOut);
            return true;
        }
        // the banner can come later than TrustArc's object, so only a page that stays without one counts; the engine repeats this check
        if (!(await this.isWithoutNotice())) {
            this._quietSince = null;
            return false;
        }
        this._quietSince ??= Date.now();
        this._noNotice = Date.now() - this._quietSince >= QUIET_PERIOD;
        return this._noNotice;
    }

    async optOut() {
        if (this._noNotice) {
            // the API returns before the choice is stored, and there is no notice whose closing would confirm it
            this._optOutDone =
                (await this.mainWorldEval('EVAL_TRUSTARC_API_OPT_OUT')) &&
                (await waitFor(() => this.mainWorldEval('EVAL_TRUSTARC_REQUIRED_ONLY_STORED'), 60, 50));
            return this._optOutDone;
        }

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
        hideElements(getStyleElement(), `${prefCenter}, ${bannerContainer}`);
        // some sites render an empty banner, so only their own preferences link opens the preference center
        await this.click(this.elementExists(cookieSettingsButton) ? cookieSettingsButton : cookieSettingsLink);

        // newer versions render the preference center in a shadow root on the main page instead of an iframe
        if (await this.waitForElement(prefCenterDeclineAll, 3000)) {
            // some sites reload the page on this click, so a check that follows it may never finish
            this._optOutDone = getComputedStyle(this.elementSelector(prefCenterDeclineAll)[0]).display !== 'none';
            await this.click(prefCenterDeclineAll);
        }
        // a decline control that the site hides is not always wired up, so check that the choice was stored
        this._optOutDone ||= await waitFor(() => this.mainWorldEval('EVAL_TRUSTARC_REQUIRED_ONLY_STORED'), 20, 50);

        // we opened it, so don't leave it or its confirmation dialog on the page; not awaited, because the page may be reloading
        this.mainWorldEval('EVAL_TRUSTARC_CLOSE_PREF_CENTER');

        // schedule cleanup
        setTimeout(() => {
            getStyleElement().remove();
        }, 10000);

        return this._optOutDone;
    }

    async optIn() {
        this._optInDone = true; // just a hack to force autoconsentDone
        if (this._noNotice) {
            return true;
        }
        return await this.click(shortcutOptIn);
    }

    async test() {
        // Test JS variable to check the user's preference
        // PrefCookie = undefined means no consent is set, PrefCookie = '0' means consent is set to required only
        await this.wait(500);
        return await this.mainWorldEval('EVAL_TRUSTARC_TOP');
    }
}
