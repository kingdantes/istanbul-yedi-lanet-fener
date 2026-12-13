"""Verify that a named shoreline route survives a chunk seam and walking."""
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
                page=browser.new_page(viewport={'width':960,'height':540})
                page.set_default_timeout(120000)
                errors=[]
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'shader error' in m.text.lower() else None)
                page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol',wait_until='domcontentloaded')
                page.wait_for_function("window.fenerDiagnostics?.().renderedFrames>1")
                state=lambda:page.evaluate('window.fenerDiagnostics()')
                checks=page.evaluate('window.sonuc')
                assert all(checks.values()), [k for k,v in checks.items() if not v]
                print('SCENE',len(checks),flush=True)
                def frames(n=4):
                    page.wait_for_function('(n)=>window.fenerDiagnostics().renderedFrames>=n',arg=state()['renderedFrames']+n)
                def shot(s):
                    page.screenshot(path=str(OUT/s),timeout=120000)
                def turn(dx):
                    page.mouse.move(610,265);page.mouse.down();page.mouse.move(610+dx,265,steps=6);page.mouse.up()
                def walk(key,condition,shift=True):
                    if shift:page.keyboard.down('Shift')
                    page.keyboard.down(key)
                    try:page.wait_for_function('window.fenerDiagnostics().'+condition)
                    except Exception:
                        print('STOP',key,state(),flush=True)
                        raise
                    finally:
                        page.keyboard.up(key)
                        if shift:page.keyboard.up('Shift')
                    print(key,round(state()['x'],3),round(state()['z'],3),flush=True)
                page.locator('#prefs').click();page.locator('#east' if BASELINE else '#pier').click()
                frames()
                if not BASELINE:
                    page.keyboard.press('m')
                    page.locator('#destination').select_option('Rıhtım Seyirliği')
                    assert state()['routeName']=='Rıhtım Seyirliği' and state()['route']>=2
                    page.locator('#world [data-close]').click()
                turn(-180 if BASELINE else 57)
                assert abs(state()['yaw'])<.02
                walk('s','z > -27.5')
                walk('s','z > -26.69',shift=False)
                walk('a','x < 37.25') if BASELINE else walk('d','x > 36.75')
                if not BASELINE:
                    assert state()['chunk'][0]==1 and state()['marker']==[37,-27.4]
                walk('w','z < -27.0',shift=False)
                if not BASELINE:
                    page.wait_for_function("window.fenerDiagnostics().routeArrived")
                    assert 'Ulaştın' in page.locator('#distance').inner_text()
                turn(-523)
                frames()
                shot('v26-rihtim-once.png' if BASELINE else 'v27-rihtim-seyirligi.png')
                if not BASELINE:
                    assert page.locator('#place').inner_text()=='Doğu Rıhtımı'
                    page.keyboard.press('m')
                    assert 'Rıhtım Seyirliği' in page.locator('#hint').inner_text()
                    shot('v27-rihtim-haritasi.png')
                    page.locator('#world [data-close]').click()
                    assert state()['routeArrived']
                    print(json.dumps({'scene_checks':len(checks),'chunk_x':state()['chunk'][0],'arrival':True,'errors':errors},ensure_ascii=False),flush=True)
                assert not errors,errors
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
