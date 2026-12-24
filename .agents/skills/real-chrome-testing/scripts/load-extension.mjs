#!/usr/bin/env node
// Load the unpacked autoconsent extension into the debug Chrome over CDP and print its extension ID.
//
//   node load-extension.mjs [path to dist/addon-mv3] [port]
//
// Waits up to 15 s for Chrome's DevTools port. Needs Chrome started by chrome.sh (--enable-unsafe-extension-debugging).
// Chrome forgets extensions loaded this way when it exits: run this again after every start, and after every build.
import path from 'node:path';
import { chromium } from 'playwright';

const [extPath = 'dist/addon-mv3', portArg] = process.argv.slice(2);
const port = Number(portArg || 9333);

let browser;
for (let i = 0; i < 30 && !browser; i++) {
    browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`).catch(() => null);
    if (!browser) await new Promise((r) => setTimeout(r, 500));
}
if (!browser) {
    console.error(`No Chrome DevTools endpoint on port ${port}: is chrome.sh running?`);
    process.exit(1);
}

const session = await browser.newBrowserCDPSession();
try {
    const { id } = await session.send('Extensions.loadUnpacked', { path: path.resolve(extPath) });
    console.log(id);
} catch (e) {
    console.error(`Extensions.loadUnpacked failed: ${e.message}`);
    console.error('Load the folder by hand instead: chrome://extensions > Developer mode > Load unpacked, then copy the ID.');
    process.exitCode = 1;
}
await session.detach();
// For a browser connected over CDP, close() only disconnects: Chrome keeps running.
await browser.close();
