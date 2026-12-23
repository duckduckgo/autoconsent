/** Which text a detect pattern or context negative applies to: a popup element's text, or a whole page's text. */
export type HeuristicInput = 'popup' | 'page';
/** A detect pattern, optionally limited to one input. */
export type DetectPattern = RegExp | { pattern: RegExp; input: HeuristicInput };
/** A detect pattern's regex. */
export const patternOf = (p: DetectPattern): RegExp => (p instanceof RegExp ? p : p.pattern);
// detect patterns that context negatives refer to
export const BY_CONTINUING_PRIVACY = /(?:by continuing.{0,100}privacy)|(?:privacy.{0,100}by continuing)/gi;
export const USE_OF_COOKIES = /use of cookies/gi;
export const UTILISATION_DES_COOKIES = /utilisation.{0,100}des.{0,100}cookies/gi;
export const ACCEPTEZ_UTILISATION = /acceptez.{0,100}l.{0,100}utilisation/gi;
export const VERWENDUNG_VON_COOKIES = /verwendung.{0,100}von.{0,100}cookies/gi;
export const DE_COOKIE_VERB =
    /\b(?:nutzen|nutzt|verwenden|verwendet|setzen|setzt|benutzen|benutzt|speichert|platzieren)\b(?: \S+){0,4} cookies\b/gi;
export const GEBRUIK_VAN_COOKIES = /gebruik.{0,100}van.{0,100}cookies/gi;
export const USO_DEI_COOKIE = /\b(?:uso|utilizzo) dei cookies?\b/gi;
export const ANVANDNING_AV_COOKIES = /\b(?:användning|användningen|användandet) av (?:\S+ )?(?:cookies|kakor)\b/gi;
export const DE_THIS_SITE_COOKIES = /\b(?:unsere|diese)[rs]? (?:web)?(?:seite|site)\b.{0,100}cookies/gi;
export const DE_SITE_USES_COOKIES = /\b(?:seite|site)\b.{0,100}\b(?:nutzt|benutzt)\b.{0,100}cookies/gi;

