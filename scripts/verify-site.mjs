import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {chromium} from 'playwright';
// Serve this build on an OS-assigned loopback port, independent of Astro preview.
const root=resolve('dist');
const snapshot=JSON.parse(await readFile('src/data/release-status.json','utf8'));
const current=(snapshot.releases??[snapshot.release]).find(f=>f?.target==='windows-x64-10');
const [major,minor,patch]=(current?.version??'0.0.0').split('.');
const nextVersion=`${major}.${minor}.${Number(patch)+1}`;
const prefix='/typeerror-docs/';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
  '.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml',
  '.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.mp4':'video/mp4'};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith(prefix))return res.writeHead(404).end();
    const file=resolve(root,path.slice(prefix.length)+(path.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+sep))return res.writeHead(403).end();
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'}).end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
const origin='http://127.0.0.1:'+server.address().port;
const officialApi='https://typeerror-backend.vercel.app';
const base=origin+'/typeerror-docs/';
let browser;
const computed=async(locator)=>locator.evaluate(el=>{const s=getComputedStyle(el);return {size:s.fontSize,font:s.fontFamily,line:s.lineHeight};});
async function checkSize(page,selector,size){const actual=await computed(page.locator(selector).first());assert.equal(actual.size,size,selector+' actual '+JSON.stringify(actual));assert.match(actual.font,/^Figtree/i);console.log(selector,actual);}
try{
  assert.equal((await fetch(base)).status,200,'Build the site before running test:site');
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
  const page=await browser.newPage({viewport:{width:1056,height:815},deviceScaleFactor:1});
  await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  for(const lang of ['','en/']){
    await page.goto(base+lang,{waitUntil:'domcontentloaded'});
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('header nav a[aria-label]').count(),3);
    const listing='https://typeerror.en.uptodown.com/windows';
    assert.equal(await page.locator('header nav a').last().getAttribute('href'),listing);
    assert.equal(await page.locator('[data-panel] details[open] [data-target]').count(),4);
    assert.equal(await page.locator('[data-panel] .external a').getAttribute('href'),listing);
    const icons=await page.locator('link[rel~="icon"]').evaluateAll(els=>els.map(el=>el.href));
    assert(icons.length>0,'No favicon');
    for(const url of icons){
      assert.equal(new URL(url).pathname,'/typeerror-docs/favicon.webp','Incorrect favicon');
      const res=await page.request.get(url);
      assert.equal(res.status(),200);
      assert.match(res.headers()['content-type'],/image\/webp/);
      assert.equal(createHash('sha256').update(await res.body()).digest('hex'),'4028148c4b25d0a3ce4fcf3176b005dd9c9d78d3d967ae7163a5af97914693ff','Wrong icon bytes');
    }
    await checkSize(page,'.te-home .te-hero h1','48px');
    await checkSize(page,'.te-home h2','36px');
    await checkSize(page,'.te-home .te-hero .lead','24px');
    await checkSize(page,'.te-home .quick-grid a','19px');
    assert.match(await page.locator('[data-total]').innerText(),/^[0-9]+$/);
    await page.route(officialApi+'/api/downloads',route=>route.fulfill({json:{counts:{legacy:11,'linux-amd64-deb':3},checkedAt:'2099-01-01T00:00:00Z'}}));
    const exe=`https://github.com/Djochrist/software-releases/releases/download/typeerror-uptodown-v${nextVersion}/typeerror-uptodown-v${nextVersion}-windows-x64-10.exe`;
    const update={target:'windows-x64-10',version:nextVersion,sha256:'a'.repeat(64),url:exe};
    // The live update must win, even if an older record follows it.
    await page.route(officialApi+'/api/releases',route=>route.fulfill({json:{releases:current?[update,current]:[update]}}));
    await page.goto(base+lang+'downloads/',{waitUntil:'networkidle'});
    const official='https://djochristk.com/logiciels/typeerror/'+lang;
    assert.equal(await page.locator('[data-review-link]').getAttribute('href'),official+'#rating');
    assert.equal(await page.locator('[data-feedback] a').last().getAttribute('href'),official+'#terminal');
    assert.equal(await page.locator('[data-feedback] a[href*="github.com"]').count(),0);
    assert.equal(await page.locator('[data-panel]').getAttribute('data-api'),officialApi,'Incorrect production API origin');
    assert.equal(await page.locator('[data-stats]').getAttribute('data-api'),officialApi,'Incorrect counter API origin');
    {
      assert.equal(await page.locator('[data-total]').innerText(),'3');
      assert.equal(await page.locator('[data-format=legacy]').count(),0);
      assert.equal(await page.locator('[data-target=windows-x64-10] a[data-download]').getAttribute('href'),exe);
      assert.equal(await page.locator('.external a').getAttribute('href'),listing);
    }
    await page.unroute(officialApi+'/api/downloads');
    await page.unroute(officialApi+'/api/releases');
    await page.goto(base+lang+'installation/',{waitUntil:'domcontentloaded'});
    await checkSize(page,'#_top','48px');
    await checkSize(page,'.sl-markdown-content h2','36px');
    await checkSize(page,'.sl-markdown-content p','19px');
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await checkSize(page,'.te-home .te-hero h1','36px');
  await checkSize(page,'.te-home h2','27px');
  await checkSize(page,'.te-home .quick-grid a','19px');
  console.log('Favicon and computed typography verified in Chromium.');
}finally{await browser?.close();server.close();}
