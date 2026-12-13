"""Exercise the Fener streetscape, actual keyboard travel and roof-safe camera."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT=Path(os.getenv('FENER_TEST_ROOT',Path(__file__).resolve().parents[1]))
OUT=Path(os.getenv('FENER_TEST_OUT',ROOT/'artifacts'))
BASELINE=os.getenv('FENER_BASELINE')=='1'

def main():
    OUT.mkdir(exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
                p=browser.new_page(viewport={'width':960,'height':540})
                p.set_default_timeout(120000)
                errors=[]
                p.on('pageerror',lambda e:errors.append(str(e)))
                p.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'shader error' in m.text.lower() else None)
                p.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded')
                p.wait_for_function('window.fenerDiagnostics?.().renderedFrames > 1')
                checks=p.evaluate('window.sonuc')
                assert checks and all(checks.values()), [k for k,v in checks.items() if not v]
                print('SCENE',len(checks),flush=True)
                st=lambda:p.evaluate('window.fenerDiagnostics()')
                def frames(n=4):
                    p.wait_for_function('(i)=>window.fenerDiagnostics().renderedFrames>=i',arg=st()['renderedFrames']+n)
                def quality(index):
                    p.locator('#prefs').click();p.locator('#quality').select_option(index=index);p.locator('#options [data-close]').click()
                def walk(key,condition,run=True):
                    if run:p.keyboard.down('Shift')
                    p.keyboard.down(key)
                    try:p.wait_for_function('window.fenerDiagnostics().'+condition)
                    except Exception:
                        print('STOP',key,st(),flush=True)
                        raise
                    finally:
                        p.keyboard.up(key)
                        if run:p.keyboard.up('Shift')
                    print('WALK',key,round(st()['x'],3),round(st()['z'],3),flush=True)
                def select(name,point):
                    p.keyboard.press('m')
                    p.locator('#destination').select_option(name)
                    assert st()['routeName']==name and st()['marker']==point and st()['route']>0
                    p.locator('#world [data-close]').click()
                    assert p.locator('#view').evaluate('(e)=>e===document.activeElement')
                def shot(name):
                    p.screenshot(path=str(OUT/name),timeout=120000)
                prefix='v30' if BASELINE else 'v31'
                quality(1)
                if not BASELINE:select('Cumba Sokağı',[0,-15.5])
                walk('w','z < -11.72')
                p.mouse.move(545,286);p.mouse.down();p.mouse.move(433,210,steps=5);p.mouse.up()
                assert .63<st()['yaw']<.72 and st()['pitch']<-.20
                quality(2);frames();shot(prefix+'-fener-cumba.png')
                if not BASELINE:
                    quality(1)
                    p.keyboard.press('r')
                    p.wait_for_function('Math.abs(window.fenerDiagnostics().yaw)<.002')
                    walk('w','z < -15.2',False)
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    arrived=st()
                    assert arrived['roofCover']==0 and p.locator('#place').inner_text()=='Cumba Sokağı'
                    p.keyboard.press('m');assert 'Cumba Sokağı' in p.locator('#hint').inner_text()
                    shot(prefix+'-cumba-rotasi.png')
                    p.locator('#world [data-close]').click()
                    select('Haliç İskelesi',[15,-48])
                    walk('w','z < -26.1')
                    assert st()['route']>0 and st()['routeName']=='Haliç İskelesi'
                    assert not p.locator('#contextNotice').is_visible()
                    result={'checks':len(checks),'arrived_at':round(arrived['z'],3),'onward_z':round(st()['z'],3),'errors':errors}
                    (OUT/'cumba-walk-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                assert not errors,errors
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
