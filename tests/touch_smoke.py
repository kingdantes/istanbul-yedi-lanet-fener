"""Chromium landscape-touch smoke test; not physical-device validation."""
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
                page = browser.new_page(viewport={'width': 844, 'height': 450}, has_touch=True, is_mobile=True, device_scale_factor=1)
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
                page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded')
                page.wait_for_function("window.fenerDiagnostics?.().renderedFrames > 1", timeout=120000)
                assert page.locator('#stick').is_visible()
                assert page.locator('#dash').is_visible()
                page.locator('#prefs').tap()
                page.locator('#home').tap()
                state = lambda: page.evaluate('window.fenerDiagnostics()')
                initial = state()
                assert initial['quality'] == 0
                failed = [k for k,v in page.evaluate('window.sonuc').items() if not v]
                assert not failed, failed
                cdp = page.context.new_cdp_session(page)
                def touch(kind, *points):
                    cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [
                        {'x': x, 'y': y, 'id': index} for index, (x,y) in enumerate(points)]})
                b = page.locator('#stick').bounding_box()
                x, y = b['x'] + b['width']/2, b['y']+b['height']*.18
                touch('touchStart', (x,y))
                try:
                    page.wait_for_function('(s) => Math.abs(window.fenerDiagnostics().z-s.z)>.4', arg=initial, timeout=90000)
                finally:
                    touch('touchEnd')
                moved = state()
                touch('touchStart', (550,205))
                touch('touchMove', (620,220))
                touch('touchEnd')
                turned = state()
                assert abs(turned['yaw'] - moved['yaw']) > .2
                touch('touchStart', (510, 225), (612, 225))
                touch('touchMove', (477, 225), (647, 225))
                touch('touchEnd')
                pinch = state()
                assert pinch['zoom'] < turned['zoom'] - .4
                assert abs(pinch['yaw'] - turned['yaw']) < .005
                assert pinch['capeVertices'] == 357
                page.locator('#prefs').tap()
                page.locator('#options [data-close]').tap()
                p0 = state()
                page.wait_for_function('(i) => window.fenerDiagnostics().renderedFrames>i+3', arg=p0['renderedFrames'], timeout=90000)
                p1 = state()
                assert abs(p0['z']-p1['z']) < .01 and abs(p0['x']-p1['x']) < .01
                page.locator('#map').tap()
                page.locator('#destination').select_option('Fener Çeşmesi')
                assert state()['routeName'] == 'Fener Çeşmesi'
                assert 'Fener Çeşmesi' in page.locator('#hint').inner_text()
                page.locator('#clearPin').tap()
                assert state()['marker'] is None
                page.locator('#destination').select_option('Pazar Saçağı')
                assert state()['routeName']=='Pazar Saçağı' and state()['marker']==[-1.17,6]
                page.locator('#clearPin').tap()
                page.locator('#destination').select_option('Cumba Sokağı')
                assert state()['routeName']=='Cumba Sokağı' and state()['marker']==[0,-15.5]
                page.locator('#clearPin').tap()
                page.locator('#destination').select_option('Rıhtım Seyirliği')
                assert state()['routeName'] == 'Rıhtım Seyirliği' and state()['route'] >= 1
                page.locator('#clearPin').tap()
                page.locator('#destination').select_option('Balat Geçidi')
                assert state()['routeName'] == 'Balat Geçidi' and state()['route'] > 0
                page.locator('#clearPin').tap()
                page.locator('#world [data-close]').tap()
                page.locator('#prefs').tap()
                page.locator('#east').tap()
                page.wait_for_function('window.fenerDiagnostics().skylineBatches > 0')
                assert not state()['reflectionVisible'] and state()['reflectionUpdates']==0
                page.locator('#map').tap()
                page.locator('#destination').select_option('Doğu İskelesi')
                assert state()['routeName'] == 'Doğu İskelesi' and state()['route'] >= 2
                page.locator('#world [data-close]').tap()
                page.locator('#prefs').tap()
                page.locator('#garden').tap()
                page.locator('#map').tap()
                page.locator('#destination').select_option('Servili Seyir Terası')
                assert state()['routeName'] == 'Servili Seyir Terası' and state()['route'] >= 1
                assert state()['marker'] == [64,-13.25]
                page.locator('#clearPin').tap()
                assert state()['marker'] is None
                page.locator('#world [data-close]').tap()
                assert not errors, errors
                page.screenshot(path=str(OUT/'fener-mobil-yatay.png'), timeout=90000)
                report = {'viewport': page.viewport_size, 'device': 'emulated landscape touch, SwiftShader',
                    'walk_metres_z': round(abs(moved['z']-initial['z']),3),
                    'camera_delta_radians': round(abs(turned['yaw']-moved['yaw']),3),
                    'pinch_zoom_delta': round(pinch['zoom']-turned['zoom'],2),
                    'low_cloth_vertices': pinch['capeVertices'],
                    'named_destination_and_clear': True, 'promenade_route': True, 'balat_passage_route': True, 'eastern_pier_route': True, 'garden_vista_route': True, 'cumba_street_route': True, 'market_shelter_route': True, 'no_planar_pass_on_low': True, 'no_stuck_input_after_dialog': True, 'errors': errors}
                (OUT/'touch-report.json').write_text(json.dumps(report, indent=2))
                print(json.dumps(report))
                browser.close()
        finally:
            server.shutdown()

if __name__ == '__main__':
    main()
