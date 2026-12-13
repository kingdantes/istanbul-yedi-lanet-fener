"""Verify destination, approach along outer rail, turn and return to shore."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'artifacts'
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=b.new_page(viewport={'width':960,'height':540},has_touch=True)
    page.set_default_timeout(120000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text[:900]) if m.type=='error' else None)
    page.goto((root/'Fener.html').as_uri()+'#kontrol')
    page.wait_for_function('!!window.sonuc')
    checks=page.evaluate('window.sonuc')
    assert all(checks.values()),[k for k,v in checks.items() if not v]
    print(len(checks),'checks',flush=True)
    page.locator('#prefs').tap()
    page.locator('#east').tap()
    page.wait_for_function("document.querySelector('#place').textContent==='Kayıkhane'")
    page.screenshot(path=str(out/'kayikhane.png'))
    page.keyboard.press('m')
    page.locator('#destination').select_option(label='Kayıkhane')
    page.wait_for_function("window.fenerDiagnostics().route>0")
    assert page.evaluate('window.fenerDiagnostics().marker')==[64,-60.5]
    page.screenshot(path=str(out/'rota.png'))
    page.keyboard.press('Escape')
    page.mouse.move(490,230)
    page.mouse.down()
    page.mouse.move(310,230,steps=3)
    page.mouse.up()
    assert abs(page.evaluate('window.fenerDiagnostics().yaw'))<.01
    page.keyboard.down('Shift')
    for key,condition in [('w','z < -62'),('d','x > 80.35'),('s','z > -31')]:
        page.keyboard.down(key)
        try:
            page.wait_for_function('window.fenerDiagnostics().'+condition)
        finally:
            page.keyboard.up(key)
            print(key,page.evaluate('(()=>{let {x,z}=window.fenerDiagnostics();return [x,z]})()'),flush=True)
    page.keyboard.up('Shift')
    assert not errors,errors
    print('shore reached',flush=True)
    b.close()
