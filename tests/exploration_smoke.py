"""Real Chromium: choose a named landmark and reach it by walking."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
from pathlib import Path
import json, math, os
root = Path(__file__).resolve().parents[1]
out = root / 'artifacts'
out.mkdir(exist_ok=True)
with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=root)) as server:
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
        p=b.new_page(viewport={'width':960,'height':540})
        p.set_default_timeout(90000)
        errs=[]
        p.on('pageerror',lambda e:errs.append(str(e)))
        p.on('console',lambda m:errs.append(m.text) if m.type=='error' or 'shader error' in m.text.lower() else None)
        p.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol',wait_until='domcontentloaded')
        p.wait_for_function("window.fenerDiagnostics?.().renderedFrames>=2",timeout=120000)
        state=lambda:p.evaluate('window.fenerDiagnostics()')
        wait=lambda n:p.wait_for_function('(goal)=>window.fenerDiagnostics().renderedFrames>=goal',arg=state()['renderedFrames']+n)
        checks=p.evaluate('window.sonuc')
        failures=[k for k,v in checks.items() if not v]
        print('SCENE',len(checks),failures,flush=True);assert not failures
        p.locator('#prefs').click()
        p.locator('#side').select_option('-.64')
        p.locator('#defaults').click()
        assert p.locator('#side').input_value()=='.64'
        p.locator('#options [data-close]').click()
        p.keyboard.press('m')
        p.locator('#destination').select_option('Fener Çeşmesi')
        assert state()['routeName']=='Fener Çeşmesi' and state()['route']>=1
        assert 'Fener Çeşmesi' in p.locator('#hint').inner_text()
        p.screenshot(path=str(out/'v25-cesme-rotasi.png'),timeout=90000)
        p.locator('#world [data-close]').click()
        assert p.locator('#view').evaluate('(e)=>e===document.activeElement')
        print('destination selected',state()['marker'],flush=True)
        start=state()
        p.keyboard.down('Shift');p.keyboard.down('w')
        try:p.wait_for_function("window.fenerDiagnostics().z<=-2.22",timeout=120000)
        finally:p.keyboard.up('w');p.keyboard.up('Shift')
        wait(4)
        walked=state()
        assert walked['z']<start['z']-12
        assert walked['routeNotice']=='Hedefe ulaştın',walked
        assert 'Ulaştın' in p.locator('#distance').inner_text()
        print('walk',round(start['z']-walked['z'],2),flush=True)
        dz=-3.3-walked['z'];dx=-2.96-walked['x']
        expected=math.atan2(-dx,-dz)
        move=round(expected/.006)
        p.mouse.move(600,263);p.mouse.down();p.mouse.move(600-move,258,steps=5);p.mouse.up()
        wait(6)
        assert abs(state()['yaw']-expected)<.08
        p.screenshot(path=str(out/'v25-cesme-konumu.png'),timeout=90000)
        bound=state()
        assert 0<bound['mapBlocks']<bound['totalBlocks']
        assert not p.locator('#contextNotice').is_visible()
        print(json.dumps({'checks':len(checks),'walk_m':round(start['z']-walked['z'],3),'arrival':True,'map_draw_bounds':bound['mapBlocks'],'active_bounds':bound['totalBlocks'],'errors':errs}),flush=True)
        assert not errs,errs
        b.close()
    server.shutdown()
