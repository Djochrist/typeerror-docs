import test from 'node:test';
import assert from 'node:assert/strict';
import {selectRelease} from '../lib/releases.mjs';
const entry=(version,app='typeerror-uptodown')=>({app,version,files:[{target:'windows-x64-10',url:'https://github.com/Djochrist/software-releases/releases/download/'+app+'-v'+version+'/'+app+'-v'+version+'-windows-x64-10.exe',sha256:'a'.repeat(64)}]});
test('historical channel is excluded',()=>assert.equal(selectRelease([entry('9.0.0','typeerror')]),null));
test('numeric semver selects latest',()=>assert.equal(selectRelease([entry('1.9.0'),entry('1.10.0')]).version,'1.10.0'));
test('external links and invalid hashes are rejected',()=>{const x=entry('1.0.0');x.files[0].url='https://example.org/a.exe';assert.throws(()=>selectRelease([x]));x.files[0]=entry('1.0.0').files[0];x.files[0].sha256='bad';assert.throws(()=>selectRelease([x]));});
test('duplicate versions and prereleases rejected',()=>{assert.throws(()=>selectRelease([entry('1.0.0'),entry('1.0.0')]));assert.throws(()=>selectRelease([entry('1.0.0-rc.1')]));});
test('missing platform is rejected',()=>assert.throws(()=>selectRelease([{app:'typeerror-uptodown',version:'1.0.0',files:[]}])));
