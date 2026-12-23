# v19.6.0 (Wed Dec 23 2026)

#### Rules

- consentmanager.net: fix early opt-outs, shadow-root notices and pay-or-consent walls [#3940](https://github.com/duckduckgo/autoconsent/pull/3940) ([@muodov](https://github.com/muodov))
- Rule update: CPM crawl cluster #1462: der-postillon.com (blogger-cookie-notice|inert, 2 sites) [#3938](https://github.com/duckduckgo/autoconsent/pull/3938) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #3109: dnschecker.org [#3939](https://github.com/duckduckgo/autoconsent/pull/3939) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Heuristics: exclude Polish age gates [#3941](https://github.com/duckduckgo/autoconsent/pull/3941) ([@muodov](https://github.com/muodov))
- Rule sweep: remove 3, fix 2, add 1, update specs of 2 rules [#3936](https://github.com/duckduckgo/autoconsent/pull/3936) ([@daxtheduck](https://github.com/daxtheduck))
- Handle the ntv.com.tr notice bar and Sirdata's GPC notice, skip empty Efilli elements [#3935](https://github.com/duckduckgo/autoconsent/pull/3935) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #5745: weahunter.com [#3933](https://github.com/duckduckgo/autoconsent/pull/3933) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #6390: sinemalar.com [#3930](https://github.com/duckduckgo/autoconsent/pull/3930) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM feedback: abt.com [#3928](https://github.com/duckduckgo/autoconsent/pull/3928) ([@daxtheduck](https://github.com/daxtheduck))
- Add rule for china-airlines.com [#3934](https://github.com/duckduckgo/autoconsent/pull/3934) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v19.5.0 (Mon Dec 21 2026)

#### Rules

- Rule update: CPM crawl #5118: hardwareluxx.de [#3808](https://github.com/duckduckgo/autoconsent/pull/3808) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #3157: haberturk.com [#3926](https://github.com/duckduckgo/autoconsent/pull/3926) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: Sirdata [#3906](https://github.com/duckduckgo/autoconsent/pull/3906) ([@mgurgel](https://github.com/mgurgel) [@muodov](https://github.com/muodov))
- Rule update: add angular-docs [#3925](https://github.com/duckduckgo/autoconsent/pull/3925) ([@muodov](https://github.com/muodov))
- Rule update: CPM crawl #1396: kariyer.net [#3911](https://github.com/duckduckgo/autoconsent/pull/3911) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #2439: lmu-klinikum.de [#3807](https://github.com/duckduckgo/autoconsent/pull/3807) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #16106: cna.com.tw [#3920](https://github.com/duckduckgo/autoconsent/pull/3920) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule sweep: update specs of 1 rules [#3919](https://github.com/duckduckgo/autoconsent/pull/3919) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iubenda-ui-v2 [#3918](https://github.com/duckduckgo/autoconsent/pull/3918) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bigcrunch [#3915](https://github.com/duckduckgo/autoconsent/pull/3915) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #2375: alarabiya.net [#3924](https://github.com/duckduckgo/autoconsent/pull/3924) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #1067: stheadline.com [#3923](https://github.com/duckduckgo/autoconsent/pull/3923) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #2093: nv.ua [#3922](https://github.com/duckduckgo/autoconsent/pull/3922) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- wbd-legal-terms: clear inert before hiding the CNN modal [#3917](https://github.com/duckduckgo/autoconsent/pull/3917) ([@muodov](https://github.com/muodov))
- Rule sweep: remove 2, update specs of 3 rules [#3912](https://github.com/duckduckgo/autoconsent/pull/3912) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))

#### Dependencies

- Bump the dev-dependencies group across 1 directory with 9 updates [#3755](https://github.com/duckduckgo/autoconsent/pull/3755) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### CI / Release Automation

- Post the Tests / Changed files status to the PR head when the head is a merge commit [#3913](https://github.com/duckduckgo/autoconsent/pull/3913) ([@mgurgel](https://github.com/mgurgel))
- Wait for npm to serve the release before propagating it [#3606](https://github.com/duckduckgo/autoconsent/pull/3606) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))
- Enable auto-merge on Windows update PRs and update the app PR text [#3904](https://github.com/duckduckgo/autoconsent/pull/3904) ([@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Marcos Gurgel ([@mgurgel](https://github.com/mgurgel))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v19.4.0 (Fri Dec 18 2026)

#### Rules

- Rule sweep: remove 1, fix 2, update specs of 3 rules [#3908](https://github.com/duckduckgo/autoconsent/pull/3908) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: CPM crawl #17075: irasutoya.com [#3907](https://github.com/duckduckgo/autoconsent/pull/3907) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule sweep: remove 2, replace 1, fix 1, add 1, update specs of 3 rules [#3905](https://github.com/duckduckgo/autoconsent/pull/3905) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule sweep: remove 1, fix 1, update specs of 1 rules [#3909](https://github.com/duckduckgo/autoconsent/pull/3909) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: funding-choices-us [#3910](https://github.com/duckduckgo/autoconsent/pull/3910) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tamiyausa.com [#3903](https://github.com/duckduckgo/autoconsent/pull/3903) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 7, fix 1, update specs of 4 rules [#3811](https://github.com/duckduckgo/autoconsent/pull/3811) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### Enhancements

- Opt out of a late Funding Choices dialog after another CMP's opt-out [#3457](https://github.com/duckduckgo/autoconsent/pull/3457) ([@muodov](https://github.com/muodov))

#### Performance

- Make generic detectCmp checks cheaper: gate XPaths, split #id lists [#3902](https://github.com/duckduckgo/autoconsent/pull/3902) ([@muodov](https://github.com/muodov))
- Check generic-stage CMP rules in batches [#3754](https://github.com/duckduckgo/autoconsent/pull/3754) ([@muodov](https://github.com/muodov))

#### CI / Release Automation

- Write rules to features/autoconsent.jsonc in privacy-configuration [#3901](https://github.com/duckduckgo/autoconsent/pull/3901) ([@jonathanKingston](https://github.com/jonathanKingston))

#### Authors: 5

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Jonathan Kingston ([@jonathanKingston](https://github.com/jonathanKingston))
- Marcos Gurgel ([@mgurgel](https://github.com/mgurgel))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v19.3.0 (Thu Dec 17 2026)

#### Rules

- Rule update: bundesarchiv-cookiebanner [#3900](https://github.com/duckduckgo/autoconsent/pull/3900) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #3493: renater.fr [#3899](https://github.com/duckduckgo/autoconsent/pull/3899) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dinelpris [#3883](https://github.com/duckduckgo/autoconsent/pull/3883) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: christianiateaterscene [#3858](https://github.com/duckduckgo/autoconsent/pull/3858) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rentersrente.no [#3823](https://github.com/duckduckgo/autoconsent/pull/3823) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tirto-id [#3614](https://github.com/duckduckgo/autoconsent/pull/3614) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bb.com.br [#3613](https://github.com/duckduckgo/autoconsent/pull/3613) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: visma-gat [#3885](https://github.com/duckduckgo/autoconsent/pull/3885) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tripla [#3875](https://github.com/duckduckgo/autoconsent/pull/3875) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nst-gdpr-consent [#3850](https://github.com/duckduckgo/autoconsent/pull/3850) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: viagogo [#3746](https://github.com/duckduckgo/autoconsent/pull/3746) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: dhgate [#3706](https://github.com/duckduckgo/autoconsent/pull/3706) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: burpee.com, plumrocket-cookie-consent [#3645](https://github.com/duckduckgo/autoconsent/pull/3645) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: CPM crawl #13828: jobfh.live [#3898](https://github.com/duckduckgo/autoconsent/pull/3898) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM feedback: bobswatches.com [#3809](https://github.com/duckduckgo/autoconsent/pull/3809) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #6866: ilmatieteenlaitos.fi [#3897](https://github.com/duckduckgo/autoconsent/pull/3897) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: erlenbach-ch [#3894](https://github.com/duckduckgo/autoconsent/pull/3894) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meplayable [#3893](https://github.com/duckduckgo/autoconsent/pull/3893) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bip-cookies-info [#3821](https://github.com/duckduckgo/autoconsent/pull/3821) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))

#### Other

- Revert "Rule update: CPM feedback: blabbermouth.net" [#3896](https://github.com/duckduckgo/autoconsent/pull/3896) ([@mgurgel](https://github.com/mgurgel))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Marcos Gurgel ([@mgurgel](https://github.com/mgurgel))

---

# v19.2.0 (Wed Dec 16 2026)

#### Rules

- Rule update: nrcookie [#3890](https://github.com/duckduckgo/autoconsent/pull/3890) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kurspisania.pl [#3889](https://github.com/duckduckgo/autoconsent/pull/3889) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: foundry-modal-strip [#3888](https://github.com/duckduckgo/autoconsent/pull/3888) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cskejsaren.se [#3887](https://github.com/duckduckgo/autoconsent/pull/3887) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: servisa.ch [#3886](https://github.com/duckduckgo/autoconsent/pull/3886) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vortex-privacy-notification [#3884](https://github.com/duckduckgo/autoconsent/pull/3884) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kangur-mat.pl [#3882](https://github.com/duckduckgo/autoconsent/pull/3882) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orion.ch [#3881](https://github.com/duckduckgo/autoconsent/pull/3881) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: thedailypack [#3880](https://github.com/duckduckgo/autoconsent/pull/3880) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-bar-eu-v1 [#3879](https://github.com/duckduckgo/autoconsent/pull/3879) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: obt.ch [#3878](https://github.com/duckduckgo/autoconsent/pull/3878) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-eu-banner [#3877](https://github.com/duckduckgo/autoconsent/pull/3877) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dtm-ui-cookies-popup [#3876](https://github.com/duckduckgo/autoconsent/pull/3876) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nfgab [#3874](https://github.com/duckduckgo/autoconsent/pull/3874) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ambition [#3873](https://github.com/duckduckgo/autoconsent/pull/3873) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: silverstripe-cookie-note-notice, silverstripe-cookie-note [#3872](https://github.com/duckduckgo/autoconsent/pull/3872) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-msg-close [#3871](https://github.com/duckduckgo/autoconsent/pull/3871) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: compass-matematyka [#3870](https://github.com/duckduckgo/autoconsent/pull/3870) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: silverstripe-gdpr-cookies [#3869](https://github.com/duckduckgo/autoconsent/pull/3869) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: insert-privacy-policy [#3868](https://github.com/duckduckgo/autoconsent/pull/3868) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fantask-dk [#3867](https://github.com/duckduckgo/autoconsent/pull/3867) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-form-notice [#3866](https://github.com/duckduckgo/autoconsent/pull/3866) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: artglassvista [#3865](https://github.com/duckduckgo/autoconsent/pull/3865) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: muziker [#3864](https://github.com/duckduckgo/autoconsent/pull/3864) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: argus-consent [#3863](https://github.com/duckduckgo/autoconsent/pull/3863) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: polynorm [#3862](https://github.com/duckduckgo/autoconsent/pull/3862) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: svemo [#3861](https://github.com/duckduckgo/autoconsent/pull/3861) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-popup-x-icon [#3860](https://github.com/duckduckgo/autoconsent/pull/3860) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: klicket-se [#3859](https://github.com/duckduckgo/autoconsent/pull/3859) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cuboss [#3857](https://github.com/duckduckgo/autoconsent/pull/3857) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: parcaia.ch [#3856](https://github.com/duckduckgo/autoconsent/pull/3856) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nur-cookiewall [#3855](https://github.com/duckduckgo/autoconsent/pull/3855) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: seiko-clock [#3854](https://github.com/duckduckgo/autoconsent/pull/3854) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: noweopony-pl [#3853](https://github.com/duckduckgo/autoconsent/pull/3853) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hakopro-jp [#3852](https://github.com/duckduckgo/autoconsent/pull/3852) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: niveax [#3851](https://github.com/duckduckgo/autoconsent/pull/3851) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: welcia-group [#3849](https://github.com/duckduckgo/autoconsent/pull/3849) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tokaikisen.co.jp [#3848](https://github.com/duckduckgo/autoconsent/pull/3848) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tutlo [#3847](https://github.com/duckduckgo/autoconsent/pull/3847) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: beautyamora-com-au [#3846](https://github.com/duckduckgo/autoconsent/pull/3846) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cinemafrontier-net [#3844](https://github.com/duckduckgo/autoconsent/pull/3844) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookienotice-agree-close-jp [#3843](https://github.com/duckduckgo/autoconsent/pull/3843) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: abicart [#3842](https://github.com/duckduckgo/autoconsent/pull/3842) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dobarkod-cookiebanner [#3841](https://github.com/duckduckgo/autoconsent/pull/3841) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ryukakusan.co.jp [#3840](https://github.com/duckduckgo/autoconsent/pull/3840) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: librettidopera.it [#3839](https://github.com/duckduckgo/autoconsent/pull/3839) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fdcp-co-jp [#3838](https://github.com/duckduckgo/autoconsent/pull/3838) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: publidok [#3837](https://github.com/duckduckgo/autoconsent/pull/3837) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pfron-gov-pl [#3836](https://github.com/duckduckgo/autoconsent/pull/3836) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vintagery [#3835](https://github.com/duckduckgo/autoconsent/pull/3835) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tigerairtw [#3834](https://github.com/duckduckgo/autoconsent/pull/3834) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: walla.co.il [#3833](https://github.com/duckduckgo/autoconsent/pull/3833) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sap-successfactors-careers [#3832](https://github.com/duckduckgo/autoconsent/pull/3832) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pubtech [#3831](https://github.com/duckduckgo/autoconsent/pull/3831) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mercusys [#3830](https://github.com/duckduckgo/autoconsent/pull/3830) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: heuristic-cms-pl [#3829](https://github.com/duckduckgo/autoconsent/pull/3829) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vandkunsten.com [#3828](https://github.com/duckduckgo/autoconsent/pull/3828) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: creative.com [#3827](https://github.com/duckduckgo/autoconsent/pull/3827) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: frigg-cookiewarning [#3826](https://github.com/duckduckgo/autoconsent/pull/3826) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopify-warehouse-cookie-bar [#3825](https://github.com/duckduckgo/autoconsent/pull/3825) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kartotekaonline.pl [#3824](https://github.com/duckduckgo/autoconsent/pull/3824) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: roundshot [#3820](https://github.com/duckduckgo/autoconsent/pull/3820) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uchi.ru [#3819](https://github.com/duckduckgo/autoconsent/pull/3819) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mercedes-benz-cmm [#3818](https://github.com/duckduckgo/autoconsent/pull/3818) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: speedtest-orange-pl [#3817](https://github.com/duckduckgo/autoconsent/pull/3817) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nazwa.pl [#3816](https://github.com/duckduckgo/autoconsent/pull/3816) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ivideon [#3815](https://github.com/duckduckgo/autoconsent/pull/3815) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: google-consent-standalone [#3814](https://github.com/duckduckgo/autoconsent/pull/3814) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lol24 [#3813](https://github.com/duckduckgo/autoconsent/pull/3813) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wordpress-wordads [#3812](https://github.com/duckduckgo/autoconsent/pull/3812) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM feedback: blabbermouth.net [#3810](https://github.com/duckduckgo/autoconsent/pull/3810) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1717: kinguin.net [#3806](https://github.com/duckduckgo/autoconsent/pull/3806) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 2, fix 1, update specs of 4 rules [#3805](https://github.com/duckduckgo/autoconsent/pull/3805) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: TrustArc-newcm [#3743](https://github.com/duckduckgo/autoconsent/pull/3743) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: digitalrepublic-ch [#3673](https://github.com/duckduckgo/autoconsent/pull/3673) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: ibase-cookie-settings [#3644](https://github.com/duckduckgo/autoconsent/pull/3644) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: super-pharm [#3636](https://github.com/duckduckgo/autoconsent/pull/3636) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: tabletki.ua [#3615](https://github.com/duckduckgo/autoconsent/pull/3615) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: eyec-framework [#3891](https://github.com/duckduckgo/autoconsent/pull/3891) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ihavecookies [#3786](https://github.com/duckduckgo/autoconsent/pull/3786) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: paf [#3784](https://github.com/duckduckgo/autoconsent/pull/3784) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: hipresta-cookie-banner [#3719](https://github.com/duckduckgo/autoconsent/pull/3719) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: ecn-cookie-notice [#3711](https://github.com/duckduckgo/autoconsent/pull/3711) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: opendatasoft [#3703](https://github.com/duckduckgo/autoconsent/pull/3703) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: lomography [#3696](https://github.com/duckduckgo/autoconsent/pull/3696) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: cg-barra-cookies [#3681](https://github.com/duckduckgo/autoconsent/pull/3681) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: axeptio [#3665](https://github.com/duckduckgo/autoconsent/pull/3665) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: datagrail [#3621](https://github.com/duckduckgo/autoconsent/pull/3621) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Marcos Gurgel ([@mgurgel](https://github.com/mgurgel))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v19.1.0 (Tue Dec 15 2026)

#### Rules

- Rule update: kajodata [#3804](https://github.com/duckduckgo/autoconsent/pull/3804) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lepsze-it [#3803](https://github.com/duckduckgo/autoconsent/pull/3803) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: webven [#3802](https://github.com/duckduckgo/autoconsent/pull/3802) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kanga [#3801](https://github.com/duckduckgo/autoconsent/pull/3801) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieknap-notice [#3800](https://github.com/duckduckgo/autoconsent/pull/3800) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: enklerevalg [#3799](https://github.com/duckduckgo/autoconsent/pull/3799) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: whcookies [#3798](https://github.com/duckduckgo/autoconsent/pull/3798) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gavle-konserthus [#3797](https://github.com/duckduckgo/autoconsent/pull/3797) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rbcs-cookie-consent [#3796](https://github.com/duckduckgo/autoconsent/pull/3796) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Complianz optin [#3795](https://github.com/duckduckgo/autoconsent/pull/3795) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-disclaimer-close-btn [#3794](https://github.com/duckduckgo/autoconsent/pull/3794) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: craft-complete-cookie-consent [#3793](https://github.com/duckduckgo/autoconsent/pull/3793) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: collaw [#3792](https://github.com/duckduckgo/autoconsent/pull/3792) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cs2gdpr [#3791](https://github.com/duckduckgo/autoconsent/pull/3791) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wb24-gdpr [#3789](https://github.com/duckduckgo/autoconsent/pull/3789) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: connectholland-cookie-consent, remove auto_FR_lalibrairie.com_0lt [#3788](https://github.com/duckduckgo/autoconsent/pull/3788) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: phenom-people [#3787](https://github.com/duckduckgo/autoconsent/pull/3787) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fr3ex-cookies [#3785](https://github.com/duckduckgo/autoconsent/pull/3785) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: flash-agt.com [#3783](https://github.com/duckduckgo/autoconsent/pull/3783) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: no-dial.com [#3782](https://github.com/duckduckgo/autoconsent/pull/3782) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: privacy-advisor [#3781](https://github.com/duckduckgo/autoconsent/pull/3781) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hicbc [#3780](https://github.com/duckduckgo/autoconsent/pull/3780) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tablesgenerator.com [#3779](https://github.com/duckduckgo/autoconsent/pull/3779) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: smcworld [#3778](https://github.com/duckduckgo/autoconsent/pull/3778) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: siwa-cookiebar [#3777](https://github.com/duckduckgo/autoconsent/pull/3777) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-agree-banner [#3776](https://github.com/duckduckgo/autoconsent/pull/3776) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cs-cookie-banner [#3775](https://github.com/duckduckgo/autoconsent/pull/3775) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: qwencloud [#3774](https://github.com/duckduckgo/autoconsent/pull/3774) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bstage [#3773](https://github.com/duckduckgo/autoconsent/pull/3773) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: viamichelin [#3772](https://github.com/duckduckgo/autoconsent/pull/3772) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: luv-escorts [#3771](https://github.com/duckduckgo/autoconsent/pull/3771) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shangri-la [#3769](https://github.com/duckduckgo/autoconsent/pull/3769) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-ify [#3768](https://github.com/duckduckgo/autoconsent/pull/3768) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sap-spartacus [#3766](https://github.com/duckduckgo/autoconsent/pull/3766) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#3765](https://github.com/duckduckgo/autoconsent/pull/3765) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: astro-cookie-banner [#3764](https://github.com/duckduckgo/autoconsent/pull/3764) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: coolstuff [#3763](https://github.com/duckduckgo/autoconsent/pull/3763) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: prestashop-gdpr-pro [#3762](https://github.com/duckduckgo/autoconsent/pull/3762) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tonerweb.no [#3760](https://github.com/duckduckgo/autoconsent/pull/3760) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kuhteilen [#3759](https://github.com/duckduckgo/autoconsent/pull/3759) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: whiterisk.ch [#3758](https://github.com/duckduckgo/autoconsent/pull/3758) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kalkylverket-se [#3757](https://github.com/duckduckgo/autoconsent/pull/3757) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: viivilla.se [#3756](https://github.com/duckduckgo/autoconsent/pull/3756) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #407: administracionelectronica.gob.es [#3753](https://github.com/duckduckgo/autoconsent/pull/3753) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: CPM crawl #7073: peakdesign.com [#3752](https://github.com/duckduckgo/autoconsent/pull/3752) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #6423: koodomobile.com [#3751](https://github.com/duckduckgo/autoconsent/pull/3751) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1833: uj.edu.pl [#3750](https://github.com/duckduckgo/autoconsent/pull/3750) ([@daxtheduck](https://github.com/daxtheduck) [@mgurgel](https://github.com/mgurgel))
- Rule update: CPM crawl #7856: universiteitleiden.nl [#3749](https://github.com/duckduckgo/autoconsent/pull/3749) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lightspeed-cookielaw-notice [#3708](https://github.com/duckduckgo/autoconsent/pull/3708) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eventbrite [#3790](https://github.com/duckduckgo/autoconsent/pull/3790) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Marcos Gurgel ([@mgurgel](https://github.com/mgurgel))

---

# v19.0.0 (Mon Dec 14 2026)

#### Rules

- Rule update: drawnames [#3745](https://github.com/duckduckgo/autoconsent/pull/3745) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pck-cookies [#3744](https://github.com/duckduckgo/autoconsent/pull/3744) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: santpau.cat [#3742](https://github.com/duckduckgo/autoconsent/pull/3742) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-banner-cmp [#3741](https://github.com/duckduckgo/autoconsent/pull/3741) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tecnomedia [#3740](https://github.com/duckduckgo/autoconsent/pull/3740) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: knuz.nl [#3739](https://github.com/duckduckgo/autoconsent/pull/3739) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: convenioslaborales [#3738](https://github.com/duckduckgo/autoconsent/pull/3738) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tirabol [#3737](https://github.com/duckduckgo/autoconsent/pull/3737) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yootheme-notification [#3736](https://github.com/duckduckgo/autoconsent/pull/3736) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: granollers-cat [#3735](https://github.com/duckduckgo/autoconsent/pull/3735) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: expressdigibooks [#3734](https://github.com/duckduckgo/autoconsent/pull/3734) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gnahs [#3733](https://github.com/duckduckgo/autoconsent/pull/3733) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: parchment-digitary [#3732](https://github.com/duckduckgo/autoconsent/pull/3732) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: miniguide.se [#3731](https://github.com/duckduckgo/autoconsent/pull/3731) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: creativesuspects-cookieconsent [#3730](https://github.com/duckduckgo/autoconsent/pull/3730) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieblock [#3729](https://github.com/duckduckgo/autoconsent/pull/3729) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: september-cookie-consent [#3728](https://github.com/duckduckgo/autoconsent/pull/3728) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consentmanager-ncmp [#3727](https://github.com/duckduckgo/autoconsent/pull/3727) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wielink-cookiebar [#3726](https://github.com/duckduckgo/autoconsent/pull/3726) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: boxtal [#3725](https://github.com/duckduckgo/autoconsent/pull/3725) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: boldr-cookies-notice [#3724](https://github.com/duckduckgo/autoconsent/pull/3724) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dsfr-consent-banner [#3723](https://github.com/duckduckgo/autoconsent/pull/3723) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: real-cookie-banner [#3722](https://github.com/duckduckgo/autoconsent/pull/3722) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: svr.nl [#3721](https://github.com/duckduckgo/autoconsent/pull/3721) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dictaly.com [#3720](https://github.com/duckduckgo/autoconsent/pull/3720) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: omolink [#3718](https://github.com/duckduckgo/autoconsent/pull/3718) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clustercms [#3717](https://github.com/duckduckgo/autoconsent/pull/3717) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: localguidegrancanaria [#3716](https://github.com/duckduckgo/autoconsent/pull/3716) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tilda [#3715](https://github.com/duckduckgo/autoconsent/pull/3715) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rotterdamsphilharmonisch.nl [#3714](https://github.com/duckduckgo/autoconsent/pull/3714) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pileouface-cosmetic [#3713](https://github.com/duckduckgo/autoconsent/pull/3713) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: parkroyal-ca [#3712](https://github.com/duckduckgo/autoconsent/pull/3712) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: menunu.nl [#3710](https://github.com/duckduckgo/autoconsent/pull/3710) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: add-cookiewet [#3709](https://github.com/duckduckgo/autoconsent/pull/3709) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: labelvier-cookie-engine [#3707](https://github.com/duckduckgo/autoconsent/pull/3707) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nhk.or.jp [#3705](https://github.com/duckduckgo/autoconsent/pull/3705) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: connectsites [#3704](https://github.com/duckduckgo/autoconsent/pull/3704) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: winterwelvaart [#3702](https://github.com/duckduckgo/autoconsent/pull/3702) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: promokodi.net [#3701](https://github.com/duckduckgo/autoconsent/pull/3701) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: olfastory [#3700](https://github.com/duckduckgo/autoconsent/pull/3700) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chamilo [#3699](https://github.com/duckduckgo/autoconsent/pull/3699) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: taschen [#3698](https://github.com/duckduckgo/autoconsent/pull/3698) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: websudoku-onetrust-frame [#3697](https://github.com/duckduckgo/autoconsent/pull/3697) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cochrane [#3695](https://github.com/duckduckgo/autoconsent/pull/3695) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eu-cookie-compliance-legacy [#3694](https://github.com/duckduckgo/autoconsent/pull/3694) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avia.ch [#3693](https://github.com/duckduckgo/autoconsent/pull/3693) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: listarobinson.es [#3692](https://github.com/duckduckgo/autoconsent/pull/3692) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arenanet [#3691](https://github.com/duckduckgo/autoconsent/pull/3691) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ethiopianairlines.com [#3689](https://github.com/duckduckgo/autoconsent/pull/3689) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-privacy-level [#3688](https://github.com/duckduckgo/autoconsent/pull/3688) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uwzorgonline.nl [#3687](https://github.com/duckduckgo/autoconsent/pull/3687) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: schibsted-gdpr-banner [#3686](https://github.com/duckduckgo/autoconsent/pull/3686) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jquery-gdpr-cookie [#3685](https://github.com/duckduckgo/autoconsent/pull/3685) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: van-der-valk [#3684](https://github.com/duckduckgo/autoconsent/pull/3684) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: escorteintime [#3683](https://github.com/duckduckgo/autoconsent/pull/3683) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: visualsoft [#3682](https://github.com/duckduckgo/autoconsent/pull/3682) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sumoshop [#3680](https://github.com/duckduckgo/autoconsent/pull/3680) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bsblookup.au [#3679](https://github.com/duckduckgo/autoconsent/pull/3679) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gamepoint [#3678](https://github.com/duckduckgo/autoconsent/pull/3678) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed [#3677](https://github.com/duckduckgo/autoconsent/pull/3677) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: creare-eu-cookie-law-banner [#3676](https://github.com/duckduckgo/autoconsent/pull/3676) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesconsentjs [#3675](https://github.com/duckduckgo/autoconsent/pull/3675) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: microbit-shared-assets [#3674](https://github.com/duckduckgo/autoconsent/pull/3674) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gtmotive-estimate [#3672](https://github.com/duckduckgo/autoconsent/pull/3672) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mett [#3671](https://github.com/duckduckgo/autoconsent/pull/3671) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hipsy [#3670](https://github.com/duckduckgo/autoconsent/pull/3670) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent-io [#3669](https://github.com/duckduckgo/autoconsent/pull/3669) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hu-manity [#3668](https://github.com/duckduckgo/autoconsent/pull/3668) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: banalytics-cookie-banner [#3667](https://github.com/duckduckgo/autoconsent/pull/3667) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mijnhva [#3666](https://github.com/duckduckgo/autoconsent/pull/3666) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rk-cc [#3664](https://github.com/duckduckgo/autoconsent/pull/3664) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: webstollen-eu-cookie [#3663](https://github.com/duckduckgo/autoconsent/pull/3663) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-studio [#3662](https://github.com/duckduckgo/autoconsent/pull/3662) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: atruvia-consent-layer [#3658](https://github.com/duckduckgo/autoconsent/pull/3658) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-consent-dialogue [#3657](https://github.com/duckduckgo/autoconsent/pull/3657) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: speedtest-consent [#3656](https://github.com/duckduckgo/autoconsent/pull/3656) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dicklovett [#3655](https://github.com/duckduckgo/autoconsent/pull/3655) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tiktok-embed [#3654](https://github.com/duckduckgo/autoconsent/pull/3654) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: site-cookies-notice [#3653](https://github.com/duckduckgo/autoconsent/pull/3653) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sg-cookie-optin [#3652](https://github.com/duckduckgo/autoconsent/pull/3652) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orejime [#3651](https://github.com/duckduckgo/autoconsent/pull/3651) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieman [#3650](https://github.com/duckduckgo/autoconsent/pull/3650) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: asp-cookie-banner [#3649](https://github.com/duckduckgo/autoconsent/pull/3649) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gorki.de [#3648](https://github.com/duckduckgo/autoconsent/pull/3648) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: contao-cookiebar [#3647](https://github.com/duckduckgo/autoconsent/pull/3647) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scotlandcounted.org.uk [#3646](https://github.com/duckduckgo/autoconsent/pull/3646) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scommerce-gdpr [#3643](https://github.com/duckduckgo/autoconsent/pull/3643) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mbclub-co-uk [#3642](https://github.com/duckduckgo/autoconsent/pull/3642) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: southamptonfc.com [#3641](https://github.com/duckduckgo/autoconsent/pull/3641) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hak.hr [#3640](https://github.com/duckduckgo/autoconsent/pull/3640) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sps.nhs.uk [#3639](https://github.com/duckduckgo/autoconsent/pull/3639) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: borlabs [#3638](https://github.com/duckduckgo/autoconsent/pull/3638) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: libcat-libking [#3637](https://github.com/duckduckgo/autoconsent/pull/3637) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: schnuller.de [#3635](https://github.com/duckduckgo/autoconsent/pull/3635) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: awz-cookies-sett [#3634](https://github.com/duckduckgo/autoconsent/pull/3634) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: foreversongs [#3633](https://github.com/duckduckgo/autoconsent/pull/3633) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: endource [#3632](https://github.com/duckduckgo/autoconsent/pull/3632) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shouldianswer [#3631](https://github.com/duckduckgo/autoconsent/pull/3631) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sis.gov.uk [#3630](https://github.com/duckduckgo/autoconsent/pull/3630) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yumbles [#3629](https://github.com/duckduckgo/autoconsent/pull/3629) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chedraui [#3628](https://github.com/duckduckgo/autoconsent/pull/3628) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nuxt-cookie-control [#3627](https://github.com/duckduckgo/autoconsent/pull/3627) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Sirdata [#3626](https://github.com/duckduckgo/autoconsent/pull/3626) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: buyee-connect [#3625](https://github.com/duckduckgo/autoconsent/pull/3625) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ukrinform [#3624](https://github.com/duckduckgo/autoconsent/pull/3624) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cifas.org.uk [#3623](https://github.com/duckduckgo/autoconsent/pull/3623) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#3622](https://github.com/duckduckgo/autoconsent/pull/3622) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tello [#3620](https://github.com/duckduckgo/autoconsent/pull/3620) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiecuttr, legalblink [#3619](https://github.com/duckduckgo/autoconsent/pull/3619) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: selecttech-cmp [#3618](https://github.com/duckduckgo/autoconsent/pull/3618) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ezoic-ccpa [#3617](https://github.com/duckduckgo/autoconsent/pull/3617) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: university-of-cambridge [#3616](https://github.com/duckduckgo/autoconsent/pull/3616) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: om [#3612](https://github.com/duckduckgo/autoconsent/pull/3612) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fortyseven-ch [#3611](https://github.com/duckduckgo/autoconsent/pull/3611) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: overgear [#3610](https://github.com/duckduckgo/autoconsent/pull/3610) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: homehardware [#3609](https://github.com/duckduckgo/autoconsent/pull/3609) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kupujemprodajem [#3607](https://github.com/duckduckgo/autoconsent/pull/3607) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1304: outdooractive.com [#3603](https://github.com/duckduckgo/autoconsent/pull/3603) ([@daxtheduck](https://github.com/daxtheduck))
- clinch: check the modal is gone in the self-test [#3748](https://github.com/duckduckgo/autoconsent/pull/3748) ([@muodov](https://github.com/muodov))
- Rule update: CPM crawl #2957: studyinsaudi.sa [#3597](https://github.com/duckduckgo/autoconsent/pull/3597) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #19769: reolink.com [#3600](https://github.com/duckduckgo/autoconsent/pull/3600) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #2912: fromsmash.com [#3602](https://github.com/duckduckgo/autoconsent/pull/3602) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #8467: promptquorum.com [#3601](https://github.com/duckduckgo/autoconsent/pull/3601) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #8265: itau.com.br [#3594](https://github.com/duckduckgo/autoconsent/pull/3594) ([@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #14404: karar.com [#3604](https://github.com/duckduckgo/autoconsent/pull/3604) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### CI / Release Automation

- Strip self-tests from the compact rules in the privacy config [#3596](https://github.com/duckduckgo/autoconsent/pull/3596) ([@muodov](https://github.com/muodov))

#### Other

- Coverage data update [#3608](https://github.com/duckduckgo/autoconsent/pull/3608) ([@daxtheduck](https://github.com/daxtheduck))
- Remove unused openCmp [#3573](https://github.com/duckduckgo/autoconsent/pull/3573) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.23.0 (Fri Dec 11 2026)

#### Rules

- Rule update: CPM crawl #1251: farflung.game [#3592](https://github.com/duckduckgo/autoconsent/pull/3592) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #3896: barstoolsports.com [#3591](https://github.com/duckduckgo/autoconsent/pull/3591) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### CI / Release Automation

- feat(ci): accept the Asana: prefix for PR task links [#3595](https://github.com/duckduckgo/autoconsent/pull/3595) (malmstein@Davids-MacBook-Pro.local [@malmstein](https://github.com/malmstein))
- Release on demand, with optional propagation and config auto-merge [#3589](https://github.com/duckduckgo/autoconsent/pull/3589) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- David González ([@malmstein](https://github.com/malmstein))
- David Gonzalez (malmstein@Davids-MacBook-Pro.local)
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.22.0 (Wed Dec 09 2026)

#### Rules

- Rule update: CPM crawl #5889: dollargeneral.com [#3563](https://github.com/duckduckgo/autoconsent/pull/3563) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #12260: tokopedia.com (tiktok.com|inert, 3 sites) [#3590](https://github.com/duckduckgo/autoconsent/pull/3590) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 9, merge 1, fix 2 rules [#3586](https://github.com/duckduckgo/autoconsent/pull/3586) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 3, fix 1, update specs of 3 rules [#3588](https://github.com/duckduckgo/autoconsent/pull/3588) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v18.21.0 (Wed Dec 09 2026)

#### Rules

- Rule update: CPM crawl #8813: parcelsapp.com [#3560](https://github.com/duckduckgo/autoconsent/pull/3560) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #12463: santander.com.br [#3583](https://github.com/duckduckgo/autoconsent/pull/3583) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: jquery-gdpr-cookie [#3123](https://github.com/duckduckgo/autoconsent/pull/3123) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM feedback: cnn.com [#3561](https://github.com/duckduckgo/autoconsent/pull/3561) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #8843: heyzine.com [#3562](https://github.com/duckduckgo/autoconsent/pull/3562) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.20.0 (Tue Dec 08 2026)

#### Rules

- cookieconsent3: hide banners without a reject or preferences control [#3579](https://github.com/duckduckgo/autoconsent/pull/3579) ([@muodov](https://github.com/muodov))
- Rule sweep: remove 4, fix 1, update specs of 4 rules [#3582](https://github.com/duckduckgo/autoconsent/pull/3582) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 6, fix 1, add 1, update specs of 3 rules [#3581](https://github.com/duckduckgo/autoconsent/pull/3581) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 3, fix 1, update specs of 4 rules [#3580](https://github.com/duckduckgo/autoconsent/pull/3580) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent3 [#3572](https://github.com/duckduckgo/autoconsent/pull/3572) ([@sammacbeth](https://github.com/sammacbeth))
- Rule update: oyo-co-jp [#3574](https://github.com/duckduckgo/autoconsent/pull/3574) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Popup on reddit.com [#3575](https://github.com/duckduckgo/autoconsent/pull/3575) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (usc) CPM magic report: kwtickets.evenue.net [#3578](https://github.com/duckduckgo/autoconsent/pull/3578) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (usc) CPM magic report: www.walmart.com [#3576](https://github.com/duckduckgo/autoconsent/pull/3576) ([@daxtheduck](https://github.com/daxtheduck))
- walmart-ca: click only the client-rendered banner [#3577](https://github.com/duckduckgo/autoconsent/pull/3577) ([@muodov](https://github.com/muodov))

#### CI / Release Automation

- Release task: link the GitHub release instead of embedding its notes [#3570](https://github.com/duckduckgo/autoconsent/pull/3570) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.19.0 (Sat Dec 05 2026)

#### Rules

- Rule update: transcend-studentaid [#3569](https://github.com/duckduckgo/autoconsent/pull/3569) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: Cookie Popup on peoplefinders.com [#3571](https://github.com/duckduckgo/autoconsent/pull/3571) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 6, fix 1, update specs of 1 rules [#3568](https://github.com/duckduckgo/autoconsent/pull/3568) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 5, fix 1, update specs of 5 rules [#3567](https://github.com/duckduckgo/autoconsent/pull/3567) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: livejasmin [#3564](https://github.com/duckduckgo/autoconsent/pull/3564) ([@sammacbeth](https://github.com/sammacbeth))

#### Enhancements

- Fix AutoConsentCMP returning true on empty optIn/optOut/openCmp arrays [#2811](https://github.com/duckduckgo/autoconsent/pull/2811) ([@orarch](https://github.com/orarch) [@muodov](https://github.com/muodov))

#### Dependencies

- Bump the dev-dependencies group across 1 directory with 5 updates [#3461](https://github.com/duckduckgo/autoconsent/pull/3461) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### CI / Release Automation

- Playwright: mask navigator.webdriver in the chrome project [#3565](https://github.com/duckduckgo/autoconsent/pull/3565) ([@sammacbeth](https://github.com/sammacbeth))

#### Documentation

- Document how CI picks regions and how to read site test failures [#3558](https://github.com/duckduckgo/autoconsent/pull/3558) ([@sammacbeth](https://github.com/sammacbeth))

#### Test Infrastructure

- Add Raptive sites to consentmanager.net tests [#3566](https://github.com/duckduckgo/autoconsent/pull/3566) ([@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Or Cohen ([@orarch](https://github.com/orarch))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.18.0 (Fri Dec 04 2026)

#### Rules

- Rule update: consentiam [#3094](https://github.com/duckduckgo/autoconsent/pull/3094) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: italia-web-toolkit-cookiebar [#3211](https://github.com/duckduckgo/autoconsent/pull/3211) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: just-good-cookies [#3278](https://github.com/duckduckgo/autoconsent/pull/3278) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: odoo [#3417](https://github.com/duckduckgo/autoconsent/pull/3417) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: willer [#3467](https://github.com/duckduckgo/autoconsent/pull/3467) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl cluster #4929: fortinet.com (datagrail|stuck, 4 sites) [#3554](https://github.com/duckduckgo/autoconsent/pull/3554) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.17.0 (Thu Dec 03 2026)

#### Rules

- Rule update: Termly [#3557](https://github.com/duckduckgo/autoconsent/pull/3557) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ridestore [#3393](https://github.com/duckduckgo/autoconsent/pull/3393) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: joom [#3392](https://github.com/duckduckgo/autoconsent/pull/3392) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: ocean-cookie-notice [#3317](https://github.com/duckduckgo/autoconsent/pull/3317) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #3434: link.me [#3555](https://github.com/duckduckgo/autoconsent/pull/3555) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #8213: nytimes.com [#3553](https://github.com/duckduckgo/autoconsent/pull/3553) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #187: eporner.com [#3552](https://github.com/duckduckgo/autoconsent/pull/3552) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #1884: go.dev [#3550](https://github.com/duckduckgo/autoconsent/pull/3550) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #2553: porsche.com [#3556](https://github.com/duckduckgo/autoconsent/pull/3556) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: bootstrap-italia-cookiebar [#3212](https://github.com/duckduckgo/autoconsent/pull/3212) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth) [@claude](https://github.com/claude))
- Rule update: CPM crawl #1941: kobo.com [#3071](https://github.com/duckduckgo/autoconsent/pull/3071) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #1044: nordvpn.com [#3070](https://github.com/duckduckgo/autoconsent/pull/3070) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: Android site breakage: www.laposte.fr 2024-04-23 (tagContainer Privacy, Tag Commander CMP) [#3066](https://github.com/duckduckgo/autoconsent/pull/3066) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #4396: ynet.co.il [#3065](https://github.com/duckduckgo/autoconsent/pull/3065) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Termly: ignore the GPC notice in popup detection [#3549](https://github.com/duckduckgo/autoconsent/pull/3549) ([@muodov](https://github.com/muodov))
- Rule update: i-web-optin-stats [#3526](https://github.com/duckduckgo/autoconsent/pull/3526) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: silktide [#3444](https://github.com/duckduckgo/autoconsent/pull/3444) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: myemr.ch [#3547](https://github.com/duckduckgo/autoconsent/pull/3547) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: saycookie [#3546](https://github.com/duckduckgo/autoconsent/pull/3546) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pjaccept-cookie-notice, pjaccept-cookie [#3545](https://github.com/duckduckgo/autoconsent/pull/3545) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consenti [#3544](https://github.com/duckduckgo/autoconsent/pull/3544) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nextpark [#3542](https://github.com/duckduckgo/autoconsent/pull/3542) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: polskitorrent.pl [#3541](https://github.com/duckduckgo/autoconsent/pull/3541) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: metodolog.pl [#3540](https://github.com/duckduckgo/autoconsent/pull/3540) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wbgroup-pl [#3539](https://github.com/duckduckgo/autoconsent/pull/3539) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ocnk [#3538](https://github.com/duckduckgo/autoconsent/pull/3538) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-consent-li-jp [#3537](https://github.com/duckduckgo/autoconsent/pull/3537) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bulldogjob [#3535](https://github.com/duckduckgo/autoconsent/pull/3535) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: learnworlds [#3534](https://github.com/duckduckgo/autoconsent/pull/3534) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: szczecin-ciasteczka [#3533](https://github.com/duckduckgo/autoconsent/pull/3533) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: prawmi [#3532](https://github.com/duckduckgo/autoconsent/pull/3532) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zleca.pl [#3531](https://github.com/duckduckgo/autoconsent/pull/3531) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: muw-pl [#3530](https://github.com/duckduckgo/autoconsent/pull/3530) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: awf-edu-pl [#3529](https://github.com/duckduckgo/autoconsent/pull/3529) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-tabs-modal [#3528](https://github.com/duckduckgo/autoconsent/pull/3528) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-info-block [#3527](https://github.com/duckduckgo/autoconsent/pull/3527) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gdpr-tools [#3525](https://github.com/duckduckgo/autoconsent/pull/3525) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: black-solution [#3524](https://github.com/duckduckgo/autoconsent/pull/3524) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: grundheim.ch [#3523](https://github.com/duckduckgo/autoconsent/pull/3523) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-box-notice-accept [#3522](https://github.com/duckduckgo/autoconsent/pull/3522) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rohm.co.jp [#3521](https://github.com/duckduckgo/autoconsent/pull/3521) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dsgvo-box [#3520](https://github.com/duckduckgo/autoconsent/pull/3520) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: budzet-obywatelski [#3519](https://github.com/duckduckgo/autoconsent/pull/3519) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: neoda-cookieconsentpro [#3517](https://github.com/duckduckgo/autoconsent/pull/3517) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiewosa [#3516](https://github.com/duckduckgo/autoconsent/pull/3516) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aniastarmach.pl [#3515](https://github.com/duckduckgo/autoconsent/pull/3515) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aquaphor [#3514](https://github.com/duckduckgo/autoconsent/pull/3514) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: js-cookie-policy [#3513](https://github.com/duckduckgo/autoconsent/pull/3513) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-wrapper-closecookie [#3508](https://github.com/duckduckgo/autoconsent/pull/3508) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dive-hiroshima [#3507](https://github.com/duckduckgo/autoconsent/pull/3507) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: atis.co.jp [#3506](https://github.com/duckduckgo/autoconsent/pull/3506) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nikkatsu [#3504](https://github.com/duckduckgo/autoconsent/pull/3504) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aomori-tourism [#3502](https://github.com/duckduckgo/autoconsent/pull/3502) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ipsj.or.jp [#3501](https://github.com/duckduckgo/autoconsent/pull/3501) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: marunouchi-com [#3500](https://github.com/duckduckgo/autoconsent/pull/3500) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stellica [#3499](https://github.com/duckduckgo/autoconsent/pull/3499) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: canmake [#3498](https://github.com/duckduckgo/autoconsent/pull/3498) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jafmate-jp [#3496](https://github.com/duckduckgo/autoconsent/pull/3496) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-policy-js [#3495](https://github.com/duckduckgo/autoconsent/pull/3495) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rodo-popup [#3494](https://github.com/duckduckgo/autoconsent/pull/3494) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-modal [#3493](https://github.com/duckduckgo/autoconsent/pull/3493) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dns.pl [#3492](https://github.com/duckduckgo/autoconsent/pull/3492) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lucua.jp [#3490](https://github.com/duckduckgo/autoconsent/pull/3490) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: edo-tokyo-museum [#3489](https://github.com/duckduckgo/autoconsent/pull/3489) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: airchina [#3488](https://github.com/duckduckgo/autoconsent/pull/3488) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: e-kul-pl [#3487](https://github.com/duckduckgo/autoconsent/pull/3487) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adjarabet [#3486](https://github.com/duckduckgo/autoconsent/pull/3486) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nzxt.com [#3484](https://github.com/duckduckgo/autoconsent/pull/3484) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sowa [#3483](https://github.com/duckduckgo/autoconsent/pull/3483) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ppk.pzu.pl [#3482](https://github.com/duckduckgo/autoconsent/pull/3482) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: koreanair [#3481](https://github.com/duckduckgo/autoconsent/pull/3481) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: joomla-cookiesnotification [#3480](https://github.com/duckduckgo/autoconsent/pull/3480) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: contao-eclipse-cookiebar, contao-eclipse-privacy-popup [#3479](https://github.com/duckduckgo/autoconsent/pull/3479) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jaxa.jp [#3478](https://github.com/duckduckgo/autoconsent/pull/3478) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: llbean.com [#3477](https://github.com/duckduckgo/autoconsent/pull/3477) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: foxiz-privacy-bar-cosmetic [#3476](https://github.com/duckduckgo/autoconsent/pull/3476) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ludzie.nauka.gov.pl [#3475](https://github.com/duckduckgo/autoconsent/pull/3475) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nito-ntec [#3473](https://github.com/duckduckgo/autoconsent/pull/3473) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lab5-cookiecommander [#3470](https://github.com/duckduckgo/autoconsent/pull/3470) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: japanpost.jp [#3469](https://github.com/duckduckgo/autoconsent/pull/3469) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nutaku [#3468](https://github.com/duckduckgo/autoconsent/pull/3468) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imgw.pl [#3466](https://github.com/duckduckgo/autoconsent/pull/3466) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiepolicy-agreebtn-jp [#3465](https://github.com/duckduckgo/autoconsent/pull/3465) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aomei [#3463](https://github.com/duckduckgo/autoconsent/pull/3463) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mpc-cookie-info [#3456](https://github.com/duckduckgo/autoconsent/pull/3456) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: preferred-networks [#3455](https://github.com/duckduckgo/autoconsent/pull/3455) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookemessage [#3454](https://github.com/duckduckgo/autoconsent/pull/3454) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kranken-kassen.ch [#3453](https://github.com/duckduckgo/autoconsent/pull/3453) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sprawdziany.pl [#3452](https://github.com/duckduckgo/autoconsent/pull/3452) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: e-file [#3451](https://github.com/duckduckgo/autoconsent/pull/3451) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: x13eucookies [#3450](https://github.com/duckduckgo/autoconsent/pull/3450) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: edito-cookieinfo [#3449](https://github.com/duckduckgo/autoconsent/pull/3449) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: instytutkryptografii.pl [#3448](https://github.com/duckduckgo/autoconsent/pull/3448) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: toben-or-jp [#3447](https://github.com/duckduckgo/autoconsent/pull/3447) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: takeshobo-co-jp [#3446](https://github.com/duckduckgo/autoconsent/pull/3446) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ofertypracy.edu.pl [#3445](https://github.com/duckduckgo/autoconsent/pull/3445) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xanweb-active-cookie-consent [#3443](https://github.com/duckduckgo/autoconsent/pull/3443) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopware [#3442](https://github.com/duckduckgo/autoconsent/pull/3442) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: alps.museum [#3441](https://github.com/duckduckgo/autoconsent/pull/3441) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kytary [#3440](https://github.com/duckduckgo/autoconsent/pull/3440) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: we-love-cookies [#3439](https://github.com/duckduckgo/autoconsent/pull/3439) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sonarhome [#3438](https://github.com/duckduckgo/autoconsent/pull/3438) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ohmsha-co-jp [#3437](https://github.com/duckduckgo/autoconsent/pull/3437) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sstore [#3436](https://github.com/duckduckgo/autoconsent/pull/3436) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imuraya-cookiebox [#3435](https://github.com/duckduckgo/autoconsent/pull/3435) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: okno-cookie-consent [#3434](https://github.com/duckduckgo/autoconsent/pull/3434) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: busradar [#3433](https://github.com/duckduckgo/autoconsent/pull/3433) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: archwwa.pl [#3432](https://github.com/duckduckgo/autoconsent/pull/3432) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: znakowo [#3431](https://github.com/duckduckgo/autoconsent/pull/3431) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: invision-cookie-consent [#3430](https://github.com/duckduckgo/autoconsent/pull/3430) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nttpc-cookie-agree [#3429](https://github.com/duckduckgo/autoconsent/pull/3429) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sanasearch.ch [#3428](https://github.com/duckduckgo/autoconsent/pull/3428) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: japan47go-travel [#3427](https://github.com/duckduckgo/autoconsent/pull/3427) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tatitotu.ch [#3426](https://github.com/duckduckgo/autoconsent/pull/3426) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cb-cookie-banner [#3425](https://github.com/duckduckgo/autoconsent/pull/3425) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: musik-akademie-basel [#3424](https://github.com/duckduckgo/autoconsent/pull/3424) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: swissgrid.ch [#3423](https://github.com/duckduckgo/autoconsent/pull/3423) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: firmy.net [#3422](https://github.com/duckduckgo/autoconsent/pull/3422) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: presseportal.ch [#3421](https://github.com/duckduckgo/autoconsent/pull/3421) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imobie [#3420](https://github.com/duckduckgo/autoconsent/pull/3420) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fotomuseum.ch [#3419](https://github.com/duckduckgo/autoconsent/pull/3419) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gotchagotcha-cookie-pop [#3418](https://github.com/duckduckgo/autoconsent/pull/3418) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: geoportal-krajowy [#3416](https://github.com/duckduckgo/autoconsent/pull/3416) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yootheme [#3415](https://github.com/duckduckgo/autoconsent/pull/3415) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieagree-jp [#3414](https://github.com/duckduckgo/autoconsent/pull/3414) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: planet4-greenpeace [#3413](https://github.com/duckduckgo/autoconsent/pull/3413) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: his-mobile.com [#3412](https://github.com/duckduckgo/autoconsent/pull/3412) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: funding-choices-amp [#3411](https://github.com/duckduckgo/autoconsent/pull/3411) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kraemer-pferdesport [#3410](https://github.com/duckduckgo/autoconsent/pull/3410) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kosazukari [#3409](https://github.com/duckduckgo/autoconsent/pull/3409) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: elleair-jp [#3408](https://github.com/duckduckgo/autoconsent/pull/3408) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gdpr-area-cookie-notice [#3407](https://github.com/duckduckgo/autoconsent/pull/3407) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cezanne-jp [#3406](https://github.com/duckduckgo/autoconsent/pull/3406) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: halfprice-eu [#3405](https://github.com/duckduckgo/autoconsent/pull/3405) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: leprogramme.ch [#3404](https://github.com/duckduckgo/autoconsent/pull/3404) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: common-gdpr-box [#3403](https://github.com/duckduckgo/autoconsent/pull/3403) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ebarafoods [#3402](https://github.com/duckduckgo/autoconsent/pull/3402) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gonet [#3401](https://github.com/duckduckgo/autoconsent/pull/3401) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wwdjapan.com [#3400](https://github.com/duckduckgo/autoconsent/pull/3400) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zapisanisobie-pl [#3399](https://github.com/duckduckgo/autoconsent/pull/3399) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: home-appliances.philips [#3398](https://github.com/duckduckgo/autoconsent/pull/3398) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pixocial [#3397](https://github.com/duckduckgo/autoconsent/pull/3397) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: okayama-u-ac-jp [#3396](https://github.com/duckduckgo/autoconsent/pull/3396) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: azurpromilia.jp [#3395](https://github.com/duckduckgo/autoconsent/pull/3395) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: abacus.ai [#3394](https://github.com/duckduckgo/autoconsent/pull/3394) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#3391](https://github.com/duckduckgo/autoconsent/pull/3391) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: sio-gov-pl [#3389](https://github.com/duckduckgo/autoconsent/pull/3389) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ebaugesuche-zh [#3388](https://github.com/duckduckgo/autoconsent/pull/3388) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uw-cookies-overlay [#3387](https://github.com/duckduckgo/autoconsent/pull/3387) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bpm-shop [#3386](https://github.com/duckduckgo/autoconsent/pull/3386) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: airasia [#3385](https://github.com/duckduckgo/autoconsent/pull/3385) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stright [#3384](https://github.com/duckduckgo/autoconsent/pull/3384) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ausbildung-weiterbildung-ch [#3383](https://github.com/duckduckgo/autoconsent/pull/3383) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nabory-kprm-gov-pl [#3382](https://github.com/duckduckgo/autoconsent/pull/3382) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: squarespace-cookie-notice [#3380](https://github.com/duckduckgo/autoconsent/pull/3380) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nvdb.se [#3379](https://github.com/duckduckgo/autoconsent/pull/3379) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: craft-cookiemng [#3378](https://github.com/duckduckgo/autoconsent/pull/3378) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: giapcms [#3377](https://github.com/duckduckgo/autoconsent/pull/3377) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: icegram [#3376](https://github.com/duckduckgo/autoconsent/pull/3376) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: miljonlotteriet.se [#3375](https://github.com/duckduckgo/autoconsent/pull/3375) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: concrete-gdpr-cookie-notice [#3374](https://github.com/duckduckgo/autoconsent/pull/3374) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: modeal.se [#3373](https://github.com/duckduckgo/autoconsent/pull/3373) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chalmersstudentbostader [#3372](https://github.com/duckduckgo/autoconsent/pull/3372) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: abbassalebollette [#3371](https://github.com/duckduckgo/autoconsent/pull/3371) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kakevarsel-vmn [#3370](https://github.com/duckduckgo/autoconsent/pull/3370) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pt-cookie-notification [#3369](https://github.com/duckduckgo/autoconsent/pull/3369) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: core-consentbasis [#3368](https://github.com/duckduckgo/autoconsent/pull/3368) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: regnskapsbasen.no [#3367](https://github.com/duckduckgo/autoconsent/pull/3367) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betterstudio-gdpr-law-cosmetic [#3366](https://github.com/duckduckgo/autoconsent/pull/3366) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: osthammar.se [#3365](https://github.com/duckduckgo/autoconsent/pull/3365) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nyatider.nu [#3364](https://github.com/duckduckgo/autoconsent/pull/3364) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hu-manity [#3363](https://github.com/duckduckgo/autoconsent/pull/3363) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: planium [#3362](https://github.com/duckduckgo/autoconsent/pull/3362) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kristinehamn.se [#3361](https://github.com/duckduckgo/autoconsent/pull/3361) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shuriken [#3360](https://github.com/duckduckgo/autoconsent/pull/3360) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aspnetcore-cookie-consent [#3359](https://github.com/duckduckgo/autoconsent/pull/3359) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cancercentrum.se [#3358](https://github.com/duckduckgo/autoconsent/pull/3358) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: svenskamorgonbladet [#3357](https://github.com/duckduckgo/autoconsent/pull/3357) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ga-consent-banner [#3356](https://github.com/duckduckgo/autoconsent/pull/3356) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed [#3355](https://github.com/duckduckgo/autoconsent/pull/3355) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-consent-necessary [#3354](https://github.com/duckduckgo/autoconsent/pull/3354) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nio [#3353](https://github.com/duckduckgo/autoconsent/pull/3353) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: swiss-federal-notification-banner [#3352](https://github.com/duckduckgo/autoconsent/pull/3352) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: saaq.gouv.qc.ca [#3351](https://github.com/duckduckgo/autoconsent/pull/3351) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #7414: channeltonight.com [#3349](https://github.com/duckduckgo/autoconsent/pull/3349) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #18923: senscritique.com [#3348](https://github.com/duckduckgo/autoconsent/pull/3348) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM feedback: patreon.com [#3347](https://github.com/duckduckgo/autoconsent/pull/3347) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: diskrimineringsnemnda.no [#3314](https://github.com/duckduckgo/autoconsent/pull/3314) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: TrustArc-newcm [#3307](https://github.com/duckduckgo/autoconsent/pull/3307) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: nk-cookie-banner [#3275](https://github.com/duckduckgo/autoconsent/pull/3275) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ninja-gdpr-compliance [#3274](https://github.com/duckduckgo/autoconsent/pull/3274) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: web357-cpnb-legacy [#3264](https://github.com/duckduckgo/autoconsent/pull/3264) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: astro-cookie-banner [#3263](https://github.com/duckduckgo/autoconsent/pull/3263) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: favi [#3252](https://github.com/duckduckgo/autoconsent/pull/3252) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: paf [#3251](https://github.com/duckduckgo/autoconsent/pull/3251) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: krogguiden.se [#3249](https://github.com/duckduckgo/autoconsent/pull/3249) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: regionkronoberg-se [#3247](https://github.com/duckduckgo/autoconsent/pull/3247) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vl.se [#3242](https://github.com/duckduckgo/autoconsent/pull/3242) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sormlandstrafiken.se [#3238](https://github.com/duckduckgo/autoconsent/pull/3238) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lenecrologie-it [#3237](https://github.com/duckduckgo/autoconsent/pull/3237) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shein.com [#3234](https://github.com/duckduckgo/autoconsent/pull/3234) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: saxo [#3215](https://github.com/duckduckgo/autoconsent/pull/3215) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-consent-choice [#3208](https://github.com/duckduckgo/autoconsent/pull/3208) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rskdatabasen-se [#3207](https://github.com/duckduckgo/autoconsent/pull/3207) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vm-gdpr [#3198](https://github.com/duckduckgo/autoconsent/pull/3198) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pvh-tealium [#3178](https://github.com/duckduckgo/autoconsent/pull/3178) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: julesjordan [#3166](https://github.com/duckduckgo/autoconsent/pull/3166) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: molio-cmp [#3150](https://github.com/duckduckgo/autoconsent/pull/3150) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: icab.es [#3126](https://github.com/duckduckgo/autoconsent/pull/3126) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: correosaduanas.es [#3121](https://github.com/duckduckgo/autoconsent/pull/3121) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: dmstr-cookie-consent [#3106](https://github.com/duckduckgo/autoconsent/pull/3106) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: divascookies [#3104](https://github.com/duckduckgo/autoconsent/pull/3104) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: plumrocket-cookie-consent [#3038](https://github.com/duckduckgo/autoconsent/pull/3038) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule sweep: remove 4, fix 2, update specs of 1 rules [#3548](https://github.com/duckduckgo/autoconsent/pull/3548) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 4

- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.16.0 (Wed Dec 02 2026)

#### Rules

- Rule sweep: remove 3, merge 1, fix 1, update specs of 7 rules [#3460](https://github.com/duckduckgo/autoconsent/pull/3460) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule sweep: remove 5, merge 1, fix 1, update specs of 7 rules [#3459](https://github.com/duckduckgo/autoconsent/pull/3459) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 9, fix 1, update specs of 1 rules [#3458](https://github.com/duckduckgo/autoconsent/pull/3458) ([@daxtheduck](https://github.com/daxtheduck))
- Fold redundant rules into the generic rules that cover them [#3073](https://github.com/duckduckgo/autoconsent/pull/3073) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v18.15.0 (Tue Dec 01 2026)

#### Rules

- Rule update: cookiebanner-schliessen [#3334](https://github.com/duckduckgo/autoconsent/pull/3334) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: checkmybus [#3333](https://github.com/duckduckgo/autoconsent/pull/3333) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: portaleimmigrazione-it [#3331](https://github.com/duckduckgo/autoconsent/pull/3331) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: creaweb [#3330](https://github.com/duckduckgo/autoconsent/pull/3330) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: milanocomune.it [#3329](https://github.com/duckduckgo/autoconsent/pull/3329) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iadvice.net.au [#3328](https://github.com/duckduckgo/autoconsent/pull/3328) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: close-cookie-directive [#3327](https://github.com/duckduckgo/autoconsent/pull/3327) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arbeiderpartiet [#3326](https://github.com/duckduckgo/autoconsent/pull/3326) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: radiologyassistant.nl [#3325](https://github.com/duckduckgo/autoconsent/pull/3325) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: national-literacy-trust [#3324](https://github.com/duckduckgo/autoconsent/pull/3324) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: islambook [#3323](https://github.com/duckduckgo/autoconsent/pull/3323) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cms-law [#3322](https://github.com/duckduckgo/autoconsent/pull/3322) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: guidaservizi-fascicolo-sanitario [#3321](https://github.com/duckduckgo/autoconsent/pull/3321) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: moneyfarm [#3320](https://github.com/duckduckgo/autoconsent/pull/3320) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chefcookie [#3319](https://github.com/duckduckgo/autoconsent/pull/3319) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xvideos [#3318](https://github.com/duckduckgo/autoconsent/pull/3318) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: rt-cookie-privacy [#3316](https://github.com/duckduckgo/autoconsent/pull/3316) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bca.co.id [#3315](https://github.com/duckduckgo/autoconsent/pull/3315) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: unimicro-web [#3313](https://github.com/duckduckgo/autoconsent/pull/3313) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: codashop [#3311](https://github.com/duckduckgo/autoconsent/pull/3311) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: naturalcycles [#3310](https://github.com/duckduckgo/autoconsent/pull/3310) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: myheritage [#3308](https://github.com/duckduckgo/autoconsent/pull/3308) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: y8 [#3306](https://github.com/duckduckgo/autoconsent/pull/3306) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jbi-framework [#3305](https://github.com/duckduckgo/autoconsent/pull/3305) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skoletip [#3304](https://github.com/duckduckgo/autoconsent/pull/3304) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: acos-cms-notice [#3303](https://github.com/duckduckgo/autoconsent/pull/3303) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nortic [#3302](https://github.com/duckduckgo/autoconsent/pull/3302) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: royalenfield.com [#3300](https://github.com/duckduckgo/autoconsent/pull/3300) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jbcookies, jbcookies-legacy [#3299](https://github.com/duckduckgo/autoconsent/pull/3299) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: rt [#3297](https://github.com/duckduckgo/autoconsent/pull/3297) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vevor [#3296](https://github.com/duckduckgo/autoconsent/pull/3296) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fallco-cookie-policy [#3295](https://github.com/duckduckgo/autoconsent/pull/3295) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skanfil [#3293](https://github.com/duckduckgo/autoconsent/pull/3293) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brother-support [#3292](https://github.com/duckduckgo/autoconsent/pull/3292) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iubenda [#3291](https://github.com/duckduckgo/autoconsent/pull/3291) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: innogames [#3289](https://github.com/duckduckgo/autoconsent/pull/3289) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zetland [#3288](https://github.com/duckduckgo/autoconsent/pull/3288) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-popup-cookieok [#3287](https://github.com/duckduckgo/autoconsent/pull/3287) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mystore [#3285](https://github.com/duckduckgo/autoconsent/pull/3285) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jquery-cookie-law-script [#3284](https://github.com/duckduckgo/autoconsent/pull/3284) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: noba-bank [#3283](https://github.com/duckduckgo/autoconsent/pull/3283) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieval [#3282](https://github.com/duckduckgo/autoconsent/pull/3282) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kolada.se [#3281](https://github.com/duckduckgo/autoconsent/pull/3281) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jurabibliotek-dk [#3280](https://github.com/duckduckgo/autoconsent/pull/3280) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nexta [#3279](https://github.com/duckduckgo/autoconsent/pull/3279) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: flatsome-cookies [#3277](https://github.com/duckduckgo/autoconsent/pull/3277) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nokportalen.se [#3276](https://github.com/duckduckgo/autoconsent/pull/3276) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oem-cookie-modal [#3273](https://github.com/duckduckgo/autoconsent/pull/3273) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesafe-ace [#3272](https://github.com/duckduckgo/autoconsent/pull/3272) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: schededidattiche-it [#3271](https://github.com/duckduckgo/autoconsent/pull/3271) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dnbportal-se [#3270](https://github.com/duckduckgo/autoconsent/pull/3270) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-agreement-panel [#3269](https://github.com/duckduckgo/autoconsent/pull/3269) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gen-cookie-notice [#3268](https://github.com/duckduckgo/autoconsent/pull/3268) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: silktide-cookieconsent-v1 [#3267](https://github.com/duckduckgo/autoconsent/pull/3267) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: joomla-eprivacy [#3266](https://github.com/duckduckgo/autoconsent/pull/3266) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vienormali [#3262](https://github.com/duckduckgo/autoconsent/pull/3262) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oawa-cookie-consent [#3261](https://github.com/duckduckgo/autoconsent/pull/3261) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cinecms [#3260](https://github.com/duckduckgo/autoconsent/pull/3260) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-disclaimer-ok [#3259](https://github.com/duckduckgo/autoconsent/pull/3259) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesettings-modal [#3256](https://github.com/duckduckgo/autoconsent/pull/3256) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arenagruppen [#3255](https://github.com/duckduckgo/autoconsent/pull/3255) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: region-kalmar-cookieconsent [#3254](https://github.com/duckduckgo/autoconsent/pull/3254) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: quixa.it [#3253](https://github.com/duckduckgo/autoconsent/pull/3253) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cph-classic [#3250](https://github.com/duckduckgo/autoconsent/pull/3250) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: godtlevert [#3248](https://github.com/duckduckgo/autoconsent/pull/3248) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: strikingly [#3246](https://github.com/duckduckgo/autoconsent/pull/3246) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: interrail-se [#3245](https://github.com/duckduckgo/autoconsent/pull/3245) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: teknikhajen.se [#3244](https://github.com/duckduckgo/autoconsent/pull/3244) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: morgonbladet-se [#3243](https://github.com/duckduckgo/autoconsent/pull/3243) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: trafiko [#3241](https://github.com/duckduckgo/autoconsent/pull/3241) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: massaggiamilano [#3240](https://github.com/duckduckgo/autoconsent/pull/3240) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: leadplus-dpr [#3239](https://github.com/duckduckgo/autoconsent/pull/3239) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dlrn-cookie-manager [#3236](https://github.com/duckduckgo/autoconsent/pull/3236) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: italy-cookie-choices [#3235](https://github.com/duckduckgo/autoconsent/pull/3235) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lifemark-privacy-banner [#3233](https://github.com/duckduckgo/autoconsent/pull/3233) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lepointdevente [#3232](https://github.com/duckduckgo/autoconsent/pull/3232) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nordicbasketball [#3230](https://github.com/duckduckgo/autoconsent/pull/3230) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: datasheet4u [#3229](https://github.com/duckduckgo/autoconsent/pull/3229) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: similarsites [#3228](https://github.com/duckduckgo/autoconsent/pull/3228) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: archipelago-webhost [#3227](https://github.com/duckduckgo/autoconsent/pull/3227) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: italiarail.com [#3226](https://github.com/duckduckgo/autoconsent/pull/3226) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stata [#3225](https://github.com/duckduckgo/autoconsent/pull/3225) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: readly [#3224](https://github.com/duckduckgo/autoconsent/pull/3224) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sheer-com [#3223](https://github.com/duckduckgo/autoconsent/pull/3223) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: start.ru [#3222](https://github.com/duckduckgo/autoconsent/pull/3222) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: artsobservasjoner [#3221](https://github.com/duckduckgo/autoconsent/pull/3221) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lidt-lakrids-cookie-and-scripts [#3220](https://github.com/duckduckgo/autoconsent/pull/3220) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dinelpris [#3219](https://github.com/duckduckgo/autoconsent/pull/3219) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xenforo-cookie-notice [#3218](https://github.com/duckduckgo/autoconsent/pull/3218) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dynamicweb [#3217](https://github.com/duckduckgo/autoconsent/pull/3217) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: cs.money [#3216](https://github.com/duckduckgo/autoconsent/pull/3216) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: omsystembolaget [#3213](https://github.com/duckduckgo/autoconsent/pull/3213) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avtalat [#3210](https://github.com/duckduckgo/autoconsent/pull/3210) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: latecadidattica-it [#3209](https://github.com/duckduckgo/autoconsent/pull/3209) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: riksgalden [#3206](https://github.com/duckduckgo/autoconsent/pull/3206) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: berwaldhallen.se [#3205](https://github.com/duckduckgo/autoconsent/pull/3205) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: innogames-cookie-notice [#3204](https://github.com/duckduckgo/autoconsent/pull/3204) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: isybank [#3203](https://github.com/duckduckgo/autoconsent/pull/3203) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: regionvastmanland.se [#3202](https://github.com/duckduckgo/autoconsent/pull/3202) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hoyer.no [#3201](https://github.com/duckduckgo/autoconsent/pull/3201) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: i3w-cookie-notice [#3200](https://github.com/duckduckgo/autoconsent/pull/3200) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: onsk [#3199](https://github.com/duckduckgo/autoconsent/pull/3199) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: google-cookiechoices [#3197](https://github.com/duckduckgo/autoconsent/pull/3197) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: bullionvault [#3195](https://github.com/duckduckgo/autoconsent/pull/3195) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imp-gdpr [#3194](https://github.com/duckduckgo/autoconsent/pull/3194) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bokhandlerforeningen.no [#3193](https://github.com/duckduckgo/autoconsent/pull/3193) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: qumran2 [#3192](https://github.com/duckduckgo/autoconsent/pull/3192) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: himmera [#3191](https://github.com/duckduckgo/autoconsent/pull/3191) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wiberger [#3190](https://github.com/duckduckgo/autoconsent/pull/3190) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: teoritjek.dk [#3189](https://github.com/duckduckgo/autoconsent/pull/3189) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopware5 [#3188](https://github.com/duckduckgo/autoconsent/pull/3188) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieadmin [#3187](https://github.com/duckduckgo/autoconsent/pull/3187) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ebillet-cookie-notice [#3186](https://github.com/duckduckgo/autoconsent/pull/3186) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: loungelovers.com.au [#3185](https://github.com/duckduckgo/autoconsent/pull/3185) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: armatec [#3184](https://github.com/duckduckgo/autoconsent/pull/3184) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kimpex [#3183](https://github.com/duckduckgo/autoconsent/pull/3183) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brainsum-cookieconsent [#3182](https://github.com/duckduckgo/autoconsent/pull/3182) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hry-cookie-set [#3180](https://github.com/duckduckgo/autoconsent/pull/3180) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: roguefitness [#3179](https://github.com/duckduckgo/autoconsent/pull/3179) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aiper [#3177](https://github.com/duckduckgo/autoconsent/pull/3177) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vontobel-markets [#3176](https://github.com/duckduckgo/autoconsent/pull/3176) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vosan [#3175](https://github.com/duckduckgo/autoconsent/pull/3175) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wow-guides.com [#3174](https://github.com/duckduckgo/autoconsent/pull/3174) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bold-cookie-consent [#3173](https://github.com/duckduckgo/autoconsent/pull/3173) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xat [#3172](https://github.com/duckduckgo/autoconsent/pull/3172) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: datareporter-webcare [#3171](https://github.com/duckduckgo/autoconsent/pull/3171) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sputnik-gdpr [#3170](https://github.com/duckduckgo/autoconsent/pull/3170) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: airtrfx [#3169](https://github.com/duckduckgo/autoconsent/pull/3169) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chatalya [#3167](https://github.com/duckduckgo/autoconsent/pull/3167) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 123landbruk.no [#3165](https://github.com/duckduckgo/autoconsent/pull/3165) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gl-cookiebanner [#3164](https://github.com/duckduckgo/autoconsent/pull/3164) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: AppConsent legacy [#3163](https://github.com/duckduckgo/autoconsent/pull/3163) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: engelbert-strauss [#3162](https://github.com/duckduckgo/autoconsent/pull/3162) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nordicosupply [#3160](https://github.com/duckduckgo/autoconsent/pull/3160) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ally [#3159](https://github.com/duckduckgo/autoconsent/pull/3159) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: postnl [#3158](https://github.com/duckduckgo/autoconsent/pull/3158) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-card-bar [#3157](https://github.com/duckduckgo/autoconsent/pull/3157) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-tech-consent [#3156](https://github.com/duckduckgo/autoconsent/pull/3156) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: madguru.dk [#3153](https://github.com/duckduckgo/autoconsent/pull/3153) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiemanager-dk [#3152](https://github.com/duckduckgo/autoconsent/pull/3152) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: digst [#3151](https://github.com/duckduckgo/autoconsent/pull/3151) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cpso [#3149](https://github.com/duckduckgo/autoconsent/pull/3149) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skcc [#3148](https://github.com/duckduckgo/autoconsent/pull/3148) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: giusto.it [#3147](https://github.com/duckduckgo/autoconsent/pull/3147) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: region-norrbotten [#3146](https://github.com/duckduckgo/autoconsent/pull/3146) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: esteri-it [#3145](https://github.com/duckduckgo/autoconsent/pull/3145) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wattoo [#3144](https://github.com/duckduckgo/autoconsent/pull/3144) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: studiekompasset-dk [#3143](https://github.com/duckduckgo/autoconsent/pull/3143) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: guidaloe [#3142](https://github.com/duckduckgo/autoconsent/pull/3142) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mepal.com [#3141](https://github.com/duckduckgo/autoconsent/pull/3141) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wp-gdpr-compliance [#3139](https://github.com/duckduckgo/autoconsent/pull/3139) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: portalento [#3138](https://github.com/duckduckgo/autoconsent/pull/3138) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: trewknowledge-gdpr [#3137](https://github.com/duckduckgo/autoconsent/pull/3137) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lfb-cookies [#3136](https://github.com/duckduckgo/autoconsent/pull/3136) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wf-cookie-consent [#3135](https://github.com/duckduckgo/autoconsent/pull/3135) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tecnoempleo [#3134](https://github.com/duckduckgo/autoconsent/pull/3134) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookietool [#3133](https://github.com/duckduckgo/autoconsent/pull/3133) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lacostedbe.fr [#3132](https://github.com/duckduckgo/autoconsent/pull/3132) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gdpr-cookie-notice [#3131](https://github.com/duckduckgo/autoconsent/pull/3131) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pd-cookie-consent [#3130](https://github.com/duckduckgo/autoconsent/pull/3130) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: loteriesdecatalunya [#3129](https://github.com/duckduckgo/autoconsent/pull/3129) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: elcritic [#3128](https://github.com/duckduckgo/autoconsent/pull/3128) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: conocevalencia.es [#3127](https://github.com/duckduckgo/autoconsent/pull/3127) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avis-cookies-2020 [#3125](https://github.com/duckduckgo/autoconsent/pull/3125) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: identity-noticebar [#3124](https://github.com/duckduckgo/autoconsent/pull/3124) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ad-tyres [#3122](https://github.com/duckduckgo/autoconsent/pull/3122) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: asm-cookie-consent [#3120](https://github.com/duckduckgo/autoconsent/pull/3120) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: como-se-escribe [#3119](https://github.com/duckduckgo/autoconsent/pull/3119) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: codeur [#3118](https://github.com/duckduckgo/autoconsent/pull/3118) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fr9 [#3116](https://github.com/duckduckgo/autoconsent/pull/3116) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: t2c [#3115](https://github.com/duckduckgo/autoconsent/pull/3115) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tag-analytics-cnil [#3114](https://github.com/duckduckgo/autoconsent/pull/3114) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: viajesparati [#3113](https://github.com/duckduckgo/autoconsent/pull/3113) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: upr-fr [#3112](https://github.com/duckduckgo/autoconsent/pull/3112) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mystudies [#3111](https://github.com/duckduckgo/autoconsent/pull/3111) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: box-coo [#3110](https://github.com/duckduckgo/autoconsent/pull/3110) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: conseils-thermiques [#3109](https://github.com/duckduckgo/autoconsent/pull/3109) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: novatest-es [#3108](https://github.com/duckduckgo/autoconsent/pull/3108) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: quickpartitions [#3107](https://github.com/duckduckgo/autoconsent/pull/3107) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hellopro [#3105](https://github.com/duckduckgo/autoconsent/pull/3105) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: proteinatlas [#3103](https://github.com/duckduckgo/autoconsent/pull/3103) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ftmo [#3102](https://github.com/duckduckgo/autoconsent/pull/3102) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gayfute [#3101](https://github.com/duckduckgo/autoconsent/pull/3101) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: doctoralia [#3100](https://github.com/duckduckgo/autoconsent/pull/3100) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tabii.com [#3099](https://github.com/duckduckgo/autoconsent/pull/3099) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: private-disclaimer [#3098](https://github.com/duckduckgo/autoconsent/pull/3098) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clideo [#3097](https://github.com/duckduckgo/autoconsent/pull/3097) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jamendo [#3096](https://github.com/duckduckgo/autoconsent/pull/3096) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: thecrag [#3095](https://github.com/duckduckgo/autoconsent/pull/3095) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: argosatlas [#3093](https://github.com/duckduckgo/autoconsent/pull/3093) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us (thexh.live, xhplus.live, xhamster.best) [#3092](https://github.com/duckduckgo/autoconsent/pull/3092) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: adguard [#3091](https://github.com/duckduckgo/autoconsent/pull/3091) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: janto [#3090](https://github.com/duckduckgo/autoconsent/pull/3090) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fetisheros [#3089](https://github.com/duckduckgo/autoconsent/pull/3089) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: raptorsupplies [#3088](https://github.com/duckduckgo/autoconsent/pull/3088) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: midni-gob-es [#3087](https://github.com/duckduckgo/autoconsent/pull/3087) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lovense [#3086](https://github.com/duckduckgo/autoconsent/pull/3086) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: proconsi [#3085](https://github.com/duckduckgo/autoconsent/pull/3085) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: webedia-cookie-notice [#3084](https://github.com/duckduckgo/autoconsent/pull/3084) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: airbnb [#3083](https://github.com/duckduckgo/autoconsent/pull/3083) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: solomasajistas.com [#3082](https://github.com/duckduckgo/autoconsent/pull/3082) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rode [#3081](https://github.com/duckduckgo/autoconsent/pull/3081) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: legallais [#3080](https://github.com/duckduckgo/autoconsent/pull/3080) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: soyvisual [#3079](https://github.com/duckduckgo/autoconsent/pull/3079) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hudoc [#3078](https://github.com/duckduckgo/autoconsent/pull/3078) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: goodtape [#3077](https://github.com/duckduckgo/autoconsent/pull/3077) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lapalabra.es [#3076](https://github.com/duckduckgo/autoconsent/pull/3076) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: barraaceptacion [#3075](https://github.com/duckduckgo/autoconsent/pull/3075) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #120: loteriasdominicanas.com (consentmanager.net|inert, 19 sites) [#3069](https://github.com/duckduckgo/autoconsent/pull/3069) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #4304: skyscanner.net [#3068](https://github.com/duckduckgo/autoconsent/pull/3068) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 9, update specs of 2 rules [#3345](https://github.com/duckduckgo/autoconsent/pull/3345) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 2, merge 1, update specs of 3 rules [#3342](https://github.com/duckduckgo/autoconsent/pull/3342) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule sweep: fix 1, update specs of 2 rules [#3339](https://github.com/duckduckgo/autoconsent/pull/3339) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 8, fix 2, update specs of 3 rules [#3344](https://github.com/duckduckgo/autoconsent/pull/3344) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 9, merge 1, fix 1, update specs of 4 rules [#3343](https://github.com/duckduckgo/autoconsent/pull/3343) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 4, fix 3, update specs of 2 rules [#3341](https://github.com/duckduckgo/autoconsent/pull/3341) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 6, fix 1, update specs of 2 rules [#3340](https://github.com/duckduckgo/autoconsent/pull/3340) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule sweep: remove 3, fix 1 rules [#3337](https://github.com/duckduckgo/autoconsent/pull/3337) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 2, fix 1 rules [#3336](https://github.com/duckduckgo/autoconsent/pull/3336) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 8, fix 1, add 1, update specs of 4 rules [#3335](https://github.com/duckduckgo/autoconsent/pull/3335) ([@daxtheduck](https://github.com/daxtheduck))

#### CI / Release Automation

- Fetch the target branch before listing a PR's modified files in Jenkins [#3338](https://github.com/duckduckgo/autoconsent/pull/3338) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.14.0 (Sat Nov 28 2026)

#### Rules

- Rule update: kape-usercentrics [#2997](https://github.com/duckduckgo/autoconsent/pull/2997) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Bug Fixes

- Fix prehide: valid t-cookie-bar selector, and check rule selectors in CI [#3029](https://github.com/duckduckgo/autoconsent/pull/3029) ([@muodov](https://github.com/muodov))

#### CI / Release Automation

- Pre-assign PR labels when opened, instead of checking release labels [#3140](https://github.com/duckduckgo/autoconsent/pull/3140) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.13.0 (Fri Nov 27 2026)

#### Rules

- Merge duplicate cookie rules [#3072](https://github.com/duckduckgo/autoconsent/pull/3072) ([@muodov](https://github.com/muodov))
- Rule sweep: remove 2, merge 1, fix 3, update specs of 5 rules [#3064](https://github.com/duckduckgo/autoconsent/pull/3064) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep: remove 8, merge 2, update specs of 3 rules [#3063](https://github.com/duckduckgo/autoconsent/pull/3063) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: cookieconfirm [#3055](https://github.com/duckduckgo/autoconsent/pull/3055) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orejime [#3061](https://github.com/duckduckgo/autoconsent/pull/3061) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent-io [#3060](https://github.com/duckduckgo/autoconsent/pull/3060) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stumpel.nl [#3059](https://github.com/duckduckgo/autoconsent/pull/3059) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tolhuistuin.nl [#3058](https://github.com/duckduckgo/autoconsent/pull/3058) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hdk-cookiebar [#3057](https://github.com/duckduckgo/autoconsent/pull/3057) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: podiumcadeaukaart [#3056](https://github.com/duckduckgo/autoconsent/pull/3056) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skiresort [#3054](https://github.com/duckduckgo/autoconsent/pull/3054) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dgm-cookie-popup [#3052](https://github.com/duckduckgo/autoconsent/pull/3052) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aspnetcore-cookie-consent [#3051](https://github.com/duckduckgo/autoconsent/pull/3051) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wolfram [#3049](https://github.com/duckduckgo/autoconsent/pull/3049) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: veha-cookie-notice [#3048](https://github.com/duckduckgo/autoconsent/pull/3048) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kodix-cookie-consent [#3047](https://github.com/duckduckgo/autoconsent/pull/3047) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tomtom-help [#3046](https://github.com/duckduckgo/autoconsent/pull/3046) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: prestashop-gdpr-pro [#3045](https://github.com/duckduckgo/autoconsent/pull/3045) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: deventerschouwburg [#3044](https://github.com/duckduckgo/autoconsent/pull/3044) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: handyman.nl [#3043](https://github.com/duckduckgo/autoconsent/pull/3043) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lesanimals-tracking-consent [#3042](https://github.com/duckduckgo/autoconsent/pull/3042) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tapeso [#3041](https://github.com/duckduckgo/autoconsent/pull/3041) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sa-consent [#3040](https://github.com/duckduckgo/autoconsent/pull/3040) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orion-consent [#3036](https://github.com/duckduckgo/autoconsent/pull/3036) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pseudolab-fr [#3035](https://github.com/duckduckgo/autoconsent/pull/3035) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: politie.nl [#3034](https://github.com/duckduckgo/autoconsent/pull/3034) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: alkacon-mercury [#3033](https://github.com/duckduckgo/autoconsent/pull/3033) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: genebase [#3032](https://github.com/duckduckgo/autoconsent/pull/3032) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hyva-cookie-consent-modal [#3031](https://github.com/duckduckgo/autoconsent/pull/3031) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #8271: us.com [#3027](https://github.com/duckduckgo/autoconsent/pull/3027) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pcbway [#2996](https://github.com/duckduckgo/autoconsent/pull/2996) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Remove match_origin_as_fallback and move same-origin iframe rules to the top frame [#3028](https://github.com/duckduckgo/autoconsent/pull/3028) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.12.0 (Thu Nov 26 2026)

#### Rules

- Rule update: mercadolibre subdomains (cross-origin cookie settings iframe) [#2934](https://github.com/duckduckgo/autoconsent/pull/2934) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))
- Rule update: knowunity [#3026](https://github.com/duckduckgo/autoconsent/pull/3026) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lightspeed-cookielaw [#3025](https://github.com/duckduckgo/autoconsent/pull/3025) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: perplex-cookie-consent [#3024](https://github.com/duckduckgo/autoconsent/pull/3024) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yunders [#3022](https://github.com/duckduckgo/autoconsent/pull/3022) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: moneywise [#3021](https://github.com/duckduckgo/autoconsent/pull/3021) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: isn-cookie-consent [#3020](https://github.com/duckduckgo/autoconsent/pull/3020) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scriptex [#3019](https://github.com/duckduckgo/autoconsent/pull/3019) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: netwerknotarissen [#3018](https://github.com/duckduckgo/autoconsent/pull/3018) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hutshopping [#3017](https://github.com/duckduckgo/autoconsent/pull/3017) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wpj-cookiebar [#3016](https://github.com/duckduckgo/autoconsent/pull/3016) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: internetvergelijk [#3015](https://github.com/duckduckgo/autoconsent/pull/3015) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent2 [#3014](https://github.com/duckduckgo/autoconsent/pull/3014) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: reliving [#3013](https://github.com/duckduckgo/autoconsent/pull/3013) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ccm-dialog [#3012](https://github.com/duckduckgo/autoconsent/pull/3012) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tinycookie [#3011](https://github.com/duckduckgo/autoconsent/pull/3011) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stripinfo.be [#3010](https://github.com/duckduckgo/autoconsent/pull/3010) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: spreekwoorden [#3009](https://github.com/duckduckgo/autoconsent/pull/3009) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: foster-cookie-notice [#3008](https://github.com/duckduckgo/autoconsent/pull/3008) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stoffe-hemmers [#3007](https://github.com/duckduckgo/autoconsent/pull/3007) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopware5 [#3006](https://github.com/duckduckgo/autoconsent/pull/3006) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clinch, mindshape-cookie-consent [#3005](https://github.com/duckduckgo/autoconsent/pull/3005) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: thisiseindhoven [#3003](https://github.com/duckduckgo/autoconsent/pull/3003) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hetgoed [#3002](https://github.com/duckduckgo/autoconsent/pull/3002) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clio-online-matomo [#3001](https://github.com/duckduckgo/autoconsent/pull/3001) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chesskid [#2999](https://github.com/duckduckgo/autoconsent/pull/2999) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: icn-cookie-notice [#2998](https://github.com/duckduckgo/autoconsent/pull/2998) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vendic-cookiebar [#2995](https://github.com/duckduckgo/autoconsent/pull/2995) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fulmo [#2994](https://github.com/duckduckgo/autoconsent/pull/2994) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gsb-cookiebanner-close [#2993](https://github.com/duckduckgo/autoconsent/pull/2993) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lobbes [#2992](https://github.com/duckduckgo/autoconsent/pull/2992) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: radish-cookie-consent [#2991](https://github.com/duckduckgo/autoconsent/pull/2991) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.11.0 (Wed Nov 25 2026)

#### Rules

- Rule update: CPM crawl #492: ss.com [#2982](https://github.com/duckduckgo/autoconsent/pull/2982) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Add Turkish heuristic patterns [#2125](https://github.com/duckduckgo/autoconsent/pull/2125) ([@esokullu](https://github.com/esokullu) [@sammacbeth](https://github.com/sammacbeth))
- Add CookieOfficer rule [#2812](https://github.com/duckduckgo/autoconsent/pull/2812) (wojciechbednarski@MacBook-Pro-Wojtek.local [@sammacbeth](https://github.com/sammacbeth) [@datawolves](https://github.com/datawolves))
- Rule update: schullv.de [#2978](https://github.com/duckduckgo/autoconsent/pull/2978) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #2643: fikfap.com [#2983](https://github.com/duckduckgo/autoconsent/pull/2983) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Add rule for the Acceptrics cookie banner [#2414](https://github.com/duckduckgo/autoconsent/pull/2414) ([@Shahfarzane](https://github.com/Shahfarzane) [@sammacbeth](https://github.com/sammacbeth))
- Add rule for the Kalles Shopify theme cookie popup [#2415](https://github.com/duckduckgo/autoconsent/pull/2415) ([@Shahfarzane](https://github.com/Shahfarzane) [@sammacbeth](https://github.com/sammacbeth))
- Add Greek heuristic patterns [#2475](https://github.com/duckduckgo/autoconsent/pull/2475) ([@chrmod](https://github.com/chrmod) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #286: gdz.ru [#2986](https://github.com/duckduckgo/autoconsent/pull/2986) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: databay-cookieselect [#2971](https://github.com/duckduckgo/autoconsent/pull/2971) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: faphouse [#2988](https://github.com/duckduckgo/autoconsent/pull/2988) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#2987](https://github.com/duckduckgo/autoconsent/pull/2987) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #5991: tjsp.jus.br [#2985](https://github.com/duckduckgo/autoconsent/pull/2985) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #4346: thehentai.net [#2984](https://github.com/duckduckgo/autoconsent/pull/2984) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopware5 [#2965](https://github.com/duckduckgo/autoconsent/pull/2965) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: real-cookie-banner [#2979](https://github.com/duckduckgo/autoconsent/pull/2979) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ersatzteil-service.de [#2977](https://github.com/duckduckgo/autoconsent/pull/2977) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oventrop [#2976](https://github.com/duckduckgo/autoconsent/pull/2976) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent2 [#2975](https://github.com/duckduckgo/autoconsent/pull/2975) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiefooter-tocookiesave [#2974](https://github.com/duckduckgo/autoconsent/pull/2974) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiebar-occ [#2973](https://github.com/duckduckgo/autoconsent/pull/2973) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: privacy-policy-pop [#2972](https://github.com/duckduckgo/autoconsent/pull/2972) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-bar-preference [#2970](https://github.com/duckduckgo/autoconsent/pull/2970) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-consent-save-settings [#2969](https://github.com/duckduckgo/autoconsent/pull/2969) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wkda [#2967](https://github.com/duckduckgo/autoconsent/pull/2967) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: borlabs [#2966](https://github.com/duckduckgo/autoconsent/pull/2966) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: anwalt-suchservice [#2964](https://github.com/duckduckgo/autoconsent/pull/2964) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: netl-gdpr [#2963](https://github.com/duckduckgo/autoconsent/pull/2963) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: personalization-request [#2962](https://github.com/duckduckgo/autoconsent/pull/2962) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gastro-digital [#2961](https://github.com/duckduckgo/autoconsent/pull/2961) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cwcis-panel [#2960](https://github.com/duckduckgo/autoconsent/pull/2960) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orthinform.de [#2959](https://github.com/duckduckgo/autoconsent/pull/2959) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: visit-x.net [#2958](https://github.com/duckduckgo/autoconsent/pull/2958) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dating-whitelabel-nextjs [#2957](https://github.com/duckduckgo/autoconsent/pull/2957) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: egotec-cookie-bar [#2956](https://github.com/duckduckgo/autoconsent/pull/2956) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wochenmarktfinder.de [#2955](https://github.com/duckduckgo/autoconsent/pull/2955) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: piwik-pro [#2954](https://github.com/duckduckgo/autoconsent/pull/2954) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tomplay [#2953](https://github.com/duckduckgo/autoconsent/pull/2953) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ux-cookie-layer [#2952](https://github.com/duckduckgo/autoconsent/pull/2952) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clym-tcf-frame [#2951](https://github.com/duckduckgo/autoconsent/pull/2951) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rocket-cookie-consent-dialog [#2950](https://github.com/duckduckgo/autoconsent/pull/2950) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: overdrive [#2949](https://github.com/duckduckgo/autoconsent/pull/2949) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: depositphotos.com [#2948](https://github.com/duckduckgo/autoconsent/pull/2948) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: metaquotes [#2947](https://github.com/duckduckgo/autoconsent/pull/2947) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieman [#2946](https://github.com/duckduckgo/autoconsent/pull/2946) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: selection-cookie-banner [#2945](https://github.com/duckduckgo/autoconsent/pull/2945) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: subaru-ca [#2944](https://github.com/duckduckgo/autoconsent/pull/2944) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #358: makemytrip.com [#2936](https://github.com/duckduckgo/autoconsent/pull/2936) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Rule fix for Site Breakage: Overlay remains on tfl.gov.uk [#2935](https://github.com/duckduckgo/autoconsent/pull/2935) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieyes-legacy [#2798](https://github.com/duckduckgo/autoconsent/pull/2798) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: duunitori.fi [#2793](https://github.com/duckduckgo/autoconsent/pull/2793) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-info [#2791](https://github.com/duckduckgo/autoconsent/pull/2791) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shein.com [#2790](https://github.com/duckduckgo/autoconsent/pull/2790) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skokka [#2789](https://github.com/duckduckgo/autoconsent/pull/2789) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: johnlewis.com [#2788](https://github.com/duckduckgo/autoconsent/pull/2788) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fanfiction [#2786](https://github.com/duckduckgo/autoconsent/pull/2786) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: samsung-account [#2785](https://github.com/duckduckgo/autoconsent/pull/2785) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: funpay [#2784](https://github.com/duckduckgo/autoconsent/pull/2784) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: burpee.com [#2782](https://github.com/duckduckgo/autoconsent/pull/2782) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #6650: linkedin.com [#2780](https://github.com/duckduckgo/autoconsent/pull/2780) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Rule fix for Site Breakage: Layout broken on drive-clean-air-zone.service.gov.uk [#2779](https://github.com/duckduckgo/autoconsent/pull/2779) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #587: globo.com [#2777](https://github.com/duckduckgo/autoconsent/pull/2777) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: classification.gov.au [#2774](https://github.com/duckduckgo/autoconsent/pull/2774) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: justica-eleitoral [#2773](https://github.com/duckduckgo/autoconsent/pull/2773) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sejm-gov-pl [#2772](https://github.com/duckduckgo/autoconsent/pull/2772) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bom-gov-au [#2771](https://github.com/duckduckgo/autoconsent/pull/2771) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: siamsport-co-th [#2766](https://github.com/duckduckgo/autoconsent/pull/2766) ([@daxtheduck](https://github.com/daxtheduck))
- Rule sweep 2026-11-23: remove 3, fix 1, update specs of 5 rules [#2942](https://github.com/duckduckgo/autoconsent/pull/2942) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### Dependencies

- Bump the dev-dependencies group across 1 directory with 6 updates [#2943](https://github.com/duckduckgo/autoconsent/pull/2943) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### CI / Release Automation

- Post the Tests / Changed files status to the PR head commit [#2980](https://github.com/duckduckgo/autoconsent/pull/2980) ([@sammacbeth](https://github.com/sammacbeth))

#### Test Infrastructure

- Rule tests: move spec files to JSON data [#2989](https://github.com/duckduckgo/autoconsent/pull/2989) ([@muodov](https://github.com/muodov))

#### Authors: 9

- [@datawolves](https://github.com/datawolves)
- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Emre Sokullu ([@esokullu](https://github.com/esokullu))
- Krzysztof Modras ([@chrmod](https://github.com/chrmod))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))
- Shah ([@Shahfarzane](https://github.com/Shahfarzane))
- Wojciech Bednarski (wojciechbednarski@MacBook-Pro-Wojtek.local)

---

# v18.10.0 (Tue Nov 24 2026)

#### Rules

- Drop amazon.com from the amazon spec [#2940](https://github.com/duckduckgo/autoconsent/pull/2940) ([@sammacbeth](https://github.com/sammacbeth))
- sicredi: run the generic rule in the top frame only [#2941](https://github.com/duckduckgo/autoconsent/pull/2941) ([@muodov](https://github.com/muodov))
- Rule update: de-volksbank [#2781](https://github.com/duckduckgo/autoconsent/pull/2781) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #5146: ovh.net [#2778](https://github.com/duckduckgo/autoconsent/pull/2778) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amazon.com [#2897](https://github.com/duckduckgo/autoconsent/pull/2897) ([@muodov](https://github.com/muodov))
- Rule update: nfl [#2740](https://github.com/duckduckgo/autoconsent/pull/2740) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: fullertonhotels.com [#2833](https://github.com/duckduckgo/autoconsent/pull/2833) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: crocobet [#2799](https://github.com/duckduckgo/autoconsent/pull/2799) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wso2-identity-server [#2802](https://github.com/duckduckgo/autoconsent/pull/2802) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: randewoo.ru [#2805](https://github.com/duckduckgo/autoconsent/pull/2805) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: alza-cookies-info [#2792](https://github.com/duckduckgo/autoconsent/pull/2792) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gotrust [#2794](https://github.com/duckduckgo/autoconsent/pull/2794) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rosbalt.ru [#2795](https://github.com/duckduckgo/autoconsent/pull/2795) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: itemsatis.com [#2796](https://github.com/duckduckgo/autoconsent/pull/2796) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fictionexpress [#2797](https://github.com/duckduckgo/autoconsent/pull/2797) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: apteka911-ua [#2800](https://github.com/duckduckgo/autoconsent/pull/2800) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: laxd [#2801](https://github.com/duckduckgo/autoconsent/pull/2801) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betsson-fr [#2803](https://github.com/duckduckgo/autoconsent/pull/2803) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: agentii.getsbet.ro [#2804](https://github.com/duckduckgo/autoconsent/pull/2804) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eon-nl-cookiewall [#2813](https://github.com/duckduckgo/autoconsent/pull/2813) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sykescottages.co.uk [#2814](https://github.com/duckduckgo/autoconsent/pull/2814) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wow-forever.gg [#2815](https://github.com/duckduckgo/autoconsent/pull/2815) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lessonup [#2816](https://github.com/duckduckgo/autoconsent/pull/2816) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chrono24 [#2817](https://github.com/duckduckgo/autoconsent/pull/2817) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bladehq [#2818](https://github.com/duckduckgo/autoconsent/pull/2818) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bswhealth [#2819](https://github.com/duckduckgo/autoconsent/pull/2819) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vsco [#2820](https://github.com/duckduckgo/autoconsent/pull/2820) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: noon [#2821](https://github.com/duckduckgo/autoconsent/pull/2821) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: babylonbee [#2822](https://github.com/duckduckgo/autoconsent/pull/2822) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pmc-privacy-banner [#2823](https://github.com/duckduckgo/autoconsent/pull/2823) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: expressvpn [#2824](https://github.com/duckduckgo/autoconsent/pull/2824) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: incogni [#2825](https://github.com/duckduckgo/autoconsent/pull/2825) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pieeye [#2826](https://github.com/duckduckgo/autoconsent/pull/2826) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: myfooddiary [#2827](https://github.com/duckduckgo/autoconsent/pull/2827) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: keurig.com [#2828](https://github.com/duckduckgo/autoconsent/pull/2828) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: roguefitness [#2829](https://github.com/duckduckgo/autoconsent/pull/2829) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Ensighten [#2830](https://github.com/duckduckgo/autoconsent/pull/2830) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: naturalnews [#2831](https://github.com/duckduckgo/autoconsent/pull/2831) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: furniture.com [#2832](https://github.com/duckduckgo/autoconsent/pull/2832) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vystarcu.org [#2834](https://github.com/duckduckgo/autoconsent/pull/2834) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hubspot-cosmetic, hubspot [#2835](https://github.com/duckduckgo/autoconsent/pull/2835) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: freak.no [#2836](https://github.com/duckduckgo/autoconsent/pull/2836) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: securiti-hybrid [#2837](https://github.com/duckduckgo/autoconsent/pull/2837) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dpgmedia-nl [#2838](https://github.com/duckduckgo/autoconsent/pull/2838) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hypovereinsbank [#2839](https://github.com/duckduckgo/autoconsent/pull/2839) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: truecar [#2840](https://github.com/duckduckgo/autoconsent/pull/2840) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vidal.ru [#2841](https://github.com/duckduckgo/autoconsent/pull/2841) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skroutz [#2842](https://github.com/duckduckgo/autoconsent/pull/2842) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ligonier [#2843](https://github.com/duckduckgo/autoconsent/pull/2843) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: odia.ig.com.br [#2844](https://github.com/duckduckgo/autoconsent/pull/2844) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: marriott-notice [#2845](https://github.com/duckduckgo/autoconsent/pull/2845) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: simplepractice.com [#2846](https://github.com/duckduckgo/autoconsent/pull/2846) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: captain-compliance [#2847](https://github.com/duckduckgo/autoconsent/pull/2847) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: madeiramadeira [#2848](https://github.com/duckduckgo/autoconsent/pull/2848) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: exceed-lms [#2849](https://github.com/duckduckgo/autoconsent/pull/2849) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: paperlesspost [#2850](https://github.com/duckduckgo/autoconsent/pull/2850) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: profootballmania.com [#2851](https://github.com/duckduckgo/autoconsent/pull/2851) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adv-gr-jp [#2852](https://github.com/duckduckgo/autoconsent/pull/2852) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hyperoptic [#2853](https://github.com/duckduckgo/autoconsent/pull/2853) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mccoysguide [#2854](https://github.com/duckduckgo/autoconsent/pull/2854) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: energydashboard.co.uk [#2855](https://github.com/duckduckgo/autoconsent/pull/2855) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: healthysupplies [#2856](https://github.com/duckduckgo/autoconsent/pull/2856) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cardiff-university [#2857](https://github.com/duckduckgo/autoconsent/pull/2857) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gm-consent [#2858](https://github.com/duckduckgo/autoconsent/pull/2858) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consentik-notice, consentik [#2859](https://github.com/duckduckgo/autoconsent/pull/2859) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: spares2repair [#2860](https://github.com/duckduckgo/autoconsent/pull/2860) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yourparkingspace [#2861](https://github.com/duckduckgo/autoconsent/pull/2861) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: anowave-gtm [#2862](https://github.com/duckduckgo/autoconsent/pull/2862) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rct-cookies-modal [#2863](https://github.com/duckduckgo/autoconsent/pull/2863) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ukplanettools [#2864](https://github.com/duckduckgo/autoconsent/pull/2864) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: manage-cookie-modal [#2865](https://github.com/duckduckgo/autoconsent/pull/2865) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: peterchristian [#2867](https://github.com/duckduckgo/autoconsent/pull/2867) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: helvy.co.uk [#2868](https://github.com/duckduckgo/autoconsent/pull/2868) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: holland-watch-group [#2869](https://github.com/duckduckgo/autoconsent/pull/2869) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: derby-council [#2870](https://github.com/duckduckgo/autoconsent/pull/2870) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: civic-govuk-cookiecontrol [#2871](https://github.com/duckduckgo/autoconsent/pull/2871) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bristan-group [#2872](https://github.com/duckduckgo/autoconsent/pull/2872) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: opencart-google-consent-v2 [#2873](https://github.com/duckduckgo/autoconsent/pull/2873) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brandfetch [#2874](https://github.com/duckduckgo/autoconsent/pull/2874) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: food-standards-agency [#2875](https://github.com/duckduckgo/autoconsent/pull/2875) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-banner-required-only [#2876](https://github.com/duckduckgo/autoconsent/pull/2876) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: collectingcars [#2877](https://github.com/duckduckgo/autoconsent/pull/2877) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#2878](https://github.com/duckduckgo/autoconsent/pull/2878) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: amgueddfa-cms [#2879](https://github.com/duckduckgo/autoconsent/pull/2879) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pvh [#2880](https://github.com/duckduckgo/autoconsent/pull/2880) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: TrustArc-newcm [#2881](https://github.com/duckduckgo/autoconsent/pull/2881) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kela.fi [#2882](https://github.com/duckduckgo/autoconsent/pull/2882) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hds-cookie-consent [#2883](https://github.com/duckduckgo/autoconsent/pull/2883) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: peda.net [#2884](https://github.com/duckduckgo/autoconsent/pull/2884) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: op-consent-manager [#2885](https://github.com/duckduckgo/autoconsent/pull/2885) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: globes.co.il [#2886](https://github.com/duckduckgo/autoconsent/pull/2886) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mercadolibre [#2887](https://github.com/duckduckgo/autoconsent/pull/2887) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: detector-aero [#2888](https://github.com/duckduckgo/autoconsent/pull/2888) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nationwidevehiclecontracts [#2889](https://github.com/duckduckgo/autoconsent/pull/2889) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: grocefully [#2890](https://github.com/duckduckgo/autoconsent/pull/2890) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: visualsoft, remove auto_GB_charlesclinkard.co.uk_0 [#2891](https://github.com/duckduckgo/autoconsent/pull/2891) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bravissimo [#2892](https://github.com/duckduckgo/autoconsent/pull/2892) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: disturbia [#2893](https://github.com/duckduckgo/autoconsent/pull/2893) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: realfoods.co.uk [#2894](https://github.com/duckduckgo/autoconsent/pull/2894) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: passenger-cookie-opt-in [#2896](https://github.com/duckduckgo/autoconsent/pull/2896) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: anthropic [#2898](https://github.com/duckduckgo/autoconsent/pull/2898) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: artfund.org [#2899](https://github.com/duckduckgo/autoconsent/pull/2899) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ubuy, remove auto_AU_u-buy.com.au_rg0 [#2900](https://github.com/duckduckgo/autoconsent/pull/2900) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: remove auto_CH_seetickets.com_4b2 [#2901](https://github.com/duckduckgo/autoconsent/pull/2901) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: krillion.to [#2902](https://github.com/duckduckgo/autoconsent/pull/2902) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: whatnot [#2903](https://github.com/duckduckgo/autoconsent/pull/2903) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: copaair [#2904](https://github.com/duckduckgo/autoconsent/pull/2904) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 7plus [#2905](https://github.com/duckduckgo/autoconsent/pull/2905) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: natural-intelligence [#2906](https://github.com/duckduckgo/autoconsent/pull/2906) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: islamqa.org [#2908](https://github.com/duckduckgo/autoconsent/pull/2908) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fundednext [#2909](https://github.com/duckduckgo/autoconsent/pull/2909) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dobarkod-cookiebanner [#2910](https://github.com/duckduckgo/autoconsent/pull/2910) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent3 [#2911](https://github.com/duckduckgo/autoconsent/pull/2911) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: headfirstbristol [#2912](https://github.com/duckduckgo/autoconsent/pull/2912) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiebanner-closecookie [#2913](https://github.com/duckduckgo/autoconsent/pull/2913) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: classbento [#2914](https://github.com/duckduckgo/autoconsent/pull/2914) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: playdoit.mx [#2915](https://github.com/duckduckgo/autoconsent/pull/2915) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopblocks [#2916](https://github.com/duckduckgo/autoconsent/pull/2916) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: quorn [#2917](https://github.com/duckduckgo/autoconsent/pull/2917) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: conscious-solutions [#2918](https://github.com/duckduckgo/autoconsent/pull/2918) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: virginwines.co.uk [#2919](https://github.com/duckduckgo/autoconsent/pull/2919) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pandectes [#2920](https://github.com/duckduckgo/autoconsent/pull/2920) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amasty-gdpr-hyva [#2921](https://github.com/duckduckgo/autoconsent/pull/2921) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lawhive [#2922](https://github.com/duckduckgo/autoconsent/pull/2922) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: spusu [#2923](https://github.com/duckduckgo/autoconsent/pull/2923) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: webnetism [#2925](https://github.com/duckduckgo/autoconsent/pull/2925) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kenstechtips [#2926](https://github.com/duckduckgo/autoconsent/pull/2926) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: web-labs-cookie-consent [#2927](https://github.com/duckduckgo/autoconsent/pull/2927) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: crosswater.co.uk [#2928](https://github.com/duckduckgo/autoconsent/pull/2928) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesjsr [#2929](https://github.com/duckduckgo/autoconsent/pull/2929) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed [#2930](https://github.com/duckduckgo/autoconsent/pull/2930) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: prestigeflowers [#2931](https://github.com/duckduckgo/autoconsent/pull/2931) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ixo-cookie-prompt [#2932](https://github.com/duckduckgo/autoconsent/pull/2932) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cgov-cookiebanner [#2933](https://github.com/duckduckgo/autoconsent/pull/2933) ([@daxtheduck](https://github.com/daxtheduck))

#### CI / Release Automation

- Only count the PR's own files as modified in Jenkins PR builds [#2937](https://github.com/duckduckgo/autoconsent/pull/2937) ([@sammacbeth](https://github.com/sammacbeth))

#### AI / Agent Workflow

- Regional testing: send each frame only its rules, report screenshot failures [#2939](https://github.com/duckduckgo/autoconsent/pull/2939) ([@muodov](https://github.com/muodov))
- Regional testing harness: disabledCmps, heuristicMode, gpc and device emulation [#2775](https://github.com/duckduckgo/autoconsent/pull/2775) ([@muodov](https://github.com/muodov))

#### Test Infrastructure

- Run fewer tests per Jenkins PR build [#2938](https://github.com/duckduckgo/autoconsent/pull/2938) ([@sammacbeth](https://github.com/sammacbeth))

#### Other

- Coverage data update [#2806](https://github.com/duckduckgo/autoconsent/pull/2806) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.9.0 (Fri Nov 20 2026)

#### Rules

- Rule update: Rule fix for Site Breakage: makerworld.com (2025-12-20) [#2649](https://github.com/duckduckgo/autoconsent/pull/2649) ([@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us, remove auto_FR_xhamster.desi_pv1 [#2664](https://github.com/duckduckgo/autoconsent/pull/2664) ([@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Information Banner, huawei-cookie-notice [#2665](https://github.com/duckduckgo/autoconsent/pull/2665) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Bump the dev-dependencies group across 1 directory with 11 updates [#2783](https://github.com/duckduckgo/autoconsent/pull/2783) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### CI / Release Automation

- Add version: patch label to dependabot PRs [#2807](https://github.com/duckduckgo/autoconsent/pull/2807) ([@claude](https://github.com/claude) [@sammacbeth](https://github.com/sammacbeth))

#### Test Infrastructure

- Harden unit test browser launch in CI [#2809](https://github.com/duckduckgo/autoconsent/pull/2809) ([@claude](https://github.com/claude) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.8.0 (Thu Nov 19 2026)

#### Rules

- Update stale rules: replace generated rules with hand-maintained rules [#2619](https://github.com/duckduckgo/autoconsent/pull/2619) ([@muodov](https://github.com/muodov))
- Remove 57 stale hand-maintained rules [#2544](https://github.com/duckduckgo/autoconsent/pull/2544) ([@muodov](https://github.com/muodov))
- Remove 247 stale generated rules [#2492](https://github.com/duckduckgo/autoconsent/pull/2492) ([@muodov](https://github.com/muodov))
- Rule update: fc2 [#2662](https://github.com/duckduckgo/autoconsent/pull/2662) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cerezgo [#2663](https://github.com/duckduckgo/autoconsent/pull/2663) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ria-com [#2661](https://github.com/duckduckgo/autoconsent/pull/2661) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lenta.ru [#2656](https://github.com/duckduckgo/autoconsent/pull/2656) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent2 [#2704](https://github.com/duckduckgo/autoconsent/pull/2704) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: teapuesto [#2733](https://github.com/duckduckgo/autoconsent/pull/2733) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betway-africa [#2732](https://github.com/duckduckgo/autoconsent/pull/2732) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mitelcel [#2728](https://github.com/duckduckgo/autoconsent/pull/2728) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-disclaimer-close [#2724](https://github.com/duckduckgo/autoconsent/pull/2724) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: topcv [#2719](https://github.com/duckduckgo/autoconsent/pull/2719) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kiwi.com [#2708](https://github.com/duckduckgo/autoconsent/pull/2708) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kupujemprodajem [#2707](https://github.com/duckduckgo/autoconsent/pull/2707) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: belarus-cookie-info [#2706](https://github.com/duckduckgo/autoconsent/pull/2706) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: allwyn.cz [#2703](https://github.com/duckduckgo/autoconsent/pull/2703) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sexlog [#2702](https://github.com/duckduckgo/autoconsent/pull/2702) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent3 [#2701](https://github.com/duckduckgo/autoconsent/pull/2701) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: c-cookies-submit [#2699](https://github.com/duckduckgo/autoconsent/pull/2699) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-note-cosmetic [#2698](https://github.com/duckduckgo/autoconsent/pull/2698) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sicredi [#2697](https://github.com/duckduckgo/autoconsent/pull/2697) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: championat [#2696](https://github.com/duckduckgo/autoconsent/pull/2696) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: doz-pl [#2695](https://github.com/duckduckgo/autoconsent/pull/2695) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: noticiasdatv [#2694](https://github.com/duckduckgo/autoconsent/pull/2694) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vivo-vcm [#2693](https://github.com/duckduckgo/autoconsent/pull/2693) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: olx-cookie-notice [#2692](https://github.com/duckduckgo/autoconsent/pull/2692) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: strip2-usersporn [#2691](https://github.com/duckduckgo/autoconsent/pull/2691) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tutu-ru [#2690](https://github.com/duckduckgo/autoconsent/pull/2690) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iubenda [#2689](https://github.com/duckduckgo/autoconsent/pull/2689) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: multy-policy [#2680](https://github.com/duckduckgo/autoconsent/pull/2680) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 1fichier [#2679](https://github.com/duckduckgo/autoconsent/pull/2679) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: commonlit [#2678](https://github.com/duckduckgo/autoconsent/pull/2678) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: telcel [#2677](https://github.com/duckduckgo/autoconsent/pull/2677) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: autotrader-za [#2676](https://github.com/duckduckgo/autoconsent/pull/2676) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: privateproperty [#2675](https://github.com/duckduckgo/autoconsent/pull/2675) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: realme [#2674](https://github.com/duckduckgo/autoconsent/pull/2674) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ancestry, remove auto_DE_ancestry.com_k1k, remove auto_GB_ancestry.com_0 [#2673](https://github.com/duckduckgo/autoconsent/pull/2673) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: midasbuy [#2672](https://github.com/duckduckgo/autoconsent/pull/2672) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betterhelp [#2671](https://github.com/duckduckgo/autoconsent/pull/2671) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dedeman.ro [#2669](https://github.com/duckduckgo/autoconsent/pull/2669) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: smartstore [#2770](https://github.com/duckduckgo/autoconsent/pull/2770) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ntvspor.net [#2769](https://github.com/duckduckgo/autoconsent/pull/2769) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: t-cookie-bar [#2768](https://github.com/duckduckgo/autoconsent/pull/2768) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: extra-com [#2767](https://github.com/duckduckgo/autoconsent/pull/2767) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betlive [#2763](https://github.com/duckduckgo/autoconsent/pull/2763) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: myhora.com [#2762](https://github.com/duckduckgo/autoconsent/pull/2762) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-notice-container [#2761](https://github.com/duckduckgo/autoconsent/pull/2761) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ucookie [#2760](https://github.com/duckduckgo/autoconsent/pull/2760) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: altin.in [#2759](https://github.com/duckduckgo/autoconsent/pull/2759) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: swedbank-ui-cookie-consent [#2758](https://github.com/duckduckgo/autoconsent/pull/2758) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: maariv.co.il [#2757](https://github.com/duckduckgo/autoconsent/pull/2757) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: glavcom.ua [#2756](https://github.com/duckduckgo/autoconsent/pull/2756) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sportpesa [#2755](https://github.com/duckduckgo/autoconsent/pull/2755) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meteocat [#2754](https://github.com/duckduckgo/autoconsent/pull/2754) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zr.ru [#2753](https://github.com/duckduckgo/autoconsent/pull/2753) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: unian [#2752](https://github.com/duckduckgo/autoconsent/pull/2752) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aviasales-cosmetic, aviasales [#2751](https://github.com/duckduckgo/autoconsent/pull/2751) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: progorod [#2750](https://github.com/duckduckgo/autoconsent/pull/2750) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: bet365 [#2749](https://github.com/duckduckgo/autoconsent/pull/2749) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pantip [#2748](https://github.com/duckduckgo/autoconsent/pull/2748) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: instagram-help-center [#2747](https://github.com/duckduckgo/autoconsent/pull/2747) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sanook [#2746](https://github.com/duckduckgo/autoconsent/pull/2746) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sarmady [#2745](https://github.com/duckduckgo/autoconsent/pull/2745) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: misli [#2743](https://github.com/duckduckgo/autoconsent/pull/2743) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: boxprivacy [#2738](https://github.com/duckduckgo/autoconsent/pull/2738) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: latinka [#2737](https://github.com/duckduckgo/autoconsent/pull/2737) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: human-ua [#2736](https://github.com/duckduckgo/autoconsent/pull/2736) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fuegodevida [#2734](https://github.com/duckduckgo/autoconsent/pull/2734) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: atcom-cookiemon [#2731](https://github.com/duckduckgo/autoconsent/pull/2731) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: set-group-pdpa [#2730](https://github.com/duckduckgo/autoconsent/pull/2730) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: booknet [#2729](https://github.com/duckduckgo/autoconsent/pull/2729) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: viabcp [#2726](https://github.com/duckduckgo/autoconsent/pull/2726) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sport7-popup-cookie [#2725](https://github.com/duckduckgo/autoconsent/pull/2725) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jne-co-id [#2723](https://github.com/duckduckgo/autoconsent/pull/2723) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kaluga-poisk-ru [#2722](https://github.com/duckduckgo/autoconsent/pull/2722) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: livelo [#2720](https://github.com/duckduckgo/autoconsent/pull/2720) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-notification-progress [#2718](https://github.com/duckduckgo/autoconsent/pull/2718) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: plazavea [#2717](https://github.com/duckduckgo/autoconsent/pull/2717) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: readawrite [#2716](https://github.com/duckduckgo/autoconsent/pull/2716) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: banamex [#2713](https://github.com/duckduckgo/autoconsent/pull/2713) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sitecore-privacy-warning [#2712](https://github.com/duckduckgo/autoconsent/pull/2712) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oechsle [#2711](https://github.com/duckduckgo/autoconsent/pull/2711) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: smartfren [#2709](https://github.com/duckduckgo/autoconsent/pull/2709) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mercadolibre [#2705](https://github.com/duckduckgo/autoconsent/pull/2705) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: hg-privacy [#2687](https://github.com/duckduckgo/autoconsent/pull/2687) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pnb-bank [#2686](https://github.com/duckduckgo/autoconsent/pull/2686) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nelf-gov-ng [#2685](https://github.com/duckduckgo/autoconsent/pull/2685) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: waplog [#2684](https://github.com/duckduckgo/autoconsent/pull/2684) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: visualreality [#2683](https://github.com/duckduckgo/autoconsent/pull/2683) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: clicks.co.za [#2682](https://github.com/duckduckgo/autoconsent/pull/2682) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gujaratsamachar [#2681](https://github.com/duckduckgo/autoconsent/pull/2681) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xhamster-eu, xhamster-us [#2670](https://github.com/duckduckgo/autoconsent/pull/2670) ([@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.7.0 (Wed Nov 18 2026)

#### Rules

- Rule update: Rule fix for Site Breakage: can't add items to shopping cart on royalmail.com [#2646](https://github.com/duckduckgo/autoconsent/pull/2646) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (euw) CPM magic report: www.walmart.ca [#2598](https://github.com/duckduckgo/autoconsent/pull/2598) ([@daxtheduck](https://github.com/daxtheduck))
- Sirdata: opt in with Accept all, not the first choice button [#2643](https://github.com/duckduckgo/autoconsent/pull/2643) ([@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on mediamarkt.nl [#2657](https://github.com/duckduckgo/autoconsent/pull/2657) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM feedback: bleacherreport.com [#2658](https://github.com/duckduckgo/autoconsent/pull/2658) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: Cookie popup on posthog.com [#2659](https://github.com/duckduckgo/autoconsent/pull/2659) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### CI / Release Automation

- Release task: read every page of scheduled tasks [#2739](https://github.com/duckduckgo/autoconsent/pull/2739) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.6.0 (Tue Nov 17 2026)

#### Rules

- Rule update: CPM crawl #1926: aok.de [#2648](https://github.com/duckduckgo/autoconsent/pull/2648) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: CPM crawl #1841: 3hentai.net [#2647](https://github.com/duckduckgo/autoconsent/pull/2647) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1752: amazon.com [#2644](https://github.com/duckduckgo/autoconsent/pull/2644) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM feedback: jobs.military.com [#2645](https://github.com/duckduckgo/autoconsent/pull/2645) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: anthropic [#2652](https://github.com/duckduckgo/autoconsent/pull/2652) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.5.0 (Sat Nov 14 2026)

#### CI / Release Automation

- Mark Apple embedded release PR as DO NOT MERGE and delay its Asana task [#2651](https://github.com/duckduckgo/autoconsent/pull/2651) ([@claude](https://github.com/claude) [@muodov](https://github.com/muodov))

#### Authors: 2

- Claude ([@claude](https://github.com/claude))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v18.4.0 (Fri Nov 13 2026)

#### Rules

- Rule update: ccconsent-holder [#2622](https://github.com/duckduckgo/autoconsent/pull/2622) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: skovborghogh-cookies [#2642](https://github.com/duckduckgo/autoconsent/pull/2642) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kredittbanken [#2639](https://github.com/duckduckgo/autoconsent/pull/2639) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: historiskatlas.dk [#2638](https://github.com/duckduckgo/autoconsent/pull/2638) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hemsol.se [#2637](https://github.com/duckduckgo/autoconsent/pull/2637) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hmi-basen.dk [#2636](https://github.com/duckduckgo/autoconsent/pull/2636) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fora.se [#2635](https://github.com/duckduckgo/autoconsent/pull/2635) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gjerrigknark [#2634](https://github.com/duckduckgo/autoconsent/pull/2634) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jobbland [#2633](https://github.com/duckduckgo/autoconsent/pull/2633) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fusedeck, remove auto_CH_fhgr.ch_9nr [#2632](https://github.com/duckduckgo/autoconsent/pull/2632) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: morgenlevering.no [#2631](https://github.com/duckduckgo/autoconsent/pull/2631) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: doc24-ch [#2630](https://github.com/duckduckgo/autoconsent/pull/2630) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: matspar-se [#2629](https://github.com/duckduckgo/autoconsent/pull/2629) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wbd-consent-modal [#2628](https://github.com/duckduckgo/autoconsent/pull/2628) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kglakademi.dk [#2627](https://github.com/duckduckgo/autoconsent/pull/2627) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kadokawa-ascii [#2626](https://github.com/duckduckgo/autoconsent/pull/2626) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-button-basic [#2625](https://github.com/duckduckgo/autoconsent/pull/2625) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: squarespace-cookie-banner [#2624](https://github.com/duckduckgo/autoconsent/pull/2624) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bannercookie-dashboard [#2623](https://github.com/duckduckgo/autoconsent/pull/2623) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mitrejsevejr.dk [#2621](https://github.com/duckduckgo/autoconsent/pull/2621) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skisport [#2620](https://github.com/duckduckgo/autoconsent/pull/2620) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cloudcms-cookie-alert-notice, cloudcms-cookie-alert [#2617](https://github.com/duckduckgo/autoconsent/pull/2617) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wordpress-wordads [#2616](https://github.com/duckduckgo/autoconsent/pull/2616) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skogforsk [#2615](https://github.com/duckduckgo/autoconsent/pull/2615) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesck [#2614](https://github.com/duckduckgo/autoconsent/pull/2614) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: peppes.no [#2613](https://github.com/duckduckgo/autoconsent/pull/2613) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bn-org-pl [#2611](https://github.com/duckduckgo/autoconsent/pull/2611) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amasty-gdpr-sidebar [#2610](https://github.com/duckduckgo/autoconsent/pull/2610) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vardgivarguiden.se [#2609](https://github.com/duckduckgo/autoconsent/pull/2609) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ernesto [#2608](https://github.com/duckduckgo/autoconsent/pull/2608) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nutri.se [#2607](https://github.com/duckduckgo/autoconsent/pull/2607) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: multicalcolo [#2606](https://github.com/duckduckgo/autoconsent/pull/2606) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arena.pl [#2605](https://github.com/duckduckgo/autoconsent/pull/2605) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sportstiming [#2604](https://github.com/duckduckgo/autoconsent/pull/2604) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sian-it [#2603](https://github.com/duckduckgo/autoconsent/pull/2603) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: blastingnews [#2602](https://github.com/duckduckgo/autoconsent/pull/2602) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eu-cookie-compliance-legacy [#2601](https://github.com/duckduckgo/autoconsent/pull/2601) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: planteportalen.no [#2600](https://github.com/duckduckgo/autoconsent/pull/2600) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: onecall-no [#2599](https://github.com/duckduckgo/autoconsent/pull/2599) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Paywall - elconfidencial.com [#2597](https://github.com/duckduckgo/autoconsent/pull/2597) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: www.delta.com (EU sites) [#2595](https://github.com/duckduckgo/autoconsent/pull/2595) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: welcome-city-yokohama [#2576](https://github.com/duckduckgo/autoconsent/pull/2576) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Add npm release cooldown (.npmrc: min-release-age=7) [#2618](https://github.com/duckduckgo/autoconsent/pull/2618) ([@jeannamatthews](https://github.com/jeannamatthews))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Jeanna Matthews ([@jeannamatthews](https://github.com/jeannamatthews))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.3.0 (Wed Nov 11 2026)

#### Rules

- Replace French 'refuser/rejeter les cookies' heuristic detect pattern [#2596](https://github.com/duckduckgo/autoconsent/pull/2596) ([@muodov](https://github.com/muodov))
- Rule update: CPM crawl #4278: change.org [#2594](https://github.com/duckduckgo/autoconsent/pull/2594) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: intermedia-cms-fsi [#2592](https://github.com/duckduckgo/autoconsent/pull/2592) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopgold [#2591](https://github.com/duckduckgo/autoconsent/pull/2591) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bt-com-au [#2590](https://github.com/duckduckgo/autoconsent/pull/2590) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: saos-org-pl [#2589](https://github.com/duckduckgo/autoconsent/pull/2589) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: e-file [#2588](https://github.com/duckduckgo/autoconsent/pull/2588) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cstudios [#2587](https://github.com/duckduckgo/autoconsent/pull/2587) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amasty-gdpr-hyva [#2586](https://github.com/duckduckgo/autoconsent/pull/2586) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: biblia-online.pl [#2585](https://github.com/duckduckgo/autoconsent/pull/2585) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: icom-co-jp [#2584](https://github.com/duckduckgo/autoconsent/pull/2584) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: alertnotification-alert-bar [#2583](https://github.com/duckduckgo/autoconsent/pull/2583) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adeac-jp [#2582](https://github.com/duckduckgo/autoconsent/pull/2582) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesbanner-preference [#2581](https://github.com/duckduckgo/autoconsent/pull/2581) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: creditunionsa [#2580](https://github.com/duckduckgo/autoconsent/pull/2580) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: octoparse [#2579](https://github.com/duckduckgo/autoconsent/pull/2579) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mos-cudzoziemcy-gov-pl [#2578](https://github.com/duckduckgo/autoconsent/pull/2578) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: code3-cookies-consent [#2577](https://github.com/duckduckgo/autoconsent/pull/2577) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wuerth [#2575](https://github.com/duckduckgo/autoconsent/pull/2575) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: calclife.net [#2574](https://github.com/duckduckgo/autoconsent/pull/2574) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fellow.pl [#2573](https://github.com/duckduckgo/autoconsent/pull/2573) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesmodal-pl [#2572](https://github.com/duckduckgo/autoconsent/pull/2572) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ynjn [#2571](https://github.com/duckduckgo/autoconsent/pull/2571) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shueisha-hpplus [#2570](https://github.com/duckduckgo/autoconsent/pull/2570) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tullys-jp [#2569](https://github.com/duckduckgo/autoconsent/pull/2569) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-use-notice [#2568](https://github.com/duckduckgo/autoconsent/pull/2568) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dlibra [#2567](https://github.com/duckduckgo/autoconsent/pull/2567) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieinfo-zamknij [#2566](https://github.com/duckduckgo/autoconsent/pull/2566) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: casino-guru [#2565](https://github.com/duckduckgo/autoconsent/pull/2565) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: datezone [#2564](https://github.com/duckduckgo/autoconsent/pull/2564) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bitauto [#2563](https://github.com/duckduckgo/autoconsent/pull/2563) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: menti.com [#2562](https://github.com/duckduckgo/autoconsent/pull/2562) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lieder.net [#2561](https://github.com/duckduckgo/autoconsent/pull/2561) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dandomain [#2560](https://github.com/duckduckgo/autoconsent/pull/2560) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: agenziaentrate-geoportale [#2559](https://github.com/duckduckgo/autoconsent/pull/2559) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: worldbank [#2558](https://github.com/duckduckgo/autoconsent/pull/2558) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: betheme [#2557](https://github.com/duckduckgo/autoconsent/pull/2557) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adaptivemedia [#2556](https://github.com/duckduckgo/autoconsent/pull/2556) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dnb [#2555](https://github.com/duckduckgo/autoconsent/pull/2555) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fn-se [#2554](https://github.com/duckduckgo/autoconsent/pull/2554) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oresundstag [#2553](https://github.com/duckduckgo/autoconsent/pull/2553) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Complianz opt-out [#2552](https://github.com/duckduckgo/autoconsent/pull/2552) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: teeshoppen [#2551](https://github.com/duckduckgo/autoconsent/pull/2551) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #887: renaud-bray.com [#2549](https://github.com/duckduckgo/autoconsent/pull/2549) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: erli-pl [#2547](https://github.com/duckduckgo/autoconsent/pull/2547) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: synergy-net-au [#2546](https://github.com/duckduckgo/autoconsent/pull/2546) ([@daxtheduck](https://github.com/daxtheduck))

#### Bug Fixes

- Heuristics: drop bare accept-all / reject-all detect patterns [#2593](https://github.com/duckduckgo/autoconsent/pull/2593) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v18.2.0 (Tue Nov 10 2026)

#### Rules

- Rule update: CPM feedback: facebook.com [#2548](https://github.com/duckduckgo/autoconsent/pull/2548) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Heuristics: more detect wording in 10 languages, more button labels, investor-gate negative [#2490](https://github.com/duckduckgo/autoconsent/pull/2490) ([@muodov](https://github.com/muodov))
- Rule update: pfron-gov-pl [#2542](https://github.com/duckduckgo/autoconsent/pull/2542) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gdpsystem [#2541](https://github.com/duckduckgo/autoconsent/pull/2541) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bgk.pl [#2540](https://github.com/duckduckgo/autoconsent/pull/2540) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brandsforstudents.ch [#2539](https://github.com/duckduckgo/autoconsent/pull/2539) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: weblication [#2538](https://github.com/duckduckgo/autoconsent/pull/2538) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sda-it [#2537](https://github.com/duckduckgo/autoconsent/pull/2537) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-agree-banner [#2536](https://github.com/duckduckgo/autoconsent/pull/2536) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jquery-cookiepolicy [#2535](https://github.com/duckduckgo/autoconsent/pull/2535) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pl-bip-cookies [#2534](https://github.com/duckduckgo/autoconsent/pull/2534) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: okayama-kanko-jp [#2533](https://github.com/duckduckgo/autoconsent/pull/2533) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: seria-group [#2532](https://github.com/duckduckgo/autoconsent/pull/2532) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: san-tatsu.jp [#2531](https://github.com/duckduckgo/autoconsent/pull/2531) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieinfo [#2530](https://github.com/duckduckgo/autoconsent/pull/2530) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: no-transit-consent [#2529](https://github.com/duckduckgo/autoconsent/pull/2529) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: loescher [#2528](https://github.com/duckduckgo/autoconsent/pull/2528) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brainshare [#2527](https://github.com/duckduckgo/autoconsent/pull/2527) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imyfone [#2526](https://github.com/duckduckgo/autoconsent/pull/2526) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: surfshark [#2525](https://github.com/duckduckgo/autoconsent/pull/2525) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ometv.pl [#2524](https://github.com/duckduckgo/autoconsent/pull/2524) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nnk-theme-cookie-bar [#2523](https://github.com/duckduckgo/autoconsent/pull/2523) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: interface-medien-gebaeck [#2522](https://github.com/duckduckgo/autoconsent/pull/2522) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: blogger-cookie-notice [#2521](https://github.com/duckduckgo/autoconsent/pull/2521) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-box-notice [#2520](https://github.com/duckduckgo/autoconsent/pull/2520) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: x28-privacy-settings [#2519](https://github.com/duckduckgo/autoconsent/pull/2519) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ipkobiznes.pl [#2518](https://github.com/duckduckgo/autoconsent/pull/2518) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oko-press [#2517](https://github.com/duckduckgo/autoconsent/pull/2517) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: monex-co-jp [#2516](https://github.com/duckduckgo/autoconsent/pull/2516) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gdpr-jp-notice [#2515](https://github.com/duckduckgo/autoconsent/pull/2515) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: help-ch [#2514](https://github.com/duckduckgo/autoconsent/pull/2514) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: qudosbank-com-au [#2513](https://github.com/duckduckgo/autoconsent/pull/2513) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: c-cookie-message [#2512](https://github.com/duckduckgo/autoconsent/pull/2512) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: silver.nu [#2511](https://github.com/duckduckgo/autoconsent/pull/2511) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tuki-cookieterms [#2510](https://github.com/duckduckgo/autoconsent/pull/2510) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: b1ng-cc [#2509](https://github.com/duckduckgo/autoconsent/pull/2509) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stellantis-psa [#2508](https://github.com/duckduckgo/autoconsent/pull/2508) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: roblox-creator-hub [#2507](https://github.com/duckduckgo/autoconsent/pull/2507) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tcl.com [#2506](https://github.com/duckduckgo/autoconsent/pull/2506) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: acconsento [#2505](https://github.com/duckduckgo/autoconsent/pull/2505) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-and-content-security-policy [#2504](https://github.com/duckduckgo/autoconsent/pull/2504) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nperf [#2503](https://github.com/duckduckgo/autoconsent/pull/2503) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: prestashop-advanced-cookie-banner [#2502](https://github.com/duckduckgo/autoconsent/pull/2502) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shoper [#2501](https://github.com/duckduckgo/autoconsent/pull/2501) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: invision-guest-terms [#2500](https://github.com/duckduckgo/autoconsent/pull/2500) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rws-app [#2499](https://github.com/duckduckgo/autoconsent/pull/2499) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: soleil-sitevision-cookie-message [#2498](https://github.com/duckduckgo/autoconsent/pull/2498) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: askas [#2497](https://github.com/duckduckgo/autoconsent/pull/2497) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: atomstore [#2496](https://github.com/duckduckgo/autoconsent/pull/2496) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meowdb.com [#2495](https://github.com/duckduckgo/autoconsent/pull/2495) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dfactory-cookie-notice [#2494](https://github.com/duckduckgo/autoconsent/pull/2494) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: weblegal [#2493](https://github.com/duckduckgo/autoconsent/pull/2493) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #902: pagesjaunes.fr [#2489](https://github.com/duckduckgo/autoconsent/pull/2489) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #30: as.com (didomi|inert, 18 sites) [#2488](https://github.com/duckduckgo/autoconsent/pull/2488) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_ios (euw) CPM magic report: www.flightradar24.com [#2487](https://github.com/duckduckgo/autoconsent/pull/2487) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on aa.com (custom tealium) [#2486](https://github.com/duckduckgo/autoconsent/pull/2486) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v18.1.0 (Sat Nov 07 2026)

#### Rules

- Rule update: CPM crawl #830: reverb.com [#2483](https://github.com/duckduckgo/autoconsent/pull/2483) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1383: lenovo.com [#2480](https://github.com/duckduckgo/autoconsent/pull/2480) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #2621: zoho.com [#2479](https://github.com/duckduckgo/autoconsent/pull/2479) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #951: capcut.com [#2478](https://github.com/duckduckgo/autoconsent/pull/2478) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Popup on www2.hm.com [#2481](https://github.com/duckduckgo/autoconsent/pull/2481) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1806: meta.com [#2482](https://github.com/duckduckgo/autoconsent/pull/2482) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on tax.service.gov.uk [#2484](https://github.com/duckduckgo/autoconsent/pull/2484) ([@daxtheduck](https://github.com/daxtheduck))

#### CI / Release Automation

- Pin Node in ddg-release app jobs instead of node-version: current [#2485](https://github.com/duckduckgo/autoconsent/pull/2485) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v18.0.0 (Thu Nov 05 2026)

#### Rules

- Rule update: Check whether www.telekom.de still needs its autoconsent exception [#2476](https://github.com/duckduckgo/autoconsent/pull/2476) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #4508: europa.eu [#2477](https://github.com/duckduckgo/autoconsent/pull/2477) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: typo3-cookieconsent [#2469](https://github.com/duckduckgo/autoconsent/pull/2469) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: pakamera.pl [#2471](https://github.com/duckduckgo/autoconsent/pull/2471) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hurra-consent, remove auto_NL_bonprix.nl_ovi [#2459](https://github.com/duckduckgo/autoconsent/pull/2459) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: isidewith.com [#2474](https://github.com/duckduckgo/autoconsent/pull/2474) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: binogi [#2473](https://github.com/duckduckgo/autoconsent/pull/2473) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bokio [#2472](https://github.com/duckduckgo/autoconsent/pull/2472) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: purecookie-cosmetic [#2470](https://github.com/duckduckgo/autoconsent/pull/2470) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: calcolo.tools [#2468](https://github.com/duckduckgo/autoconsent/pull/2468) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: botble-cookie-consent [#2466](https://github.com/duckduckgo/autoconsent/pull/2466) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vinnies-org-au [#2465](https://github.com/duckduckgo/autoconsent/pull/2465) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hikvision.com [#2464](https://github.com/duckduckgo/autoconsent/pull/2464) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tallink [#2463](https://github.com/duckduckgo/autoconsent/pull/2463) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: random-org [#2462](https://github.com/duckduckgo/autoconsent/pull/2462) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dtu-findit [#2461](https://github.com/duckduckgo/autoconsent/pull/2461) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: landgate [#2460](https://github.com/duckduckgo/autoconsent/pull/2460) ([@daxtheduck](https://github.com/daxtheduck))

#### Enhancements

- Heuristic detection: fewer false positives, more languages, faster prefilter [#2103](https://github.com/duckduckgo/autoconsent/pull/2103) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v17.4.0 (Wed Nov 04 2026)

#### Rules

- Rule update: vrg-bottom-cookies [#2421](https://github.com/duckduckgo/autoconsent/pull/2421) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl #1300: wiki.gg [#2455](https://github.com/duckduckgo/autoconsent/pull/2455) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Ea.com Cookie pop up not managed. [#2458](https://github.com/duckduckgo/autoconsent/pull/2458) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #403: bing.com [#2457](https://github.com/duckduckgo/autoconsent/pull/2457) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kaggle [#2417](https://github.com/duckduckgo/autoconsent/pull/2417) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: supercontable [#2418](https://github.com/duckduckgo/autoconsent/pull/2418) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eduardolosilla.es [#2419](https://github.com/duckduckgo/autoconsent/pull/2419) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: autohero [#2420](https://github.com/duckduckgo/autoconsent/pull/2420) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tusclasesparticulares.com [#2422](https://github.com/duckduckgo/autoconsent/pull/2422) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uregina [#2423](https://github.com/duckduckgo/autoconsent/pull/2423) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mites.gob.es [#2424](https://github.com/duckduckgo/autoconsent/pull/2424) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: casasrurales [#2425](https://github.com/duckduckgo/autoconsent/pull/2425) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jobtoday [#2427](https://github.com/duckduckgo/autoconsent/pull/2427) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: altamar-cookieconsent [#2428](https://github.com/duckduckgo/autoconsent/pull/2428) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ihavecookies [#2429](https://github.com/duckduckgo/autoconsent/pull/2429) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: udg.edu [#2430](https://github.com/duckduckgo/autoconsent/pull/2430) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: alertamodal-cookies [#2431](https://github.com/duckduckgo/autoconsent/pull/2431) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: crtm [#2432](https://github.com/duckduckgo/autoconsent/pull/2432) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: react-cookie-consent-cosmetic [#2434](https://github.com/duckduckgo/autoconsent/pull/2434) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-accordion-settings [#2435](https://github.com/duckduckgo/autoconsent/pull/2435) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cnmc.gob.es [#2436](https://github.com/duckduckgo/autoconsent/pull/2436) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adblockplus [#2438](https://github.com/duckduckgo/autoconsent/pull/2438) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: generalitat-catalunya [#2440](https://github.com/duckduckgo/autoconsent/pull/2440) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: imarina [#2437](https://github.com/duckduckgo/autoconsent/pull/2437) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookies-tip-v1 [#2439](https://github.com/duckduckgo/autoconsent/pull/2439) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: educastur-alojaweb [#2441](https://github.com/duckduckgo/autoconsent/pull/2441) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gameforge [#2442](https://github.com/duckduckgo/autoconsent/pull/2442) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cdu-edu-au [#2446](https://github.com/duckduckgo/autoconsent/pull/2446) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-backdrop [#2443](https://github.com/duckduckgo/autoconsent/pull/2443) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uned-barbastro [#2444](https://github.com/duckduckgo/autoconsent/pull/2444) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gamefound-com [#2445](https://github.com/duckduckgo/autoconsent/pull/2445) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mblock [#2447](https://github.com/duckduckgo/autoconsent/pull/2447) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ccoo [#2448](https://github.com/duckduckgo/autoconsent/pull/2448) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: comparandonos [#2451](https://github.com/duckduckgo/autoconsent/pull/2451) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: edebe [#2449](https://github.com/duckduckgo/autoconsent/pull/2449) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesplus, remove auto_FR_ludum.fr_gl5 [#2450](https://github.com/duckduckgo/autoconsent/pull/2450) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mirasvit-gdpr, remove auto_CA_promessedefleurs.com_noy, remove auto_FR_meillandrichardier.com_c2f [#2452](https://github.com/duckduckgo/autoconsent/pull/2452) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bsgdprcookies [#2453](https://github.com/duckduckgo/autoconsent/pull/2453) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: flatsome-cookies [#2454](https://github.com/duckduckgo/autoconsent/pull/2454) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Bump the dev-dependencies group with 4 updates [#2416](https://github.com/duckduckgo/autoconsent/pull/2416) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v17.3.0 (Tue Nov 03 2026)

#### Rules

- Rule update: plex.tv [#2342](https://github.com/duckduckgo/autoconsent/pull/2342) ([@muodov](https://github.com/muodov))
- Rule update: cookie-consent-root [#2322](https://github.com/duckduckgo/autoconsent/pull/2322) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: restaurants.nl [#2317](https://github.com/duckduckgo/autoconsent/pull/2317) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bmedonline.es [#2413](https://github.com/duckduckgo/autoconsent/pull/2413) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-bar-eu [#2412](https://github.com/duckduckgo/autoconsent/pull/2412) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hallmark [#2411](https://github.com/duckduckgo/autoconsent/pull/2411) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aliasdmc [#2410](https://github.com/duckduckgo/autoconsent/pull/2410) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: doc-du-juriste [#2409](https://github.com/duckduckgo/autoconsent/pull/2409) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orejime [#2408](https://github.com/duckduckgo/autoconsent/pull/2408) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: enzuzo [#2407](https://github.com/duckduckgo/autoconsent/pull/2407) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zorgenzekerheid.nl [#2406](https://github.com/duckduckgo/autoconsent/pull/2406) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: leetchi [#2405](https://github.com/duckduckgo/autoconsent/pull/2405) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: swis-avg [#2403](https://github.com/duckduckgo/autoconsent/pull/2403) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eplaque [#2402](https://github.com/duckduckgo/autoconsent/pull/2402) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: reviq [#2401](https://github.com/duckduckgo/autoconsent/pull/2401) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: reuma.nl [#2400](https://github.com/duckduckgo/autoconsent/pull/2400) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gleeden [#2399](https://github.com/duckduckgo/autoconsent/pull/2399) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: le-livre.fr [#2398](https://github.com/duckduckgo/autoconsent/pull/2398) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bahn-de [#2397](https://github.com/duckduckgo/autoconsent/pull/2397) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: axeptio-tcf [#2396](https://github.com/duckduckgo/autoconsent/pull/2396) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: maree-info [#2395](https://github.com/duckduckgo/autoconsent/pull/2395) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sandstudio-cookie-tip [#2393](https://github.com/duckduckgo/autoconsent/pull/2393) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: showroomprive [#2392](https://github.com/duckduckgo/autoconsent/pull/2392) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed3 [#2391](https://github.com/duckduckgo/autoconsent/pull/2391) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: holidu [#2390](https://github.com/duckduckgo/autoconsent/pull/2390) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: tutosurexcel [#2389](https://github.com/duckduckgo/autoconsent/pull/2389) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bo3.gg [#2388](https://github.com/duckduckgo/autoconsent/pull/2388) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: WPConsent [#2387](https://github.com/duckduckgo/autoconsent/pull/2387) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zoomalia [#2386](https://github.com/duckduckgo/autoconsent/pull/2386) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Complianz notice [#2385](https://github.com/duckduckgo/autoconsent/pull/2385) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meduza [#2384](https://github.com/duckduckgo/autoconsent/pull/2384) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wbd-legal-terms [#2383](https://github.com/duckduckgo/autoconsent/pull/2383) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eagerly-tools-cookie [#2381](https://github.com/duckduckgo/autoconsent/pull/2381) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vszutphen.nl [#2380](https://github.com/duckduckgo/autoconsent/pull/2380) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lezenvoordelijst.nl [#2379](https://github.com/duckduckgo/autoconsent/pull/2379) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: npo-ccm [#2378](https://github.com/duckduckgo/autoconsent/pull/2378) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: moneybird [#2375](https://github.com/duckduckgo/autoconsent/pull/2375) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mrchadd [#2374](https://github.com/duckduckgo/autoconsent/pull/2374) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiecode [#2373](https://github.com/duckduckgo/autoconsent/pull/2373) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ggzstandaarden.nl [#2371](https://github.com/duckduckgo/autoconsent/pull/2371) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: noord-holland.nl [#2370](https://github.com/duckduckgo/autoconsent/pull/2370) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: diffuse-cookie-notice [#2369](https://github.com/duckduckgo/autoconsent/pull/2369) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: florisvanbommel [#2367](https://github.com/duckduckgo/autoconsent/pull/2367) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: c15t [#2366](https://github.com/duckduckgo/autoconsent/pull/2366) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: dijklander [#2365](https://github.com/duckduckgo/autoconsent/pull/2365) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: heerlijkehuisjes [#2364](https://github.com/duckduckgo/autoconsent/pull/2364) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lastdodo [#2363](https://github.com/duckduckgo/autoconsent/pull/2363) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gsmpunt.nl [#2362](https://github.com/duckduckgo/autoconsent/pull/2362) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: omroepflevoland [#2361](https://github.com/duckduckgo/autoconsent/pull/2361) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: codalt-cookie-consent [#2360](https://github.com/duckduckgo/autoconsent/pull/2360) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 2gis [#2359](https://github.com/duckduckgo/autoconsent/pull/2359) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sg-cookies [#2358](https://github.com/duckduckgo/autoconsent/pull/2358) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: stuvia [#2356](https://github.com/duckduckgo/autoconsent/pull/2356) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: laravel-eu-cookie-consent [#2355](https://github.com/duckduckgo/autoconsent/pull/2355) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vogue.nl [#2354](https://github.com/duckduckgo/autoconsent/pull/2354) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kunstmaan-cookie-bar [#2353](https://github.com/duckduckgo/autoconsent/pull/2353) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: grrr-cookie-consent [#2352](https://github.com/duckduckgo/autoconsent/pull/2352) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avg-cookiebanner [#2351](https://github.com/duckduckgo/autoconsent/pull/2351) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: vendic-cookiebar [#2350](https://github.com/duckduckgo/autoconsent/pull/2350) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vantilburgonline [#2349](https://github.com/duckduckgo/autoconsent/pull/2349) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: astro-cookie-notice-fzbxxtek [#2348](https://github.com/duckduckgo/autoconsent/pull/2348) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: albelli-photobox [#2347](https://github.com/duckduckgo/autoconsent/pull/2347) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: studioibizz-cookieconsent [#2346](https://github.com/duckduckgo/autoconsent/pull/2346) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: laravel-cc-banner [#2345](https://github.com/duckduckgo/autoconsent/pull/2345) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: schuurman-schoenen [#2343](https://github.com/duckduckgo/autoconsent/pull/2343) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: properstar [#2341](https://github.com/duckduckgo/autoconsent/pull/2341) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: avacy [#2340](https://github.com/duckduckgo/autoconsent/pull/2340) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fabrique-cookie-message [#2339](https://github.com/duckduckgo/autoconsent/pull/2339) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vue-cookie-law [#2338](https://github.com/duckduckgo/autoconsent/pull/2338) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: autoscout24 [#2337](https://github.com/duckduckgo/autoconsent/pull/2337) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: localbiz-cookie-notice [#2336](https://github.com/duckduckgo/autoconsent/pull/2336) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: easy-cookie-info [#2335](https://github.com/duckduckgo/autoconsent/pull/2335) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopify-dux, remove auto_GB_shopify.com_0 [#2334](https://github.com/duckduckgo/autoconsent/pull/2334) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mediawiki-cookieconsent [#2333](https://github.com/duckduckgo/autoconsent/pull/2333) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sachsen-cookiebar [#2332](https://github.com/duckduckgo/autoconsent/pull/2332) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ub-hu-berlin [#2331](https://github.com/duckduckgo/autoconsent/pull/2331) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: newyorker-de [#2330](https://github.com/duckduckgo/autoconsent/pull/2330) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: websale [#2329](https://github.com/duckduckgo/autoconsent/pull/2329) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed [#2328](https://github.com/duckduckgo/autoconsent/pull/2328) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rwth-moodle [#2327](https://github.com/duckduckgo/autoconsent/pull/2327) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bayern-stmas [#2326](https://github.com/duckduckgo/autoconsent/pull/2326) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: professoren-tum-de [#2325](https://github.com/duckduckgo/autoconsent/pull/2325) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cwarn [#2324](https://github.com/duckduckgo/autoconsent/pull/2324) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: autokostencheck.de [#2323](https://github.com/duckduckgo/autoconsent/pull/2323) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: unitedconsumers.com [#2321](https://github.com/duckduckgo/autoconsent/pull/2321) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: comundus-cookie-banner [#2320](https://github.com/duckduckgo/autoconsent/pull/2320) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nocturnhq [#2319](https://github.com/duckduckgo/autoconsent/pull/2319) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: travix, remove auto_NL_cheaptickets.nl_cwt [#2318](https://github.com/duckduckgo/autoconsent/pull/2318) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tu-darmstadt [#2316](https://github.com/duckduckgo/autoconsent/pull/2316) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: r42-st-popup [#2315](https://github.com/duckduckgo/autoconsent/pull/2315) ([@daxtheduck](https://github.com/daxtheduck))

#### CI / Release Automation

- Record each task's release task when the release completes it [#1844](https://github.com/duckduckgo/autoconsent/pull/1844) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v17.2.0 (Sat Oct 31 2026)

#### Rules

- Rule update: unicity [#2314](https://github.com/duckduckgo/autoconsent/pull/2314) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pcspecialist [#2313](https://github.com/duckduckgo/autoconsent/pull/2313) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scotland-police-uk [#2312](https://github.com/duckduckgo/autoconsent/pull/2312) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: plumrocket-cookie-consent, remove auto_GB_partscentre.co.uk_s70 [#2311](https://github.com/duckduckgo/autoconsent/pull/2311) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yourspares [#2310](https://github.com/duckduckgo/autoconsent/pull/2310) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: react-cookie-consent, remove auto_NO_pcsx2.net_grl [#2309](https://github.com/duckduckgo/autoconsent/pull/2309) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: justwatch.com [#2308](https://github.com/duckduckgo/autoconsent/pull/2308) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: westminster.ac.uk [#2307](https://github.com/duckduckgo/autoconsent/pull/2307) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pandectes [#2306](https://github.com/duckduckgo/autoconsent/pull/2306) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dola [#2305](https://github.com/duckduckgo/autoconsent/pull/2305) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: futoncompany [#2304](https://github.com/duckduckgo/autoconsent/pull/2304) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nuxt-cookie-manager [#2302](https://github.com/duckduckgo/autoconsent/pull/2302) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dolphinfitness [#2301](https://github.com/duckduckgo/autoconsent/pull/2301) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rittal [#2300](https://github.com/duckduckgo/autoconsent/pull/2300) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: islington-council [#2299](https://github.com/duckduckgo/autoconsent/pull/2299) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shoezone [#2298](https://github.com/duckduckgo/autoconsent/pull/2298) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tradecalculator.co.uk [#2297](https://github.com/duckduckgo/autoconsent/pull/2297) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: in2cookiemodal [#2296](https://github.com/duckduckgo/autoconsent/pull/2296) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: doktorabc [#2295](https://github.com/duckduckgo/autoconsent/pull/2295) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sitepark-sitekit [#2294](https://github.com/duckduckgo/autoconsent/pull/2294) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ncsoft-cookie-toast [#2293](https://github.com/duckduckgo/autoconsent/pull/2293) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: foto-erhardt [#2292](https://github.com/duckduckgo/autoconsent/pull/2292) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: econda-pp2 [#2291](https://github.com/duckduckgo/autoconsent/pull/2291) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: autoscout24 [#2290](https://github.com/duckduckgo/autoconsent/pull/2290) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: om [#2289](https://github.com/duckduckgo/autoconsent/pull/2289) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tplink [#2288](https://github.com/duckduckgo/autoconsent/pull/2288) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pcloud [#2286](https://github.com/duckduckgo/autoconsent/pull/2286) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jurahilfe-de [#2285](https://github.com/duckduckgo/autoconsent/pull/2285) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kuendigung.org [#2284](https://github.com/duckduckgo/autoconsent/pull/2284) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shimano-bike [#2283](https://github.com/duckduckgo/autoconsent/pull/2283) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: moebel-de-group, remove auto_CH_moebel24.ch_fck, remove auto_DE_moebel.de_yf1 [#2282](https://github.com/duckduckgo/autoconsent/pull/2282) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-info-banner [#2281](https://github.com/duckduckgo/autoconsent/pull/2281) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bigcommerce-consent-manager [#2280](https://github.com/duckduckgo/autoconsent/pull/2280) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vgn.de [#2279](https://github.com/duckduckgo/autoconsent/pull/2279) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ekd.de [#2278](https://github.com/duckduckgo/autoconsent/pull/2278) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: etracker, remove auto_DE_nanu-nana.de_7my [#2277](https://github.com/duckduckgo/autoconsent/pull/2277) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: klimatabelle.com [#2287](https://github.com/duckduckgo/autoconsent/pull/2287) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v17.1.0 (Fri Oct 30 2026)

#### Rules

- Rule update: Complianz optin [#2276](https://github.com/duckduckgo/autoconsent/pull/2276) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #2198: pornhub.org [#2258](https://github.com/duckduckgo/autoconsent/pull/2258) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: endeavorhealth [#2275](https://github.com/duckduckgo/autoconsent/pull/2275) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: greatschools [#2274](https://github.com/duckduckgo/autoconsent/pull/2274) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ibkr, remove auto_US_interactivebrokers.com_0 [#2273](https://github.com/duckduckgo/autoconsent/pull/2273) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hubspot [#2272](https://github.com/duckduckgo/autoconsent/pull/2272) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hamradio.com [#2271](https://github.com/duckduckgo/autoconsent/pull/2271) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chairish [#2270](https://github.com/duckduckgo/autoconsent/pull/2270) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amasty-gdpr-hyva [#2269](https://github.com/duckduckgo/autoconsent/pull/2269) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uhcprovider [#2268](https://github.com/duckduckgo/autoconsent/pull/2268) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: texas.gov [#2267](https://github.com/duckduckgo/autoconsent/pull/2267) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mainlinemenswear [#2266](https://github.com/duckduckgo/autoconsent/pull/2266) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: optum-legal-banner [#2265](https://github.com/duckduckgo/autoconsent/pull/2265) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: money.co.uk [#2264](https://github.com/duckduckgo/autoconsent/pull/2264) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Ensighten [#2263](https://github.com/duckduckgo/autoconsent/pull/2263) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bathnes-cookie-banner [#2262](https://github.com/duckduckgo/autoconsent/pull/2262) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 1pmobile.com [#2261](https://github.com/duckduckgo/autoconsent/pull/2261) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: myjobquote [#2260](https://github.com/duckduckgo/autoconsent/pull/2260) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: trillian [#2259](https://github.com/duckduckgo/autoconsent/pull/2259) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #51: skatteetaten.no [#2257](https://github.com/duckduckgo/autoconsent/pull/2257) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: northwell.edu [#2256](https://github.com/duckduckgo/autoconsent/pull/2256) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nyu-langone [#2255](https://github.com/duckduckgo/autoconsent/pull/2255) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: babylist [#2254](https://github.com/duckduckgo/autoconsent/pull/2254) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-pref-form [#2253](https://github.com/duckduckgo/autoconsent/pull/2253) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amazonforum [#2252](https://github.com/duckduckgo/autoconsent/pull/2252) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: planned-parenthood [#2251](https://github.com/duckduckgo/autoconsent/pull/2251) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ofsted-reports-cosmetic [#2250](https://github.com/duckduckgo/autoconsent/pull/2250) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kanopy [#2249](https://github.com/duckduckgo/autoconsent/pull/2249) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uttings.co.uk [#2248](https://github.com/duckduckgo/autoconsent/pull/2248) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: united-online [#2247](https://github.com/duckduckgo/autoconsent/pull/2247) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: babylonbee, ring [#2246](https://github.com/duckduckgo/autoconsent/pull/2246) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: watchfinder [#2245](https://github.com/duckduckgo/autoconsent/pull/2245) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: unitedutilities [#2244](https://github.com/duckduckgo/autoconsent/pull/2244) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (eun) CPM magic report: benchlm.ai [#2243](https://github.com/duckduckgo/autoconsent/pull/2243) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tyreseeker [#2242](https://github.com/duckduckgo/autoconsent/pull/2242) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jetpens [#2241](https://github.com/duckduckgo/autoconsent/pull/2241) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nts-org-uk [#2240](https://github.com/duckduckgo/autoconsent/pull/2240) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chimnie-co-uk [#2239](https://github.com/duckduckgo/autoconsent/pull/2239) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chemicalbook [#2238](https://github.com/duckduckgo/autoconsent/pull/2238) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: reviewsolicitors.co.uk [#2237](https://github.com/duckduckgo/autoconsent/pull/2237) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: optum [#2236](https://github.com/duckduckgo/autoconsent/pull/2236) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tiresize.com [#2235](https://github.com/duckduckgo/autoconsent/pull/2235) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fpl-com [#2234](https://github.com/duckduckgo/autoconsent/pull/2234) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fepblue.org [#2233](https://github.com/duckduckgo/autoconsent/pull/2233) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fuqer [#2232](https://github.com/duckduckgo/autoconsent/pull/2232) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sankei-digital [#2231](https://github.com/duckduckgo/autoconsent/pull/2231) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v17.0.0 (Thu Oct 29 2026)

#### Rules

- Rule update: radio-canada [#2205](https://github.com/duckduckgo/autoconsent/pull/2205) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: regjeringen.no [#2206](https://github.com/duckduckgo/autoconsent/pull/2206) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vortex-consent [#2207](https://github.com/duckduckgo/autoconsent/pull/2207) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: onecom-cookie-banner [#2209](https://github.com/duckduckgo/autoconsent/pull/2209) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: oslosportslager.no [#2211](https://github.com/duckduckgo/autoconsent/pull/2211) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fnsp-cookieconsent [#2212](https://github.com/duckduckgo/autoconsent/pull/2212) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: sparebank1-optin [#2213](https://github.com/duckduckgo/autoconsent/pull/2213) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mars-cookies-prompt [#2214](https://github.com/duckduckgo/autoconsent/pull/2214) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jokul-cookie-consent [#2215](https://github.com/duckduckgo/autoconsent/pull/2215) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lego [#2216](https://github.com/duckduckgo/autoconsent/pull/2216) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: roll20 [#2217](https://github.com/duckduckgo/autoconsent/pull/2217) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fod-fujitv [#2218](https://github.com/duckduckgo/autoconsent/pull/2218) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vinnova-se [#2219](https://github.com/duckduckgo/autoconsent/pull/2219) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: epaas [#2220](https://github.com/duckduckgo/autoconsent/pull/2220) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Sirdata [#2221](https://github.com/duckduckgo/autoconsent/pull/2221) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nikkeibp [#2222](https://github.com/duckduckgo/autoconsent/pull/2222) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tri-table [#2223](https://github.com/duckduckgo/autoconsent/pull/2223) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: asrock [#2224](https://github.com/duckduckgo/autoconsent/pull/2224) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: niedziela-pl [#2225](https://github.com/duckduckgo/autoconsent/pull/2225) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-script [#2226](https://github.com/duckduckgo/autoconsent/pull/2226) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: site-notifications-cookie-usage [#2227](https://github.com/duckduckgo/autoconsent/pull/2227) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hkdir [#2228](https://github.com/duckduckgo/autoconsent/pull/2228) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consentmo [#2229](https://github.com/duckduckgo/autoconsent/pull/2229) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: plex.tv, remove auto_CA_plex.tv_ee4, remove auto_CA_support.plex.tv_gn3 [#2230](https://github.com/duckduckgo/autoconsent/pull/2230) ([@daxtheduck](https://github.com/daxtheduck))

#### Enhancements

- elementAtPoint popup detection [#2008](https://github.com/duckduckgo/autoconsent/pull/2008) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.63.0 (Wed Oct 28 2026)

#### Rules

- Rule update: CPM crawl #3: gva.es [#2203](https://github.com/duckduckgo/autoconsent/pull/2203) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: volvocars-com [#2195](https://github.com/duckduckgo/autoconsent/pull/2195) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: AppConsent legacy [#2194](https://github.com/duckduckgo/autoconsent/pull/2194) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: romeo [#2196](https://github.com/duckduckgo/autoconsent/pull/2196) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ckies, funding-choices [#2197](https://github.com/duckduckgo/autoconsent/pull/2197) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: casier-judiciaire-justice-gouv-fr [#2198](https://github.com/duckduckgo/autoconsent/pull/2198) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eu-cookie-law-popup [#2199](https://github.com/duckduckgo/autoconsent/pull/2199) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stockholm-stad [#2200](https://github.com/duckduckgo/autoconsent/pull/2200) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesinfo-closecookies [#2201](https://github.com/duckduckgo/autoconsent/pull/2201) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vue-cookie-accept-decline [#2202](https://github.com/duckduckgo/autoconsent/pull/2202) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: urvaerket [#2193](https://github.com/duckduckgo/autoconsent/pull/2193) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: polisen-se [#2180](https://github.com/duckduckgo/autoconsent/pull/2180) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meta-cookie-dialog [#2182](https://github.com/duckduckgo/autoconsent/pull/2182) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stright [#2185](https://github.com/duckduckgo/autoconsent/pull/2185) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: poki [#2177](https://github.com/duckduckgo/autoconsent/pull/2177) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stripchat.com [#2178](https://github.com/duckduckgo/autoconsent/pull/2178) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fascicolosanitario-lombardia [#2179](https://github.com/duckduckgo/autoconsent/pull/2179) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tvp [#2181](https://github.com/duckduckgo/autoconsent/pull/2181) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: luxmed [#2183](https://github.com/duckduckgo/autoconsent/pull/2183) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kartverket [#2184](https://github.com/duckduckgo/autoconsent/pull/2184) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: civilservicejobs-service-gov-uk [#2186](https://github.com/duckduckgo/autoconsent/pull/2186) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: insided [#2187](https://github.com/duckduckgo/autoconsent/pull/2187) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hyrabostad.se [#2188](https://github.com/duckduckgo/autoconsent/pull/2188) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mittanbud [#2189](https://github.com/duckduckgo/autoconsent/pull/2189) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dack365 [#2190](https://github.com/duckduckgo/autoconsent/pull/2190) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: beetle-tracking [#2192](https://github.com/duckduckgo/autoconsent/pull/2192) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Bump the dev-dependencies group across 1 directory with 6 updates [#2176](https://github.com/duckduckgo/autoconsent/pull/2176) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.62.0 (Tue Oct 27 2026)

#### Rules

- Rule update: smartweb [#2174](https://github.com/duckduckgo/autoconsent/pull/2174) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: mercedes-benz-cmm [#2159](https://github.com/duckduckgo/autoconsent/pull/2159) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: batteriexperten.com [#2152](https://github.com/duckduckgo/autoconsent/pull/2152) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: refurbed [#2139](https://github.com/duckduckgo/autoconsent/pull/2139) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: opencmp [#2116](https://github.com/duckduckgo/autoconsent/pull/2116) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: coki61 [#2172](https://github.com/duckduckgo/autoconsent/pull/2172) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consentmagic [#2171](https://github.com/duckduckgo/autoconsent/pull/2171) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vergelijkgroep [#2170](https://github.com/duckduckgo/autoconsent/pull/2170) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bullionbypost [#2169](https://github.com/duckduckgo/autoconsent/pull/2169) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pharmasave [#2168](https://github.com/duckduckgo/autoconsent/pull/2168) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: giustizia-it [#2167](https://github.com/duckduckgo/autoconsent/pull/2167) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aslroma1-it [#2166](https://github.com/duckduckgo/autoconsent/pull/2166) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: idoctors.it [#2165](https://github.com/duckduckgo/autoconsent/pull/2165) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lexbase.se [#2164](https://github.com/duckduckgo/autoconsent/pull/2164) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: finsweet [#2163](https://github.com/duckduckgo/autoconsent/pull/2163) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jollyroom [#2162](https://github.com/duckduckgo/autoconsent/pull/2162) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adnuntius [#2161](https://github.com/duckduckgo/autoconsent/pull/2161) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: qtip-jgrowl-cookies [#2160](https://github.com/duckduckgo/autoconsent/pull/2160) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ecoprivacy [#2158](https://github.com/duckduckgo/autoconsent/pull/2158) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bold-cookie-consent [#2157](https://github.com/duckduckgo/autoconsent/pull/2157) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: widiba [#2156](https://github.com/duckduckgo/autoconsent/pull/2156) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: TrustArc-newcm [#2155](https://github.com/duckduckgo/autoconsent/pull/2155) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: umcg [#2154](https://github.com/duckduckgo/autoconsent/pull/2154) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ing-de [#2153](https://github.com/duckduckgo/autoconsent/pull/2153) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: compricer [#2151](https://github.com/duckduckgo/autoconsent/pull/2151) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: incomit [#2150](https://github.com/duckduckgo/autoconsent/pull/2150) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: buonmedico [#2149](https://github.com/duckduckgo/autoconsent/pull/2149) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nojazz [#2148](https://github.com/duckduckgo/autoconsent/pull/2148) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rinkabyror-se [#2147](https://github.com/duckduckgo/autoconsent/pull/2147) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-script [#2146](https://github.com/duckduckgo/autoconsent/pull/2146) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: praktikertjanst [#2145](https://github.com/duckduckgo/autoconsent/pull/2145) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-notice-checkboxes [#2144](https://github.com/duckduckgo/autoconsent/pull/2144) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: massaggiamilano [#2143](https://github.com/duckduckgo/autoconsent/pull/2143) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ihavecookies [#2142](https://github.com/duckduckgo/autoconsent/pull/2142) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: banknorwegian [#2141](https://github.com/duckduckgo/autoconsent/pull/2141) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: octopusenergy-it [#2137](https://github.com/duckduckgo/autoconsent/pull/2137) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iisvaldagno [#2136](https://github.com/duckduckgo/autoconsent/pull/2136) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fondoest.it [#2135](https://github.com/duckduckgo/autoconsent/pull/2135) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consentaur [#2134](https://github.com/duckduckgo/autoconsent/pull/2134) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wimc-gtm-consent [#2133](https://github.com/duckduckgo/autoconsent/pull/2133) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bosch-dock-privacy-settings [#2131](https://github.com/duckduckgo/autoconsent/pull/2131) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: emr-ch [#2129](https://github.com/duckduckgo/autoconsent/pull/2129) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bancaditalia [#2128](https://github.com/duckduckgo/autoconsent/pull/2128) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: io.no [#2127](https://github.com/duckduckgo/autoconsent/pull/2127) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: evozen.fr [#2126](https://github.com/duckduckgo/autoconsent/pull/2126) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: unive.it [#2124](https://github.com/duckduckgo/autoconsent/pull/2124) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kulturit-ccm [#2122](https://github.com/duckduckgo/autoconsent/pull/2122) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fideuram [#2121](https://github.com/duckduckgo/autoconsent/pull/2121) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: krieger-consent-form [#2119](https://github.com/duckduckgo/autoconsent/pull/2119) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: klp-cookie-banner [#2118](https://github.com/duckduckgo/autoconsent/pull/2118) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sfanytime [#2117](https://github.com/duckduckgo/autoconsent/pull/2117) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gnoccaforum [#2115](https://github.com/duckduckgo/autoconsent/pull/2115) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xlbygg.se [#2114](https://github.com/duckduckgo/autoconsent/pull/2114) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fonts.google.com [#2113](https://github.com/duckduckgo/autoconsent/pull/2113) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: concordia-ch [#2112](https://github.com/duckduckgo/autoconsent/pull/2112) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: acos-cms [#2111](https://github.com/duckduckgo/autoconsent/pull/2111) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: adstate [#2110](https://github.com/duckduckgo/autoconsent/pull/2110) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Site Breakage: golem.de (2026-10-14) [#2109](https://github.com/duckduckgo/autoconsent/pull/2109) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Bump Node to 24.22.1 (latest LTS) [#2175](https://github.com/duckduckgo/autoconsent/pull/2175) ([@jonathanKingston](https://github.com/jonathanKingston))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Jonathan Kingston ([@jonathanKingston](https://github.com/jonathanKingston))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.61.0 (Sat Oct 24 2026)

#### Rules

- Rule update: studentapan [#2107](https://github.com/duckduckgo/autoconsent/pull/2107) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: AppConsent [#2108](https://github.com/duckduckgo/autoconsent/pull/2108) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scb.se [#2095](https://github.com/duckduckgo/autoconsent/pull/2095) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: newsbreak, remove auto_US_newsbreak.com_0 [#2096](https://github.com/duckduckgo/autoconsent/pull/2096) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fastweb-cookie-center [#2097](https://github.com/duckduckgo/autoconsent/pull/2097) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gobasic [#2098](https://github.com/duckduckgo/autoconsent/pull/2098) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: com-consent-layer [#2099](https://github.com/duckduckgo/autoconsent/pull/2099) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: airbnb, remove auto_CH_airbnb.de_83z [#2100](https://github.com/duckduckgo/autoconsent/pull/2100) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: futurabolzano.it [#2101](https://github.com/duckduckgo/autoconsent/pull/2101) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: livsmedelsverket [#2102](https://github.com/duckduckgo/autoconsent/pull/2102) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tv2reg-cookie-notice [#2104](https://github.com/duckduckgo/autoconsent/pull/2104) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nhsapp [#2105](https://github.com/duckduckgo/autoconsent/pull/2105) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sas, remove auto_AU_flysas.com_r1s [#2106](https://github.com/duckduckgo/autoconsent/pull/2106) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.60.0 (Fri Oct 23 2026)

#### Rules

- Rule update: CPM crawl #529: autodoc.co.uk [#1534](https://github.com/duckduckgo/autoconsent/pull/1534) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on www.lovethesales.com [#2089](https://github.com/duckduckgo/autoconsent/pull/2089) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie notice on schumacher.com [#2088](https://github.com/duckduckgo/autoconsent/pull/2088) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on www.elibrary.imf.org [#2091](https://github.com/duckduckgo/autoconsent/pull/2091) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie pop up shop.mango.com [#2092](https://github.com/duckduckgo/autoconsent/pull/2092) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1276: parliament.uk [#2093](https://github.com/duckduckgo/autoconsent/pull/2093) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #252: malmo.se [#2086](https://github.com/duckduckgo/autoconsent/pull/2086) ([@muodov](https://github.com/muodov) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #29: svtplay.se [#2075](https://github.com/duckduckgo/autoconsent/pull/2075) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #96: obsbygg.no [#2077](https://github.com/duckduckgo/autoconsent/pull/2077) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #173: nordnet.dk [#2081](https://github.com/duckduckgo/autoconsent/pull/2081) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #29: sundhed.dk [#2074](https://github.com/duckduckgo/autoconsent/pull/2074) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #225: asnbank.nl (sel:cookie+cookieconsent|none, 3 sites) [#2079](https://github.com/duckduckgo/autoconsent/pull/2079) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #188: nederlandseloterij.nl [#2080](https://github.com/duckduckgo/autoconsent/pull/2080) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_mac_desktop (eun) CPM magic report: www.kaspersky.com [#2082](https://github.com/duckduckgo/autoconsent/pull/2082) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #137: rejestr.io [#2083](https://github.com/duckduckgo/autoconsent/pull/2083) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #261: bryk.pl [#2085](https://github.com/duckduckgo/autoconsent/pull/2085) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #246: temu.com [#2087](https://github.com/duckduckgo/autoconsent/pull/2087) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Onetrust [#2078](https://github.com/duckduckgo/autoconsent/pull/2078) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: CPM crawl cluster #22: svt.se (sel:cookieconsent|none, 10 sites) [#2073](https://github.com/duckduckgo/autoconsent/pull/2073) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dpgmedia-nl [#2042](https://github.com/duckduckgo/autoconsent/pull/2042) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: gravito [#2046](https://github.com/duckduckgo/autoconsent/pull/2046) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Add Italian heuristic detect patterns (x.com IT banner), remove stale twitter rule [#2072](https://github.com/duckduckgo/autoconsent/pull/2072) ([@muodov](https://github.com/muodov))
- Rule update: bbc.com-orb-cosmetic, bbc.com [#2040](https://github.com/duckduckgo/autoconsent/pull/2040) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieprompter [#2071](https://github.com/duckduckgo/autoconsent/pull/2071) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ok [#2070](https://github.com/duckduckgo/autoconsent/pull/2070) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amazon-music [#2069](https://github.com/duckduckgo/autoconsent/pull/2069) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arbeidsplassen-nav-no [#2068](https://github.com/duckduckgo/autoconsent/pull/2068) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bokadirekt.se [#2066](https://github.com/duckduckgo/autoconsent/pull/2066) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pe-cookies [#2065](https://github.com/duckduckgo/autoconsent/pull/2065) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: att [#2064](https://github.com/duckduckgo/autoconsent/pull/2064) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mainichi [#2063](https://github.com/duckduckgo/autoconsent/pull/2063) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pensionsmyndigheten [#2062](https://github.com/duckduckgo/autoconsent/pull/2062) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ing-de [#2061](https://github.com/duckduckgo/autoconsent/pull/2061) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: auctionet [#2059](https://github.com/duckduckgo/autoconsent/pull/2059) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eroticiracconti-it [#2058](https://github.com/duckduckgo/autoconsent/pull/2058) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sitevision [#2057](https://github.com/duckduckgo/autoconsent/pull/2057) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zorginstituut-cookiewarning [#2056](https://github.com/duckduckgo/autoconsent/pull/2056) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nordea [#2055](https://github.com/duckduckgo/autoconsent/pull/2055) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bouvet-cookiepanel [#2054](https://github.com/duckduckgo/autoconsent/pull/2054) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pro-euclp-cookies-box [#2053](https://github.com/duckduckgo/autoconsent/pull/2053) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lantmateriet [#2051](https://github.com/duckduckgo/autoconsent/pull/2051) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: annunci69.it [#2050](https://github.com/duckduckgo/autoconsent/pull/2050) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jobindex [#2048](https://github.com/duckduckgo/autoconsent/pull/2048) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: intesasanpaolo [#2044](https://github.com/duckduckgo/autoconsent/pull/2044) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: skatteverket-se [#2043](https://github.com/duckduckgo/autoconsent/pull/2043) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wirtualna-polska [#2039](https://github.com/duckduckgo/autoconsent/pull/2039) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: onlineradiobox [#2038](https://github.com/duckduckgo/autoconsent/pull/2038) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: smile-insurances [#2037](https://github.com/duckduckgo/autoconsent/pull/2037) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rambler [#2036](https://github.com/duckduckgo/autoconsent/pull/2036) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookielegit [#2035](https://github.com/duckduckgo/autoconsent/pull/2035) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ersatzteile-24 [#2034](https://github.com/duckduckgo/autoconsent/pull/2034) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aeolservice [#2033](https://github.com/duckduckgo/autoconsent/pull/2033) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xenforo-cookie-consent [#2032](https://github.com/duckduckgo/autoconsent/pull/2032) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hacon-next-gen [#2041](https://github.com/duckduckgo/autoconsent/pull/2041) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-studio [#1999](https://github.com/duckduckgo/autoconsent/pull/1999) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: puesc-gov-pl [#2031](https://github.com/duckduckgo/autoconsent/pull/2031) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eon.pl [#1991](https://github.com/duckduckgo/autoconsent/pull/1991) ([@daxtheduck](https://github.com/daxtheduck))

#### AI / Agent Workflow

- Test a rule's spec sites before removing it [#2094](https://github.com/duckduckgo/autoconsent/pull/2094) ([@muodov](https://github.com/muodov))

#### Test Infrastructure

- Run CI E2E tests in an isolated world and rerun bot-walled tests on Oxylabs [#1672](https://github.com/duckduckgo/autoconsent/pull/1672) ([@muodov](https://github.com/muodov))

#### Internal

- Detect more types of popup [#1769](https://github.com/duckduckgo/autoconsent/pull/1769) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.59.0 (Thu Oct 22 2026)

#### Rules

- Rule update: swisscom-ecare [#1987](https://github.com/duckduckgo/autoconsent/pull/1987) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: warszawa19115.pl [#1998](https://github.com/duckduckgo/autoconsent/pull/1998) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieman [#2001](https://github.com/duckduckgo/autoconsent/pull/2001) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: carpetaciudadana [#1967](https://github.com/duckduckgo/autoconsent/pull/1967) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: asahi-interactive [#1990](https://github.com/duckduckgo/autoconsent/pull/1990) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shouldianswer [#1992](https://github.com/duckduckgo/autoconsent/pull/1992) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gays-cruising [#1993](https://github.com/duckduckgo/autoconsent/pull/1993) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gsb-cookiebanner-selection [#1994](https://github.com/duckduckgo/autoconsent/pull/1994) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chatgpt [#1995](https://github.com/duckduckgo/autoconsent/pull/1995) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cf-gdpr-cookie-consent [#1997](https://github.com/duckduckgo/autoconsent/pull/1997) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: zurich-cookies-notification-banner [#2000](https://github.com/duckduckgo/autoconsent/pull/2000) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cksmodal [#2002](https://github.com/duckduckgo/autoconsent/pull/2002) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nowaera [#2003](https://github.com/duckduckgo/autoconsent/pull/2003) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: usherbrooke [#2004](https://github.com/duckduckgo/autoconsent/pull/2004) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iworks-footer-notice [#2005](https://github.com/duckduckgo/autoconsent/pull/2005) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gwo [#2006](https://github.com/duckduckgo/autoconsent/pull/2006) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: thomsonlocal.com [#2007](https://github.com/duckduckgo/autoconsent/pull/2007) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: leukhuis-nl [#2010](https://github.com/duckduckgo/autoconsent/pull/2010) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: escorteintime [#2011](https://github.com/duckduckgo/autoconsent/pull/2011) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sujetdebac.fr [#2012](https://github.com/duckduckgo/autoconsent/pull/2012) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dintel [#2013](https://github.com/duckduckgo/autoconsent/pull/2013) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gov-pl-cookies-info [#2014](https://github.com/duckduckgo/autoconsent/pull/2014) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: merito.pl [#2015](https://github.com/duckduckgo/autoconsent/pull/2015) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hsbc-au [#2016](https://github.com/duckduckgo/autoconsent/pull/2016) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: route-inn [#2017](https://github.com/duckduckgo/autoconsent/pull/2017) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: danskebank [#2018](https://github.com/duckduckgo/autoconsent/pull/2018) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bwr-cookie [#2019](https://github.com/duckduckgo/autoconsent/pull/2019) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: snb.ch [#2020](https://github.com/duckduckgo/autoconsent/pull/2020) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: optyczne-pl [#2021](https://github.com/duckduckgo/autoconsent/pull/2021) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: minitool [#2022](https://github.com/duckduckgo/autoconsent/pull/2022) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: turkishairlines.com [#2023](https://github.com/duckduckgo/autoconsent/pull/2023) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rijksoverheid-notification-bar [#2024](https://github.com/duckduckgo/autoconsent/pull/2024) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: olvg [#2025](https://github.com/duckduckgo/autoconsent/pull/2025) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: capitalone-ca [#2026](https://github.com/duckduckgo/autoconsent/pull/2026) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: praca-pl [#2027](https://github.com/duckduckgo/autoconsent/pull/2027) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mq.edu.au [#2028](https://github.com/duckduckgo/autoconsent/pull/2028) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: payfip [#2029](https://github.com/duckduckgo/autoconsent/pull/2029) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: erdee-media [#2030](https://github.com/duckduckgo/autoconsent/pull/2030) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: axesor [#1989](https://github.com/duckduckgo/autoconsent/pull/1989) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wojsko-polskie-pl [#1988](https://github.com/duckduckgo/autoconsent/pull/1988) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pdf24 [#1986](https://github.com/duckduckgo/autoconsent/pull/1986) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shueisha-gigaviewer [#1984](https://github.com/duckduckgo/autoconsent/pull/1984) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: impress-co-jp [#1983](https://github.com/duckduckgo/autoconsent/pull/1983) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: remove-cookie-notice [#1982](https://github.com/duckduckgo/autoconsent/pull/1982) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: animatetimes [#1981](https://github.com/duckduckgo/autoconsent/pull/1981) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sedlak-gdpr-cookie [#1980](https://github.com/duckduckgo/autoconsent/pull/1980) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: libris.nl [#1979](https://github.com/duckduckgo/autoconsent/pull/1979) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-studio [#1978](https://github.com/duckduckgo/autoconsent/pull/1978) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: todostuslibros [#1977](https://github.com/duckduckgo/autoconsent/pull/1977) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eccmm [#1976](https://github.com/duckduckgo/autoconsent/pull/1976) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: xtb [#1975](https://github.com/duckduckgo/autoconsent/pull/1975) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-popup-cookieno, cookie-popup-cookieok [#1974](https://github.com/duckduckgo/autoconsent/pull/1974) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ign.es [#1973](https://github.com/duckduckgo/autoconsent/pull/1973) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mobile.de [#1972](https://github.com/duckduckgo/autoconsent/pull/1972) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: brainsum-cookieconsent [#1971](https://github.com/duckduckgo/autoconsent/pull/1971) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: blitzrechner [#1970](https://github.com/duckduckgo/autoconsent/pull/1970) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: telegram-im [#1969](https://github.com/duckduckgo/autoconsent/pull/1969) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: grupa-rmf [#1968](https://github.com/duckduckgo/autoconsent/pull/1968) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: e-grip [#1966](https://github.com/duckduckgo/autoconsent/pull/1966) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wirtualna-polska [#1965](https://github.com/duckduckgo/autoconsent/pull/1965) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: grupa-pracuj [#1964](https://github.com/duckduckgo/autoconsent/pull/1964) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: juzaphoto [#1963](https://github.com/duckduckgo/autoconsent/pull/1963) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lg-cookiecontrol [#1962](https://github.com/duckduckgo/autoconsent/pull/1962) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: miteco [#1961](https://github.com/duckduckgo/autoconsent/pull/1961) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: england.nhs.uk [#1960](https://github.com/duckduckgo/autoconsent/pull/1960) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vdg-cookies [#1958](https://github.com/duckduckgo/autoconsent/pull/1958) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: seniorweb [#1957](https://github.com/duckduckgo/autoconsent/pull/1957) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: matemaks [#1956](https://github.com/duckduckgo/autoconsent/pull/1956) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orbys [#1954](https://github.com/duckduckgo/autoconsent/pull/1954) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pekao24 [#1953](https://github.com/duckduckgo/autoconsent/pull/1953) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lineagrafica-reject [#1952](https://github.com/duckduckgo/autoconsent/pull/1952) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: 123inkt [#1951](https://github.com/duckduckgo/autoconsent/pull/1951) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avada-privacy-bar-cosmetic, avada-privacy-bar [#1950](https://github.com/duckduckgo/autoconsent/pull/1950) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Move tldts-experimental to devDependencies [#1996](https://github.com/duckduckgo/autoconsent/pull/1996) ([@claude](https://github.com/claude) [@muodov](https://github.com/muodov))
- Bump tldts-experimental from 7.4.16 to 7.4.18 [#1931](https://github.com/duckduckgo/autoconsent/pull/1931) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group with 5 updates [#1930](https://github.com/duckduckgo/autoconsent/pull/1930) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.58.0 (Wed Oct 21 2026)

#### Rules

- Rule update: soteshop [#1949](https://github.com/duckduckgo/autoconsent/pull/1949) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: daikin [#1948](https://github.com/duckduckgo/autoconsent/pull/1948) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tinder [#1947](https://github.com/duckduckgo/autoconsent/pull/1947) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bleau-cookiecontrol [#1946](https://github.com/duckduckgo/autoconsent/pull/1946) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sc-cookie-banner [#1945](https://github.com/duckduckgo/autoconsent/pull/1945) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mega.io [#1944](https://github.com/duckduckgo/autoconsent/pull/1944) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent2 [#1943](https://github.com/duckduckgo/autoconsent/pull/1943) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pubtech [#1942](https://github.com/duckduckgo/autoconsent/pull/1942) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bakeca [#1941](https://github.com/duckduckgo/autoconsent/pull/1941) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rabobank [#1940](https://github.com/duckduckgo/autoconsent/pull/1940) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chomikuj [#1939](https://github.com/duckduckgo/autoconsent/pull/1939) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: librus [#1938](https://github.com/duckduckgo/autoconsent/pull/1938) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gobiernodecanarias [#1937](https://github.com/duckduckgo/autoconsent/pull/1937) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aemet [#1936](https://github.com/duckduckgo/autoconsent/pull/1936) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: educamadrid [#1935](https://github.com/duckduckgo/autoconsent/pull/1935) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vd-ch [#1934](https://github.com/duckduckgo/autoconsent/pull/1934) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Tealium [#1933](https://github.com/duckduckgo/autoconsent/pull/1933) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Tealium [#1932](https://github.com/duckduckgo/autoconsent/pull/1932) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: costco [#1929](https://github.com/duckduckgo/autoconsent/pull/1929) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.57.0 (Tue Oct 20 2026)

#### Rules

- Rule update: yle-consent-sdk [#1928](https://github.com/duckduckgo/autoconsent/pull/1928) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ford-dse [#1927](https://github.com/duckduckgo/autoconsent/pull/1927) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: groupama.fr [#1926](https://github.com/duckduckgo/autoconsent/pull/1926) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stellantis-psa [#1925](https://github.com/duckduckgo/autoconsent/pull/1925) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: liferay-cookies-banner [#1924](https://github.com/duckduckgo/autoconsent/pull/1924) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: django-gdpr-cookie-consent [#1923](https://github.com/duckduckgo/autoconsent/pull/1923) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieyes-legacy [#1922](https://github.com/duckduckgo/autoconsent/pull/1922) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bundesarchiv-cookiebanner [#1921](https://github.com/duckduckgo/autoconsent/pull/1921) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: profiler-dk [#1920](https://github.com/duckduckgo/autoconsent/pull/1920) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rcs-cpmt [#1919](https://github.com/duckduckgo/autoconsent/pull/1919) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: elektro-material-ch [#1917](https://github.com/duckduckgo/autoconsent/pull/1917) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arto [#1916](https://github.com/duckduckgo/autoconsent/pull/1916) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: abebooks [#1915](https://github.com/duckduckgo/autoconsent/pull/1915) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fixpart [#1914](https://github.com/duckduckgo/autoconsent/pull/1914) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kolibri-cookie-widget [#1913](https://github.com/duckduckgo/autoconsent/pull/1913) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: warning-cookie-notice [#1888](https://github.com/duckduckgo/autoconsent/pull/1888) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.56.0 (Mon Oct 19 2026)

#### Rules

- Rule update: ilovepdf [#1849](https://github.com/duckduckgo/autoconsent/pull/1849) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: midway-usa [#1850](https://github.com/duckduckgo/autoconsent/pull/1850) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: openai [#1851](https://github.com/duckduckgo/autoconsent/pull/1851) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: canva [#1852](https://github.com/duckduckgo/autoconsent/pull/1852) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: piwik-pro [#1857](https://github.com/duckduckgo/autoconsent/pull/1857) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: automattic-cmp-optout [#1860](https://github.com/duckduckgo/autoconsent/pull/1860) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: amasty-gdpr [#1864](https://github.com/duckduckgo/autoconsent/pull/1864) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jcookie [#1867](https://github.com/duckduckgo/autoconsent/pull/1867) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aspnet-cookieinfo [#1868](https://github.com/duckduckgo/autoconsent/pull/1868) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avacy [#1848](https://github.com/duckduckgo/autoconsent/pull/1848) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: first-visit-notice [#1870](https://github.com/duckduckgo/autoconsent/pull/1870) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sitevision [#1878](https://github.com/duckduckgo/autoconsent/pull/1878) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ciaopeople.it [#1900](https://github.com/duckduckgo/autoconsent/pull/1900) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: webtoffee-cookie-consent [#1906](https://github.com/duckduckgo/autoconsent/pull/1906) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: txxx-network [#1880](https://github.com/duckduckgo/autoconsent/pull/1880) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sogei-cookiebar [#1891](https://github.com/duckduckgo/autoconsent/pull/1891) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: seg-social [#1846](https://github.com/duckduckgo/autoconsent/pull/1846) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: forsakringskassan.se, sitevision-cookie-consent [#1847](https://github.com/duckduckgo/autoconsent/pull/1847) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: breuninger [#1854](https://github.com/duckduckgo/autoconsent/pull/1854) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: racv [#1855](https://github.com/duckduckgo/autoconsent/pull/1855) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sportsmans.com [#1856](https://github.com/duckduckgo/autoconsent/pull/1856) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sitevision-iw-cookie [#1858](https://github.com/duckduckgo/autoconsent/pull/1858) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: legally-ok [#1861](https://github.com/duckduckgo/autoconsent/pull/1861) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: r42-consent-iframe [#1862](https://github.com/duckduckgo/autoconsent/pull/1862) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: arena.ai [#1863](https://github.com/duckduckgo/autoconsent/pull/1863) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: latrobe.edu.au [#1865](https://github.com/duckduckgo/autoconsent/pull/1865) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: u-cookie-consent [#1866](https://github.com/duckduckgo/autoconsent/pull/1866) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chefcookie [#1869](https://github.com/duckduckgo/autoconsent/pull/1869) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: handelsbanken [#1874](https://github.com/duckduckgo/autoconsent/pull/1874) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: popupsmart-cookie-notice [#1875](https://github.com/duckduckgo/autoconsent/pull/1875) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: privacylab-elmo [#1879](https://github.com/duckduckgo/autoconsent/pull/1879) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sl-se [#1881](https://github.com/duckduckgo/autoconsent/pull/1881) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gsb-cookie-banner [#1882](https://github.com/duckduckgo/autoconsent/pull/1882) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiepermission-cp-overlay [#1883](https://github.com/duckduckgo/autoconsent/pull/1883) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: diag.pl [#1884](https://github.com/duckduckgo/autoconsent/pull/1884) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieman [#1885](https://github.com/duckduckgo/autoconsent/pull/1885) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: accept-cookie-box [#1887](https://github.com/duckduckgo/autoconsent/pull/1887) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-bar-frame [#1889](https://github.com/duckduckgo/autoconsent/pull/1889) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lawwwing [#1892](https://github.com/duckduckgo/autoconsent/pull/1892) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eventfrog [#1893](https://github.com/duckduckgo/autoconsent/pull/1893) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: modelsociety [#1894](https://github.com/duckduckgo/autoconsent/pull/1894) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tagconcierge [#1896](https://github.com/duckduckgo/autoconsent/pull/1896) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: radboud-cookie-overlay [#1899](https://github.com/duckduckgo/autoconsent/pull/1899) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: silktide [#1901](https://github.com/duckduckgo/autoconsent/pull/1901) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dfactory-cookie-notice [#1902](https://github.com/duckduckgo/autoconsent/pull/1902) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lab-network-consent [#1903](https://github.com/duckduckgo/autoconsent/pull/1903) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bringatrailer [#1904](https://github.com/duckduckgo/autoconsent/pull/1904) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kamsoft-cookiesmanager [#1905](https://github.com/duckduckgo/autoconsent/pull/1905) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: musti [#1907](https://github.com/duckduckgo/autoconsent/pull/1907) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: close-cookie-notice-snippet [#1908](https://github.com/duckduckgo/autoconsent/pull/1908) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: spaggiari-pvw [#1909](https://github.com/duckduckgo/autoconsent/pull/1909) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gear4music [#1911](https://github.com/duckduckgo/autoconsent/pull/1911) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.55.0 (Sat Oct 17 2026)

#### Rules

- Rule update: pornhub.com [#1853](https://github.com/duckduckgo/autoconsent/pull/1853) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.54.0 (Fri Oct 16 2026)

#### Rules

- Rule update: eastlink [#1842](https://github.com/duckduckgo/autoconsent/pull/1842) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: WP Cookie Notice for GDPR [#1812](https://github.com/duckduckgo/autoconsent/pull/1812) ([@daxtheduck](https://github.com/daxtheduck))
- admetricspro: wait for Manage Settings, add spec sites [#1843](https://github.com/duckduckgo/autoconsent/pull/1843) ([@muodov](https://github.com/muodov) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: teacherspensions.co.uk [#1841](https://github.com/duckduckgo/autoconsent/pull/1841) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: somerset-council [#1840](https://github.com/duckduckgo/autoconsent/pull/1840) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: klaxit-cookie-consent [#1839](https://github.com/duckduckgo/autoconsent/pull/1839) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: malaysiaairlines.com [#1838](https://github.com/duckduckgo/autoconsent/pull/1838) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: costco-travel [#1837](https://github.com/duckduckgo/autoconsent/pull/1837) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meridiancu [#1836](https://github.com/duckduckgo/autoconsent/pull/1836) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tti-cookie-popup [#1835](https://github.com/duckduckgo/autoconsent/pull/1835) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: piwik-pro [#1834](https://github.com/duckduckgo/autoconsent/pull/1834) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nestpensions [#1833](https://github.com/duckduckgo/autoconsent/pull/1833) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bnes-cc [#1832](https://github.com/duckduckgo/autoconsent/pull/1832) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: c-banner-allow-cookies [#1831](https://github.com/duckduckgo/autoconsent/pull/1831) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: toyota [#1830](https://github.com/duckduckgo/autoconsent/pull/1830) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eset [#1829](https://github.com/duckduckgo/autoconsent/pull/1829) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: savills [#1828](https://github.com/duckduckgo/autoconsent/pull/1828) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bigid [#1827](https://github.com/duckduckgo/autoconsent/pull/1827) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: occ-gdpr [#1825](https://github.com/duckduckgo/autoconsent/pull/1825) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kwik-fit [#1824](https://github.com/duckduckgo/autoconsent/pull/1824) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: thenude [#1823](https://github.com/duckduckgo/autoconsent/pull/1823) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: scottish-government-design-system [#1822](https://github.com/duckduckgo/autoconsent/pull/1822) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: smallpdf [#1821](https://github.com/duckduckgo/autoconsent/pull/1821) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: stepstone-ccm [#1820](https://github.com/duckduckgo/autoconsent/pull/1820) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: what3words [#1819](https://github.com/duckduckgo/autoconsent/pull/1819) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: admetricspro [#1818](https://github.com/duckduckgo/autoconsent/pull/1818) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: u-cookie-consent [#1817](https://github.com/duckduckgo/autoconsent/pull/1817) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nhs-jobs [#1816](https://github.com/duckduckgo/autoconsent/pull/1816) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: whitepages-gpc-banner [#1815](https://github.com/duckduckgo/autoconsent/pull/1815) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tna-cookie-banner [#1814](https://github.com/duckduckgo/autoconsent/pull/1814) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gla.ac.uk [#1813](https://github.com/duckduckgo/autoconsent/pull/1813) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: figma [#1811](https://github.com/duckduckgo/autoconsent/pull/1811) ([@daxtheduck](https://github.com/daxtheduck))

#### Other

- Coverage data update [#1845](https://github.com/duckduckgo/autoconsent/pull/1845) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.53.0 (Thu Oct 15 2026)

#### Rules

- Handle WP DSGVO Tools notice popup, replace stale sandhills rule [#1810](https://github.com/duckduckgo/autoconsent/pull/1810) ([@muodov](https://github.com/muodov))
- Rule update: service2school [#1809](https://github.com/duckduckgo/autoconsent/pull/1809) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: quick-cookie-consent [#1806](https://github.com/duckduckgo/autoconsent/pull/1806) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ccm19 [#1807](https://github.com/duckduckgo/autoconsent/pull/1807) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: istore.co.za [#1762](https://github.com/duckduckgo/autoconsent/pull/1762) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: burpee.com [#1763](https://github.com/duckduckgo/autoconsent/pull/1763) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: Ensighten [#1764](https://github.com/duckduckgo/autoconsent/pull/1764) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: cookie-script [#1765](https://github.com/duckduckgo/autoconsent/pull/1765) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: schadefonds [#1767](https://github.com/duckduckgo/autoconsent/pull/1767) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dwaalzin.nu [#1770](https://github.com/duckduckgo/autoconsent/pull/1770) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: sportmedizin-rheuma [#1772](https://github.com/duckduckgo/autoconsent/pull/1772) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: europa-eu [#1774](https://github.com/duckduckgo/autoconsent/pull/1774) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aliexpress [#1775](https://github.com/duckduckgo/autoconsent/pull/1775) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: elsevier [#1776](https://github.com/duckduckgo/autoconsent/pull/1776) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wbd-legal-terms [#1777](https://github.com/duckduckgo/autoconsent/pull/1777) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: clasohlson.com [#1778](https://github.com/duckduckgo/autoconsent/pull/1778) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: posthog [#1779](https://github.com/duckduckgo/autoconsent/pull/1779) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: channel4.com [#1780](https://github.com/duckduckgo/autoconsent/pull/1780) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: volvocars-com [#1781](https://github.com/duckduckgo/autoconsent/pull/1781) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ubisoft.com [#1783](https://github.com/duckduckgo/autoconsent/pull/1783) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: eneba [#1784](https://github.com/duckduckgo/autoconsent/pull/1784) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: depop [#1785](https://github.com/duckduckgo/autoconsent/pull/1785) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: msg-cookie [#1787](https://github.com/duckduckgo/autoconsent/pull/1787) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: head-fi [#1788](https://github.com/duckduckgo/autoconsent/pull/1788) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: finna [#1789](https://github.com/duckduckgo/autoconsent/pull/1789) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: citizensadvice [#1790](https://github.com/duckduckgo/autoconsent/pull/1790) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: concept3d [#1791](https://github.com/duckduckgo/autoconsent/pull/1791) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: meteored [#1792](https://github.com/duckduckgo/autoconsent/pull/1792) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Complianz optin [#1794](https://github.com/duckduckgo/autoconsent/pull/1794) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: quantcast [#1795](https://github.com/duckduckgo/autoconsent/pull/1795) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: conextra [#1797](https://github.com/duckduckgo/autoconsent/pull/1797) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: kiwico [#1798](https://github.com/duckduckgo/autoconsent/pull/1798) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: truendo [#1799](https://github.com/duckduckgo/autoconsent/pull/1799) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: truevault-polaris [#1800](https://github.com/duckduckgo/autoconsent/pull/1800) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mobirise-cookies-alert-cosmetic, mobirise-cookies-alert [#1801](https://github.com/duckduckgo/autoconsent/pull/1801) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: craft-cookie-consent [#1802](https://github.com/duckduckgo/autoconsent/pull/1802) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: accurx [#1803](https://github.com/duckduckgo/autoconsent/pull/1803) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: plentyshop [#1804](https://github.com/duckduckgo/autoconsent/pull/1804) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: burpee.com, cm-cookie-manager [#1771](https://github.com/duckduckgo/autoconsent/pull/1771) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tracsis-delay-repay [#1766](https://github.com/duckduckgo/autoconsent/pull/1766) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: civic-cookie-control [#1782](https://github.com/duckduckgo/autoconsent/pull/1782) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiecuttr [#1796](https://github.com/duckduckgo/autoconsent/pull/1796) ([@daxtheduck](https://github.com/daxtheduck))

#### Dependencies

- Bump the dev-dependencies group with 3 updates [#1786](https://github.com/duckduckgo/autoconsent/pull/1786) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### AI / Agent Workflow

- Test every supported region before relying on the heuristic [#1808](https://github.com/duckduckgo/autoconsent/pull/1808) ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.52.0 (Wed Oct 14 2026)

#### Rules

- Rule update: quantcast [#1701](https://github.com/duckduckgo/autoconsent/pull/1701) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Tealium [#1757](https://github.com/duckduckgo/autoconsent/pull/1757) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lta [#1759](https://github.com/duckduckgo/autoconsent/pull/1759) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pigu [#1760](https://github.com/duckduckgo/autoconsent/pull/1760) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: community.screwfix.com [#1756](https://github.com/duckduckgo/autoconsent/pull/1756) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: la-becanerie [#1761](https://github.com/duckduckgo/autoconsent/pull/1761) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mizuno.com [#1758](https://github.com/duckduckgo/autoconsent/pull/1758) ([@daxtheduck](https://github.com/daxtheduck))

#### Enhancements

- Rule update: quantcast + make click step with all:true async [#1627](https://github.com/duckduckgo/autoconsent/pull/1627) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### CI / Release Automation

- Remove unused Dockerfile; match extension Node in release job [#1754](https://github.com/duckduckgo/autoconsent/pull/1754) ([@muodov](https://github.com/muodov))

#### AI / Agent Workflow

- Test every region before relying on the heuristic [#1773](https://github.com/duckduckgo/autoconsent/pull/1773) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.51.0 (Tue Oct 13 2026)

#### Rules

- Rule update: bigid [#1755](https://github.com/duckduckgo/autoconsent/pull/1755) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: aceodds.com [#1742](https://github.com/duckduckgo/autoconsent/pull/1742) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: getproven [#1753](https://github.com/duckduckgo/autoconsent/pull/1753) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: godaddy-website-builder-cosmetic, godaddy-website-builder [#1752](https://github.com/duckduckgo/autoconsent/pull/1752) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiesjsr [#1749](https://github.com/duckduckgo/autoconsent/pull/1749) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: burpee.com [#1747](https://github.com/duckduckgo/autoconsent/pull/1747) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ing-nl [#1744](https://github.com/duckduckgo/autoconsent/pull/1744) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bynder [#1743](https://github.com/duckduckgo/autoconsent/pull/1743) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tempest-cookie-notice [#1703](https://github.com/duckduckgo/autoconsent/pull/1703) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: up-cookie-consent [#1722](https://github.com/duckduckgo/autoconsent/pull/1722) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: simpleview-cookie-banner [#1739](https://github.com/duckduckgo/autoconsent/pull/1739) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: squarespace-cookie-banner, squarespace-cookie-notice [#1718](https://github.com/duckduckgo/autoconsent/pull/1718) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: guesty [#1709](https://github.com/duckduckgo/autoconsent/pull/1709) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: store2000.fr [#1667](https://github.com/duckduckgo/autoconsent/pull/1667) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: opalcollection-com [#1741](https://github.com/duckduckgo/autoconsent/pull/1741) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: solvhealth.com [#1740](https://github.com/duckduckgo/autoconsent/pull/1740) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: endocrine.org [#1738](https://github.com/duckduckgo/autoconsent/pull/1738) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cornerstone-brands [#1737](https://github.com/duckduckgo/autoconsent/pull/1737) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: iubenda [#1735](https://github.com/duckduckgo/autoconsent/pull/1735) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tineye [#1734](https://github.com/duckduckgo/autoconsent/pull/1734) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: hearst-us [#1733](https://github.com/duckduckgo/autoconsent/pull/1733) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pitt-edu [#1732](https://github.com/duckduckgo/autoconsent/pull/1732) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tplink [#1731](https://github.com/duckduckgo/autoconsent/pull/1731) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: worldbank [#1730](https://github.com/duckduckgo/autoconsent/pull/1730) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: columbia-privacy-notice [#1729](https://github.com/duckduckgo/autoconsent/pull/1729) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uw-madison-cookieconsent [#1728](https://github.com/duckduckgo/autoconsent/pull/1728) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: orw-cookie-banner [#1727](https://github.com/duckduckgo/autoconsent/pull/1727) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopquarters [#1726](https://github.com/duckduckgo/autoconsent/pull/1726) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rutjes [#1725](https://github.com/duckduckgo/autoconsent/pull/1725) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: darkounity.com [#1724](https://github.com/duckduckgo/autoconsent/pull/1724) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: milestone-internet [#1721](https://github.com/duckduckgo/autoconsent/pull/1721) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: axeptio [#1720](https://github.com/duckduckgo/autoconsent/pull/1720) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: gundam-base-entry [#1719](https://github.com/duckduckgo/autoconsent/pull/1719) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: vowels [#1717](https://github.com/duckduckgo/autoconsent/pull/1717) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bdirect-booking-engine [#1716](https://github.com/duckduckgo/autoconsent/pull/1716) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: spermidinelife-us [#1715](https://github.com/duckduckgo/autoconsent/pull/1715) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: wildling-com [#1714](https://github.com/duckduckgo/autoconsent/pull/1714) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: duda-cookie-notification [#1713](https://github.com/duckduckgo/autoconsent/pull/1713) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: therealest [#1712](https://github.com/duckduckgo/autoconsent/pull/1712) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: copaamerica [#1711](https://github.com/duckduckgo/autoconsent/pull/1711) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: givedirectly [#1710](https://github.com/duckduckgo/autoconsent/pull/1710) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: paytronix [#1708](https://github.com/duckduckgo/autoconsent/pull/1708) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: indy-systems [#1707](https://github.com/duckduckgo/autoconsent/pull/1707) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: serpstat-com [#1706](https://github.com/duckduckgo/autoconsent/pull/1706) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: rakshaos [#1705](https://github.com/duckduckgo/autoconsent/pull/1705) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: makitatools [#1702](https://github.com/duckduckgo/autoconsent/pull/1702) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: osf.io [#1700](https://github.com/duckduckgo/autoconsent/pull/1700) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Complianz notice [#1698](https://github.com/duckduckgo/autoconsent/pull/1698) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: tk-aerztefuehrer.de [#1697](https://github.com/duckduckgo/autoconsent/pull/1697) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: shopware [#1696](https://github.com/duckduckgo/autoconsent/pull/1696) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avvio [#1695](https://github.com/duckduckgo/autoconsent/pull/1695) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: web-rewind.com [#1694](https://github.com/duckduckgo/autoconsent/pull/1694) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: saturdaysnyc [#1693](https://github.com/duckduckgo/autoconsent/pull/1693) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cinemaplus [#1692](https://github.com/duckduckgo/autoconsent/pull/1692) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: berelax.com [#1691](https://github.com/duckduckgo/autoconsent/pull/1691) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: lucrin [#1690](https://github.com/duckduckgo/autoconsent/pull/1690) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pizzapilgrims.co.uk [#1689](https://github.com/duckduckgo/autoconsent/pull/1689) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bluepark [#1688](https://github.com/duckduckgo/autoconsent/pull/1688) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: palace-company [#1687](https://github.com/duckduckgo/autoconsent/pull/1687) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: npo-ccm [#1685](https://github.com/duckduckgo/autoconsent/pull/1685) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: termsfeed [#1684](https://github.com/duckduckgo/autoconsent/pull/1684) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: allabout-japan [#1683](https://github.com/duckduckgo/autoconsent/pull/1683) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieconsent2-legacy [#1681](https://github.com/duckduckgo/autoconsent/pull/1681) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: podimo [#1680](https://github.com/duckduckgo/autoconsent/pull/1680) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: trust360 [#1679](https://github.com/duckduckgo/autoconsent/pull/1679) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fis-data-exchange [#1678](https://github.com/duckduckgo/autoconsent/pull/1678) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: EZoic [#1677](https://github.com/duckduckgo/autoconsent/pull/1677) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: abcacupuncture1 [#1676](https://github.com/duckduckgo/autoconsent/pull/1676) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: publicmobile [#1675](https://github.com/duckduckgo/autoconsent/pull/1675) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: yuntrack [#1674](https://github.com/duckduckgo/autoconsent/pull/1674) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: nhm.ac.uk [#1673](https://github.com/duckduckgo/autoconsent/pull/1673) ([@daxtheduck](https://github.com/daxtheduck))

#### Enhancements

- Check 'other' labels in button classification benchmark and fix false positives [#1642](https://github.com/duckduckgo/autoconsent/pull/1642) ([@sammacbeth](https://github.com/sammacbeth))
- Export heuristic classification and DOM discovery for downstream use [#1606](https://github.com/duckduckgo/autoconsent/pull/1606) ([@claude](https://github.com/claude) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.50.0 (Sat Oct 10 2026)

#### Rules

- Rule update: ddg_android (eun) CPM magic report: openrouter.ai [#1646](https://github.com/duckduckgo/autoconsent/pull/1646) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: ddg_android (usc) CPM magic report: hiring.amazon.ca [#1647](https://github.com/duckduckgo/autoconsent/pull/1647) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_ios (use) CPM magic report: www.foodnetwork.com [#1649](https://github.com/duckduckgo/autoconsent/pull/1649) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bigcrunch [#1655](https://github.com/duckduckgo/autoconsent/pull/1655) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: avada-cookie-consent [#1670](https://github.com/duckduckgo/autoconsent/pull/1670) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ceneo [#1660](https://github.com/duckduckgo/autoconsent/pull/1660) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: axeptio [#1658](https://github.com/duckduckgo/autoconsent/pull/1658) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dhbbank [#1669](https://github.com/duckduckgo/autoconsent/pull/1669) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: laravel-cookie-consent [#1668](https://github.com/duckduckgo/autoconsent/pull/1668) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: mackeeper [#1666](https://github.com/duckduckgo/autoconsent/pull/1666) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: fera-cookies [#1665](https://github.com/duckduckgo/autoconsent/pull/1665) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: uft-cookie-notice [#1664](https://github.com/duckduckgo/autoconsent/pull/1664) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ndl-go-jp [#1663](https://github.com/duckduckgo/autoconsent/pull/1663) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: la7-cmp [#1662](https://github.com/duckduckgo/autoconsent/pull/1662) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: thenounproject [#1661](https://github.com/duckduckgo/autoconsent/pull/1661) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bricklink [#1659](https://github.com/duckduckgo/autoconsent/pull/1659) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: texas-instruments [#1657](https://github.com/duckduckgo/autoconsent/pull/1657) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: legislation-gov-uk [#1656](https://github.com/duckduckgo/autoconsent/pull/1656) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: toyota [#1654](https://github.com/duckduckgo/autoconsent/pull/1654) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: [E2E test] bryantpark.org fix path [#1651](https://github.com/duckduckgo/autoconsent/pull/1651) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on www.thegrandyork.co.uk [#1650](https://github.com/duckduckgo/autoconsent/pull/1650) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie prompt not dismissed for erewhon.com [#1644](https://github.com/duckduckgo/autoconsent/pull/1644) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Popup on vaquerogengage.com [#1620](https://github.com/duckduckgo/autoconsent/pull/1620) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- paypal: hide the no-Decline banner, retry the Decline click [#1652](https://github.com/duckduckgo/autoconsent/pull/1652) ([@muodov](https://github.com/muodov))
- Rule update: conjointly [#1648](https://github.com/duckduckgo/autoconsent/pull/1648) ([@daxtheduck](https://github.com/daxtheduck))

#### CI / Release Automation

- Apply path-based labels only when a PR is opened [#1671](https://github.com/duckduckgo/autoconsent/pull/1671) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.49.0 (Fri Oct 09 2026)

#### Rules

- Rule update: ddg_mac_desktop (use) CPM magic report: us.select-sport.com [#1645](https://github.com/duckduckgo/autoconsent/pull/1645) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: evium.de [#1643](https://github.com/duckduckgo/autoconsent/pull/1643) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: pandectes [#1641](https://github.com/duckduckgo/autoconsent/pull/1641) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ensembleartsphilly [#1618](https://github.com/duckduckgo/autoconsent/pull/1618) ([@daxtheduck](https://github.com/daxtheduck))
- Add button classification benchmarking suite [#1604](https://github.com/duckduckgo/autoconsent/pull/1604) ([@claude](https://github.com/claude) [@sammacbeth](https://github.com/sammacbeth))
- Rule update: costco.ca cookie prompt not handled [#1639](https://github.com/duckduckgo/autoconsent/pull/1639) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: ddg_mac_desktop (use) CPM magic report: www.mcgeeandco.com [#1637](https://github.com/duckduckgo/autoconsent/pull/1637) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_ios (ase) CPM magic report: www.ctgt.ai [#1636](https://github.com/duckduckgo/autoconsent/pull/1636) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM feedback: shinden.pl [#1635](https://github.com/duckduckgo/autoconsent/pull/1635) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on jfe-holdings.co.jp (Datasign CMP) [#1633](https://github.com/duckduckgo/autoconsent/pull/1633) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on www.jclewislincoln.com [#1632](https://github.com/duckduckgo/autoconsent/pull/1632) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on catflooringaccessories.com [#1631](https://github.com/duckduckgo/autoconsent/pull/1631) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on technologylaw.fkks.com (Passle CMP) [#1630](https://github.com/duckduckgo/autoconsent/pull/1630) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: goaexperience.co.uk (Cookieconsent CMP) [#1629](https://github.com/duckduckgo/autoconsent/pull/1629) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_ios (ase) CPM magic report: www.poconopoolandspallc.com [#1628](https://github.com/duckduckgo/autoconsent/pull/1628) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie consent not dismissed on https://www.yogurtland.com/ (no-reject version of Iubenda) [#1625](https://github.com/duckduckgo/autoconsent/pull/1625) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on goorin.com [#1623](https://github.com/duckduckgo/autoconsent/pull/1623) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: https://www.headphonecheck.com/ (Borlabs CMP, Easylist breakage) [#1622](https://github.com/duckduckgo/autoconsent/pull/1622) ([@daxtheduck](https://github.com/daxtheduck))

#### AI / Agent Workflow

- oxylabs-testing: note what happens over the new-session limit [#1640](https://github.com/duckduckgo/autoconsent/pull/1640) ([@muodov](https://github.com/muodov))

#### Authors: 4

- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.48.0 (Thu Oct 08 2026)

#### Rules

- Rule update: Tealium [#1626](https://github.com/duckduckgo/autoconsent/pull/1626) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: pmc-privacy-banner [#1621](https://github.com/duckduckgo/autoconsent/pull/1621) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Click Decline in the burpee.com rule when the banner has one [#1619](https://github.com/duckduckgo/autoconsent/pull/1619) ([@muodov](https://github.com/muodov))

#### AI / Agent Workflow

- Check generic cosmetic rules for breakage on every site [#1634](https://github.com/duckduckgo/autoconsent/pull/1634) ([@muodov](https://github.com/muodov))
- Tell agents to keep spec URLs current [#1624](https://github.com/duckduckgo/autoconsent/pull/1624) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.47.0 (Wed Oct 07 2026)

#### Rules

- Rule update: controlgame [#1616](https://github.com/duckduckgo/autoconsent/pull/1616) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: dalecarnegie [#1617](https://github.com/duckduckgo/autoconsent/pull/1617) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: jpmorgan-chase [#1615](https://github.com/duckduckgo/autoconsent/pull/1615) ([@daxtheduck](https://github.com/daxtheduck))

#### Bug Fixes

- Don't wait for a DOM mutation after an attempt that skipped the heuristic [#1611](https://github.com/duckduckgo/autoconsent/pull/1611) ([@muodov](https://github.com/muodov))

#### Dependencies

- Upgrade TypeScript to 6 and add a 7-day Dependabot cooldown [#1607](https://github.com/duckduckgo/autoconsent/pull/1607) ([@muodov](https://github.com/muodov))

#### CI / Release Automation

- Use needs-code-update label and stop label events from cancelling the labeler [#1609](https://github.com/duckduckgo/autoconsent/pull/1609) ([@claude](https://github.com/claude) [@muodov](https://github.com/muodov))

#### Authors: 3

- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.46.0 (Tue Oct 06 2026)

#### Rules

- Handle GPC flyout from Securiti [#1612](https://github.com/duckduckgo/autoconsent/pull/1612) ([@muodov](https://github.com/muodov))
- Add rule for the LEGO.com consent modal [#1613](https://github.com/duckduckgo/autoconsent/pull/1613) ([@muodov](https://github.com/muodov))
- Rule update: Cookie popup on fanatics sites [#1594](https://github.com/duckduckgo/autoconsent/pull/1594) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: https://openrouter.ai/ [#1608](https://github.com/duckduckgo/autoconsent/pull/1608) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiez [#1597](https://github.com/duckduckgo/autoconsent/pull/1597) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Rule update: cookieyes [#1598](https://github.com/duckduckgo/autoconsent/pull/1598) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: squarespace-cookie-banner [#1599](https://github.com/duckduckgo/autoconsent/pull/1599) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: speciesplus.net [#1600](https://github.com/duckduckgo/autoconsent/pull/1600) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: privacy-area [#1601](https://github.com/duckduckgo/autoconsent/pull/1601) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: ziptozipmoving [#1602](https://github.com/duckduckgo/autoconsent/pull/1602) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: cuvva.com [#1603](https://github.com/duckduckgo/autoconsent/pull/1603) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.45.0 (Sun Oct 04 2026)

#### Dependencies

- Upgrade dev dependencies and use Node 24.21.0 (latest LTS) everywhere [#1596](https://github.com/duckduckgo/autoconsent/pull/1596) ([@claude](https://github.com/claude) [@muodov](https://github.com/muodov))

#### Authors: 2

- Claude ([@claude](https://github.com/claude))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.44.0 (Sat Oct 03 2026)

#### Rules

- Rule update: lacoccinelle [#1592](https://github.com/duckduckgo/autoconsent/pull/1592) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: elsevier [#1591](https://github.com/duckduckgo/autoconsent/pull/1591) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cpm fail nytimes.com [#1590](https://github.com/duckduckgo/autoconsent/pull/1590) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: chatgpt [#1589](https://github.com/duckduckgo/autoconsent/pull/1589) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: bandcamp.com [#1585](https://github.com/duckduckgo/autoconsent/pull/1585) ([@daxtheduck](https://github.com/daxtheduck))
- Rule update: woo-commerce-com [#1584](https://github.com/duckduckgo/autoconsent/pull/1584) ([@muodov](https://github.com/muodov))

#### Dependencies

- Bump tldts-experimental from 7.4.6 to 7.4.16 [#1580](https://github.com/duckduckgo/autoconsent/pull/1580) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Upgrade Playwright to 1.63.0 [#1588](https://github.com/duckduckgo/autoconsent/pull/1588) ([@muodov](https://github.com/muodov))

#### AI / Agent Workflow

- Fix Oxylabs captcha events on Agent Browser [#1595](https://github.com/duckduckgo/autoconsent/pull/1595) ([@muodov](https://github.com/muodov))
- Add Headless Browser support [#1593](https://github.com/duckduckgo/autoconsent/pull/1593) ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.43.2 (Thu Oct 01 2026)

#### AI / Agent Workflow

- Document rule step traps for agents [#1582](https://github.com/duckduckgo/autoconsent/pull/1582) ([@claude](https://github.com/claude) [@muodov](https://github.com/muodov))

#### Other

- Coverage data update [#1575](https://github.com/duckduckgo/autoconsent/pull/1575) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Claude ([@claude](https://github.com/claude))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.43.1 (Wed Sep 30 2026)

#### Dependencies

- Upgrade @duckduckgo/eslint-config to v0.3.0 (ESLint 10) [#1581](https://github.com/duckduckgo/autoconsent/pull/1581) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.43.0 (Tue Sep 29 2026)

#### Rules

- Fix Sourcepoint scroll position restoration on back navigation [#1578](https://github.com/duckduckgo/autoconsent/pull/1578) ([@muodov](https://github.com/muodov))

#### AI / Agent Workflow

- Add Claude Code user settings template for agent skill env vars [#1579](https://github.com/duckduckgo/autoconsent/pull/1579) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.42.0 (Fri Sep 25 2026)

#### Rules

- Rule update: CPM crawl cluster #90: mediaset.it (iubenda|inert, 13 sites) [#1484](https://github.com/duckduckgo/autoconsent/pull/1484) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### AI / Agent Workflow

- update proxy skill to support internal access [#1577](https://github.com/duckduckgo/autoconsent/pull/1577) ([@ladamski](https://github.com/ladamski) [@muodov](https://github.com/muodov))

#### Authors: 4

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Lucas Adamski ([@ladamski](https://github.com/ladamski))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.41.0 (Tue Sep 22 2026)

#### Rules

- Sourcepoint hiding rule [#1546](https://github.com/duckduckgo/autoconsent/pull/1546) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.40.0 (Wed Sep 16 2026)

#### Rules

- Rule update: massgeneralbrigham [#1574](https://github.com/duckduckgo/autoconsent/pull/1574) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: scmp [#1573](https://github.com/duckduckgo/autoconsent/pull/1573) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: rspb.org.uk [#1571](https://github.com/duckduckgo/autoconsent/pull/1571) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.39.0 (Tue Sep 08 2026)

#### Rules

- Rule update: maticrobots-com [#1570](https://github.com/duckduckgo/autoconsent/pull/1570) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Handle Tumblr consent iframe on custom domains [#1454](https://github.com/duckduckgo/autoconsent/pull/1454) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@cursor[bot]](https://github.com/cursor[bot]))
- Rule update: pandectes [#1569](https://github.com/duckduckgo/autoconsent/pull/1569) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: vmock [#1567](https://github.com/duckduckgo/autoconsent/pull/1567) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: rdc-concents [#1566](https://github.com/duckduckgo/autoconsent/pull/1566) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: hometogo [#1565](https://github.com/duckduckgo/autoconsent/pull/1565) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: lendable [#1564](https://github.com/duckduckgo/autoconsent/pull/1564) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: epidemicsound.com [#1563](https://github.com/duckduckgo/autoconsent/pull/1563) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: readly [#1562](https://github.com/duckduckgo/autoconsent/pull/1562) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: godaddy-privacy-widget [#1561](https://github.com/duckduckgo/autoconsent/pull/1561) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: venngage.com [#1560](https://github.com/duckduckgo/autoconsent/pull/1560) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: rug-nl [#1559](https://github.com/duckduckgo/autoconsent/pull/1559) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 4

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.38.0 (Sun Sep 06 2026)

#### Rules

- Rule update: fever-cookie-advice [#1558](https://github.com/duckduckgo/autoconsent/pull/1558) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: workday [#1557](https://github.com/duckduckgo/autoconsent/pull/1557) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: mco-consent [#1556](https://github.com/duckduckgo/autoconsent/pull/1556) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: socialfunders [#1555](https://github.com/duckduckgo/autoconsent/pull/1555) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: drouot-rgpd [#1554](https://github.com/duckduckgo/autoconsent/pull/1554) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: idxrcookies [#1553](https://github.com/duckduckgo/autoconsent/pull/1553) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: consent-flo [#1552](https://github.com/duckduckgo/autoconsent/pull/1552) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookiebot.be [#1551](https://github.com/duckduckgo/autoconsent/pull/1551) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: setupad [#1550](https://github.com/duckduckgo/autoconsent/pull/1550) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: mkdocs-material [#1549](https://github.com/duckduckgo/autoconsent/pull/1549) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: infomaniak-rgpd [#1548](https://github.com/duckduckgo/autoconsent/pull/1548) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookieyes [#1547](https://github.com/duckduckgo/autoconsent/pull/1547) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.37.0 (Sat Sep 05 2026)

#### Rules

- Rule update: mirasvit-gdpr [#1545](https://github.com/duckduckgo/autoconsent/pull/1545) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: bbc.com [#1544](https://github.com/duckduckgo/autoconsent/pull/1544) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: tlc-direct [#1543](https://github.com/duckduckgo/autoconsent/pull/1543) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: aquasana.com [#1542](https://github.com/duckduckgo/autoconsent/pull/1542) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: mipro.com.tw [#1541](https://github.com/duckduckgo/autoconsent/pull/1541) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: bcferries.com [#1539](https://github.com/duckduckgo/autoconsent/pull/1539) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: as-adventure [#1540](https://github.com/duckduckgo/autoconsent/pull/1540) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: xe.com [#1538](https://github.com/duckduckgo/autoconsent/pull/1538) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.36.0 (Fri Sep 04 2026)

#### Rules

- Rule update: mensaje-cookies [#1533](https://github.com/duckduckgo/autoconsent/pull/1533) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.35.0 (Thu Sep 03 2026)

#### Rules

- Rule update: postnl [#1536](https://github.com/duckduckgo/autoconsent/pull/1536) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: coolblue popup [#1537](https://github.com/duckduckgo/autoconsent/pull/1537) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (eun) CPM magic report: m.twitch.tv [#1535](https://github.com/duckduckgo/autoconsent/pull/1535) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.34.0 (Wed Sep 02 2026)

#### Rules

- Rule update: ccm-net [#1529](https://github.com/duckduckgo/autoconsent/pull/1529) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: epaas [#1528](https://github.com/duckduckgo/autoconsent/pull/1528) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.33.0 (Tue Sep 01 2026)

#### Rules

- Rule update: CPM feedback: paypal.com [#1532](https://github.com/duckduckgo/autoconsent/pull/1532) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### AI / Agent Workflow

- Agent tweaks [#1530](https://github.com/duckduckgo/autoconsent/pull/1530) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.32.0 (Sat Aug 29 2026)

#### Rules

- Rule update: doordash-storefront [#1527](https://github.com/duckduckgo/autoconsent/pull/1527) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.31.0 (Fri Aug 28 2026)

#### ⚠️ Pushed to `main`

- Update asana-sync.yml ([@sammacbeth](https://github.com/sammacbeth))

#### Rules

- Add some Russian heuristic patterns [#1526](https://github.com/duckduckgo/autoconsent/pull/1526) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #28: walmart.ca [#1524](https://github.com/duckduckgo/autoconsent/pull/1524) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: xnxx.com (manual entry) [#1525](https://github.com/duckduckgo/autoconsent/pull/1525) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: auto_CA_algonquincollege.com_o8v [#1495](https://github.com/duckduckgo/autoconsent/pull/1495) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: regression on www.wohnen.de [#1523](https://github.com/duckduckgo/autoconsent/pull/1523) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Internal

- Fix heuristic popup candidate pruning [#1475](https://github.com/duckduckgo/autoconsent/pull/1475) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.30.0 (Thu Aug 27 2026)

#### Rules

- Rule update: bankmillennium.pl [#1497](https://github.com/duckduckgo/autoconsent/pull/1497) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: bibliotheek-nl [#1498](https://github.com/duckduckgo/autoconsent/pull/1498) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: r42-cookiebar [#1499](https://github.com/duckduckgo/autoconsent/pull/1499) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.29.0 (Wed Aug 26 2026)

#### Rules

- Rule update: ecbeing [#1521](https://github.com/duckduckgo/autoconsent/pull/1521) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: stright [#1522](https://github.com/duckduckgo/autoconsent/pull/1522) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Enhancements

- Add optional retry in waitForThenClick [#1519](https://github.com/duckduckgo/autoconsent/pull/1519) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.28.0 (Wed Aug 26 2026)

#### Rules

- Rule update: Cookie popup on alexjoneslive.com [#1517](https://github.com/duckduckgo/autoconsent/pull/1517) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: popup on deliveroo.co.uk [#1520](https://github.com/duckduckgo/autoconsent/pull/1520) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: bbva [#1515](https://github.com/duckduckgo/autoconsent/pull/1515) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie Popup on pay.amazon.co.jp [#1518](https://github.com/duckduckgo/autoconsent/pull/1518) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup shown on ebay.com [#1516](https://github.com/duckduckgo/autoconsent/pull/1516) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Fix Guardian scroll lock after back navigation [#1464](https://github.com/duckduckgo/autoconsent/pull/1464) ([@cursoragent](https://github.com/cursoragent) [@claude](https://github.com/claude) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 5

- Claude ([@claude](https://github.com/claude))
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.27.0 (Tue Aug 25 2026)

#### Rules

- Rule update: CPM feedback: justwatch.com [#1514](https://github.com/duckduckgo/autoconsent/pull/1514) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Rule fix for Site Breakage: paypal.com (2026-08-15) [#1506](https://github.com/duckduckgo/autoconsent/pull/1506) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: kingrecords-co-jp [#1507](https://github.com/duckduckgo/autoconsent/pull/1507) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: sex.com [#1508](https://github.com/duckduckgo/autoconsent/pull/1508) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_ios (ase) CPM magic report: www.ecb.europa.eu [#1509](https://github.com/duckduckgo/autoconsent/pull/1509) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: ddg_android (eun) CPM magic report: www.thefoxandpheasant.com [#1510](https://github.com/duckduckgo/autoconsent/pull/1510) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #37: pornpics.com [#1511](https://github.com/duckduckgo/autoconsent/pull/1511) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on gemini.google.com [#1513](https://github.com/duckduckgo/autoconsent/pull/1513) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- massage xhamster rule [#1512](https://github.com/duckduckgo/autoconsent/pull/1512) ([@muodov](https://github.com/muodov))
- Rule update: rule34-xxx [#1496](https://github.com/duckduckgo/autoconsent/pull/1496) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on twitch.tv [#1504](https://github.com/duckduckgo/autoconsent/pull/1504) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.26.0 (Mon Aug 24 2026)

#### Rules

- Rule update: Cookie popup on sqe.sra.org.uk [#1505](https://github.com/duckduckgo/autoconsent/pull/1505) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.25.0 (Sun Aug 23 2026)

#### Rules

- Rule update: Cookie popup on youporn.com [#1503](https://github.com/duckduckgo/autoconsent/pull/1503) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.24.0 (Sat Aug 22 2026)

#### Rules

- Rule update: Cookie prompt on chatgpt.com [#1500](https://github.com/duckduckgo/autoconsent/pull/1500) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.23.0 (Tue Aug 18 2026)

#### Rules

- Rule update: check24 [#1494](https://github.com/duckduckgo/autoconsent/pull/1494) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: uwv-nl [#1493](https://github.com/duckduckgo/autoconsent/pull/1493) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Proactive CPM check: paypal.com [#1491](https://github.com/duckduckgo/autoconsent/pull/1491) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.22.0 (Sat Aug 15 2026)

#### Rules

- Rule update: CPM crawl #222: pornpics.de [#1485](https://github.com/duckduckgo/autoconsent/pull/1485) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Don't agree button on takahashikougei.com [#1483](https://github.com/duckduckgo/autoconsent/pull/1483) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #415: landmarkcinemas.com (consentmanager.net|inert, 14 sites) [#1482](https://github.com/duckduckgo/autoconsent/pull/1482) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl #1635: darty.com [#1481](https://github.com/duckduckgo/autoconsent/pull/1481) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.21.0 (Fri Aug 14 2026)

#### ⚠️ Pushed to `main`

- Bump action-asana-sync ([@sammacbeth](https://github.com/sammacbeth))

#### Rules

- Rule update: ibanez [#1486](https://github.com/duckduckgo/autoconsent/pull/1486) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: fever [#1487](https://github.com/duckduckgo/autoconsent/pull/1487) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: cookie-banner-element [#1488](https://github.com/duckduckgo/autoconsent/pull/1488) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: simplehuman-com [#1489](https://github.com/duckduckgo/autoconsent/pull/1489) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie pop-up displayed: TOHO-ONE [#1477](https://github.com/duckduckgo/autoconsent/pull/1477) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: CPM crawl cluster #54: youporn.com (aylo-cookie-banner|inert, 13 sites) [#1474](https://github.com/duckduckgo/autoconsent/pull/1474) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: tohotheater-jp [#1476](https://github.com/duckduckgo/autoconsent/pull/1476) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: Cookie popup on ctv.co.jp [#1478](https://github.com/duckduckgo/autoconsent/pull/1478) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Documentation

- Coverage data update [#1480](https://github.com/duckduckgo/autoconsent/pull/1480) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.20.1 (Thu Aug 06 2026)

#### Rules

- Remove incorrect cosmetic flag from scmp rule [#1473](https://github.com/duckduckgo/autoconsent/pull/1473) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.20.0 (Wed Aug 05 2026)

#### Rules

- Rule update: scmp [#1471](https://github.com/duckduckgo/autoconsent/pull/1471) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v16.19.0 (Fri Jul 31 2026)

#### Rules

- Rule update: Cookie popup on gmx.com [#1468](https://github.com/duckduckgo/autoconsent/pull/1468) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: simyo-nl [#1469](https://github.com/duckduckgo/autoconsent/pull/1469) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))
- Rule update: [m8-ab] [e2e test] [m8] unknowncmp:bbb.org — bbb.org #1 [#1467](https://github.com/duckduckgo/autoconsent/pull/1467) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Bug Fixes

- Avoid heuristic reject on German revoke links [#1466](https://github.com/duckduckgo/autoconsent/pull/1466) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Documentation

- Coverage data update [#1457](https://github.com/duckduckgo/autoconsent/pull/1457) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.18.1 (Wed Jul 29 2026)

#### Rules

- Revert "Fix Pornhub reload loop by merging compact cookie banner rule" [#1465](https://github.com/duckduckgo/autoconsent/pull/1465) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.18.0 (Wed Jul 29 2026)

#### Rules

- Fix Pornhub reload loop by merging compact cookie banner rule [#1463](https://github.com/duckduckgo/autoconsent/pull/1463) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Fix stale cmp rules [#1459](https://github.com/duckduckgo/autoconsent/pull/1459) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix borlabs rule [#1462](https://github.com/duckduckgo/autoconsent/pull/1462) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### AI / Agent Workflow

- Introduce test region sets [#1461](https://github.com/duckduckgo/autoconsent/pull/1461) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.17.0 (Tue Jul 28 2026)

#### Rules

- make youtube-mobile more reliable [#1460](https://github.com/duckduckgo/autoconsent/pull/1460) ([@muodov](https://github.com/muodov))
- Dismiss The Guardian "consent or pay" wall in EU/UK via cosmetic rule [#1455](https://github.com/duckduckgo/autoconsent/pull/1455) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.16.0 (Sat Jul 25 2026)

#### Rules

- Fix Pandectes mobile settings timing [#1458](https://github.com/duckduckgo/autoconsent/pull/1458) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Rule update: Admiral [#1456](https://github.com/duckduckgo/autoconsent/pull/1456) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.15.0 (Fri Jul 24 2026)

#### Rules

- Dismiss Pornhub minimized cookie banner [#1452](https://github.com/duckduckgo/autoconsent/pull/1452) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Rule update: cookieinfo [#1449](https://github.com/duckduckgo/autoconsent/pull/1449) ([@cursoragent](https://github.com/cursoragent) [@daxtheduck](https://github.com/daxtheduck))

#### AI / Agent Workflow

- Update AI rules [#1447](https://github.com/duckduckgo/autoconsent/pull/1447) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.14.0 (Thu Jul 23 2026)

#### Rules

- Fix xhamster EU cookie modal rule [#1446](https://github.com/duckduckgo/autoconsent/pull/1446) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- Handle xnxx disclaimer cookie modal [#1444](https://github.com/duckduckgo/autoconsent/pull/1444) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- Add Interia autoconsent rule [#1445](https://github.com/duckduckgo/autoconsent/pull/1445) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### CI / Release Automation

- Migrate Jenkinsfile to Ubuntu 24.04 (Noble) node; introduce .node-version [#1448](https://github.com/duckduckgo/autoconsent/pull/1448) ([@pkoraca](https://github.com/pkoraca))

#### Authors: 3

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Petar Koraca ([@pkoraca](https://github.com/pkoraca))

---

# v16.13.0 (Wed Jul 22 2026)

#### Rules

- Skip age-verification popups in heuristic CMP detection (doublelist.com fix) [#1432](https://github.com/duckduckgo/autoconsent/pull/1432) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@cursor[bot]](https://github.com/cursor[bot]))
- Add unive.nl cookie banner rule [#1438](https://github.com/duckduckgo/autoconsent/pull/1438) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 3

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.12.0 (Sat Jul 18 2026)

#### Rules

- Cover old Reddit consent banner [#1440](https://github.com/duckduckgo/autoconsent/pull/1440) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- Fix Our World in Data cookie button selectors [#1439](https://github.com/duckduckgo/autoconsent/pull/1439) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.11.0 (Tue Jul 14 2026)

#### Rules

- Add aa-cookie-banner rule for American Airlines properties [#1434](https://github.com/duckduckgo/autoconsent/pull/1434) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.10.0 (Sat Jul 11 2026)

#### Rules

- Add rule for abetterrouteplanner.com [#1433](https://github.com/duckduckgo/autoconsent/pull/1433) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.9.0 (Thu Jul 09 2026)

#### Rules

- Add rule for DataGrail consent banner (fixes topps.com) [#1429](https://github.com/duckduckgo/autoconsent/pull/1429) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.8.1 (Wed Jul 08 2026)

#### Bug Fixes

- Fix aliexpress opt-out and unblock detection on Polish pages [#1430](https://github.com/duckduckgo/autoconsent/pull/1430) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.8.0 (Wed Jul 08 2026)

#### Rules

- Update button patterns [#1424](https://github.com/duckduckgo/autoconsent/pull/1424) ([@sammacbeth](https://github.com/sammacbeth))
- Tighten heuristic patterns [#1425](https://github.com/duckduckgo/autoconsent/pull/1425) ([@muodov](https://github.com/muodov))

#### Dependencies

- Bump tldts-experimental from 7.4.3 to 7.4.6 [#1426](https://github.com/duckduckgo/autoconsent/pull/1426) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.7.0 (Tue Jul 07 2026)

#### Rules

- Fix lineagrafica cosmetic rule to hide overlay/modal class variants [#1423](https://github.com/duckduckgo/autoconsent/pull/1423) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- Add carre.nl cookie banner rule [#1422](https://github.com/duckduckgo/autoconsent/pull/1422) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.6.0 (Sat Jul 04 2026)

#### Rules

- Add piano.io cookie banner rule [#1421](https://github.com/duckduckgo/autoconsent/pull/1421) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.5.0 (Fri Jul 03 2026)

#### Rules

- Add pikpak cookie consent rule [#1420](https://github.com/duckduckgo/autoconsent/pull/1420) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Authors: 2

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))

---

# v16.4.0 (Thu Jul 02 2026)

#### Rules

- ketch: handle US/CCPA preferences modal with no Reject All [#1391](https://github.com/duckduckgo/autoconsent/pull/1391) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))
- Add msn.com cookie banner rule [#1418](https://github.com/duckduckgo/autoconsent/pull/1418) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### Test Infrastructure

- add performance measuremenet button to devtools [#1417](https://github.com/duckduckgo/autoconsent/pull/1417) ([@muodov](https://github.com/muodov))

#### Authors: 4

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v16.3.0 (Wed Jul 01 2026)

#### Rules

- Remove theverge rule [#1416](https://github.com/duckduckgo/autoconsent/pull/1416) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### CI / Release Automation

- Prefix release note labels [#1415](https://github.com/duckduckgo/autoconsent/pull/1415) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### AI / Agent Workflow

- Clean up some outdated config parameters [#1414](https://github.com/duckduckgo/autoconsent/pull/1414) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.2.0 (Tue Jun 30 2026)

#### Rules

- Update nhnieuws rule for redesigned consent popup [#1412](https://github.com/duckduckgo/autoconsent/pull/1412) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Add heuristic patterns for Spanish and Polish [#1404](https://github.com/duckduckgo/autoconsent/pull/1404) ([@GuiltyDolphin](https://github.com/GuiltyDolphin) [@muodov](https://github.com/muodov))

#### Authors: 3

- Ben Moon ([@GuiltyDolphin](https://github.com/GuiltyDolphin))
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.1.0 (Fri Jun 26 2026)

#### CI / Release Automation

- Revamp release note labeling [#1410](https://github.com/duckduckgo/autoconsent/pull/1410) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v16.0.0 (Tue Jun 23 2026)

#### 💥 Breaking Change

- Drop support for consent-o-matic rules [#1393](https://github.com/duckduckgo/autoconsent/pull/1393) ([@sammacbeth](https://github.com/sammacbeth))
- Remove EasyList and filterlist support [#1399](https://github.com/duckduckgo/autoconsent/pull/1399) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Change heuristicMode parameter to a string and update handling. [#1403](https://github.com/duckduckgo/autoconsent/pull/1403) ([@sammacbeth](https://github.com/sammacbeth))

#### 🚀 Enhancement

- Add autoconsent rule for DreamLab CMP [#1409](https://github.com/duckduckgo/autoconsent/pull/1409) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v15.1.0 (Tue Jun 23 2026)

#### 🚀 Enhancement

- Test extension improvements [#1372](https://github.com/duckduckgo/autoconsent/pull/1372) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v15.0.0 (Sat Jun 20 2026)

#### 💥 Breaking Change

- Handle non-reject buttons in heuristic mode [#1390](https://github.com/duckduckgo/autoconsent/pull/1390) ([@sammacbeth](https://github.com/sammacbeth))

#### 🚀 Enhancement

- Extend twitch.tv rule to cover m.twitch.tv subdomain [#1402](https://github.com/duckduckgo/autoconsent/pull/1402) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.97.0 (Fri Jun 19 2026)

#### 🚀 Enhancement

- Extend bbc.com rule to cover bbc.co.uk [#1400](https://github.com/duckduckgo/autoconsent/pull/1400) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.96.0 (Thu Jun 18 2026)

#### 🚀 Enhancement

- Prompt AI to test in all regions [#1398](https://github.com/duckduckgo/autoconsent/pull/1398) ([@muodov](https://github.com/muodov))
- Bump tldts-experimental from 7.0.30 to 7.4.3 [#1396](https://github.com/duckduckgo/autoconsent/pull/1396) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add Playwright HTTPS proxy testing skill [#1387](https://github.com/duckduckgo/autoconsent/pull/1387) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.95.1 (Wed Jun 17 2026)

#### 🐛 Bug Fix

- Preserve JSONC comments when bundling autoconsent config rules [#1395](https://github.com/duckduckgo/autoconsent/pull/1395) ([@cursoragent](https://github.com/cursoragent) [@jonathanKingston](https://github.com/jonathanKingston))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Jonathan Kingston ([@jonathanKingston](https://github.com/jonathanKingston))

---

# v14.95.0 (Sat Jun 13 2026)

#### 🚀 Enhancement

- Fix AWS Shortbread opt-out by using the new Decline button [#1394](https://github.com/duckduckgo/autoconsent/pull/1394) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Add yachtclubgames.com rule for custom cookie popup [#1370](https://github.com/duckduckgo/autoconsent/pull/1370) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth) [@cursor[bot]](https://github.com/cursor[bot]))

#### 🐛 Bug Fix

- didomi: avoid premature popup detection on aria-hidden hosts [#1392](https://github.com/duckduckgo/autoconsent/pull/1392) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Coverage data update [#1366](https://github.com/duckduckgo/autoconsent/pull/1366) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 4

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.94.0 (Fri Jun 12 2026)

#### 🚀 Enhancement

- Improve heuristic detection performance [#1381](https://github.com/duckduckgo/autoconsent/pull/1381) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.93.0 (Wed Jun 10 2026)

#### 🚀 Enhancement

- Disable per-rule performance measurement [#1389](https://github.com/duckduckgo/autoconsent/pull/1389) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.92.0 (Tue Jun 09 2026)

#### 🚀 Enhancement

- Add vivenu rule for the cookie banner used on vivenu-powered shops [#1386](https://github.com/duckduckgo/autoconsent/pull/1386) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Add flag to enable measurement of detectCMP phase [#1385](https://github.com/duckduckgo/autoconsent/pull/1385) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.91.0 (Sat Jun 06 2026)

#### 🚀 Enhancement

- Add aytm.com rule for custom cookie banner [#1384](https://github.com/duckduckgo/autoconsent/pull/1384) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.90.0 (Fri Jun 05 2026)

#### 🚀 Enhancement

- Add police-uk autoconsent rule [#1373](https://github.com/duckduckgo/autoconsent/pull/1373) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- Add rule for Miles & More cookie consent popup [#1375](https://github.com/duckduckgo/autoconsent/pull/1375) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@cursor[bot]](https://github.com/cursor[bot]))
- Add aylo-cookie-banner rule for redtube/youporn/tube8 cookie consent [#1382](https://github.com/duckduckgo/autoconsent/pull/1382) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 3

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.89.0 (Thu Jun 04 2026)

#### 🚀 Enhancement

- Add independer.nl rule for custom cookie banner [#1379](https://github.com/duckduckgo/autoconsent/pull/1379) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.86.0 (Wed Jun 03 2026)

#### 🚀 Enhancement

- Add tagconcierge rule for the Tag Concierge consent banner [#1376](https://github.com/duckduckgo/autoconsent/pull/1376) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))
- osano: click close button on bar-type (permissive) popups [#1368](https://github.com/duckduckgo/autoconsent/pull/1368) ([@cursoragent](https://github.com/cursoragent) [@cursor[bot]](https://github.com/cursor[bot]))

#### 🐛 Bug Fix

- Document a caveat for config search [#1367](https://github.com/duckduckgo/autoconsent/pull/1367) ([@muodov](https://github.com/muodov))
- Coverage data update [#1353](https://github.com/duckduckgo/autoconsent/pull/1353) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 4

- [@cursor[bot]](https://github.com/cursor[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.85.0 (Wed May 27 2026)

#### 🚀 Enhancement

- Add lucozade.com rule for custom cookie popup [#1364](https://github.com/duckduckgo/autoconsent/pull/1364) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.84.2 (Sat May 23 2026)

#### 🐛 Bug Fix

- Add trybe cookie consent rule for try.be sites [#1203](https://github.com/duckduckgo/autoconsent/pull/1203) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@sammacbeth](https://github.com/sammacbeth))
- Add rule for eltax.lta.go.jp payment portal cookie popup [#1361](https://github.com/duckduckgo/autoconsent/pull/1361) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Add sostereo.com rule [#1360](https://github.com/duckduckgo/autoconsent/pull/1360) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Add TrustArc-newcm rule for new shadow-DOM consent format [#1359](https://github.com/duckduckgo/autoconsent/pull/1359) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.84.1 (Fri May 22 2026)

#### 🐛 Bug Fix

- Fix tesco.com cookie popup race condition [#1357](https://github.com/duckduckgo/autoconsent/pull/1357) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.84.0 (Tue May 19 2026)

#### 🚀 Enhancement

- Add escaparium.ca site-specific rule [#1354](https://github.com/duckduckgo/autoconsent/pull/1354) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.83.0 (Sat May 16 2026)

#### 🚀 Enhancement

- Add a hint about reload loops [#1352](https://github.com/duckduckgo/autoconsent/pull/1352) ([@muodov](https://github.com/muodov))
- Use MutationObserver in waitForPopup to avoid premature timeout [#1207](https://github.com/duckduckgo/autoconsent/pull/1207) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.82.0 (Fri May 15 2026)

#### 🚀 Enhancement

- Add facebook-mobile rule for m.facebook.com [#1351](https://github.com/duckduckgo/autoconsent/pull/1351) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.81.0 (Thu May 14 2026)

#### 🚀 Enhancement

- Add justgiving.com cookie popup rule [#1347](https://github.com/duckduckgo/autoconsent/pull/1347) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Add edpb-edps rule for EDPB/EDPS cookie banner [#1346](https://github.com/duckduckgo/autoconsent/pull/1346) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- AI harness tweaks [#1348](https://github.com/duckduckgo/autoconsent/pull/1348) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.80.0 (Wed May 13 2026)

#### 🚀 Enhancement

- Bump some outdated dependencies [#1344](https://github.com/duckduckgo/autoconsent/pull/1344) ([@muodov](https://github.com/muodov))
- Bump the adblocker group across 1 directory with 2 updates [#1333](https://github.com/duckduckgo/autoconsent/pull/1333) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Fix Tealium scroll lock on bank.marksandspencer.com [#1332](https://github.com/duckduckgo/autoconsent/pull/1332) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix usercentrics-api optOut breakage on slow consent flows (condor.com) [#1338](https://github.com/duckduckgo/autoconsent/pull/1338) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix Ketch popup handling on yumearth.com (redesigned banner/modal DOM) [#1329](https://github.com/duckduckgo/autoconsent/pull/1329) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.79.0 (Tue May 12 2026)

#### 🚀 Enhancement

- Add volvocars-com rule [#1337](https://github.com/duckduckgo/autoconsent/pull/1337) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Add hearst-us cosmetic rule covering Hearst US magazine sites [#1336](https://github.com/duckduckgo/autoconsent/pull/1336) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.78.0 (Fri May 08 2026)

#### 🚀 Enhancement

- Improve agent context: restructure skills, slim AGENTS.md [#1319](https://github.com/duckduckgo/autoconsent/pull/1319) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.77.1 (Thu May 07 2026)

#### 🐛 Bug Fix

- Add PublicWWW source code search agent skill for CMP discovery [#1277](https://github.com/duckduckgo/autoconsent/pull/1277) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.77.0 (Tue May 05 2026)

#### 🚀 Enhancement

- Add rule for Kickstarter custom consent modal [#1330](https://github.com/duckduckgo/autoconsent/pull/1330) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.76.0 (Sat May 02 2026)

#### 🚀 Enhancement

- Fix heuristic reject pattern for `I Reject All (except Strictly Necessary)` (apnews.com) [#1328](https://github.com/duckduckgo/autoconsent/pull/1328) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix delayed OneTrust banner detection on College Board [#1327](https://github.com/duckduckgo/autoconsent/pull/1327) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Update EasyList Cookie to 494f972bab536fd436e26145c94bc3d1bb91380b [#1228](https://github.com/duckduckgo/autoconsent/pull/1228) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Fix Didomi selfTest under CCPA/CPRA (newrepublic.com) [#1324](https://github.com/duckduckgo/autoconsent/pull/1324) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Tweak Onetrust and Trustarc [#1252](https://github.com/duckduckgo/autoconsent/pull/1252) ([@muodov](https://github.com/muodov))
- Onetrust: handle CCPA notice-only banner variant (columbia.com) [#1325](https://github.com/duckduckgo/autoconsent/pull/1325) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix cookieconsent3 opt-out on testsieger.de (open preferences modal when no inline reject button) [#1322](https://github.com/duckduckgo/autoconsent/pull/1322) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix cookieconsent2 false-positive blocking didomi opt-out on Evite [#1323](https://github.com/duckduckgo/autoconsent/pull/1323) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Make Didomi popup detection robust on nothing.tech [#1326](https://github.com/duckduckgo/autoconsent/pull/1326) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Bump the adblocker group with 2 updates [#1320](https://github.com/duckduckgo/autoconsent/pull/1320) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.75.0 (Thu Apr 23 2026)

#### 🚀 Enhancement

- Bump the adblocker group across 1 directory with 2 updates [#1221](https://github.com/duckduckgo/autoconsent/pull/1221) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 1

- [@dependabot[bot]](https://github.com/dependabot[bot])

---

# v14.74.0 (Wed Apr 22 2026)

#### 🚀 Enhancement

- Fix Sourcepoint opt-out on carwow.co.uk [#1318](https://github.com/duckduckgo/autoconsent/pull/1318) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.73.0 (Sat Apr 18 2026)

#### 🚀 Enhancement

- Remove redundant generated rules [#1227](https://github.com/duckduckgo/autoconsent/pull/1227) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.72.0 (Fri Apr 17 2026)

#### 🚀 Enhancement

- cookieconsent2: add fallback opt-out for sites without reject-all button [#1289](https://github.com/duckduckgo/autoconsent/pull/1289) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 📝 Documentation

- docs: improve Puppeteer integration guide [#1253](https://github.com/duckduckgo/autoconsent/pull/1253) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.71.0 (Tue Apr 14 2026)

#### 🚀 Enhancement

- fix: update rule selectors for goodmoodprints.com, supremecourt.uk, musicnotes.com, degussa-goldhandel.ch; add generic squarespace-cookie-banner and consentmo rules [#1248](https://github.com/duckduckgo/autoconsent/pull/1248) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Replace Didomi consent-o-matic rule with native autoconsent JSON rule [#1247](https://github.com/duckduckgo/autoconsent/pull/1247) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.27 to 7.0.28 [#1243](https://github.com/duckduckgo/autoconsent/pull/1243) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 📝 Documentation

- docs: add puppeteer tutorial [#1152](https://github.com/duckduckgo/autoconsent/pull/1152) ([@Kikobeats](https://github.com/Kikobeats) [@muodov](https://github.com/muodov))

#### 🧪 Tests

- Fix test runner to detect code-based rule changes and generated rules [#1204](https://github.com/duckduckgo/autoconsent/pull/1204) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Jose Francisco 'Kiko' Verdú Gambín ([@Kikobeats](https://github.com/Kikobeats))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.70.0 (Sat Apr 11 2026)

#### 🚀 Enhancement

- Add autoconsent rule for Gallup cookie banner [#1251](https://github.com/duckduckgo/autoconsent/pull/1251) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.69.0 (Thu Apr 09 2026)

#### 🚀 Enhancement

- fix(hm.com): detect iOS cookie popup and add US opt-out flow [#1250](https://github.com/duckduckgo/autoconsent/pull/1250) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 📝 Documentation

- Update docs and agent instructions [#1249](https://github.com/duckduckgo/autoconsent/pull/1249) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.68.0 (Wed Apr 08 2026)

#### 🚀 Enhancement

- fix(sparkasse): update immobilien.sparkasse.de rule for new CMP [#1246](https://github.com/duckduckgo/autoconsent/pull/1246) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Add generic elsevier-pure rule for Elsevier Pure research portal cookie popups [#1226](https://github.com/duckduckgo/autoconsent/pull/1226) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix generated rule for flysaa.com [#1225](https://github.com/duckduckgo/autoconsent/pull/1225) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix rule for fullertonhotels.com [#1224](https://github.com/duckduckgo/autoconsent/pull/1224) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Fix CMP detection regressions for 10 sites [#1245](https://github.com/duckduckgo/autoconsent/pull/1245) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Coverage data update [#1242](https://github.com/duckduckgo/autoconsent/pull/1242) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.67.0 (Tue Mar 31 2026)

#### 🚀 Enhancement

- Merge ensighten rules [#1124](https://github.com/duckduckgo/autoconsent/pull/1124) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Fix optIn in test extension and Playwright runner by using full rules [#1219](https://github.com/duckduckgo/autoconsent/pull/1219) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))
- Add CLAUDE.md as symlink to AGENTS.md [#1220](https://github.com/duckduckgo/autoconsent/pull/1220) ([@cursoragent](https://github.com/cursoragent) [@noisysocks](https://github.com/noisysocks))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))

---

# v14.66.0 (Sat Mar 28 2026)

#### 🚀 Enhancement

- Bump the adblocker group with 2 updates [#1099](https://github.com/duckduckgo/autoconsent/pull/1099) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Update EasyList Cookie to 3d7c4396813e269c757e5e9851d80b7b5db622a0 [#1216](https://github.com/duckduckgo/autoconsent/pull/1216) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Add more "reject" patterns [#1218](https://github.com/duckduckgo/autoconsent/pull/1218) ([@muodov](https://github.com/muodov))

#### 📝 Documentation

- Reorganize docs, add AGENTS.md [#1217](https://github.com/duckduckgo/autoconsent/pull/1217) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.65.0 (Fri Mar 27 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1197](https://github.com/duckduckgo/autoconsent/pull/1197) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Add unit tests for filterCMPs function [#1119](https://github.com/duckduckgo/autoconsent/pull/1119) ([@rafaelr-hub](https://github.com/rafaelr-hub) [@muodov](https://github.com/muodov) [@cursoragent](https://github.com/cursoragent) [@Ezhik-777](https://github.com/Ezhik-777))
- Update EasyList Cookie to 08eda0755105bfe87bbc927b86f9db0c1fb85de1 [#1209](https://github.com/duckduckgo/autoconsent/pull/1209) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1210](https://github.com/duckduckgo/autoconsent/pull/1210) ([@daxtheduck](https://github.com/daxtheduck))
- Theinfatuation.com cookie handling [#1198](https://github.com/duckduckgo/autoconsent/pull/1198) ([@cursoragent](https://github.com/cursoragent) [@muodov](https://github.com/muodov) [@sammacbeth](https://github.com/sammacbeth))
- Channel 4 cookie rule [#1195](https://github.com/duckduckgo/autoconsent/pull/1195) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.19 to 7.0.27 [#1213](https://github.com/duckduckgo/autoconsent/pull/1213) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### Authors: 8

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- [@rafaelr-hub](https://github.com/rafaelr-hub)
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Evgenij Eliseew ([@Ezhik-777](https://github.com/Ezhik-777))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.64.0 (Tue Mar 24 2026)

#### 🚀 Enhancement

- add a Spanish reject pattern [#1211](https://github.com/duckduckgo/autoconsent/pull/1211) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.63.0 (Sat Mar 21 2026)

#### 🚀 Enhancement

- Sirdata rule cookie handling [#1187](https://github.com/duckduckgo/autoconsent/pull/1187) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- cosmetic rule for schoolhouse.com [#1140](https://github.com/duckduckgo/autoconsent/pull/1140) ([@muodov](https://github.com/muodov) [@cursoragent](https://github.com/cursoragent))

#### Authors: 3

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.62.0 (Fri Mar 20 2026)

#### 🚀 Enhancement

- Add bandcamp.com cookie consent rule [#1200](https://github.com/duckduckgo/autoconsent/pull/1200) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.61.0 (Thu Mar 19 2026)

#### 🚀 Enhancement

- Speculative fix for TrustArc raciness. [#1193](https://github.com/duckduckgo/autoconsent/pull/1193) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))
- Prevent over-eager detection of ens-notify on british airways website [#1192](https://github.com/duckduckgo/autoconsent/pull/1192) ([@sammacbeth](https://github.com/sammacbeth))
- Copilot cookie popup rule [#1185](https://github.com/duckduckgo/autoconsent/pull/1185) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Update EasyList Cookie to e2be5efe435a2dedbf46563db3022a8344d833c6 [#1158](https://github.com/duckduckgo/autoconsent/pull/1158) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Sourcepoint US fixes [#1184](https://github.com/duckduckgo/autoconsent/pull/1184) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Handle OneTrust one-click reject [#1163](https://github.com/duckduckgo/autoconsent/pull/1163) ([@cursoragent](https://github.com/cursoragent) [@sammacbeth](https://github.com/sammacbeth))
- Bump the dev-dependencies group across 1 directory with 15 updates [#1206](https://github.com/duckduckgo/autoconsent/pull/1206) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- CSS patching rule steps [#1186](https://github.com/duckduckgo/autoconsent/pull/1186) ([@muodov](https://github.com/muodov) [@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- CI: filter platform subtasks in DDG release flow [#1159](https://github.com/duckduckgo/autoconsent/pull/1159) ([@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Cursor Agent ([@cursoragent](https://github.com/cursoragent))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.60.0 (Wed Mar 18 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1202](https://github.com/duckduckgo/autoconsent/pull/1202) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.59.0 (Wed Mar 11 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1188](https://github.com/duckduckgo/autoconsent/pull/1188) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.58.0 (Tue Mar 10 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1182](https://github.com/duckduckgo/autoconsent/pull/1182) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.57.0 (Sat Mar 07 2026)

#### 🚀 Enhancement

- Reverse consentmanager popup detection: visible elements first, then API [#1165](https://github.com/duckduckgo/autoconsent/pull/1165) ([@sammacbeth](https://github.com/sammacbeth))
- Add quick click path for cookiebot. [#1164](https://github.com/duckduckgo/autoconsent/pull/1164) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.56.0 (Thu Feb 26 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1157](https://github.com/duckduckgo/autoconsent/pull/1157) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.55.1 (Wed Feb 25 2026)

#### 🐛 Bug Fix

- Add CI workflow for updating DDG extensions [#1154](https://github.com/duckduckgo/autoconsent/pull/1154) ([@muodov](https://github.com/muodov))
- Revert "Bump tldts-experimental from 7.0.19 to 7.0.23" [#1156](https://github.com/duckduckgo/autoconsent/pull/1156) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.55.0 (Fri Feb 20 2026)

#### 🚀 Enhancement

- mitigate a race condition in tarteaucitron-deny [#1128](https://github.com/duckduckgo/autoconsent/pull/1128) ([@muodov](https://github.com/muodov))
- Update EasyList Cookie to e97cf92272b9a6706202c70878b168693d4bd0e8 [#1106](https://github.com/duckduckgo/autoconsent/pull/1106) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Prevent exceptions in tumblr rule [#1150](https://github.com/duckduckgo/autoconsent/pull/1150) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.19 to 7.0.23 [#1147](https://github.com/duckduckgo/autoconsent/pull/1147) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Fix: baden-wuerttemberg.de rule [#1155](https://github.com/duckduckgo/autoconsent/pull/1155) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.54.0 (Fri Feb 13 2026)

#### 🚀 Enhancement

- Generate and export Typescript definitions [#1151](https://github.com/duckduckgo/autoconsent/pull/1151) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.53.0 (Sat Feb 07 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1145](https://github.com/duckduckgo/autoconsent/pull/1145) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Re-generate test urls to fix a test regression [#1146](https://github.com/duckduckgo/autoconsent/pull/1146) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.52.0 (Fri Feb 06 2026)

#### 🚀 Enhancement

- [3 / 5] 🤖 Add autoconsent rules for 200 sites (7 need review) [#1131](https://github.com/duckduckgo/autoconsent/pull/1131) ([@daxtheduck](https://github.com/daxtheduck) [@noisysocks](https://github.com/noisysocks))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1142](https://github.com/duckduckgo/autoconsent/pull/1142) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1143](https://github.com/duckduckgo/autoconsent/pull/1143) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))

---

# v14.51.0 (Tue Jan 27 2026)

#### 🚀 Enhancement

- multi-click canva rule [#1126](https://github.com/duckduckgo/autoconsent/pull/1126) ([@muodov](https://github.com/muodov))
- add rule for raspberrypi.com [#1127](https://github.com/duckduckgo/autoconsent/pull/1127) ([@muodov](https://github.com/muodov))
- Fix false positive on x [#1125](https://github.com/duckduckgo/autoconsent/pull/1125) ([@muodov](https://github.com/muodov))
- Sirdata multi-click [#1123](https://github.com/duckduckgo/autoconsent/pull/1123) ([@muodov](https://github.com/muodov))
- Add  rule for chatgpt [#1122](https://github.com/duckduckgo/autoconsent/pull/1122) ([@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1138](https://github.com/duckduckgo/autoconsent/pull/1138) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1137](https://github.com/duckduckgo/autoconsent/pull/1137) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1136](https://github.com/duckduckgo/autoconsent/pull/1136) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1139](https://github.com/duckduckgo/autoconsent/pull/1139) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.50.1 (Sat Jan 17 2026)

#### 🐛 Bug Fix

- Coverage data update [#1134](https://github.com/duckduckgo/autoconsent/pull/1134) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.50.0 (Fri Jan 16 2026)

#### 🚀 Enhancement

- [2 / 5] 🤖 Add autoconsent rules for 200 sites (11 need review) [#1130](https://github.com/duckduckgo/autoconsent/pull/1130) ([@daxtheduck](https://github.com/daxtheduck) [@noisysocks](https://github.com/noisysocks))
- [1 / 5] 🤖 Add autoconsent rules for 200 sites (9 need review) [#1129](https://github.com/duckduckgo/autoconsent/pull/1129) ([@daxtheduck](https://github.com/daxtheduck) [@noisysocks](https://github.com/noisysocks))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))

---

# v14.49.0 (Tue Jan 13 2026)

#### 🚀 Enhancement

- Export filterCompactRules from main module [#1120](https://github.com/duckduckgo/autoconsent/pull/1120) ([@rafaelr-hub](https://github.com/rafaelr-hub) [@Ezhik-777](https://github.com/Ezhik-777))

#### Authors: 2

- [@rafaelr-hub](https://github.com/rafaelr-hub)
- Evgenij Eliseew ([@Ezhik-777](https://github.com/Ezhik-777))

---

# v14.48.0 (Sat Jan 10 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1121](https://github.com/duckduckgo/autoconsent/pull/1121) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.47.0 (Thu Jan 08 2026)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1116](https://github.com/duckduckgo/autoconsent/pull/1116) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1115](https://github.com/duckduckgo/autoconsent/pull/1115) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1114](https://github.com/duckduckgo/autoconsent/pull/1114) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1118](https://github.com/duckduckgo/autoconsent/pull/1118) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Coverage data update [#1105](https://github.com/duckduckgo/autoconsent/pull/1105) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.46.0 (Wed Dec 24 2025)

#### 🚀 Enhancement

- Fix reddit rule [#1112](https://github.com/duckduckgo/autoconsent/pull/1112) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.45.0 (Tue Dec 23 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (1 need review) [#1109](https://github.com/duckduckgo/autoconsent/pull/1109) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1110](https://github.com/duckduckgo/autoconsent/pull/1110) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.44.0 (Thu Dec 18 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1107](https://github.com/duckduckgo/autoconsent/pull/1107) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for finimize.com [#1108](https://github.com/duckduckgo/autoconsent/pull/1108) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.43.0 (Tue Dec 09 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1097](https://github.com/duckduckgo/autoconsent/pull/1097) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.42.0 (Sat Dec 06 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 22991206f866d0ce43d4e342b1ccb0a81dd3a312 [#1048](https://github.com/duckduckgo/autoconsent/pull/1048) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1096](https://github.com/duckduckgo/autoconsent/pull/1096) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 3

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.41.0 (Fri Dec 05 2025)

#### 🚀 Enhancement

- Support shadowDOM version of axeptio [#837](https://github.com/duckduckgo/autoconsent/pull/837) ([@muodov](https://github.com/muodov))
- Fix pornhub rule for US [#1095](https://github.com/duckduckgo/autoconsent/pull/1095) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.40.0 (Thu Dec 04 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1094](https://github.com/duckduckgo/autoconsent/pull/1094) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1083](https://github.com/duckduckgo/autoconsent/pull/1083) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1082](https://github.com/duckduckgo/autoconsent/pull/1082) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Bump the dev-dependencies group across 1 directory with 5 updates [#1093](https://github.com/duckduckgo/autoconsent/pull/1093) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.18 to 7.0.19 [#1091](https://github.com/duckduckgo/autoconsent/pull/1091) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the adblocker group with 2 updates [#1078](https://github.com/duckduckgo/autoconsent/pull/1078) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.39.0 (Tue Dec 02 2025)

#### 🚀 Enhancement

- Add heuristic reject mode [#1044](https://github.com/duckduckgo/autoconsent/pull/1044) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.38.0 (Thu Nov 27 2025)

#### 🚀 Enhancement

- Add tests for if statements in rules. [#1071](https://github.com/duckduckgo/autoconsent/pull/1071) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.37.1 (Fri Nov 21 2025)

#### 🐛 Bug Fix

- Explicitly set write permission in the release job [#1089](https://github.com/duckduckgo/autoconsent/pull/1089) ([@muodov](https://github.com/muodov))
- Fix github release workflow [#1088](https://github.com/duckduckgo/autoconsent/pull/1088) ([@muodov](https://github.com/muodov))
- Fix popup detection on amazon.com [#1087](https://github.com/duckduckgo/autoconsent/pull/1087) ([@muodov](https://github.com/muodov))
- Use trusted publishers for npm release [#1086](https://github.com/duckduckgo/autoconsent/pull/1086) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.37.0 (Wed Nov 19 2025)

#### 🚀 Enhancement

- Bump the dev-dependencies group across 1 directory with 8 updates [#1085](https://github.com/duckduckgo/autoconsent/pull/1085) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Use MV3 for Firefox extension [#1080](https://github.com/duckduckgo/autoconsent/pull/1080) ([@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.17 to 7.0.18 [#1084](https://github.com/duckduckgo/autoconsent/pull/1084) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.36.0 (Thu Nov 06 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1079](https://github.com/duckduckgo/autoconsent/pull/1079) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.35.0 (Sat Nov 01 2025)

#### 🚀 Enhancement

- Bump the dev-dependencies group with 3 updates [#1049](https://github.com/duckduckgo/autoconsent/pull/1049) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump the adblocker group with 2 updates [#927](https://github.com/duckduckgo/autoconsent/pull/927) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.34.1 (Thu Oct 30 2025)

#### 🐛 Bug Fix

- Fix evaluateRuleStep [#1070](https://github.com/duckduckgo/autoconsent/pull/1070) ([@chrmod](https://github.com/chrmod))

#### Authors: 1

- Krzysztof Modras ([@chrmod](https://github.com/chrmod))

---

# v14.34.0 (Tue Oct 28 2025)

#### 🚀 Enhancement

- Optimize heuristics [#1069](https://github.com/duckduckgo/autoconsent/pull/1069) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.33.2 (Sat Oct 25 2025)

#### ⚠️ Pushed to `main`

- Fix asana platform tasks ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.33.1 (Fri Oct 24 2025)

#### 🐛 Bug Fix

- Index compact rules for faster filtering [#1035](https://github.com/duckduckgo/autoconsent/pull/1035) ([@sammacbeth](https://github.com/sammacbeth))

#### ⚠️ Pushed to `main`

- Add package-lock.json to release workflow paths ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.33.0 (Thu Oct 23 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1047](https://github.com/duckduckgo/autoconsent/pull/1047) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- Update EasyList Cookie to 1667026bc3fd895fdb107ab947615e657a975531 [#931](https://github.com/duckduckgo/autoconsent/pull/931) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1046](https://github.com/duckduckgo/autoconsent/pull/1046) ([@daxtheduck](https://github.com/daxtheduck))
- Report the number of clicks and total opt-out time [#1039](https://github.com/duckduckgo/autoconsent/pull/1039) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump the dev-dependencies group across 1 directory with 8 updates [#1045](https://github.com/duckduckgo/autoconsent/pull/1045) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Bump tldts-experimental from 7.0.15 to 7.0.17 [#1040](https://github.com/duckduckgo/autoconsent/pull/1040) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.32.1 (Wed Oct 22 2025)

#### ⚠️ Pushed to `main`

- Add package.json to paths in ddg-release workflow ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.32.0 (Tue Oct 21 2025)

#### 🚀 Enhancement

- Add rule for real-cookie-banner [#1038](https://github.com/duckduckgo/autoconsent/pull/1038) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Remove cookie-notice and notice-cookie cosmetic rules [#1043](https://github.com/duckduckgo/autoconsent/pull/1043) ([@sammacbeth](https://github.com/sammacbeth))
- Fix webextension in Safari/Webkit [#1042](https://github.com/duckduckgo/autoconsent/pull/1042) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.31.0 (Tue Oct 14 2025)

#### 🚀 Enhancement

- [1 / 4] 🤖 Add autoconsent rules for 200 sites (7 need review) [#1018](https://github.com/duckduckgo/autoconsent/pull/1018) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#1023](https://github.com/duckduckgo/autoconsent/pull/1023) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1037](https://github.com/duckduckgo/autoconsent/pull/1037) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1036](https://github.com/duckduckgo/autoconsent/pull/1036) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.30.0 (Tue Oct 07 2025)

#### 🚀 Enhancement

- Fix an exception in text extension [#1024](https://github.com/duckduckgo/autoconsent/pull/1024) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Coverage data update [#1022](https://github.com/duckduckgo/autoconsent/pull/1022) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.29.0 (Fri Oct 03 2025)

#### 🚀 Enhancement

- Deduplicate autogenerated rules [#1016](https://github.com/duckduckgo/autoconsent/pull/1016) ([@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1017](https://github.com/duckduckgo/autoconsent/pull/1017) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.28.1 (Thu Oct 02 2025)

#### 🐛 Bug Fix

- Handle alternative reject text on substack sites [#1008](https://github.com/duckduckgo/autoconsent/pull/1008) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.28.0 (Wed Oct 01 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1012](https://github.com/duckduckgo/autoconsent/pull/1012) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.27.0 (Sat Sep 27 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1011](https://github.com/duckduckgo/autoconsent/pull/1011) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1010](https://github.com/duckduckgo/autoconsent/pull/1010) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1009](https://github.com/duckduckgo/autoconsent/pull/1009) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1007](https://github.com/duckduckgo/autoconsent/pull/1007) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1006](https://github.com/duckduckgo/autoconsent/pull/1006) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1005](https://github.com/duckduckgo/autoconsent/pull/1005) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1004](https://github.com/duckduckgo/autoconsent/pull/1004) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1003](https://github.com/duckduckgo/autoconsent/pull/1003) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1002](https://github.com/duckduckgo/autoconsent/pull/1002) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#1001](https://github.com/duckduckgo/autoconsent/pull/1001) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#1000](https://github.com/duckduckgo/autoconsent/pull/1000) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#999](https://github.com/duckduckgo/autoconsent/pull/999) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#997](https://github.com/duckduckgo/autoconsent/pull/997) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#996](https://github.com/duckduckgo/autoconsent/pull/996) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#995](https://github.com/duckduckgo/autoconsent/pull/995) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#994](https://github.com/duckduckgo/autoconsent/pull/994) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#993](https://github.com/duckduckgo/autoconsent/pull/993) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.26.0 (Fri Sep 26 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#992](https://github.com/duckduckgo/autoconsent/pull/992) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#991](https://github.com/duckduckgo/autoconsent/pull/991) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#990](https://github.com/duckduckgo/autoconsent/pull/990) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#988](https://github.com/duckduckgo/autoconsent/pull/988) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#987](https://github.com/duckduckgo/autoconsent/pull/987) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#986](https://github.com/duckduckgo/autoconsent/pull/986) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#985](https://github.com/duckduckgo/autoconsent/pull/985) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#984](https://github.com/duckduckgo/autoconsent/pull/984) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#983](https://github.com/duckduckgo/autoconsent/pull/983) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#982](https://github.com/duckduckgo/autoconsent/pull/982) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#981](https://github.com/duckduckgo/autoconsent/pull/981) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#980](https://github.com/duckduckgo/autoconsent/pull/980) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#979](https://github.com/duckduckgo/autoconsent/pull/979) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#978](https://github.com/duckduckgo/autoconsent/pull/978) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 2 sites (0 need review) [#976](https://github.com/duckduckgo/autoconsent/pull/976) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#975](https://github.com/duckduckgo/autoconsent/pull/975) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#974](https://github.com/duckduckgo/autoconsent/pull/974) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#973](https://github.com/duckduckgo/autoconsent/pull/973) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#972](https://github.com/duckduckgo/autoconsent/pull/972) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#971](https://github.com/duckduckgo/autoconsent/pull/971) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#970](https://github.com/duckduckgo/autoconsent/pull/970) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#969](https://github.com/duckduckgo/autoconsent/pull/969) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#968](https://github.com/duckduckgo/autoconsent/pull/968) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#967](https://github.com/duckduckgo/autoconsent/pull/967) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#966](https://github.com/duckduckgo/autoconsent/pull/966) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Coverage data update [#948](https://github.com/duckduckgo/autoconsent/pull/948) ([@daxtheduck](https://github.com/daxtheduck))
- Bump the dev-dependencies group across 1 directory with 6 updates [#951](https://github.com/duckduckgo/autoconsent/pull/951) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump tldts-experimental from 7.0.11 to 7.0.15 [#950](https://github.com/duckduckgo/autoconsent/pull/950) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.25.0 (Thu Sep 25 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#965](https://github.com/duckduckgo/autoconsent/pull/965) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#964](https://github.com/duckduckgo/autoconsent/pull/964) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#963](https://github.com/duckduckgo/autoconsent/pull/963) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.24.0 (Wed Sep 24 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#962](https://github.com/duckduckgo/autoconsent/pull/962) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#961](https://github.com/duckduckgo/autoconsent/pull/961) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#960](https://github.com/duckduckgo/autoconsent/pull/960) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#959](https://github.com/duckduckgo/autoconsent/pull/959) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 2 sites (1 need review) [#957](https://github.com/duckduckgo/autoconsent/pull/957) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#958](https://github.com/duckduckgo/autoconsent/pull/958) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#956](https://github.com/duckduckgo/autoconsent/pull/956) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#954](https://github.com/duckduckgo/autoconsent/pull/954) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#953](https://github.com/duckduckgo/autoconsent/pull/953) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#952](https://github.com/duckduckgo/autoconsent/pull/952) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#949](https://github.com/duckduckgo/autoconsent/pull/949) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#947](https://github.com/duckduckgo/autoconsent/pull/947) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.23.0 (Tue Sep 23 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#946](https://github.com/duckduckgo/autoconsent/pull/946) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#942](https://github.com/duckduckgo/autoconsent/pull/942) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#944](https://github.com/duckduckgo/autoconsent/pull/944) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (1 need review) [#943](https://github.com/duckduckgo/autoconsent/pull/943) ([@daxtheduck](https://github.com/daxtheduck))
- Better tree-shaking of adblocker library [#939](https://github.com/duckduckgo/autoconsent/pull/939) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Update iOS release flow to use top-level package.json only. [#941](https://github.com/duckduckgo/autoconsent/pull/941) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.22.0 (Sat Sep 20 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#940](https://github.com/duckduckgo/autoconsent/pull/940) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.21.0 (Fri Sep 19 2025)

#### 🚀 Enhancement

- Cleanup obsolete site-specific cosmetic rules [#937](https://github.com/duckduckgo/autoconsent/pull/937) ([@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 need review) [#932](https://github.com/duckduckgo/autoconsent/pull/932) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Fix: Respect the configuration for logging [#933](https://github.com/duckduckgo/autoconsent/pull/933) ([@chrmod](https://github.com/chrmod))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Krzysztof Modras ([@chrmod](https://github.com/chrmod))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.20.0 (Thu Sep 04 2025)

#### 🚀 Enhancement

- Expand web.de rule to gmx.net [#925](https://github.com/duckduckgo/autoconsent/pull/925) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.19.0 (Wed Sep 03 2025)

#### 🚀 Enhancement

- Add heuristic patterns for NL,FR,DE [#930](https://github.com/duckduckgo/autoconsent/pull/930) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.18.0 (Fri Aug 29 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#929](https://github.com/duckduckgo/autoconsent/pull/929) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 1

- Dax ([@daxtheduck](https://github.com/daxtheduck))

---

# v14.17.0 (Wed Aug 27 2025)

#### 🚀 Enhancement

- Add rule for ah.nl [#919](https://github.com/duckduckgo/autoconsent/pull/919) ([@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- Bump the dev-dependencies group with 3 updates [#924](https://github.com/duckduckgo/autoconsent/pull/924) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- 🤖 Add autoconsent rules for 2 sites (0 requiring review) [#882](https://github.com/duckduckgo/autoconsent/pull/882) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.16.0 (Tue Aug 26 2025)

#### 🚀 Enhancement

- 🤖 Add autoconsent rules for 1 sites (0 need review) [#921](https://github.com/duckduckgo/autoconsent/pull/921) ([@daxtheduck](https://github.com/daxtheduck))
- Update EasyList Cookie to d0018b618e733641797d796649354c05c9278edb [#900](https://github.com/duckduckgo/autoconsent/pull/900) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Use reject-all button on iubenda form. [#911](https://github.com/duckduckgo/autoconsent/pull/911) ([@sammacbeth](https://github.com/sammacbeth))
- Fix non-US paypal opt-out. [#913](https://github.com/duckduckgo/autoconsent/pull/913) ([@sammacbeth](https://github.com/sammacbeth))
- Clean duplicated coinbase.com rules [#915](https://github.com/duckduckgo/autoconsent/pull/915) ([@sammacbeth](https://github.com/sammacbeth))
- Handle some alternative variants of the tarteaucitron popup [#916](https://github.com/duckduckgo/autoconsent/pull/916) ([@sammacbeth](https://github.com/sammacbeth))
- Add substack rule [#917](https://github.com/duckduckgo/autoconsent/pull/917) ([@sammacbeth](https://github.com/sammacbeth))
- Use one click opt-out on kleinanzeigen.de [#918](https://github.com/duckduckgo/autoconsent/pull/918) ([@sammacbeth](https://github.com/sammacbeth))
- Limit webflow detection to when popup is visible. [#920](https://github.com/duckduckgo/autoconsent/pull/920) ([@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#904](https://github.com/duckduckgo/autoconsent/pull/904) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#905](https://github.com/duckduckgo/autoconsent/pull/905) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.15.0 (Sat Aug 23 2025)

#### 🚀 Enhancement

- Clean duplicated asus.com rules [#914](https://github.com/duckduckgo/autoconsent/pull/914) ([@sammacbeth](https://github.com/sammacbeth))
- Run heuristic detection also when site-specific rules apply. [#894](https://github.com/duckduckgo/autoconsent/pull/894) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.14.1 (Fri Aug 22 2025)

#### 🐛 Bug Fix

- Add fast-path to quantcast rule when there is a simple reject button [#912](https://github.com/duckduckgo/autoconsent/pull/912) ([@sammacbeth](https://github.com/sammacbeth))
- Remove comments from encoded rule steps [#908](https://github.com/duckduckgo/autoconsent/pull/908) ([@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Post a PR comment with links for review [#899](https://github.com/duckduckgo/autoconsent/pull/899) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.14.0 (Wed Aug 20 2025)

#### 🚀 Enhancement

- Bump the dev-dependencies group with 4 updates [#909](https://github.com/duckduckgo/autoconsent/pull/909) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Prevent release if the last commit has [ci skip] (i.e. is is a release commit). [#907](https://github.com/duckduckgo/autoconsent/pull/907) ([@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#906](https://github.com/duckduckgo/autoconsent/pull/906) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#903](https://github.com/duckduckgo/autoconsent/pull/903) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#902](https://github.com/duckduckgo/autoconsent/pull/902) ([@daxtheduck](https://github.com/daxtheduck))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#901](https://github.com/duckduckgo/autoconsent/pull/901) ([@daxtheduck](https://github.com/daxtheduck))

#### ⚠️ Pushed to `main`

- disable nightly releases ([@muodov](https://github.com/muodov))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.13.1 (Fri Aug 15 2025)



---

# v14.13.0 (Thu Aug 14 2025)

#### 🚀 Enhancement

- Bump the dev-dependencies group across 1 directory with 4 updates [#879](https://github.com/duckduckgo/autoconsent/pull/879) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- [8 / 8] 🤖 Add autoconsent rules for 45 sites (5 requiring review) [#892](https://github.com/duckduckgo/autoconsent/pull/892) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [7 / 8] 🤖 Add autoconsent rules for 300 sites (4 requiring review) [#891](https://github.com/duckduckgo/autoconsent/pull/891) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [6 / 8] 🤖 Add autoconsent rules for 300 sites (3 requiring review) [#890](https://github.com/duckduckgo/autoconsent/pull/890) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [5 / 8] 🤖 Add autoconsent rules for 300 sites (5 requiring review) [#889](https://github.com/duckduckgo/autoconsent/pull/889) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [4 / 8] 🤖 Add autoconsent rules for 300 sites (6 requiring review) [#888](https://github.com/duckduckgo/autoconsent/pull/888) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [3 / 8] 🤖 Add autoconsent rules for 300 sites (8 requiring review) [#887](https://github.com/duckduckgo/autoconsent/pull/887) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [2 / 8] 🤖 Add autoconsent rules for 300 sites (23 requiring review) [#886](https://github.com/duckduckgo/autoconsent/pull/886) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))
- [1 / 8] 🤖 Add autoconsent rules for 300 sites (5 requiring review) [#885](https://github.com/duckduckgo/autoconsent/pull/885) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.10 to 7.0.11 [#878](https://github.com/duckduckgo/autoconsent/pull/878) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Coverage data update [#868](https://github.com/duckduckgo/autoconsent/pull/868) ([@daxtheduck](https://github.com/daxtheduck))
- Ensure release npm version bump doesn't clear other deps [#897](https://github.com/duckduckgo/autoconsent/pull/897) ([@sammacbeth](https://github.com/sammacbeth))
- Run releases nightly [#893](https://github.com/duckduckgo/autoconsent/pull/893) ([@sammacbeth](https://github.com/sammacbeth))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#875](https://github.com/duckduckgo/autoconsent/pull/875) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- [test] Add autoconsent rules for 2 sites (0 requiring review) [#859](https://github.com/duckduckgo/autoconsent/pull/859) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### ⚠️ Pushed to `main`

- Simple task notes update ([@sammacbeth](https://github.com/sammacbeth))
- Set RELEASE_TASK_URL env for release job ([@sammacbeth](https://github.com/sammacbeth))
- Pass release information to release task creation ([@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Fix reporting of test results to github [#898](https://github.com/duckduckgo/autoconsent/pull/898) ([@sammacbeth](https://github.com/sammacbeth))
- Playwright test output [#896](https://github.com/duckduckgo/autoconsent/pull/896) ([@muodov](https://github.com/muodov))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.12.0 (Wed Aug 13 2025)

#### 🚀 Enhancement

- [test] Add autoconsent rules for 1 sites (0 requiring review) [#873](https://github.com/duckduckgo/autoconsent/pull/873) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Release automation update [#880](https://github.com/duckduckgo/autoconsent/pull/880) ([@sammacbeth](https://github.com/sammacbeth))
- Fix playwright tests [#877](https://github.com/duckduckgo/autoconsent/pull/877) ([@muodov](https://github.com/muodov))
- 🤖 Add autoconsent rules for 1 sites (0 requiring review) [#874](https://github.com/duckduckgo/autoconsent/pull/874) ([@daxtheduck](https://github.com/daxtheduck))

#### ⚠️ Pushed to `main`

- Temp disable release tag requirement ([@sammacbeth](https://github.com/sammacbeth))
- Set Dax's credentials for releases ([@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Improve playwright tests [#852](https://github.com/duckduckgo/autoconsent/pull/852) ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.11.0 (Wed Aug 06 2025)

#### 🚀 Enhancement

- Add a flag to mark generated rules requiring review [#858](https://github.com/duckduckgo/autoconsent/pull/858) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.10.1 (Fri Aug 01 2025)

#### 🐛 Bug Fix

- Fix on1.com rule [#851](https://github.com/duckduckgo/autoconsent/pull/851) ([@sammacbeth](https://github.com/sammacbeth))
- [test] Add autoconsent rules for https://epoch.ai/ [#850](https://github.com/duckduckgo/autoconsent/pull/850) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Coverage data update [#842](https://github.com/duckduckgo/autoconsent/pull/842) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 2

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.10.0 (Fri Jul 25 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to c620f1f1950adc8d8f709d80f60593ad8cb59ec3 [#848](https://github.com/duckduckgo/autoconsent/pull/848) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump the dev-dependencies group with 5 updates [#839](https://github.com/duckduckgo/autoconsent/pull/839) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add rule for shein.com [#844](https://github.com/duckduckgo/autoconsent/pull/844) ([@muodov](https://github.com/muodov))
- [test] Add autoconsent rules for https://arthurbanana.com/arthur-banana/ [#846](https://github.com/duckduckgo/autoconsent/pull/846) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Bump the adblocker group with 2 updates [#838](https://github.com/duckduckgo/autoconsent/pull/838) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Fix rule for nos.nl [#847](https://github.com/duckduckgo/autoconsent/pull/847) ([@muodov](https://github.com/muodov))
- extend google-standalone to youtube [#845](https://github.com/duckduckgo/autoconsent/pull/845) ([@muodov](https://github.com/muodov))
- expand imdb rule to the mobile site [#843](https://github.com/duckduckgo/autoconsent/pull/843) ([@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.9.0 (Wed Jul 23 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to e7935b07845c1e76822103bcbf0676a3a147d67c [#836](https://github.com/duckduckgo/autoconsent/pull/836) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Add rule for app.discuss.io [#833](https://github.com/duckduckgo/autoconsent/pull/833) ([@muodov](https://github.com/muodov))
- Add autoconsent rules for 1 sites [#834](https://github.com/duckduckgo/autoconsent/pull/834) ([@daxtheduck](https://github.com/daxtheduck))

#### 🐛 Bug Fix

- Cookie Information Banner: only hide if banner is actually left open [#840](https://github.com/duckduckgo/autoconsent/pull/840) ([@sammacbeth](https://github.com/sammacbeth))
- Fix the facebook rule [#805](https://github.com/duckduckgo/autoconsent/pull/805) ([@muodov](https://github.com/muodov))

#### Authors: 4

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.8.0 (Tue Jul 15 2025)

#### 🚀 Enhancement

- Bump the adblocker group with 2 updates [#832](https://github.com/duckduckgo/autoconsent/pull/832) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add autoconsent rules for 158 sites [#821](https://github.com/duckduckgo/autoconsent/pull/821) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Minimize the compact rules diff [#828](https://github.com/duckduckgo/autoconsent/pull/828) ([@muodov](https://github.com/muodov))

#### ⚠️ Pushed to `main`

- Group ghostery updates in a single PR ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.7.0 (Tue Jul 15 2025)

#### 🚀 Enhancement

- Support reject button in moove [#825](https://github.com/duckduckgo/autoconsent/pull/825) ([@muodov](https://github.com/muodov))
- Fix outdated rules [#827](https://github.com/duckduckgo/autoconsent/pull/827) ([@muodov](https://github.com/muodov))
- Add rule for cloudflare's CMP [#824](https://github.com/duckduckgo/autoconsent/pull/824) ([@muodov](https://github.com/muodov))
- Update EasyList Cookie to f1abae853dc0a78b829121feef19ca8cd30e031d [#815](https://github.com/duckduckgo/autoconsent/pull/815) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.9 to 7.0.10 [#811](https://github.com/duckduckgo/autoconsent/pull/811) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group across 1 directory with 7 updates [#830](https://github.com/duckduckgo/autoconsent/pull/830) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Coverage data update [#820](https://github.com/duckduckgo/autoconsent/pull/820) ([@daxtheduck](https://github.com/daxtheduck))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.6.0 (Mon Jul 14 2025)

#### 🚀 Enhancement

- Fix some outdated rules [#826](https://github.com/duckduckgo/autoconsent/pull/826) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Expand plos rule to cover journals.plos.org [#823](https://github.com/duckduckgo/autoconsent/pull/823) ([@muodov](https://github.com/muodov))
- expand existing bbc rule to another dubdomains [#822](https://github.com/duckduckgo/autoconsent/pull/822) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.5.1 (Fri Jul 11 2025)

#### 🐛 Bug Fix

- Make itopvpn.com rule site-specific. [#816](https://github.com/duckduckgo/autoconsent/pull/816) ([@sammacbeth](https://github.com/sammacbeth))
- Handle fides alternative without a top-level reject all button. [#817](https://github.com/duckduckgo/autoconsent/pull/817) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.5.0 (Wed Jul 02 2025)

#### 🚀 Enhancement

- Bump the dev-dependencies group across 1 directory with 8 updates [#809](https://github.com/duckduckgo/autoconsent/pull/809) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Fix gov.uk rule [#803](https://github.com/duckduckgo/autoconsent/pull/803) ([@muodov](https://github.com/muodov))
- Bump tldts-experimental from 7.0.8 to 7.0.9 [#800](https://github.com/duckduckgo/autoconsent/pull/800) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v14.4.0 (Wed Jul 02 2025)

#### 🚀 Enhancement

- [test] Add autoconsent rules for 69 sites [#802](https://github.com/duckduckgo/autoconsent/pull/802) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov) [@sammacbeth](https://github.com/sammacbeth))
- Expand the airfrance rule [#804](https://github.com/duckduckgo/autoconsent/pull/804) ([@muodov](https://github.com/muodov))
- Toggle for generated rules [#807](https://github.com/duckduckgo/autoconsent/pull/807) ([@muodov](https://github.com/muodov))
- Process compact rules lazily [#764](https://github.com/duckduckgo/autoconsent/pull/764) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Coverage data update [#801](https://github.com/duckduckgo/autoconsent/pull/801) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#795](https://github.com/duckduckgo/autoconsent/pull/795) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.3.0 (Tue Jun 24 2025)

#### 🚀 Enhancement

- Support generated rules [#793](https://github.com/duckduckgo/autoconsent/pull/793) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Add generated autoconsent rules from latest crawl [#796](https://github.com/duckduckgo/autoconsent/pull/796) ([@daxtheduck](https://github.com/daxtheduck) [@muodov](https://github.com/muodov) [@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#791](https://github.com/duckduckgo/autoconsent/pull/791) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.2.0 (Wed Jun 18 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 83f2073ea4b9c66c3c6b1b9034f2164034b1a515 [#782](https://github.com/duckduckgo/autoconsent/pull/782) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Remove 'hide' step from eu-cookie-compliance-banner [#784](https://github.com/duckduckgo/autoconsent/pull/784) ([@noisysocks](https://github.com/noisysocks))
- Update cookie-law-info rule to hide .cli-popup-overlay [#785](https://github.com/duckduckgo/autoconsent/pull/785) ([@noisysocks](https://github.com/noisysocks))

#### Authors: 3

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.1.0 (Fri Jun 06 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 9fba285e18d0dc14f2ee64142b56e76a59b58649 [#777](https://github.com/duckduckgo/autoconsent/pull/777) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Visual test mode [#756](https://github.com/duckduckgo/autoconsent/pull/756) ([@muodov](https://github.com/muodov))
- Bump @ghostery/adblocker-content from 2.5.2 to 2.6.1 [#754](https://github.com/duckduckgo/autoconsent/pull/754) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Bump @ghostery/adblocker from 2.5.2 to 2.6.1 [#753](https://github.com/duckduckgo/autoconsent/pull/753) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Bump the dev-dependencies group across 1 directory with 7 updates [#763](https://github.com/duckduckgo/autoconsent/pull/763) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Add cookiehub CMP [#778](https://github.com/duckduckgo/autoconsent/pull/778) ([@noisysocks](https://github.com/noisysocks))
- Update EasyList Cookie to 0b4c698c6cf070415d7dcda1b8eabe9d6cb5fa99 [#752](https://github.com/duckduckgo/autoconsent/pull/752) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Bump tldts-experimental from 7.0.7 to 7.0.8 [#762](https://github.com/duckduckgo/autoconsent/pull/762) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump node in CI to LTS. [#761](https://github.com/duckduckgo/autoconsent/pull/761) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v14.0.1 (Mon Jun 02 2025)

#### 🐛 Bug Fix

- Add support for non-'reject-all' version of the termsfeed popup. [#750](https://github.com/duckduckgo/autoconsent/pull/750) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))
- CI: Fix release PR to privacy config repo [#751](https://github.com/duckduckgo/autoconsent/pull/751) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v13.0.0 (Tue May 20 2025)

#### 💥 Breaking Change

- Compact rule format [#743](https://github.com/duckduckgo/autoconsent/pull/743) ([@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- CI: Release hook to update privacy-config repo. [#748](https://github.com/duckduckgo/autoconsent/pull/748) ([@sammacbeth](https://github.com/sammacbeth))
- Disable auto release to native apps [#747](https://github.com/duckduckgo/autoconsent/pull/747) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.20.1 (Fri May 16 2025)

#### 🐛 Bug Fix

- Fix onetrust rule [#746](https://github.com/duckduckgo/autoconsent/pull/746) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v12.20.0 (Fri May 16 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 2f58b73d955695278fb506b785926f67ee2785f9 [#745](https://github.com/duckduckgo/autoconsent/pull/745) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump the dev-dependencies group across 1 directory with 6 updates [#739](https://github.com/duckduckgo/autoconsent/pull/739) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add support for FastCMP and iframe piercing [#744](https://github.com/duckduckgo/autoconsent/pull/744) ([@muodov](https://github.com/muodov))
- Update EasyList Cookie to eed61600bcc040dd99171437652da1884d43dfcb [#737](https://github.com/duckduckgo/autoconsent/pull/737) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Bump @ghostery/adblocker from 2.5.1 to 2.5.2 [#732](https://github.com/duckduckgo/autoconsent/pull/732) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker-content from 2.5.1 to 2.5.2 [#733](https://github.com/duckduckgo/autoconsent/pull/733) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump tldts-experimental from 7.0.4 to 7.0.7 [#740](https://github.com/duckduckgo/autoconsent/pull/740) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Prevent OneTrust from being detected as site-specific [#738](https://github.com/duckduckgo/autoconsent/pull/738) ([@muodov](https://github.com/muodov))
- Fix: Mutation observer race condition during rule detection [#741](https://github.com/duckduckgo/autoconsent/pull/741) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.19.0 (Wed May 07 2025)

#### 🚀 Enhancement

- Bump tldts-experimental from 6.1.85 to 7.0.4 [#728](https://github.com/duckduckgo/autoconsent/pull/728) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group across 1 directory with 7 updates [#729](https://github.com/duckduckgo/autoconsent/pull/729) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Fix: Exclude rules from detection if they have a urlPattern and it does not match. [#736](https://github.com/duckduckgo/autoconsent/pull/736) ([@sammacbeth](https://github.com/sammacbeth))
- Make detection logs toggleable [#730](https://github.com/duckduckgo/autoconsent/pull/730) ([@muodov](https://github.com/muodov))
- Bump action-asana-sync to v11 [#731](https://github.com/duckduckgo/autoconsent/pull/731) ([@sammacbeth](https://github.com/sammacbeth))
- Bump @ghostery/adblocker-content from 2.5.0 to 2.5.1 [#725](https://github.com/duckduckgo/autoconsent/pull/725) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker from 2.5.0 to 2.5.1 [#724](https://github.com/duckduckgo/autoconsent/pull/724) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.18.0 (Tue Apr 29 2025)

#### 🚀 Enhancement

- Delay reruns of the detectCmp phase until there is a dom mutation. [#721](https://github.com/duckduckgo/autoconsent/pull/721) ([@sammacbeth](https://github.com/sammacbeth))
- Prioritize checking of site-specific rules in detection phase. [#720](https://github.com/duckduckgo/autoconsent/pull/720) ([@sammacbeth](https://github.com/sammacbeth))
- Run detection phase sequentially per CMP. [#719](https://github.com/duckduckgo/autoconsent/pull/719) ([@sammacbeth](https://github.com/sammacbeth))
- Fix rule for openai [#723](https://github.com/duckduckgo/autoconsent/pull/723) ([@muodov](https://github.com/muodov))
- Update EasyList Cookie to 39338825841d682f464b10b174ea835000e30c0f [#722](https://github.com/duckduckgo/autoconsent/pull/722) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Only process Asana tasks when PR contains task URL [#718](https://github.com/duckduckgo/autoconsent/pull/718) ([@noisysocks](https://github.com/noisysocks))

#### Authors: 4

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.17.0 (Mon Apr 14 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to e1d6329233498d8cb5a5fe473e516475ee3da6e8 [#713](https://github.com/duckduckgo/autoconsent/pull/713) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump the dev-dependencies group across 1 directory with 5 updates [#715](https://github.com/duckduckgo/autoconsent/pull/715) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add rule for nos.nl [#712](https://github.com/duckduckgo/autoconsent/pull/712) ([@noisysocks](https://github.com/noisysocks))
- Update EasyList Cookie to 54998140e5d5e212ead7be504a42fe3afb8cfdc6 [#708](https://github.com/duckduckgo/autoconsent/pull/708) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Jenkins CI: Use GIT_COMMIT when notifying GitHub [#714](https://github.com/duckduckgo/autoconsent/pull/714) ([@noisysocks](https://github.com/noisysocks))
- Update Asana integration to support multiple tasks and ignore tasks not in CPM project [#707](https://github.com/duckduckgo/autoconsent/pull/707) ([@noisysocks](https://github.com/noisysocks))
- Update CI pipeline to run only relevant tests for a PR [#710](https://github.com/duckduckgo/autoconsent/pull/710) ([@noisysocks](https://github.com/noisysocks))
- Fix HTML formatting for task list in release notes [#705](https://github.com/duckduckgo/autoconsent/pull/705) ([@noisysocks](https://github.com/noisysocks))

#### ⚠️ Pushed to `main`

- Try main branch of native-github-asana-sync ([@noisysocks](https://github.com/noisysocks))
- Try a different build of native-github-asana-sync ([@noisysocks](https://github.com/noisysocks))
- Try different build of native-github-asana-sync ([@noisysocks](https://github.com/noisysocks))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.16.0 (Tue Mar 25 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 43935b4bf6a715553ae4d2ccc628462fad8188f2 [#704](https://github.com/duckduckgo/autoconsent/pull/704) ([@muodov](https://github.com/muodov) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Fix rule for bbb.org [#678](https://github.com/duckduckgo/autoconsent/pull/678) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Add Asana automations [#701](https://github.com/duckduckgo/autoconsent/pull/701) ([@noisysocks](https://github.com/noisysocks))
- Bump the dev-dependencies group with 5 updates [#702](https://github.com/duckduckgo/autoconsent/pull/702) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump tldts-experimental from 6.1.84 to 6.1.85 [#703](https://github.com/duckduckgo/autoconsent/pull/703) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Improve burpee.com rule [#698](https://github.com/duckduckgo/autoconsent/pull/698) ([@noisysocks](https://github.com/noisysocks))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))

---

# v12.15.0 (Fri Mar 21 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 9232b2df4b9314504bc835d2aaf3fb72c3aa872a [#700](https://github.com/duckduckgo/autoconsent/pull/700) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Update deepl rule to match new markup [#695](https://github.com/duckduckgo/autoconsent/pull/695) ([@noisysocks](https://github.com/noisysocks) [@muodov](https://github.com/muodov))
- Add rule for caranddriver.com [#696](https://github.com/duckduckgo/autoconsent/pull/696) ([@noisysocks](https://github.com/noisysocks))
- Add AdOpt CMP [#697](https://github.com/duckduckgo/autoconsent/pull/697) ([@noisysocks](https://github.com/noisysocks))

#### 🐛 Bug Fix

- Bump the dev-dependencies group with 2 updates [#699](https://github.com/duckduckgo/autoconsent/pull/699) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.14.0 (Fri Mar 14 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to b6ba5e180e756441787c7415b894e2ade23a758f [#692](https://github.com/duckduckgo/autoconsent/pull/692) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Fix sourcepoint rule for US version of ft.com [#693](https://github.com/duckduckgo/autoconsent/pull/693) ([@muodov](https://github.com/muodov))
- More site-specific rules [#676](https://github.com/duckduckgo/autoconsent/pull/676) ([@muodov](https://github.com/muodov))
- Fix a race condition with self-test in test extension [#690](https://github.com/duckduckgo/autoconsent/pull/690) ([@muodov](https://github.com/muodov))
- add rule for web.de [#691](https://github.com/duckduckgo/autoconsent/pull/691) ([@muodov](https://github.com/muodov))
- Bump the dev-dependencies group across 1 directory with 12 updates [#689](https://github.com/duckduckgo/autoconsent/pull/689) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@muodov](https://github.com/muodov))
- Bump @ghostery/adblocker-content from 2.3.1 to 2.5.0 [#607](https://github.com/duckduckgo/autoconsent/pull/607) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker from 2.3.1 to 2.5.0 [#608](https://github.com/duckduckgo/autoconsent/pull/608) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- support no-reject Osano popups [#683](https://github.com/duckduckgo/autoconsent/pull/683) ([@muodov](https://github.com/muodov))
- Add rule for ok.ru [#665](https://github.com/duckduckgo/autoconsent/pull/665) ([@muodov](https://github.com/muodov))
- Automatically restore element focus after the opt-in/opt-out [#687](https://github.com/duckduckgo/autoconsent/pull/687) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Update Asana sync action [#694](https://github.com/duckduckgo/autoconsent/pull/694) ([@sammacbeth](https://github.com/sammacbeth))
- Bump tldts-experimental from 6.1.82 to 6.1.84 [#688](https://github.com/duckduckgo/autoconsent/pull/688) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.13.0 (Fri Mar 07 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 0f2116100a57d0ec74666508d405fc4da80f1f9d [#685](https://github.com/duckduckgo/autoconsent/pull/685) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Several site-specific rules [#673](https://github.com/duckduckgo/autoconsent/pull/673) ([@muodov](https://github.com/muodov))
- add rule for fedex.com [#669](https://github.com/duckduckgo/autoconsent/pull/669) ([@muodov](https://github.com/muodov))
- Rule batch [#684](https://github.com/duckduckgo/autoconsent/pull/684) ([@muodov](https://github.com/muodov))
- Add rule for pornhat and a few other sites [#677](https://github.com/duckduckgo/autoconsent/pull/677) ([@muodov](https://github.com/muodov))
- Add rule for live.paloaltonetworks.com [#672](https://github.com/duckduckgo/autoconsent/pull/672) ([@muodov](https://github.com/muodov))
- Update rules for finsweet CMPs [#658](https://github.com/duckduckgo/autoconsent/pull/658) ([@muodov](https://github.com/muodov))
- add rules for povr.com and tinyurl.com [#659](https://github.com/duckduckgo/autoconsent/pull/659) ([@muodov](https://github.com/muodov))
- fix instagram rule [#668](https://github.com/duckduckgo/autoconsent/pull/668) ([@muodov](https://github.com/muodov))
- add rule for acs.org [#671](https://github.com/duckduckgo/autoconsent/pull/671) ([@muodov](https://github.com/muodov))
- Add rule for ryanair [#670](https://github.com/duckduckgo/autoconsent/pull/670) ([@muodov](https://github.com/muodov))
- [NSFW] add rule for several sites [#682](https://github.com/duckduckgo/autoconsent/pull/682) ([@muodov](https://github.com/muodov))
- Batch of site-specific rules [#680](https://github.com/duckduckgo/autoconsent/pull/680) ([@muodov](https://github.com/muodov))
- Rules for Toyota sites [#679](https://github.com/duckduckgo/autoconsent/pull/679) ([@muodov](https://github.com/muodov))
- Another batch of rules [#681](https://github.com/duckduckgo/autoconsent/pull/681) ([@muodov](https://github.com/muodov))
- Declarative rule steps for negation and for matching cookies [#663](https://github.com/duckduckgo/autoconsent/pull/663) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 6.1.77 to 6.1.82 [#674](https://github.com/duckduckgo/autoconsent/pull/674) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Monthly Coverage data update [#667](https://github.com/duckduckgo/autoconsent/pull/667) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.12.0 (Fri Feb 28 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 1f078adcab61d59e006a1b16847c07bcede57ea3 [#664](https://github.com/duckduckgo/autoconsent/pull/664) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- add rule for tplink sites [#662](https://github.com/duckduckgo/autoconsent/pull/662) ([@muodov](https://github.com/muodov))
- Add rule for synology sites [#661](https://github.com/duckduckgo/autoconsent/pull/661) ([@muodov](https://github.com/muodov))
- add rule for wix.com [#666](https://github.com/duckduckgo/autoconsent/pull/666) ([@muodov](https://github.com/muodov))
- Site-specific rules for several top domains [#657](https://github.com/duckduckgo/autoconsent/pull/657) ([@muodov](https://github.com/muodov))
- Fix rules for xhamster [#649](https://github.com/duckduckgo/autoconsent/pull/649) ([@muodov](https://github.com/muodov))
- Support another flavor of borlabs [#650](https://github.com/duckduckgo/autoconsent/pull/650) ([@muodov](https://github.com/muodov))
- Add rule for macaron CMP [#651](https://github.com/duckduckgo/autoconsent/pull/651) ([@muodov](https://github.com/muodov))
- add rule for a common cmp [#652](https://github.com/duckduckgo/autoconsent/pull/652) ([@muodov](https://github.com/muodov))
- Add rule for ring.com [#654](https://github.com/duckduckgo/autoconsent/pull/654) ([@muodov](https://github.com/muodov))
- add rule for nhnieuws.nl [#655](https://github.com/duckduckgo/autoconsent/pull/655) ([@muodov](https://github.com/muodov))
- add rule for plos.org [#656](https://github.com/duckduckgo/autoconsent/pull/656) ([@muodov](https://github.com/muodov))
- Add rule for help.twitter.com [#648](https://github.com/duckduckgo/autoconsent/pull/648) ([@muodov](https://github.com/muodov))
- Add rule for anthropic [#647](https://github.com/duckduckgo/autoconsent/pull/647) ([@muodov](https://github.com/muodov))
- add rule for adultfriendfinder.com [#646](https://github.com/duckduckgo/autoconsent/pull/646) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- increase the timeout in cookiebot to prevent race conditions [#653](https://github.com/duckduckgo/autoconsent/pull/653) ([@muodov](https://github.com/muodov))

#### 🏠 Internal

- Do not print the rule in creation script [#660](https://github.com/duckduckgo/autoconsent/pull/660) ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.11.0 (Fri Feb 21 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 021d8018ab06e861b47cb0c6f2eae756f27c05de [#643](https://github.com/duckduckgo/autoconsent/pull/643) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Add artificial delay to the sourcepoint rule to mitigate race conditions [#640](https://github.com/duckduckgo/autoconsent/pull/640) ([@muodov](https://github.com/muodov))
- Add rule for gdpr-legal-cookie CMP [#636](https://github.com/duckduckgo/autoconsent/pull/636) ([@noisysocks](https://github.com/noisysocks))

#### 🏠 Internal

- Update release workflow to support Apple monorepo [#627](https://github.com/duckduckgo/autoconsent/pull/627) ([@samsymons](https://github.com/samsymons))

#### 🧪 Tests

- Monthly Coverage data update [#642](https://github.com/duckduckgo/autoconsent/pull/642) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 6

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))
- Sam Symons ([@samsymons](https://github.com/samsymons))

---

# v12.10.0 (Fri Feb 14 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 7c1f69a77b0ee7c97112fba6f7394d11edcf3877 [#638](https://github.com/duckduckgo/autoconsent/pull/638) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Add site specific rule for bbc.com [#637](https://github.com/duckduckgo/autoconsent/pull/637) ([@noisysocks](https://github.com/noisysocks))
- Bump the dev-dependencies group across 1 directory with 6 updates [#634](https://github.com/duckduckgo/autoconsent/pull/634) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Add rule for inmobi.com and related websites [#639](https://github.com/duckduckgo/autoconsent/pull/639) ([@noisysocks](https://github.com/noisysocks))
- Add rule for ct-ultimate-gdpr CMP [#635](https://github.com/duckduckgo/autoconsent/pull/635) ([@noisysocks](https://github.com/noisysocks) [@muodov](https://github.com/muodov))
- Add Pandectes CMP [#632](https://github.com/duckduckgo/autoconsent/pull/632) ([@noisysocks](https://github.com/noisysocks))
- Bump tldts-experimental from 6.1.75 to 6.1.77 [#633](https://github.com/duckduckgo/autoconsent/pull/633) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add jetpack-eu-cookie-law CMP [#631](https://github.com/duckduckgo/autoconsent/pull/631) ([@noisysocks](https://github.com/noisysocks))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.9.0 (Fri Feb 07 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 7eba802a2208dd322d820a2aad7a256377c3afec [#630](https://github.com/duckduckgo/autoconsent/pull/630) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Fix Tealium rule on barmer.de [#628](https://github.com/duckduckgo/autoconsent/pull/628) ([@noisysocks](https://github.com/noisysocks))
- Adjust cookie-law-info to hide site-specific #cookie-law-bg element [#625](https://github.com/duckduckgo/autoconsent/pull/625) ([@noisysocks](https://github.com/noisysocks))
- Remove wetransfer rule, update fide to remove popup on wetransfer.com [#626](https://github.com/duckduckgo/autoconsent/pull/626) ([@noisysocks](https://github.com/noisysocks))
- Monthly Coverage data update [#622](https://github.com/duckduckgo/autoconsent/pull/622) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.8.0 (Fri Jan 31 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to 71afe4eb4e86bb49fac1a7d5e53a10373081336e [#618](https://github.com/duckduckgo/autoconsent/pull/618) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Improve Termly rule [#619](https://github.com/duckduckgo/autoconsent/pull/619) ([@muodov](https://github.com/muodov))
- Bump the dev-dependencies group across 1 directory with 5 updates [#621](https://github.com/duckduckgo/autoconsent/pull/621) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add rule for Shopify Customer Privacy CMP [#616](https://github.com/duckduckgo/autoconsent/pull/616) ([@noisysocks](https://github.com/noisysocks))
- Add rule for Gravito [#610](https://github.com/duckduckgo/autoconsent/pull/610) ([@muodov](https://github.com/muodov))
- Improve the Civic rule [#614](https://github.com/duckduckgo/autoconsent/pull/614) ([@muodov](https://github.com/muodov))
- Add rule for postnl.nl [#612](https://github.com/duckduckgo/autoconsent/pull/612) ([@muodov](https://github.com/muodov))
- Quantcast fixes [#611](https://github.com/duckduckgo/autoconsent/pull/611) ([@muodov](https://github.com/muodov))
- Add rule for Privado CMP [#602](https://github.com/duckduckgo/autoconsent/pull/602) ([@muodov](https://github.com/muodov))
- Support CCPA sourcepoint popup on timeout.com [#603](https://github.com/duckduckgo/autoconsent/pull/603) ([@muodov](https://github.com/muodov))
- Fix opera rule [#604](https://github.com/duckduckgo/autoconsent/pull/604) ([@muodov](https://github.com/muodov))
- Adapt gov.uk rule for https://www.tax.service.gov.uk/business-account [#605](https://github.com/duckduckgo/autoconsent/pull/605) ([@muodov](https://github.com/muodov))
- cosmetic rule for womenshealthmag [#601](https://github.com/duckduckgo/autoconsent/pull/601) ([@muodov](https://github.com/muodov))
- Add rule for Squiz CDP [#599](https://github.com/duckduckgo/autoconsent/pull/599) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 6.1.70 to 6.1.75 [#606](https://github.com/duckduckgo/autoconsent/pull/606) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Monthly Coverage data update [#620](https://github.com/duckduckgo/autoconsent/pull/620) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Validate JSON rules [#613](https://github.com/duckduckgo/autoconsent/pull/613) ([@muodov](https://github.com/muodov))

#### Authors: 6

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Robert Anderson ([@noisysocks](https://github.com/noisysocks))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.7.0 (Fri Jan 24 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to c9d3f97eb2e68f73a6648dcc76e607be41ed952c [#600](https://github.com/duckduckgo/autoconsent/pull/600) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Fix sourcepoint on the US version of theguardian.com [#598](https://github.com/duckduckgo/autoconsent/pull/598) ([@muodov](https://github.com/muodov))
- Cleaning up tests: 1-as [#597](https://github.com/duckduckgo/autoconsent/pull/597) ([@sammacbeth](https://github.com/sammacbeth))
- Add consent-manager rule [#542](https://github.com/duckduckgo/autoconsent/pull/542) ([@sammacbeth](https://github.com/sammacbeth))
- Add ef-ccpa rule [#545](https://github.com/duckduckgo/autoconsent/pull/545) ([@sammacbeth](https://github.com/sammacbeth))
- Fix dpgmedia rule https://gathering.tweakers.net/ [#596](https://github.com/duckduckgo/autoconsent/pull/596) ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.6.0 (Fri Jan 17 2025)

#### 🚀 Enhancement

- Reduce filter list size by using domain popularity, updating encoding, and removing unapplicable rules [#592](https://github.com/duckduckgo/autoconsent/pull/592) ([@dharb](https://github.com/dharb) [@muodov](https://github.com/muodov))

#### 🧪 Tests

- Add tests for DomActions.prehide() [#552](https://github.com/duckduckgo/autoconsent/pull/552) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))

#### Authors: 4

- David Harbage ([@dharb](https://github.com/dharb))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Ondřej Frei ([@freiondrej](https://github.com/freiondrej))
- ondrej.frei (frei.ondrej@pm.me)

---

# v12.5.0 (Fri Jan 10 2025)

#### 🚀 Enhancement

- Update EasyList Cookie to dd9fb5774b073ef64b28d515e3814e70e7211d0e [#588](https://github.com/duckduckgo/autoconsent/pull/588) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Update EasyList Cookie to f686424e0b6048c5c8934a389933a0fed837aaf6 [#580](https://github.com/duckduckgo/autoconsent/pull/580) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump the dev-dependencies group across 1 directory with 6 updates [#582](https://github.com/duckduckgo/autoconsent/pull/582) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- feat: readly.com [#583](https://github.com/duckduckgo/autoconsent/pull/583) ([@seia-soto](https://github.com/seia-soto))

#### 🐛 Bug Fix

- Fix an exception in the test extension when filterlist is disabled [#584](https://github.com/duckduckgo/autoconsent/pull/584) ([@muodov](https://github.com/muodov))
- Bump tldts-experimental from 6.1.66 to 6.1.70 [#581](https://github.com/duckduckgo/autoconsent/pull/581) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker from 2.3.0 to 2.3.1 [#576](https://github.com/duckduckgo/autoconsent/pull/576) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker-content from 2.3.0 to 2.3.1 [#575](https://github.com/duckduckgo/autoconsent/pull/575) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🧪 Tests

- Add tests for DomActions.undoPrehide() [#553](https://github.com/duckduckgo/autoconsent/pull/553) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))

#### Authors: 7

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Ondřej Frei ([@freiondrej](https://github.com/freiondrej))
- ondrej.frei (frei.ondrej@pm.me)
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.4.0 (Fri Dec 20 2024)

#### 🚀 Enhancement

- Update EasyList Cookie to b0774541b1f941a5c0ed2d62b1ab75a8235e2e5b [#577](https://github.com/duckduckgo/autoconsent/pull/577) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Export eval snippets [#572](https://github.com/duckduckgo/autoconsent/pull/572) ([@muodov](https://github.com/muodov))
- Bump the dev-dependencies group across 1 directory with 6 updates [#566](https://github.com/duckduckgo/autoconsent/pull/566) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.3.0 (Fri Dec 13 2024)

#### 🚀 Enhancement

- Update EasyList Cookie to 2063c2ed880d0bd63019fb98192ca753e6e68044 [#569](https://github.com/duckduckgo/autoconsent/pull/569) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump @ghostery/adblocker from 2.0.4 to 2.3.0 [#565](https://github.com/duckduckgo/autoconsent/pull/565) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @ghostery/adblocker-content from 2.0.4 to 2.3.0 [#563](https://github.com/duckduckgo/autoconsent/pull/563) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Allow adblocker module to be tree-shaked for builds without a bundled filterlist [#567](https://github.com/duckduckgo/autoconsent/pull/567) ([@sammacbeth](https://github.com/sammacbeth))
- Add optional heuristic pattern detection [#555](https://github.com/duckduckgo/autoconsent/pull/555) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump tldts-experimental from 6.1.61 to 6.1.66 [#564](https://github.com/duckduckgo/autoconsent/pull/564) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Set the due date on the release task [#560](https://github.com/duckduckgo/autoconsent/pull/560) ([@muodov](https://github.com/muodov))
- Monthly Coverage data update [#561](https://github.com/duckduckgo/autoconsent/pull/561) ([@daxtheduck](https://github.com/daxtheduck) [@sammacbeth](https://github.com/sammacbeth))

#### 🧪 Tests

- Add a fake filterlist rule for testing [#562](https://github.com/duckduckgo/autoconsent/pull/562) ([@muodov](https://github.com/muodov))

#### Authors: 5

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Dax ([@daxtheduck](https://github.com/daxtheduck))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.2.0 (Fri Dec 06 2024)

#### 🚀 Enhancement

- Update EasyList Cookie to 3684b7f8a35e3dc59fcfbfeb1ca270eec1ddde31 [#558](https://github.com/duckduckgo/autoconsent/pull/558) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### Authors: 2

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.1.0 (Fri Nov 29 2024)

#### 🚀 Enhancement

- Update EasyList Cookie to 683577e4ba3f1454aed77ea23cde7308356a0be3 [#551](https://github.com/duckduckgo/autoconsent/pull/551) ([@sammacbeth](https://github.com/sammacbeth) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### 🐛 Bug Fix

- Restrict ensighten detection to only when popup is visible. [#539](https://github.com/duckduckgo/autoconsent/pull/539) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v12.0.0 (Fri Nov 22 2024)

#### 💥 Breaking Change

- Report filterlist early [#538](https://github.com/duckduckgo/autoconsent/pull/538) ([@muodov](https://github.com/muodov))

#### 🚀 Enhancement

- Update EasyList Cookie to 71bf77b47b6c0ab286d2e210ba2b2640e63434ae [#546](https://github.com/duckduckgo/autoconsent/pull/546) ([@muodov](https://github.com/muodov) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Improve Civic rule [#524](https://github.com/duckduckgo/autoconsent/pull/524) ([@muodov](https://github.com/muodov))
- Add a rule for skyscanner [#537](https://github.com/duckduckgo/autoconsent/pull/537) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Add cookie-consent-spice rule [#540](https://github.com/duckduckgo/autoconsent/pull/540) ([@sammacbeth](https://github.com/sammacbeth))
- Add kconsent rule [#541](https://github.com/duckduckgo/autoconsent/pull/541) ([@sammacbeth](https://github.com/sammacbeth))
- Add Cassie rule [#543](https://github.com/duckduckgo/autoconsent/pull/543) ([@sammacbeth](https://github.com/sammacbeth))
- Fix tealium on eurostar.com [#544](https://github.com/duckduckgo/autoconsent/pull/544) ([@sammacbeth](https://github.com/sammacbeth))
- Bump tldts-experimental from 6.1.60 to 6.1.61 [#534](https://github.com/duckduckgo/autoconsent/pull/534) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group with 3 updates [#533](https://github.com/duckduckgo/autoconsent/pull/533) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Tweak easylist update schedule to fit app release schedule [#535](https://github.com/duckduckgo/autoconsent/pull/535) ([@muodov](https://github.com/muodov))

#### 🧪 Tests

- Make sure that the test page uses an eval rule [#536](https://github.com/duckduckgo/autoconsent/pull/536) ([@muodov](https://github.com/muodov))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v11.5.0 (Sun Nov 17 2024)

#### 🚀 Enhancement

- Update EasyList Cookie to 4061c37b19f3992043ed817d82b3e171c4e8cc6c [#532](https://github.com/duckduckgo/autoconsent/pull/532) ([@muodov](https://github.com/muodov) [@github-actions[bot]](https://github.com/github-actions[bot]))

#### Authors: 2

- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v11.4.0 (Fri Nov 15 2024)

#### 🚀 Enhancement

- Fix rule for bing [#529](https://github.com/duckduckgo/autoconsent/pull/529) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v11.3.0 (Fri Nov 15 2024)

#### 🚀 Enhancement

- Fix release workflow parameters [#531](https://github.com/duckduckgo/autoconsent/pull/531) ([@muodov](https://github.com/muodov))
- Fix release workflow [#530](https://github.com/duckduckgo/autoconsent/pull/530) ([@muodov](https://github.com/muodov))
- Automate DDG releases [#528](https://github.com/duckduckgo/autoconsent/pull/528) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v11.2.0 (Thu Nov 14 2024)

#### 🚀 Enhancement

- Do not bundle network allowlist rules from easylist [#527](https://github.com/duckduckgo/autoconsent/pull/527) ([@muodov](https://github.com/muodov))
- Bump typescript-eslint from 8.13.0 to 8.14.0 in the dev-dependencies group [#525](https://github.com/duckduckgo/autoconsent/pull/525) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Bump tldts-experimental from 6.1.58 to 6.1.60 [#526](https://github.com/duckduckgo/autoconsent/pull/526) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### ⚠️ Pushed to `main`

- Do not run prettier on autogenerated manifest files ([@muodov](https://github.com/muodov))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v11.1.0 (Mon Nov 11 2024)

#### 🚀 Enhancement

- Fix arbeitsagentur [#523](https://github.com/duckduckgo/autoconsent/pull/523) ([@muodov](https://github.com/muodov))
- Update dpgmedia [#521](https://github.com/duckduckgo/autoconsent/pull/521) ([@muodov](https://github.com/muodov))
- Fix a rule for pornhub [#520](https://github.com/duckduckgo/autoconsent/pull/520) ([@muodov](https://github.com/muodov))
- fix trustarc popup detection [#519](https://github.com/duckduckgo/autoconsent/pull/519) ([@muodov](https://github.com/muodov))
- Add rule for tesco.com [#508](https://github.com/duckduckgo/autoconsent/pull/508) ([@muodov](https://github.com/muodov))
- Update EasyList Cookie to 3e2a625d9b08717134a6a0b6b39b73de3e7c792b [#522](https://github.com/duckduckgo/autoconsent/pull/522) ([@muodov](https://github.com/muodov) [@github-actions[bot]](https://github.com/github-actions[bot]))
- Bump the dev-dependencies group across 1 directory with 7 updates [#515](https://github.com/duckduckgo/autoconsent/pull/515) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Ignore lint PR commit [#516](https://github.com/duckduckgo/autoconsent/pull/516) ([@muodov](https://github.com/muodov))
- Bump tldts-experimental from 6.1.51 to 6.1.58 [#511](https://github.com/duckduckgo/autoconsent/pull/511) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🧪 Tests

- Use shared ESLint config + adopt Prettier [#513](https://github.com/duckduckgo/autoconsent/pull/513) ([@muodov](https://github.com/muodov))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@github-actions[bot]](https://github.com/github-actions[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v11.0.0 (Thu Nov 07 2024)

#### 💥 Breaking Change

- Support cosmetic filterlists [#466](https://github.com/duckduckgo/autoconsent/pull/466) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Bump the dev-dependencies group across 1 directory with 6 updates [#507](https://github.com/duckduckgo/autoconsent/pull/507) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### ⚠️ Pushed to `main`

- Try to fix ci retry [ckip ci] ([@muodov](https://github.com/muodov))

#### 🧪 Tests

- (DomActions) WTR tests for elementVisible() [#497](https://github.com/duckduckgo/autoconsent/pull/497) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))
- (DomActions) WTR tests for waitForElement() [#496](https://github.com/duckduckgo/autoconsent/pull/496) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Ondřej Frei ([@freiondrej](https://github.com/freiondrej))
- ondrej.frei (frei.ondrej@pm.me)

---

# v10.17.0 (Thu Oct 24 2024)

#### 🚀 Enhancement

- Add rule for americanexpress [#503](https://github.com/duckduckgo/autoconsent/pull/503) ([@muodov](https://github.com/muodov))
- Fix race condition in Sourcepoint rule [#502](https://github.com/duckduckgo/autoconsent/pull/502) ([@muodov](https://github.com/muodov))
- Add a rule for android.com [#501](https://github.com/duckduckgo/autoconsent/pull/501) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Fix standalone google for international regions [#500](https://github.com/duckduckgo/autoconsent/pull/500) ([@muodov](https://github.com/muodov))
- Fix paypal-us [#499](https://github.com/duckduckgo/autoconsent/pull/499) ([@muodov](https://github.com/muodov))
- (DomActions) WTR tests for elementSelector() [#495](https://github.com/duckduckgo/autoconsent/pull/495) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))

#### Authors: 3

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Ondřej Frei ([@freiondrej](https://github.com/freiondrej))
- ondrej.frei (frei.ondrej@pm.me)

---

# v10.16.0 (Tue Oct 15 2024)

#### 🚀 Enhancement

- Update dependencies [#494](https://github.com/duckduckgo/autoconsent/pull/494) ([@muodov](https://github.com/muodov))
- Add rule for openai [#489](https://github.com/duckduckgo/autoconsent/pull/489) ([@muodov](https://github.com/muodov))

#### 🧪 Tests

- #333 Convert DomActions playwright-based unit test to WebTestRunner HTML test [#491](https://github.com/duckduckgo/autoconsent/pull/491) (frei.ondrej@pm.me [@freiondrej](https://github.com/freiondrej))

#### Authors: 3

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Ondřej Frei ([@freiondrej](https://github.com/freiondrej))
- ondrej.frei (frei.ondrej@pm.me)

---

# v10.15.0 (Mon Aug 19 2024)

#### 🚀 Enhancement

- Tweak ensighten rule for britishairways.com [#488](https://github.com/duckduckgo/autoconsent/pull/488) ([@muodov](https://github.com/muodov))
- Add a rule for admiral GDPR popups [#487](https://github.com/duckduckgo/autoconsent/pull/487) ([@muodov](https://github.com/muodov))
- Add rule for tesla [#486](https://github.com/duckduckgo/autoconsent/pull/486) ([@muodov](https://github.com/muodov))
- Add rule for american airlines [#485](https://github.com/duckduckgo/autoconsent/pull/485) ([@muodov](https://github.com/muodov))
- Aliexpress & temu [#484](https://github.com/duckduckgo/autoconsent/pull/484) ([@muodov](https://github.com/muodov))
- Add a rule for abc.net.au [#482](https://github.com/duckduckgo/autoconsent/pull/482) ([@muodov](https://github.com/muodov))
- add rule for medium.com [#481](https://github.com/duckduckgo/autoconsent/pull/481) ([@muodov](https://github.com/muodov))
- Rule for Dan.com [#480](https://github.com/duckduckgo/autoconsent/pull/480) ([@muodov](https://github.com/muodov))
- Add a rule for nike [#479](https://github.com/duckduckgo/autoconsent/pull/479) ([@muodov](https://github.com/muodov))
- Add a rule for wise.com [#478](https://github.com/duckduckgo/autoconsent/pull/478) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Monthly Coverage data update [#477](https://github.com/duckduckgo/autoconsent/pull/477) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.14.0 (Wed Aug 07 2024)

#### 🚀 Enhancement

- Batch of regression fixes [#476](https://github.com/duckduckgo/autoconsent/pull/476) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.13.0 (Thu Aug 01 2024)

#### 🚀 Enhancement

- Allow disabling test extension per site [#475](https://github.com/duckduckgo/autoconsent/pull/475) ([@muodov](https://github.com/muodov))
- Update UserCentrics API [#470](https://github.com/duckduckgo/autoconsent/pull/470) ([@seia-soto](https://github.com/seia-soto))
- Add chaletplus-com [#472](https://github.com/duckduckgo/autoconsent/pull/472) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))
- Add dpgmedia.nl [#474](https://github.com/duckduckgo/autoconsent/pull/474) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.12.1 (Mon Jul 29 2024)

#### 🐛 Bug Fix

- Add netbeat.de [#471](https://github.com/duckduckgo/autoconsent/pull/471) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))
- Update configuration object in `api.md` [#469](https://github.com/duckduckgo/autoconsent/pull/469) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.12.0 (Tue Jul 23 2024)

#### 🚀 Enhancement

- Support check24-partnerprogramm.de [#465](https://github.com/duckduckgo/autoconsent/pull/465) ([@seia-soto](https://github.com/seia-soto))
- Support Acris CMP [#464](https://github.com/duckduckgo/autoconsent/pull/464) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Monthly Coverage data update [#463](https://github.com/duckduckgo/autoconsent/pull/463) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- Dax the Deployer (dax@duckduckgo.com)
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.11.0 (Mon Jul 01 2024)

#### 🚀 Enhancement

- Add zentralruf-de [#461](https://github.com/duckduckgo/autoconsent/pull/461) ([@seia-soto](https://github.com/seia-soto))

#### 🐛 Bug Fix

- Monthly Coverage data update [#454](https://github.com/duckduckgo/autoconsent/pull/454) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax the Deployer (dax@duckduckgo.com)
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.10.0 (Mon Jun 03 2024)

#### 🚀 Enhancement

- Fix some reload loops on www.fidelity.co.uk and other Ensighten sites [#452](https://github.com/duckduckgo/autoconsent/pull/452) ([@muodov](https://github.com/muodov))
- Add a rule for ebay [#449](https://github.com/duckduckgo/autoconsent/pull/449) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.9.0 (Tue May 28 2024)

#### 🚀 Enhancement

- Roblox [#448](https://github.com/duckduckgo/autoconsent/pull/448) ([@muodov](https://github.com/muodov))
- Fix the Ketch rule [#447](https://github.com/duckduckgo/autoconsent/pull/447) ([@muodov](https://github.com/muodov))
- Make Fides rule more robust [#442](https://github.com/duckduckgo/autoconsent/pull/442) ([@muodov](https://github.com/muodov))
- Add support for cookieCuttr CMP [#440](https://github.com/duckduckgo/autoconsent/pull/440) ([@muodov](https://github.com/muodov))
- Add travelonbags.com [#438](https://github.com/duckduckgo/autoconsent/pull/438) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Fix overlay in complianz-optout [#450](https://github.com/duckduckgo/autoconsent/pull/450) ([@muodov](https://github.com/muodov))
- Fix overlay on https://sports.tipico.de/de [#451](https://github.com/duckduckgo/autoconsent/pull/451) ([@muodov](https://github.com/muodov))
- upgrade dependencies [#439](https://github.com/duckduckgo/autoconsent/pull/439) ([@muodov](https://github.com/muodov))

#### ⚠️ Pushed to `main`

- Update DDG PR template ([@muodov](https://github.com/muodov))
- Refer to the changelog instead of copying github release notes ([@muodov](https://github.com/muodov))
- Fix ddg release ([@muodov](https://github.com/muodov))
- Fix Asana API usage ([@muodov](https://github.com/muodov))
- Update readme.md ([@muodov](https://github.com/muodov))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.8.0 (Tue May 14 2024)

#### 🚀 Enhancement

- Adjusted TrustArc optout [#436](https://github.com/duckduckgo/autoconsent/pull/436) ([@hyebahi](https://github.com/hyebahi))

#### 🐛 Bug Fix

- fix: instagram.com [#435](https://github.com/duckduckgo/autoconsent/pull/435) ([@seia-soto](https://github.com/seia-soto))
- Monthly Coverage data update [#434](https://github.com/duckduckgo/autoconsent/pull/434) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@hyebahi](https://github.com/hyebahi)
- Dax the Deployer (dax@duckduckgo.com)
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.7.0 (Thu May 02 2024)

#### 🚀 Enhancement

- Fix the rule for termsfeed3 [#430](https://github.com/duckduckgo/autoconsent/pull/430) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Add espace-personnel.agirc-arrco.fr [#429](https://github.com/duckduckgo/autoconsent/pull/429) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.6.3 (Fri Apr 26 2024)

#### 🐛 Bug Fix

- Fix race condition in iubenda, as seen on https://leaddev.com/leaddev-london [#428](https://github.com/duckduckgo/autoconsent/pull/428) ([@muodov](https://github.com/muodov))
- Tweak DDG release CI scripts [#426](https://github.com/duckduckgo/autoconsent/pull/426) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.6.2 (Tue Apr 23 2024)

#### 🐛 Bug Fix

- Click 'Save & Exit' instead of 'Cancel' in dmgmedia popup [#425](https://github.com/duckduckgo/autoconsent/pull/425) ([@sammacbeth](https://github.com/sammacbeth))
- Fix sibbo rule [#423](https://github.com/duckduckgo/autoconsent/pull/423) ([@sammacbeth](https://github.com/sammacbeth))
- Update readme.md [#420](https://github.com/duckduckgo/autoconsent/pull/420) ([@hyebahi](https://github.com/hyebahi))

#### Authors: 2

- [@hyebahi](https://github.com/hyebahi)
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.6.1 (Fri Apr 12 2024)

#### 🐛 Bug Fix

- Fix Klaro rule (wogibtswas.de, www.suedtirol.com) [#404](https://github.com/duckduckgo/autoconsent/pull/404) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.6.0 (Fri Apr 12 2024)

#### 🚀 Enhancement

- Fix detection in tarteaucitron [#415](https://github.com/duckduckgo/autoconsent/pull/415) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Monthly Coverage data update [#413](https://github.com/duckduckgo/autoconsent/pull/413) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### ⚠️ Pushed to `main`

- Remove git commit from asana tasks ([@muodov](https://github.com/muodov))
- Remove the default value for the release workflow ([@muodov](https://github.com/muodov))
- Make the ddg release workflow manual ([@muodov](https://github.com/muodov))

#### Authors: 3

- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.5.0 (Tue Apr 02 2024)

#### 🚀 Enhancement

- Fix Moove on mitglieder.franzspitzer.de [#409](https://github.com/duckduckgo/autoconsent/pull/409) ([@muodov](https://github.com/muodov))
- Add .cc-type-out-out variant of Complianz popup [#402](https://github.com/duckduckgo/autoconsent/pull/402) ([@sammacbeth](https://github.com/sammacbeth))
- Rules for two Ensighten banner variants [#403](https://github.com/duckduckgo/autoconsent/pull/403) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.4.0 (Tue Mar 26 2024)

#### 🚀 Enhancement

- Check runcontext for prehide selectors. [#400](https://github.com/duckduckgo/autoconsent/pull/400) ([@sammacbeth](https://github.com/sammacbeth))
- Fix rules for tumblr.com, onlyfans, canva.com, cookie-script [#395](https://github.com/duckduckgo/autoconsent/pull/395) ([@muodov](https://github.com/muodov))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.3.2 (Wed Mar 20 2024)

#### 🐛 Bug Fix

- fix: outdated strato.de [#399](https://github.com/duckduckgo/autoconsent/pull/399) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 1

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))

---

# v10.3.1 (Fri Mar 15 2024)

#### 🐛 Bug Fix

- Fix the trigger event for the CI automation [#394](https://github.com/duckduckgo/autoconsent/pull/394) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v10.3.0 (Fri Mar 15 2024)

#### 🚀 Enhancement

- DDG release automation [#389](https://github.com/duckduckgo/autoconsent/pull/389) ([@muodov](https://github.com/muodov))
- Bump the dev-dependencies group with 4 updates [#390](https://github.com/duckduckgo/autoconsent/pull/390) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Fix infinite reload for OneTrust sites [#393](https://github.com/duckduckgo/autoconsent/pull/393) ([@muodov](https://github.com/muodov))
- Script to crawl page text content in multiple languages. [#386](https://github.com/duckduckgo/autoconsent/pull/386) ([@sammacbeth](https://github.com/sammacbeth))
- Update Asana sync action [#388](https://github.com/duckduckgo/autoconsent/pull/388) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.2.0 (Tue Mar 05 2024)

#### 🚀 Enhancement

- feat: support coca-cola.com using OneTrust [#376](https://github.com/duckduckgo/autoconsent/pull/376) ([@seia-soto](https://github.com/seia-soto))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 4 updates [#385](https://github.com/duckduckgo/autoconsent/pull/385) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))

---

# v10.1.0 (Tue Mar 05 2024)

#### 🚀 Enhancement

- Sirdata fix [#379](https://github.com/duckduckgo/autoconsent/pull/379) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Fix a US popup on nature.com [#384](https://github.com/duckduckgo/autoconsent/pull/384) ([@muodov](https://github.com/muodov))
- Monthly Coverage data update [#383](https://github.com/duckduckgo/autoconsent/pull/383) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v10.0.0 (Fri Mar 01 2024)

#### 💥 Breaking Change

- Bump the dev-dependencies group with 4 updates [#377](https://github.com/duckduckgo/autoconsent/pull/377) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🚀 Enhancement

- Support reject button in clinch [#375](https://github.com/duckduckgo/autoconsent/pull/375) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Update action-asana-sync [#378](https://github.com/duckduckgo/autoconsent/pull/378) ([@sammacbeth](https://github.com/sammacbeth))
- Setup github status reporting for Jenkins multibranch job [#373](https://github.com/duckduckgo/autoconsent/pull/373) ([@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#372](https://github.com/duckduckgo/autoconsent/pull/372) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### ⚠️ Pushed to `main`

- Update asana.yml ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 7 updates [#382](https://github.com/duckduckgo/autoconsent/pull/382) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group with 5 updates [#374](https://github.com/duckduckgo/autoconsent/pull/374) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v9.7.2 (Fri Feb 02 2024)

#### 🐛 Bug Fix

- Tweak some site-specific rules to support mobile versions [#371](https://github.com/duckduckgo/autoconsent/pull/371) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.7.1 (Fri Feb 02 2024)

#### 🐛 Bug Fix

- Avoid :has selectors in detect rules [#370](https://github.com/duckduckgo/autoconsent/pull/370) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.7.0 (Fri Feb 02 2024)

#### 🚀 Enhancement

- More rules for common CMPs [#367](https://github.com/duckduckgo/autoconsent/pull/367) ([@muodov](https://github.com/muodov))
- More site-specific pop-ups [#366](https://github.com/duckduckgo/autoconsent/pull/366) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.6.0 (Wed Jan 31 2024)

#### 🚀 Enhancement

- Add rule for webflow [#364](https://github.com/duckduckgo/autoconsent/pull/364) ([@muodov](https://github.com/muodov))
- Handle Tealium implicit modal [#363](https://github.com/duckduckgo/autoconsent/pull/363) ([@muodov](https://github.com/muodov))
- Fix reddit rule [#362](https://github.com/duckduckgo/autoconsent/pull/362) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- regression fix: Do not run opt-out unless a pop-up is actually shown [#365](https://github.com/duckduckgo/autoconsent/pull/365) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.5.0 (Wed Jan 31 2024)

#### 🚀 Enhancement

- Fix Ketch and eu-cookie-compliance [#351](https://github.com/duckduckgo/autoconsent/pull/351) ([@muodov](https://github.com/muodov))
- Bump the dev-dependencies group with 7 updates [#360](https://github.com/duckduckgo/autoconsent/pull/360) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add rule for fides CMP [#359](https://github.com/duckduckgo/autoconsent/pull/359) ([@muodov](https://github.com/muodov))
- More site-specific rules [#358](https://github.com/duckduckgo/autoconsent/pull/358) ([@muodov](https://github.com/muodov))
- Support another version of uniconsent [#355](https://github.com/duckduckgo/autoconsent/pull/355) ([@muodov](https://github.com/muodov))
- Improve Consentmanager.net [#353](https://github.com/duckduckgo/autoconsent/pull/353) ([@muodov](https://github.com/muodov))
- Improve cookie-law-info rule [#352](https://github.com/duckduckgo/autoconsent/pull/352) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- fix: paypal-us [#361](https://github.com/duckduckgo/autoconsent/pull/361) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.4.0 (Fri Jan 26 2024)

#### 🚀 Enhancement

- Improve Osano rule [#350](https://github.com/duckduckgo/autoconsent/pull/350) ([@muodov](https://github.com/muodov))
- Increase timeout in the sourcepoint rule [#349](https://github.com/duckduckgo/autoconsent/pull/349) ([@muodov](https://github.com/muodov))
- Complianz regression fixes [#347](https://github.com/duckduckgo/autoconsent/pull/347) ([@muodov](https://github.com/muodov))
- Add rule for bahn.de [#348](https://github.com/duckduckgo/autoconsent/pull/348) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.3.0 (Fri Jan 26 2024)

#### 🚀 Enhancement

- Add rules from Jan 10 Ghostery fixes [#341](https://github.com/duckduckgo/autoconsent/pull/341) ([@seia-soto](https://github.com/seia-soto))
- Fix the Canonical rule [#345](https://github.com/duckduckgo/autoconsent/pull/345) ([@muodov](https://github.com/muodov))
- Update the EZoic rule [#344](https://github.com/duckduckgo/autoconsent/pull/344) ([@muodov](https://github.com/muodov))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.2.1 (Fri Jan 26 2024)

#### 🐛 Bug Fix

- Handle absence of structuredClone() [#356](https://github.com/duckduckgo/autoconsent/pull/356) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v9.2.0 (Thu Jan 25 2024)

#### 🚀 Enhancement

- Handle popup right after first popup detected (#326) [#327](https://github.com/duckduckgo/autoconsent/pull/327) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 1

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))

---

# v9.1.0 (Thu Jan 11 2024)

#### 🚀 Enhancement

- Add a rule for lightbox CMP [#329](https://github.com/duckduckgo/autoconsent/pull/329) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 1

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))

---

# v9.0.0 (Thu Jan 11 2024)

#### 💥 Breaking Change

- Configurable logs [#332](https://github.com/duckduckgo/autoconsent/pull/332) ([@muodov](https://github.com/muodov))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 3 updates [#335](https://github.com/duckduckgo/autoconsent/pull/335) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v8.2.0 (Thu Jan 11 2024)

#### 🚀 Enhancement

- Klaro: fix toggle selectors [#339](https://github.com/duckduckgo/autoconsent/pull/339) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v8.1.0 (Wed Jan 10 2024)

#### 🚀 Enhancement

- Add a rule for ing.de [#337](https://github.com/duckduckgo/autoconsent/pull/337) ([@seia-soto](https://github.com/seia-soto))
- Add a rule for hema.com [#319](https://github.com/duckduckgo/autoconsent/pull/319) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Only use sites where the popup is open by default as examples [#336](https://github.com/duckduckgo/autoconsent/pull/336) ([@sammacbeth](https://github.com/sammacbeth))
- Test a subset of sites found in the coverage crawl in CI [#323](https://github.com/duckduckgo/autoconsent/pull/323) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v8.0.0 (Sat Jan 06 2024)

#### 💥 Breaking Change

- single selector in hide rules [#334](https://github.com/duckduckgo/autoconsent/pull/334) ([@muodov](https://github.com/muodov))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 4 updates [#328](https://github.com/duckduckgo/autoconsent/pull/328) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v7.1.0 (Wed Jan 03 2024)

#### 🚀 Enhancement

- iWink rule [#123](https://github.com/duckduckgo/autoconsent/pull/123) ([@Tomassie91](https://github.com/Tomassie91) [@muodov](https://github.com/muodov))
- Improve Tealium support [#315](https://github.com/duckduckgo/autoconsent/pull/315) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Monthly Coverage data update [#330](https://github.com/duckduckgo/autoconsent/pull/330) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 4

- [@Tomassie91](https://github.com/Tomassie91)
- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v7.0.0 (Thu Dec 28 2023)

#### 💥 Breaking Change

- Fix CSP errors when running eval rules in MV3 extension [#318](https://github.com/duckduckgo/autoconsent/pull/318) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.7.0 (Thu Dec 28 2023)

#### 🚀 Enhancement

- Add a rule for ciaopeople.it [#320](https://github.com/duckduckgo/autoconsent/pull/320) ([@seia-soto](https://github.com/seia-soto) [@muodov](https://github.com/muodov))
- Add a rule for roofingmegastore.co.uk [#325](https://github.com/duckduckgo/autoconsent/pull/325) ([@seia-soto](https://github.com/seia-soto))
- Add a rule for csu-landtag.de [#324](https://github.com/duckduckgo/autoconsent/pull/324) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 2

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.6.1 (Wed Dec 27 2023)

#### 🐛 Bug Fix

- Add a deferred check for usercentrics [#322](https://github.com/duckduckgo/autoconsent/pull/322) ([@seia-soto](https://github.com/seia-soto))

#### Authors: 1

- HoJeong Go ([@seia-soto](https://github.com/seia-soto))

---

# v6.6.0 (Wed Dec 20 2023)

#### 🚀 Enhancement

- Add rule for opera.com [#314](https://github.com/duckduckgo/autoconsent/pull/314) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.5.0 (Tue Dec 19 2023)

#### 🚀 Enhancement

- Blocksy CMP [#313](https://github.com/duckduckgo/autoconsent/pull/313) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Do not click on the youtube consent page [#311](https://github.com/duckduckgo/autoconsent/pull/311) ([@muodov](https://github.com/muodov))
- Monthly Coverage data update [#307](https://github.com/duckduckgo/autoconsent/pull/307) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 3 updates [#312](https://github.com/duckduckgo/autoconsent/pull/312) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group with 5 updates [#309](https://github.com/duckduckgo/autoconsent/pull/309) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump the dev-dependencies group with 5 updates [#308](https://github.com/duckduckgo/autoconsent/pull/308) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v6.4.3 (Mon Dec 04 2023)

#### 🐛 Bug Fix

- Cookiebot fixes [#304](https://github.com/duckduckgo/autoconsent/pull/304) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.4.2 (Mon Dec 04 2023)

#### 🐛 Bug Fix

- Add a rule for CookieYes [#306](https://github.com/duckduckgo/autoconsent/pull/306) ([@muodov](https://github.com/muodov))
- Add a rule for yahoo pop-up [#305](https://github.com/duckduckgo/autoconsent/pull/305) ([@muodov](https://github.com/muodov))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 3 updates [#303](https://github.com/duckduckgo/autoconsent/pull/303) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.4.1 (Mon Nov 27 2023)

#### 🐛 Bug Fix

- CCPA fix for Sourcepoint [#302](https://github.com/duckduckgo/autoconsent/pull/302) ([@muodov](https://github.com/muodov))
- Group dependabot PRs [#299](https://github.com/duckduckgo/autoconsent/pull/299) ([@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#293](https://github.com/duckduckgo/autoconsent/pull/293) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump the dev-dependencies group with 6 updates [#300](https://github.com/duckduckgo/autoconsent/pull/300) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump typescript from 5.2.2 to 5.3.2 [#298](https://github.com/duckduckgo/autoconsent/pull/298) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.53.0 to 8.54.0 [#297](https://github.com/duckduckgo/autoconsent/pull/297) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump esbuild from 0.19.5 to 0.19.6 [#295](https://github.com/duckduckgo/autoconsent/pull/295) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.39.0 to 1.40.0 [#294](https://github.com/duckduckgo/autoconsent/pull/294) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v6.4.0 (Mon Nov 20 2023)

#### 🚀 Enhancement

- Add a rule for nature.com [#290](https://github.com/duckduckgo/autoconsent/pull/290) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Takealot fix [#292](https://github.com/duckduckgo/autoconsent/pull/292) ([@muodov](https://github.com/muodov))
- Monthly Coverage data update [#289](https://github.com/duckduckgo/autoconsent/pull/289) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### Authors: 3

- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v6.3.0 (Tue Nov 14 2023)

#### 🚀 Enhancement

- Some optimizations [#283](https://github.com/duckduckgo/autoconsent/pull/283) ([@muodov](https://github.com/muodov))
- Bump web-ext from 7.7.0 to 7.8.0 [#284](https://github.com/duckduckgo/autoconsent/pull/284) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Bump chai and @types/chai [#285](https://github.com/duckduckgo/autoconsent/pull/285) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/mocha from 10.0.1 to 10.0.4 [#286](https://github.com/duckduckgo/autoconsent/pull/286) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🔩 Dependency Updates

- Bump @types/chrome from 0.0.245 to 0.0.251 [#287](https://github.com/duckduckgo/autoconsent/pull/287) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.2.0 (Fri Nov 10 2023)

#### 🚀 Enhancement

- Bump eslint from 8.48.0 to 8.53.0 [#279](https://github.com/duckduckgo/autoconsent/pull/279) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.38.0 to 1.39.0 [#272](https://github.com/duckduckgo/autoconsent/pull/272) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.37.1 to 1.38.0 [#256](https://github.com/duckduckgo/autoconsent/pull/256) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Add rule for almacmp [#281](https://github.com/duckduckgo/autoconsent/pull/281) ([@muodov](https://github.com/muodov))
- add rule for tropicfeel.com (shopify site) [#280](https://github.com/duckduckgo/autoconsent/pull/280) ([@muodov](https://github.com/muodov))
- Bump esbuild from 0.19.2 to 0.19.5 [#273](https://github.com/duckduckgo/autoconsent/pull/273) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Monthly Coverage data update [#277](https://github.com/duckduckgo/autoconsent/pull/277) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#266](https://github.com/duckduckgo/autoconsent/pull/266) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))
- Bump version of asana sync action [#260](https://github.com/duckduckgo/autoconsent/pull/260) ([@sammacbeth](https://github.com/sammacbeth))
- Add asana sync for PRs [#258](https://github.com/duckduckgo/autoconsent/pull/258) ([@sammacbeth](https://github.com/sammacbeth))
- Monthly Coverage data update [#253](https://github.com/duckduckgo/autoconsent/pull/253) (dax@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth))

#### ⚠️ Pushed to `main`

- Final fix of asana project ID ([@sammacbeth](https://github.com/sammacbeth))
- Fix Asana project ID ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump @puppeteer/replay from 2.13.3 to 2.13.4 [#264](https://github.com/duckduckgo/autoconsent/pull/264) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump typescript from 5.1.6 to 5.2.2 [#251](https://github.com/duckduckgo/autoconsent/pull/251) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chai from 4.3.5 to 4.3.6 [#250](https://github.com/duckduckgo/autoconsent/pull/250) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump auto from 11.0.1 to 11.0.4 [#247](https://github.com/duckduckgo/autoconsent/pull/247) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Dax the Deployer (dax@duckduckgo.com)
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v6.1.1 (Thu Sep 14 2023)

#### 🐛 Bug Fix

- Update test site domain [#252](https://github.com/duckduckgo/autoconsent/pull/252) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v6.1.0 (Tue Sep 12 2023)

#### 🚀 Enhancement

- Bump web-ext from 7.6.2 to 7.7.0 [#249](https://github.com/duckduckgo/autoconsent/pull/249) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Add rule for activobank.pt [#244](https://github.com/duckduckgo/autoconsent/pull/244) ([@muodov](https://github.com/muodov))
- Update trustarc-frame.ts [#235](https://github.com/duckduckgo/autoconsent/pull/235) ([@hyebahi](https://github.com/hyebahi))

#### 🔩 Dependency Updates

- Bump @types/chrome from 0.0.243 to 0.0.245 [#245](https://github.com/duckduckgo/autoconsent/pull/245) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump tslib from 2.6.1 to 2.6.2 [#242](https://github.com/duckduckgo/autoconsent/pull/242) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump chai from 4.3.7 to 4.3.8 [#241](https://github.com/duckduckgo/autoconsent/pull/241) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.36.2 to 1.37.1 [#239](https://github.com/duckduckgo/autoconsent/pull/239) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump esbuild from 0.18.11 to 0.19.2 [#234](https://github.com/duckduckgo/autoconsent/pull/234) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @puppeteer/replay from 2.13.2 to 2.13.3 [#222](https://github.com/duckduckgo/autoconsent/pull/222) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.242 to 0.0.243 [#221](https://github.com/duckduckgo/autoconsent/pull/221) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump auto from 10.46.0 to 11.0.1 [#233](https://github.com/duckduckgo/autoconsent/pull/233) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@hyebahi](https://github.com/hyebahi)
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v6.0.0 (Tue Aug 22 2023)

#### 💥 Breaking Change

- Inline evals [#236](https://github.com/duckduckgo/autoconsent/pull/236) ([@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- August crawl data [#238](https://github.com/duckduckgo/autoconsent/pull/238) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 2

- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v5.3.0 (Wed Aug 09 2023)

#### 🚀 Enhancement

- Fix the target ES version to avoid surprises downstream [#227](https://github.com/duckduckgo/autoconsent/pull/227) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v5.2.0 (Thu Aug 03 2023)

#### 🚀 Enhancement

- Bump tslib from 2.5.3 to 2.6.1 [#217](https://github.com/duckduckgo/autoconsent/pull/217) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @puppeteer/replay from 2.11.0 to 2.13.2 [#216](https://github.com/duckduckgo/autoconsent/pull/216) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.45.0 to 8.46.0 [#215](https://github.com/duckduckgo/autoconsent/pull/215) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Bump @types/chrome from 0.0.241 to 0.0.242 [#218](https://github.com/duckduckgo/autoconsent/pull/218) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add rules for twitch.tv and kleinanzeigen.de [#220](https://github.com/duckduckgo/autoconsent/pull/220) ([@muodov](https://github.com/muodov))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v5.1.0 (Mon Jul 31 2023)

#### 🚀 Enhancement

- Bump @playwright/test from 1.35.1 to 1.36.2 [#213](https://github.com/duckduckgo/autoconsent/pull/213) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Fix usercentrics-api [#214](https://github.com/duckduckgo/autoconsent/pull/214) ([@muodov](https://github.com/muodov))

#### 🔩 Dependency Updates

- Bump eslint from 8.43.0 to 8.45.0 [#208](https://github.com/duckduckgo/autoconsent/pull/208) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.237 to 0.0.241 [#206](https://github.com/duckduckgo/autoconsent/pull/206) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @typescript-eslint/parser from 5.60.0 to 5.62.0 [#203](https://github.com/duckduckgo/autoconsent/pull/203) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v5.0.1 (Tue Jul 18 2023)

#### 🐛 Bug Fix

- Fix burpee rule matching and add new rule [#211](https://github.com/duckduckgo/autoconsent/pull/211) ([@sammacbeth](https://github.com/sammacbeth))
- Add July crawl data [#199](https://github.com/duckduckgo/autoconsent/pull/199) ([@sammacbeth](https://github.com/sammacbeth))
- Build with ESBuild [#204](https://github.com/duckduckgo/autoconsent/pull/204) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v5.0.0 (Thu Jul 13 2023)

#### 💥 Breaking Change

- Bump typescript from 4.9.5 to 5.1.6 [#196](https://github.com/duckduckgo/autoconsent/pull/196) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🚀 Enhancement

- Cancel prehide rules if the pop-up takes too long to appear [#205](https://github.com/duckduckgo/autoconsent/pull/205) ([@muodov](https://github.com/muodov))
- Bump @playwright/test from 1.33.0 to 1.35.1 [#191](https://github.com/duckduckgo/autoconsent/pull/191) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v4.4.0 (Tue Jul 11 2023)

#### 🚀 Enhancement

- Support Chrome recorder generated selectors [#148](https://github.com/duckduckgo/autoconsent/pull/148) ([@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- Add initial coverage data [#188](https://github.com/duckduckgo/autoconsent/pull/188) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.3.3 (Thu Jun 22 2023)

#### 🐛 Bug Fix

- Remove wait from detectCmp step [#189](https://github.com/duckduckgo/autoconsent/pull/189) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.3.2 (Wed Jun 21 2023)

#### 🐛 Bug Fix

- Limit triggering of nba.com rule [#187](https://github.com/duckduckgo/autoconsent/pull/187) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.3.1 (Tue Jun 20 2023)

#### 🐛 Bug Fix

- Bump @typescript-eslint/eslint-plugin from 5.59.11 to 5.60.0 [#186](https://github.com/duckduckgo/autoconsent/pull/186) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chai from 4.3.4 to 4.3.5 [#183](https://github.com/duckduckgo/autoconsent/pull/183) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- added nba.com notice rule and test and modified oneTrust rule class [#172](https://github.com/duckduckgo/autoconsent/pull/172) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))

#### 🔩 Dependency Updates

- Bump @typescript-eslint/parser from 5.59.2 to 5.60.0 [#185](https://github.com/duckduckgo/autoconsent/pull/185) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.40.0 to 8.43.0 [#184](https://github.com/duckduckgo/autoconsent/pull/184) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Amanda RASOLOFOTSARA ([@icodebyamanda](https://github.com/icodebyamanda))
- euw-arasolofotsara1 (arasolofotsara@duckduckgo.com)

---

# v4.3.0 (Tue Jun 20 2023)

#### 🚀 Enhancement

- add batch of rules and tests for banners reported by users [#181](https://github.com/duckduckgo/autoconsent/pull/181) (arasolofotsara@duckduckgo.com [@sammacbeth](https://github.com/sammacbeth) [@icodebyamanda](https://github.com/icodebyamanda))

#### Authors: 3

- Amanda RASOLOFOTSARA ([@icodebyamanda](https://github.com/icodebyamanda))
- euw-arasolofotsara1 (arasolofotsara@duckduckgo.com)
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.2.0 (Mon Jun 19 2023)

#### 🚀 Enhancement

- Bump @typescript-eslint/eslint-plugin from 5.45.1 to 5.59.2 [#143](https://github.com/duckduckgo/autoconsent/pull/143) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump web-ext from 7.4.0 to 7.6.2 [#145](https://github.com/duckduckgo/autoconsent/pull/145) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @typescript-eslint/parser from 5.51.0 to 5.59.2 [#146](https://github.com/duckduckgo/autoconsent/pull/146) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.30.0 to 1.33.0 [#147](https://github.com/duckduckgo/autoconsent/pull/147) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🐛 Bug Fix

- Round 2: Add to US top sites optOut banners rules and tests [#175](https://github.com/duckduckgo/autoconsent/pull/175) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- added verification to check if user's optout on TrustArc CMP has been set [#159](https://github.com/duckduckgo/autoconsent/pull/159) ([@hyebahi](https://github.com/hyebahi) [@sammacbeth](https://github.com/sammacbeth))
- Added rule for cookiefirst [#177](https://github.com/duckduckgo/autoconsent/pull/177) ([@kunalvirk](https://github.com/kunalvirk))
- Bump @typescript-eslint/eslint-plugin from 5.59.5 to 5.59.11 [#182](https://github.com/duckduckgo/autoconsent/pull/182) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump tslib from 2.5.0 to 2.5.3 [#179](https://github.com/duckduckgo/autoconsent/pull/179) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.235 to 0.0.237 [#173](https://github.com/duckduckgo/autoconsent/pull/173) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @rollup/plugin-typescript from 11.1.0 to 11.1.1 [#161](https://github.com/duckduckgo/autoconsent/pull/161) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- rewrote CMP Ketch to include US in the rules [#171](https://github.com/duckduckgo/autoconsent/pull/171) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- added 2 US CMP optOut rules and tests [#168](https://github.com/duckduckgo/autoconsent/pull/168) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Round 2: added 5 notice banner rules and tests top US sites [#167](https://github.com/duckduckgo/autoconsent/pull/167) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- added 4 notice banner rules and tests top sites [#164](https://github.com/duckduckgo/autoconsent/pull/164) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add xhamster.com custom US notice banner rule and test [#154](https://github.com/duckduckgo/autoconsent/pull/154) (arasolofotsara@duckduckgo.com [@muodov](https://github.com/muodov) [@icodebyamanda](https://github.com/icodebyamanda))
- Add youporn custom notice banner's rule and test [#158](https://github.com/duckduckgo/autoconsent/pull/158) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add pornpics custom US notice banner rule and test [#156](https://github.com/duckduckgo/autoconsent/pull/156) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add whitepages custom US notice banner rule and test [#155](https://github.com/duckduckgo/autoconsent/pull/155) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add the cmp wpcc rule and test to notice banners [#157](https://github.com/duckduckgo/autoconsent/pull/157) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Bump @types/chrome from 0.0.234 to 0.0.235 [#149](https://github.com/duckduckgo/autoconsent/pull/149) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.206 to 0.0.234 [#144](https://github.com/duckduckgo/autoconsent/pull/144) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Tweak the Civic rule [#131](https://github.com/duckduckgo/autoconsent/pull/131) ([@muodov](https://github.com/muodov))

#### 🔩 Dependency Updates

- Bump auto from 10.42.0 to 10.46.0 [#162](https://github.com/duckduckgo/autoconsent/pull/162) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.36.0 to 8.40.0 [#153](https://github.com/duckduckgo/autoconsent/pull/153) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @typescript-eslint/eslint-plugin from 5.59.2 to 5.59.5 [#152](https://github.com/duckduckgo/autoconsent/pull/152) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @rollup/plugin-typescript from 11.0.0 to 11.1.0 [#151](https://github.com/duckduckgo/autoconsent/pull/151) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 7

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@hyebahi](https://github.com/hyebahi)
- Amanda RASOLOFOTSARA ([@icodebyamanda](https://github.com/icodebyamanda))
- euw-arasolofotsara1 (arasolofotsara@duckduckgo.com)
- Kunal Virk ([@kunalvirk](https://github.com/kunalvirk))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.1.3 (Tue Feb 14 2023)

#### 🐛 Bug Fix

- Reduce triggering of coinbase and theverge rules [#101](https://github.com/duckduckgo/autoconsent/pull/101) ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump tslib from 2.4.1 to 2.5.0 [#97](https://github.com/duckduckgo/autoconsent/pull/97) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump auto from 10.37.6 to 10.42.0 [#98](https://github.com/duckduckgo/autoconsent/pull/98) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.31.0 to 8.34.0 [#100](https://github.com/duckduckgo/autoconsent/pull/100) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.1.2 (Thu Feb 09 2023)

#### 🐛 Bug Fix

- New rules [#95](https://github.com/duckduckgo/autoconsent/pull/95) ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump mocha from 10.1.0 to 10.2.0 [#64](https://github.com/duckduckgo/autoconsent/pull/64) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @playwright/test from 1.24.2 to 1.30.0 [#92](https://github.com/duckduckgo/autoconsent/pull/92) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump typescript from 4.8.4 to 4.9.5 [#93](https://github.com/duckduckgo/autoconsent/pull/93) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @rollup/plugin-typescript from 10.0.1 to 11.0.0 [#89](https://github.com/duckduckgo/autoconsent/pull/89) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @typescript-eslint/parser from 5.46.1 to 5.51.0 [#94](https://github.com/duckduckgo/autoconsent/pull/94) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.1.1 (Tue Jan 24 2023)

#### 🐛 Bug Fix

- Add a test cosmetic rule [#91](https://github.com/duckduckgo/autoconsent/pull/91) ([@muodov](https://github.com/muodov))

#### Authors: 1

- Maxim Tsoy ([@muodov](https://github.com/muodov))

---

# v4.1.0 (Tue Jan 17 2023)

#### 🚀 Enhancement

- Cosmetic rules [#67](https://github.com/duckduckgo/autoconsent/pull/67) ([@muodov](https://github.com/muodov))
- Extension Devtools [#42](https://github.com/duckduckgo/autoconsent/pull/42) ([@sammacbeth](https://github.com/sammacbeth) [@muodov](https://github.com/muodov))

#### 🐛 Bug Fix

- Cleaning up invalid tests [#49](https://github.com/duckduckgo/autoconsent/pull/49) ([@sammacbeth](https://github.com/sammacbeth))
- Fix type warning on bundle. [#83](https://github.com/duckduckgo/autoconsent/pull/83) ([@sammacbeth](https://github.com/sammacbeth))
- Add broken site issue template [#69](https://github.com/duckduckgo/autoconsent/pull/69) ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump @rollup/plugin-json from 5.0.2 to 6.0.0 [#72](https://github.com/duckduckgo/autoconsent/pull/72) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.204 to 0.0.206 [#85](https://github.com/duckduckgo/autoconsent/pull/85) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump eslint from 8.29.0 to 8.31.0 [#84](https://github.com/duckduckgo/autoconsent/pull/84) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v4.0.0 (Wed Dec 14 2022)

#### 💥 Breaking Change

- Bump @rollup/plugin-json from 4.1.0 to 5.0.2 [#61](https://github.com/duckduckgo/autoconsent/pull/61) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @rollup/plugin-typescript from 8.3.2 to 10.0.1 [#58](https://github.com/duckduckgo/autoconsent/pull/58) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### 🚀 Enhancement

- Bump @typescript-eslint/parser from 5.42.1 to 5.45.1 [#60](https://github.com/duckduckgo/autoconsent/pull/60) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @typescript-eslint/eslint-plugin from 5.42.1 to 5.45.1 [#59](https://github.com/duckduckgo/autoconsent/pull/59) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Add cookiealert CMP (cookiebot variant) [#47](https://github.com/duckduckgo/autoconsent/pull/47) ([@sammacbeth](https://github.com/sammacbeth))

#### 🐛 Bug Fix

- Bump @typescript-eslint/parser from 5.45.1 to 5.46.1 [#65](https://github.com/duckduckgo/autoconsent/pull/65) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump @types/chrome from 0.0.188 to 0.0.204 [#63](https://github.com/duckduckgo/autoconsent/pull/63) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Fix Sourcepoint CCPA popup handling [#57](https://github.com/duckduckgo/autoconsent/pull/57) ([@muodov](https://github.com/muodov))
- Fix typescript warnings [#56](https://github.com/duckduckgo/autoconsent/pull/56) ([@sammacbeth](https://github.com/sammacbeth))
- Bump tslib from 2.4.0 to 2.4.1 [#52](https://github.com/duckduckgo/autoconsent/pull/52) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump chai from 4.3.6 to 4.3.7 [#51](https://github.com/duckduckgo/autoconsent/pull/51) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Lint all code and rules in CI [#44](https://github.com/duckduckgo/autoconsent/pull/44) ([@sammacbeth](https://github.com/sammacbeth))
- Reduce triggering of affinity.serif.com rule [#45](https://github.com/duckduckgo/autoconsent/pull/45) ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump eslint from 8.28.0 to 8.29.0 [#62](https://github.com/duckduckgo/autoconsent/pull/62) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump mocha and @types/mocha [#53](https://github.com/duckduckgo/autoconsent/pull/53) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump web-ext from 7.3.0 to 7.4.0 [#54](https://github.com/duckduckgo/autoconsent/pull/54) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v3.0.4 (Mon Nov 21 2022)

#### 🐛 Bug Fix

- Fix sourcepoint prehiding; Remove sourcepoint-top. [#50](https://github.com/duckduckgo/autoconsent/pull/50) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v3.0.3 (Fri Nov 18 2022)

#### 🐛 Bug Fix

- Fix borlabs tests. [#43](https://github.com/duckduckgo/autoconsent/pull/43) ([@sammacbeth](https://github.com/sammacbeth))
- Fix reddit [#46](https://github.com/duckduckgo/autoconsent/pull/46) ([@sammacbeth](https://github.com/sammacbeth))
- Add extra options for Jenkins to improve test reliability. [#48](https://github.com/duckduckgo/autoconsent/pull/48) ([@sammacbeth](https://github.com/sammacbeth))
- Fix popup showing after opt-out complete on stackoverflow.com [#41](https://github.com/duckduckgo/autoconsent/pull/41) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v3.0.2 (Fri Nov 04 2022)

#### 🐛 Bug Fix

- Ignore Sourcepoint cookie paywall [#40](https://github.com/duckduckgo/autoconsent/pull/40) ([@sammacbeth](https://github.com/sammacbeth))

#### Authors: 1

- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))

---

# v3.0.1 (Thu Nov 03 2022)

#### 🐛 Bug Fix

- Use auto to automate releases on PR merge. [#37](https://github.com/duckduckgo/autoconsent/pull/37) ([@sammacbeth](https://github.com/sammacbeth))
- Remove asus rule [#38](https://github.com/duckduckgo/autoconsent/pull/38) ([@sammacbeth](https://github.com/sammacbeth))
- Slow down consentmanager popup check to prevent false positive. [#36](https://github.com/duckduckgo/autoconsent/pull/36) ([@sammacbeth](https://github.com/sammacbeth))
- Fix unwrapping of eval result array. [#33](https://github.com/duckduckgo/autoconsent/pull/33) ([@sammacbeth](https://github.com/sammacbeth))
- A bunch of site-specific rules + extension improvements [#30](https://github.com/duckduckgo/autoconsent/pull/30) ([@muodov](https://github.com/muodov) [@adewes](https://github.com/adewes))
- Optin hotfix [#31](https://github.com/duckduckgo/autoconsent/pull/31) ([@muodov](https://github.com/muodov))
- privacymanager.io + onetrust fix [#28](https://github.com/duckduckgo/autoconsent/pull/28) ([@muodov](https://github.com/muodov))
- Add rules for Sibbo (CMP) [#24](https://github.com/duckduckgo/autoconsent/pull/24) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add rules for Pubtech (CMP) [#25](https://github.com/duckduckgo/autoconsent/pull/25) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add more rules for IAB-supporting CMPs [#27](https://github.com/duckduckgo/autoconsent/pull/27) ([@muodov](https://github.com/muodov))
- Add rules for Axeptio (CMP) [#23](https://github.com/duckduckgo/autoconsent/pull/23) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- New rules [#26](https://github.com/duckduckgo/autoconsent/pull/26) ([@muodov](https://github.com/muodov))
- Added rules to monzo.com (US coverage) [#22](https://github.com/duckduckgo/autoconsent/pull/22) (arasolofotsara@duckduckgo.com [@icodebyamanda](https://github.com/icodebyamanda))
- Add rule for affinity.serif.com [#21](https://github.com/duckduckgo/autoconsent/pull/21) ([@muodov](https://github.com/muodov))
- Use new jenkins node [#20](https://github.com/duckduckgo/autoconsent/pull/20) ([@sammacbeth](https://github.com/sammacbeth))
- Fix manifest copy paths [#19](https://github.com/duckduckgo/autoconsent/pull/19) ([@muodov](https://github.com/muodov))
- 2.1.0 [#18](https://github.com/duckduckgo/autoconsent/pull/18) ([@muodov](https://github.com/muodov))
- Support for MV2 on Firefox. [#16](https://github.com/duckduckgo/autoconsent/pull/16) ([@sammacbeth](https://github.com/sammacbeth))
- Opt in improvements [#17](https://github.com/duckduckgo/autoconsent/pull/17) ([@muodov](https://github.com/muodov))
- 2.0.0 [#15](https://github.com/duckduckgo/autoconsent/pull/15) ([@muodov](https://github.com/muodov))
- Fat content script architecture [#14](https://github.com/duckduckgo/autoconsent/pull/14) ([@muodov](https://github.com/muodov))
- Setup Jenkins multibranch testing [#13](https://github.com/duckduckgo/autoconsent/pull/13) ([@sammacbeth](https://github.com/sammacbeth))
- More UK coverage [#12](https://github.com/duckduckgo/autoconsent/pull/12) ([@jdorweiler](https://github.com/jdorweiler))
- v1.0.7 [#11](https://github.com/duckduckgo/autoconsent/pull/11) ([@muodov](https://github.com/muodov))
- Some cosmetic fixes [#10](https://github.com/duckduckgo/autoconsent/pull/10) ([@muodov](https://github.com/muodov))
- Convert OneTrust rule to JS [#9](https://github.com/duckduckgo/autoconsent/pull/9) ([@muodov](https://github.com/muodov))
- Fix popup detection [#4](https://github.com/duckduckgo/autoconsent/pull/4) ([@muodov](https://github.com/muodov))
- revert visible change [#8](https://github.com/duckduckgo/autoconsent/pull/8) ([@jdorweiler](https://github.com/jdorweiler))
- Add more tests [#6](https://github.com/duckduckgo/autoconsent/pull/6) ([@jdorweiler](https://github.com/jdorweiler) [@sammacbeth](https://github.com/sammacbeth))
- v1.0.4 [#5](https://github.com/duckduckgo/autoconsent/pull/5) ([@jdorweiler](https://github.com/jdorweiler))
- More rules for DE sites [#3](https://github.com/duckduckgo/autoconsent/pull/3) ([@jdorweiler](https://github.com/jdorweiler))
- more CMP rules [#1](https://github.com/duckduckgo/autoconsent/pull/1) ([@jdorweiler](https://github.com/jdorweiler))

#### ⚠️ Pushed to `main`

- 3.0.0 ([@adewes](https://github.com/adewes))
- 2.2.1 ([@muodov](https://github.com/muodov))
- Minor flicker fix for uniconsent ([@muodov](https://github.com/muodov))
- 2.2.0 ([@muodov](https://github.com/muodov))
- 2.1.2 ([@sammacbeth](https://github.com/sammacbeth))
- 2.1.1 ([@muodov](https://github.com/muodov))
- 1.0.8 ([@jdorweiler](https://github.com/jdorweiler))
- 1.0.6 ([@muodov](https://github.com/muodov))
- 1.0.5 ([@jdorweiler](https://github.com/jdorweiler))
- v1.0.3 ([@jdorweiler](https://github.com/jdorweiler))
- Publish to duckduckgo's npm. ([@sammacbeth](https://github.com/sammacbeth))
- 1.0.2 ([@sammacbeth](https://github.com/sammacbeth))
- Onetrust fixes. ([@sammacbeth](https://github.com/sammacbeth))
- 1.0.1 ([@sammacbeth](https://github.com/sammacbeth))
- Wait longer before unhiding on Consent-o-matic CMPs ([@sammacbeth](https://github.com/sammacbeth))
- 1.0.0 ([@sammacbeth](https://github.com/sammacbeth))
- cancer.org -> Onetrust ([@sammacbeth](https://github.com/sammacbeth))
- forums.cpanel.net -> cookiebot ([@sammacbeth](https://github.com/sammacbeth))
- Add prehide selectors to rules ([@sammacbeth](https://github.com/sammacbeth))
- Support for prehide rules ([@sammacbeth](https://github.com/sammacbeth))
- Support auto-optout in test addon. ([@sammacbeth](https://github.com/sammacbeth))
- Add klaro ([@sammacbeth](https://github.com/sammacbeth))
- Prepare to support prehiding. ([@sammacbeth](https://github.com/sammacbeth))
- 0.10.0 ([@sammacbeth](https://github.com/sammacbeth))
- Revert "expatica.com changed CMP." ([@sammacbeth](https://github.com/sammacbeth))
- Sourcepoint: unhide elements after rule completes ([@sammacbeth](https://github.com/sammacbeth))
- Add undohide rule for removing CSS hiding rules ([@sammacbeth](https://github.com/sammacbeth))
- expatica.com changed CMP. ([@sammacbeth](https://github.com/sammacbeth))
- 0.9.4 ([@sammacbeth](https://github.com/sammacbeth))
- Cookiebot fixes ([@sammacbeth](https://github.com/sammacbeth))
- Remove uniconsent ([@sammacbeth](https://github.com/sammacbeth))
- Cookie law info fix ([@sammacbeth](https://github.com/sammacbeth))
- 0.9.3 ([@sammacbeth](https://github.com/sammacbeth))
- More region skipping ([@sammacbeth](https://github.com/sammacbeth))
- Fix rule builder ([@sammacbeth](https://github.com/sammacbeth))
- Break out of detection when an exception occurs. ([@sammacbeth](https://github.com/sammacbeth))
- Wait for popups too ([@sammacbeth](https://github.com/sammacbeth))
- 0.9.2 ([@sammacbeth](https://github.com/sammacbeth))
- Test stability improvements ([@sammacbeth](https://github.com/sammacbeth))
- Use built-in screenshotting ([@sammacbeth](https://github.com/sammacbeth))
- Remove unused CMPs ([@sammacbeth](https://github.com/sammacbeth))
- 0.9.1 ([@sammacbeth](https://github.com/sammacbeth))
- More test coverage ([@sammacbeth](https://github.com/sammacbeth))
- Sourcepoint DNS fix. ([@sammacbeth](https://github.com/sammacbeth))
- Account for regional differences in tests ([@sammacbeth](https://github.com/sammacbeth))
- Test spec tweaks ([@sammacbeth](https://github.com/sammacbeth))
- Skip some tests based on region. ([@sammacbeth](https://github.com/sammacbeth))
- Update test runner to use describe ([@sammacbeth](https://github.com/sammacbeth))
- Add region to test names ([@sammacbeth](https://github.com/sammacbeth))
- Puppeteer frame detection fixes ([@sammacbeth](https://github.com/sammacbeth))
- 0.9.0 ([@sammacbeth](https://github.com/sammacbeth))
- Playwright tests ([@sammacbeth](https://github.com/sammacbeth))
- 0.8.1 ([@sammacbeth](https://github.com/sammacbeth))
- Fix for Onetrust on stack exchange sites. ([@sammacbeth](https://github.com/sammacbeth))
- Sourcepoint fix ([@sammacbeth](https://github.com/sammacbeth))
- 0.8.0 ([@sammacbeth](https://github.com/sammacbeth))
- Batch of CMP additions and fixes for US sites. ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.5 ([@sammacbeth](https://github.com/sammacbeth))
- Stricter TS config. ([@sammacbeth](https://github.com/sammacbeth))
- Drop onetrust-stackoverflow CMP ([@sammacbeth](https://github.com/sammacbeth))
- Add npm clean script ([@sammacbeth](https://github.com/sammacbeth))
- Test CMP update ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.4 ([@sammacbeth](https://github.com/sammacbeth))
- Make parallel rules an AND ([@sammacbeth](https://github.com/sammacbeth))
- Onetrust fixes ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.3 ([@sammacbeth](https://github.com/sammacbeth))
- Remove broken CMPs ([@sammacbeth](https://github.com/sammacbeth))
- Implement Evidon. ([@sammacbeth](https://github.com/sammacbeth))
- Consentmanager.net implementation. ([@sammacbeth](https://github.com/sammacbeth))
- Cybotcookiebot fixes and improvements. ([@sammacbeth](https://github.com/sammacbeth))
- Implement tealium CMP ([@sammacbeth](https://github.com/sammacbeth))
- TrustArc fixes and hiding. ([@sammacbeth](https://github.com/sammacbeth))
- Disable ez-cookie (broken) ([@sammacbeth](https://github.com/sammacbeth))
- Remove Sirdata (broken) ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.2 ([@sammacbeth](https://github.com/sammacbeth))
- Make hideElements a noop on puppeteer. ([@sammacbeth](https://github.com/sammacbeth))
- Fix puppeteer visibility detection ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.1 ([@sammacbeth](https://github.com/sammacbeth))
- Ensure everything gets built before publish ([@sammacbeth](https://github.com/sammacbeth))
- Create autoconsent rule for onetrust ([@sammacbeth](https://github.com/sammacbeth))
- 0.7.0 ([@sammacbeth](https://github.com/sammacbeth))
- More specific detection for cookiebot ([@sammacbeth](https://github.com/sammacbeth))
- Add API for disabling CMPs ([@sammacbeth](https://github.com/sammacbeth))
- 0.6.3 ([@sammacbeth](https://github.com/sammacbeth))
- Make consent-o-matic action method a string ([@sammacbeth](https://github.com/sammacbeth))
- More test cases ([@sammacbeth](https://github.com/sammacbeth))
- Fixes for the puppeteer tab implementation. ([@sammacbeth](https://github.com/sammacbeth))
- Minor CMP fixes ([@sammacbeth](https://github.com/sammacbeth))
- 0.6.2 ([@sammacbeth](https://github.com/sammacbeth))
- Addon version as a date ([@sammacbeth](https://github.com/sammacbeth))
- Clear frames on main frame change. ([@sammacbeth](https://github.com/sammacbeth))
- Hide popup while clicking it. ([@sammacbeth](https://github.com/sammacbeth))
- 0.6.1 ([@sammacbeth](https://github.com/sammacbeth))
- Fix rule builder when there are no consent-o-matic overrides ([@sammacbeth](https://github.com/sammacbeth))
- Fix publishing of .js files ([@sammacbeth](https://github.com/sammacbeth))
- 0.6.0 ([@sammacbeth](https://github.com/sammacbeth))
- Preparing for cross-platform support ([@sammacbeth](https://github.com/sammacbeth))
- Bump version ([@sammacbeth](https://github.com/sammacbeth))
- Add Google funding choices CMP ([@sammacbeth](https://github.com/sammacbeth))
- Cleanup broken CMPs ([@sammacbeth](https://github.com/sammacbeth))
- Add watch build script ([@sammacbeth](https://github.com/sammacbeth))
- Add update url ([@sammacbeth](https://github.com/sammacbeth))
- Fix sourcepoint implementation. ([@sammacbeth](https://github.com/sammacbeth))
- Bump consent-o-matic rules ([@sammacbeth](https://github.com/sammacbeth))
- Change extension ID and bump version ([@sammacbeth](https://github.com/sammacbeth))
- Add page action icons ([@sammacbeth](https://github.com/sammacbeth))
- Return early on detection if one returns true ([@sammacbeth](https://github.com/sammacbeth))
- Control running of opt out from a page action ([@sammacbeth](https://github.com/sammacbeth))
- 0.5.4 ([@sammacbeth](https://github.com/sammacbeth))
- Disable debugging messages in content-script. Fixes #18 ([@sammacbeth](https://github.com/sammacbeth))
- 0.5.3 ([@sammacbeth](https://github.com/sammacbeth))
- Use TCFv2 as the default test. ([@sammacbeth](https://github.com/sammacbeth))
- Updated version of quantcast ([@sammacbeth](https://github.com/sammacbeth))
- Update consent-o-matic rules ([@sammacbeth](https://github.com/sammacbeth))
- Google opt-out rule ([@sammacbeth](https://github.com/sammacbeth))
- Add privacy-mgmt CMP - new on theguardian.com ([@sammacbeth](https://github.com/sammacbeth))
- 0.5.2 ([@sammacbeth](https://github.com/sammacbeth))
- 0.5.1 ([@sammacbeth](https://github.com/sammacbeth))
- Update web-ext ([@sammacbeth](https://github.com/sammacbeth))
- Remove cosmetic rule breaking condor.de ([@sammacbeth](https://github.com/sammacbeth))
- Remove #cookiebanner - breaking on bamf.de ([@sammacbeth](https://github.com/sammacbeth))
- 0.5.0 ([@sammacbeth](https://github.com/sammacbeth))
- Extra bracket ([@sammacbeth](https://github.com/sammacbeth))
- Remove rule that breaks www.nomanssky.com ([@sammacbeth](https://github.com/sammacbeth))
- Remove rule that breaks www.huk.de ([@sammacbeth](https://github.com/sammacbeth))
- Remove rule breaking congstar.de ([@sammacbeth](https://github.com/sammacbeth))
- Remove problematic cosmetic rule ([@sammacbeth](https://github.com/sammacbeth))
- 0.4.0 ([@sammacbeth](https://github.com/sammacbeth))
- Export web module as cjs ([@sammacbeth](https://github.com/sammacbeth))
- Add rule exception for tommy.de ([@sammacbeth](https://github.com/sammacbeth))
- 0.3.3 ([@sammacbeth](https://github.com/sammacbeth))
- Fix rule is undefined error. ([@sammacbeth](https://github.com/sammacbeth))
- 0.3.2 ([@sammacbeth](https://github.com/sammacbeth))
- More new cosmetics ([@sammacbeth](https://github.com/sammacbeth))
- Add another future site. ([@sammacbeth](https://github.com/sammacbeth))
- New cosmetics rules for sites in issue #6 ([@sammacbeth](https://github.com/sammacbeth))
- Add Drupal CMP ([@sammacbeth](https://github.com/sammacbeth))
- Add InternetBrands CMP ([@sammacbeth](https://github.com/sammacbeth))
- Add Cevent ([@sammacbeth](https://github.com/sammacbeth))
- Improve Sourcepoint reliability. ([@sammacbeth](https://github.com/sammacbeth))
- Add Clarip CMP ([@sammacbeth](https://github.com/sammacbeth))
- Fix case where non-Cookiebot providers use the CookieConsent global ([@sammacbeth](https://github.com/sammacbeth))
- Add Sourcepoint CMP ([@sammacbeth](https://github.com/sammacbeth))
- Add .gdprPopup cosmetic rule. Fixes #3. ([@sammacbeth](https://github.com/sammacbeth))
- Add cookies-overlay rule. Fixes #4 ([@sammacbeth](https://github.com/sammacbeth))
- Hotfix medium scroll-lock ([@sammacbeth](https://github.com/sammacbeth))
- Remove chip and focus specific cosmetics ([@sammacbeth](https://github.com/sammacbeth))
- Disable cmsCookieNotification ([@sammacbeth](https://github.com/sammacbeth))
- 0.3.1 ([@sammacbeth](https://github.com/sammacbeth))
- Fix tagcommander CMP not detecting frame. ([@sammacbeth](https://github.com/sammacbeth))
- Update readme.md ([@sammacbeth](https://github.com/sammacbeth))
- Fix the test extension. ([@sammacbeth](https://github.com/sammacbeth))
- Updated cosmetics. ([@sammacbeth](https://github.com/sammacbeth))
- Add Civic CMP. ([@sammacbeth](https://github.com/sammacbeth))
- Implement termly consent banner. ([@sammacbeth](https://github.com/sammacbeth))
- More cosmetic improvements. ([@sammacbeth](https://github.com/sammacbeth))
- Cosmetic fix for bussgeldkatalog.de ([@sammacbeth](https://github.com/sammacbeth))
- 0.3.0 ([@sammacbeth](https://github.com/sammacbeth))
- Defer rule resolution on checkTab function. Use `checked` method to wait ([@sammacbeth](https://github.com/sammacbeth))
- Additional cookie banner cosmetics. ([@sammacbeth](https://github.com/sammacbeth))
- Don't auto-reload test extension ([@sammacbeth](https://github.com/sammacbeth))
- Fix admiral consent. ([@sammacbeth](https://github.com/sammacbeth))
- Testing sidebar improvements. ([@sammacbeth](https://github.com/sammacbeth))
- Fix catch eval errors. ([@sammacbeth](https://github.com/sammacbeth))
- Fix screenshot paths ([@sammacbeth](https://github.com/sammacbeth))
- Catch eval errors. ([@sammacbeth](https://github.com/sammacbeth))
- Remove protocol from screenshot path. ([@sammacbeth](https://github.com/sammacbeth))
- Add job summary output. ([@sammacbeth](https://github.com/sammacbeth))
- Add admiral CMP. ([@sammacbeth](https://github.com/sammacbeth))
- More cosmetics. ([@sammacbeth](https://github.com/sammacbeth))
- Add CMP for entrepreneur.com ([@sammacbeth](https://github.com/sammacbeth))
- Add w18lara cmp ([@sammacbeth](https://github.com/sammacbeth))
- Future cmp. ([@sammacbeth](https://github.com/sammacbeth))
- Add Sirdata CMP. ([@sammacbeth](https://github.com/sammacbeth))
- Tagcommander fixes ([@sammacbeth](https://github.com/sammacbeth))
- Add faktor.io CMP ([@sammacbeth](https://github.com/sammacbeth))
- Improve testing extension with cosmetics. ([@sammacbeth](https://github.com/sammacbeth))
- Add new cosmetic rules ([@sammacbeth](https://github.com/sammacbeth))
- 0.2.0 ([@sammacbeth](https://github.com/sammacbeth))
- npm audit fix ([@sammacbeth](https://github.com/sammacbeth))
- Make content script messaging pluggable ([@sammacbeth](https://github.com/sammacbeth))
- Remove 'frame' message and use webNavigation API instead. ([@sammacbeth](https://github.com/sammacbeth))
- 0.1.0 ([@sammacbeth](https://github.com/sammacbeth))
- Fix the crawler. ([@sammacbeth](https://github.com/sammacbeth))
- Add cosmetic rules in JSON form. ([@sammacbeth](https://github.com/sammacbeth))
- Fix asus opt-out. ([@sammacbeth](https://github.com/sammacbeth))
- 0.0.7 ([@sammacbeth](https://github.com/sammacbeth))
- Remove cosmetics from project ([@sammacbeth](https://github.com/sammacbeth))
- Add Wikia CMP ([@sammacbeth](https://github.com/sammacbeth))
- Fix some issues on tagcommander ([@sammacbeth](https://github.com/sammacbeth))
- Add sidebar to test extension ([@sammacbeth](https://github.com/sammacbeth))
- 0.0.6 ([@sammacbeth](https://github.com/sammacbeth))
- Make webextension listener sync ([@sammacbeth](https://github.com/sammacbeth))
- 0.0.5 ([@sammacbeth](https://github.com/sammacbeth))
- Cleaning. ([@sammacbeth](https://github.com/sammacbeth))
- Revert to cosmetic opt-out for trustarc. ([@sammacbeth](https://github.com/sammacbeth))
- 0.0.4 ([@sammacbeth](https://github.com/sammacbeth))
- Avoid preinstall hook ([@sammacbeth](https://github.com/sammacbeth))
- Bump version. ([@sammacbeth](https://github.com/sammacbeth))
- Test extension for testing and debugging autoconsent rules. ([@sammacbeth](https://github.com/sammacbeth))
- 0.0.2 ([@sammacbeth](https://github.com/sammacbeth))
- Add license and readme. ([@sammacbeth](https://github.com/sammacbeth))
- Mark sites where popup was not detected. ([@sammacbeth](https://github.com/sammacbeth))
- Make app gdpr popup detection less aggressive. ([@sammacbeth](https://github.com/sammacbeth))
- Also check if popup is detected during crawl. ([@sammacbeth](https://github.com/sammacbeth))
- Further coverage improvements. ([@sammacbeth](https://github.com/sammacbeth))
- Fix techradar opt-out. ([@sammacbeth](https://github.com/sammacbeth))
- Split dynamic and static cosmetics. ([@sammacbeth](https://github.com/sammacbeth))
- Move tabs implementations into module. ([@sammacbeth](https://github.com/sammacbeth))
- Add recommended rules to report. ([@sammacbeth](https://github.com/sammacbeth))
- Make sandboxing toggleable. ([@sammacbeth](https://github.com/sammacbeth))
- WIP dockerized puppeteer. ([@sammacbeth](https://github.com/sammacbeth))
- Add auto crawl deployment ([@sammacbeth](https://github.com/sammacbeth))
- Fix errors with missing elements. ([@sammacbeth](https://github.com/sammacbeth))
- Support frame creation after first load. ([@sammacbeth](https://github.com/sammacbeth))
- Crawler html report. ([@sammacbeth](https://github.com/sammacbeth))
- Implement tab.goto ([@sammacbeth](https://github.com/sammacbeth))
- More fixes. ([@sammacbeth](https://github.com/sammacbeth))
- Didomi fix. ([@sammacbeth](https://github.com/sammacbeth))
- app_gdpr fixes and new entries. ([@sammacbeth](https://github.com/sammacbeth))
- Crawling with opt-out test. ([@sammacbeth](https://github.com/sammacbeth))
- Initial commit: autoconsent rules from re:consent plus crawler implementation. ([@sammacbeth](https://github.com/sammacbeth))

#### 🔩 Dependency Updates

- Bump terser from 5.13.1 to 5.15.1 [#34](https://github.com/duckduckgo/autoconsent/pull/34) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 7

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Amanda RASOLOFOTSARA ([@icodebyamanda](https://github.com/icodebyamanda))
- Andreas Dewes ([@adewes](https://github.com/adewes))
- euw-arasolofotsara1 (arasolofotsara@duckduckgo.com)
- Jason ([@jdorweiler](https://github.com/jdorweiler))
- Maxim Tsoy ([@muodov](https://github.com/muodov))
- Sam Macbeth ([@sammacbeth](https://github.com/sammacbeth))
