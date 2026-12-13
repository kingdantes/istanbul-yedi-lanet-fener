"""Real Chromium walk and close inspection of two furnished market stalls."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os

from playwright.sync_api import sync_playwright

ROOT = Path(os.getenv('FENER_TEST_ROOT', Path(__file__).resolve().parents[1]))
OUT = Path(os.getenv('FENER_TEST_OUT', ROOT / 'artifacts'))
BASELINE = os.getenv('FENER_BASELINE') == '1'

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    prefix = 'v32' if BASELINE else 'v33'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None,
                    args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
                page = browser.new_page(viewport={'width': 960, 'height': 540}, device_scale_factor=1)
                page.set_default_timeout(90000)
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
                webgl = page.evaluate("""() => {
                    const gl=document.createElement('canvas').getContext('webgl2');
                    const ext=gl?.getExtension('WEBGL_debug_renderer_info');
                    return gl && [gl.getParameter(gl.VERSION),gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)];
                }""")
                assert webgl and 'WebGL 2' in webgl[0], webgl
                page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded')
                page.wait_for_function("window.fenerDiagnostics?.().renderedFrames > 1 || document.querySelector('#loading')?.textContent.includes('açılamadı')")
                assert not errors, errors
                checks = page.evaluate('window.sonuc')
                assert checks and all(checks.values()), [k for k, v in checks.items() if not v]
                print('SCENE', len(checks), flush=True)
                state = lambda: page.evaluate('window.fenerDiagnostics()')

                def wait(expr, arg=None):
                    page.wait_for_function(expr, arg=arg)

                def tick(n=4):
                    wait('(n)=>window.fenerDiagnostics().renderedFrames>=n', state()['renderedFrames']+n)

                def walk(key, stop, sprint=False):
                    if sprint:
                        page.keyboard.down('Shift')
                    page.keyboard.down(key)
                    try:
                        wait(stop)
                    finally:
                        page.keyboard.up(key)
                        if sprint:
                            page.keyboard.up('Shift')
                    tick(2)
                    print('WALK', key, round(state()['x'],3), round(state()['z'],3), flush=True)

                def aim(delta_x, delta_y):
                    page.mouse.move(550, 290)
                    page.mouse.down()
                    page.mouse.move(550+delta_x, 290+delta_y, steps=6)
                    page.mouse.up()
                    tick(2)

                def settings(index):
                    page.locator('#prefs').click()
                    page.locator('#quality').select_option(index=index)
                    page.locator('#options [data-close]').click()

                def shot(label):
                    page.screenshot(path=str(OUT / (prefix+'-'+label+'.png')), timeout=90000)
                    return state()

                settings(1)
                page.keyboard.press('m')
                page.locator('#destination').select_option('Pazar Saçağı')
                page.locator('#world [data-close]').click()
                walk('w', '()=>window.fenerDiagnostics().z<6.48')
                aim(-144, 40)
                assert .80 < state()['yaw'] < 1.00, state()['yaw']
                for _ in range(2):
                    page.mouse.wheel(0,-142)
                settings(2);tick(3)
                orchard = shot('meyve-tezgahi')
                settings(1)
                aim(144,-40)
                wait('()=>Math.abs(window.fenerDiagnostics().yaw)<.002')
                walk('a', '()=>window.fenerDiagnostics().x<-.95')
                wait('()=>window.fenerDiagnostics().routeArrived && window.fenerDiagnostics().marketRoof>2.25')
                if not BASELINE:
                    wait("()=>document.querySelector('#place').textContent==='Pazar Saçağı'")
                walk('d', '()=>window.fenerDiagnostics().x>-.13')
                walk('w', '()=>window.fenerDiagnostics().z<-6.38', True)
                aim(188, 36)
                assert -1.25 < state()['yaw'] < -1.05
                for _ in range(3):
                    page.mouse.wheel(0,-145)
                settings(2);tick(5)
                vessels = shot('comlek-tezgahi')
                assert not errors, errors
                result = dict(webgl=webgl, scene_checks=len(checks), orchard={k:orchard[k] for k in ('x','z','yaw','pitch','cameraDistance','drawCalls','triangles')}, vessels={k:vessels[k] for k in ('x','z','yaw','pitch','cameraDistance','drawCalls','triangles')}, errors=errors)
                (OUT/(prefix+'-market-stock.json')).write_text(json.dumps(result,indent=2))
                print(json.dumps(result), flush=True)
                browser.close()
        finally:
            server.shutdown()

if __name__ == '__main__':
    main()
