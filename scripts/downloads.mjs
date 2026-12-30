import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
const dir = await mkdtemp(join(tmpdir(), 'typeerror-catalog-'));
const expected = '25F1DBB6245B6D4CE61A8D1408A5DFE2569A8060';
const root = 'https://raw.githubusercontent.com/Djochrist/software-releases/main/docs/';
try {
  for (const file of ['catalog.json','catalog.json.sig','release.gpg']) {
    const res = await fetch(root + file, {signal: AbortSignal.timeout(30000)});
    if (!res.ok) throw new Error('Catalogue inaccessible: ' + file);
    await writeFile(join(dir,file), new Uint8Array(await res.arrayBuffer()));
  }
  const gpg = args => execFileSync('gpg', ['--homedir',dir,'--batch',...args], {encoding:'utf8'});
  gpg(['--import',join(dir,'release.gpg')]);
  const status = gpg(['--status-fd','1','--verify',join(dir,'catalog.json.sig'),join(dir,'catalog.json')]);
  const valid = status.split('\n').some(line => {
    const fields = line.trim().split(/\s+/);
    return fields[0] === '[GNUPG:]' && fields[1] === 'VALIDSIG' && (fields[2] === expected || fields.at(-1) === expected);
  });
  if (!valid) throw new Error('Signature non valide ou empreinte inattendue');
  const rows = JSON.parse(await readFile(join(dir,'catalog.json'),'utf8')).filter(r => r.app === 'typeerror');
  for (const r of rows) {
    if (!/^\d+\.\d+\.\d+$/.test(r.version) || !Array.isArray(r.files)) throw new Error('Version invalide');
    for (const f of r.files) {
      const url = new URL(f.url);
      if (url.origin !== 'https://github.com' || !url.pathname.startsWith('/Djochrist/software-releases/releases/download/typeerror-v'+r.version+'/') || !/^[a-f0-9]{64}$/.test(f.sha256) || !/^[a-z0-9-]+$/.test(f.target)) throw new Error('Fichier invalide');
    }
  }
  rows.sort((a,b)=>{const x=a.version.split('.').map(Number),y=b.version.split('.').map(Number);return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]});
  for (const en of [false,true]) {
    const label = en ? 'Download' : 'Télécharger';
    const title = en ? 'Downloads' : 'Téléchargements';
    let page = '---\ntitle: '+title+'\n---\n\n'+(en?'Only published installers from the verified signed catalogue are listed.':'Seuls les installateurs publiés dans le catalogue signé et vérifié sont proposés.')+'\n\n';
    for(const [i,r] of rows.entries()){
      page += '## '+r.version+(i===0?(en?' — latest':' — dernière version'):'')+'\n\n';
      for(const f of r.files) page += '- ['+label+' '+f.target+']('+f.url+')\n  - SHA-256: `'+f.sha256+'`\n';
      page += '\n';
    }
    page += en?'[Verify downloads](../security/)\n':'[Vérifier les téléchargements](../security/)\n';
    await writeFile('src/content/docs/'+(en?'en/':'')+'downloads.md',page);
  }
} finally { await rm(dir,{recursive:true,force:true}); }
