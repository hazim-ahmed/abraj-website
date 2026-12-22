@echo off
title Luxury Towers Holding Website
echo Starting local server at http://127.0.0.1:4320 ...
start "" http://127.0.0.1:4320/index.html
node -e "const http=require('http'),fs=require('fs'),path=require('path');const mime={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.json':'application/json;charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};http.createServer((req,res)=>{const u=req.url.split('?')[0];let f=path.join(__dirname,u==='/'?'index.html':u);if(!fs.existsSync(f)){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(4320,'127.0.0.1');"
