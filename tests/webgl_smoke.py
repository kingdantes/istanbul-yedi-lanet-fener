"""Real-renderer smoke test. No WebGL stub; failures propagate to CI."""
import functools
import http.server
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'artifacts'
OUT.mkdir(exist_ok=True)
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
report = {'renderer_type': 'SwiftShader (software), not hardware FPS validation', 'errors': [], 'checks': {}, 'screenshots': []}
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
        try:
            page = browser.new_page(viewport={'width': 960, 'height': 600}, device_scale_factor=1)
            page.on('pageerror', lambda e: report['errors'].append(str(e)))
            page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
            report['webgl'] = page.evaluate('''() => { const gl=document.createElement('canvas').getContext('webgl2'); if(!gl)return null; const ext=gl.getExtension('WEBGL_debug_renderer_info'); return {version:gl.getParameter(gl.VERSION),renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}; }''')
            assert report['webgl'], 'WebGL 2 unavailable'
            page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded', timeout=60000)
            page.wait_for_function("!document.querySelector('#loading') && !!window.sonuc", timeout=120000)
            checks = page.evaluate('window.sonuc')
            report['checks'] = checks
            assert checks and all(checks.values()), f'Scene assertions failed: {[k for k,v in checks.items() if not v]}'
            for button, label, filename in [('home','Fener','fener'),('pier','Haliç İskelesi','iskele'),('east','Kayıkhane','kayikhane-yuksek'),('selvi','Selvi Avlusu','selvi'),('hazire','Sessiz Hazire','hazire'),('hamam','Çifte Hamam','hamam')]:
                page.locator('#prefs').click()
                page.locator('#'+button).click()
                if label:
                    page.wait_for_function('(label) => document.querySelector("#place").textContent === label', arg=label, timeout=60000)
                page.wait_for_function("document.querySelector('#view')?.width > 0 && document.querySelector('#view')?.height > 0")
                page.evaluate('''() => new Promise(resolve => { let frames=0; function next(){ if(++frames===5)resolve(); else requestAnimationFrame(next); } requestAnimationFrame(next); })''')
                assert not page.locator('#contextNotice').is_visible(), 'Graphics context lost'
                path=OUT / (filename+'.png')
                page.screenshot(path=str(path),timeout=60000)
                report['screenshots'].append(path.name)
            # Real input, not simulated character teleport: walk from Fener and turn the camera.
            page.locator('#prefs').click()
            page.locator('#home').click()
            page.wait_for_function("window.fenerDiagnostics().frames.length >= 3", timeout=90000)
            state = lambda: page.evaluate("window.fenerDiagnostics()")
            # Reopen and close once more: movement must accept the very next key, even
            # before the deferred native dialog 'close' event has been delivered.
            page.locator('#prefs').click()
            page.locator('#home').click()
            assert page.locator('#view').evaluate("(e) => e===document.activeElement")
            initial = state()
            page.keyboard.down('w')
            try:
                page.wait_for_function("(p) => Math.hypot(window.fenerDiagnostics().x-p.x, window.fenerDiagnostics().z-p.z) > .45", arg=initial, timeout=90000)
            finally:
                page.keyboard.up('w')
            walked = state()
            page.mouse.move(520, 330)
            page.mouse.down()
            page.mouse.move(570, 345, steps=4)
            page.mouse.up()
            page.wait_for_function("(p) => Math.abs(window.fenerDiagnostics().yaw-p.yaw) > .15", arg=walked, timeout=90000)
            zoom_before = state()['zoom']
            page.mouse.wheel(0, -150)
            page.wait_for_function("(z) => window.fenerDiagnostics().zoom < z", arg=zoom_before)
            page.keyboard.press('r')
            report['input'] = {
                'walk_metres': round(((walked['x']-initial['x'])**2+(walked['z']-initial['z'])**2)**.5,3),
                'camera_drag': True, 'wheel_zoom': True, 'canvas_focused_on_return': True
            }
            page.screenshot(path=str(OUT / 'fener-yuruyus.png'),timeout=90000)
            report['screenshots'].append('fener-yuruyus.png')
            # At normal distance use the smaller hood; entering portrait swaps to the
            # close mesh and does not alter the world position.
            page.locator('#prefs').click()
            page.locator('#home').click()
            page.wait_for_function("window.fenerDiagnostics().hoodVertices===459")
            rest = state()
            page.keyboard.press('v')
            page.wait_for_function("(() => {const s=window.fenerDiagnostics();return s.portrait && s.hoodVertices===1225 && s.cameraDistance<=1.05})()")
            closeup = state()
            assert closeup['x']==rest['x'] and closeup['z']==rest['z']
            page.screenshot(path=str(OUT / 'portre.png'),timeout=90000)
            report['screenshots'].append('portre.png')
            page.keyboard.down('w')
            try:
                page.wait_for_function("(s) => !window.fenerDiagnostics().portrait && Math.abs(window.fenerDiagnostics().z-s.z)>.25", arg=closeup, timeout=90000)
            finally:
                page.keyboard.up('w')
            report['input']['portrait_and_movement_exit'] = True
            # Exercise settings and verify actual canvas dimensions and scene metrics.
            profiles = {}
            for index, name in enumerate(['low','medium','high','ultra']):
                page.locator('#prefs').click()
                page.locator('#quality').select_option(index=index)
                page.locator('#options [data-close]').click()
                page.wait_for_function("(q) => window.fenerDiagnostics().quality===q && window.fenerDiagnostics().frames.length>=8", arg=index, timeout=90000)
                snap = state()
                times = sorted(snap.pop('frames'))
                snap['sample_count'] = len(times)
                snap['mean_ms'] = round(sum(times)/len(times),2)
                snap['p95_ms'] = round(times[int((len(times)-1)*.95)],2)
                snap['slow_frames_over_50ms'] = sum(t>50 for t in times)
                snap['canvas'] = page.locator('#view').evaluate("(e) => [e.width,e.height]")
                profiles[name] = snap
            assert profiles['low']['capeVertices'] == 357 and profiles['high']['capeVertices'] == 891
            assert [profiles[n]['canvas'][0] for n in ('low','medium','high')] == [556,768,960]
            report['software_frame_metrics'] = profiles
            # New sessions default to right shoulder; verify the actual collision-aware
            # offset before testing the animated response of weather shader uniforms.
            page.locator('#prefs').click()
            page.locator('#home').click()
            page.wait_for_function("window.fenerDiagnostics().shoulderOffset > .4", timeout=90000)
            normal = state()
            page.locator('#prefs').click()
            page.locator('#skyMode').select_option('storm')
            page.locator('#options [data-close]').click()
            page.wait_for_function("(s) => {const n=window.fenerDiagnostics();return n.weather==='storm' && n.fogDensity>s.fogDensity+.0002 && n.rainAmount>s.rainAmount+.03 && n.wind>s.wind+.05}", arg=normal, timeout=90000)
            report['weather'] = {'shoulder_offset': round(normal['shoulderOffset'],3), 'storm_transition': True}
            page.locator('#map').click()
            page.locator('#destination').select_option('Fener Çeşmesi')
            nav = state()
            assert nav['routeName'] == 'Fener Çeşmesi' and nav['route'] > 0
            assert 0 < nav['mapBlocks'] < nav['totalBlocks']
            page.locator('#clearPin').click()
            assert state()['marker'] is None
            page.locator('#destination').select_option('Rıhtım Seyirliği')
            assert state()['routeName'] == 'Rıhtım Seyirliği' and state()['route'] >= 1
            page.locator('#destination').select_option('Balat Geçidi')
            assert state()['routeName'] == 'Balat Geçidi' and state()['route'] >= 1
            page.locator('#world [data-close]').click()
            report['exploration'] = {'named_route': True, 'promenade_route': True, 'balat_passage_route': True, 'map_bounds_drawn': nav['mapBlocks'], 'active_bounds': nav['totalBlocks']}
            page.locator('#prefs').click()
            page.locator('#east').click()
            page.locator('#map').click()
            page.locator('#destination').select_option('Doğu İskelesi')
            nav = state()
            assert nav['routeName'] == 'Doğu İskelesi' and nav['route'] >= 2
            page.locator('#world [data-close]').click()
            report['exploration']['eastern_pier_route'] = True
            page.locator('#prefs').click()
            page.locator('#garden').click()
            page.locator('#map').click()
            for name in ['Servili Seyir Terası','Köşk Merdiveni','Köşk Rampası']:
                page.locator('#destination').select_option(name)
                assert state()['routeName'] == name and state()['route'] >= 1
            page.locator('#world [data-close]').click()
            report['exploration']['servili_kosk_targets'] = True
            assert not report['errors'], report['errors']
            report['passed'] = True
        finally:
            browser.close()
except Exception as e:
    report['passed'] = False
    report['failure'] = str(e)
    raise
finally:
    server.shutdown()
    (OUT/'webgl-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(report,ensure_ascii=False,indent=2))
