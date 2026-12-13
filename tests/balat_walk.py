"""Play the Balat passage through a real WebGL viewport, including the chunk seam."""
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
                quality(1)
                if not BASELINE:select('Balat Geçidi',[-31.2,0])
                walk('w','z < .59')
                walk('a','x < -25.5')
                p.mouse.move(610,265);p.mouse.down();p.mouse.move(348,265,steps=6);p.mouse.up()
                assert abs(st()['yaw']-1.572)<.02
                quality(2);frames();shot('v27-balat-once.png' if BASELINE else 'v28-balat-gecidi.png')
                if not BASELINE:
                    quality(1)
                    walk('w','x < -31.02',False)
                    p.wait_for_function('window.fenerDiagnostics().routeArrived && window.fenerDiagnostics().roofCover > 3.9')
                    assert p.locator('#place').inner_text()=='Balat Geçidi'
                    p.keyboard.press('m');assert 'Balat Geçidi' in p.locator('#hint').inner_text();shot('v28-balat-rotasi.png')
                    p.locator('#world [data-close]').click()
                    shade=round(st()['roofCover'],3)
                    select('Çinili Han',[-58,0])
                    walk('w','x < -57.1')
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    end=st();assert end['chunk'][0]==-1 and end['roofCover']==0
                    assert not p.locator('#contextNotice').is_visible()
                    result={'checks':len(checks),'covered_at_gate':shade,'han_x':round(end['x'],3),'west_chunk':end['chunk'][0],'arrival':True,'errors':errors}
                    (OUT/'balat-walk-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                assert not errors,errors
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
