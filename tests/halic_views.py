"""Compare the actual Haliç view from the belvedere and the west pier in Chromium."""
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
                def camera(dx):
                    before=st()['yaw']
                    p.mouse.move(480,255);p.mouse.down();p.mouse.move(480+dx,255,steps=6);p.mouse.up()
                    after=st()['yaw']
                    assert abs(after-before)>1.4,(before,after)
                prefix='v29' if BASELINE else 'v30'
                quality(1)
                p.locator('#prefs').click()
                p.locator('#garden').click()
                frames()
                select('Servili Seyir Terası',[64,-13.25])
                walk('w','x > 63.84')
                # Turn toward the lookout without changing the world position directly.
                walk('a','z < -12.87')
                p.wait_for_function('window.fenerDiagnostics().routeArrived')
                assert p.locator('#place').inner_text()=='Servili Seyir Terası'
                camera(-262)
                quality(2);frames();shot(prefix+'-halic-teras.png')
                if not BASELINE:
                    s=st()
                    assert s['skylineVisible'] and s['skylineBatches']<32
                p.locator('#prefs').click();p.locator('#pier').click()
                quality(2);frames()
                if not BASELINE:
                    p.wait_for_function('window.fenerDiagnostics().reflectionVisible && window.fenerDiagnostics().reflectionUpdates > 0')
                shot(prefix+'-halic-iskele.png')
                if not BASELINE:
                    before=st()
                    p.locator('#prefs').click()
                    p.locator('#skyMode').select_option('storm')
                    p.locator('#options [data-close]').click()
                    p.wait_for_function("(a) => {let b=window.fenerDiagnostics();return b.rainAmount>a.rainAmount+.03 && b.fogDensity>a.fogDensity+.0002 && b.reflectionUpdates>a.reflectionUpdates+2}",arg=before)
                    storm=st()
                    shot(prefix+'-halic-firtina.png')
                    result={'checks':len(checks),'skyline_batches':storm['skylineBatches'],'reflection_updates':storm['reflectionUpdates'],'normal_fog':round(before['fogDensity'],5),'storm_fog':round(storm['fogDensity'],5),'arrival':True,'errors':errors}
                    (OUT/'halic-render-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                assert not errors,errors
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
