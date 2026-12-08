require('http').createServer((q,s)=>s.end('ok')).listen(process.env.PORT||3000,'0.0.0.0');
