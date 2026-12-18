import { expect } from 'chai';
import sinon from 'sinon';
import AutoConsent from '../../lib/web';
import { AutoCMP, Config } from '../../lib/types';
import { RunContext } from '../../lib/rules';

function createTestConfig(overrides: Partial<Config> = {}): Config {
    return {
        enabled: false,
        autoAction: null,
        disabledCmps: [],
        enablePrehide: false,
        enableCosmeticRules: true,
        enableGeneratedRules: true,
        detectRetries: 0,
        isMainWorld: false,
        prehideTimeout: 2000,
        enableHeuristicDetection: false,
        enablePopupMutationObserver: false,
        heuristicMode: 'off',
        detectMultipleCmps: true,
        visualTest: false,
        logs: {
            lifecycle: false,
            rulesteps: false,
            detectionsteps: false,
            evals: false,
            errors: false,
            messages: false,
            waits: false,
        },
        ...overrides,
    } as Config;
}

function createMockCMP(overrides: Partial<AutoCMP> = {}): AutoCMP {
    const runContext: RunContext = {};
    return {
        name: 'test-cmp',
        hasSelfTest: false,
        isIntermediate: false,
        isCosmetic: false,
        runContext,
        checkRunContext: () => true,
        checkFrameContext: () => true,
        hasMatchingUrlPattern: () => false,
        detectCmp: async () => true,
        detectPopup: async () => true,
        optOut: async () => true,
        optIn: async () => true,
        test: async () => true,
        ...overrides,
    };
}

