"""Real-renderer smoke test. No WebGL stub; failures propagate to CI."""
import functools
import http.server
import json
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
        browser = p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
        try:
            page = browser.new_page(viewport={'width': 1000, 'height': 650}, device_scale_factor=1)
            page.on('pageerror', lambda e: report['errors'].append(str(e)))
            page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' or 'shader error' in m.text.lower() else None)
            report['webgl'] = page.evaluate('''() => { const gl=document.createElement('canvas').getContext('webgl2'); if(!gl)return null; const ext=gl.getExtension('WEBGL_debug_renderer_info'); return {version:gl.getParameter(gl.VERSION),renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}; }''')
            assert report['webgl'], 'WebGL 2 unavailable'
            page.goto(f'http://127.0.0.1:{server.server_port}/Fener.html#kontrol', wait_until='domcontentloaded', timeout=60000)
            page.wait_for_function("!document.querySelector('#loading') && !!window.sonuc", timeout=120000)
            checks = page.evaluate('window.sonuc')
            report['checks'] = checks
            assert checks and all(checks.values()), f'Scene assertions failed: {[k for k,v in checks.items() if not v]}'
            for button, label, filename in [('home',None,'fener'),('selvi','Selvi Avlusu','selvi'),('hazire','Sessiz Hazire','hazire'),('hamam','Çifte Hamam','hamam')]:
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
