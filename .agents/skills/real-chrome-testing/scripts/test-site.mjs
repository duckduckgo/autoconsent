#!/usr/bin/env node
// Open one URL in the debug Chrome with the autoconsent extension and record what autoconsent did.
//
//   node test-site.mjs --ext-id <id> --url <url> --out <dir> [--port 9333] [--wait 30]
//                      [--selectors 'css1,css2'] [--config '{"disabledCmps":["rule"]}'] [--no-clear] [--nav-timeout 45]
//
// Before loading, it clears cookies, cache and the URL origin's storage so the run starts fresh (--no-clear keeps
// them, e.g. to see what a reload after opt-out shows). --config merges into the extension's stored config for this
// run only (disabledCmps, heuristicMode, autoAction, ...). The original config is kept in the extension's storage
// until it is put back, and every run first puts back one an earlier run left behind (after a crash or Ctrl-C).
// After the page's DOMContentLoaded (or a navigation failure) it takes screenshots at +3 s, +8 s and +<wait> s, and
// records the visibility of each --selectors entry at those times.
// Writes <out>/t03.png, t08.png, t<wait>.png, log.txt (every console line and event) and report.json (the
// extension's per-frame reports). Prints a summary: HTTP statuses, final URL and title, the main frame's autoconsent
// state, the key autoconsent log lines and the selector checks.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';

const { values: args } = parseArgs({
    options: {
        'ext-id': { type: 'string' },
        url: { type: 'string' },
        out: { type: 'string' },
        port: { type: 'string', default: '9333' },
        wait: { type: 'string', default: '30' },
        selectors: { type: 'string', default: '' },
        config: { type: 'string', default: '' },
        'no-clear': { type: 'boolean', default: false },
        'nav-timeout': { type: 'string', default: '45' },
    },
});
if (!args['ext-id'] || !args.url || !args.out) {
    const lines = fs
        .readFileSync(new URL(import.meta.url), 'utf8')
        .split('\n')
        .slice(1);
    console.error(
        lines
            .slice(
                0,
                lines.findIndex((l) => !l.startsWith('//')),
            )
            .join('\n'),
    );
    process.exit(1);
}
const extId = args['ext-id'];
const waitSec = Number(args.wait);
const selectors = args.selectors
    ? args.selectors
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
    : [];
const overrides = args.config ? JSON.parse(args.config) : null;
const outDir = path.resolve(args.out);
fs.mkdirSync(outDir, { recursive: true });

const t0 = Date.now();
const log = [];
const stamp = () => `[${((Date.now() - t0) / 1000).toFixed(1)}s]`;
const note = (line) => log.push(`${stamp()} ${line}`);
const http = [];
const checks = [];
const key = [];
// Content-script log lines worth showing in the summary.
const KEY_LINE = /Found CMP|popup is open|opt.?out|opt.?in|result|self.?test|\[click\]|heuristic|Detected popup|cosmetic|error/i;
const NOISE = /^(autoconsent init|\[prehide\]|\[undoprehide\]|Detecting CMPs on)/;
// Where the config is kept while --config overrides it.
const BACKUP_KEY = 'realChromeTesting.configBackup';

// Runs in the page: whether each selector matches a visible element.
function checkSelectors(sels) {
    return sels.map((s) => {
        let els;
        try {
            els = [...document.querySelectorAll(s)];
        } catch {
            return `${s}: invalid selector`;
        }
        const visible = els.some((e) => {
            const r = e.getBoundingClientRect();
            const cs = getComputedStyle(e);
            return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
        });
        return `${s}: ${els.length} found, ${visible ? 'VISIBLE' : 'hidden'}`;
    });
}

// Runs in the service worker: puts back a config that --config overrode, if one is kept. Returns whether it did.
async function restoreConfig(backupKey) {
    const { [backupKey]: backup } = await chrome.storage.local.get(backupKey);
    if (!backup) return false;
    await (backup.config ? chrome.storage.local.set({ config: backup.config }) : chrome.storage.local.remove('config'));
    await chrome.storage.local.remove(backupKey);
    return true;
}

const connect = async () => {
    try {
        const b = await chromium.connectOverCDP(`http://127.0.0.1:${args.port}`);
        return { browser: b, context: b.contexts()[0] };
    } catch (e) {
        console.error(`Cannot connect to Chrome on port ${args.port}: ${e.message}`);
        process.exit(1);
    }
};
let { browser, context } = await connect();

// The MV3 service worker sleeps when idle. Opening the popup page wakes it; staying attached keeps it awake.
// A connection doesn't always report a worker that restarts while it is open, so connect again to find it.
const isWorker = (w) => w.url().startsWith(`chrome-extension://${extId}/`);
let worker = context.serviceWorkers().find(isWorker);
if (!worker) {
    const wake = await context.newPage();
    [worker] = await Promise.all([
        context.waitForEvent('serviceworker', { predicate: isWorker, timeout: 3000 }).catch(() => null),
        wake.goto(`chrome-extension://${extId}/popup.html`, { waitUntil: 'domcontentloaded' }).catch(() => {}),
    ]);
    await wake.close();
    if (!worker) {
        await browser.close();
        ({ browser, context } = await connect());
        worker = context.serviceWorkers().find(isWorker);
    }
}
if (!worker) {
    console.error(`Extension ${extId} has no service worker: is it loaded? (run load-extension.mjs after each Chrome start)`);
    await browser.close();
    process.exit(1);
}
worker.on('console', (m) => note(`BG ${m.type()}: ${m.text().slice(0, 500)}`));

