import { expect } from '@esm-bundle/chai';
import { DomActions } from '../../../lib/dom-actions';
import { instantiateDomActions } from '../utils';

// must be run from dom-actions.prehide.head-position.html
describe('prehide', () => {
    let domActions: DomActions;

    beforeEach(() => {
        // Given
        domActions = instantiateDomActions();
    });

    it('inserts the style element at the start of head, before content that frameworks hydrate', () => {
        // Given
        expect(document.querySelector('style#autoconsent-prehide')).to.be.null; // check that style element does not yet exist

        // When
        domActions.prehide('#nonexistent');

        // Then
        const styleEl = document.querySelector('style#autoconsent-prehide');
        expect(styleEl).not.to.be.null;
        expect(document.head.firstChild === styleEl).to.be.true;
    });
});
