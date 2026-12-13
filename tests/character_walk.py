"""Chromium camera capture, terrain contact, sprint and locked strafing."""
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
    OUT.mkdir(parents=True,exist_ok=True)
    prefix='v34' if BASELINE else 'v35'
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
                p=browser.new_page(viewport={'width':960,'height':600})
                p.set_default_timeout(120000)
                errors=[]
                p.on('pageerror',lambda e:errors.append(str(e)))
                p.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'shader error' in m.text.lower() else None)
                p.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol',wait_until='domcontentloaded')
                p.wait_for_function("window.fenerDiagnostics?.().renderedFrames > 1 || document.querySelector('#loading')?.textContent.includes('açılamadı')")
                assert not errors,errors
                checks=p.evaluate('window.sonuc')
                assert checks and all(checks.values()),[k for k,v in checks.items() if not v]
                print('SCENE',len(checks),flush=True)
                st=lambda:p.evaluate('window.fenerDiagnostics()')

                def wait(expr,arg=None):
                    p.wait_for_function(expr,arg=arg)

                def frames(n=4):
                    wait('(n)=>window.fenerDiagnostics().renderedFrames>=n',st()['renderedFrames']+n)

                def quality(index):
                    p.locator('#prefs').click();p.locator('#quality').select_option(index=index);p.locator('#options [data-close]').click()
                    frames(2)

                def walk(key,condition,run=False):
                    if run:p.keyboard.down('Shift')
                    p.keyboard.down(key)
                    try:
                        wait(condition)
                        s=st()
                    except Exception:
                        print('BLOCKED',key,st(),flush=True);raise
                    finally:
                        p.keyboard.up(key)
                        if run:p.keyboard.up('Shift')
                    print('MOVE',key,round(s['x'],3),round(s['z'],3),s.get('stepsPlanted'),flush=True)
                    return s

                def shot(name):
                    p.screenshot(path=str(OUT/(prefix+'-'+name+'.png')),timeout=120000)
                    assert not errors,errors

                quality(2)
                p.keyboard.press('v')
                wait('()=>window.fenerDiagnostics().portrait && window.fenerDiagnostics().hoodVertices===1225')
                for _ in range(7): p.mouse.wheel(0,155)
                frames()
                if not BASELINE:assert st()['shoulderVertices']==1836
                shot('karakter-on')
                p.keyboard.press('v')
                wait('()=>!window.fenerDiagnostics().portrait')
                for _ in range(4): p.mouse.wheel(0,-140)
                frames(5)
                assert st()['cameraDistance']<2.65
                shot('karakter-arka')
                if not BASELINE:
                    quality(0)
                    assert st()['shoulderVertices']==600
                    quality(1)
                    assert st()['shoulderVertices']==1836
                    p.keyboard.press('c')
                    walk('w','()=>window.fenerDiagnostics().z<8.4 && window.fenerDiagnostics().stepsPlanted>=3')
                    sprint=walk('w','()=>window.fenerDiagnostics().z<5.2 && window.fenerDiagnostics().runLean<-.115',True)
                    assert sprint['stepsPlanted']>=6
                    backwards=walk('s','()=>window.fenerDiagnostics().z>6.15 && window.fenerDiagnostics().runLean>.022')
                    strafe=walk('a','()=>window.fenerDiagnostics().x<-.80')
                    assert abs(strafe['yaw'])<.001
                    p.keyboard.press('m')
                    p.locator('#world [data-close]').click()
                    wait('()=>window.fenerDiagnostics().footLocks.every(x=>!x)')
                    settle=st()
                    assert not settle['activeKeys']
                    result={'checks':len(checks),'sprint_lean':sprint['runLean'],'backward_lean':backwards['runLean'],
                            'planted_steps':settle['stepsPlanted'],'strafe_x':round(strafe['x'],3),
                            'near_verts':1836,'low_verts':600,'errors':errors}
                    (OUT/'character-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                browser.close()
        finally:
            server.shutdown()

if __name__=='__main__':
    main()