if (await worker.evaluate(restoreConfig, BACKUP_KEY)) {
    console.error('Put back the config an earlier run had overridden.');
    note('restored a config left overridden by an earlier run');
}

let page;
const finish = async () => {
    if (overrides)
        await worker.evaluate(restoreConfig, BACKUP_KEY).catch((e) => console.error(`Could not put back the config: ${e.message}`));
    await page?.close().catch(() => {});
    await browser.close();
};
// Ctrl-C or a kill: put the config back before exiting. A crash is covered by the check at the start of the next run.
for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => finish().finally(() => process.exit(130)));
}

try {
    if (overrides) {
        await worker.evaluate(
            async ({ o, backupKey }) => {
                const { config } = await chrome.storage.local.get('config');
                await chrome.storage.local.set({ [backupKey]: { config: config ?? null } });
                await chrome.storage.local.set({ config: { ...config, ...o } });
            },
            { o: overrides, backupKey: BACKUP_KEY },
        );
        note(`config overrides: ${JSON.stringify(overrides)}`);
    }

    // Report keys that exist before this run, so the new tab's report can be found even if the URL changes.
    const keysBefore = await worker.evaluate(async () => Object.keys(await chrome.storage.session.get(null)));
    page = await context.newPage();
    if (!args['no-clear']) {
        const cdp = await context.newCDPSession(page);
        await Promise.all([
            cdp.send('Network.clearBrowserCookies'),
            cdp.send('Network.clearBrowserCache'),
            cdp.send('Storage.clearDataForOrigin', { origin: new URL(args.url).origin, storageTypes: 'all' }),
        ]);
        await cdp.detach();
    }
    page.on('console', (m) => {
        const text = m.text();
        note(`PAGE ${m.type()}: ${text.slice(0, 500)}`);
        const short = text.slice(0, 200);
        if (KEY_LINE.test(text) && !NOISE.test(text) && key.at(-1)?.text !== short) key.push({ at: stamp(), text: short });
    });
    page.on('response', (r) => {
        if (r.request().isNavigationRequest() && r.frame() === page.mainFrame()) {
            const line = `${r.status()} ${r.url()}`;
            http.push(`${stamp()} ${line}`);
            note(`HTTP ${line}`);
        }
    });

    let navError = null;
    try {
        const response = await page.goto(args.url, { waitUntil: 'domcontentloaded', timeout: Number(args['nav-timeout']) * 1000 });
        // A response the site's own service worker serves fires no response event.
        if (!http.length && response) http.push(`${stamp()} ${response.status()} ${response.url()}`);
    } catch (e) {
        navError = e.message.split('\n')[0];
        note(`navigation error: ${navError}`);
    }
    const loaded = Date.now();

    for (const cp of [...new Set([3, 8, waitSec])].sort((a, b) => a - b)) {
        const ms = loaded + cp * 1000 - Date.now();
        if (ms > 0) await new Promise((r) => setTimeout(r, ms));
        const file = path.join(outDir, `t${String(cp).padStart(2, '0')}.png`);
        await page.screenshot({ path: file }).catch((e) => note(`screenshot failed: ${e.message}`));
        if (selectors.length) {
            const states = await page.evaluate(checkSelectors, selectors).catch((e) => [`check failed: ${e.message}`]);
            checks.push(`+${cp}s  ${states.join(' | ')}`);
            note(`selectors +${cp}s: ${states.join(' | ')}`);
        }
    }

    const finalUrl = page.url();
    const title = await page.title().catch(() => '?');
    // This tab's report: by URL, else the one report key that is new since the run began.
    const reports = await worker
        .evaluate(
            async ({ url, before }) => {
                const session = await chrome.storage.session.get(null);
                const tab = (await chrome.tabs.query({})).find((t) => t.url === url);
                const fresh = Object.keys(session).filter((k) => k.startsWith('reports-') && !before.includes(k));
                const k = tab && session[`reports-${tab.id}`] ? `reports-${tab.id}` : fresh.length === 1 ? fresh[0] : null;
                return k ? session[k] : null;
            },
            { url: finalUrl, before: keysBefore },
        )
        .catch((e) => {
            note(`report lookup failed: ${e.message}`);
            return null;
        });
    fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(reports, null, 2));

    const main = reports?.[0]?.state;
    const lines = [
        `URL:       ${args.url}`,
        `Final:     ${finalUrl}`,
        `Title:     ${title}`,
        ...(navError ? [`Nav error: ${navError}`] : []),
        'HTTP:',
        ...http.map((h) => `  ${h}`),
        main
            ? `Autoconsent (main frame): lifecycle=${main.lifecycle} detectedCmps=${JSON.stringify(main.detectedCmps)} ` +
              `detectedPopups=${JSON.stringify(main.detectedPopups)} clicks=${main.clicks} selfTest=${JSON.stringify(main.selfTest)}` +
              (main.heuristicPatterns?.length ? ` heuristicPatterns=${JSON.stringify(main.heuristicPatterns)}` : '')
            : 'Autoconsent (main frame): no report (the content script did not run, or the page failed to load)',
        'Key log lines:',
        ...(key.length ? key.slice(0, 40).map((k) => `  ${k.at} ${k.text}`) : ['  (none)']),
        ...(checks.length ? ['Selectors:', ...checks.map((c) => `  ${c}`)] : []),
        `Screenshots and logs: ${outDir}`,
    ];
    console.log(lines.join('\n'));
} finally {
    fs.writeFileSync(path.join(outDir, 'log.txt'), log.join('\n') + '\n');
    await finish();
}
