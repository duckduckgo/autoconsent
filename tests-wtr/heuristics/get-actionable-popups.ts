import { expect } from '@esm-bundle/chai';
import { getActionablePopups, getPotentialPopups } from '../../lib/heuristics';
import { ButtonData } from '../../lib/types';

function rejectButtons(buttons: ButtonData[]) {
    return buttons.filter((b) => b.regexClassification === 'reject');
}

function nonRejectButtons(buttons: ButtonData[]) {
    return buttons.filter((b) => b.regexClassification !== 'reject');
}

// must be run from get-actionable-popups.html
describe('getActionablePopups', () => {
    function showPopup(id: string) {
        document.getElementById(id)?.classList.add('visible');
    }

    function hideAllPopups() {
        document.querySelectorAll('.popup').forEach((el) => el.classList.remove('visible'));
    }

    afterEach(() => {
        hideAllPopups();
    });

    it('finds cookie popup with reject button', () => {
        showPopup('popup-reject-all');

        const popups = getActionablePopups();

        expect(popups.length).to.equal(1);
        expect(rejectButtons(popups[0].buttons)).to.have.length(1);
        expect(rejectButtons(popups[0].buttons)[0].text).to.equal('Reject All');
    });

    describe('does not match non-cookie popups', () => {
        it('ignores popup without cookie-related text', () => {
            showPopup('popup-newsletter');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });

        it('ignores popup with accept and settings buttons', () => {
            showPopup('popup-no-reject');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(0);
        });

        it('ignores age-verification popup that incidentally mentions cookies', () => {
            showPopup('popup-age-gate');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });
    });

    describe('tier button candidates', () => {
        it('finds accept-only popup with no reject buttons', () => {
            showPopup('popup-accept-only');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(1);
            expect(rejectButtons(popups[0].buttons)).to.have.length(0);
            expect(popups[0].buttons.filter((b) => b.regexClassification === 'accept')).to.have.length(1);
        });

        it('keeps a contentful popup containing an empty fixed child', () => {
            showPopup('popup-accept-with-empty-fixed-child');

            const popups = getActionablePopups('tier2');

            expect(popups).to.have.length(1);
            expect(popups[0].element.id).to.equal('popup-accept-with-empty-fixed-child');
            expect(popups[0].regexClassification).to.equal('tier2');
        });

        it('prefers a contentful fixed child over its contentful container in the DOM walk', () => {
            showPopup('popup-with-contentful-fixed-child');

            const popups = getPotentialPopups();

            expect(popups.map((p) => p.element.id)).to.deep.equal(['contentful-fixed-child']);
        });

        it('acts on a contentful fixed child found by the DOM walk', () => {
            showPopup('popup-with-contentful-fixed-child');

            const popups = getActionablePopups('tier2');

            expect(popups.map((p) => [p.element.id, p.regexClassification])).to.deep.equal([['contentful-fixed-child', 'tier2']]);
        });

        it('prefers a container with reject found by hit-testing over its fixed child', () => {
            showPopup('popup-with-contentful-fixed-child');

            const popups = getActionablePopups('tier2', undefined, true);

            expect(popups.map((p) => [p.element.id, p.regexClassification])).to.deep.equal([
                ['popup-with-contentful-fixed-child', 'reject'],
            ]);
        });

        it('finds acknowledge-only popup with no reject buttons', () => {
            showPopup('popup-acknowledge-only');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(1);
            expect(rejectButtons(popups[0].buttons)).to.have.length(0);
            expect(popups[0].buttons.filter((b) => b.regexClassification === 'acknowledge')).to.have.length(1);
        });

        it('finds popup with multiple reject buttons', () => {
            showPopup('popup-multiple-reject');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(1);
            expect(popups[0].regexClassification).to.equal('reject');
            expect(rejectButtons(popups[0].buttons)).to.have.length(2);
        });
    });

    describe('mode filtering', () => {
        it('does not return accept-only popup when mode is Reject', () => {
            showPopup('popup-accept-only');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });

        it('returns acknowledge-only popup when mode is Tier1', () => {
            showPopup('popup-acknowledge-only');

            const popups = getActionablePopups('tier1');

            expect(popups.length).to.equal(1);
            expect(popups[0].regexClassification).to.equal('tier1');
        });

        it('does not return accept-only popup when mode is Tier1', () => {
            showPopup('popup-accept-only');

            const popups = getActionablePopups('tier1');

            expect(popups.length).to.equal(0);
        });

        it('prefers reject popup when reject and accept popups are visible', () => {
            showPopup('popup-reject-all');
            showPopup('popup-accept-only');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(2);
            expect(popups[0].regexClassification).to.equal('reject');
            expect(popups[1].regexClassification).to.equal('tier2');
        });
    });

    describe('positioning', () => {
        it('finds fixed positioned popup', () => {
            showPopup('popup-reject-all');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
        });

        it('finds sticky positioned popup', () => {
            showPopup('popup-sticky');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
        });

        it('ignores static positioned elements without hit-testing', () => {
            showPopup('popup-static');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });

        it('finds a static positioned popup on screen by hit-testing', () => {
            showPopup('popup-static');

            const popups = getActionablePopups('reject', undefined, true);

            expect(popups.map((p) => p.element.id)).to.deep.equal(['popup-static']);
        });

        it('finds popup with role="dialog"', () => {
            showPopup('popup-role-dialog');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
        });

        it('finds static popup with role="alertdialog" without hit-testing', () => {
            showPopup('popup-role-alertdialog');

            const popups = getActionablePopups();

            expect(popups.map((p) => p.element.id)).to.deep.equal(['popup-role-alertdialog']);
        });

        it('finds popup with aria-modal="true"', () => {
            showPopup('popup-aria-modal');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
        });

        it('finds open <dialog> element', () => {
            const dialog = document.getElementById('popup-dialog-element') as HTMLDialogElement;
            dialog.show();
            dialog.classList.add('visible');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
            dialog.close();
        });

        it('ignores closed <dialog> element without hit-testing', () => {
            const dialog = document.getElementById('popup-dialog-element') as HTMLDialogElement;
            dialog.classList.add('visible');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });

        it('finds a closed <dialog> that the page shows anyway only by hit-testing', () => {
            const dialog = document.getElementById('popup-dialog-element') as HTMLDialogElement;
            dialog.classList.add('visible');

            const popups = getActionablePopups('reject', undefined, true);

            // not dialog-like while closed, but it is painted on screen
            expect(popups.map((p) => p.element.id)).to.deep.equal(['popup-dialog-element']);
        });
    });

    describe('Turkish popups', () => {
        it('finds a Turkish cookie popup with a reject button', () => {
            showPopup('popup-turkish-reject');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
            expect(rejectButtons(popups[0].buttons).map((b) => b.text)).to.deep.equal(['Reddet']);
        });

        it('does not treat accept as the only choice when a settings button is present', () => {
            showPopup('popup-turkish-settings');

            const popups = getActionablePopups('tier2');

            expect(popups.length).to.equal(0);
        });

        it('ignores a popup that uses "çerez" in its snack sense', () => {
            showPopup('popup-turkish-snack');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(0);
        });
    });

    describe('button classification', () => {
        it('separates reject buttons from other buttons', () => {
            showPopup('popup-multiple-buttons');

            const popups = getActionablePopups();

            expect(popups.length).to.equal(1);
            expect(rejectButtons(popups[0].buttons)).to.have.length(1);
            expect(nonRejectButtons(popups[0].buttons)).to.have.length(3);
        });
    });
});
