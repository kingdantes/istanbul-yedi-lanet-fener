"""Real WebGL: select an eastern pier route and walk both linked piers."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'artifacts'

def main():
    OUT.mkdir(exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,
                    args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
                page = browser.new_page(viewport={'width': 960, 'height': 540}, has_touch=False)
                page.set_default_timeout(120000)
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
                page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded')
                page.wait_for_function('window.fenerDiagnostics?.().renderedFrames > 1')
                checks = page.evaluate('window.sonuc')
                assert checks and all(checks.values()), [k for k,v in checks.items() if not v]
                print('CHECKS', len(checks), flush=True)
                state = lambda: page.evaluate('window.fenerDiagnostics()')
                def frames(n=4):
                    page.wait_for_function('(i) => window.fenerDiagnostics().renderedFrames >= i', arg=state()['renderedFrames']+n)
                page.locator('#prefs').click()
                page.locator('#east').click()
                page.wait_for_function("document.querySelector('#place').textContent==='Kayıkhane'")
                frames()
                page.screenshot(path=str(OUT/'kayikhane-26.png'), timeout=120000)
                def select(name, point, capture):
                    page.keyboard.press('m')
                    page.locator('#destination').select_option(label=name)
                    assert state()['marker'] == point and state()['routeName'] == name
                    assert state()['route'] >= 2
                    page.screenshot(path=str(OUT/capture), timeout=120000)
                    page.locator('#world [data-close]').click()
                    assert page.locator('#view').evaluate('(e) => e===document.activeElement')
                select('Kayıkhane', [64,-60.5], 'kayikhane-rota-26.png')
                page.mouse.move(490,230);page.mouse.down();page.mouse.move(310,230,steps=3);page.mouse.up()
                assert abs(state()['yaw']) < .01
                points = []
                def walk(legs):
                    page.keyboard.down('Shift')
                    try:
                        for key,condition in legs:
                            page.keyboard.down(key)
                            try:
                                page.wait_for_function('window.fenerDiagnostics().'+condition)
                            finally:
                                page.keyboard.up(key)
                            s = state();points.append([round(s['x'],3),round(s['z'],3)])
                            print('INPUT',key,points[-1],flush=True)
                    finally:
                        page.keyboard.up('Shift')
                walk([('w','z < -61.82'),('d','x > 63.8'),('s','z > -61.28')])
                page.wait_for_function("window.fenerDiagnostics().routeNotice === 'Hedefe ulaştın'")
                select('Doğu İskelesi', [79,-33.1], 'dogu-rotasi-26.png')
                walk([('d','x > 78.85'),('s','z > -32.72')])
                page.wait_for_function("window.fenerDiagnostics().routeNotice === 'Hedefe ulaştın'")
                assert 'Doğu İskelesi' in page.locator('#distance').inner_text()
                assert not errors and not page.locator('#contextNotice').is_visible(), errors
                walk([('s','z > -27.8')])
                frames()
                page.screenshot(path=str(OUT/'dogu-iskelesi-26.png'), timeout=120000)
                result = {'scene_checks':len(checks),'route':'Kayıkhane → Doğu İskelesi → Kıyı','arrival':True,'points':points,'errors':errors}
                (OUT/'kayikhane-report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
                print(json.dumps(result,ensure_ascii=False),flush=True)
                browser.close()
        finally:
            server.shutdown()

if __name__ == '__main__':
    main()
