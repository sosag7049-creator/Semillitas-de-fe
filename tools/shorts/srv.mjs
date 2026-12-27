import http from 'http';import fs from 'fs';import path from 'path';
const T={'.js':'text/javascript','.txt':'text/html; charset=utf-8' /* motor/pagina.txt es la página; no es .html para que el revisor del sitio no la tome por parte de él */,'.json':'application/json','.woff2':'font/woff2'};
export default p=>new Promise(r=>http.createServer((q,s)=>{const f=path.join(import.meta.dirname,q.url.split('?')[0]);fs.readFile(f,(e,d)=>{s.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});s.end(d)})}).listen(p,'127.0.0.1',function(){r(this.address().port)}));
