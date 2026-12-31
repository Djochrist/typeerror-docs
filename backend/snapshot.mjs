import {writeFile} from 'node:fs/promises';
import {verifiedRelease} from './lib/releases.mjs';
let result;
try{result=await verifiedRelease()}catch{result={release:null,status:'unavailable'};console.warn('Verified catalog temporarily unavailable. Download disabled.')}
await writeFile(new URL('../src/data/release-status.json',import.meta.url),JSON.stringify(result)+'\n');
