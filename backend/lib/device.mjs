export function device(ua='',platform='',arch='',bits='',touch=0,osVersion=''){
  const text=platform+' '+ua;
  if(/Android/i.test(text))return 'android';
  if(/iPad|iPhone|iPod/i.test(text)||(/Mac/i.test(text)&&touch>1))return 'ios';
  if(/Mac/i.test(text))return 'mac';
  if(/CrOS/i.test(text))return 'unknown';
  const arm=/arm|aarch/i.test(arch||ua);
  const x64=arch ? arch==='x86'&&bits==='64' : /\b(x86_64|amd64)\b/i.test(ua);
  if(/Windows|Win32/i.test(text)){
    const modern=osVersion?Number(osVersion.split('.')[0])>=1:/Windows NT 10\.0/i.test(ua);
    // Reduced Chromium UA may say Win64 even on ARM. Require client hints.
    return arm?'arm':modern&&arch&&x64?'windows-x64-10':'windows';
  }
  if(/Linux/i.test(text)){
    if(arm)return 'arm';
    if(!x64)return 'linux';
    if(/Ubuntu[ /](22\.04|24\.04|26\.04)\b|Debian[ /]13\b/i.test(ua))return 'linux-amd64-deb';
    if(/Fedora[ /]44\b/i.test(ua))return 'linux-x86_64-rpm';
    return 'linux64';
  }
  return 'unknown';
}
