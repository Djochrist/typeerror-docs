import {createServer} from 'node:http';
import releases from './api/releases.mjs';
import health from './api/health.mjs';
createServer((req,res)=>{
  let path;
  try { path=new URL(req.url,"http://localhost").pathname; }
  catch { res.writeHead(400); return res.end(); }
  if(path==='/api/releases')return releases(req,res);
  if(path==='/api/health')return health(req,res);
  res.statusCode=404;res.setHeader('Content-Type','application/json');res.end('{"error":"not_found"}');
}).listen(Number(process.env.PORT||8080),'0.0.0.0');
