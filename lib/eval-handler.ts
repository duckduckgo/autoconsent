import { snippets } from './eval-snippets';
import { ContentScriptMessage } from './messages';
import { getRandomID } from './random';

class Deferred<T> {
    id: string;
    promise: Promise<T>;
    resolve!: (value: T) => void;
    reject!: (reason?: unknown) => void;
    timer: number;

    constructor(id: string, timeout = 1000, onTimeout?: () => void) {
        this.id = id;
        this.promise = new Promise((resolve, reject) => {
            this.resolve = resolve;
            this.reject = reject;
        });
        this.timer = window.setTimeout(() => {
            onTimeout?.();
            this.reject(new Error('timeout'));
        }, timeout);
    }
}

type EvalState = {
    pending: Map<string, Deferred<boolean>>;
    sendContentMessage: ((message: ContentScriptMessage) => void) | null;
};

export const evalState: EvalState = {
    pending: new Map(),
    sendContentMessage: null,
};

export function requestEval(code: string, snippetId?: keyof typeof snippets): Promise<boolean> {
    if (!evalState.sendContentMessage) {
        return Promise.reject(new Error('AutoConsent is not initialized yet'));
    }
    const id = getRandomID();
    const deferred = new Deferred<boolean>(id, 1000, () => {
        evalState.pending.delete(id);
    });
    evalState.pending.set(deferred.id, deferred);
    try {
        evalState.sendContentMessage({
            type: 'eval',
            id,
            code,
            snippetId,
        });
    } catch (err) {
        evalState.pending.delete(id);
        window.clearTimeout(deferred.timer);
        return Promise.reject(err);
    }
    return deferred.promise;
}

export function resolveEval(id: string, value: boolean) {
    const deferred = evalState.pending.get(id);
    if (deferred) {
        evalState.pending.delete(id);
        deferred.timer && window.clearTimeout(deferred.timer);
        deferred.resolve(value);
    } else {
        console.warn('no eval #', id);
    }
}