// TODO: check for false positive detections per pattern
// these patterns are matched against popup-like elements or full document text to detect unknown cookie popups
export const DETECT_PATTERNS: DetectPattern[] = [
    // no bare "accept all" / "reject all" labels in any language: page content with bulk actions has them too
    /accept cookies/gi,
    /only necessary cookies/gi, // "only necessary" is probably too broad
    /(?:by continuing.{0,100}cookie)|(?:cookie.{0,100}by continuing)/gi,
    /\bby using (?:this|our) (?:web)?site\b.{0,100}cookie/gi,
    // "By clicking 'Accept all', you agree to the storing of cookies …"
    /\bby clicking\b.{0,80}?\byou (?:allow|accept|agree|consent)\w*\b.{0,100}?\b(?:cookies?|technologies)\b/gi,
    // button labels count only with the cookie noun: bare "accept all" / "reject all" also label bulk actions in page content
    /accept all cookies/gi,
    /\breject non-(?:essentials?|necessary)\b/gi,
    /\bwhich (?:types? of )?cookies (?:that )?you (?:accept|allow|want)\b/gi,
    /\b(?:stores?|places?) cookies on your (?:device|computer|browser)\b/gi,
    /\byour consent to (?:collect|use|store|process|set)\b/gi,
    /\byou agree to (?:our |the )?cookie use\b/gi,
    /\bblocking some types of cookies\b/gi,
    // consent management platform footers
    /\bpowered by usercentrics\b|\b(?:realisiert mit|realized with) klaro\b/gi,
    BY_CONTINUING_PRIVACY,
    // up to two qualifiers are common: "optional", "essential", "analytics", "google analytics", "third party", ...
    // singular too, but not "cookie-free"
    /we (?:also )?(?:use|serve)(?: \w+){0,2} cookies?\b(?!-)/gi,
    /\bwe use (?:\S+ )?cookie files\b/gi,
    // consent asked as a question: "can I use cookies to …?", "allow analytics cookies?"
    /\b(?:can|may) (?:i|we) use (?:\S+ ){0,2}cookies\b/gi,
    // first-person notices on single-author sites: "I use cookies to keep the site free"
    /\bi use cookies to\b/gi,
    /\ballow (?:\S+ )?cookies\?/gi,
    /\bcookies and similar tools\b/gi,
    /we are using cookies/gi,
    USE_OF_COOKIES,
    /website uses cookies to enhance your browsing experience/gi,
    // Google's standard notice: "<site> uses cookies from Google to deliver and enhance the quality of its services"
    /uses cookies from google to deliver/gi,
    /(?:this|our) (?:web)?site.{0,100}cookies/gi,
    /cookies,? (?:and|or) .{0,100} technologies/gi,
    /such as cookies/gi,
    /read more about.{0,100}cookies/gi,
    /consent to.{0,100}cookies/gi,
    /we and our (?:\w+ )?partners.{0,100}cookies/gi,
    /we.{0,100}store.{0,100}information.{0,100}such as.{0,100}cookies/gi,
    /store and\/or access information.{0,100}on a device/gi,
    /personalised ads and content, ad and content measurement/gi,
    // TCF wording: "store and/or access information", "and our partners ask for your consent", "we and our N partners"
    /\b(?:store|stores|storing) and\/or access(?:ing)? information\b/gi,
    /\band our partners ask for your consent\b/gi,
    /\bwe and (?:our|up to) (?:\d+ )?(?:partners|vendors)\b/gi,
    // a partner count, in each language: "our 186 partners", "unseren 107 Partnern", "nuestros 1064 socios"
    /\b(?:our|unseren|onze|nos|nuestros|i nostri) \d{2,4} (?:partners|partnern|partner|partenaires|socios|vendors|fornitori)\b/gi,
    /\b\d{2,4} iab[- ]partner/gi,
    // "technologies like cookies", in each language
    /\btechnolog(?:ies|ien|ieën|ías|ie) (?:like|such as|wie|zoals|como(?: las)?|telles que(?: les)?|come(?: i)?) cookies?\b/gi,
    /\buses (?:\S+ ){0,2}cookies\b/gi,
    // any subject: "X and the page you're visiting use cookies to keep things working"; articles explain cookies this way too
    { pattern: /\buse cookies to (?:keep|measure|show|remember|improve|personali[sz]e|analy[sz]e|understand)\b/gi, input: 'popup' },
    /\b(?:like|want) to (?:use|set) (?:\S+ ){0,2}cookies\b/gi,
    /\b(?:optional|additional|non-essential) cookies\b/gi,
    /\bstoring of cookies\b|\bplaced cookies\b/gi,
    /\b(?:store|stores) and access (?:data|information) on your device\b|\baccess and store (?:data|information) on your device\b/gi,
    /\bwe use (?:\S+ ){1,4}cookies\b/gi,
    /\bwe only use (?:\S+ ){0,3}cookies\b/gi,
    // US privacy notices: opt-out sentences, not the footer link labels
    /\byou (?:can|may) opt[- ]out of (?:the |this )?(?:sale|sharing|use|selling)\b/gi,
    /\b(?:if you wish to|to) opt[- ]out of the sale\b/gi,
    /\bthis website or its third[- ]party tools (?:process|use)\b/gi,
    /["“]?(?:share|sell)["”]? or ["“]?(?:sell|share)["”]? (?:your )?(?:personal )?information\b/gi,
    /\bresidents have (?:certain )?rights with regard to the sale\b/gi,
    /\bwe use technologies (?:on this website )?(?:that may )?(?:to )?collect\b/gi,
    /\bwe use third[- ]party tools to collect information\b/gi,
    // pay-or-consent walls
    /\bcontinue reading with advertising\b|\b(?:with|mit) (?:advertising|werbung) (?:and|und) tracking\b/gi,
    /\bconsent and continue\b/gi,
    // preference centres are often in the page but hidden, so popup text only
    { pattern: /\bstore or retrieve information on your browser\b|\bstockées dans votre navigateur ou récupérées\b/gi, input: 'popup' },
    /\bwe have cookies\b/gi,
    /\b(?:revoke|withdraw) your consent at any time\b|\beinwilligung jederzeit widerrufen\b/gi,
    /\bwe use (?:[\w-]+ )?analytics (?:to|for)\b|\bwe use google analytics\b.{0,100}\bcookie/gi,
    // short mobile notices: "Cookies for visit statistics."
    { pattern: /\bcookies? for (?:\S+ ){0,2}(?:statistics|statistical|analytics)\b/gi, input: 'popup' },
    /\b(?:con|senza) il (?:tuo|vostro) consenso\b/gi,
    /\baccept or (?:reject|decline) (?:all |optional |non-essential )?cookies\b/gi,
    // the consent choice itself, as in FR/IT/ES: "continuer sans accepter"
    /\bcontinue without accepting\b/gi,
    // "choose between essential cookies that are required for the site to work or all cookies"
    /\bcookies (?:that are )?(?:strictly )?(?:required|necessary|needed) for (?:the|this|our) (?:web)?site to (?:work|function)\b/gi,
    // the consent choice itself: "Choose what this site may store and measure"
    { pattern: /\bchoose what (?:this|our) (?:web)?site (?:may|can) (?:store|save)\b/gi, input: 'popup' },

    // it might be tempting to add the patterns below, but they cause too many false positives. Don't do it :)
    // /cookies? settings/i,
    // /cookies? preferences/i,

    // FR
    /utilisons.{0,100}des.{0,100}cookies/gi,
    /des.{0,100}cookies.{0,100}pour/gi,
    /retirer.{0,100}votre.{0,100}consentement/gi,
    /et.{0,100}nos.{0,100}partenaires/gi,
    /publicités.{0,100}et.{0,100}du.{0,100}contenu/gi,
    /utilise.{0,100}des.{0,100}cookies/gi,
    /utilisent.{0,100}des.{0,100}cookies/gi,
    /stocker.{0,100}et.{0,100}ou.{0,100}accéder/gi,
    /consentement.{0,100}à.{0,100}tout.{0,100}moment/gi,
    /votre.{0,100}consentement/gi,
    UTILISATION_DES_COOKIES,
    /cookies.{0,100}ou.{0,100}technologies/gi,
    ACCEPTEZ_UTILISATION,
    /continuer sans accepter/gi,
    /(?:refuser|rejeter) tous les cookies/gi,
    // not "je refuse d'…" in a headline
    /je refuse(?! d['’e])/gi,
    /refuser et continuer/gi,
    /\ben cliquant sur\b.{0,80}?\bvous (?:acceptez|consentez)\b.{0,60}?\b(?:cookies|traceurs)\b/gi,
    /\bvous consentez\b.{0,60}\bcookies\b/gi,
    /\baccepter ou refuser (?:\S+ ){0,3}cookies\b/gi,
    /\bles cookies nous (?:sont|permettent|aident)\b/gi,
    /\btraceurs (?:optionnels|publicitaires|non essentiels)\b/gi,
    /seulement nécessaires/gi,
    /je désactive les finalités non essentielles/gi,
    /cookies essentiels uniquement/gi,
    /nécessaires uniquement/gi,
    /\b(?:stocker|stockons) et\/ou (?:accéder|accédons)\b/gi,
    /\bnos partenaires demandent votre consentement\b/gi,
    /\bconsentez à l.utilisation (?:de |des )?cookies\b|\bdépôt (?:de|des) cookies\b/gi,
    /\bles cookies nous permettent\b|\bnos partenaires et nous(?:-mêmes)?\b/gi,
    /\baccepter (?:&|et) fermer\b/gi,
    // up to two qualifiers, as in English: "nous utilisons nos propres cookies", "nous utilisons des cookies tiers"
    /\b(?:on utilise|nous utilisons)(?: \S+){0,2} cookies\b/gi,
    // "ce site utilise les cookies nécessaires à son fonctionnement"
    /\b(?:ce|notre) site (?:web |internet )?utilise (?:les |des )?cookies\b/gi,
    /\ben (?:naviguant|poursuivant)\b.{0,100}cookies/gi,
    /(?:en continuant.{0,100}cookie)|(?:cookie.{0,100}en continuant)/gi,
    /\ben (?:naviguant|poursuivant|continuant)\b.{0,100}confidentialité/gi,
    { pattern: /\bchoisissez ce que (?:ce|notre) site peut (?:enregistrer|stocker)\b/gi, input: 'popup' },

    // DE
    /wir.{0,100}verwenden.{0,100}cookies/gi,
    /wir.{0,100}und.{0,100}unsere.{0,100}partner/gi,
    /zugriff auf informationen auf/gi,
    /inhalte.{0,100}messung.{0,100}von.{0,100}werbeleistung.{0,100}und/gi,
    /cookies.{0,100}und.{0,100}andere/gi,
    VERWENDUNG_VON_COOKIES,
    /wir.{0,100}nutzen.{0,100}cookies/gi,
    /verwendet.{0,100}cookies/gi,
    /nutzt.{0,100}cookies/gi,
    /sie.{0,100}können.{0,100}ihre.{0,100}auswahl/gi,
    /und.{0,100}ähnliche.{0,100}technologien/gi,
    /cookies.{0,100}wir.{0,100}verwenden/gi,
    /(?:verwenden|nutzen|setzen) wir.{0,100}cookies/gi,
    /durch die (?:weitere )?nutzung.{0,100}cookies/gi,

    /(?:nur|nicht).{0,100}(?:zusätzliche|essenzielle|funktionale|notwendige|erforderliche).{0,100}(?:cookies|akzeptieren|erlauben|ablehnen)/gi,
    /weiter.{0,100}(?:ohne|mit).{0,100}(?:einwilligung|zustimmung|cookies)/gi,
    /(?:cookies|einwilligung).{0,100}ablehnen/gi,
    /nur funktionale cookies akzeptieren/gi,
    /optionale ablehnen/gi,
    /zustimmung verweigern/gi,
    /\bspeichern und\/oder (?:zugreifen|abrufen)\b/gi,
    /\bunsere partner bitten um ihre zustimmung\b/gi,
    DE_COOKIE_VERB,
    /\b(?:werden|wird) (?:\S+ ){0,3}cookies (?:verwendet|eingesetzt|gesetzt|genutzt)\b/gi,
    /\bcookies? zum einsatz\b|\beinsatz von cookies\b/gi,
    /\beinverstanden\b.{0,60}\bcookies\b|\bcookies\b.{0,80}\beinverstanden\b/gi,
    /\b(?:alle|alles) (?:cookies|optionalen \S+) (?:akzeptieren|zulassen|erlauben|zustimmen)\b/gi,
    /\bzustimmen und weiter\b|\bweiter,? ohne zu (?:akzeptieren|zustimmen)\b/gi,
    /\b(?:einwilligung|zustimmung) (?:zu|zur|in die) (?:\S+ )?cookies\b|\bcookie-(?:zustimmung|einwilligung)\b/gi,
    /\btracking-technologien\b/gi,
    DE_SITE_USES_COOKIES,
    // verb before the subject: "Für die Analyse nutzen wir Cookies"
    /\b(?:verwenden|nutzen|benutzen|setzen) wir\b.{0,100}cookies/gi,
    /\bwir\b.{0,100}\bsetzen\b.{0,100}cookies/gi,
    /\bbenutz(?:t|en)\b.{0,100}cookies/gi,
    /\bdurch die (?:weitere )?nutzung (?:unserer|dieser) (?:webseite|website|seite)\b.{0,100}datenschutz/gi,
    /\bakzeptier\w* (?:du |sie )?(?:die )?verwendung (?:\S+ )?cookies\b/gi,
    /\bmit werbetracking weiterlesen\b|\bweiter mit werbung\b|\bcon tracking e annunci\b/gi,
    // in page text, a footer line such as "Diese Website verwendet Cookies. Mehr erfahren" needs a consent control nearby (see heuristic-negatives.ts)
    DE_THIS_SITE_COOKIES,
    /(?:durch die weitere nutzung.{0,100}cookie)|(?:cookie.{0,100}durch die weitere nutzung)/gi,
    /\b(?:analyse|statistik)-?cookies\b/gi,
    /\b(?:marketing|tracking)-?cookies\b/gi,
    /\bcookies oder (?:andere|ähnliche)/gi,
    // "Wenn Sie auf „Alle akzeptieren“ klicken, stimmen Sie …", "Durch Klicken auf „Alle akzeptieren“ gestatten Sie …"
    /\b(?:indem sie auf|wenn sie auf|durch (?:das )?klicken auf)\b.{0,80}?\b(?:stimmen sie|gestatten sie|willigen sie|erklären sie sich)\b/gi,
    /\bbenötigen wir (?:ihre|deine) (?:einwilligung|zustimmung)\b/gi,
    {
        pattern:
            /\b(?:einwilligung|zustimmung)\b.{0,60}\b(?:jederzeit|widerrufen)\b|\bmit (?:ihrer|deiner) (?:einwilligung|zustimmung)\b/gi,
        input: 'popup',
    },
    /\bwelche cookies sie (?:zulassen|akzeptieren)\b/gi,
    /\bcookies?\b.{0,60}\bauf (?:ihrem|deinem) (?:gerät|endgerät)\b/gi,
    /\bin form von cookies\b|\bblockierung bestimmter arten von cookies\b/gi,
    /\b(?:notwendige|essenzielle|funktionale) cookies\b/gi,
    // innerText can put every word on its own line
    /\bwir\s+(?:verwenden|nutzen|setzen)\s+cookies\b/gi,
    /\bzwecken und anbietern\b/gi,
    /\bweiter ohne akzeptanz\b/gi,

    // NL
    GEBRUIK_VAN_COOKIES,
    /(?:we|wij).{0,100}gebruiken.{0,100}cookies.{0,100}om/gi,
    /cookies.{0,100}en.{0,100}vergelijkbare/gi,

    /cookies.{0,100}(?:afwijzen|weigeren|verwerpen)/gi,
    /alleen.{0,100}noodzakelijke?\b/gi,
    /cookies weigeren/gi,
    /weiger.{0,100}cookies/gi,
    /doorgaan zonder (?:te accepteren|akkoord te gaan)/gi,
    /alleen.{0,100}(?:optionele|functionele|functioneel|noodzakelijke|essentiële|standaard).{0,100}cookies/gi,
    /\b(?:op te slaan en\/of te (?:raadplegen|openen|lezen)|opslaan en\/of (?:openen|raadplegen|lezen)|slaan informatie\b.{0,60}\bop en\/of)\b/gi,
    /\bonze partners vragen om (?:jouw|uw|je) toestemming\b/gi,
    /\bwij en onze (?:\d+ )?partners\b/gi,
    /\b(?:gebruiken|gebruikt|plaatsen|plaatst)\b(?: \S+){0,3} cookies\b/gi,
    /\baccepteer alle cookies\b/gi,
    // Dutch words only: "tracking cookies" and "marketing cookies" are also English prose and footer links
    /\b(?:analytische|functionele|essentiële|noodzakelijke) cookies\b/gi,
    /(?:te blijven gebruiken.{0,100}cookie)|(?:cookie.{0,100}te blijven gebruiken)/gi,
    /cookies.{0,100}beste? (?:mogelijke )?(?:ervaring|gebruikerservaring)/gi,
    /\b(?:we|wij) (?:gebruiken|plaatsen)\b.{0,100}cookies/gi,
    /\bgebruiken (?:we|wij) cookies\b/gi,
    /\bplaatsen van\b.{0,50}cookies/gi,
    /\bte blijven gebruiken\b.{0,100}privacy/gi,
    /\bdoor op\b.{0,60}?\bte klikken\b.{0,40}?\bga(?:at)? (?:u|je) akkoord\b/gi,
    /\balle cookies accepteren\b/gi,
    /\btoestemming voor (?:\S+ ){0,3}cookies\b/gi,

    // Spanish (ES)
    /(si|al) contin[úu]a[sr]?( navegando)?.{0,100} cookie/gi,
    /(usamos|utilizar?|utilizamos)( (tanto|las))?.{0,20}cookie/gi,
    /\b(hacemos|hace) uso de cookies\b/gi,
    /\busa cookies de google\b/gi,
    /acepta.{0,80} uso de cookies/gi,
    /al utilizar nuestro sitio web.{0,80}cookie/gi,
    /almacenar la información en un dispositivo y\/?o acceder a ella/gi,
    /cookie.{0,30} utiliza/gi,
    /cookies propias y de/gi,
    /cookies.{0,80}son necesarias/gi,
    /est[ea] (sitio|página|web)( web)?( también)? (usa|utiliza|requiere del uso de|se sirven|emplea) cookies?/gi,
    /navegando.{0,100}cookie/gi,
    /nosotros y nuestros( \d+)? (socios|proveedores).{0,180} cookies/gi,
    /recopilamos y almacenamos datos de usted y de su dispositivo/gi,
    /utilizamos tecnolog[ií]as como las cookies/gi,
    /\b(?:almacenar|almacenamos) y\/o (?:acceder|accedemos)\b/gi,
    /\bnuestros socios solicitan su consentimiento\b/gi,
    /\b(?:tanto nosotros como|nosotros y) nuestros (?:\d+ )?socios\b/gi,
    /\bcontinuar sin aceptar\b|\bsolo las necesarias\b/gi,
    /\bacept\w* (?:\S+ ){0,3}uso de (?:las )?cookies\b/gi,
    /\bcookies (?:técnicas|analíticas|propias|de terceros|opcionales|necesarias)\b/gi,
    /\blas cookies nos (?:ayudan|permiten)\b/gi,
    /\b(?:instalamos|empleamos)\b(?: \S+){0,4} cookies\b/gi,
    /\bacept(?:a|ar|as)? (?:el uso de |las )?(?:\S+ )?cookies\b|\bnecesitamos usar cookies\b/gi,
    /\bal hacer clic en\b.{0,80}?\bcookies\b/gi,
    /\b(?:aceptar|rechazar) todas las cookies\b/gi,
    /\bestrictamente necesarias\b/gi,
    /\balmacenar o acceder a (?:la )?información\b/gi,
    /\btecnolog[ií]as de seguimiento\b/gi,

    // Polish (PL)
    // examples:
    //  wykorzystuje pliki cookie (uses cookies)
    //  Wykorzystujemy informacje w plikach cookie (We use information in cookies)
    //  akceptujesz użycie ciasteczek (you accept the use of cookies)
    /(używamy|stosujemy|stosuje|wykorzystujemy|wykorzyst(uje|ywane))( są)?.{0,20} plik(i|ów|ach) [„"]?cookie/gi,
    /(używać|używamy).{0,80} (ciasteczek|cookie)/gi,
    /cele przetwarzania twoich danych przez zaufanych partnerów iab/gi,
    /dzięki (plikom cookie|ciasteczkom|cookie)/gi,
    /korzysta.{0,80} plików cookie/gi,
    /korzystamy z technologii, takich jak pliki cookie/gi,
    /korzystamy.{0,50} cookies/gi,
    /niektóre pliki cookies/gi,
    /pliki cookies i pokrewne im technologie umożliwiają poprawne działanie strony i pomagają nam dostosować ofertę do twoich potrzeb/gi,
    /przechowywanie informacji na urządzeniu lub dostęp do nich/gi,
    /przechowywanie plików cookie na swoim urządzeniu/gi,
    /przechowywać i uzyskiwać dostęp do informacji na twoich urządzeniach/gi,
    /przetwarzamy.{0,80} cookie/gi,
    /strona.{0,50} używa (ciasteczek|cookie)/gi,
    /ta strona korzysta z ciasteczek/gi,
    /uzyskujemy dostęp i przechowujemy informacje na urządzeniu/gi,
    // "używa skryptów (np. plików cookie)" (uses scripts (e.g. cookies))
    /używa(?:ją)? (?:\S+ ){0,2}plik[ió]w? cookie/gi,
    /używamy plików.{0,20}cookie/gi,
    /(użyci[ea]|używani[ea]|wykorzystywani[ea]|stosowani[ea]) (ciasteczek|plików cookie)/gi,
    /wykorzystują .{0,100}cookie/gi,
    /za pomocą plików cookies.{0,100} my lub nasi partnerzy/gi,
    /zgodą my i nasi partnerzy możemy wykorzystywać precyzyjne dane geolokalizacyjne i identyfikację/gi,

    // Catalan (CA)
    /cookies pròpies i de tercers/gi,
    /utilitzem galetes/gi,
    /únicament utilitza galetes pròpies amb finalitat tècnica\b/gi,
    /este lloc web utilitza només cookies tècniques necessàries per al seu funcionament/gi,
    /utilitza cookies tècniques,\s*de personalització i anàlisi/gi,
    /utilitzem cookies i altres tecnologies/gi,
    /\b(?:utilitz\w*|fa servir|fem servir|usem)\b(?: \S+){0,3} (?:cookies|galetes)\b/gi,

    // Basque (EU)
    /cookie propio eta hirugarrenenak helburu teknikoarekin erabiltzen ditu/gi,
    /cookie propioak eta hirugarrenen cookieak erabiltzen ditugu/gi,
    /cookie propioak eta hirugarrenenak helburu teknikoarekin erabiltzen ditu/gi,
    /cookie[-\s]*ak erabiltzen ditu/gi,
    /cookieak erabiltzen ditu/gi,
    /guk eta gure \d+ bazkideek cookieak eta identifikadoreak erabiltzen ditugu/gi,
    /norberaren eta hirugarrenen cookie-?ak baino ez ditu erabiltzen/gi,
    /web orri honek cookieak erabiltzen ditu/gi,
    /webgune honek cookie propioak eta hirugarrenen cookie-fitxategiak erabiltzen ditu/gi,

    // Galician (GL)
    /^\s*empregamos cookies propias\b/gi,
    /este portal emprega cookies propias ou de terceiros con fins analíticos/gi,

    // Serbian, Croatian, Bosnian (SR/HR/BS), Latin and Cyrillic; "ć" can be "c" and a combining accent
    // e.g. "koristimo kolačiće", "stranica koristi isključivo nužne kolačiće"; only the plural after "koristi(mo)", as policy
    // text has "koristi ovaj kolačić" and "koriste se za praćenje kolačića"
    /\b(?:koristi(?:mo)?|upotrebljava(?:mo)?) (?:[^\s.,;:]+ ){0,2}kolači(?:ć|c\u0301)[ea]/gi,
    /\bkoristi(?:mo)? cookie/gi,
    /користи(?:мо)? колачиће/gi,
    // e.g. "slažete se s našom upotrebom kolačića", "pristajete na korištenje kolačića"
    /(?:slažete se sa?|suglasni ste sa?|pristajete na|pristaješ na|prihvatate|prihvaćate) (?:\S+ )?(?:upotreb|korišćenj|korištenj)\S* kolači(?:ć|c\u0301)a/gi,
    // TCF wording, e.g. "pohrana i/ili pristup podacima na uređaju"
    /i\/ili pristup\S* (?:podacima|informacijama) na uređaju/gi,
    /и\/или приступ\S* информацијама на уређају/gi,

    // Russian (RU)
    // e.g. "мы используем файлы cookie", "сайт использует куки", "используются технологии cookie"
    // note: \w does not match Cyrillic, so these use explicit character ranges
    /использу[а-яё]*.{0,40}(?:файл[а-яё]*[\s-]+)?(?:cookie|куки)/gi,
    /(?:cookie|куки).{0,40}использу[а-яё]*/gi,
    /(?:использовани[а-яё]*|обраб(?:отк|атыва)[а-яё]*|хранени[а-яё]*).{0,20}(?:файл(?:ов|ы)[\s-]+)?(?:cookie|куки)/gi,
    /технологи[а-яё]*\s+(?:cookie|куки)/gi,
    // e.g. "сайт собирает cookie", "мы применяем файлы cookie", "сохраняем куки на вашем устройстве"
    /(?:собира[а-яё]*|сбор|применя[а-яё]*|сохраня[а-яё]*|размеща[а-яё]*|устанавлива[а-яё]*).{0,30}(?:файл[а-яё]*[\s-]+)?(?:cookie|куки)/gi,
    // "файлы cookie" / "cookie-файлы" / "куки-файлы" in any phrasing
    /(?:файл[а-яё]*[\s-]+(?:cookie|куки)|(?:cookie|куки)[\s-]+файл[а-яё]*)/gi,
    // cookies described without the word: "файлов, сохраняемых в браузере пользователя"
    /файл[а-яё]*,?\s+(?:сохраня[а-яё]*|хран[а-яё]*)[а-яё\s]{0,30}браузер/gi,
    // e.g. "продолжая работу, ты принимаешь cookie", "вы принимаете куки"
    /продолжая.{0,100}(?:cookie|куки)/gi,
    /принима[а-яё]*\s+(?:cookie|куки)/gi,

    // Italian (IT)
    // e.g. "usiamo i cookie", "utilizziamo cookie tecnici", "questo sito utilizza i cookie", "noi e i nostri partner utilizziamo i cookie"
    /(?:usiamo|utilizziamo).{0,20}cookie/gi,
    /sito.{0,50}(?:usa|utilizza).{0,20}cookie/gi,
    /noi e i nostri.{0,20}partner.{0,100}cookie/gi,
    /\b(?:utilizziamo|usiamo|impieghiamo|installiamo)\b(?: \S+){0,3} cookies?\b/gi,
    /\b(?:utilizza|utilizzano|usa|usano|impiega|installa|fa uso di)\b(?: \S+){0,3} cookies?\b/gi,
    /\bcookies? (?:tecnici|di profilazione|di terze parti|analitici|statistici|di marketing)\b/gi,
    /\b(?:acconsent|accett)\w*\b.{0,40}\b(?:uso|utilizzo|installazione)\b.{0,15}\bcookies?\b/gi,
    /\b(?:continuando|proseguendo)(?: la| nella)? navigazione\b.{0,80}\b(?:accett|acconsent)\w*/gi,
    /\b(?:continua|prosegui|chiudi) senza accettare\b/gi,
    /\brifiuta e abbonati\b/gi,
    /\bconsenso (?:all.(?:uso|utilizzo) (?:dei |di )?)?cookies?\b/gi,
    /\b(?:insieme ai|con i) nostri (?:\d+ )?partner\b/gi,
    /\bterze parti selezionate\b/gi,
    /\b(?:archiviare|archiviamo|memorizzare|memorizziamo) e\/o (?:accedere|accediamo)\b/gi,
    USO_DEI_COOKIE,
    /\butilizz\w*\b.{0,30}cookie/gi,
    /\b(?:questo|il nostro) sito\b.{0,100}cookie/gi,
    /\bcookie\b.{0,30}\btecnologie (?:simili|analoghe)\b/gi,
    /\bcliccando su\b.{0,80}?\bcookie/gi,
    /\b(?:accetta|rifiuta) tutti i cookie/gi,
    // TCF: "noi e i nostri partner archiviamo …", "… potremmo utilizzare dati di localizzazione", not "partner commerciali"
    /\bnoi e i nostri (?:\d+ )?partner (?:archivia\w*|memorizz\w*|potremmo|trattiamo)\b/gi,
    /\bcookies? (?:essenziali|necessari)\b/gi,

    // Swedish (SV)
    // e.g. "vi använder cookies", "vi använder spårningstekniker såsom cookies", "webbplatsen använder kakor"
    /(?:vi|webbplatsen|webbplats|sajten|sidan)\s+använder.{0,60}(?:cookies|kakor)/gi,
    // any subject and inverted order: "Svenska kraftnät använder kakor", "använder vi också cookies", "vill använda cookies",
    // "vi sätter inga egna cookies"
    /\b(?:använd(?:er|a)|sätter|nyttjar) (?:vi |sig av |oss av )?(?:\S+ ){0,3}(?:cookies|kakor)\b/gi,
    // passive: "på webbplatsen används kakor", "kakor används för att …"
    /\banvänds (?:\S+ ){0,2}(?:cookies|kakor)\b|\b(?:cookies|kakor)\b.{0,60}\banvänds\b/gi,
    ANVANDNING_AV_COOKIES,
    /\b(?:godkänn|accepter|tillåt)\S* (?:\S+ ){0,4}(?:cookies|kakor)\b|\b(?:cookies|kakor) (?:som )?du tillåter\b/gi,
    // a button or "… nödvändiga kakor", not "endast nödvändiga resurser"
    /\b(?:endast|bara|enbart) nödvändiga(?: (?:cookies|kakor))?(?![ \t]*[\wåäö])/gi,
    // TCF wording
    /\blagra och\/eller (?:få åtkomst till|komma åt) information\b/gi,
    /\b(?:dess|våra) partners?\b.{0,100}\b(?:cookies|kakor)\b/gi,
    /\btekniker (?:såsom|som) (?:cookies|kakor)\b/gi,

    // Japanese (JA)
    // e.g. "当サイトはCookieを使用しています", "クッキー（Cookie）を利用しています"
    /(?:cookie|クッキー).{0,20}を(?:使用|利用)/gi,
    // e.g. "閲覧履歴を外部サービスに送信"
    /(?:閲覧履歴|端末情報|利用者情報).{0,30}を外部(?:サービス|事業者|に|へ)/gi,

    // Chinese (ZH), traditional and simplified
    // e.g. "我們使用Cookies為您提供更好的體驗", "本网站使用 cookie", "我们利用cookies和类似的技术"
    /(?:我們|我们|網站|网站|本站)(?:會|会)?(?:使用|利用)\s?cookies?/gi,

    // Danish (DA)
    // e.g. "vi bruger cookies", "hjemmesiden bruger cookies til at ...", "vi bruger nødvendige sessionscookies", "vi bruger vores egne og tredjepartscookies"
    /\b(?:bruger|anvender|benytter) (?:\S+ ){0,3}?\S*cookies\b/gi,

    // Norwegian (NO)
    // e.g. "vi bruker informasjonskapsler", "kan vi bruke valgfrie informasjonskapsler", "nettstedet bruker cookies"
    /\b(?:vi|nettstedet|nettsiden|siden)\s+bruker?\s.{0,60}?(?:informasjonskapsler|cookies)/gi,
    /\bvi benytter(?: \S+)? (?:cookies|informasjonskapsler)\b/gi,
    /\bbruk av (?:cookies|informasjonskapsler)\b/gi,

    // Finnish (FI)
    // e.g. "käytämme evästeitä", "hyödynnämme sivustolla evästeitä", "sivusto käyttää evästeitä"; no \b next to "ä"
    /(?:käytämme|hyödynnämme|käyttää|hyödyntää|käytetään) (?:\S+ ){0,3}evästeit/gi,

    // Turkish (TR): the verb comes last, hence the long gap; [ıI]/[iİ] match capitals, where the i flag pairs neither
    // e.g. "çerezler kullanıyoruz", "tanımlama bilgilerini ... için kullanıyoruz"; the verb endings skip "Kullanım Koşulları"
    /(?:çerez|cookie|tan[ıI]mlama b[iİ]lg[iİ])[^.]{0,200}(?:kullan|yararlan|faydalan)(?:[ıI]yor|makta|[ıI]lmakta|[ıI]l[ıI]yor|[ıI]l[ıI]r|[ıI]r)/gi,
    // e.g. "kullandığımız çerezler"
    /kulland[ıI]ğ[ıI]m[ıI]z (?:çerez|cookie|tan[ıI]mlama b[iİ]lg[iİ])/gi,
    // e.g. "Detaylı bilgi için Çerez Politikamızı inceleyebilirsiniz", "çerez aydınlatma metninden ulaşabilirsiniz"
    /çerez (?:pol[iİ]t[iİ]ka|ayd[ıI]nlatma)[^.]{0,40}(?:[iİ]ncele|ula[şŞ]|oku)/gi,
    // Greek (EL); accented vowels are matched with and without tonos, since all-caps Greek drops it
    // e.g. "χρησιμοποιούμε cookies", "η ιστοσελίδα χρησιμοποιεί cookies", "χρησιμοποιεί αρχεία cookie"
    /χρησιμοποι\S{0,6}\s(?:\S+\s){0,3}?(?:cookies?|μπισκ[οό]τα)/gi,
    // e.g. "cookies και άλλες παρόμοιες τεχνολογίες"
    /(?:cookies?|μπισκ[οό]τα).{0,40}παρ[οό]μοιε[σς]\s+τεχνολογ/gi,
    /συγκατ[αά]θεσ[ηή].{0,60}(?:cookies?|μπισκ[οό]τ)/gi,
    /αποδοχ[ηή]\s+[οό]λων/gi,
    /απ[οό]ρριψη\s+[οό]λων/gi,
    // Arabic "we use cookies" / "this site uses cookies"
    /(?:نستخدم|يستخدم (?:هذا الموقع|موقعنا)) (?:\S+ ){0,2}(?:ملفات تعريف الارتباط|الكوكيز)/g,
];

const REJECT_PATTERNS_ENGLISH = [
    // e.g. "reject", "reject all", "reject all cookies", "reject cookie", "deny all", "refuse cookies", "decline", "disallow cookies",
    // "reject non-essential cookies", "reject unnecessary cookies", "reject all but necessary", "reject all and close"
    // note that "reject and subscribe" and "reject and pay" are excluded via BUTTON_NEVER_MATCH_PATTERNS
    /^\s*(no,?\s*)?(i\s+)?(reject|deny|refuse|decline|disable|disallow)\s*(all)?\s*(but|except)?\s*(non[- ]?essentials?|un(necessary|required)|optional|additional|targeting|analytics|marketing|non[- ]?necessary|extra|tracking|advertising|necessary|essential)?\s*(cookies?)?\s*(and\s+close)?\s*$/is,

    // e.g. "i do not accept", "do not accept cookies", "i do not accept the use of cookies", "do not allow cookies", "dont allow"
    /^\s*(no,?\s*)?(i\s+)?(do\s+not|dont)\s+(accept|allow)\s*(the\s+use\s+of\s+)?(any\s+)?(cookies)?\s*$/is,

    // e.g. "continue without accepting", "continue without agreeing", "continue without agreeing →"
    /^\s*(continue|proceed|continue\s+browsing)\s+without\s+(accepting|agreeing|consent|cookies|tracking)(\s*→)?\s*$/is,

    // essential/necessary/functional-only, e.g. "essential cookies only", "accept only essential cookies",
    // "allow necessary cookies continue", "use essential cookies only", "functional only", "essential only cookies", "i confirm necessary",
    // "proceed with necessary cookies only"
    /^\s*(i\s+)?(want\s+to\s+)?(only\s+)?(use|accept|allow|keep|enable|choose|continue\s+with|proceed\s+with|i\s+confirm)\s*(only\s+)?(strictly\s+)?(necessary|essential|essentials|functional|required|minimal)\s*(cookies)?\s*(continue|only)?\s*$/is,
    /^\s*(i\s+)?(want\s+to\s+)?only\s+(strictly\s+)?(necessary|essential|essentials|functional|required|minimal)\s*(cookies)?\s*(continue|only)?\s*$/is,
    /^\s*(strictly\s+)?(necessary|essential|essentials|functional|required|minimal)\s+((cookies\s+)?only|only\s+cookies)\s*$/is,

    // e.g. "do not sell or share my personal information", "do not share my personal information", "opt out of sale ..." (CCPA),
    // "reject – do not share/sell" (the slash is stripped)
    // "do not sell page" is a link; "do not sellcookie settings" is two concatenated buttons
    /do\s+not\s+sell(?!\s*(page|cookie settings))|do\s+not\s+share\s*(or\s+|and\s+)?sell|do\s+not\s+share\s+my\s+(personal\s+)?(information|info|data)|opt\s+out\s+of\s+sale/is,

    // e.g. "opt-out of sale/share or targeted advertising", "opt-out of advertising/social media cookies"
    /^opt[ -]?out of /is,

    // e.g. "reject all except strictly necessary", "reject all (except necessary cookies)"
    /except\s+(strictly\s+)?necessary/is,

    // e.g. "disagree", "i disagree", "disagree and close"
    /^(i\s+)?disagree\s*(and\s+close)?$/i,

    'no',
    /^no,? thank(s| you)$/is,
    // e.g. "no cookies", "no cookies for me, thanks", "rather not", "no, rather not"
    /^no,?\s+cookies(\s+for\s+me)?(,?\s*thank(s| you))?$/is,
    /^(no,?\s+)?rather not$/is,
    /^opt[ -]out$/is,
    'dont enable',
    'i do not agree',
];

const REJECT_PATTERNS_DUTCH = [
    // weigeren / afwijzen / verwerpen (reject verbs, any position)
    /weiger|afwijz|verwerp/is,

    // "wijs (alles/ze) af" (reject verb with split particle)
    /wijs\b.*\baf\b/is,

    // "alleen/enkel/uitsluitend ... (noodzakelijk|functioneel|essentieel|...)"
    /(^|\s)(alleen|enkel|uitsluitend)\s+.{0,20}(noodzakelijk|functione|essenti|vereiste|verplichte|strikt|minimale|basis|basic|standaard)/is,

    // essential/necessary-only nouns
    /^\s*(accepteer\s+|aanvaard\s+|gebruik\s+|sta\s+|ik wil\s+)?(alleen\s+|enkel\s+|uitsluitend\s+|strikt\s+)?(de\s+)?(noodzakelijke?|functionele?|functioneel|essentiële|essentieel|vereiste|verplichte|minimale|basiscookies|basis|standaard)\s*(cookies?)?\s*(accepteren|toestaan|aanvaarden)?\s*$/is,

    // continue without accepting / consent
    /(doorgaan|ga door|ga verder|verder)\s+.{0,15}(zonder|aanvaard)/is,

    // "nee" refusals (but not "nee, sluiten" → acknowledge)
    /^nee(,?\s+(bedankt|dank je|dankje|liever niet|liever geen cookies|geen persoonlijke cookies|geen cookies.*|weigeren?))?$/is,

    'niet accepteren',
    'niet akkoord',
    'ik ga niet akkoord',
    'liever niet',
    'geen cookies toestaan',
    'liever geen cookies',
    'functioneel altijd actief',
    // e.g. "ik accepteer geen cookies", "nee, ik wil geen optimale cookies"
    /^(nee,?\s+)?(ik\s+)?(wil|accepteer|aanvaard)\s+geen\s+(\S+\s+)?cookies$/is,
];

const REJECT_PATTERNS_FRENCH = [
    // refuser / rejeter / interdire / décliner (reject verbs, any position)
    // "refuser et s'abonner" / "refuser et payer" are excluded via BUTTON_NEVER_MATCH_PATTERNS
    // skip English prose such as "cookies that you can refuse"
    /^(?!.*\bcan refuse\b)(.*\s)?(refus|rejet|rejeter|interdire|interdis|déclin|declin)/is,

    // only necessary / essential / technical / functional
    /^(?=.*(cookie|nécessaire|essentiel|techni|requis|obligatoire|fonctionnel|indispensable|sdk)).*(uniquement|seulement|indispensable|strictement nécessaire|que les cookies\s+(nécessaires|techniques|essentiels|indispensables|fonctionnels))/is,

    // continue/proceed without accepting; refuse everything; disable purposes
    /(sans accepter|ne pas accepter|je naccepte rien|je désactive)/is,

    // "non" / "non, merci"
    /^non(,?\s+merci\.?)?$/is,
];

const REJECT_PATTERNS_GERMAN = [
    // "... ablehnen" / "ablehnen ..." (reject/decline). Exclude the settings-list phrase "einstell(ungen|en) oder ablehnen".
    /^(?!einstell(ungen|en) oder ablehnen$).*ablehnen/is,

    // verweigern / verweigere / verweigert (refuse)
    /verweiger/is,

    // essential/necessary/functional-only variants (accepting only necessary → reject)
    /^\s*(nur|ausschließlich|lediglich|weiter\s+mit|mit|akzeptiere?n?|unbedingt|es\s+werden\s+nur)?\s*(technisch\s+)?(notwendige?[nrs]?|essenzielle?[nrs]?|essentielle?[nrs]?|erforderliche?[nrs]?|funktionale?[nrs]?|funktionelle?[nrs]?|wesentliche?[nrs]?)\s*(cookies?|technologien|funktionscookies|dienste)?\s*(akzeptieren|erlauben|zulassen|verwenden|annehmen|setzen|speichern|zustimmen|auswählen)?\.?\s*$/is,

    // continue with only necessary/functional cookies
    /^(weiter\s+|nur\s+)?mit\s+(nur\s+|ausschließlich\s+|lediglich\s+)?(den\s+)?(technisch\s+)?(notwendigen|essenziellen|essentiellen|erforderlichen|funktionalen|funktionellen)\s+(cookies\s+)?fortfahren\.?$/is,

    // continue without consent
    /(^|\s)(ohne\s+(zu\s+)?(einwilligung|zustimmung|einverständnis|annahme|annehmen|akzeptanz|akzeptieren)|(weiter|fortfahren)\s+ohne)/is,

    // negations / refusals not covered by the regexes above
    'nein, danke',
    'nein, bitte nicht',
    'nein, ich stimme nicht zu',
    'nicht zustimmen',
    'nicht einverstanden',
    'ich lehne ab',
    'mit erforderlichen einstellungen fortfahren',
];

const REJECT_PATTERNS_ITALIAN = [
    // rifiuta / rifiutare / rifiuto / nega / negare / blocca (reject verbs)
    /(^|\s)(rifiut|neg(a|are|hi)|blocca i cookie)/is,

    // accept/use only necessary / essential / technical
    /^\s*(accetta|accettare|usa|installa|consenti|chiudi e prosegui( solo con)?)?\s*(solo|soltanto|unicamente)?\s*(i\s+|gli\s+)?(cookies?\s+)?(strettamente\s+)?(necessari|necessary|essenziali|tecnici|di navigazione)\s*(necessari|tecnici|essenziali)?\s*$/is,

    // continue without accepting
    /continua(re)? senza accettare/is,

    'non accetto',
];

const REJECT_PATTERNS_BRAZILIAN_PORTUGUESE = [
    // (deny)
    /^\s*(rejeitar|rejeito|recusar|recuso|desativar|bloquear|negar|não\s*aceito|não \s*aceitar)\s*$/is,

    // (proceed) (without accepting)
    /^\s*(continuar|prosseguir|seguir)\s*(sem\s*aceitar)\s*$/is,

    // (deny) (everything) (optional)
    /^\s*(rejeitar|rejeito|recusar|recuso|desativar|bloquear|negar|não\s*aceito|não \s*aceitar)\s*(tudo|o)?\s*(opcional|(não[-\s](essencial|funcional|obrigatório|necessário)))?\s*$/is,

    // (deny) (all) (the) (optional) (cookies)
    /^\s*(rejeitar|rejeito|recusar|recuso|desativar|bloquear|negar|não\s*aceito|não \s*aceitar)\s*(todos)?\s*(os)?\s*(cookies)?\s*(opcionais|(não[-\s](essenciais|funcionais|obrigatórios|necessários)))?\s*$/is,

    // (accept) (only) (the) (essential)
    /^\s*(aceitar|utilizar)?\s*(apenas|somente|só)?\s*(o)?\s*(essencial|funcional|obrigatório|necessário)\s*$/is,

    // (accept) (only) (the) (essential) (cookies)
    /^\s*(aceitar|utilizar)?\s*(apenas|somente|só)?\s*(os)?\s*(cookies)?\s*(essenciais|funcionais|obrigatórios|necessários)\s*$/is,
];

const REJECT_PATTERNS_SPANISH = [
    // rechazar / denegar / declinar / negar (reject verbs, any position)
    // "rechazar y pagar" / "rechazar y suscribirse" are excluded via BUTTON_NEVER_MATCH_PATTERNS
    /(^|\s)(rechaz|recház|deneg|negar|declin)/is,

    // accept/allow/use (only) necessary / essential / technical / functional / own
    /^\s*(aceptar?|acepta|permitir|permite|usar|utilizar)?\s*(solo|sólo|només|únicamente)?\s*(las?\s+|los\s+)?(cookies?\s+)?(estrictamente\s+)?(necesari\w*|esencial\w*|imprescindibl\w*|técnic\w*|obligatori\w*|funcional\w*|propias)\s*$/is,

    // "solo/sólo/no, sólo ... necessary/essential"
    /^(no,?\s+)?(solo|sólo|només)\s+(usar\s+|las?\s+|los\s+|lo\s+)?.{0,20}(necesari|esencial|estrictamente)/is,

    // refusals / opt-outs
    /^(no acept|no consentir|no permitir|no estoy de acuerdo|no,? gracias|sin consentimiento|continuar sin aceptar|prefiero rechazarlas|descartar todas)/is,

    'acceptar només les necessàries',
    'només sutilitzen cookies quan és necessari',
    'pulsa aquí para desactivar las cookies opcionales',
];

const REJECT_PATTERNS_SWEDISH = [
    // avvisa / avböj / neka / förneka (reject verbs)
    /(^|\s)(avvisa|avböj|neka|nekar|förneka)/is,

    // (allow/accept/use) only necessary cookies/kakor
    /(bara|endast|enbart)\s+nödvändig/is,

    // "godkänn/acceptera/använd/tillåt (bara/endast/enbart) nödvändiga (cookies/kakor)"
    /^(ok,?\s+|nej,?\s+)?(jag\s+)?(godkänn\w*|godta|acceptera\w*|använd\w*|tillåt|spara)?\s*(bara|endast|enbart)?\s*(strikt\s+)?nödvändiga?t?( (cookies|kakor|tjänster))?\.?$/is,

    // continue without accepting
    /fortsätt utan att (acceptera|godkänna)/is,

    /strikt nödvändig/is,

    'tillåt inte cookies',
    'jag accepterar endast grundläggande kakor',
];

const REJECT_PATTERNS_DANISH = [
    // afvis / afvis alle / afvis alle cookies (reject verbs)
    /(^|\s)afvis/is,

    // (accept/allow) only necessary cookies
    /^(accepter\s+|tillad\s+)?(kun|udelukkende)\s+(strengt\s+)?nødvendige( cookies)?$/is,

    // "nej tak" (no thanks), e.g. "du kan sige nej tak til statistik"
    /^nej(,?\s+tak)?$/is,
    /^(du kan )?(sige )?nej,? tak til \S+$/is,
];

const REJECT_PATTERNS_NORWEGIAN = [
    // avvis / avslå (reject verbs), not the status "avslått" (rejected)
    /(^|\s)(avvis|avslå)(\s|$)/is,

    // (accept/allow/use) only necessary cookies
    /^(godta\s+|tillat\s+|aksepter\s+|bruk\s+)?(kun|bare)\s+(strengt\s+)?nødvendige( (informasjonskapsler|cookies))?$/is,

    // "nei" / "nei takk" (no thanks)
    /^nei(,?\s+takk)?$/is,
];

const REJECT_PATTERNS_FINNISH = [
    // "hylkää" / "hylkää kaikki (evästeet)" / "kiellä kaikki" (reject (all) (cookies))
    /^(hylkää|kiellä)(\s+kaikki)?(\s+(valinnaiset\s+)?evästeet)?$/is,

    // "(salli/hyväksy/käytä) vain välttämättömät (evästeet)" ((allow/accept/use) only necessary (cookies))
    /^((salli|hyväksy|käytä)\s+)?vain\s+(välttämättömät|välttämättömiä|pakolliset|tarpeelliset)(\s+(evästeet|evästeitä))?$/is,
];

const REJECT_PATTERNS_GREEK = [
    // απόρριψη / απορρίπτω / απόρριψε (reject); not "απόρρητο" (privacy)
    /(^|\s)απ[οό]ρρ[ιί](ψ|πτ)/is,
    /^[αά]ρνηση/is,

    // (accept) only necessary / mandatory / functional, e.g. "αποδοχή υποχρεωτικών", "μόνο τα απαραίτητα cookies"
    /^(αποδοχ[ηή]\s+|αποδ[εέ]χομαι\s+|επιτρ[εέ]ψτε\s+)?(μ[οό]νο\s+)?(των\s+|τα\s+)?(απαρα[ιί]τητ\S*|υποχρεωτικ\S*|αναγκα[ιί]\S*|λειτουργικ\S*|τεχνικ\S*)(\s+(cookies?|μπισκ[οό]τα))?$/is,

    // continue without accepting / consent
    /^συν[εέ]χεια\s+χωρ[ιί][σς]\s+(αποδοχ|συγκατ[αά]θεση)/is,

    // refusals: "δεν αποδέχομαι", "δε συμφωνώ", "όχι, ευχαριστώ"
    /^δεν?\s+(αποδ[εέ]χομαι|συμφων[ωώ]|συναιν[ωώ])/is,
    /^[οό]χι(,?\s+ευχαριστ[ωώ])?$/is,
];

const REJECT_PATTERNS_CATALAN = [
    /(^|\s)rebutj/is,
    'no accepto',
    'no, gràcies',

    // accept/allow/use (only) necessary / essential / technical / functional
    /^\s*(acceptar?|accepto|permetre|utilitzar|usar)?\s*(només|sols|únicament)?\s*(les\s+|els\s+)?(galetes\s+|cookies?\s+)?(estrictament\s+)?(necess[aà]ri\w*|essencial\w*|tècni\w*|funcional\w*|imprescindibles)\s*$/is,

    // continue without accepting
    /^continuar sense acceptar/is,
];

const REJECT_PATTERNS_GALICIAN = [/(^|\s)rexeitar/is];

const REJECT_PATTERNS_BASQUE = [/(^|\s)(baztertu|ukatu)/is];

const REJECT_PATTERNS_PORTUGUESE = [/^aceitar apenas cookies essenciais\.$/];

const REJECT_PATTERNS_CZECH = ['povolit pouze nezbytné cookie'];

const REJECT_PATTERNS_POLISH = [
    // odrzuć / odrzucam / odmawiam / rezygnuję / blokuj wszystkie (reject verbs)
    /odrzu(ć|cam|cenie|cać|canie|cić)|odmaw|odmowa|odmów|rezygnuj|blokuj wszystk/is,

    // (accept) only necessary / required
    /(^|\s)tylko\s+(bezwzględnie\s+)?(niezbędn\w*|wymagan\w*|konieczne)/is,
    /(akceptuj|akceptuję|zaakceptuj|zatwierdź|potwierdzam|zezwól)\s+(tylko\s+)?(na\s+)?(niezbędn\w*|wymagan\w*|konieczne)/is,
    /korzystaj wyłącznie z niezbędn/is,

    // continue without accepting / consent
    /kontynuuj bez (akceptacj|akceptowani|wyrażania zgody)/is,

    // refusals
    /nie (akceptuję|zgadzam|wyrażam zgody|wyrażaj zgody|zezwalaj|potwierdzam)/is,
    /^nie(,?\s+(dziękuję|nie zgadzam.*))?$/is,

    'niezbędne',
    'niezbędne pliki cookie',
    /^funkcjonalne pliki cookie \(wymagane\)$/,
];

const REJECT_PATTERNS_SERBIAN_CROATIAN_BOSNIAN = [
    // e.g. "odbij", "odbijam sve", "odbij sve kolačiće", "odbij neobavezne", "odbij i zatvori", "odbacite sve"
    /^(odbij(am|te)?|odbiti|odbaci(te)?)( sve)?( (neobavezne|opcionalne|opcione|dodatne))?( kolačiće)?( i zatvori)?[ !.]*$/is,
    'odbijanje i zatvaranje',

    // refusals, e.g. "ne prihvaćam", "ne slažem se"
    /^(ne (prihvaćam|prihvatam|pristajem|slažem se)|не прихватам)[ !.]*$/is,
    'nastavi bez prihvaćanja',

    // only necessary, e.g. "samo nužni", "prihvati samo nužne kolačiće"; not the bare category label "neophodni"
    /^((prihvati|prihvaćam|prihvatam) (samo )?|samo )(nužn|neophodn|obavezn)[eio]( kolačiće)?[ !.]*$/is,

    // CCPA "do not sell my personal data"
    'ne prodajte moje lične podatke',
];

const REJECT_PATTERNS_RUSSIAN = [
    // отклонить / отказаться / запретить (reject verbs); \w does not match Cyrillic
    /(^|\s)(отклон[а-яё]*|отказ[а-яё]*|откаж[а-яё]*|запрет[а-яё]*|запрещ[а-яё]*)/is,

    // "только необходимые (файлы cookie)" / "принять только необходимые куки"
    /^\s*(принять\s+|принима[а-яё]+\s+|разрешить\s+|использовать\s+|оставить\s+)?(только|лишь)\s+(строго\s+)?(необходим[а-яё]+|нужн[а-яё]+|обязательн[а-яё]+|техническ[а-яё]+|функциональн[а-яё]+)(\s+файл[а-яё]*)?([\s-]+(cookie|куки)([\s-]+файл[а-яё]*)?)?\s*$/is,

    // refusals: "не принимаю", "не согласен", "не соглашаюсь", "нет, спасибо"
    /^\s*(не\s+(принима[а-яё]+|соглас[а-яё]+|разреша[а-яё]+|хочу)|нет(,?\s+спасибо)?)\s*$/is,
];

const REJECT_PATTERNS_TURKISH = [
    // e.g. "tümünü reddet", "isteğe bağlı çerezleri reddet"; [ıi] because text in capitals lowercases I to i
    /^((tümünü|hepsini|tüm çerezleri|çerezleri|isteğe bağl[ıi] çerezleri|zorunlu olmayan çerezleri) )?reddet( ve kapat)?$/,
    'reddediyorum',
    'kabul etmiyorum',
];

const REJECT_PATTERNS_INDONESIAN = ['tolak cookie'];

const REJECT_PATTERNS_JAPANESE = [
    // e.g. "拒否", "すべて拒否", "全て拒否する", "cookieを拒否"
    /^(すべて|全て)?\s?(の)?(cookie|クッキー)?\s?(を)?拒否(する)?$/i,
    '同意しない',
    '同意しません',
];

const REJECT_PATTERNS_CHINESE = [
    // e.g. "拒绝", "拒绝所有", "全部拒绝", "拒絕所有 cookie"
    /^(全部|所有)?拒[绝絕](全部|所有)?\s?(cookies?)?$/,
];

const REJECT_PATTERNS_ARABIC = [
    // "رفض" / "رفض الكل" / "رفض جميع ملفات تعريف الارتباط" (reject (all) (cookies)); \u0651 is an optional shadda
    /^(رفض|ارفض)( (الكل\u0651?|الجميع|جميع ملفات تعريف الارتباط|ملفات تعريف الارتباط))?$/,
    // "الضرورية فقط" / "قبول الضرورية فقط" / "ملفات تعريف الارتباط الضرورية فقط" (necessary only)
    /^((قبول|السماح ب) ?)?(ملفات تعريف الارتباط )?(الضرورية|الضروري) فقط$/,
];

/**
 * @type {Array<string|RegExp>}
 */
export const REJECT_PATTERNS = [
    ...REJECT_PATTERNS_ENGLISH,
    ...REJECT_PATTERNS_DUTCH,
    ...REJECT_PATTERNS_FRENCH,
    ...REJECT_PATTERNS_GERMAN,
    ...REJECT_PATTERNS_ITALIAN,
    ...REJECT_PATTERNS_BRAZILIAN_PORTUGUESE,
    ...REJECT_PATTERNS_SPANISH,
    ...REJECT_PATTERNS_SWEDISH,
    ...REJECT_PATTERNS_DANISH,
    ...REJECT_PATTERNS_NORWEGIAN,
    ...REJECT_PATTERNS_FINNISH,
    ...REJECT_PATTERNS_GREEK,
    ...REJECT_PATTERNS_CATALAN,
    ...REJECT_PATTERNS_GALICIAN,
    ...REJECT_PATTERNS_BASQUE,
    ...REJECT_PATTERNS_PORTUGUESE,
    ...REJECT_PATTERNS_CZECH,
    ...REJECT_PATTERNS_POLISH,
    ...REJECT_PATTERNS_SERBIAN_CROATIAN_BOSNIAN,
    ...REJECT_PATTERNS_RUSSIAN,
    ...REJECT_PATTERNS_TURKISH,
    ...REJECT_PATTERNS_INDONESIAN,
    ...REJECT_PATTERNS_JAPANESE,
    ...REJECT_PATTERNS_CHINESE,
    ...REJECT_PATTERNS_ARABIC,
];

export const BUTTON_NEVER_MATCH_PATTERNS = [
    // text of several concatenated buttons, or popup body text rather than a button
    /accept all.*reject all|reject all.*accept all/is,
    /^.{300,}$/s,
    /pay|subscribe/is,
    /abonneer/is,
    /abonnier/is,
    /abonner/is,
    /abbonati/is,
    /iscriviti/is,
    /abbonare/is,
    /iscrivere/is,
    /sostienici/is,
    /suscribir/is,

    // Spanish (ES)
    /^abandonar este sitio$/,
    /suscribo/,
    /^accede gratis con cookies publicitarias$/,
    /pagar/,
    /suscríbete/,
    /sin cookies .{0,10}euro/s,

    // Polish (PL)
    /subskrybuj|subskrypcj/,

    // Russian (RU): paywall/subscription wording, e.g. "отказаться от подписки", "оплатить"
    /подписатьс|подписк|оплатит|оплачива/is,
];

export const SETTINGS_PATTERNS = [
    // Multilingual "open customization" patterns: a customization verb next to a
    // cookie/preference/settings/options/details/purposes noun (both word orders).
    // The negative lookahead avoids policy links and save/confirm/accept phrases (those are accept/acknowledge/other).
    /^(?!.*\b(policy|policies|notice|statement|impressum|\w*richtlinie\w*|\w*erklärung|page|beschrijving|privacy$|beleid|politique|política|polityk|speichern|guardar|opslaan|zapisz|enregistrer|sauvegarder|bevestig|bestätig|confirm|save|submit|akzeptier|accept|zaakcept)\b)(customi[sz]e|manage|adjust|configure|personali[sz]e|let me choose|edit|change|set|select|view|see|review|update|open|show|choose|anpassen|verwalten|konfigurieren|bearbeiten|öffnen|anzeigen|einblenden|einstellen|festlegen|auswählen|wählen|aanpassen|beheren|instellen|wijzig\w*|personaliseren|personaliseer|kies|bekijk|toon|personnaliser|paramétrer|gérer|configurer|choisir|afficher|définir|modifier|configurar|personalizar|gestionar|administrar|ajustar|seleccionar|modificar|establecer|dostosuj|zarządzaj|personalizuj|ustaw\w*|zmień|pokaż|wybierz)(?!\w).{0,20}(cookies?|preferences?|settings?|options?|choices?|controls?|details?|purposes?|services?|consent|einstellung\w*|optionen|präferenzen|einzelheiten|zwecke|dienste|datenschutz\w*|auswahl|voorkeur\w*|instelling\w*|opties|diensten|préférences|paramètres|réglages|choix|détails|finalités|témoins|preferencia\w*|opciones|ajustes|configuraci\w*|detalles|servicios|elección|preferencj\w*|ustawie\w*|opcje|szczegół\w*|cele|galetes)\b/is,
    /^(?!.*\b(policy|policies|notice|statement|impressum|\w*richtlinie\w*|\w*erklärung|page|beschrijving|privacy$|beleid|politique|política|polityk|speichern|guardar|opslaan|zapisz|enregistrer|sauvegarder|bevestig|bestätig|confirm|save|submit|akzeptier|accept|zaakcept)\b)(cookies?|preferences?|settings?|options?|choices?|controls?|details?|purposes?|services?|consent|einstellung\w*|optionen|präferenzen|einzelheiten|zwecke|dienste|datenschutz\w*|auswahl|voorkeur\w*|instelling\w*|opties|diensten|préférences|paramètres|réglages|choix|détails|finalités|témoins|preferencia\w*|opciones|ajustes|configuraci\w*|detalles|servicios|elección|preferencj\w*|ustawie\w*|opcje|szczegół\w*|cele|galetes)\b(.{0,14}\W)?(customi[sz]e|manage|adjust|configure|personali[sz]e|let me choose|edit|change|set|select|view|see|review|update|open|show|choose|anpassen|verwalten|konfigurieren|bearbeiten|öffnen|anzeigen|einblenden|einstellen|festlegen|auswählen|wählen|aanpassen|beheren|instellen|wijzig\w*|personaliseren|personaliseer|kies|bekijk|toon|personnaliser|paramétrer|gérer|configurer|choisir|afficher|définir|modifier|configurar|personalizar|gestionar|administrar|ajustar|seleccionar|modificar|establecer|dostosuj|zarządzaj|personalizuj|ustaw\w*|zmień|pokaż|wybierz)(?!\w)/is,

    // settings noun + cookies, e.g. "paramètres des cookies", "ajustes de cookies", "instellingen voor cookies en diensten"
    /^(paramètres|préférences|réglages|ajustes|opciones|elección|preferencias|instellingen)( (de|des|les|voor|van))? cookies( (et des|en|y) (services|diensten|servicios))?$/is,
    'settings',
    'preferences',
    /customi(s|z)e/is,
    'more options',
    /^(?!.*\b(polic(y|ies)|notice|statement|privacy page)\b).*(manage|configure) (my|your) (preferences|choices|cookies)/is,
    /(cookie )?preference center/is,
    'configure',
    'cookie manager',
    'cookie preference',
    'let me choose',
    'cookieconsent preferences',
    /privacy choices/is,
    /^(privacy|cookie|custom) settings$/is,
    /^cookies? (settings|preferences|setting)(?!.*\bdo not\b)/is,
    /^(?!.*\b(polic(y|ies)|notice|statement|privacy page)\b).*(manage|customize|customise|opt-out|edit).*(cookies|preferences|settings|options)/is,
    'cookie consent options',
    'privacy controls',
    // German
    'einstellungen',

    // Spanish (ES)
    /^(configurar|configuración|administrar)$/,
    /^(gestionar|ver|establecer) preferencias$/,
    'ajustes',
    'centro de preferencias',
    'configura',
    /^configuración( de( las)?)? cookies?( y servicios)?$/,
    /^configurar\.\.\.$/,
    'configurarlas',
    'detalles',
    'gestiona tus preferencias',
    /^gestionar ?(las?|mis)? ?(configuración|preferencias)?(( de)? cookies?)?$/,
    'gestión cookies',
    'gestión de cookies',
    'mis preferencias',
    'mostrar detalles',
    'mostrar los propósitos',
    'más opciones',
    'no, ajustar',
    'obtener más información y configuración',
    'opciones de gestión',
    'panel de configuración de cookies',
    'personalice',
    'personalizar',
    'preferencias de privacidad',
    'preferencias',
    'quiero configurarlas',
    'saber más y personalizar',
    'seleccionar fines individuales',

    // Catalan (CA)
    'configura-les',
    'personalitza',
    'veure preferències',
    /^(configuració|personalitzar|preferències|més opcions)$/,
    /^(configuració|preferències|opcions)( de( les)?)? (galetes|cookies?)$/is,
    /^(gestiona|gestionar|configura|configurar|personalitza|personalitzar|veure|establir|administrar)( les)?( meves)? (preferències|galetes|cookies?|opcions)$/is,

    // Galician (GL)
    'xestionar preferencias',

    // Basque (EU)
    /^(konfigurazioa|konfiguratu)$/,

    // Portuguese (PT)
    'gerenciar cookies',

    // French (FR)
    'paramétrage des cookies',
    'paramétrer',
    'personnaliser',
    'paramètres',
    'préférences',
    'réglages',
    'détails',
    'gestion des cookies',
    /^gérer (les |mes )?cookies$/,
    'je choisis',
    'voir les préférences',

    // German (DE)
    'abschnitt einzelheiten',
    'cookie-details',
    /^datenschutz-?einstellungen$/,
    'cookie-einstellungen',
    /^einstell(ungen|en) oder ablehnen$/,
    'auswählen',
    /^einstellungen (anpassen|ansehen|verwalten|ändern)$/,
    'erweiterte einstellungen',
    'individuelle datenschutz-präferenzen',
    'individuelle datenschutzeinstellungen',
    'konfigurieren',
    'mehr optionen',
    'präferenzen',
    'individuelle einstellungen',
    'privatsphäre einstellungen',

    // Dutch (NL)
    /^(aan|an)passen$/,
    /^cookie[- ]instellingen$/,
    'cookiestatement instellingen',
    /^details (tonen|weergeven)$/,
    'instellingen',
    'meer opties',
    'zelf instellen',

    // Czech (CS)
    'podrobné nastavení',

    // Polish (PL)
    // examples:
    //  dostosuj pliki cookie (adjust cookies)
    //  zarządzaj plikami cookie (manage cookies)
    /^(dostosuj|s?personalizuj|chcę dostosować|zarządzaj) ?(moje|moimi)? ?(ustawieniami|preferencjami)? ?(zgody|wybory|(plik(i|ami|ów))? cookies?)?$/,
    /^(preferencje|zarządzaj preferencjami)$/,
    /^(ustawienia|zmień ustawienia|zmiana ustawień|zarządzaj opcjami)$/,
    'centrum preferencji',
    /^chcę dokonać ustawień cookies\.$/,
    'dostosuj wybór',
    'edytuj ustawienia',
    'konfiguracja zgód',
    'otwórz ustawienia',
    'personalizacja',
    'pokaż cele',
    'pokaż szczegóły',
    'szczegóły',
    'pozwól mi wybrać',
    /^przejdź do ustawień plików cookies\.$/,
    'przejdź do ustawień prywatności',
    'przejdź do ustawień',
    'skonfiguruj',
    'ustaw swoje wybory',
    'ustawienia ciasteczek',
    'ustawienia prywatności',
    'ustawienia zaawansowane',
    'ustawienia zgody',
    /^ustawienia(ch)?( plików)? cookies?$/,
    'ustawieniach',
    'ustawień zaawansowanych',
    'więcej opcji',
    'więcej ustawień',
    /^wybierz, jakie pliki cookies chcesz zaakceptować\.$/,
    'zaawansowane',
    'zarządzaj zgodami dotyczącymi plików cookies',
    'zarządzaj zgodami',
    'zarządzania zgodami',
    'zarządzanie opcjami',
    'zarządzanie preferencjami',
    'zarządzanie ustawieniami plików cookie',
    'zmieniam ustawienia',
    'zmieniam zgody',
    'zmień swoje preferencje',
    /^zmień ustawienia( plików)? cookies?$/,
    'zmień zgody',
    'zobacz preferencje',

    // Serbian, Croatian, Bosnian (SR/HR/BS), Latin and Cyrillic
    // e.g. "postavke", "podešavanja kolačića", "napredne postavke kolačića", "prikaži podešavanja"
    /^((napredne|uredi|promijenite?|promenite|prikaži|pogledaj|otvori|prilagodite?) )?(postavke|podešavanj[ae])( (kolačića|privatnosti|pristanka|privole|saglasnosti))?[ !.]*$/is,
    /^(prilagodi(te)?|podesi( izbor)?|odaberi|pojedinosti|više (opcija|mogućnosti)|prikaži (detalje|kolačiće|svrhe))[ !.]*$/is,
    // e.g. "upravljanje opcijama", "upravljajte pristankom"
    /^(upravljaj(te)?|upravljanje) (kolačićima|opcijama|mogućnostima|uslugama|pristankom|privolama|privolom|saglasnostima|saglasnošću|postavkama|preferencijama)( kolačića)?[ !.]*$/is,
    /^(подешавања( колачића)?|управљај(те)? (опцијама|могућностима|услугама))[ !.]*$/is,

    // Russian (RU)
    // e.g. "настроить", "настройки куки", "параметры конфиденциальности"; \w does not match Cyrillic
    /^\s*((мои|моими|свои|своими)\s+)?(настро[а-яё]+|парамет[а-яё]+|предпочтени[а-яё]+)([\s-]+(мои|моими|свои|своими|файл[а-яё]*|cookie|куки[а-яё]*|конфиденциальност[а-яё]*|согласи[а-яё]*|приватност[а-яё]*))*\s*$/is,
    // e.g. "управление файлами cookie", "изменить настройки", "выбрать категории"
    // "подробн" is deliberately excluded: it would also match the "подробнее о cookie" policy link
    /^\s*(управл[а-яё]+|измен[а-яё]+|выбрать|персонализ[а-яё]+|расширенн[а-яё]+|индивидуальн[а-яё]+)[\s-]+.{0,20}(настройк[а-яё]*|парамет[а-яё]*|предпочтени[а-яё]*|категори[а-яё]*|файл[а-яё]*|cookie|куки[а-яё]*|согласи[а-яё]*|конфиденциальност[а-яё]*)\s*$/is,
    'подробные настройки',

    // Turkish (TR)
    // e.g. "çerez ayarları", "seçenekler", "tercihleri yönet", "çerez tercihlerini yapılandır", "kişiselleştir"
    /^((çerez|tan[ıi]mlama bilgisi) )?(ayarlar[ıi]?|tercihler[ıi]?|seçenekler)$/,
    /^(çerezleri|çerez ayarlar[ıi]n[ıi]|çerez tercihlerini|ayarlar[ıi]|tercihleri) (yönet|düzenle|özelleştir|yap[ıi]land[ıi]r)([ıi]n)?$/,
    /^kişiselleştir(in)?$/,

    // Italian (IT)
    'personalizza cookie',

    // Greek (EL), e.g. "ρυθμίσεις", "πληροφορίες και ρυθμίσεις", "διαχείριση cookies", "περισσότερες επιλογές"
    /^(πληροφορ[ιί]ε[σς]\s+και\s+)?(ρυθμ[ιί]σει[σς]|προτιμ[ηή]σει[σς]|προσαρμογ[ηή]|διαχε[ιί]ριση|επιλογ[εέ][σς]|περισσ[οό]τερε[σς]\s+επιλογ[εέ][σς])(\s+(των\s+|για\s+)?(cookies?|μπισκ[οό]των|επιλογ[ωώ]ν|προτιμ[ηή]σεων|συγκατ[αά]θεσης))?$/is,

    // English (EN)
    'advanced settings',
    'consent settings',
    /^details (anzeigen|zeigen|section)$/,
    'no, adjust',
    'personalize',
    'plus doptions',
    'privacy manager',
];

export const ACCEPT_PATTERNS = [
    // EN accept/agree/allow/consent/enable (+ all/cookies/selection/continue/close/proceed...).
    // The negative lookahead avoids essential-only/reject wording (those are reject).
    /^(?!.*\b(essential|necessary|required|functional|minimal|reject|deny|refuse|decline|only|dismiss)\b)(?!.*all cookies continue)(yes,?\s+)?(i\s+)?(accept|agree|allow|consent|enable)(\s+(to\s+)?(all( cookies)?|cookies|selection|selected( cookies)?|everything|recommended( cookies| settings)?|optional( cookies)?|additional cookies|analytics cookies))?(\s+(and\s+)?(continue|close|proceed|save))?\s*$/is,
    /^continue (and accept|using cookies|with (all|recommended cookies|cookies))$/is,

    // DE accept verbs
    /^(alle[sn]?\s+|allem\s+|ich\s+|cookies\s+|ausgewählte\s+|webanalyse\s+)?(cookies?\s+)?(akzeptieren|annehmen|zustimmen|zulassen|erlauben|einwilligen|aktivieren|auswählen)(\s+(und\s+)?(weiter|schlie(ß|ss)en))?\s*$/is,
    /^((meine\s+)?auswahl|alle)\s+(bestätigen|akzeptieren|auswählen)$/is,
    /^(alle[nm]?\s+)?(zustimmen|einverstanden|einwilligung|zustimmung)$/is,
    /^ich (bin einverstanden|akzeptiere( alle)?|stimme zu)$/is,

    // NL accept verbs
    /^(ja,?\s+)?(alle[s]?\s+|ik\s+)?(cookies?\s+)?(accepteer|accepteren|toestaan|aanvaard|aanvaarden|ga akkoord|akkoord)(\s+((en\s+)?sluiten|en\s+(doorgaan|verdergaan)|cookies|alle))?\s*$/is,
    /^(selectie (accepteren|toestaan)|accepteer (selectie|alle)|alle (toestaan|accepteren|aanvaarden)|ja, (dat is prima|prima|alles toestaan|accepteren|ik accepteer cookies|ik ga akkoord)|is goed)$/is,

    // FR accept verbs
    /^(oui,?\s+)?(je\s+)?(tout\s+)?(accepter|jaccepte|autoriser)(\s+(tout|tous les (cookies|témoins)|les (cookies|témoins)|la sélection|et (continuer|fermer|poursuivre)))?\s*$/is,
    /^(oui, (jaccepte|je suis daccord)|jaccepte (les cookies|lutilisation de cookies)|accepter (continuer|et poursuivre)|continuer et accepter|fermer et accepter)$/is,

    // ES/CA accept verbs
    /^(sí,?\s+|si,?\s+)?(aceptar|acepta|permitir|permitirlas|consentir|estoy de acuerdo|de acuerdo|estic dacord)(\s+(todo|todas( las cookies)?|cookies|la selección|selección|y (cerrar|continuar|seguir( leyendo)?|leer gratis)))?\s*$/is,

    // save / submit selection / preferences (accept semantics; acknowledge catches "guardar configuración/selección" first)
    /^(save|store|submit|guardar|sauvegarder|zapisz|opslaan|bewaar)\b.{0,25}(preference|setting|selection|choice|mes choix|cookie|voorkeur|keuze|ustawien|zgod)/is,
    /^((meine\s+)?auswahl|einstellungen|einwilligung|voorkeuren|instellingen|selectie|keuzes)\s+(speichern|opslaan)$/is,

    /i (accept|allow)( all)?/is,
    'yes',
    /accept all above/is,
    'close and accept',
    /(^|\s)accept all$/is,
    'im ok with that',

    // Spanish (ES)
    /^acept(ar|o)( cookies)?$/,
    /^acept(o|ar) todas las cookies$/,
    'aceptar cookies opcionales',
    'aceptar gratis',
    'aceptar las cookies',
    'aceptar todas cookies',
    'aceptar todas y cerrar',
    'aceptar todas y continuar',
    'aceptar todo y cerrar',
    /^aceptar y (continuar|seguir|navegar)( gratis)?$/,
    'aceptar y seguir navegando',
    'aceptarlas todas',
    'guardar preferencias',
    'ok, las acepto',
    /^s[íi], acepto todas las cookies$/,
    /^s[íi], acepto$/,
    /^s[íi], estoy de acuerdo$/,
    'x aceptar y cerrar',

    // Catalan (CA)
    /^accept(ar|o)( cookies)?$/,
    'accepta',
    'accepta totes les cookies',
    'accepta-ho tot',
    // FR/CA "d'accord" / "d'acord"
    /^dac?cord( fermer)?$/is,
    'accepta-les totes',
    'acceptar galetes',
    'acceptar i tancar',
    'acceptar tot',
    'acepta-les totes',
    'permet-les totes',
    'permetre totes les cookies',
    'permetre la selecció',

    // Basque (EU)
    /^denak? onartu$/,
    /^onartu \(cookie\)$/,
    'onartu cookieak',
    'onartu',

    // Portuguese (PT)
    'aceitar cookies',
    'aceitar',
    'de acordo',

    // French (FR)
    /^accepter (tout|tous les cookies|fermer)$/,

    // German (DE)
    /^(alles akzeptieren|alle zulassen|auswahl erlauben|cookies zulassen|einverstanden|einwilligung|zustimmen|zustimmung)$/,

    // Dutch (NL)
    /^(accepteer (alles|alle cookies)|alles (accepteren|toestaan)|alle cookies (accepteren|toestaan))$/,

    // Czech (CS)
    'souhlasím',

    // Polish (PL)
    // examples:
    //  akceptuj cookies (Accept cookies)
    //  akceptuj wszystkie pliki cookie (Accept all cookies)
    /^(zaakceptuj|akceptuj[eę]|akceptuj) ?(wszystkie|wszystko)?( pliki)? ?(zgody|ciasteczka|cookies?)?$/,
    'akceptowanie plików cookie',
    'akceptuj wybrane',
    'akceptuj i zamknij',
    'akceptuj wszystkie i przejdź do serwisu',
    'akceptuję i przechodzę do serwisu',
    'akceptuję politykę plików cookies i przechodzę do strony',
    'akceptuję ustawienia cookies',
    'akceptuję wszystkie i korzystam z usług',
    'akceptuję!',
    'ok, zgadzam się',
    'potwierdzam wszystkie',
    'tak',
    'tak, zgadzam się na wszystkie pliki cookie',
    'tak, zgadzam się',
    'wyraź zgodę na wszystko',
    'wyrażam zgodę na wszystkie',
    'wyrażam zgodę',
    'włącz wszystkie ciasteczka',
    'zaakceptuj i kontynuuj',
    'zaakceptuj i zamknij',
    'zaakceptuj wszystkie i przejdź do serwisu',
    'zaakceptuj wszystkie zgody i wejdź do serwisu',
    'zaakceptuj wszystkie zgody i zapisz',
    'zatwierdź',
    'zezwolenie na wszystkie',
    'zezwól na wszystkie ciasteczka',
    'zezwól na wszystkie cookies',
    'zezwól na wszystkie pliki cookies',
    'zezwól na wszystkie',
    'zezwól na wybór',
    'zezwól',
    'zgadzam się na wszystkie',
    'zgadzam się',
    'zgoda na wszystkie',
    'zgoda',
    'zaakceptuj wybrane',
    'zezwól na wybrane',
    'zgoda na wybrane',

    // Serbian, Croatian, Bosnian (SR/HR/BS), Latin and Cyrillic
    // e.g. "prihvati sve", "prihvaćam", "prihvati i zatvori", "dozvoli kolačiće", "dopusti odabrano"
    /^(prihvati(te)?|prihvaćam|prihvatam|dozvoli|dopusti|omogući)( (sve|odabrano|odabrane|odabir|izabrano))?( kolačiće)?( i zatvori)?[ !.]*$/is,
    /^(прихвати( све)?|прихватам)[ !.]*$/is,
    'prihvatanje i zatvaranje',
    // "сагласан/на сам" loses its slash in cleanButtonText
    /^(slažem se|pristajem|pristanak|saglasan sam|сагласанна сам)[ !.]*$/is,

    // Russian (RU)
    // e.g. "принять всё", "принять все файлы cookie", "разрешить куки", "я согласен"
    // confirm/save wording (подтвердить, сохранить) is acknowledge, not accept
    /^\s*(да,?\s+)?(я\s+)?(принять|принима[а-яё]+|соглас[а-яё]+|разрешить|разреша[а-яё]+)(\s+(вс[её]|(все\s+)?(файлы[\s-]+)?(cookie|куки)([\s-]+файл[а-яё]*)?|выбранные|выбор))?\s*$/is,
    'принять',

    // Turkish (TR)
    'kabul et',

    // Greek (EL), e.g. "αποδοχή", "αποδοχή όλων", "αποδέχομαι όλα τα cookies", "να επιτρέπονται όλα", "επιτρέπεται η επιλογή"
    /^(ναι,?\s+)?(αποδοχ[ηή]|αποδ[εέ]χομαι|αποδεχτε[ιί]τε|συμφων[ωώ]|συναιν[ωώ]|επιτρ[εέ]ψτε|(να\s+)?επιτρ[εέ]π(ονται|εται))(\s+(τα\s+|η\s+)?([οό]λ(α|ων)|επιλεγμ[εέ]ν(α|ων)|επιλογ[ηή]))?(\s+(τα\s+|των\s+)?(cookies?|μπισκ[οό]τ(α|ων)))?(\s+(και|&)\s+(κλε[ιί]σιμο|συν[εέ]χεια))?$/is,

    // Italian (IT)
    'accetta',
    'accetta tutti i cookie',
    'accetto tutti i cookie',
    // Finnish (FI), e.g. "hyväksy", "hyväksy kaikki", "salli kaikki evästeet"
    /^(hyväksy|salli)(\s+kaikki)?(\s+evästeet)?$/is,
];

export const ACKNOWLEDGE_PATTERNS = [
    // close / dismiss the banner/dialog/message (multilingual). The negative lookahead avoids
    // accept/save phrases (e.g. "agree and close", "akkoord en sluiten", "speichern schließen").
    /^(?!.*\b(accept\w*|accepter|accepteer|accepteren|agree|allow|akkoord|aanvaard\w*|zustimm\w*|annehm\w*|akzeptier\w*|aceptar|acepta|permit\w*|consent\w*|einverstanden|zezw\w*|zgadzam|zgoda|guardar|opslaan|enregistrer|speicher\w*|zapisz)\b)(x\s+|nee,?\s+)?(close|dismiss|schlie(ß|ss)en|sluiten|afsluiten|fermer|cerrar|tanca|beenden|masquer|zamknij|ukryj)( (this|the|ce|le|el|de|des|het|la|een)?\s*(banner|bandeau|banier|bar|dialog|dialogue|disclaimer|window|okno|melding|message|notification|informa\w*|notificaci\w*|cookie\w*|bannière|rgpd|gdpr|hier|des cookies|de cookies|x))*\.?\s*$/is,

    // "ok" / "okay" / "oké" (optionally followed by a short acknowledgement)
    /^(ok|okay|oké|okey|k)([ .!,]*)(got it|verstanden|compris|rozumiem|thanks|gracias|ik begrijp( dat| het)?|continue to website|pour moi|fermer)?[ .!]*$/is,

    // "understood" / "got it" / "that's ok" (multilingual)
    /^(i understand|understood|got it|thats (ok|fine|okay)|alright|alles klar|in ordnung|verstanden|ich verstehe|ho capito|jag förstår|begrepen|jai compris|je comprends|compris|ik begrijp het|ik snap het|entendido|c(e)?st ok pour moi)[ !.,]*(merci|bedankt|dismiss this banner)?[ !.]*$/is,

    // confirm
    /^(confirm|bestätigen|bevestigen|confirmar|potwierdź)[ !.]*$/is,

    // neutral "continue" without accept/reject wording
    /^(continuer|poursuivre|doorgaan|ga verder)$/is,
    // e.g. "continue browsing", "continue to browse the site"
    /^continue (to )?brows(e|ing)( (the|our) (site|website))?$/is,
    // German "hide", e.g. "ausblenden", "hinweis ausblenden", "ok. ausblenden."
    /^(ok[ .!,]*)?(hinweis )?ausblenden[ .!]*$/is,

    'continue',
    'x',
    /^got it!?$/,
    'acknowledge',
    // notice-only banner with no choice
    'i agree, dismiss this banner',
    /^close (banner|cookie notification)$/is,
    /understood$/is,
    'confirm my choices',

    // German (DE)
    'speichern schließen',

    // Spanish (ES)
    /^.?( lo)?(entendido|entiendo).?$/s,
    'aceptar seleccionadas',
    'continuar',
    'guardar configuración',
    'guardar selección',
    'guardar y cerrar',
    'ir al contenido principal',
    'seguir',
    'vale',
    '¡vamos!',

    // Portuguese (PT)
    'prosseguir',

    // Catalan (CA)
    /^(ho )?(entenc|entès|entesos)[ !.]*$/s,

    // Portuguese (PT)
    // e.g. "ciente" / "estou ciente" (I'm aware), "entendi" (got it)
    /^(estou )?ciente[ !.]*$/s,
    /^entendi[ !.]*$/s,

    // Polish (PL)
    'kontynuuj',
    'ok, zrozumiałem',
    /^ok.? rozumiem.?$/s,

    'rozumiem!',
    'rozumiem',
    'rozumiem, nie pokazuj więcej',
    'w porządku!',
    'w porządku',
    /^zamknij informację o( plikach)? cookies$/,
    'zapisz i zamknij',

    // Greek (EL), e.g. "εντάξει", "το κατάλαβα", "κλείσιμο", "συνέχεια", "αποθήκευση επιλογών"
    /^(εντ[αά]ξει|(το\s+)?κατ[αά]λαβα|κλε[ιί]σιμο|συν[εέ]χεια|επιβεβα[ιί]ωση)[ !.]*$/is,
    /^αποθ[ηή]κευση\s+(των\s+)?(επιλογ[ωώ]ν|ρυθμ[ιί]σεων|προτιμ[ηή]σεων)$/is,

    // Serbian, Croatian, Bosnian (SR/HR/BS), Latin and Cyrillic
    // e.g. "u redu", "razumem" / "razumijem", "ok, razumem"
    /^(ok[ ,.]*)?(u redu|razumem|razumijem)[ !.]*$/is,
    'zatvori',
    /^(у реду|затвори)[ !.]*$/is,
    // e.g. "spremi postavke", "sačuvaj moj izbor", "sačuvaj i zatvori", "potvrdi izbor"
    /^(spremi|sačuvaj)( (moj|moje))?( (izbor|odabir|izabrano|odabrano|postavke|podešavanja|preference))?( i zatvori)?[ !.]*$/is,
    'potvrdi izbor',
    /^(сачувај|потврди изабрано)[ !.]*$/is,

    // Russian (RU)
    // e.g. "понятно", "всё понятно", "хорошо", "ясно"; \w does not match Cyrillic
    /^\s*(ок|окей|хорошо|ясно|(вс[её]\s+)?(понятно|понял[аи]?))[!.]*\s*$/is,
    // e.g. "закрыть", "закрыть уведомление о cookie"
    /^\s*закрыть([\s-]+(это|эту|баннер|уведомлени[а-яё]*|окно|сообщени[а-яё]*|плашк[а-яё]*|информаци[а-яё]*)){0,2}([\s-]+(о|об)[\s-]+(cookie|куки[а-яё]*|файл[а-яё]*[\s-]+cookie))?\s*$/is,
    // e.g. "больше не показывать", "не показывать снова"
    /^\s*(больше\s+не\s+показывать|не\s+показывать(\s+(снова|больше|это\s+сообщение))?)\s*$/is,
    // e.g. "подтвердить", "подтверждаю выбор", "сохранить настройки", "сохранить и закрыть"
    /^\s*(подтвер(дить|ждаю|ждени[а-яё]*)|сохран(ить|яю|ение))([\s-]+(мой|мои|моё|свой|свои|своё)?[\s-]*(выбор[а-яё]*|настройк[а-яё]*|парамет[а-яё]*|предпочтени[а-яё]*|согласи[а-яё]*))?([\s-]+и[\s-]+(закрыть|продолжить))?\s*$/is,
    'продолжить',

    // Japanese (JA)
    // e.g. "閉じる" (close), "確認" / "確認しました" (confirmed), "了解" (understood), "確認して閉じる";
    // not "同意して閉じる" (agree and close) or the verb "確認する" (confirm)
    /^(確認|了解)(しました)?$|^((確認|了解)して)?閉じる$/,

    // Chinese (ZH), e.g. "我知道了" / "知道了" (got it), "我了解了" (understood)
    /^(我)?(知道了|了解了?|明白了?)[!！.。]*$/,
];
