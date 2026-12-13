"""Chromium WebGL regression for Fener paving, roof masks and rain transitions."""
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
    prefix = 'v33' if BASELINE else 'v34'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None,
                    args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
                p = browser.new_page(viewport={'width': 960, 'height': 540}, device_scale_factor=1)
                p.set_default_timeout(120000)
                errors = []
                p.on('pageerror', lambda e: errors.append(str(e)))
                p.on('console', lambda m: errors.append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
                info = p.evaluate("""() => {
                    const gl = document.createElement('canvas').getContext('webgl2');
                    const ext = gl?.getExtension('WEBGL_debug_renderer_info');
                    return gl && [gl.getParameter(gl.VERSION),gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)];
                }""")
                assert info and 'WebGL 2' in info[0], info
                p.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded')
                p.wait_for_function("window.fenerDiagnostics?.().renderedFrames>1 || document.querySelector('#loading')?.textContent.includes('açılamadı')")
                assert not errors, errors
                checks = p.evaluate('window.sonuc')
                assert checks and all(checks.values()), [k for k, v in checks.items() if not v]
                print('SCENE', len(checks), flush=True)
                state = lambda:p.evaluate('window.fenerDiagnostics()')

                def frames(n=3):
                    p.wait_for_function('(n)=>window.fenerDiagnostics().renderedFrames>=n', arg=state()['renderedFrames']+n)

                def settings(profile, wet=None):
                    p.locator('#prefs').click()
                    p.locator('#quality').select_option(index=profile)
                    if wet is not None:
                        p.locator('#wet').set_checked(wet)
                    p.locator('#options [data-close]').click()
                    frames()

                def step(key, expr):
                    p.keyboard.down(key)
                    try:
                        p.wait_for_function(expr)
                    finally:
                        p.keyboard.up(key)
                    frames()
                    print('MOVE',key,round(state()['x'],3),round(state()['z'],3),flush=True)

                def look(dx,dy):
                    p.mouse.move(520,280)
                    p.mouse.down()
                    p.mouse.move(520+dx,280+dy,steps=5)
                    p.mouse.up()
                    frames()

                def shot(name):
                    p.screenshot(path=str(OUT/(prefix+'-'+name+'.png')), timeout=120000)
                    assert not errors, errors

                settings(1)
                step('w','()=>window.fenerDiagnostics().z<6.37')
                look(-28,52)
                assert state()['pitch']>.3 and state()['yaw']>.12
                settings(2)
                wet = state()
                if not BASELINE:
                    assert wet['stoneWater']>.8 and wet['stoneExposure']>.9 and wet['stoneReflectors']>=2
                shot('pazar-yagmur')
                if not BASELINE:
                    settings(1,False)
                    p.wait_for_function('()=>window.fenerDiagnostics().stoneWater<.17 && window.fenerDiagnostics().rainAmount<.09')
                    settings(2)
                    dry = state()
                    assert dry['stoneWater']<.17 and abs(wet['z']-dry['z'])<.09 and abs(dry['pitch']-wet['pitch'])<.001
                    shot('pazar-kuru')
                    settings(0,True)
                    p.wait_for_function('()=>window.fenerDiagnostics().stoneWater>.45')
                    low = state()
                    assert low['stoneLightBudget']==0 and low['stoneReflectors']==0
                    look(28,-52)
                    step('a','()=>window.fenerDiagnostics().x<-1.18')
                    covered = state()
                    assert covered['stoneExposure']<.20 and covered['roofCover']>2.25 and covered['marketRoof']>2.25, covered
                    step('d','()=>window.fenerDiagnostics().x>-.42')
                    outside = state()
                    assert outside['stoneExposure']>.95 and outside['roofCover']==0
                    result={'webgl':info,'checks':len(checks),'wet':round(wet['stoneWater'],3),'dry':round(dry['stoneWater'],3),
                            'reflectors':wet['stoneReflectors'],'covered_exposure':round(covered['stoneExposure'],3),
                            'outside_exposure':outside['stoneExposure'],'low_profile_budget':low['stoneLightBudget'],'errors':errors}
                    (OUT/'wet-street-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                browser.close()
        finally:
            server.shutdown()

if __name__ == '__main__':
    main()
