#!/usr/bin/env bash
set -euo pipefail
npm ci
node build.mjs
python -m venv .venv
.venv/bin/python -m pip install -r tests/requirements.txt
.venv/bin/python -m playwright install --with-deps chromium
