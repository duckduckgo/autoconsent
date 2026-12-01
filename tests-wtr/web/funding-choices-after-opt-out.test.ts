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
        openCmp: async () => true,
        test: async () => true,
        ...overrides,
    };
}

describe('AutoConsent: Funding Choices after an opt-out', function () {
    // waiting for a dialog that never shows takes a few seconds
    this.timeout(10000);

    let sendMessageStub: sinon.SinonStub;
    let autoconsent: AutoConsent;
    let first: AutoCMP;
    let fundingChoices: AutoCMP;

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
        sendMessageStub.resetHistory();
    }

    afterEach(() => {
        sinon.restore();
    });

    describe('with the dialog on screen', () => {
        beforeEach(() => setUp());

        it('opts out of it after the first CMP', async () => {
            const firstOptOut = sinon.spy(first, 'optOut');
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(fcOptOut.calledOnce).to.be.true;
            expect(fcOptOut.calledAfter(firstOptOut)).to.be.true;
        });

        it('sends the same messages as a single opt-out', async () => {
            await autoconsent.doOptOut();

            expect(messages('optOutResult').map((m) => [m.cmp, m.result])).to.deep.equal([['site-banner', true]]);
            expect(messages('autoconsentDone').map((m) => m.cmp)).to.deep.equal(['site-banner']);
            expect(messages('cmpDetected')).to.have.length(0);
            expect(messages('popupFound')).to.have.length(0);
        });

        it('runs after the done message, and before prehide is undone', async () => {
            setUp({ enablePrehide: true });
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');
            const undoPrehide = sinon.spy(autoconsent, 'undoPrehide');

            await autoconsent.doOptOut();

            const doneCall = sendMessageStub.getCalls().find((call) => call.args[0].type === 'autoconsentDone');
            expect(fcDetect.firstCall.calledAfter(doneCall!)).to.be.true;
            expect(fcOptOut.calledBefore(undoPrehide)).to.be.true;
            expect(undoPrehide.calledOnce).to.be.true;
        });

        it('keeps foundCmp, lifecycle and the self-test on the first CMP', async () => {
            const firstTest = sinon.spy(first, 'test');
            const fcTest = sinon.spy(fundingChoices, 'test');

            await autoconsent.doOptOut();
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

            await autoconsent.doOptOut();

            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('opts out once, even if the dialog stays open', async () => {
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await autoconsent.doOptOut();

            expect(fcOptOut.calledOnce).to.be.true;
        });
    });

    describe('failures', () => {
        beforeEach(() => setUp());

        it('a failed Funding Choices opt-out does not change the first result', async () => {
            fundingChoices.optOut = async () => false;

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(messages('optOutResult')[0].result).to.be.true;
        });

        it('an error in the Funding Choices opt-out does not change the first result', async () => {
            fundingChoices.optOut = async () => {
                throw new Error('boom');
            };

            const result = await autoconsent.doOptOut();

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

            expect(fcDetect.called).to.be.false;
        });

        it('after a failed opt-out', async () => {
            first.optOut = async () => false;
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptOut();

            expect(fcDetect.called).to.be.false;
        });

        it('after an intermediate opt-out', async () => {
            first = createMockCMP({ name: 'intermediate', isIntermediate: true });
            autoconsent.rules = [first, fundingChoices];
            autoconsent.foundCmp = first;
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptOut();

            expect(fcDetect.called).to.be.false;
        });

        it('when Funding Choices was the first CMP', async () => {
            autoconsent.foundCmp = fundingChoices;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await autoconsent.doOptOut();

            expect(fcOptOut.calledOnce).to.be.true;
        });

        it('when the funding-choices rule is not loaded, e.g. disabled', async () => {
            autoconsent.rules = [first];
            const wait = sinon.spy(autoconsent.domActions, 'wait');

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(wait.called).to.be.false;
        });

        it('when the rule does not run in this frame', async () => {
            fundingChoices.checkFrameContext = () => false;
            const fcDetect = sinon.spy(fundingChoices, 'detectCmp');

            await autoconsent.doOptOut();

            expect(fcDetect.called).to.be.false;
        });
    });

    describe('waiting for the dialog', () => {
        beforeEach(() => setUp());

        it('does not wait on a page without Funding Choices', async () => {
            fundingChoices.detectCmp = async () => false;
            const fcPopup = sinon.spy(fundingChoices, 'detectPopup');
            const wait = sinon.spy(autoconsent.domActions, 'wait');

            await autoconsent.doOptOut();

            expect(fcPopup.called).to.be.false;
            expect(wait.called).to.be.false;
        });

        it('waits for a dialog that shows after the first popup, without delaying the done message', async () => {
            const fcPopup = sinon.stub().onFirstCall().resolves(false).onSecondCall().resolves(false).resolves(true);
            fundingChoices.detectPopup = fcPopup;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            await autoconsent.doOptOut();

            const doneCall = sendMessageStub.getCalls().find((call) => call.args[0].type === 'autoconsentDone');
            expect(fcPopup.callCount).to.equal(3);
            expect(fcOptOut.calledOnce).to.be.true;
            expect(doneCall!.calledBefore(fcPopup.firstCall)).to.be.true;
        });

        it('waits when only the Funding Choices script is on the page', async () => {
            const script = document.createElement('script');
            script.type = 'text/plain'; // not fetched
            script.src = 'https://fundingchoicesmessages.google.com/i/pub-0000000000000000?ers=1';
            document.body.appendChild(script);
            try {
                // the root element is added once the dialog arrives
                const fcDetect = sinon.stub().onFirstCall().resolves(false).onSecondCall().resolves(false).resolves(true);
                fundingChoices.detectCmp = fcDetect;
                const fcOptOut = sinon.spy(fundingChoices, 'optOut');

                await autoconsent.doOptOut();

                expect(fcOptOut.calledOnce).to.be.true;
            } finally {
                script.remove();
            }
        });

        it('gives up when the dialog never shows', async () => {
            fundingChoices.detectPopup = async () => false;
            const fcOptOut = sinon.spy(fundingChoices, 'optOut');

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(fcOptOut.called).to.be.false;
            expect(messages('autoconsentDone')).to.have.length(1);
        });
    });
});
