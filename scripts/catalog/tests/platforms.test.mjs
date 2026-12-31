import test from 'node:test';
import assert from 'node:assert/strict';
import {device} from '../../../src/lib/device.mjs';
import {linux,valid} from '../../../src/lib/targets.mjs';
import {signedJSON} from '../verify.mjs';
import {generateKey,createMessage,sign} from 'openpgp';

for(const [expected,...args] of [
  ['windows-x64-10','Windows NT 10.0','Windows','x86','64'],
  ['arm','Windows NT 10.0','Windows','arm','64'],
  ['windows','Windows NT 10.0; Win64; x64'],
  ['windows','Windows NT 6.1','Windows','x86','64'],
  ['linux','Linux'],['linux64','Linux x86_64'],['linux64','Ubuntu Linux x86_64'],
  ['linux-amd64-deb','Linux x86_64 Ubuntu/22.04'],['linux-amd64-deb','Linux x86_64 Debian 13'],
  ['linux-x86_64-rpm','Linux x86_64 Fedora/44'],['arm','Linux aarch64'],
  ['android','Linux Android'],['ios','iPhone'],['ios','Macintosh','MacIntel','','',5],
  ['mac','Macintosh','macOS','arm','64'],['mac','Macintosh','macOS','x86','64'],
  ['unknown','FreeBSD']
])test(args.join(' '),()=>assert.equal(device(...args),expected));
const hash='a'.repeat(64);
const catalog={app:'typeerror-linux',version:'1.0.0',revision:2,files:{gz:hash,deb:hash,rpm:hash}};
test('Linux files and URL boundaries',()=>{
  assert.equal(linux(catalog).length,3);
  assert.ok(linux(catalog).every(valid));
  assert.equal(valid({...linux(catalog)[0],url:'https://example.org'}),false);
  for(const change of [{files:{}},{revision:0},{app:'typeerror'},{version:'01.0.0'}])
    assert.throws(()=>linux({...catalog,...change}));
});
test('real detached signatures, changed bytes and wrong key',async()=>{
  const key=async()=>generateKey({type:'ecc',curve:'curve25519Legacy',userIDs:[{name:'Test'}],format:'object'});
  const {privateKey,publicKey}=await key();
  const data=Buffer.from(JSON.stringify(catalog));
  for(const format of ['binary','armored']){
    const sig=Buffer.from(await sign({message:await createMessage({binary:data}),signingKeys:privateKey,detached:true,format}));
    assert.deepEqual(await signedJSON(data,sig,publicKey),catalog);
    await assert.rejects(signedJSON(Buffer.from('{}'),sig,publicKey));
    await assert.rejects(signedJSON(data,sig,(await key()).publicKey));
  }
});
 