describe('AutoConsent: Funding Choices after an opt-out', () => {
    let sendMessageStub: sinon.SinonStub;
    let autoconsent: AutoConsent;
    let first: AutoCMP;
    let fundingChoices: AutoCMP;
    let wait: sinon.SinonStub;

    function messages(type: string) {
        return sendMessageStub
            .getCalls()
            .map((call) => call.args[0])
            .filter((msg) => msg.type === type);
    }

    function setUp(configOverrides: Partial<Config> = {}) {
        sendMessageStub = sinon.stub().resolves();
        autoconsent = new AutoConsent(sendMessageStub, createTestConfig(configOverrides), null);
        first = createMockCMP({ name: 'site-banner' });
        fundingChoices = createMockCMP({ name: 'funding-choices' });
        autoconsent.rules = [first, fundingChoices];
        autoconsent.foundCmp = first;
        // the check polls for a few seconds; skip the waits
        wait = sinon.stub(autoconsent.domActions, 'wait').resolves(true);
        sendMessageStub.resetHistory();
    }

    // opt out, then wait for the background check
    async function optOutAndCheck() {
        const result = await autoconsent.doOptOut();
        await autoconsent.fundingChoicesCheck;
        return result;
    }

    afterEach(() => {
        sinon.restore();
    });

    describe('with the dialog on screen', () => {
        beforeEach(() => setUp());

        it('opts out of it after the first CMP', async () => {
            const firstOptOut = sinon.spy(first, 'optOut');
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            const result = await optOutAndCheck();

            expect(result).to.be.true;
            expect(fcOptOut.calledOnce).to.be.true;
            expect(fcOptOut.calledAfter(firstOptOut)).to.be.true;
        });

        it('sends the same messages as a single opt-out', async () => {
            await optOutAndCheck();

            expect(messages('optOutResult').map((m) => [m.cmp, m.result])).to.deep.equal([['site-banner', true]]);
            expect(messages('autoconsentDone').map((m) => m.cmp)).to.deep.equal(['site-banner']);
            expect(messages('cmpDetected')).to.have.length(0);
            expect(messages('popupFound')).to.have.length(0);
        });

        it('runs after the done message', async () => {
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await optOutAndCheck();

            const doneCall = sendMessageStub.getCalls().find((call) => call.args[0].type === 'autoconsentDone');
            expect(fcDetect.firstCall.calledAfter(doneCall!)).to.be.true;
        });

        it('keeps foundCmp, lifecycle and the self-test on the first CMP', async () => {
            const firstTest = sinon.spy(first, 'test');
            const fcTest = sinon.spy(fundingChoices, 'test');

            await optOutAndCheck();
            await autoconsent.doSelfTest();

            expect(autoconsent.foundCmp).to.equal(first);
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(firstTest.calledOnce).to.be.true;
            expect(fcTest.called).to.be.false;
        });

        it('runs after a cosmetic first rule', async () => {
            first = createMockCMP({ name: 'cosmetic-banner', isCosmetic: true });
            autoconsent.rules = [first, fundingChoices];
            autoconsent.foundCmp = first;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await optOutAndCheck();

            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('runs after an intermediate first rule', async () => {
            first = createMockCMP({ name: 'intermediate', isIntermediate: true });
            autoconsent.rules = [first, fundingChoices];
            autoconsent.foundCmp = first;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await optOutAndCheck();

            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('opts out once, even if the dialog stays open', async () => {
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await optOutAndCheck();

            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('starts one check, even if opt-out runs again', async () => {
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await autoconsent.doOptOut();
            const check = autoconsent.fundingChoicesCheck;
            await autoconsent.doOptOut();
            await autoconsent.fundingChoicesCheck;

            expect(autoconsent.fundingChoicesCheck).to.equal(check);
            expect(fcOptOut.calledOnce).to.be.true;
        });
    });

    describe('in the background', () => {
        beforeEach(() => setUp());

        it('doOptOut returns and restores focus before the check ends', async () => {
            let releaseDialog: (shown: boolean) => void = () => {};
            fundingChoices.detectPopup = () => new Promise((resolve) => (releaseDialog = resolve));
            const restoreFocus = sinon.spy(autoconsent, 'restoreFocus');
            let checkEnded = false;

            const result = await autoconsent.doOptOut();
            autoconsent.fundingChoicesCheck!.then(() => (checkEnded = true));

            expect(result).to.be.true;
            expect(restoreFocus.calledOnce).to.be.true;
            expect(checkEnded).to.be.false;

            releaseDialog(true);
            await autoconsent.fundingChoicesCheck;
            expect(checkEnded).to.be.true;
        });
    });

    describe('failures', () => {
        beforeEach(() => setUp());

        it('a failed Funding Choices opt-out does not change the first result', async () => {
            fundingChoices.optOut = async () => false;

            const result = await optOutAndCheck();

            expect(result).to.be.true;
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(messages('optOutResult')[0].result).to.be.true;
        });

        it('an error in the Funding Choices opt-out is caught', async () => {
            fundingChoices.optOut = async () => {
                throw new Error('boom');
            };

            const result = await optOutAndCheck();

            expect(result).to.be.true;
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(messages('autoconsentDone')).to.have.length(1);
        });
    });

    describe('no check', () => {
        beforeEach(() => setUp());

        it('after opt-in', async () => {
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptIn();

            expect(autoconsent.fundingChoicesCheck).to.be.undefined;
            expect(fcDetect.called).to.be.false;
        });

        it('after a failed opt-out', async () => {
            first.optOut = async () => false;
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptOut();

            expect(autoconsent.fundingChoicesCheck).to.be.undefined;
            expect(fcDetect.called).to.be.false;
        });

        it('when Funding Choices was the first CMP', async () => {
            autoconsent.foundCmp = fundingChoices;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await autoconsent.doOptOut();

            expect(autoconsent.fundingChoicesCheck).to.be.undefined;
            expect(fcOptOut.calledOnce).to.be.true;
            expect(wait.called).to.be.false;
        });

        it('when detectMultipleCmps is off', async () => {
            setUp({ detectMultipleCmps: false });
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(autoconsent.fundingChoicesCheck).to.be.undefined;
            expect(fcDetect.called).to.be.false;
        });

        it('when detectMultipleCmps is not set', async () => {
            setUp({ detectMultipleCmps: undefined });
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptOut();

            expect(autoconsent.config.detectMultipleCmps).to.be.false;
            expect(autoconsent.fundingChoicesCheck).to.be.undefined;
            expect(fcDetect.called).to.be.false;
        });

        it('when the funding-choices rule is not loaded, e.g. disabled', async () => {
            autoconsent.rules = [first];

            const result = await optOutAndCheck();

            expect(result).to.be.true;
            expect(wait.called).to.be.false;
        });
    });

    describe('waiting for the dialog', () => {
        beforeEach(() => setUp());

        it('waits for a dialog that shows after the first popup', async () => {
            const fcPopup = sinon.stub().onFirstCall().resolves(false).onSecondCall().resolves(false).resolves(true);
            fundingChoices.detectPopup = fcPopup;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await optOutAndCheck();

            expect(fcPopup.callCount).to.equal(3);
            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('waits even when nothing of Funding Choices is on the page yet', async () => {
            // its script and root element are added later, by the ad tags
            const fcDetect = sinon.stub().onFirstCall().resolves(false).onSecondCall().resolves(false).resolves(true);
            fundingChoices.detectCmp = fcDetect;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await optOutAndCheck();

            expect(fcDetect.callCount).to.equal(3);
            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('gives up after 5 s when the dialog never shows', async () => {
            fundingChoices.detectPopup = async () => false;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            const result = await optOutAndCheck();

            expect(result).to.be.true;
            expect(fcOptOut.called).to.be.false;
            expect(wait.callCount).to.equal(10);
            expect(wait.alwaysCalledWith(500)).to.be.true;
            expect(messages('autoconsentDone')).to.have.length(1);
        });
    });
});
