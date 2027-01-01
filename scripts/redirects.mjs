import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
const topics=['installation','gameplay','levels','english','progress','settings','faq']
for(const lang of ['','en/']){
  for(const page of ['','downloads',...topics,'support','license','privacy']){
    const dir=join('redirects',lang,page)
    const home='https://djochristk.com/logiciels/typeerror/'+lang
    const url=home+(page==='downloads'?'#downloads':page?(topics.includes(page)?'guide/':'')+page+'/':'')
    await mkdir(dir,{recursive:true})
    await writeFile(join(dir,'index.html'),`<!doctype html><html lang="${lang?'en':'fr'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="canonical" href="${url}"><title>TypeError · Djochrist K</title>
<script>const target=new URL("${url}");if(location.hash)target.hash=location.hash;location.replace(target.href)</script>
<noscript><meta http-equiv="refresh" content="0;url=${url}"></noscript>
<a href="${url}">${lang?'Open TypeError':'Ouvrir TypeError'}</a></html>`)
  }
}
