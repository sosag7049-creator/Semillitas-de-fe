// uso: node cuadros.mjs <historia> stills t1,t2,...   (cuadros de prueba, en segundos del mp3 original)
//      node cuadros.mjs <historia> part i n           (parte i de n; con SEGUIR=1 respeta los cuadros ya hechos)
import chrome from './chrome.mjs';import pp from 'puppeteer-core';import srv from './srv.mjs';import fs from 'fs';
const [,,h0,mode,a,b]=process.argv,h=h0.replace(/\/$/,''),O=`${h}/salida`,p=await srv(0);
const br=await pp.launch({executablePath:chrome,protocolTimeout:600000,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist',...(process.getuid?.()===0?['--no-sandbox']:[])]});const g=await br.newPage();
g.on('console',m=>{const t=m.text();if(!/404|GPU stall/.test(t))console.log(t)});g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto(`http://127.0.0.1:${p}/motor/pagina.txt?h=${h}`);await g.waitForFunction('window.ready',{timeout:60000});const n=await g.evaluate('ready');
const D=JSON.parse(fs.readFileSync(`${O}/data.json`));for(const d of['fr','st'])fs.mkdirSync(`${O}/${d}`,{recursive:true});
const go=async(i,f)=>fs.writeFileSync(f,Buffer.from((await g.evaluate(i=>frame(i),i)).split(',')[1],'base64'));
if(mode=='stills'){for(const t of a.split(',')){let i=D.T.findIndex(x=>x>=+t);if(i<0)i=n-1;const s=Date.now();await go(i,`${O}/st/${t}.jpg`);console.log(t,Date.now()-s)}}
else{const A=Math.floor(n*a/b),B=Math.floor(n*(+a+1)/b);for(let i=A;i<B;i++){const f=`${O}/fr/${String(i).padStart(5,'0')}.jpg`;if(!process.env.SEGUIR||!fs.existsSync(f))await go(i,f)}console.log('fin',a)}
await br.close();process.exit()
