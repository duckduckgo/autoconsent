#!/usr/bin/env bash
# Start a separate Google Chrome instance for autoconsent testing, with its own profile and a DevTools port.
#
#   chrome.sh <profile-dir> [port]
#
# Run it in the background: it blocks until Chrome exits. The profile directory must not be the user's own Chrome
# profile (Chrome refuses remote debugging on the default profile). --enable-unsafe-extension-debugging lets
# load-extension.mjs load the unpacked extension over CDP, since branded Chrome ignores --load-extension.
# Set CHROME_BIN to use another Chrome build.
set -euo pipefail

if [ $# -lt 1 ]; then
    sed -n '2,9p' "$0"
    exit 1
fi
profile="$1"
port="${2:-9333}"

if [ -z "${CHROME_BIN:-}" ]; then
    for candidate in \
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
        "$(command -v google-chrome 2>/dev/null || true)" \
        "$(command -v google-chrome-stable 2>/dev/null || true)"; do
        if [ -n "$candidate" ] && [ -x "$candidate" ]; then
            CHROME_BIN="$candidate"
            break
        fi
    done
fi
if [ -z "${CHROME_BIN:-}" ]; then
    echo "Google Chrome not found: set CHROME_BIN" >&2
    exit 1
fi

mkdir -p "$profile"
exec "$CHROME_BIN" \
    --user-data-dir="$profile" \
    --remote-debugging-port="$port" \
    --enable-unsafe-extension-debugging \
    --no-first-run \
    --no-default-browser-check \
    about:blank
