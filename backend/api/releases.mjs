import {getStatus} from '../lib/releases.mjs';
export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','https://djochrist.github.io');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='GET'){res.setHeader('Allow','GET');res.statusCode=405;return res.end(JSON.stringify({error:'method_not_allowed'}));}
  try{const value=await getStatus();res.setHeader('Cache-Control','public, max-age=60, s-maxage=300');res.end(JSON.stringify(value));}
  catch{res.setHeader('Cache-Control','no-store');res.statusCode=503;res.end(JSON.stringify({status:'unavailable',release:null}));}
}
