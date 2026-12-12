# ND02 Week 04 — WS28P Smart Hardware Dashboard (07C)

New, derived Vanilla TypeScript application. Instructor source is **not bundled**. `prepare.ps1` extracts the SDK and four unchanged codecs from the local Git commit `cfd2302` of [hardware-interface-workshop](https://github.com/drsanti/hardware-interface-workshop) and links the existing `web-app/node_modules` directory. It does not install, flash, pull, modify the instructor checkout, or open hardware. Run it only once in a fresh extracted kit folder. It refuses to overwrite existing preparation outputs. The copied SDK, codecs, package metadata and junction are ignored by Git; a future clone requires preparation and the same instructor repository and dependencies. Check applicable permissions/license before redistribution. Do not run install or automatic fix through the junction.

## Start on Windows

1. Disconnect previous workshop, stop its development server if desired.
2. Open PowerShell at the extracted kit folder. Inspect `prepare.ps1`. Run `& .\prepare.ps1` (if blocked by policy, do not bypass it; paste the script body into a terminal after replacing `$root = $PSScriptRoot` with `$root = (Get-Location).Path`).
3. `node --experimental-strip-types --test tests/logic.test.mjs`
4. `vp --version`; `vp dev` then open `http://localhost:5176/` (strict port).
5. Connect USB from the page, select the actual WS28P port and wait for BoardInfo. No commands until ready and the reported model is WS28P. Battery may take ~10 seconds.
6. `vp build` and `vp preview` after disconnecting and stopping dev; preview port 4176. Full Vite+ build and hardware behavior are not verified in the authoring environment.

## Design

One `BoardSession` from original SDK; runtime `BoardInfo.caps` controls IMU, battery, RTC and button panels. Speaker is model-gated (no dedicated CAP bit). No LED/MIC controls are implemented. Only actual decoded frames populate device fields; no fake telemetry. RTC shows latest received BoardInfo, not a ticking synthetic clock. Battery and IMU mark stale samples. Automatic shake Beep is opt-in and resets on disconnection/stale motion. Shake detection runs on every accepted IMU sample, UI is throttled to about 10 updates/s. Threshold range intentionally 16–40, default 18; rearm strictly below 0.7 × threshold. Count represents detection, not sound. Busy guard allows only one outstanding command; automatic Beep is skipped, not queued, while busy. Volume 1–30%, play uses one requested loop. Manual Stop disarms automatic Beep. Actual ACK return code is logged; timeout is unconfirmed, no automatic retry. USB removal event conservatively invalidates the session even if a different serial device was removed. The original SDK's read loop can stop without updating connection state; stale motion and unplug handling are partial mitigations, not proof of reliable fault detection. Use Disconnect if data ceases; no safety-critical use.

## Original sources (pinned)

- [SDK](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/web-app/sdk)
- [Battery, IMU, Key and Time codecs](https://github.com/drsanti/hardware-interface-workshop/tree/cfd2302/demos/src/lib/wire)

## Verification

The eight pure logic tests were run in Linux Node 22.16.0: 8/8 pass. No instructor SDK/dependency installation or real serial session was available in that environment. Full typecheck, Vite build, browser UI and physical hardware require owner verification. This is a candidate, not an accepted integrated hardware result.
