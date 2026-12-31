import {writeFile,readFile} from 'node:fs/promises';
import {verifiedRelease} from './lib/releases.mjs';
const path=new URL('../src/data/release-status.json',import.meta.url);
const old=JSON.parse(await readFile(path,'utf8'));
try{
  const result=await verifiedRelease();
  if(result.linuxStatus==='unavailable'&&old.linuxStatus==='available')throw Error('Partial result');
  await writeFile(path,JSON.stringify(result)+'\n');
}catch{
  console.warn('No fresh verified catalog. Retaining the committed snapshot.');
}
