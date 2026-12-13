"""Walk the Servili Köşk staircase, pavilion, belvedere and eastern ramp in Chromium."""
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
                quality(1)
                p.locator('#prefs').click()
                p.locator('#garden').click()
                frames()
                assert abs(st()['y']-2.16)<.01
                walk('s','x < 38.7')
                assert abs(st()['y'])<.01
                quality(2);frames();shot('v28-kosk-once.png' if BASELINE else 'v29-kosk-merdiveni.png')
                if not BASELINE:
                    quality(1)
                    select('Köşk Merdiveni',[43,0])
                    walk('w','x > 43',False)
                    mid=st()
                    assert 43<=mid['x']<43.49 and 1.24<=mid['y']<=1.28,mid
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    select('Servili Köşk',[64,0])
                    walk('w','x > 63.8')
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    assert st()['roofCover']==6.89
                    quality(2);frames();shot('v29-kosk-ici.png')
                    quality(1)
                    select('Servili Seyir Terası',[64,-13.25])
                    walk('a','z < -13.02')
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    assert st()['roofCover']==0 and p.locator('#place').inner_text()=='Servili Seyir Terası'
                    p.keyboard.press('m')
                    assert 'Servili Seyir Terası' in p.locator('#hint').inner_text()
                    p.locator('#world [data-close]').click()
                    camera(-262)
                    quality(2);frames();shot('v29-kosk-seyir-terasi.png')
                    quality(1)
                    camera(262)
                    walk('d','z > -.28')
                    select('Köşk Rampası',[88,0])
                    walk('w','x > 87.75')
                    p.wait_for_function('window.fenerDiagnostics().routeArrived')
                    h=st()['y']
                    assert .9<h<1.2,h
                    walk('w','x > 94.4')
                    end=st()
                    assert end['y']==0 and abs(end['z'])<.8
                    result={'checks':len(checks),'step_y':mid['y'],'ramp_y':round(h,3),'end_x':round(end['x'],3),'errors':errors}
                    (OUT/'garden-walk-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                assert not errors,errors
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
