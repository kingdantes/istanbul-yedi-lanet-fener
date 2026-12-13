# İstanbul: Yedi Lanet — Fener v0.20

Third-person exploration prototype. The original visual-approval stage remains in force. This separate repository is not the previous isometric RPG.

- `Ana-talimat.txt`, `Ek-talimat.txt`: binding design requirements.
- `GELISTIRME.md`: development history, including current limitations.
- `game.js`, `ui.html`, image files: sources.
- `Fener.html`: standalone v0.20 build supplied with the original package (not yet verified as a clean build).

## Rebuild

Use Node.js 22 and npm. Run `npm ci` and `node build.mjs`. Open the generated `Fener.html` in a WebGL 2-capable browser, or serve it with `python -m http.server 8000 --bind 127.0.0.1`.

## Real browser smoke test

```sh
python -m pip install -r tests/requirements.txt
python -m playwright install --with-deps chromium
python tests/webgl_smoke.py
```

Tests start a local HTTP server, probe WebGL 2, load the actual game without substituting a renderer, run built-in scene assertions, navigate to three locations, capture screenshots, and report runtime/console errors. A failure is not counted as a pass. Artifacts are stored in `artifacts/`. SwiftShader is a software renderer, not a physical-GPU FPS benchmark.

GitHub Actions workflow `Fener build and WebGL` checks out the source, installs locked dependencies, performs a clean build and runs the smoke test. It runs on main pushes, pull requests and manual dispatch. It does not deploy. This repository is public. Standard GitHub-hosted runners are free for public repositories; other usage restrictions may apply. ChatGPT/Codex quotas are separate.

## Codex Cloud

Select this repository in a new environment, use Node 22, Python 3, and setup commands from `codex-setup.sh`. Setup requires access to npm, Python package hosts, Chromium downloads, and the OS package repositories. Keep general agent internet access restricted to project needs. The setup script must be tested in the target environment; WebGL is not guaranteed there. GitHub Actions is a separate test environment and does not change ordinary chat's capabilities.
