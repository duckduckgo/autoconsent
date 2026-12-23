import { expect } from '@esm-bundle/chai';
import {
    checkHeuristicPatterns,
    hasHeuristicPatterns,
    cleanButtonText,
    classifyButtonTextRegex,
    classifyButtons,
    classifyPopup,
    excludedBy,
    negativeContext,
    DETECT_PATTERNS,
} from '../../lib/heuristic-classify';
import { detectLiteralTable, requiredLiterals } from '../../scripts/required-literals';
import { DETECT_PATTERN_LITERALS } from '../../lib/heuristic-literals';
import { getActionablePopups, isDisabled, excludeContainers, getButtonData, isDialogLikeElement } from '../../lib/heuristics';
import { ButtonData } from '../../lib/types';

function rejectButtons(buttons: ButtonData[]) {
    return buttons.filter((b) => b.regexClassification === 'reject');
}

function nonRejectButtons(buttons: ButtonData[]) {
    return buttons.filter((b) => b.regexClassification !== 'reject');
}

describe('checkHeuristicPatterns', () => {
    it('detects cookie-related text', () => {
        const { patterns, snippets } = checkHeuristicPatterns('We use cookies here', undefined, { patterns: [/we use cookies/gi] });

        expect(patterns.length).to.be.greaterThan(0);
        expect(snippets.length).to.be.greaterThan(0);
    });

    it('returns empty arrays for unrelated text', () => {
        const { patterns, snippets } = checkHeuristicPatterns('Welcome to our website', undefined, { patterns: [/we use cookies/gi] });

        expect(patterns).to.have.length(0);
        expect(snippets).to.have.length(0);
    });

    it('returns empty arrays for empty text', () => {
        const { patterns, snippets } = checkHeuristicPatterns('', undefined, { patterns: [/we use cookies/gi] });

        expect(patterns).to.have.length(0);
        expect(snippets).to.have.length(0);
    });

    it('does not match after the text limit', () => {
        const { patterns, snippets } = checkHeuristicPatterns('X'.repeat(100000) + 'We use cookies here', undefined, {
            patterns: [/we use cookies/gi],
        });

        expect(patterns).to.have.length(0);
        expect(snippets).to.have.length(0);
    });

    it('handles non-global regex with optional capture groups without throwing', () => {
        // Regex from heuristic-patterns.ts (Polish) that has optional capture groups and
        // no `g` flag. `String.prototype.match` returns `undefined` entries for optional
        // groups that did not match, which used to crash the caller with a TypeError.
        const pattern = /(używamy|stosujemy)( są)?.{0,20} plik(i|ów|ach) cookie/i;
        const { patterns, snippets } = checkHeuristicPatterns('Używamy plików cookie i innych technologii', undefined, {
            patterns: [pattern],
        });

        expect(patterns.length).to.be.greaterThan(0);
        expect(snippets.length).to.be.greaterThan(0);
        expect(snippets.every((s) => typeof s === 'string')).to.be.true;
    });

    it('detects essential cookie notices', () => {
        const { patterns } = checkHeuristicPatterns('We use essential cookies for site functionality and optional cookies for analytics.');

        expect(patterns.length).to.be.greaterThan(0);
    });

    it('detects website cookie experience notices', () => {
        const { patterns, snippets } = checkHeuristicPatterns(
            'The Algonquin College website uses cookies to enhance your browsing experience.',
        );

        expect(patterns.length).to.be.greaterThan(0);
        expect(snippets).to.include('website uses cookies to enhance your browsing experience');
    });

    it('detects Google cookie notices', () => {
        const { patterns } = checkHeuristicPatterns(
            'go.dev uses cookies from Google to deliver and enhance the quality of its services and to analyze traffic. Learn more.',
        );

        expect(patterns.length).to.be.greaterThan(0);
    });

    it('detects short "cookies for statistics" popup notices', () => {
        const text = 'Cookies for visit statistics. Privacy notice Decline Accept';
        const { snippets } = checkHeuristicPatterns(text, 'popup');

        expect(snippets).to.include('Cookies for visit statistics');
        expect(checkHeuristicPatterns(text, 'page').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Fresh cookies for sale. Order now', 'popup').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with qualifiers before "cookies"', () => {
    it('detects "we use <qualifier> cookies" notices', () => {
        const texts = [
            // openrouter.ai
            'Cookie Preferences We use essential cookies for site functionality and optional cookies for analytics.',
            'We use optional cookies to measure traffic',
            'We use analytics cookies and similar technologies',
            'We serve necessary cookies only',
            'We use Google Analytics cookies to understand which pages and tools are useful.',
            'We use third party cookies for advertising',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('detects "we only use <qualifier> cookies" notices', () => {
        const texts = ['We only use (freshly baked) cookies to improve your user experience.', 'We only use essential cookies'];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
        expect(checkHeuristicPatterns('We only use butter and flour in our homemade cookies').patterns).to.have.length(0);
    });

    it('does not match when "cookies" is further away', () => {
        expect(
            checkHeuristicPatterns('We use the best chocolate in our cookies', undefined, {
                patterns: [/we (?:use|serve)(?: \w+){0,2} cookies/gi],
            }).patterns,
        ).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with German popups', () => {
    it('detects German notices with inverted word order', () => {
        const texts = [
            'Zur Verbesserung der Funktion unserer Seite verwenden wir Cookies.',
            'Auf unserer Website nutzen wir Cookies, um die Seite zu verbessern.',
            'Für den Betrieb dieser Seite setzen wir technisch notwendige Cookies ein.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('detects German continued-use cookie notices', () => {
        const texts = [
            'Durch die Nutzung unserer Webseite erklären Sie sich damit einverstanden, dass wir diese Cookies setzen.',
            'Durch die weitere Nutzung der Seite stimmen Sie der Verwendung von Cookies zu.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated German text', () => {
        expect(checkHeuristicPatterns('Durch die Nutzung erneuerbarer Energien sinken die Kosten.').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with "cookies, and other technologies"', () => {
    it('detects the serial comma before "and"', () => {
        const text = 'If you choose to use data, cookies, and other tracking technologies, we will be able to remember your web browser.';
        expect(checkHeuristicPatterns(text, 'popup').patterns.length).to.be.greaterThan(0);
    });

    it('does not match without "technologies"', () => {
        expect(checkHeuristicPatterns('Bake cookies, and other treats, with our recipes.', 'popup').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Russian popups', () => {
    it('detects Russian cookie notices', () => {
        const texts = [
            'Мы используем файлы cookie для улучшения работы сайта. Правила сайта используют технологии cookie.',
            'Этот сайт использует cookie, чтобы вам было удобнее',
            'Продолжая работу с сайтом, вы соглашаетесь с использованием файлов cookie',
            'Мы используем куки, чтобы сайт работал лучше',
            'Этот сайт использует куки-файлы',
            'Сайт использует технологии куки. Продолжая, вы принимаете обработку файлов куки',
            'Мы применяем файлы cookie, чтобы предложить вам лучший сервис',
            'Сайт собирает cookie для аналитики',
            'Сохраняем куки на вашем устройстве',
            'На сайте установлены cookie-файлы',
            'Оставаясь на сайте, вы соглашаетесь с политикой в отношении файлов cookie',
            'Продолжая работу, ты принимаешь cookie и Политику',
            'Вы принимаете куки и условия сервиса',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Russian text', () => {
        expect(checkHeuristicPatterns('Дешевые авиабилеты онлайн и бронирование отелей').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Продолжая покупки, вы принимаете условия доставки').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Мы принимаем заказы на печенье и торты').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Italian popups', () => {
    it('detects Italian cookie notices', () => {
        const texts = [
            'Qualcuno ha detto… cookie? Noi e i nostri partner utilizziamo i cookie per fornirti un servizio migliore',
            'Utilizziamo cookie tecnici e di profilazione',
            'Questo sito utilizza i cookie per migliorare la tua esperienza',
            'Noi e i nostri 150 partner archiviamo informazioni come i cookie',
            'Archiviare e/o accedere a informazioni su un dispositivo',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Italian text', () => {
        expect(
            checkHeuristicPatterns(
                'Noi e i nostri partner commerciali utilizziamo materiali riciclati. Il sito usa la tecnologia più moderna.',
            ).patterns,
        ).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with French popups', () => {
    it('detects French cookie notices', () => {
        const texts = [
            // change.org
            'Vos paramètres de confidentialité. Nous utilisons nos propres cookies et ceux de tiers. Accepter les cookies Rejeter les cookies non essentiels Gérer les cookies',
            'Nous utilisons nos propres cookies et ceux de tiers',
            // renater.fr
            'Cookies et confidentialité. Ce site utilise les cookies nécessaires à son fonctionnement. Avec votre accord, il peut aussi mesurer sa fréquentation de façon anonyme pour améliorer ses contenus. Accepter Refuser',
            'Notre site web utilise des cookies',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated French text', () => {
        const texts = [
            'Rejeter les candidatures incomplètes',
            // "refuser/rejeter les cookies" alone also appears outside consent notices, e.g. browser help
            'Vous pouvez rejeter les cookies dans les paramètres de votre navigateur.',
            'Vous pouvez refuser les cookies dans les paramètres de votre navigateur.',
            // "cookies" more than two words after "nous utilisons"
            'Nous utilisons nos propres recettes pour préparer les cookies.',
            // "ce site utilise" not followed by "cookies"
            'Ce site utilise les recettes de grand-mère pour ses cookies.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns, text).to.have.length(0);
        }
    });
});

describe('checkHeuristicPatterns with Swedish popups', () => {
    it('detects Swedish cookie notices', () => {
        const texts = [
            // svtplay.se
            'Viss datahantering är nödvändig för att säkerställa att vår tjänst fungerar, vilket innebär att vi använder spårningstekniker såsom cookies.',
            'Vi använder cookies för att förbättra din upplevelse',
            'Webbplatsen använder kakor',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Swedish text', () => {
        expect(checkHeuristicPatterns('Vi använder svenska råvaror i våra bullar').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Japanese popups', () => {
    it('detects Japanese cookie notices', () => {
        const texts = [
            '当サイトはサービス改善のためCookieを使用しています。',
            '当ウェブサイトではクッキーを利用しています',
            'このサイトはクッキー（Cookie）を使用しています',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Japanese text', () => {
        expect(checkHeuristicPatterns('全国の旧車イベント情報を集約しています').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Chinese popups', () => {
    it('detects Chinese cookie notices', () => {
        const texts = [
            '我們使用Cookies為您提供更好的體驗，繼續使用我們的網站即表示您同意我們的《Cookie聲明》',
            '我们使用 cookie 来改善您的浏览体验',
            '本网站使用cookie',
            '我们利用cookies和类似的技术识别您的重复访问和偏好',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Chinese text', () => {
        expect(checkHeuristicPatterns('我們使用最新的技術為您提供服務').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Arabic popups', () => {
    it('detects Arabic cookie notices', () => {
        const texts = [
            'نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل حركة الزيارات؛ يمكنك اختيار ما تسمح به.',
            'يستخدم هذا الموقع ملفات تعريف الارتباط لتحسين تجربتك',
            'نحن نستخدم الكوكيز لتحسين تجربة التصفح',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Arabic text', () => {
        expect(checkHeuristicPatterns('نستخدم أحدث التقنيات في التعليم').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('سياسة ملفات تعريف الارتباط').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Serbian, Croatian and Bosnian popups', () => {
    it('detects cookie notices in Latin and Cyrillic script', () => {
        const texts = [
            'Sajt koristi cookie-je (kolačiće) da bi obezbedio dobro korisničko iskustvo.',
            'Koristimo kolačiće kako bismo personalizirali sadržaj i oglase.',
            'Ova aplikacija koristi isključivo nužne kolačiće potrebne za njezino pravilno funkcioniranje.',
            'Koristimo sistem kolačića kako bi vam pružili bolje iskustvo.',
            'Kolačiće upotrebljavamo kako bismo analizirali promet. Ova stranica upotrebljava kolačiće.',
            'Ova veb lokacija koristi kolačic\u0301e kako bi osigurala najbolje iskustvo',
            'Upotrebom ove stranice slažete se s našom upotrebom kolačića.',
            'Pregledom stranica pristajete na korištenje kolačića.',
            'Pohrana i/ili pristup podacima na uređaju',
            'Mi i naši partneri pohranjujemo i/ili pristupamo informacijama na uređaju',
            'Овај сајт користи колачиће.',
            'Чување и/или приступ информацијама на уређају',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect policy links, cookie descriptions or unrelated text', () => {
        for (const text of [
            'Sajt koristi napredne filtere za pretragu vozila',
            'Recept za domaće kolačiće sa čokoladom',
            'Pravila o korištenju kolačića',
            'Politika kolačića',
            'Google Analytics koristi ovaj kolačić za razlikovanje korisnika',
            'Podaci koji se koriste za praćenje kolačića',
            'Prihvatate uslove korišćenja. Kolačići su u rerni.',
            'Користимо најновије технологије',
            'Политика колачића',
        ]) {
            expect(checkHeuristicPatterns(text).patterns, text).to.have.length(0);
        }
    });
});

describe('checkHeuristicPatterns with inputs and context negatives', () => {
    it('runs patterns scoped to an input on that input only', () => {
        const patterns = [{ pattern: /accept all/gi, input: 'popup' as const }];
        expect(checkHeuristicPatterns('Accept all', 'popup', { patterns }).patterns).to.have.length(1);
        expect(checkHeuristicPatterns('Accept all', 'page', { patterns }).patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Accept all', undefined, { patterns }).patterns).to.have.length(0);
    });

    it('drops a match whose context hits a negative, and keeps the text if another match survives', () => {
        const negatives = [{ name: 'footer', pattern: /^[^.\n]{0,60}\n[^.\n]{0,60}$/, lines: [0, 1] as [number, number] }];
        const footer = 'Contact\nUse of cookies\nImprint';
        const dropped = checkHeuristicPatterns(footer, 'page', { patterns: [/use of cookies/gi], negatives });
        expect(dropped.patterns).to.have.length(0);
        expect(dropped.suppressed).to.deep.equal([{ pattern: '/use of cookies/gi', negative: 'footer' }]);
        const both = `We ask for your consent to the use of cookies on this site. Accept or reject.\n\n${footer}`;
        expect(checkHeuristicPatterns(both, 'page', { patterns: [/use of cookies/gi], negatives }).patterns).to.have.length(1);
    });

    it('keeps a match when the negative unless wording is present', () => {
        const negatives = [{ name: 'terms', pattern: /\bterms\b/i, unless: /cookie/i, window: 80 }];
        expect(
            checkHeuristicPatterns('By continuing you accept our terms.', undefined, { patterns: [/by continuing/gi], negatives }).patterns,
        ).to.have.length(0);
        expect(
            checkHeuristicPatterns('By continuing you accept our terms and cookies.', undefined, {
                patterns: [/by continuing/gi],
                negatives,
            }).patterns,
        ).to.have.length(1);
    });

    it('does not count bare "accept all" / "reject all" labels, only labels with the cookie noun', () => {
        expect(checkHeuristicPatterns('We accept all major credit cards.', 'page').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Accept all\nReject all', 'popup').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Manage settings\nACCEPT ALL COOKIES', 'popup').patterns).to.include('/accept all cookies/gi');
    });

    it('drops page matches next to an age gate with a leave button, not next to a consent control', () => {
        const gate = 'Adults only. You must be over 18 to enter.\nThis site uses cookies.\n\nOK\nLeave';
        expect(checkHeuristicPatterns(gate, 'page').patterns).to.have.length(0);
        const banner = 'Adults only. You must be over 18 to enter.\nThis site uses cookies.\n\nAccept all\nReject all';
        expect(checkHeuristicPatterns(banner, 'page').patterns.length).to.be.greaterThan(0);
    });

    it('detects Italian, Dutch and German cookie notices', () => {
        expect(checkHeuristicPatterns('Questo sito utilizza cookie tecnici. Accetta tutti', 'popup').patterns.length).to.be.greaterThan(0);
        expect(
            checkHeuristicPatterns('Wij en onze partners slaan informatie op en/of lezen deze.', 'popup').patterns.length,
        ).to.be.greaterThan(0);
        expect(checkHeuristicPatterns('Auf dieser Seite werden Cookies verwendet.', 'popup').patterns.length).to.be.greaterThan(0);
    });

    it('hasHeuristicPatterns agrees with checkHeuristicPatterns on inputs and negatives', () => {
        const texts = ['We accept all major credit cards.', 'Cookies help us.\nAccept all\nReject all', 'Contact\nUse of cookies\nImprint'];
        for (const text of texts) {
            for (const input of ['popup', 'page'] as const) {
                const expected = checkHeuristicPatterns(text, input).patterns.length > 0;
                expect(hasHeuristicPatterns(text, input), `${input}: ${text}`).to.equal(expected);
            }
        }
    });

    it('rejects a pattern list as the input argument', () => {
        const legacy = checkHeuristicPatterns as unknown as (text: string, patterns: RegExp[]) => unknown;
        expect(() => legacy('We use cookies', [/we use cookies/gi])).to.throw(TypeError, /patterns/);
        expect(() => (hasHeuristicPatterns as unknown as (t: string, i: string) => boolean)('We use cookies', 'frame')).to.throw(TypeError);
    });

    it('takes the line or neighbouring lines as the context', () => {
        const text = 'one\ntwo\nthree four\nfive\nsix';
        const at = text.indexOf('four');
        expect(negativeContext(text, at, at + 4, { name: 'n', lines: 0 })).to.equal('three four');
        expect(negativeContext(text, at, at + 4, { name: 'n', lines: [1, 0] })).to.equal('two\nthree four');
        expect(negativeContext(text, at, at + 4, { name: 'n', window: 3 })).to.equal('ee four\nfi');
    });
});

describe('requiredLiterals', () => {
    it('matches the generated table for the built-in patterns (run npm run build-heuristic-literals if not)', () => {
        expect(DETECT_PATTERN_LITERALS).to.deep.equal(detectLiteralTable());
    });

    it('finds literals every match contains', () => {
        expect(requiredLiterals(/accept all/gi)).to.deep.equal(['accept all']);
        expect(requiredLiterals(/\b(?:our|unseren) \d{2,4} (?:partners|partnern)\b/gi)).to.deep.equal(['partners', 'partnern']);
        expect(requiredLiterals(/\bcookies? zum einsatz\b|\beinsatz von cookies\b/gi)).to.deep.equal([
            ' zum einsatz',
            'einsatz von cookies',
        ]);
    });

    it('finds none when a part is optional or unknown', () => {
        expect(requiredLiterals(/(?:cookie)?/gi)).to.deep.equal([]);
        expect(requiredLiterals(/by continuing|\bab\b/gi)).to.deep.equal([]);
    });

    it('does not read the characters of a multi-character escape as literals', () => {
        // built from strings: the bundler would turn some escapes in regex literals into the characters themselves
        const literals = (source: string, flags = 'i') => requiredLiterals(new RegExp(source, flags));
        // each literal must appear in text the pattern matches, such as "café cookies" or "Abcde"
        expect(literals('caf\\u00e9 cookies')).to.deep.equal([' cookies']);
        expect(literals('\\u{e9}tat des cookies', 'iu')).to.deep.equal(['tat des cookies']);
        expect(literals('\\x41bcde')).to.deep.equal(['bcde']);
        expect(literals('\\p{L}+ cookie banner', 'iu')).to.deep.equal([' cookie banner']);
        expect(literals('(?<w>allow)\\k<w> cookies')).to.deep.equal([' cookies']);
        expect(literals('\\cJcookie notice', '')).to.deep.equal(['cookie notice']);
    });

    it('does not change results: the same patterns match as without the prefilter', () => {
        const plain = DETECT_PATTERNS.filter((p): p is RegExp => p instanceof RegExp);
        const texts = ['ACCEPT ALL COOKIES', 'We use analytics Cookies', 'nothing here', 'Tout refuser', 'Utilizziamo i cookie', ''];
        for (const t of texts) {
            const expected = plain.filter((p) => t.match(p)).map(String);
            expect(checkHeuristicPatterns(t, undefined, { patterns: plain, negatives: [] }).patterns).to.deep.equal(expected);
        }
    });

    it('never skips a custom pattern, which has no generated literals', () => {
        expect(
            checkHeuristicPatterns('Zorblax consent', undefined, { patterns: [/zorblax consent/gi], negatives: [] }).patterns,
        ).to.deep.equal(['/zorblax consent/gi']);
    });
});

describe('checkHeuristicPatterns with Danish popups', () => {
    it('detects Danish cookie notices', () => {
        const texts = [
            'Sundhed.dk og tredjepartstjenester bruger cookies til at forbedre brugeroplevelsen.',
            'Vi bruger cookies for at give dig den bedste oplevelse.',
            // reolink.com
            'Vi bruger vores egne og tredjepartscookies til at levere personligt tilpasset indhold og analysere vores trafik.',
            'Vi anvender nødvendige cookies og statistikcookies',
            // debtor.dk
            'Vi bruger nødvendige sessionscookies. Google reCAPTCHA til spamkontrol af kontaktformularen aktiveres kun med dit samtykke.',
            'Vi anvender kun nødvendige cookies på denne side.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Danish text', () => {
        expect(checkHeuristicPatterns('Find information om sundhed og sygdom').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Vi bruger kun økologiske råvarer i vores bageri').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Vi bruger økologiske råvarer og bager vores egne småkager').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Turkish popups', () => {
    it('detects Turkish cookie notices', () => {
        const texts = [
            // hepsiburada.com
            'İnternet sitemizde deneyimlerinizi kişiselleştirmek amacıyla çerezler kullanılmakta olup, izin vermeniz halinde zorunlu çerezler haricindeki çerezlerle toplanan veriler işlenmekte ve tüm çerezler yurt dışında yerleşik altyapı tedarikçilerimize aktarılmaktadır.',
            // mediamarkt.com.tr
            'Sitemizin içeriğinin sağlanması ve belli fonksiyonların çalışması için zorunlu çerezler kullanmaktayız.',
            // trendyol.com (OneTrust's Turkish text)
            'Tanımlama bilgilerini; sitemizin doğru şekilde çalışmasını sağlamak, içerikleri ve reklamları kişiselleştirmek, sosyal medya özellikleri sunmak ve site trafiğimizi analiz etmek için kullanıyoruz.',
            // vatanbilgisayar.com
            'Çerezleri kullanıyoruz Sitemizden en iyi şekilde faydalanabilmeniz için, amaçlarla sınırlı ve gizliliğe uygun şekilde çerez konumlandırmaktayız.',
            // lcw.com
            'Tüm site ziyaretçilerimizi daha iyi tanımak, sitemizdeki kullanıcı deneyimini kişiselleştirmek ve iyileştirmek için web sitemizde çerezler kullanıyoruz.',
            // defacto.com.tr, shown in capitals
            'İNTERNET SİTEMİZDE ÇEREZLER YOLUYLA KİŞİSEL VERİ İŞLENMEKTE OLUP; GEREKLİ OLAN ÇEREZLER, BİLGİ TOPLUMU HİZMETLERİNİN SUNULMASI AMACIYLA KULLANILMAKTADIR.',
            // migros.com.tr
            'Şirketimizle paylaştığınız kişisel verilerinizin güvenliğine önem veriyor; bu amaçla kişisel verilerinizin hukuka uygun olarak işlenmesi ve korunması için azami hassasiyeti gösteriyoruz. Detaylı bilgi için Çerez Politikamızı inceleyebilirsiniz.',
            // boyner.com.tr
            'Çünkü kullandığımız çerezlerle sana daha güvenilir, gelişmiş ve ilgi alanlarına yönelik özel bir deneyim sunuyoruz.',
            // getir.com
            'İnternet sitemizde deneyiminizi iyileştirmek, kişiselleştirmek ve ilgi alanlarınıza göre özelleştirilmiş reklam/pazarlama faaliyetleri yürütebilmek için çerezler kullanıyoruz.',
            // carrefoursa.com
            'İnternet sayfamızda çerezler yoluyla kişisel veri işlemekte olup gerekli olan bilgi ve toplumu hizmetlerinizin sunulması amacıyla kullanılmaktadır.',
            'Web sitemizde çerezlerden yararlanıyoruz.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Turkish text', () => {
        // "çerez" also means snacks
        expect(checkHeuristicPatterns('Kuruyemiş ve çerez çeşitlerimizi keşfedin').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Çerez tabağı hazırlarken kullanabileceğiniz tarifler').patterns).to.have.length(0);
        expect(checkHeuristicPatterns('Çerez Politikası ve Kullanım Koşulları').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Polish popups', () => {
    it('detects Polish "use of cookies" notices', () => {
        const texts = [
            'Ciasteczka pomagają nam zapewnić najwyższą jakość. Używając naszego serwisu akceptujesz użycie ciasteczek.',
            'Korzystając ze strony wyrażasz zgodę na używanie plików cookies.',
            'Ta strona używa skryptów (np. plików cookie), aby odczytywać, przechowywać i zapisywać informacje w Twojej przeglądarce.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Polish text', () => {
        expect(checkHeuristicPatterns('Przepis na ciasteczka owsiane: użycie masła i cukru').patterns).to.have.length(0);
        expect(
            checkHeuristicPatterns('Kucharz używa świeżych składników do wypieku ciastek, a nie gotowych mieszanek z pliku.').patterns,
        ).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Norwegian popups', () => {
    it('detects Norwegian cookie notices', () => {
        const texts = [
            'Kan vi bruke valgfrie informasjonskapsler for å forbedre tjenestene våre?',
            'Vi bruker informasjonskapsler for å gi deg en bedre opplevelse.',
            'Nettstedet bruker cookies til statistikk.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Norwegian text', () => {
        expect(checkHeuristicPatterns('Vi bruker skattemeldingen til å beregne skatten din').patterns).to.have.length(0);
    });
});

describe('checkHeuristicPatterns with Finnish popups', () => {
    it('detects Finnish cookie notices', () => {
        const texts = [
            'Jotta verkkopalvelumme käyttö olisi mahdollisimman sujuvaa ja helppoa, hyödynnämme sivustolla evästeitä.',
            'Käytämme evästeitä parantaaksemme käyttökokemustasi.',
            'Tämä sivusto käyttää evästeitä.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Finnish text', () => {
        expect(checkHeuristicPatterns('Käytämme vain kotimaisia raaka-aineita ja leivomme omat keksit').patterns).to.have.length(0);
    });
});

const detectsPopup = (text: string) => checkHeuristicPatterns(text, 'popup').patterns.length > 0;
const detectsPage = (text: string) => checkHeuristicPatterns(text, 'page').patterns.length > 0;

function expectDetected(texts: string[]) {
    for (const text of texts) {
        expect(detectsPopup(text), text).to.be.true;
    }
}

function expectNotDetected(texts: string[]) {
    for (const text of texts) {
        expect(detectsPopup(text), text).to.be.false;
    }
}

describe('checkHeuristicPatterns with more English wording', () => {
    it('detects English cookie notices', () => {
        expectDetected([
            'May we also use analytics cookies to help us learn how the site is being used?',
            'We use cookie files to provide users personalized content, additional functions, and to perform the website traffic analysis.',
            'Please can I use cookies to see how the site is used and which of my ads work? Privacy',
            'I use cookies to keep the site free, show you ads that actually matter, and see which countries love the site most.',
            'Welcome! We use third-party tools to collect information about you as you enjoy our site.',
            'We and our advertising partners use cookies for ad measurement, personalised ads and analytics.',
            'By using our site, you acknowledge that you read and understand our Cookie Policy.',
            'By using this website you agree to our use of cookie technology.',
            'Allow analytics cookies? They help us understand how visitors use this website. Your choice does not affect access.',
            'Allow cookies? We use them to measure traffic.',
            'We use a cookie to remember you are 18+ and keep your preferences on this device.',
            'Continue without accepting\nProtecting your privacy is our priority',
            'Choose between essential cookies that are required for the site to work or all cookies, including non-essential ones.',
        ]);
    });

    it('detects consent wording in popups and page text', () => {
        const texts = [
            'We have cookies! Read our privacy policy',
            'No tracking will occur without your consent. You can revoke your consent at any time.',
            'Du kannst deine Einwilligung jederzeit widerrufen.',
            'We use privacy-friendly analytics to see which health guides are most useful. No ads, no profiling.',
            'We use Google Analytics to count page views and monthly active users. It sets a cookie and, when you are signed in, records your account id.',
            'Usiamo Google Analytics per capire come viene usato il sito. Li attiviamo solo con il tuo consenso.',
        ];
        for (const text of texts) {
            expect(detectsPopup(text), text).to.be.true;
            expect(detectsPage(text), text).to.be.true;
        }
    });

    it('detects "choose what this site may store" in popups only', () => {
        const texts = [
            'Cookie settings\nChoose what this site may store and measure. You can change this any time from "Cookie settings" at the bottom of the page.',
            'Paramètres des cookies\nChoisissez ce que ce site peut enregistrer et mesurer.',
        ];
        for (const text of texts) {
            expect(detectsPopup(text), text).to.be.true;
            expect(detectsPage(text), text).to.be.false;
        }
    });

    it('needs a consent control near "diese/unsere Webseite ... Cookies" in page text', () => {
        const text =
            'Auf unserer Webseite werden neben den technisch erforderlichen Cookies noch Cookies zur statistischen Auswertung gesetzt.';
        expect(detectsPopup(text)).to.be.true;
        expect(detectsPage(text)).to.be.false;
        expect(detectsPage(`${text}\nAlle akzeptieren\nAblehnen`)).to.be.true;
    });

    it('detects "use cookies to <purpose>" with any subject in popups only', () => {
        const text = "Linkme and the page you're visiting use cookies to keep things working, measure visits and show relevant ads.";
        expect(detectsPopup(text)).to.be.true;
        expect(detectsPage(text)).to.be.false;
        expectNotDetected(['How to use cookies to bake a cheesecake crust', 'Do not use cookies to store passwords']);
    });

    it('does not detect sign-in notices about a user agreement and privacy policy without consent wording', () => {
        expectNotDetected([
            'close\nLog In\n\nBy continuing, you agree to our User Agreement and acknowledge that you understand the Privacy Policy.\n\nContinue with Phone Number\nEmail me a one-time link\nOR\nEmail or username\nPassword\nForgot password?',
        ]);
        expectDetected(['By continuing, you agree to our User Agreement and acknowledge our Privacy Policy and use of cookies.\nOK']);
    });

    it('does not detect unrelated English text', () => {
        expectNotDetected([
            'We use cookiecutter templates',
            'We use cookie-free analytics',
            'Please allow cookies in your browser settings',
            'We use data analytics tools in our consulting work',
            'We use the best chocolate in our cookies',
            'How do I use cookies in an Express app?',
            'Continue without signing in',
            'Choose between chocolate or oatmeal cookies for the party.',
            'JavaScript is required for the site to work.',
            'Choose what this site should show first on the home page.',
        ]);
    });
});

describe('checkHeuristicPatterns with more French, German, Dutch, Polish and Russian wording', () => {
    it('detects cookie notices', () => {
        expectDetected([
            "On utilise quelques cookies pour voir ce qui t'aide vraiment à réviser",
            'Nous utilisons certains cookies pour mesurer l’audience',
            'En naviguant sur ce site, vous acceptez les cookies pour améliorer votre expérience.',
            "Des cookies sont utilisés à des fins de mesure, de publicité et d'optimisation. En continuant à utiliser notre site, vous acceptez notre politique de confidentialité.",
            'Cookies werden für Messungen, Werbung und Optimierung verwendet. Durch die weitere Nutzung unserer Website stimmen Sie unserer Datenschutzrichtlinie zu.',
            'Hierfür werden auf Ihrem Gerät Analyse-Cookies mit einer pseudonymen Kennung gespeichert.',
            'Wir setzen Statistik-Cookies und Marketingcookies ein.',
            'Wenn du auf „Einverstanden“ klickst, verarbeiten wir deine Daten und speichern Informationen (z. B. durch Cookies oder andere Identifikatoren) auf deinem Endgerät.',
            'Cookies worden gebruikt voor metingen, advertenties en optimalisatie. Door onze site te blijven gebruiken, gaat u akkoord met ons privacybeleid.',
            'Alles accepteren Keuze opslaan Alleen standaard cookies',
            'Onze cookies geven je de best mogelijke ervaring op onze website. Accepteer ze, of lees onze cookieverklaring.',
            'Informujemy, że niniejsza strona internetowa wykorzystuje pliki „cookies”.',
            'Strona wykorzystuje pliki "cookies" w celach statystycznych.',
            'Firma i jej partnerzy używają plików cookie i innych trackerów na naszej stronie internetowej.',
            'Обрабатываем cookie, чтобы сделать сайт удобнее. Продолжая использовать сайт, вы соглашаетесь на их обработку.',
            'Сайт обрабатывает пользовательские данные с использованием файлов, сохраняемых в браузере пользователя, в соответствии с Условиями.',
        ]);
    });

    it('does not detect unrelated text', () => {
        expectNotDetected([
            'On utilise du beurre dans nos cookies',
            'Analyse der Marketing-Strategie',
            'Durch die Nutzung unserer Webseite finden Sie schnell die neuesten Tests.',
        ]);
    });
});

describe('checkHeuristicPatterns with more Swedish wording', () => {
    it('detects Swedish cookie notices', () => {
        expectDetected([
            'Svenska kraftnät använder kakor (cookies) för att förbättra och anpassa ditt besök på vår webbplats.',
            'Vår hemsida använder cookies och andra spårtekniker.',
            'Vi och våra partners använder nödvändiga och valfria cookies',
            'Dessutom använder vi också cookies för annonsanpassning',
            'Vi på Kjell & Company önskar att ge dig en unik kundupplevelse och för att kunna göra detta använder vi cookies.',
            'Vi sätter inga egna cookies, förutom en sessionskaka om du loggar in.',
            'På den här webbplatsen används kakor.',
            'Kakor används för att webbplatsen ska fungera.',
            'Användning av valfria cookies. Cookies hjälper oss att anpassa din upplevelse.',
            'Genom att surfa vidare godkänner du användningen av kakor',
            'Genom att trycka "Acceptera alla" godkänner du användandet av sådana cookies.',
            'Genom att fortsätta godkänner du att vi sparar kakor',
            'När du accepterar cookies från våra partner kan det innebära att data överförs till länder utanför EU.',
            'Kakor för en bättre upplevelse Med kakor (cookies) kan vi erbjuda dig säker inloggning. Godkänn nödvändiga kakor Godkänn alla kakor',
            'Tillåt alla cookies Endast nödvändiga cookies Cookie-inställningar',
            'Välj nedan vilka cookies du tillåter oss att använda. Acceptera alla Endast nödvändiga',
            'momondo och dess partners vill använda cookies eller liknande teknik för att lagra och/eller komma åt information på och om din enhet',
            'Lagra och/eller få åtkomst till information på en enhet',
        ]);
    });

    it('does not detect unrelated Swedish text', () => {
        expectNotDetected([
            'Vi använder förnybar energi och endast nödvändiga resurser',
            'Vi använder bara ekologiska råvaror i våra bakverk',
            'Recept på kakor och bullar till fikat',
            'Sök och jämför billiga flyg online. Vart vill du resa?',
            'Välkommen till ett roligare sparande i aktier och fonder',
        ]);
    });
});

describe('checkHeuristicPatterns with more Danish, Norwegian, Italian and Japanese wording', () => {
    it('detects cookie notices', () => {
        expectDetected([
            'Vi anvender cookies for at forbedre din oplevelse',
            'Denne hjemmeside benytter cookies',
            'Her kan du administrere dine samtykker for bruk av cookies/ informasjonskapsler på nettstedet',
            "Informativa sull'utilizzo dei cookie",
            '広告を配信すること等を目的に、Cookie等の「インフォマティブデータ」を利用しています。',
        ]);
    });

    it('does not detect unrelated text', () => {
        expectNotDetected([
            'Du vil ansøge om at besøge, bo eller arbejde i Danmark',
            'Il sito utilizza materiali riciclati per la costruzione',
        ]);
    });
});

describe('checkHeuristicPatterns with more notice phrasings', () => {
    it('detects cookie notices in each language', () => {
        const texts = [
            'May we use cookies to see how the site is used?',
            'May Farflung use cookies and similar tools for two things? You can change either answer in Menu.',
            'May Farflung use cookies and similar tools to count visits and measure how well the game runs?',
            'Allow analytics cookies? They help us improve the site.',
            'We use privacy-friendly analytics to see which pages are most useful.',
            'You can revoke your consent at any time.',
            'Für die Reichweitenmessung nutzen wir Cookies.',
            'Hierfür werden Analyse-Cookies auf Ihrem Gerät gespeichert.',
            'Onze cookies geven je de best mogelijke ervaring.',
            'Nous utilisons certains cookies pour mesurer l’audience.',
            'Informativa sull’utilizzo dei cookie',
            'Usiamo Google Analytics solo con il tuo consenso.',
            'På den här webbplatsen används kakor.',
            'Genom att fortsätta godkänner du användningen av kakor.',
            'Godkänn alla\nEndast nödvändiga',
            'Vi benytter informasjonskapsler for å forbedre nettsiden.',
            'Vi anvender cookies for at forbedre din oplevelse.',
            'Strona wykorzystuje pliki „cookies” w celach statystycznych.',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text, 'popup').patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated text', () => {
        for (const text of [
            'Vi använder förnybar energi och endast nödvändiga resurser',
            'We use data analytics tools in our consulting work',
            'Bake cookies and similar treats with these kitchen tools',
            'Le ultime notizie su fisco, tasse e dichiarazione dei redditi',
        ]) {
            expect(checkHeuristicPatterns(text, 'popup').patterns, text).to.have.length(0);
        }
    });
});

describe('checkHeuristicPatterns with Greek popups', () => {
    it('detects Greek cookie notices', () => {
        const texts = [
            // e-shop.gr
            'Η ιστοσελίδα χρησιμοποιεί cookies για την ευκολία της περιήγησης, την εξατομίκευση περιεχομένου και διαφημίσεων',
            // efood.gr
            'Χρησιμοποιούμε cookies και άλλες παρόμοιες τεχνολογίες για να σου παρέχουμε την καλύτερη δυνατή εξυπηρέτηση',
            'ΧΡΗΣΙΜΟΠΟΙΟΥΜΕ COOKIES',
            'Ο ιστότοπος χρησιμοποιεί αρχεία cookie',
            'Μπορείτε να ανακαλέσετε τη συγκατάθεσή σας για τα cookies οποιαδήποτε στιγμή',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns.length, text).to.be.greaterThan(0);
        }
    });

    it('does not detect unrelated Greek text', () => {
        const texts = [
            // skai.gr push notification prompt
            'Θα θέλατε να λαμβάνετε ενημερώσεις για σημαντικά θέματα από το skai.gr; ΟΧΙ, ΕΥΧΑΡΙΣΤΩ ΝΑΙ, ΘΕΛΩ',
            'Χρησιμοποιούμε τα δεδομένα σας για να βελτιώσουμε την υπηρεσία',
            'Mε ενδιαφέρει το newsletter Αποδέχομαι την Πολιτική Προστασίας Προσωπικών Δεδομένων',
        ];
        for (const text of texts) {
            expect(checkHeuristicPatterns(text).patterns, text).to.have.length(0);
        }
    });
});

// excluded as a popup by a whole-text context negative
const isExcludedPopup = (text: string) => excludedBy(text, 'popup').length > 0;

describe('popup exclusions', () => {
    it('flags professional investor gates', () => {
        expect(
            isExcludedPopup(
                'Please confirm that you are a professional investor. This website uses cookies. The information is not intended for retail clients.',
            ),
        ).to.be.true;
        expect(isExcludedPopup('We use cookies to improve your experience. Accept all Reject all')).to.be.false;
    });

    it('flags doublelist-style age verification popups', () => {
        // Real-world text from the doublelist.com age gate (listings page)
        const text =
            'Age verification & content rules This section may contain adult oriented material of a graphic and sexual nature, ' +
            'and could be viewed objectionable to some persons. This material is INTENDED ONLY FOR PERSONS OVER 18 YEARS OF AGE. ' +
            'This site uses cookies for logins, ads and other normal site function. I accept I reject';
        expect(isExcludedPopup(text)).to.be.true;
    });

    it('flags popups headed "Age verification"', () => {
        expect(isExcludedPopup('Age verification\nYou must confirm your age to continue.')).to.be.true;
    });

    it('flags an age gate whose only button is a bare accept, but not one with a cookie reject', () => {
        const gate = 'Age verification\nYou must be over 18 years old to enter. This site uses cookies.';
        expect(isExcludedPopup(`${gate}\nAccept all`)).to.be.true;
        expect(isExcludedPopup(`${gate}\nAccepter`)).to.be.true;
        expect(isExcludedPopup(`${gate}\nAccept all\nReject all`)).to.be.false;
    });

    it('flags "must be 18 or older" disclaimers', () => {
        expect(isExcludedPopup('You must be 18 years or older to enter this site.')).to.be.true;
    });

    it('flags "I am 18+" age gates', () => {
        expect(isExcludedPopup('Confirm your age to continue. I am 18+ I am under 18')).to.be.true;
    });

    it('flags adult-content disclaimers', () => {
        expect(isExcludedPopup('This website contains adult oriented material. Please confirm to enter.')).to.be.true;
        expect(isExcludedPopup('Adult-only website. You must be 21 or older to enter.')).to.be.true;
        expect(isExcludedPopup('Adult website ahead.')).to.be.true;
    });

    it('does not flag a normal cookie consent popup', () => {
        expect(isExcludedPopup('We use cookies to enhance your experience. Accept All Reject All')).to.be.false;
    });

    it('does not flag empty strings', () => {
        expect(isExcludedPopup('')).to.be.false;
    });

    it('flags age gates in other languages', () => {
        expect(isExcludedPopup('Diese Website ist nur für Erwachsene. Du musst mindestens 18 Jahre alt sein.')).to.be.true;
        expect(isExcludedPopup('Sitio solo para mayores de edad. Debes tener más de 18 años.')).to.be.true;
    });

    it('does not flag a cookie banner that states an age in passing', () => {
        expect(isExcludedPopup('By using this site you confirm you are over 18. We use cookies. Accept cookies Reject cookies')).to.be
            .false;
    });

    it('does not flag a passive age statement whose notice has its own cookie or close control', () => {
        expect(isExcludedPopup('We use cookies.\nBy using this site you confirm you are over 18.\nCustomise\nAccept')).to.be.false;
        expect(isExcludedPopup('Nur für Erwachsene über 18 Jahre.\nWir verwenden Cookies.\nCookies verwalten\nAkzeptieren')).to.be.false;
        expect(isExcludedPopup('You must be of legal age to enter.\nThis site uses cookies.\nClose this popup')).to.be.false;
    });

    it('flags Serbian, Croatian and Bosnian age gates that mention cookies', () => {
        for (const gate of [
            'Provjera dobi\nImate li 18 ili više godina?\nDa, imam 18+\nNe',
            'Ovaj sajt je namenjen isključivo osobama starijim od 18 godina.\nImam 18 ili više godina\nIzlaz',
            'Sadržaj je namenjen punoletnim korisnicima.\nPrihvatam\nNapusti sajt',
            'Morate biti punoljetni za pristup stranici.\nUđi\nNe prihvaćam',
            // a leave button outweighs the cookie controls
            'Potvrda godina\nDa, imam više od 18 godina\nNemam 18 godina\nPostavke kolačića\nOdbij',
        ]) {
            expect(isExcludedPopup(`${gate}\nKoristimo kolačiće radi boljeg iskustva.`), gate).to.be.true;
        }
    });

    it('keeps Serbian, Croatian and Bosnian cookie popups that also state an age limit', () => {
        for (const controls of ['Prihvati\nOdbij', 'Prihvati sve\nSamo nužni', 'Prihvati\nPostavke kolačića', 'U redu\nPrilagodi']) {
            const popup = `Koristimo kolačiće.\n${controls}\nNastavkom potvrđujete da imate 18 ili više godina.`;
            expect(isExcludedPopup(popup), controls).to.be.false;
            expect(checkHeuristicPatterns(popup, 'popup').patterns, controls).not.to.have.length(0);
        }
    });

    it('flags an age gate with its own leave button even when it offers cookie settings', () => {
        expect(isExcludedPopup('Solo para mayores de edad.\nEntrar\nNo, abandonar sitio\nConfigurar cookies')).to.be.true;
        expect(isExcludedPopup('Alleen voor 18 jaar of ouder.\nIk ben 18+\nIk ben onder 18\nMeer opties')).to.be.true;
    });

    it('flags an age gate whose OK sits next to a leave button', () => {
        expect(isExcludedPopup('You must be over 18. We use cookies. Accept all\nOK\nLeave')).to.be.true;
    });

    it('flags a license agreement that mentions cookies', () => {
        const agreement =
            'Our End-User License Agreement has changed. Please read and accept it to keep using the software.\n' +
            'Privacy. Our websites may use cookies; you can reject the use of cookies in your browser settings.\n' +
            'Limitation of Liability. To the extent permitted by law, the vendor is not liable for indirect damages.\n' +
            'Governing Law. This agreement is governed by the laws of the vendor’s country.\n' +
            'Accept\nDecline';
        expect(isExcludedPopup(agreement)).to.be.true;
    });

    it('does not flag a consent dialog that uses legal wording in passing', () => {
        expect(
            isExcludedPopup(
                'We and our partners use cookies and other technologies (together hereinafter: "Cookies") to store and/or access device information.\nAccept all\nReject all',
            ),
        ).to.be.false;
    });

    it('flags investor eligibility gates', () => {
        const gate =
            'By continuing you are confirming you have read and understood the legal information below and consent to the use of cookies on this site. ' +
            'This website is for persons who qualify as Professional Clients or Eligible Counterparties under the FCA rules only. I agree I disagree';
        expect(checkHeuristicPatterns(gate, 'page').patterns.length).to.be.greaterThan(0);
        expect(isExcludedPopup(gate)).to.be.true;
        expect(checkHeuristicPatterns(gate, 'popup').patterns).to.have.length(0);
        expect(isExcludedPopup('This website uses cookies. It is not suitable for retail clients. I agree I disagree')).to.be.true;
        expect(
            isExcludedPopup(
                'By clicking “Accept”, you confirm that you are an institutional investor in the United Kingdom. Accept I disagree',
            ),
        ).to.be.true;
        expect(isExcludedPopup('By clicking “Accept”, you confirm that you are a financial intermediary. Accept I disagree')).to.be.true;
        expect(isExcludedPopup('We use cookies to improve your experience. Our clients include institutional investors.\nAccept\nReject'))
            .to.be.false;
    });

    it('flags "must be 18" and "21+ years" age gates', () => {
        expect(isExcludedPopup('You must be 18 to enter this site. This site uses cookies.\nYes\nNo')).to.be.true;
        expect(isExcludedPopup('Visitors must be at least 21 to continue. We use cookies.\nEnter')).to.be.true;
        expect(isExcludedPopup('This site is 21+ years of age only. We use cookies.\nYes\nNo')).to.be.true;
        expect(isExcludedPopup('Content for 18+ years old visitors. This site uses cookies.\nEnter')).to.be.true;
    });

    it('flags French and Italian age gates worded with accented letters', () => {
        expect(isExcludedPopup("Vous devez avoir l'âge légal pour entrer. Ce site utilise des cookies.\nOui\nNon")).to.be.true;
        expect(isExcludedPopup("Prima di entrare: verifica dell'età. Questo sito usa cookie.\nSì\nNo")).to.be.true;
    });

    it('does not flag a cookie notice that states an age and offers essential-only cookies', () => {
        expect(isExcludedPopup('You must be 18+ to use this site.\nWe use cookies to remember your preferences.\nEssential only\nAccept'))
            .to.be.false;
        expect(isExcludedPopup('You must be 18 to use this site.\nWe use cookies.\nOnly necessary\nAccept all')).to.be.false;
    });

    it('suppresses every match of an excluded popup, and leaves page text alone', () => {
        const gate = 'Age verification\nYou must be over 18 years old to enter. This site uses cookies.\nAccept all';
        const popup = checkHeuristicPatterns(gate, 'popup');
        expect(popup.patterns).to.have.length(0);
        expect(popup.suppressed.map((s) => s.negative)).to.include('age-gate-popup');
        expect(hasHeuristicPatterns(gate, 'popup')).to.be.false;
        expect(excludedBy(gate, 'page')).to.have.length(0);
    });
});

describe('cleanButtonText', () => {
    it('lowercases Turkish İ without a leftover combining dot', () => {
        // toLowerCase() is not locale-aware, so I still becomes i rather than ı
        expect(cleanButtonText('İSTEĞE BAĞLI ÇEREZLERİ REDDET')).to.equal('isteğe bağli çerezleri reddet');
    });

    it('converts to lowercase', () => {
        expect(cleanButtonText('REJECT ALL')).to.equal('reject all');
    });

    it('removes arrows and special characters', () => {
        expect(cleanButtonText('Reject All →')).to.equal('reject all');
        expect(cleanButtonText('« Reject »')).to.equal('reject');
        expect(cleanButtonText('Reject >')).to.equal('reject');
    });

    it('removes emojis', () => {
        expect(cleanButtonText('Reject 🍪')).to.equal('reject');
        expect(cleanButtonText('❌ Reject')).to.equal('reject');
    });

    it('normalizes whitespace', () => {
        expect(cleanButtonText('  Reject   All  ')).to.equal('reject all');
        expect(cleanButtonText('Reject\n\nAll')).to.equal('reject all');
    });

    it('handles empty string', () => {
        expect(cleanButtonText('')).to.equal('');
    });
});

describe('classifyButtonTextRegex', () => {
    it('matches reject patterns', () => {
        expect(classifyButtonTextRegex('Reject All')).to.equal('reject');
    });

    it('does not match never match patterns', () => {
        expect(classifyButtonTextRegex('reject and pay')).to.equal('other');
    });

    it('matches "except strictly necessary" qualifier', () => {
        // OneTrust on apnews.com labels the reject button "I Reject All (except Strictly Necessary)"
        expect(classifyButtonTextRegex('I Reject All (except Strictly Necessary)')).to.equal('reject');
        expect(classifyButtonTextRegex('Reject All (except Strictly Necessary)')).to.equal('reject');
        expect(classifyButtonTextRegex('Reject All (except Necessary)')).to.equal('reject');
    });

    it('matches plural "non-essentials"', () => {
        expect(classifyButtonTextRegex('Reject non-essentials')).to.equal('reject');
        expect(classifyButtonTextRegex('Reject non-essential')).to.equal('reject');
    });

    it('matches "do not accept" variants', () => {
        expect(classifyButtonTextRegex('I do not accept')).to.equal('reject');
        expect(classifyButtonTextRegex('Do not accept cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('I do not accept the use of cookies')).to.equal('reject');
    });

    it('matches CCPA "do not sell/share" variants', () => {
        expect(classifyButtonTextRegex('Do Not Sell or Share My Personal Information')).to.equal('reject');
        expect(classifyButtonTextRegex('Do Not Share My Personal Information')).to.equal('reject');
        expect(classifyButtonTextRegex('Do not share my data')).to.equal('reject');
        expect(classifyButtonTextRegex('Reject – do not share/sell')).to.equal('reject');
        expect(classifyButtonTextRegex('Cookie preferences do not share')).to.equal('other');
    });

    it('matches Brazilian Portuguese first-person reject variants', () => {
        expect(classifyButtonTextRegex('Rejeito')).to.equal('reject');
        expect(classifyButtonTextRegex('Recuso')).to.equal('reject');
        expect(classifyButtonTextRegex('Rejeito todos os cookies')).to.equal('reject');
    });

    it('matches German continue-without-accepting variants', () => {
        expect(classifyButtonTextRegex('Ohne Akzeptieren fortfahren')).to.equal('reject');
        expect(classifyButtonTextRegex('Ohne zu akzeptieren fortfahren')).to.equal('reject');
        expect(classifyButtonTextRegex('Weiter ohne Zustimmung')).to.equal('reject');
        expect(classifyButtonTextRegex('Cookies akzeptieren')).to.equal('accept');
    });

    it('matches German, Italian and Swedish "I understand" acknowledgements', () => {
        expect(classifyButtonTextRegex('Ich verstehe')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Ho capito')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Jag förstår')).to.equal('acknowledge');
    });

    it('does not treat Polish subscription links as reject', () => {
        expect(classifyButtonTextRegex('Zarządzaj subskrypcjami lub z nich zrezygnuj')).to.equal('other');
        expect(classifyButtonTextRegex('Rezygnuję')).to.equal('reject');
    });

    it('returns other for empty string', () => {
        expect(classifyButtonTextRegex('')).to.equal('other');
    });

    it('supports exact string patterns', () => {
        expect(classifyButtonTextRegex('no')).to.equal('reject');
    });

    it('classifies essential-only buttons as reject choices', () => {
        expect(classifyButtonTextRegex('Essential Only')).to.equal('reject');
        expect(classifyButtonTextRegex('Only use essential cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('Only accept necessary cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('Essential only cookies')).to.equal('reject');
    });

    it('does not classify bare essential category labels as reject choices', () => {
        expect(classifyButtonTextRegex('Essential')).to.equal('other');
    });

    it('does not match partial exact string patterns', () => {
        expect(classifyButtonTextRegex('no problem')).to.equal('other');
    });

    it('matches Russian reject buttons', () => {
        expect(classifyButtonTextRegex('Отклонить всё')).to.equal('reject');
        expect(classifyButtonTextRegex('Отклонить все файлы cookie')).to.equal('reject');
        expect(classifyButtonTextRegex('Отказаться')).to.equal('reject');
        expect(classifyButtonTextRegex('Только необходимые')).to.equal('reject');
        expect(classifyButtonTextRegex('Принимать только необходимые файлы cookie')).to.equal('reject');
        expect(classifyButtonTextRegex('Только необходимые куки')).to.equal('reject');
        expect(classifyButtonTextRegex('Отклонить куки')).to.equal('reject');
        expect(classifyButtonTextRegex('Не принимаю')).to.equal('reject');
    });

    it('matches Japanese reject buttons', () => {
        expect(classifyButtonTextRegex('拒否')).to.equal('reject');
        expect(classifyButtonTextRegex('すべて拒否')).to.equal('reject');
        expect(classifyButtonTextRegex('全て拒否する')).to.equal('reject');
        expect(classifyButtonTextRegex('Cookieを拒否')).to.equal('reject');
        expect(classifyButtonTextRegex('同意しない')).to.equal('reject');
        expect(classifyButtonTextRegex('すべて　拒否')).to.equal('reject');
        expect(classifyButtonTextRegex('同意しません')).to.equal('reject');
        expect(classifyButtonTextRegex('同意して続ける')).not.to.equal('reject');
    });

    it('matches Chinese reject buttons', () => {
        expect(classifyButtonTextRegex('拒绝')).to.equal('reject');
        expect(classifyButtonTextRegex('拒绝所有')).to.equal('reject');
        expect(classifyButtonTextRegex('全部拒绝')).to.equal('reject');
        expect(classifyButtonTextRegex('拒絕所有')).to.equal('reject');
        expect(classifyButtonTextRegex('拒绝所有 cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('接受')).not.to.equal('reject');
        expect(classifyButtonTextRegex('拒绝并关闭账户')).not.to.equal('reject');
    });

    it('matches Arabic reject buttons', () => {
        expect(classifyButtonTextRegex('رفض')).to.equal('reject');
        expect(classifyButtonTextRegex('رفض الكلّ')).to.equal('reject');
        expect(classifyButtonTextRegex('رفض الكل')).to.equal('reject');
        expect(classifyButtonTextRegex('رفض جميع ملفات تعريف الارتباط')).to.equal('reject');
        expect(classifyButtonTextRegex('الضرورية فقط')).to.equal('reject');
        expect(classifyButtonTextRegex('قبول الضرورية فقط')).to.equal('reject');
        expect(classifyButtonTextRegex('قبول الكل')).not.to.equal('reject');
        expect(classifyButtonTextRegex('تخصيص')).not.to.equal('reject');
    });

    it('matches Danish reject buttons', () => {
        expect(classifyButtonTextRegex('Nej tak')).to.equal('reject');
        expect(classifyButtonTextRegex('Nej, tak')).to.equal('reject');
        expect(classifyButtonTextRegex('Afvis alle')).to.equal('reject');
        expect(classifyButtonTextRegex('Afvis cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('Kun nødvendige')).to.equal('reject');
        expect(classifyButtonTextRegex('Tillad kun nødvendige cookies')).to.equal('reject');
        expect(classifyButtonTextRegex('Ja tak')).not.to.equal('reject');
        expect(classifyButtonTextRegex('Læs mere om brugen af cookies på sundhed.dk')).not.to.equal('reject');
    });

    it('matches Turkish reject buttons', () => {
        expect(classifyButtonTextRegex('Reddet')).to.equal('reject');
        expect(classifyButtonTextRegex('Tümünü Reddet')).to.equal('reject');
        expect(classifyButtonTextRegex('Hepsini reddet')).to.equal('reject');
        expect(classifyButtonTextRegex('Tüm Çerezleri Reddet')).to.equal('reject');
        expect(classifyButtonTextRegex('Çerezleri reddet')).to.equal('reject');
        expect(classifyButtonTextRegex('İsteğe Bağlı Çerezleri Reddet')).to.equal('reject');
        // defacto.com.tr shows its buttons in capitals
        expect(classifyButtonTextRegex('İSTEĞE BAĞLI ÇEREZLERİ REDDET')).to.equal('reject');
        expect(classifyButtonTextRegex('TÜMÜNÜ REDDET')).to.equal('reject');
        expect(classifyButtonTextRegex('Reddet ve Kapat')).to.equal('reject');
        expect(classifyButtonTextRegex('Reddediyorum')).to.equal('reject');
        expect(classifyButtonTextRegex('Kabul Etmiyorum')).to.equal('reject');
        expect(classifyButtonTextRegex('Kabul Et')).not.to.equal('reject');
        expect(classifyButtonTextRegex('Reddetme hakkınız hakkında bilgi')).not.to.equal('reject');
    });

    it('matches Turkish settings buttons', () => {
        expect(classifyButtonTextRegex('Çerez Ayarları')).to.equal('settings');
        expect(classifyButtonTextRegex('ÇEREZ TERCİHLERİ')).to.equal('settings');
        expect(classifyButtonTextRegex('ÇEREZ TERCİHLERİNİ YAPILANDIR')).to.equal('settings');
        expect(classifyButtonTextRegex('Tanımlama Bilgisi Ayarları')).to.equal('settings');
        expect(classifyButtonTextRegex('Ayarlar')).to.equal('settings');
        expect(classifyButtonTextRegex('Çerez Tercihleri')).to.equal('settings');
        expect(classifyButtonTextRegex('Çerezleri Yönet')).to.equal('settings');
        expect(classifyButtonTextRegex('Tercihleri yönetin')).to.equal('settings');
        expect(classifyButtonTextRegex('Seçenekler')).to.equal('settings');
        expect(classifyButtonTextRegex('Çerez tercihlerini yapılandır')).to.equal('settings');
        expect(classifyButtonTextRegex('Kişiselleştir')).to.equal('settings');
        expect(classifyButtonTextRegex('Çerez Politikası')).to.equal('other');
    });

    it('matches Norwegian reject buttons', () => {
        expect(classifyButtonTextRegex('Nei')).to.equal('reject');
        expect(classifyButtonTextRegex('Nei takk')).to.equal('reject');
        expect(classifyButtonTextRegex('Avvis alle')).to.equal('reject');
        expect(classifyButtonTextRegex('Avslå')).to.equal('reject');
        expect(classifyButtonTextRegex('Godta kun nødvendige')).to.equal('reject');
        expect(classifyButtonTextRegex('Bare nødvendige informasjonskapsler')).to.equal('reject');
        expect(classifyButtonTextRegex('Ja')).not.to.equal('reject');
        expect(classifyButtonTextRegex('Les mer om hvordan vi bruker informasjonskapsler')).not.to.equal('reject');
    });

    it('matches Finnish buttons', () => {
        expect(classifyButtonTextRegex('Salli vain välttämättömät')).to.equal('reject');
        expect(classifyButtonTextRegex('Hyväksy vain välttämättömät evästeet')).to.equal('reject');
        expect(classifyButtonTextRegex('Vain välttämättömät')).to.equal('reject');
        expect(classifyButtonTextRegex('Hylkää kaikki')).to.equal('reject');
        expect(classifyButtonTextRegex('Hylkää')).to.equal('reject');
        expect(classifyButtonTextRegex('Salli kaikki evästeet')).to.equal('accept');
        expect(classifyButtonTextRegex('Hyväksy kaikki')).to.equal('accept');
        expect(classifyButtonTextRegex('Hyväksy')).to.equal('accept');
        expect(classifyButtonTextRegex('Evästeasetukset')).not.to.equal('reject');
    });

    it('classifies Serbian, Croatian and Bosnian buttons', () => {
        const labels = {
            reject: [
                'Odbij',
                'Odbij sve',
                'Odbijam',
                'Odbij i zatvori',
                'Odbaci sve',
                'Odbij neobavezne',
                'Odbij sve kolačiće',
                'Ne prihvaćam',
                'Ne prihvatam',
                'Ne slažem se',
                'Samo nužni',
                'Prihvati samo nužne kolačiće',
                'Prihvaćam samo nužne',
                'Nastavi bez prihvaćanja',
                'Ne prodajte moje lične podatke',
                'Не прихватам',
            ],
            settings: [
                'Postavke',
                'Postavke kolačića',
                'Podešavanja',
                'Napredne postavke kolačića',
                'Uredi postavke',
                'Prilagodi',
                'Više opcija',
                'Upravljanje opcijama',
                'Upravljaj kolačićima',
                'Prikaži detalje',
                'Подешавања',
                'Управљај опцијама',
            ],
            accept: [
                'Prihvati',
                'Prihvati sve',
                'Prihvatam',
                'Prihvaćam sve',
                'Prihvati i zatvori',
                'Prihvati odabrane',
                'Dozvoli kolačiće',
                'Slažem se',
                'Pristajem',
                'Прихватам',
                'Прихвати све',
                'Сагласан/на сам',
            ],
            acknowledge: [
                'U redu',
                'Razumem',
                'Razumijem',
                'Ok, razumem',
                'Zatvori',
                'Potvrdi izbor',
                'Sačuvaj podešavanja',
                'Spremi postavke',
                'Sačuvaj i zatvori',
                'У реду',
                'Затвори',
            ],
            other: [
                'Saznajte više',
                'Politika kolačića',
                'Kolačiće',
                'Neophodni',
                'Popis partnera',
                'Prihvati i pretplati se',
                'Сазнајте више',
            ],
        };
        for (const [label, texts] of Object.entries(labels)) {
            for (const text of texts) {
                expect(classifyButtonTextRegex(text), text).to.equal(label);
            }
        }
    });

    it('does not acknowledge a Serbian popup that also offers reject or settings', () => {
        const popup = (...texts: string[]) => {
            const buttons = texts.map((text) => ({ text }));
            classifyButtons(buttons);
            return classifyPopup(buttons);
        };
        expect(popup('U redu')).to.equal('tier1');
        expect(popup('U redu', 'Odbij')).to.equal('reject');
        expect(popup('U redu', 'Podešavanja')).to.equal('none');
        expect(popup('Prihvatam')).to.equal('tier2');
        expect(popup('Сагласан/на сам', 'Управљај опцијама')).to.equal('none');
    });

    it('matches Greek buttons, with and without tonos', () => {
        const expected: Record<string, string[]> = {
            reject: [
                'Απόρριψη',
                'ΑΠΟΡΡΙΨΗ ΟΛΩΝ',
                'Απορρίπτω',
                'Αποδοχή υποχρεωτικών',
                'Μόνο τα απαραίτητα cookies',
                'ΜΟΝΟ ΑΠΑΡΑΙΤΗΤΑ',
                'Συνέχεια χωρίς αποδοχή',
                'Δε συμφωνώ',
                'Όχι, ευχαριστώ',
            ],
            settings: ['Ρυθμίσεις', 'ΡΥΘΜΙΣΕΙΣ', 'Πληροφορίες και Ρυθμίσεις', 'Διαχείριση cookies', 'Περισσότερες επιλογές'],
            accept: ['Αποδοχή', 'ΑΠΟΔΟΧΗ ΟΛΩΝ', 'Αποδέχομαι όλα τα cookies', 'Συμφωνώ', 'Να επιτρέπονται όλα', 'Επιτρέπεται η επιλογή'],
            acknowledge: ['Εντάξει', 'ΕΝΤΑΞΕΙ', 'Το κατάλαβα', 'Κλείσιμο', 'Αποθήκευση επιλογών'],
            other: ['Απόρρητο', 'Πολιτική cookies', 'Πληροφορίες', 'Πολιτική απορρήτου', 'ΝΑΙ, ΘΕΛΩ', 'Εγγραφή', 'Περισσότερα'],
        };
        for (const [label, texts] of Object.entries(expected)) {
            for (const text of texts) {
                expect(classifyButtonTextRegex(text), text).to.equal(label);
            }
        }
    });

    it('matches Russian settings buttons', () => {
        expect(classifyButtonTextRegex('Настроить')).to.equal('settings');
        expect(classifyButtonTextRegex('Настройки')).to.equal('settings');
        expect(classifyButtonTextRegex('Настроить файлы cookie')).to.equal('settings');
        expect(classifyButtonTextRegex('Настройки куки')).to.equal('settings');
        expect(classifyButtonTextRegex('Параметры конфиденциальности')).to.equal('settings');
        expect(classifyButtonTextRegex('Мои предпочтения')).to.equal('settings');
        expect(classifyButtonTextRegex('Управление файлами cookie')).to.equal('settings');
        expect(classifyButtonTextRegex('Изменить настройки')).to.equal('settings');
        expect(classifyButtonTextRegex('Подробные настройки')).to.equal('settings');
    });

    it('does not treat Russian policy links as settings buttons', () => {
        expect(classifyButtonTextRegex('Подробнее')).to.equal('other');
        expect(classifyButtonTextRegex('Подробнее о cookie')).to.equal('other');
        expect(classifyButtonTextRegex('Подробнее о файлах cookie')).to.equal('other');
        expect(classifyButtonTextRegex('Политика конфиденциальности')).to.equal('other');
    });

    it('matches Russian acknowledge buttons', () => {
        expect(classifyButtonTextRegex('Понятно')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Всё понятно')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Хорошо')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Закрыть')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Закрыть уведомление о cookie')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Больше не показывать')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Продолжить')).to.equal('acknowledge');
    });

    it('treats Russian confirm and save buttons as acknowledge rather than accept', () => {
        expect(classifyButtonTextRegex('Подтвердить')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Подтверждаю')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Подтверждаю выбор')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Подтвердить мой выбор')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Сохранить настройки')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Сохранить выбор')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Сохранить и закрыть')).to.equal('acknowledge');
    });

    it('matches Catalan acknowledge buttons', () => {
        expect(classifyButtonTextRegex('Entenc')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Ho entenc')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Entès!')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Entesos')).to.equal('acknowledge');
    });

    it('matches Portuguese acknowledge buttons', () => {
        expect(classifyButtonTextRegex('Ciente')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Estou ciente')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Entendi!')).to.equal('acknowledge');
        expect(classifyButtonTextRegex('Eficiente')).to.equal('other');
    });

    it('matches Catalan necessary-only buttons as reject', () => {
        expect(classifyButtonTextRegex('Només les necessàries')).to.equal('reject');
        expect(classifyButtonTextRegex('Només necessàries')).to.equal('reject');
        expect(classifyButtonTextRegex('Necessàries')).to.equal('reject');
        expect(classifyButtonTextRegex('Acceptar només les galetes necessàries')).to.equal('reject');
        expect(classifyButtonTextRegex('Només galetes tècniques')).to.equal('reject');
        expect(classifyButtonTextRegex('Només les essencials')).to.equal('reject');
        expect(classifyButtonTextRegex('Continuar sense acceptar')).to.equal('reject');
    });

    it('matches Catalan settings buttons', () => {
        expect(classifyButtonTextRegex('Configuració')).to.equal('settings');
        expect(classifyButtonTextRegex('Personalitzar')).to.equal('settings');
        expect(classifyButtonTextRegex('Preferències')).to.equal('settings');
        expect(classifyButtonTextRegex('Més opcions')).to.equal('settings');
        expect(classifyButtonTextRegex('Configuració de galetes')).to.equal('settings');
        expect(classifyButtonTextRegex('Gestionar les meves preferències')).to.equal('settings');
        expect(classifyButtonTextRegex('Gestiona les galetes')).to.equal('settings');
    });

    it('does not treat Catalan save or accept buttons as settings or reject', () => {
        expect(classifyButtonTextRegex('Desar preferències')).to.not.equal('settings');
        expect(classifyButtonTextRegex('Acceptar')).to.equal('accept');
    });

    it('does not treat Russian subscription buttons as reject', () => {
        expect(classifyButtonTextRegex('Отказаться от подписки')).to.equal('other');
    });

    it('matches Russian accept buttons', () => {
        expect(classifyButtonTextRegex('Принять всё')).to.equal('accept');
        expect(classifyButtonTextRegex('Принять все файлы cookie')).to.equal('accept');
        expect(classifyButtonTextRegex('Разрешить куки')).to.equal('accept');
        expect(classifyButtonTextRegex('Принять куки-файлы')).to.equal('accept');
        expect(classifyButtonTextRegex('Я согласен')).to.equal('accept');
    });

    it('does not treat revoke links as reject buttons', () => {
        expect(classifyButtonTextRegex('Widerrufen')).to.equal('other');
    });

    it('classifies accept-and-close buttons as accept', () => {
        expect(classifyButtonTextRegex('Akzeptieren & Schließen')).to.equal('accept');
        expect(classifyButtonTextRegex('Akzeptieren und schließen')).to.equal('accept');
        expect(classifyButtonTextRegex('Zustimmen schliessen')).to.equal('accept');
        expect(classifyButtonTextRegex('Accepter fermer')).to.equal('accept');
        expect(classifyButtonTextRegex('Accepteren sluiten')).to.equal('accept');
    });
});

describe('classifyButtonTextRegex with more button labels', () => {
    it('matches reject labels', () => {
        for (const text of [
            'Disallow cookies',
            'Do not allow cookies',
            "Don't allow",
            'Do not allow any cookies',
            'Reject cookie',
            'Proceed with necessary cookies only',
            'No cookies',
            'No cookies for me, thanks',
            'Rather not',
            'No, rather not',
            'Ik accepteer geen cookies',
            'Nee, ik wil geen optimale cookies',
            'Ik wil geen cookies',
            'Du kan sige nej tak til statistik',
            'Avslå',
            'Avvis alle cookies',
        ]) {
            expect(classifyButtonTextRegex(text), text).to.equal('reject');
        }
        for (const text of ['Ja, ik accepteer optimale cookies', 'Avslått', 'Tak']) {
            expect(classifyButtonTextRegex(text), text).to.not.equal('reject');
        }
    });

    it('matches acknowledge labels', () => {
        for (const text of [
            'Close disclaimer',
            'Continue browsing',
            'Continue to Browse the Site',
            'Poursuivre',
            'I agree, dismiss this banner',
            'Ukryj',
            'Ausblenden',
            'Ok. Ausblenden.',
            'Hinweis ausblenden',
            'Ок',
            'Окей',
            '閉じる',
            '× 閉じる',
            '確認',
            '確認しました',
            '了解',
            '確認して閉じる',
            '我知道了',
            '知道了！',
            '我了解了',
        ]) {
            expect(classifyButtonTextRegex(text), text).to.equal('acknowledge');
        }
        for (const text of ['Details ausblenden', '同意して閉じる', '確認して同意する', '確認する', '了解更多']) {
            expect(classifyButtonTextRegex(text), text).to.not.equal('acknowledge');
        }
    });

    it('does not treat policy links as settings', () => {
        expect(classifyButtonTextRegex('Learn how to manage your preferences on our Privacy page')).to.equal('other');
        expect(classifyButtonTextRegex('Manage your cookies in our privacy notice')).to.equal('other');
        expect(classifyButtonTextRegex('Manage your preferences')).to.equal('settings');
        expect(classifyButtonTextRegex('Manage cookie settings')).to.equal('settings');
    });
});

describe('classifyPopup', () => {
    function classify(texts: string[]) {
        return classifyPopup(texts.map((text) => ({ text, regexClassification: classifyButtonTextRegex(text) })));
    }

    it('dismisses a Catalan notice-only banner as tier1', () => {
        expect(classify(['Entenc'])).to.equal('tier1');
    });

    it('does not acknowledge a Catalan banner that offers necessary-only or settings', () => {
        expect(classify(['Entès', 'Només les necessàries'])).to.equal('reject');
        expect(classify(['Entès', 'Preferències'])).to.equal('none');
        expect(classify(['Entès', 'Personalitzar'])).to.equal('none');
    });
});

describe('classifyButtons', () => {
    it('separates reject buttons from other buttons', () => {
        const buttons: ButtonData[] = [
            { text: 'Accept All', element: document.createElement('button') },
            { text: 'Reject All', element: document.createElement('button') },
            { text: 'Settings', element: document.createElement('button') },
        ];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(1);
        expect(rejectButtons(buttons)[0].text).to.equal('Reject All');
        expect(nonRejectButtons(buttons)).to.have.length(2);
    });

    it('handles empty input', () => {
        const buttons: ButtonData[] = [];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(0);
        expect(nonRejectButtons(buttons)).to.have.length(0);
    });

    it('handles multiple reject buttons', () => {
        const buttons: ButtonData[] = [
            { text: 'Reject All', element: document.createElement('button') },
            { text: 'Deny', element: document.createElement('button') },
        ];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(2);
        expect(nonRejectButtons(buttons)).to.have.length(0);
    });

    it('sets regexClassification on all buttons', () => {
        const buttons: ButtonData[] = [
            { text: 'Accept All', element: document.createElement('button') },
            { text: 'Reject All', element: document.createElement('button') },
            { text: 'Settings', element: document.createElement('button') },
        ];

        classifyButtons(buttons);

        expect(buttons.every((b) => b.regexClassification)).to.be.true;
    });

    it('classifies accept buttons', () => {
        const buttons: ButtonData[] = [{ text: 'Accept All', element: document.createElement('button') }];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(0);
        expect(buttons).to.have.length(1);
        expect(buttons[0].regexClassification).to.equal('accept');
    });

    it('classifies acknowledge buttons', () => {
        const buttons: ButtonData[] = [
            { text: 'OK', element: document.createElement('button') },
            { text: 'I understand', element: document.createElement('button') },
        ];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(0);
        expect(buttons).to.have.length(2);
        expect(buttons.every((b) => b.regexClassification === 'acknowledge')).to.be.true;
    });

    it('classifies settings buttons', () => {
        const buttons: ButtonData[] = [
            { text: 'Settings', element: document.createElement('button') },
            { text: 'Cookie preferences', element: document.createElement('button') },
        ];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(0);
        expect(buttons).to.have.length(2);
        expect(buttons.every((b) => b.regexClassification === 'settings')).to.be.true;
    });

    it('classifies reject buttons with regexClassification', () => {
        const buttons: ButtonData[] = [{ text: 'Reject All', element: document.createElement('button') }];

        classifyButtons(buttons);

        expect(rejectButtons(buttons)).to.have.length(1);
        expect(rejectButtons(buttons)[0].regexClassification).to.equal('reject');
    });
});

describe('isDisabled', () => {
    it('returns true for button with disabled attribute', () => {
        const button = document.createElement('button');
        button.disabled = true;

        expect(isDisabled(button)).to.be.true;
    });

    it('returns false for enabled button', () => {
        const button = document.createElement('button');

        expect(isDisabled(button)).to.be.false;
    });

    it('returns true for element with disabled attribute (non-input)', () => {
        const div = document.createElement('div');
        div.setAttribute('disabled', '');

        expect(isDisabled(div)).to.be.true;
    });

    it('returns true for disabled input', () => {
        const input = document.createElement('input');
        input.disabled = true;

        expect(isDisabled(input)).to.be.true;
    });
});

describe('isDialogLikeElement', () => {
    it('returns true for open dialog element', () => {
        const dialog = document.createElement('dialog');
        dialog.setAttribute('open', '');
        expect(isDialogLikeElement(dialog)).to.be.true;
    });

    it('returns false for closed dialog element', () => {
        const dialog = document.createElement('dialog');
        expect(isDialogLikeElement(dialog)).to.be.false;
    });

    it('returns true for element with role="dialog"', () => {
        const div = document.createElement('div');
        div.setAttribute('role', 'dialog');
        expect(isDialogLikeElement(div)).to.be.true;
    });

    it('returns true for element with aria-modal="true"', () => {
        const div = document.createElement('div');
        div.setAttribute('aria-modal', 'true');
        expect(isDialogLikeElement(div)).to.be.true;
    });

    it('returns false for aria-modal="false"', () => {
        const div = document.createElement('div');
        div.setAttribute('aria-modal', 'false');
        expect(isDialogLikeElement(div)).to.be.false;
    });

    it('returns false for plain div', () => {
        const div = document.createElement('div');
        expect(isDialogLikeElement(div)).to.be.false;
    });

    it('returns false for element with unrelated role', () => {
        const div = document.createElement('div');
        div.setAttribute('role', 'button');
        expect(isDialogLikeElement(div)).to.be.false;
    });
});

describe('excludeContainers', () => {
    it('returns empty array for empty input', () => {
        expect(excludeContainers([])).to.have.length(0);
    });

    it('returns all elements if none contain others', () => {
        const el1 = document.createElement('div');
        const el2 = document.createElement('div');

        const result = excludeContainers([el1, el2]);

        expect(result).to.have.length(2);
    });

    it('excludes container elements', () => {
        const container = document.createElement('div');
        const child = document.createElement('button');
        container.appendChild(child);

        const result = excludeContainers([container, child]);

        expect(result).to.have.length(1);
        expect(result[0]).to.equal(child);
    });

    it('handles nested containers', () => {
        const outer = document.createElement('div');
        const middle = document.createElement('div');
        const inner = document.createElement('button');
        outer.appendChild(middle);
        middle.appendChild(inner);

        const result = excludeContainers([outer, middle, inner]);

        expect(result).to.have.length(1);
        expect(result[0]).to.equal(inner);
    });
    it('excludes a shadow host that contains another element in its shadow root', () => {
        const host = document.createElement('div');
        const inner = document.createElement('button');
        host.attachShadow({ mode: 'open' }).appendChild(inner);

        const result = excludeContainers([host, inner]);

        expect(result).to.deep.equal([inner]);
    });

    it('keeps the reversed input order', () => {
        const parent = document.createElement('div');
        const a = document.createElement('button');
        const b = document.createElement('button');
        const c = document.createElement('button');
        parent.append(a, b, c);

        expect(excludeContainers([parent, a, b, c])).to.deep.equal([c, b, a]);
    });

    it('handles thousands of elements quickly', () => {
        const parent = document.createElement('nav');
        const links = Array.from({ length: 5000 }, () => parent.appendChild(document.createElement('a')));

        const start = performance.now();
        const result = excludeContainers([parent, ...links]);

        expect(result).to.have.length(5000);
        expect(performance.now() - start).to.be.below(200);
    });
});

describe('getActionablePopups', () => {
    let container: HTMLDivElement;

    beforeEach(() => {
        container = document.createElement('div');
        document.body.appendChild(container);
    });

    afterEach(() => {
        container.remove();
    });

    it('keeps text-bearing popups that contain decorative sticky children', () => {
        container.innerHTML = `
            <div style="position: fixed; display: block;">
                <p>This website uses cookies to enhance your browsing experience.</p>
                <div style="position: sticky;"></div>
                <button>Essential Only</button>
            </div>
        `;

        const popups = getActionablePopups('tier2');

        expect(popups).to.have.length(1);
        expect(popups[0].regexClassification).to.equal('reject');
    });
});

describe('getButtonData', () => {
    let container: HTMLDivElement;

    beforeEach(() => {
        container = document.createElement('div');
        document.body.appendChild(container);
    });

    afterEach(() => {
        container.remove();
    });

    it('extracts button text', () => {
        container.innerHTML = '<button>Accept All</button><button>Reject All</button>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(2);
        expect(buttons.map((b) => b.text)).to.include('Accept All');
        expect(buttons.map((b) => b.text)).to.include('Reject All');
    });

    it('extracts input button values', () => {
        container.innerHTML = '<input type="submit" value="Submit" /><input type="button" value="Cancel" />';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(2);
        expect(buttons.map((b) => b.text)).to.include('Submit');
        expect(buttons.map((b) => b.text)).to.include('Cancel');
    });

    it('extracts link text', () => {
        container.innerHTML = '<a href="#">Click here</a>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Click here');
    });

    it('extracts role="button" text', () => {
        container.innerHTML = '<span role="button">Custom Button</span>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Custom Button');
    });

    it('extracts button-like classnames', () => {
        container.innerHTML = '<div class="button primary">Primary</div>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Primary');
    });

    it('ignores disabled buttons', () => {
        container.innerHTML = '<button disabled>Disabled</button><button>Enabled</button>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Enabled');
    });

    it('ignores hidden buttons', () => {
        container.innerHTML = '<button style="display:none">Hidden</button><button>Visible</button>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Visible');
    });

    it('ignores buttons without text', () => {
        container.innerHTML = '<button></button><button>Has Text</button>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Has Text');
    });

    it('returns empty array if no buttons found', () => {
        container.innerHTML = '<div>No buttons here</div>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(0);
    });

    it('trims button text', () => {
        container.innerHTML = '<button>  Spaced Text  </button>';

        const buttons = getButtonData(container);

        expect(buttons).to.have.length(1);
        expect(buttons[0].text).to.equal('Spaced Text');
    });
});

describe('checkHeuristicPatterns without bare accept-all / reject-all labels', () => {
    it('does not detect bare choice labels in any language', () => {
        expectNotDetected([
            'Accept all\nReject all',
            'Tout accepter\nTout refuser',
            'Alle akzeptieren\nAlle ablehnen',
            'Alles accepteren\nWijs alles af',
            'Aceptar todas\nRechazar todas',
            'Accetta tutti\nRifiuta tutti',
            'Godkänn alla Avvisa alla',
            // a moderation queue row with bulk actions
            '(diff | preview) . . Main Page 10:03 . . (+42) . . 192.0.2.1 [?] (fix typo) [Approve Approve all . . Reject Reject all] [Mark as spammer]',
        ]);
    });

    it('detects notices that explain the choice buttons', () => {
        expectDetected([
            'By clicking "Accept all", you agree to the storing of cookies on your device to improve your experience.',
            'By clicking "OK" you allow cookies that help us improve the site.',
            'Settings\nReject non-essential\nAccept all',
            'Accept all\nReject non-essentials\nManage cookie settings',
            'Accept all cookies',
            'You can choose which cookies you accept.',
            'Example Corp stores cookies on your device to analyse traffic.',
            'We place cookies on your device to keep the site running and to measure traffic.',
            'We would like your consent to collect data on how you use the site.',
            'Powered by Usercentrics Consent Management',
            'En cliquant sur « Tout accepter », vous acceptez le dépôt de cookies sur votre appareil.',
            'Les cookies nous permettent de mesurer l’audience.',
            'Nous pouvons utiliser des traceurs optionnels pour mesurer l’audience.',
            'Wenn Sie auf „Alle akzeptieren“ klicken, stimmen Sie der Speicherung von Cookies zu.',
            'Durch Klicken auf „Alle akzeptieren“ gestatten Sie den Einsatz folgender Dienste.',
            'Um diese Dienste verwenden zu dürfen, benötigen wir Ihre Einwilligung.',
            'Hier legen Sie fest, welche Cookies Sie zulassen.',
            'Dies geschieht meist in Form von Cookies.',
            'Realisiert mit Klaro!',
            'Door op "Alle cookies accepteren" te klikken, gaat u akkoord met het opslaan van cookies.',
            'Wij vragen toestemming voor het plaatsen van cookies.',
            'Al hacer clic en "Aceptar todas las cookies", usted acepta que las cookies se guarden en su dispositivo.',
            'Nosotros y nuestros socios deseamos almacenar o acceder a información en su dispositivo.',
            'Cliccando su "Accetta tutti i cookie", accetti la memorizzazione dei cookie sul dispositivo.',
            'Noi e i nostri partner archiviamo informazioni su un dispositivo.',
        ]);
    });

    it('does not detect sign-up terms that start like a consent notice', () => {
        expectNotDetected([
            'En cliquant sur "Créer un compte", vous acceptez les conditions d’utilisation et la politique de confidentialité.',
            'By clicking "Sign up", you agree to our Terms of Service.',
        ]);
    });
});
