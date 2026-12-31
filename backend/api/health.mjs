export default function handler(req,res){
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET'){res.statusCode=405;res.setHeader('Allow','GET');return res.end('{"error":"method_not_allowed"}');}
  res.end('{"status":"ok","service":"typeerror-api"}');
}
