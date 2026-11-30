import { expect } from 'chai';
import sinon from 'sinon';
import AutoConsent from '../../lib/web';
import { AutoCMP, Config } from '../../lib/types';
import { RunContext } from '../../lib/rules';
import { AutoConsentHeuristicCMP } from '../../lib/cmps/base';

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
        enableRedetectAfterOptOut: true,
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

describe('AutoConsent: detection after a successful opt-out', function () {
    // a rerun that finds nothing takes a few detection attempts
    this.timeout(10000);

    let sendMessageStub: sinon.SinonStub;
    let autoconsent: AutoConsent;
    let first: AutoCMP;
    let second: AutoCMP;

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
        second = createMockCMP({ name: 'funding-choices' });
        autoconsent.rules = [first, second];
        autoconsent.foundCmp = first;
        sendMessageStub.resetHistory();
    }

    afterEach(() => {
        sinon.restore();
    });

    describe('a second popup', () => {
        beforeEach(() => setUp());

        it('is opted out after the first', async () => {
            const firstOptOut = sinon.spy(first, 'optOut');
            const secondOptOut = sinon.spy(second, 'optOut');

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(firstOptOut.calledOnce).to.be.true;
            expect(secondOptOut.calledOnce).to.be.true;
            expect(secondOptOut.calledAfter(firstOptOut)).to.be.true;
        });

        it('is reported with followUp, after the first CMP', async () => {
            await autoconsent.doOptOut();

            const results = messages('optOutResult');
            expect(results.map((m) => [m.cmp, m.result, !!m.followUp])).to.deep.equal([
                ['site-banner', true, false],
                ['funding-choices', true, true],
            ]);
            expect(results[1].scheduleSelfTest).to.be.false;

            const done = messages('autoconsentDone');
            expect(done.map((m) => [m.cmp, !!m.followUp])).to.deep.equal([
                ['site-banner', false],
                ['funding-choices', true],
            ]);
            expect(messages('popupFound').map((m) => m.cmp)).to.deep.equal(['funding-choices']);
        });

        it('keeps foundCmp and lifecycle on the first CMP, and records the follow-up in state', async () => {
            await autoconsent.doOptOut();

            expect(autoconsent.foundCmp).to.equal(first);
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(autoconsent.state.followUp).to.deep.equal({ cmp: 'funding-choices', result: true });
            expect(autoconsent.state.detectedPopups).to.include('funding-choices');
        });

        it('leaves the self-test on the first CMP', async () => {
            const firstTest = sinon.spy(first, 'test');
            const secondTest = sinon.spy(second, 'test');

            await autoconsent.doOptOut();
            await autoconsent.doSelfTest();

            expect(firstTest.calledOnce).to.be.true;
            expect(secondTest.called).to.be.false;
        });

        it('does not change the first result when the follow-up fails or throws', async () => {
            second.optOut = async () => {
                throw new Error('boom');
            };

            const result = await autoconsent.doOptOut();

            expect(result).to.be.true;
            expect(autoconsent.state.lifecycle).to.equal('done');
            expect(autoconsent.state.followUp).to.deep.equal({ cmp: 'funding-choices', result: false });
            const followUpDone = messages('autoconsentDone').filter((m) => m.followUp);
            expect(followUpDone).to.have.length(0);
        });

        it('is handled after a cosmetic first rule', async () => {
            first = createMockCMP({ name: 'cosmetic-banner', isCosmetic: true });
            autoconsent.rules = [first, second];
            autoconsent.foundCmp = first;
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();

            expect(secondOptOut.calledOnce).to.be.true;
        });

        it('prefers a non-cosmetic follow-up rule over a cosmetic one', async () => {
            const cosmetic = createMockCMP({ name: 'cosmetic-other', isCosmetic: true });
            autoconsent.rules = [first, cosmetic, second];
            const cosmeticOptOut = sinon.spy(cosmetic, 'optOut');
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();

            expect(secondOptOut.calledOnce).to.be.true;
            expect(cosmeticOptOut.called).to.be.false;
        });
    });

    describe('no rerun', () => {
        it('when the flag is off', async () => {
            setUp({ enableRedetectAfterOptOut: false });
            const findCmp = sinon.spy(autoconsent, 'findCmp');
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();

            expect(findCmp.called).to.be.false;
            expect(secondOptOut.called).to.be.false;
        });

        it('after opt-in', async () => {
            setUp();
            const findCmp = sinon.spy(autoconsent, 'findCmp');
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptIn();

            expect(findCmp.called).to.be.false;
            expect(secondOptOut.called).to.be.false;
        });

        it('after a failed opt-out', async () => {
            setUp();
            first.optOut = async () => false;
            const findCmp = sinon.spy(autoconsent, 'findCmp');
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();

            expect(findCmp.called).to.be.false;
            expect(secondOptOut.called).to.be.false;
        });

        it('after an intermediate opt-out', async () => {
            setUp();
            first = createMockCMP({ name: 'intermediate', isIntermediate: true });
            autoconsent.rules = [first, second];
            autoconsent.foundCmp = first;
            const findCmp = sinon.spy(autoconsent, 'findCmp');

            await autoconsent.doOptOut();

            expect(findCmp.called).to.be.false;
        });
    });

    describe('the first CMP', () => {
        beforeEach(() => setUp());

        it('is not detected again', async () => {
            const firstDetectCmp = sinon.spy(first, 'detectCmp');
            const firstDetectPopup = sinon.spy(first, 'detectPopup');
            const firstOptOut = sinon.spy(first, 'optOut');

            await autoconsent.doOptOut();

            expect(firstDetectCmp.called).to.be.false;
            expect(firstDetectPopup.called).to.be.false;
            expect(firstOptOut.calledOnce).to.be.true;
            expect(messages('optOutResult').filter((m) => m.cmp === 'site-banner')).to.have.length(1);
        });

        it('alone on the page: the rerun finds nothing and sends nothing', async () => {
            autoconsent.rules = [first];

            await autoconsent.doOptOut();

            expect(messages('optOutResult')).to.have.length(1);
            expect(messages('autoconsentDone')).to.have.length(1);
            expect(messages('cmpDetected')).to.have.length(0);
            expect(autoconsent.state.followUp).to.be.undefined;
        });
    });

    describe('loops', () => {
        beforeEach(() => setUp());

        it('the rerun runs once per instance, even if opt-out is triggered again', async () => {
            const findCmp = sinon.spy(autoconsent, 'findCmp');
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();
            const findCmpCalls = findCmp.callCount;
            await autoconsent.doOptOut();

            expect(findCmpCalls).to.equal(1);
            expect(findCmp.callCount).to.equal(1);
            expect(secondOptOut.calledOnce).to.be.true;
        });

        it('only one follow-up popup is handled, and it does not trigger another rerun', async () => {
            const third = createMockCMP({ name: 'third' });
            autoconsent.rules = [first, second, third];
            const secondOptOut = sinon.spy(second, 'optOut');
            const thirdOptOut = sinon.spy(third, 'optOut');

            await autoconsent.doOptOut();

            expect(secondOptOut.callCount + thirdOptOut.callCount).to.equal(1);
            expect(messages('autoconsentDone').filter((m) => m.followUp)).to.have.length(1);
        });

        it('a follow-up CMP whose popup stays open is opted out once', async () => {
            const secondOptOut = sinon.spy(second, 'optOut');
            // detectPopup keeps returning true after the opt-out

            await autoconsent.doOptOut();

            expect(secondOptOut.calledOnce).to.be.true;
            expect(messages('popupFound').filter((m) => m.cmp === 'funding-choices')).to.have.length(1);
        });
    });

    describe('browser messages', () => {
        beforeEach(() => setUp());

        it('cmpDetected and popupFound are not sent again for a CMP already reported', async () => {
            autoconsent.state.detectedCmps = ['site-banner', 'funding-choices'];
            autoconsent.state.detectedPopups = ['site-banner', 'funding-choices'];
            const secondOptOut = sinon.spy(second, 'optOut');

            await autoconsent.doOptOut();

            expect(secondOptOut.calledOnce).to.be.true;
            expect(messages('cmpDetected')).to.have.length(0);
            expect(messages('popupFound')).to.have.length(0);
        });
    });

    describe('heuristic', () => {
        it('does not run again after the heuristic acted', async () => {
            setUp({ heuristicMode: 'reject' });
            const heuristicDetect = sinon.stub(AutoConsentHeuristicCMP.prototype, 'detectCmp').resolves(false);
            autoconsent.rules = [];
            // the next attempt is even, so the heuristic would normally run
            autoconsent.state.findCmpAttempts = 1;

            const found = await autoconsent.findCmp(0, ['HEURISTIC-REJECT']);

            expect(found).to.have.length(0);
            expect(heuristicDetect.called).to.be.false;
        });

        it('can handle the second popup after a rule acted', async () => {
            setUp({ heuristicMode: 'reject' });
            autoconsent.rules = [first];
            const heuristicDetect = sinon.stub(AutoConsentHeuristicCMP.prototype, 'detectCmp').resolves(true);
            const heuristicPopup = sinon.stub(AutoConsentHeuristicCMP.prototype, 'detectPopup').resolves(true);
            const heuristicOptOut = sinon.stub(AutoConsentHeuristicCMP.prototype, 'optOut').resolves(true);

            await autoconsent.doOptOut();

            expect(heuristicDetect.called).to.be.true;
            expect(heuristicPopup.called).to.be.true;
            expect(heuristicOptOut.calledOnce).to.be.true;
            expect(autoconsent.state.followUp?.result).to.be.true;
        });
    });
});
