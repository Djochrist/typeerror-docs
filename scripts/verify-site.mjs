import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const origin='http://127.0.0.1:4321';
const base=origin+'/typeerror-docs/';
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4321'],{stdio:'inherit',detached:true});
let browser;
const computed=async(locator)=>locator.evaluate(el=>{const s=getComputedStyle(el);return {size:s.fontSize,font:s.fontFamily,line:s.lineHeight};});
async function checkSize(page,selector,size){const actual=await computed(page.locator(selector).first());assert.equal(actual.size,size,selector+' actual '+JSON.stringify(actual));assert.match(actual.font,/Arial/i);console.log(selector,actual);}
try{
  let ready=false;
  for(let i=0;i<60;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,500));}
  assert(ready,'Preview startup');
  browser=await chromium.launch({headless:true});
  const page=await browser.newPage({viewport:{width:1056,height:815},deviceScaleFactor:1});
  await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  for(const lang of ['','en/']){
    await page.goto(base+lang,{waitUntil:'domcontentloaded'});
    const icons=await page.locator('link[rel~="icon"]').evaluateAll(els=>els.map(el=>el.href));
    assert(icons.length>0,'No favicon');
    for(const url of icons){
      assert.equal(new URL(url).pathname,'/typeerror-docs/favicon-typeerror.png','Incorrect favicon');
      const res=await page.request.get(url);
      assert.equal(res.status(),200);
      assert.match(res.headers()['content-type'],/image\/png/);
      assert.equal(createHash('sha256').update(await res.body()).digest('hex'),'4d0613c40b1c40d0c4334911ce4316918864f4c7ad0c984b4f1972e419fd059e','Wrong icon bytes');
    }
    await checkSize(page,'.te-home .te-hero h1','56px');
    await checkSize(page,'.te-home h2','36px');
    await checkSize(page,'.te-home .te-hero .lead','24px');
    await checkSize(page,'.te-home .quick-grid a','19px');
    await page.goto(base+lang+'installation/',{waitUntil:'domcontentloaded'});
    await checkSize(page,'#_top','56px');
    await checkSize(page,'.sl-markdown-content h2','36px');
    await checkSize(page,'.sl-markdown-content p','19px');
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await checkSize(page,'.te-home .te-hero h1','36px');
  await checkSize(page,'.te-home h2','27px');
  await checkSize(page,'.te-home .quick-grid a','19px');
  console.log('Favicon and computed typography verified in Chromium.');
}finally{await browser?.close();try{process.kill(-server.pid,'SIGTERM')}catch{}}
