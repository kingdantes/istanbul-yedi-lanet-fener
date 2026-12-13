# İstanbul: Yedi Lanet — Fener v0.20

Third-person exploration prototype. The original visual-approval stage remains in force. This separate repository is not the previous isometric RPG.

- `Ana-talimat.txt`, `Ek-talimat.txt`: binding design requirements.
- `GELISTIRME.md`: development history, including current limitations.
- `game.js`, `ui.html`, image files: sources.
- `Fener.html`: standalone v0.20 build supplied with the original package. A clean rebuild has passed CI; the tested generated HTML is included in the run artifact.

## Rebuild

Use Node.js 22 and npm. Run `npm ci` and `node build.mjs`. Open the generated `Fener.html` in a WebGL 2-capable browser, or serve it with `python -m http.server 8000 --bind 127.0.0.1`.

## Real browser smoke test

```sh
python -m pip install -r tests/requirements.txt
python -m playwright install --with-deps chromium
python tests/webgl_smoke.py
```

Tests start a local HTTP server, probe WebGL 2, load the actual game without substituting a renderer, run built-in scene assertions, navigate to three locations, capture screenshots, and report runtime/console errors. A failure is not counted as a pass. Artifacts are stored in `artifacts/`. SwiftShader is a software renderer, not a physical-GPU FPS benchmark.

GitHub Actions workflow `Fener build and WebGL` checks out the source, installs locked dependencies, performs a clean build and runs the smoke test. It runs on relevant main pushes, pull requests and manual dispatch. The runner is pinned to Ubuntu 24.04 for Playwright compatibility. It does not deploy. This repository is public. Standard GitHub-hosted runners are free for public repositories; other usage restrictions may apply. ChatGPT/Codex quotas are separate.

## Codex Cloud

Select this repository in a new environment, use Node 22, Python 3, and setup commands from `codex-setup.sh`. Setup requires access to npm, Python package hosts, Chromium downloads, and the OS package repositories. Keep general agent internet access restricted to project needs. The setup script must be tested in the target environment; WebGL is not guaranteed there. GitHub Actions is a separate test environment and does not change ordinary chat's capabilities.

## Verified CI baseline — 13 December 2026

[Run #2](https://github.com/kingdantes/istanbul-yedi-lanet-fener/actions/runs/49103401791) passed locked dependency installation, clean compilation and actual Chromium WebGL 2 rendering using SwiftShader. Four screenshots and a JSON report were saved in [the run artifact](https://github.com/kingdantes/istanbul-yedi-lanet-fener/actions/runs/49103401791/artifacts/16671432770). No browser errors were reported. Physical GPU performance, visual approval and Codex Cloud environment setup remain unverified. Artifacts expire after seven days.

## Visual-pass branches

The tracked Fener.html is the archived v0.20 baseline. Rebuild from current sources with npm ci && node build.mjs to test newer branches. Set CHROME to a compatible Chromium binary for either browser test. Run python tests/touch_smoke.py to exercise landscape joystick and camera input using emulated touch; it is not a physical-device or FPS test.
