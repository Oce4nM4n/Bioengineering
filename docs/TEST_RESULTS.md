# Test results — 27020 Bioengineering content site

Generated from live command output (2026-12-08). Re-run to refresh.

## Commands and results

| Test | Command | Result |
|---|---|---|
| Content validation | `npm run validate` | 6 modules, 77 calculators, 25 simulations — 0 errors, 0 warnings |
| Content audit | `npm run audit` | 6 modules, 77 calculators, 25 simulations — all audit checks passed |
| Part files | `npm run check:content` | 348 files OK across 6 modules |
| Numeric claims | `npm run check:numbers` | 1,494 numeric claims re-derived; all agree; 6,052 strings skipped as non-arithmetic |
| Build | `npm run build` | 6 modules, 61 topics, 164 formulas, 186 examples, 77 calculators, 25 simulations, 257 practice, 1,807 search records, 2,712 links, 0 broken |
| Unit tests | `npm test` | 161 tests: 161 pass, 0 fail |

## Test failures

None. Every command in the `npm run check` suite exited successfully.

6 of 6 commands exited successfully.

## Scope note

This file covers the whole site (all six modules). The unit-test suite (`npm test`) passes in full (161/161).

The end-to-end suite (`npm run test:e2e`, driven through Chromium via Playwright) could not be executed in this environment because no Chromium browser is installed for Playwright (`Executable doesn't exist`). That is an environmental limitation, not a content or code failure — the build-time link, LaTeX and content checks that `npm run check` runs all pass.
