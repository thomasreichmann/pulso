"""Verifica a execução offline sem armazenamento persistente."""
from view import root
from playwright.sync_api import sync_playwright
with sync_playwright() as driver:
    browser=driver.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
    page=browser.new_page(viewport={'width':1366,'height':820},locale='pt-BR')
    page.context.set_offline(True)
    errors=[];network=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda e:errors.append(e.text[:210]) if e.type=='error' else None)
    page.on('request',lambda r:network.append(r.url) if r.url.startswith('http') else None)
    page.set_content((root/'dist'/'Pulso.html').read_text(),wait_until='load')
    page.evaluate('document.fonts.ready')
    assert page.evaluate('''()=>{try{localStorage.getItem('demo'); return false;}catch{return true}}''')
    page.locator('#play').click()
    page.evaluate('''()=>{window.checkers=player.gains.map(g=>{const a=mixer.createAnalyser();g.connect(a);return a})}''')
    peaks=[0,0]
    for i in range(28):
        page.wait_for_timeout(90)
        buf=page.evaluate('''()=>checkers.map(a=>{const samples=new Float32Array(a.fftSize);a.getFloatTimeDomainData(samples);return Math.max(...samples.map(Math.abs))})''')
        peaks=[max(a,b) for (a,b) in zip(peaks,buf)]
        if min(peaks)>0.0001:break
    print('Audio output on both channels',peaks,flush=True)
    assert min(peaks)>0.0001
    assert page.evaluate('player.v.currentTime>0 && player.v.videoWidth>0 && player.v.readyState>1')
    page.locator('#play').click()
    def do(name):
        page.locator('button[data-action="'+name+'"]:visible').first.click()
    do('draft')
    do('review')
    page.locator('[data-action="review-mode"][data-id="later"]').click()
    page.locator('[data-action="audience"][data-id="public"]').click()
    do('commit')
    page.locator('dialog[open] [data-action="simulate"]').click()
    assert '3 de 3' in page.locator('.receipt-title').inner_text()
    print('No remote requests, successful playback and confirmation in offline context',errors,network,flush=True)
    assert not errors and not network
    browser.close()
