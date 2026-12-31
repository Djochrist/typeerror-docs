import { readKey, readSignature, createMessage, verify } from 'openpgp';
const BASE='https://djochrist.github.io/software-releases/';
const FINGERPRINT='25f1dbb6245b6d4ce61a8d1408a5dfe2569a8060';
const CHANNEL='typeerror-uptodown';
const TARGET='windows-x64-10';
const VERSION=/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/;
export function selectRelease(entries){
  if(!Array.isArray(entries))throw Error('Invalid catalog');
  const candidates=[];
  for(const item of entries){
    if(item?.app!==CHANNEL)continue;
    if(!VERSION.test(item.version)||!Array.isArray(item.files))throw Error('Invalid official entry');
    const matches=item.files.filter(x=>x?.target===TARGET);
    if(matches.length!==1)throw Error('Invalid official target');
    const file=matches[0],tag=CHANNEL+'-v'+item.version;
    const url='https://github.com/Djochrist/software-releases/releases/download/'+tag+'/'+tag+'-'+TARGET+'.exe';
    if(file.url!==url||!(/^[a-f0-9]{64}$/).test(file.sha256))throw Error('Invalid official asset');
    candidates.push({version:item.version,target:TARGET,url,sha256:file.sha256});
  }
  candidates.sort((a,b)=>{const x=a.version.split('.').map(Number),y=b.version.split('.').map(Number);return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]});
  if(new Set(candidates.map(x=>x.version)).size!==candidates.length)throw Error('Duplicate version');
  return candidates[0]||null;
}
async function bytes(path,limit){
  const response=await fetch(BASE+path,{redirect:'error',signal:AbortSignal.timeout(5000)});
  if(!response.ok)throw Error('Catalog upstream unavailable');
  const reader=response.body.getReader();let count=0;const chunks=[];
  try{while(true){const {done,value}=await reader.read();if(done)break;count+=value.length;if(count>limit)throw Error('Upstream size');chunks.push(value);}}
  finally{await reader.cancel().catch(()=>{});}
  return new Uint8Array(Buffer.concat(chunks));
}
export async function verifiedRelease(){
  const [catalog,sig,pub]=await Promise.all([bytes('catalog.json',1024*1024),bytes('catalog.json.sig',65536),bytes('release.gpg',65536)]);
  const key=await readKey({binaryKey:pub});
  if(key.isPrivate()||key.getFingerprint().toLowerCase()!==FINGERPRINT)throw Error('Unexpected public key');
  const signature=await readSignature({binarySignature:sig});
  const result=await verify({message:await createMessage({binary:catalog}),signature,verificationKeys:key});
  if(result.signatures.length!==1)throw Error('Signature count');
  await result.signatures[0].verified;
  const release=selectRelease(JSON.parse(new TextDecoder().decode(catalog)));
  return {release,status:release?'available':'pending'};
}
let cached=null, expires=0, pending;
export async function getStatus(){
  if(cached&&Date.now()<expires)return cached;
  if(!pending)pending=verifiedRelease().then(value=>{cached=value;expires=Date.now()+60000;return value}).finally(()=>{pending=null});
  return pending;
}
