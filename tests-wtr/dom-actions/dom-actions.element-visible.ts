import { expect } from '@esm-bundle/chai';
import { instantiateDomActions } from './utils';
import { DomActions } from '../../lib/dom-actions';

// must be run from dom-actions.element-visible.html
describe('elementVisible', () => {
    let domActions: DomActions;

    beforeEach(() => {
        domActions = instantiateDomActions();
    });

    describe('mode: "none"', () => {
        it('should return true if no elements found', () => {
            // with non-matching selector / empty element list
            expect(domActions.elementVisible('#not-found', 'none')).to.be.true;
            expect(domActions.elementVisible([], 'none')).to.be.true;
        });
        it('should return false if all elements are visible', () => {
            expect(domActions.elementVisible(['#all-visible', 'button'], 'none')).to.be.false;
        });
        it('should return false if some elements are visible', () => {
            expect(domActions.elementVisible(['#some-visible', 'button'], 'none')).to.be.false;
        });
        it('should return true if no elements are visible', () => {
            expect(domActions.elementVisible(['#none-visible', 'button'], 'none')).to.be.true;
        });
    });

    describe('mode: "any"', () => {
        it('should return false if no elements found', () => {
            // with non-matching selector / empty element list
            expect(domActions.elementVisible('#not-found', 'any')).to.be.false;
            expect(domActions.elementVisible([], 'any')).to.be.false;
        });
        it('should return false if no elements are visible', () => {
            expect(domActions.elementVisible(['#none-visible', 'button'], 'any')).to.be.false;
        });
        it('should return true if some elements are visible', () => {
            expect(domActions.elementVisible(['#some-visible', 'button'], 'any')).to.be.true;
        });
        it('should return true if all elements are visible', () => {
            expect(domActions.elementVisible(['#all-visible', 'button'], 'any')).to.be.true;
        });
    });

    describe('mode: "all"', () => {
        it('should return false if no elements found', () => {
            // with non-matching selector / empty element list
            expect(domActions.elementVisible('#not-found', 'all')).to.be.false;
            expect(domActions.elementVisible([], 'all')).to.be.false;
        });
        it('should return false if no elements are visible', () => {
            expect(domActions.elementVisible(['#none-visible', 'button'], 'all')).to.be.false;
        });
        it('should return false if some elements are visible', () => {
            expect(domActions.elementVisible(['#some-visible', 'button'], 'all')).to.be.false;
        });
        it('should return true if all elements are visible', () => {
            expect(domActions.elementVisible(['#all-visible', 'button'], 'all')).to.be.true;
        });
    });

    describe('elements outside <body>', () => {
        let visible: HTMLElement;
        let hidden: HTMLElement;

        beforeEach(() => {
            // the parser moves markup after </body> into the body, so attach to <html> at runtime
            visible = document.createElement('div');
            visible.id = 'html-child-visible';
            visible.style.position = 'absolute';
            visible.innerHTML = '<span>visible</span>';
            hidden = document.createElement('div');
            hidden.id = 'html-child-hidden';
            hidden.style.display = 'none';
            hidden.innerHTML = '<span>hidden</span>';
            document.documentElement.append(visible, hidden);
        });

        afterEach(() => {
            visible.remove();
            hidden.remove();
        });

        it('should detect rendered elements appended to <html>', () => {
            expect(domActions.elementVisible('#html-child-visible', 'any')).to.be.true;
            expect(domActions.elementVisible('#html-child-visible span', 'any')).to.be.true;
        });
        it('should not detect hidden elements appended to <html>', () => {
            expect(domActions.elementVisible('#html-child-hidden', 'any')).to.be.false;
            expect(domActions.elementVisible('#html-child-hidden span', 'any')).to.be.false;
        });
        it('should not treat <body> and <html> as visible', () => {
            expect(domActions.elementVisible('body', 'any')).to.be.false;
            expect(domActions.elementVisible('html', 'any')).to.be.false;
        });
    });
});
