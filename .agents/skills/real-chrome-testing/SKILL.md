---
name: real-chrome-testing
description: Test autoconsent on a site in a real Google Chrome on this machine, with the unpacked autoconsent extension, the user's own internet connection (or a VPN the user switches on for another region), screenshots and autoconsent's logs. Use when a site shows bot walls or "access denied" to Playwright or the regional proxies, when CI can't reach a site, or when the user asks to test in a real or local browser. Do NOT use for routine regional verification of a rule change (use the proxy-testing skill), or when the proxies or Oxylabs (the oxylabs-testing skill) get the real site.
---

# Test a site in a real Chrome

This is the "direct connection" step of [proxy-testing](../proxy-testing/SKILL.md)'s escalation (proxies, then Oxylabs, then direct). It starts a separate, ordinary Google Chrome with its own profile and the unpacked autoconsent extension, and drives it over the DevTools port: no automation flags, and traffic goes over this machine's own connection, often a home IP. Some bot walls still detect the DevTools connection, but far fewer than block Playwright or the datacenter proxies.

The scripts in [`scripts/`](scripts/) do the driving, with the repo's own Playwright (`connectOverCDP`, which attaches to a running Chrome and adds no automation flags). Run them from the repository root:

| Script | What it does |
|--------|--------------|
| [`chrome.sh <profile-dir> [port]`](scripts/chrome.sh) | Starts the separate Chrome with a DevTools port (default 9333). Blocks until Chrome exits, so run it in the background. |
| [`load-extension.mjs [dist/addon-mv3] [port]`](scripts/load-extension.mjs) | Loads the unpacked extension over CDP and prints its extension ID. |
| [`test-site.mjs --ext-id … --url … --out …`](scripts/test-site.mjs) | Runs one test: clears cookies and storage, opens the URL, takes screenshots, and prints the main frame's autoconsent state and its key log lines. Run it without arguments for every option. |

## Setup

1. **Build:** check out the branch under test, run `npm ci` if `node_modules` is missing or `package-lock.json` changed, then `npm run prepublish` to build `dist/addon-mv3`.
2. **Start Chrome:** in the background, with a profile folder in a temporary directory, never the user's own Chrome profile. Note the background task's ID; you stop Chrome with it at the end.
   ```bash
   .agents/skills/real-chrome-testing/scripts/chrome.sh <tmp>/chrome-profile 9333
   ```
3. **Load the extension:** this prints the extension ID, which every test needs.
   ```bash
   node .agents/skills/real-chrome-testing/scripts/load-extension.mjs dist/addon-mv3
   ```
   Chrome forgets the extension when it exits. Load it again after every Chrome start, and after every `npm run prepublish`, or the test runs the old build. If it fails, Chrome is too old or the flag is missing: ask the user to load it by hand as the script's message says.

## Region

There are no proxies here: the test runs from wherever this machine's connection exits. Ask the user where their own connection is. For other regions, the user switches their VPN, which is their action, so ask and wait. Group the tests so each region is visited once: the home connection first, then one VPN region at a time.

Before each region's tests, check where the connection exits:

```bash
curl -s https://ipinfo.io/json | grep -E '"(country|region|org)"'
```

`org` tells you whether this is a home ISP or a datacenter. VPN exits are almost always datacenters, so a VPN can hit the same IP blocks as the proxies.

## Running a test

```bash
node .agents/skills/real-chrome-testing/scripts/test-site.mjs --ext-id <id> --url <url> \
  --out <tmp>/shots/<site>-<region> --wait 30 --selectors '<popup selector>,<button selector>'
```

- **`--out`:** use a new folder per run. The screenshots are named `t03.png`, `t08.png` and `t<wait>.png`, counted from DOMContentLoaded. `log.txt` has every console line, and `report.json` has the extension's report for every frame.
- **`--selectors`:** list the elements of the popup in question. The summary says whether each is visible at each screenshot.
- **`--config`:** changes the extension's config for this run only. The original is kept in the extension's storage meanwhile, and the next run puts it back if a run was killed before it could. Examples:
  - `'{"disabledCmps":["<rule>"]}'` shows whether another rule or the heuristic handles the site without that rule.
  - `'{"heuristicMode":"tier2"}'` matches the proxy harness's default. The extension's default is `tier1`, which leaves out popups whose only button is Accept.
- **`--no-clear`:** keeps cookies and storage, for example to rerun after the user clicked through a challenge page.
- **GPC:** the extension doesn't send Global Privacy Control, unlike the proxy harness's default. Keep that in mind when a CMP behaves differently under GPC.

Run tests one at a time: each run clears the profile's cookies and site storage.

## Reading the results

Always open the last screenshot with the Read tool. autoconsent can report success while the popup is still on screen.

The summary's main-frame state:

| State | Meaning |
|-------|---------|
| `lifecycle=done`, the rule in `detectedPopups`, `clicks` > 0 | It opted out. A key log line `<rule>: opt out result true` confirms it. |
| `lifecycle=cmpDetected`, `detectedPopups=[]` | The CMP is on the page, but no popup showed: consent was already stored, or the page reloaded after opt-out. |
| `lifecycle=started`, nothing detected, repeated `Trying heuristic rules` lines | Nothing matched. If a popup is visible, it isn't handled. |
| No report | The content script didn't run, or the page failed to load. Check the screenshots and `log.txt`. |

The summary shows the main frame only. For a CMP inside an iframe, look at the other frames in `report.json` and at the `Found CMP` lines in `log.txt`. Where the CMP writes a consent signal, check it as extra evidence, for example the `us_privacy` string in later request URLs (`1YYN` = opted out of sale).

## Telling blocks apart

| What you see | What it means |
|--------------|---------------|
| Loads from the home connection, blocked from proxies or VPNs | The site blocks datacenter IPs. The rule may be fine, but CI can't test the site. |
| Same 403 or error page from home and VPN alike | Blocked by location, or allowed only from one country. Try that country's VPN if the user has one. |
| `ERR_HTTP2_PROTOCOL_ERROR` or a connection reset, and `curl -s -o /dev/null -w '%{http_code}' <url>` returns `000` | A firewall is dropping this IP. It's not about the browser. |
| Loads with curl, blocked in Chrome | Browser fingerprinting. Ask the user to solve the challenge in the debug window, then rerun with `--no-clear`. Never solve captchas yourself. |
| Age gate needing an ID check, or a login | Stop: untestable. Don't enter any credentials or personal data. |
| Pay-or-accept dialog ("reject and subscribe") | Out of scope. autoconsent shouldn't act on it. |

## Gotchas

- **Several sites in a loop:** pass each URL and selector list as its own quoted argument. zsh doesn't split a variable into words, so `set -- $spec` loops break.
- **Slow VPNs:** navigation can hit its timeout (`--nav-timeout`, 45 s). The script still takes its screenshots, counted from the failure. Raise `--nav-timeout` or `--wait` if the page was still loading.
- **Adult sites:** warn the user before sharing a screenshot folder that has explicit content.

## Cleanup

Stop Chrome with the background task's ID (TaskStop), never with `pkill`: the user's own Chrome runs on the same machine. You can keep the profile folder for another run.
