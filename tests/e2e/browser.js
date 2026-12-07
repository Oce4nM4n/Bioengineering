/* browser.js — find a usable Chromium for Playwright.
 *
 * Playwright pins an exact browser revision, and that revision is not always
 * the one present on the machine.  Rather than fail on a missing download,
 * look for any usable Chromium build in the Playwright cache and fall back
 * to it.  The headless shell is preferred; a full Chromium works too.
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

function resolveBrowserExecutable() {
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH ||
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright');
  if (!fs.existsSync(cache)) return null;

  const candidates = [];
  const dirs = fs.readdirSync(cache)
    .filter((d) => /^(chromium_headless_shell|chromium)-\d+$/.test(d))
    .sort()
    .reverse();
  for (const d of dirs) {
    const base = path.join(cache, d);
    candidates.push(
      path.join(base, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell'),
      path.join(base, 'chrome-headless-shell-mac', 'chrome-headless-shell'),
      path.join(base, 'chrome-mac-arm64', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
      path.join(base, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
      path.join(base, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing')
    );
  }
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

/* Launch options for a Chromium that is actually present. */
function launchOptions() {
  const exe = resolveBrowserExecutable();
  return exe ? { executablePath: exe } : {};
}

module.exports = { resolveBrowserExecutable, launchOptions };
