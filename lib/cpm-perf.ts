// CPM rule-count measurement instrumentation. Local measurement branch only: never ship or push.
// Imported first by web.ts so that `evalStart` is taken as early as possible in the bundle evaluation.

export type CpmFindCmpStage = { name: string; rules: number; start: number; end: number };
export type CpmFindCmpAttempt = {
    attempt: number;
    start: number;
    end: number;
    rulesTried: number;
    found: number;
    stages: CpmFindCmpStage[];
};
export type CpmSettledReason = 'popupHandled' | 'nothingDetected' | 'noPopup' | 'disabled' | 'mutationTimeout' | 'error';

export type CpmPerf = {
    v: 1;
    milestone: 'initResp' | 'attempt' | 'settled';
    timeOrigin: number; // performance.timeOrigin, epoch ms; all marks below are performance.now() ms relative to it
    marks: { [name: string]: number };
    rules: { total?: number; compact?: number; declarative?: number; added?: number };
    findCmp: CpmFindCmpAttempt[];
    settledReason?: CpmSettledReason;
};

const now = () => Number(performance.now().toFixed(3));

export const cpmPerf: CpmPerf = {
    v: 1,
    milestone: 'initResp',
    timeOrigin: performance.timeOrigin,
    marks: { evalStart: now() },
    rules: {},
    findCmp: [],
};

export function cpmMark(name: string) {
    cpmPerf.marks[name] = now();
}

export function cpmNow() {
    return now();
}

export function cpmIsSettled() {
    return cpmPerf.marks.settled !== undefined;
}
