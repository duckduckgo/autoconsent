import { expect } from '@esm-bundle/chai';
import { snippets } from '../../lib/eval-snippets';

describe('Cookiebot detection snippet', () => {
    const win = window as unknown as { Cookiebot?: unknown };
    let elements: HTMLElement[] = [];

    afterEach(() => {
        elements.forEach((el) => el.remove());
        elements = [];
        delete win.Cookiebot;
    });

    function addElementWithId(id: string) {
        const el = document.createElement('meta');
        el.id = id;
        document.head.appendChild(el);
        elements.push(el);
    }

    it('does not detect a page without Cookiebot', () => {
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.false;
    });

    it('ignores an element with id="Cookiebot"', () => {
        addElementWithId('Cookiebot');
        expect(win.Cookiebot).to.be.instanceOf(Element);
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.false;
    });

    it('ignores several elements with id="Cookiebot"', () => {
        addElementWithId('Cookiebot');
        addElementWithId('Cookiebot');
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.false;
    });

    it('ignores a plain-object stub', () => {
        win.Cookiebot = { consented: false, declined: false, hasResponse: false, show() {}, renew() {} };
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.false;
    });

    // the Cookiebot SDK object is created with a constructor function
    function CookiebotSdk(this: { hasResponse: boolean; dialog: null }) {
        this.hasResponse = false;
        this.dialog = null;
    }

    it('detects the Cookiebot SDK object', () => {
        win.Cookiebot = new (CookiebotSdk as unknown as new () => object)();
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.true;
    });

    it('detects the Cookiebot SDK object when an element with the same id exists', () => {
        addElementWithId('Cookiebot');
        win.Cookiebot = new (CookiebotSdk as unknown as new () => object)();
        expect(snippets.EVAL_COOKIEBOT_1()).to.be.true;
    });
});
