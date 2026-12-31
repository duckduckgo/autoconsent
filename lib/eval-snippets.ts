// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

export const snippets = {
    // code-based rules
    EVAL_0: () => console.log(1),
    EVAL_DIDOMI_OPT_OUT: () => {
        if (window.Didomi) {
            window.Didomi.setUserDisagreeToAll();
            return true;
        }
        return false;
    },
    EVAL_DIDOMI_TEST: () => {
        // getCurrentUserStatus() works under both GDPR and CCPA/CPRA, unlike the legacy
        // getUserConsentStatusForAll() which returns empty arrays in CCPA/CPRA mode.
        // Falls back to the legacy API for older Didomi SDK versions.
        const purposes = window.Didomi?.getCurrentUserStatus?.()?.purposes;
        if (purposes) {
            return Object.values(purposes).some((p) => !p.enabled);
        }
        const disabled = window.Didomi?.getUserConsentStatusForAll?.()?.purposes?.disabled;
        return Array.isArray(disabled) && disabled.length > 0;
    },
    EVAL_CONSENTMANAGER_1: () => {
        const cmpData = window.__cmp?.('getCMPData');
        return !!cmpData && typeof cmpData === 'object';
    },
    EVAL_CONSENTMANAGER_2: () => {
        // while the CMP is still loading, consent status is not final and setConsent calls get overwritten
        const cmpStatus = window.__cmp?.('getCMPData')?.gppdata?.cmpStatus;
        if (cmpStatus === 'stub' || cmpStatus === 'loading') return false;
        return window.__cmp?.('consentStatus')?.userChoiceExists === false;
    },
    EVAL_CONSENTMANAGER_3: () => __cmp('setConsent', 0),
    EVAL_CONSENTMANAGER_4: () => __cmp('setConsent', 1),
    EVAL_CONSENTMANAGER_5: () => __cmp('consentStatus').userChoiceExists,
    // the CMP's own pay-or-consent wall is not open
    EVAL_CONSENTMANAGER_NO_PUR: () => window.__cmp?.('getCMPData')?.purModeActive !== true,
    EVAL_CONSENTMANAGER_NO_CONTENTPASS: () => !window.CPObject,
    EVAL_CONSENTMANAGER_NCMP_REJECT: () => {
        if (typeof window.__npcmp !== 'function') return false;
        window.__npcmp('reject');
        return true;
    },
    EVAL_CONSENTMANAGER_NCMP_ACCEPT: () => {
        if (typeof window.__npcmp !== 'function') return false;
        window.__npcmp('save');
        return true;
    },
    EVAL_COOKIEBOT_1: () => !!window.Cookiebot,
    EVAL_COOKIEBOT_2: () => !window.Cookiebot.hasResponse && window.Cookiebot.dialog?.visible === true,
    EVAL_COOKIEBOT_3: () => window.Cookiebot.withdraw() || true,
    EVAL_COOKIEBOT_4: () => window.Cookiebot.hide() || true,
    EVAL_COOKIEBOT_5: () => window.Cookiebot.declined === true,
    EVAL_KLARO_1: () => {
        const config = globalThis.klaroConfig || (globalThis.klaro?.getManager && globalThis.klaro.getManager().config);
        if (!config) {
            // with no klaro globals, we can't test on this page
            return true;
        }
        const optionalServices = (config.services || config.apps).filter((s) => !s.required).map((s) => s.name);
        if (klaro && klaro.getManager) {
            const manager = klaro.getManager();
            return optionalServices.every((name) => !manager.consents[name]);
        } else if (klaroConfig && klaroConfig.storageMethod === 'cookie') {
            const cookieName = klaroConfig.cookieName || klaroConfig.storageName;
            const consents = JSON.parse(
                decodeURIComponent(
                    document.cookie
                        .split(';')
                        .find((c) => c.trim().startsWith(cookieName))
                        .split('=')[1],
                ),
            );
            return Object.keys(consents)
                .filter((k) => optionalServices.includes(k))
                .every((k) => consents[k] === false);
        }
    },
    EVAL_KLARO_OPEN_POPUP: () => {
        klaro.show(undefined, true);
    },
    EVAL_KLARO_TRY_API_OPT_OUT: () => {
        if (window.klaro && typeof klaro.show === 'function' && typeof klaro.getManager === 'function') {
            try {
                // opt-out directly via API
                klaro.getManager().changeAll(false);
                klaro.getManager().saveAndApplyConsents();
                return true;
            } catch (e) {
                console.warn(e);
                return false;
            }
        }
        return false;
    },
    EVAL_ONETRUST_1: () => window.OnetrustActiveGroups.split(',').filter((s) => s.length > 0).length <= 1,
    EVAL_TRUSTARC_TOP: () => window && window.truste && window.truste.eu.bindMap.prefCookie === '0',
    // sites can rename the preference cookie, and regions where TrustArc sets no consent have no name for it
    EVAL_TRUSTARC_NO_CHOICE_STORED: () => {
        const eu = window.truste?.eu;
        return !!eu?.bindMap && !!eu.COOKIE_PREF_NAME && !eu.bindMap.prefCookie && !document.cookie.includes(`${eu.COOKIE_PREF_NAME}=`);
    },
    // with expressed consent TrustArc opens the preference center instead, which has its own rule
    EVAL_TRUSTARC_IMPLIED_CONSENT_OPEN: () => {
        const eu = window.truste?.eu;
        return (
            eu?.bindMap?.behavior === 'implied' &&
            !!eu.COOKIE_PREF_NAME &&
            !eu.bindMap.prefCookie &&
            !document.cookie.includes(`${eu.COOKIE_PREF_NAME}=`)
        );
    },
    // checks the cookie because prefCookie is already set before the choice is stored; 0 is the "required only" level
    EVAL_TRUSTARC_REQUIRED_ONLY_STORED: () => document.cookie.includes(`${window.truste?.eu?.COOKIE_PREF_NAME || 'notice_preferences'}=0:`),
    // only closes the preference center, it does not store a choice
    EVAL_TRUSTARC_CLOSE_PREF_CENTER: () => !!window.truste?.eu?.prefclose?.(),
    // returns before the choice is stored
    EVAL_TRUSTARC_API_OPT_OUT: () => {
        if (typeof window.truste?.cma?.callApi !== 'function') return false;
        // until the categories are known the call is queued for up to 20s, and could then override the user's own choice
        if (window.truste.util?.needsCategoryIndexes?.() && !window.truste.eu?.bindMap?.categoriesIndexesFromReferer) return false;
        // 1 is the "required only" level
        const result = window.truste.cma.callApi('setConsentLevels', window.location.hostname, [1]);
        return !result?.error;
    },
    EVAL_TRUSTARC_FRAME_TEST: () => window && window.QueryString && window.QueryString.preferences === '0',
    EVAL_TRUSTARC_FRAME_GTM: () => window && window.QueryString && window.QueryString.gtm === '1',

    // declarative rules
    EVAL_ACCEPTRICS_TEST: () =>
        Object.values(JSON.parse(localStorage.getItem('__acceptrics_settings')).purposes).every((purpose) => purpose === 'rejected'),
    EVAL_ADOPT_TEST: () => !!localStorage.getItem('adoptConsentMode'),
    EVAL_ADULTFRIENDFINDER_TEST: () => !!localStorage.getItem('cookieConsent'),
    EVAL_AYLO_COOKIE_MANAGER_READY: () => !!(window.wl_cookie_consent_manager || window._Cookie_Consent_Manager_brand),
    // the close handler listens for mouseup, which element.click() does not dispatch
    EVAL_BING_NOTICE_CLOSE: () => {
        const close = document.querySelector('#bnp_ttc_close');
        close.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window }));
        close.click();
        return true;
    },
    EVAL_BIGCOMMERCE_CONSENT_MANAGER_DETECT: () => !!(window.consentManager && window.consentManager.version),
    EVAL_BOBSWATCHES_DENY: () => {
        if (!window.BWConsent) return false;
        // same path as the dialog's Escape key handler
        window.BWConsent.deny('banner_dismissed');
        return true;
    },
    // Rocket Loader re-fires DOMContentLoaded, which re-opens the dialog; wait until it has finished
    EVAL_BOBSWATCHES_READY: () => document.readyState === 'complete' && (!window.__cfQR || !!window.__cfRLUnblockHandlers),
    EVAL_BORLABS_0: () =>
        !JSON.parse(
            decodeURIComponent(
                document.cookie
                    .split(';')
                    .find((c) => c.indexOf('borlabs-cookie') !== -1)
                    .split('=', 2)[1],
            ),
        ).consents.statistics,
    EVAL_CC_BANNER2_0: () => !!document.cookie.match(/sncc=[^;]+D%3Dtrue/),
    // saves the CMP's own "always active" (necessary only) value, as its dismiss/deny/GPC handlers do
    EVAL_CLARIP_OPT_OUT: () => {
        const m = window.claripCookieManager;
        if (!m || typeof m.saveCookiePreferences !== 'function' || !m.$cookieAlwaysActiveValue) {
            return false;
        }
        m.saveCookiePreferences('banner', m.$cookieAlwaysActiveValue);
        return true;
    },
    EVAL_CLARIP_TEST: () => {
        const m = window.claripCookieManager;
        return !!m && !!m.$cookieAlwaysActiveValue && m.getCookie(m.$claripCookieName) === m.$cookieAlwaysActiveValue;
    },
    // the close icon is an SVG, which has no click() method
    EVAL_COOKIE_POPUP_CLOSE: () =>
        document.querySelector('#cookie-popup #close-cookies').dispatchEvent(new MouseEvent('click', { bubbles: true })) || true,
    EVAL_COOKIE_LAW_INFO_0: () => {
        if (CLI.disableAllCookies) CLI.disableAllCookies();
        if (CLI.reject_close) CLI.reject_close();
        document.body.classList.remove('cli-barmodal-open');
        return true;
    },
    EVAL_COOKIE_LAW_INFO_DETECT: () => !!window.CLI,
    // plugin 1.5.x has no window.CLI; the script check covers pages where it failed to load
    EVAL_COOKIE_LAW_INFO_LEGACY_DETECT: () =>
        !window.CLI && (typeof window.cli_show_cookiebar === 'function' || !!document.querySelector('script[src*="cookielawinfo"]')),
    EVAL_COOKIEFIRST_0: () =>
        ((o) => o.performance === false && o.functional === false && o.advertising === false)(
            JSON.parse(
                decodeURIComponent(
                    document.cookie
                        .split(';')
                        .find((c) => c.indexOf('cookiefirst') !== -1)
                        .trim(),
                ).split('=')[1],
            ),
        ),
    EVAL_COOKIEFIRST_1: () =>
        document
            .querySelectorAll('button[data-cookiefirst-accent-color=true][role=checkbox]:not([disabled])')
            .forEach((i) => i.getAttribute('aria-checked') === 'true' && i.click()) || true,
    EVAL_COOKIEINFORMATION_0: () => CookieInformation.declineAllCategories() || true,
    EVAL_COOKIEINFORMATION_1: () => CookieInformation.submitAllCategories() || true,
    // banner button order and meaning are configurable per site, so set the consent levels through the public API
    EVAL_COOKIEREPORTS_OPT_OUT: () => {
        const cr = window._cookiereports;
        if (typeof cr?.saveConsent !== 'function') return false;
        cr.saveConsent({ 1: true, 2: false, 3: false, 4: false, 5: false });
        cr.processConsent('banner', { trigger: 'ok' });
        cr.hideBanner();
        return true;
    },
    EVAL_COOKIEREPORTS_OPT_IN: () => {
        const cr = window._cookiereports;
        if (typeof cr?.saveConsent !== 'function') return false;
        cr.saveConsent({ 1: true, 2: true, 3: true, 4: true, 5: true });
        cr.processConsent('banner', { trigger: 'ok' });
        cr.hideBanner();
        return true;
    },
    EVAL_COOKIEREPORTS_TEST: () => {
        const levels = window._cookiereports?.loadConsent?.();
        return !!levels && Object.keys(levels).length > 0 && Object.values(levels).every((v) => !v);
    },
    // turn the single-button form into a decline submission, same fields as the CMP's own decline form
    EVAL_EE_CONSENT_DECLINE_0: () =>
        document.querySelectorAll('#cookieConsentFormAccept input[name^="ee:cookies_"]').forEach((i) => (i.value = 'n')) || true,
    // banner buttons are site-configured, but all of them call the SDK
    EVAL_EFILLI_REJECT: () => window.efilliSdk.consentManager.rejectAll() || true,
    EVAL_EFILLI_ACCEPT: () => window.efilliSdk.consentManager.acceptAll() || true,
    EVAL_EFILLI_TEST: () => {
        const categories = window.efilliSdk?.consentManager?.getSavedConsent?.()?.categories;
        return !!categories && Object.entries(categories).every(([name, allowed]) => name === 'essential' || !allowed);
    },
    EVAL_ETSY_0: () =>
        document.querySelectorAll('.gdpr-overlay-body input').forEach((toggle) => {
            toggle.checked = false;
        }) || true,
    EVAL_ETSY_1: () => document.querySelector('.gdpr-overlay-view button[data-wt-overlay-close]').click() || true,
    EVAL_EZOIC_0: () => ezCMP.handleAcceptAllClick(),
    // the sticky banner's close icon is an SVG, which has no click() method
    EVAL_FAPHOUSE_STICKY_CLOSE: () => {
        document.querySelector('.manage-cookie-sticky-banner .icon_close')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return !document.querySelector('.manage-cookie-sticky-banner');
    },
    EVAL_FIDES_DETECT_POPUP: () => window.Fides?.initialized,
    // Zero while the embedding page still keeps the consent iframe collapsed.
    EVAL_IFRAME_SHOWN: () => window.innerHeight > 0,
    EVAL_IUBENDA_0: () =>
        document.querySelectorAll('.purposes-item input[type=checkbox]:not([disabled])').forEach((x) => {
            if (x.checked) x.click();
        }) || true,
    EVAL_IUBENDA_1: () => !!document.cookie.match(/_iub_cs-\d+=/),
    EVAL_KALLES_THEME_TEST: () => {
        const consent = window.Shopify.customerPrivacy.currentVisitorConsent();
        return consent.marketing === 'no' && consent.analytics === 'no';
    },
    EVAL_KOODOMOBILE_TEST: () =>
        decodeURIComponent(atob(document.cookie.match(/cookieAcknowledge2=([^;]+)/)[1])).includes('"analytics_storage":"denied"'),
    EVAL_KROWN_COOKIE_BANNER_TEST: () => localStorage.getItem('krown-cookie-banner') === 'true',
    // the decline handler listens for mouseup/touchend, which element.click() does not dispatch
    EVAL_LETHPOLYTECH_DECLINE: () =>
        document
            .querySelector('.consent-banner .cookie-decline')
            .dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window })) || true,
    // reading a cross-origin parent's document throws
    EVAL_MERCADOLIBRE_CROSS_ORIGIN_PARENT: () => {
        try {
            return !window.parent.document;
        } catch (e) {
            return true;
        }
    },
    // the embedded preferences page saves its current toggles on this message, normally sent by the parent's Save button
    EVAL_MERCADOLIBRE_SAVE: () => window.postMessage({ eventName: 'saveCookiesPreference' }, '*') || true,
    EVAL_MICROSOFT_0: () =>
        Array.from(document.querySelectorAll('div > button'))
            .filter((el) => el.innerText.match('Reject|Ablehnen'))[0]
            .click() || true,
    EVAL_MICROSOFT_1: () =>
        Array.from(document.querySelectorAll('div > button'))
            .filter((el) => el.innerText.match('Accept|Annehmen'))[0]
            .click() || true,
    EVAL_MICROSOFT_2: () => !!document.cookie.match('MSCC|GHCC'),
    EVAL_MOOVE_0: () =>
        document.querySelectorAll('#moove_gdpr_cookie_modal input').forEach((i) => {
            if (!i.disabled) i.checked = i.name === 'moove_gdpr_strict_cookies' || i.id === 'moove_gdpr_strict_cookies';
        }) || true,
    // the site reloads on banner button clicks, which can abort the SDK's deferred save
    EVAL_NFL_ONETRUST_ALLOW_ALL: () => {
        window.OneTrust.AllowAll();
        return true;
    },
    EVAL_NFL_ONETRUST_REJECT_ALL: () => {
        window.OneTrust.RejectAll();
        return true;
    },
    EVAL_OSANO_DETECT: () => !!window.Osano?.cm?.dialogOpen,
    EVAL_PANDECTES_TEST: () =>
        document.cookie.includes('_pandectes_gdpr=') &&
        JSON.parse(
            atob(
                document.cookie
                    .split(';')
                    .find((s) => s.trim().startsWith('_pandectes_gdpr'))
                    .split('=')[1],
            ),
        ).status === 'deny',
    EVAL_PORSCHE_USERCENTRICS_TEST: () => JSON.parse(localStorage.getItem('uc_settings')).services.some((s) => !s.status),
    EVAL_POVR_GOBACK: () => window.history.back() || true,
    EVAL_PUBTECH_0: () =>
        document.cookie.includes('euconsent-v2') &&
        (document.cookie.match(/.YAAAAAAAAAAA/) || document.cookie.match(/.aAAAAAAAAAAA/) || document.cookie.match(/.YAAACFgAAAAA/)),
    EVAL_SHOPIFY_TEST: () =>
        document.cookie.includes('gdpr_cookie_consent=0') ||
        (document.cookie.includes('_tracking_consent=') &&
            JSON.parse(
                decodeURIComponent(
                    document.cookie
                        .split(';')
                        .find((s) => s.trim().startsWith('_tracking_consent'))
                        .split('=')[1],
                ),
            ).purposes.a === false),
    // false is the site's own "no personalised ads" choice; it can throw after saving it, so the rule checks the result
    EVAL_SINEMALAR_0: () => {
        try {
            dismissCookieDisclaimer(false);
        } catch {}
        return true;
    },
    EVAL_SKYSCANNER_TEST: () => {
        const value = document.cookie.match(/_ketch_consent_v1_=([^;]+)/)?.[1];
        try {
            return JSON.parse(atob(decodeURIComponent(value))).advertising_and_related_technologies.status === 'denied';
        } catch (e) {
            return false;
        }
    },
    EVAL_SIRDATA_UNBLOCK_SCROLL: () => {
        document.documentElement.classList.forEach((cls) => {
            if (cls.startsWith('sd-cmp-')) document.documentElement.classList.remove(cls);
        });
        return true;
    },
    EVAL_SOURCEPOINT_RESTORE_SCROLL: () => {
        // Sourcepoint scrolls back to this saved position when it unlocks; we unlock instead, so restore and clear it
        const root = document.documentElement;
        const saved = root.dataset.previousScrollY;
        if (saved && saved !== 'null') {
            root.dataset.previousScrollY = 'null';
            const y = -parseInt(saved, 10);
            if (y > 0 && window.scrollY === 0) {
                const behavior = root.style.scrollBehavior;
                root.style.scrollBehavior = 'auto';
                window.scrollTo(0, y);
                root.style.scrollBehavior = behavior;
            }
        }
        // Sourcepoint re-locks after a bfcache restore, which autoconsent does not re-run for
        window.addEventListener('pagehide', () => {
            if (root.dataset.previousScrollY) root.dataset.previousScrollY = 'null';
        });
        return true;
    },
    EVAL_SS_COM_OPT_OUT: () => _gdpr_confirm(false) || true,
    EVAL_SS_COM_TEST: () => /-necessary$/.test(localStorage.getItem('ss_cc')),
    EVAL_STEAMPOWERED_0: () =>
        JSON.parse(
            decodeURIComponent(
                document.cookie
                    .split(';')
                    .find((s) => s.trim().startsWith('cookieSettings'))
                    .split('=')[1],
            ),
        ).preference_state === 2,
    EVAL_TARTEAUCITRON_0: () => tarteaucitron.userInterface.respondAll(false) || true,
    EVAL_TARTEAUCITRON_1: () => tarteaucitron.userInterface.respondAll(true) || true,
    EVAL_TARTEAUCITRON_2: () => document.cookie.match(/tarteaucitron=[^;]*/)?.[0].includes('false'),
    EVAL_TEALIUM_0: () => typeof window.utag !== 'undefined' && typeof utag.gdpr === 'object',
    EVAL_TEALIUM_1: () => utag.gdpr.setConsentValue(false) || true,
    EVAL_TEALIUM_DONOTSELL: () => utag.gdpr.dns?.setDnsState(false) || true,
    EVAL_TEALIUM_2: () => utag.gdpr.setConsentValue(true) || true,
    EVAL_TEALIUM_3: () => utag.gdpr.getConsentState() !== 1,
    EVAL_TEALIUM_DONOTSELL_CHECK: () => utag.gdpr.dns?.getDnsState() !== 1,
    // 0 means no stored decision; otherwise the user reopened the prompt themselves
    EVAL_TEALIUM_NO_DECISION: () => utag.gdpr.getConsentState() === 0,
    EVAL_TESTCMP_STEP: () => !!document.querySelector('#reject-all'),
    EVAL_TESTCMP_0: () => window.results.results[0] === 'button_clicked',
    EVAL_TESTCMP_COSMETIC_0: () => window.results.results[0] === 'banner_hidden',
    EVAL_TRANSCEND_POPUP_OPEN: () => {
        // without the API, rely on the DOM check alone
        if (typeof window.transcend?.getViewState !== 'function') return true;
        return !['Hidden', 'Closed', 'Collapsed'].includes(window.transcend.getViewState());
    },
    // hide through the Transcend API, so the site can still reopen its consent settings
    EVAL_TRANSCEND_HIDE: () => {
        if (typeof window.transcend?.hideConsentManager !== 'function') return false;
        window.transcend.hideConsentManager();
        return true;
    },
    // some sites keep the page inert until Transcend emits a closed view state, and re-lock it on in-app navigation
    EVAL_TRANSCEND_HIDE_ON_LOCK: () => {
        if (typeof window.transcend?.hideConsentManager !== 'function') return false;
        const isLocked = () => !!document.querySelector('body > [inert]');
        if (isLocked()) window.transcend.hideConsentManager();
        new MutationObserver(() => {
            if (isLocked()) window.transcend.hideConsentManager();
        }).observe(document.body, { attributes: true, attributeFilter: ['inert'], subtree: true });
        return true;
    },
    // Same handler the banner buttons call; which button refuses differs per template.
    EVAL_TRUSTCOMMANDER_BANNER_SHOWN: () => {
        const wrapper = document.getElementById('tc-privacy-wrapper');
        return !!wrapper && getComputedStyle(wrapper).visibility !== 'hidden';
    },
    EVAL_TRUSTCOMMANDER_OPTIN: () => {
        if (typeof window.tC?.privacy?.clickBanner !== 'function') return false;
        window.tC.privacy.clickBanner('optin');
        return true;
    },
    EVAL_TRUSTCOMMANDER_OPTOUT: () => {
        if (typeof window.tC?.privacy?.clickBanner !== 'function') return false;
        window.tC.privacy.clickBanner('optout');
        return true;
    },
    EVAL_USERCENTRICS_API_0: () => typeof UC_UI === 'object',
    EVAL_USERCENTRICS_API_1: () => !!UC_UI.closeCMP(),
    EVAL_USERCENTRICS_API_2: () => !!UC_UI.denyAllConsents(),
    EVAL_USERCENTRICS_API_3: () => !!UC_UI.acceptAllConsents(),
    EVAL_USERCENTRICS_API_4: () => !!UC_UI.closeCMP(),
    EVAL_USERCENTRICS_API_5: () => UC_UI.areAllConsentsAccepted() === true,
    EVAL_USERCENTRICS_API_6: () => UC_UI.areAllConsentsAccepted() === false,
    EVAL_WBD_LTP_CLOSE: () => document.querySelector('dialog#ltp-dialog').close() || true,
    EVAL_WBD_LTP_REMOVE_INERT: () => document.querySelectorAll('body > [inert]').forEach((e) => e.removeAttribute('inert')) || true,
    EVAL_ZOHO_TEST: () => localStorage.getItem('zglobal_Acookie_optOut') === '3',
};

export function getFunctionBody(snippetFunc: () => any) {
    const snippetStr = snippetFunc.toString();
    return `(${snippetStr})()`;
}
