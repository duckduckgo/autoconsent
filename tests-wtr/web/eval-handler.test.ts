import { expect } from 'chai';
import sinon from 'sinon';
import { evalState, requestEval, resolveEval } from '../../lib/eval-handler';
import { snippets } from '../../lib/eval-snippets';
import { EvalMessage } from '../../lib/messages';

describe('eval-handler', () => {
    let clock: sinon.SinonFakeTimers | null = null;

    beforeEach(() => {
        evalState.pending.forEach((deferred) => window.clearTimeout(deferred.timer));
        evalState.pending.clear();
        evalState.sendContentMessage = null;
    });

    afterEach(() => {
        evalState.pending.forEach((deferred) => window.clearTimeout(deferred.timer));
        evalState.pending.clear();
        evalState.sendContentMessage = null;
        if (clock) {
            clock.restore();
            clock = null;
        }
        sinon.restore();
    });

    it('rejects if sendContentMessage is not initialized', async () => {
        let caught: Error | undefined;
        try {
            await requestEval('1 + 1');
        } catch (err) {
            caught = err as Error;
        }

        expect(caught).to.be.an('error');
        expect(caught!.message).to.equal('AutoConsent is not initialized yet');
        expect(evalState.pending.size).to.equal(0);
    });

    it('sends an eval message and resolves when resolveEval is called', async () => {
        clock = sinon.useFakeTimers();
        const sendStub = sinon.stub();
        evalState.sendContentMessage = sendStub;
        const [snippetId] = Object.keys(snippets) as (keyof typeof snippets)[];

        const promise = requestEval('Boolean(window)', snippetId);

        expect(sendStub.calledOnce).to.be.true;
        const msg = sendStub.firstCall.args[0] as EvalMessage;
        expect(msg.type).to.equal('eval');
        expect(msg.code).to.equal('Boolean(window)');
        expect(msg.snippetId).to.equal(snippetId);
        expect(msg.id).to.be.a('string').and.not.be.empty;
        expect(evalState.pending.has(msg.id)).to.be.true;

        resolveEval(msg.id, true);

        const result = await promise;
        expect(result).to.be.true;
        expect(evalState.pending.size).to.equal(0);

        // Ensure the timeout timer was cleared and does not fire later
        await clock.tickAsync(2000);
    });

    it('removes the pending entry when an eval request times out', async () => {
        clock = sinon.useFakeTimers();
        const sendStub = sinon.stub();
        const warnSpy = sinon.spy(console, 'warn');
        evalState.sendContentMessage = sendStub;

        const promise = requestEval('1 + 1');
        const msg = sendStub.firstCall.args[0] as EvalMessage;
        expect(evalState.pending.has(msg.id)).to.be.true;

        const rejection = promise.then(
            () => null,
            (err: Error) => err,
        );

        await clock.tickAsync(1000);

        const err = await rejection;
        expect(err).to.be.an('error');
        expect(err!.message).to.equal('timeout');
        expect(evalState.pending.has(msg.id)).to.be.false;
        expect(evalState.pending.size).to.equal(0);

        // A late response for the timed-out eval should warn rather than resolve a stale entry
        resolveEval(msg.id, true);
        expect(warnSpy.calledWith('no eval #', msg.id)).to.be.true;
    });

    it('resolves when sendContentMessage invokes resolveEval synchronously', async () => {
        const warnSpy = sinon.spy(console, 'warn');
        evalState.sendContentMessage = (msg) => {
            if (msg.type === 'eval') {
                resolveEval(msg.id, true);
            }
        };

        const result = await requestEval('true');

        expect(result).to.be.true;
        expect(evalState.pending.size).to.equal(0);
        expect(warnSpy.called).to.be.false;
    });

    it('cleans up pending state and timer when sendContentMessage throws', async () => {
        clock = sinon.useFakeTimers();
        evalState.sendContentMessage = () => {
            throw new Error('send failed');
        };

        let caught: Error | undefined;
        try {
            await requestEval('1 + 1');
        } catch (err) {
            caught = err as Error;
        }

        expect(caught).to.be.an('error');
        expect(caught!.message).to.equal('send failed');
        expect(evalState.pending.size).to.equal(0);

        // Ensure no leaked timeout rejects later
        await clock.tickAsync(2000);
    });

    it('tracks multiple concurrent eval requests independently', async () => {
        const sent: EvalMessage[] = [];
        evalState.sendContentMessage = (msg) => {
            if (msg.type === 'eval') {
                sent.push(msg);
            }
        };

        const first = requestEval('first');
        const second = requestEval('second');

        expect(sent).to.have.length(2);
        expect(sent[0].id).to.not.equal(sent[1].id);
        expect(evalState.pending.size).to.equal(2);

        // Resolve out of order
        resolveEval(sent[1].id, false);
        resolveEval(sent[0].id, true);

        expect(await first).to.be.true;
        expect(await second).to.be.false;
        expect(evalState.pending.size).to.equal(0);
    });

    it('warns when resolveEval is called with an unknown id', () => {
        const warnSpy = sinon.spy(console, 'warn');

        resolveEval('unknown-id', false);

        expect(warnSpy.calledOnceWithExactly('no eval #', 'unknown-id')).to.be.true;
    });
});
