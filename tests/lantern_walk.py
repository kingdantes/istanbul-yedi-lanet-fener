"""Compare authored lanterns from the same browser-driven Fener approach."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
from playwright.sync_api import sync_playwright

ROOT=Path(os.getenv('FENER_TEST_ROOT',Path(__file__).resolve().parents[1]))
OUT=Path(os.getenv('FENER_TEST_OUT',ROOT/'artifacts'))
BASELINE=os.getenv('FENER_BASELINE')=='1'

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    prefix='v35' if BASELINE else 'v36'
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.getenv('CHROME') or None,
                    args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
                p=browser.new_page(viewport={'width':960,'height':560})
                p.set_default_timeout(120000)
                errors=[]
                p.on('pageerror',lambda e:errors.append(str(e)))
                p.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'shader error' in m.text.lower() else None)
                p.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol',wait_until='domcontentloaded')
                p.wait_for_function("window.fenerDiagnostics?.().renderedFrames>1 || document.querySelector('#loading')?.textContent.includes('açılamadı')")
                assert not errors,errors
                checks=p.evaluate('window.sonuc')
                assert checks and all(checks.values()),[k for k,v in checks.items() if not v]
                print('SCENE',len(checks),flush=True)
                st=lambda:p.evaluate('window.fenerDiagnostics()')
                def frames(n=3):
                    p.wait_for_function('(n)=>window.fenerDiagnostics().renderedFrames>=n',arg=st()['renderedFrames']+n)
                def quality(index):
                    p.locator('#prefs').click();p.locator('#quality').select_option(index=index);p.locator('#options [data-close]').click()
                    frames()
                def key(k,expr):
                    p.keyboard.down(k)
                    try:p.wait_for_function(expr)
                    finally:p.keyboard.up(k)
                    frames(2)
                    print('WALK',k,round(st()['x'],3),round(st()['z'],3),flush=True)
                def aim(dx,dy):
                    p.mouse.move(505,256);p.mouse.down();p.mouse.move(505+dx,256+dy,steps=5);p.mouse.up()
                    frames(2)
                def shot(name):
                    p.screenshot(path=str(OUT/(prefix+'-'+name+'.png')),timeout=120000)
                    assert not errors,errors
                quality(1)
                key('w','()=>window.fenerDiagnostics().z<6.42')
                aim(-92,12)
                quality(2)
                assert .49<st()['yaw']<.62
                high=st()
                if not BASELINE:
                    assert high['lanternMeshes']>0 and high['lanternSources']>=2 and high['stoneReflectors']>=2
                shot('fener-sokagi')
                quality(1)
                aim(-117,-44)
                for _ in range(3):p.mouse.wheel(0,-150)
                frames()
                quality(2)
                assert 1.12<st()['yaw']<1.37
                shot('fener-yakin')
                if not BASELINE:
                    quality(0)
                    low=st()
                    assert low['lanternMeshes']==0 and 0<low['lanternSources']<=2 and 0<low['lanternHalos']<=24,low
                    aim(209,32)
                    key('a','()=>window.fenerDiagnostics().x<-1.12')
                    inside=st()
                    assert inside['marketRoof']>2.25
                    key('d','()=>window.fenerDiagnostics().x>-.25')
                    assert st()['marketRoof']==0
                    result={'checks':len(checks),'high_sources':high['lanternSources'],'high_halos':high['lanternHalos'],
                            'occluded_halos':high['lanternBlocked'],'high_reflectors':high['stoneReflectors'],
                            'low_sources':low['lanternSources'],'low_halos':low['lanternHalos'],'roof_height':round(inside['marketRoof'],3),'errors':errors}
                    (OUT/'lantern-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                browser.close()
        finally:
            server.shutdown()
if __name__=='__main__':
    main()
