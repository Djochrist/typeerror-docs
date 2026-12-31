export const formats = ['windows-x64-10','linux-amd64-deb','linux-x86_64-rpm','linux-x86_64-tar'];
const version=/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/;
export function asset(target,v,r) {
  if(typeof v!=='string'||!version.test(v)||!formats.includes(target)) throw Error('Invalid target');
  const win=target===formats[0];
  if(!win && (!Number.isInteger(r)||r<1||r>999999)) throw Error('Invalid revision');
  const tag=(win?'typeerror-uptodown':'typeerror-linux')+'-v'+v;
  const name=[tag+'-windows-x64-10.exe','typeerror_'+v+'-'+r+'_amd64.deb',
    'typeerror-'+v+'-'+r+'.x86_64.rpm','typeerror-'+v+'-linux-x86_64.tar.gz'][formats.indexOf(target)];
  return 'https://github.com/Djochrist/software-releases/releases/download/'+tag+'/'+name;
}
export function valid(x){
  try{return typeof x?.sha256==='string' && /^[a-f0-9]{64}$/.test(x.sha256) &&
    x.url===asset(x.target,x.version,x.revision)}catch{return false}
}
export function linux(row){
  if(row===null)return [];
  if(row?.app!=='typeerror-linux')throw Error('Invalid Linux channel');
  return formats.slice(1).map((target,i)=>{
    const {version,revision}=row;
    const file={version,revision,target,url:asset(target,version,revision),sha256:row.files[['deb','rpm','gz'][i]]};
    if(!valid(file))throw Error('Invalid Linux file');
    return file;
  });
}
