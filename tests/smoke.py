from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import json
base=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(base)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1440,'height':1000}); errors=[]; requests=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('response',lambda r:requests.append(r.url) if r.status>=400 else None)
    page.goto(url); page.wait_for_selector('h1'); assert 'เรียน Linux' in page.locator('h1').inner_text()
    page.screenshot(path='/mnt/data/rhcsa-academy-dashboard.png')
    ids=page.evaluate('LESSONS.map(m=>m.id)'); assert len(ids)==35
    for id in ids:
        for tab in ['learn','playground','practice','quiz']:
            page.goto(url+'#'+id+'/'+tab); page.wait_for_selector(f'[data-tab="{tab}"][aria-selected="true"]'); assert page.locator('h1').count()==1
            if tab=='quiz': assert page.locator('.question').count()>=1
            if tab=='learn':
                for img in page.locator('.diagram img').all():
                    img.evaluate('(img)=>img.decode()')
    def go(s):page.goto(url+'#'+s);page.wait_for_selector('h1')
    go('1-7/playground'); assert '755' in page.locator('.output').inner_text();page.locator('[data-index="1"]').uncheck();assert '555' in page.locator('.output').inner_text();page.locator('#sgid').check();assert '2555' in page.locator('.output').inner_text();page.locator('[data-index="1"]').check();page.locator('#sgid').uncheck();page.screenshot(path='/mnt/data/rhcsa-academy-permission.png')
    go('2-8/playground');assert '40 GiB' in page.locator('.output').inner_text();page.locator('#disks').select_option('1');assert '20 GiB' in page.locator('.output').inner_text();page.screenshot(path='/mnt/data/rhcsa-academy-lvm.png')
    go('1-9/playground');page.locator('[data-action=start]').click();assert '→ active' in page.locator('.output').inner_text();page.locator('[data-action=enable]').click();page.locator('[data-action=reboot]').click();assert '→ active' in page.locator('.output').inner_text()
    go('1-11/playground');assert '192.168.56.0/24' in page.locator('.output').inner_text();page.locator('#ip').fill('999.1.1.1');assert 'ไม่ถูกต้อง' in page.locator('.output').inner_text()
    go('2-11/playground');[i.check() for i in page.locator('#play input').all()];assert 'HTTP 200 OK' in page.locator('.output').inner_text()
    go('1-3/playground');page.locator('#remove').click();assert 'No such file' in page.locator('.output').inner_text()
    go('1-2/playground');page.locator('[aria-label="Terminal command"]').fill('mkdir demo');page.locator('#play form button').click();page.locator('[aria-label="Terminal command"]').fill('cd demo');page.locator('#play form button').click();page.locator('[aria-label="Terminal command"]').fill('pwd');page.locator('#play form button').click();assert '/home/student/demo' in page.locator('.output').inner_text()
    go('1-7/quiz');page.locator('[data-question="0"][data-choice="1"]').click();assert 'ถูกต้อง' in page.locator('.feedback').first.inner_text()
    go('1-7/learn');page.locator('#markRead').click();page.reload();assert 'อ่านแล้ว (ยกเลิกได้)' in page.locator('#markRead').inner_text()
    go('1-7/practice');page.locator('#practiceDone').check();page.reload();assert page.locator('#practiceDone').is_checked()
    page.locator('#settings').click();page.locator('[name=ip1]').fill('192.168.56.101');page.locator('[name=ip2]').fill('192.168.56.102');page.locator('[name=disk]').fill('/dev/sdb');page.locator('#saveConfig').click();assert not page.locator('#config').is_visible()
    go('0-0/learn');assert '192.168.56.101' in page.locator('#view').inner_text()
    go('home');page.locator('#search').fill('LVM');assert 1<=page.locator('.nav-btn').count()<35;page.locator('#search').fill('');
    with page.expect_download() as d:page.locator('#export').click()
    progress=json.loads(Path(d.value.path()).read_text());assert '1-7' in progress['read'];assert '1-7' in progress['practice']
    page.locator('#import').set_input_files({'name':'old.json','mimeType':'application/json','buffer':b'{"version":"V3-RHEL10","done":["1-3","invalid"]}'});page.wait_for_function("JSON.parse(localStorage.getItem('rhcsa-academy-v4')).read.join(',')==='1-3'")
    page.set_viewport_size({'width':390,'height':844});go('1-7/playground');page.screenshot(path='/mnt/data/rhcsa-academy-mobile.png');assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1');page.locator('#menu').click();assert page.locator('#sidebar').evaluate('(e)=>e.classList.contains("open")');assert not errors,errors;assert not requests,requests
    print(f'PASS: 35 modules × 4 views (140 routes), SVG decode, interactions, persistence, import/export, mobile layout; {len(errors)} JS errors, {len(requests)} HTTP errors')
    b.close()
server.shutdown()
