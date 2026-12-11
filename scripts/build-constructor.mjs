import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const folder = new URL('../public/trip-constructor/', import.meta.url);
// Pin the build-only bundler. npm caches it; no extra production runtime dependency.
for (const [entry,output] of [['constructor.js','constructor.bundle.js'],['constructor-entry.css','constructor.bundle.css']]) {
  const args=[new URL(entry,folder).pathname,'--bundle','--format=esm','--target=es2020','--minify','--outfile='+new URL(output,folder).pathname];
  if (process.env.ZM_ESBUILD_BINARY) execFileSync(process.env.ZM_ESBUILD_BINARY,args,{stdio:'inherit'});
  else execFileSync('npm',['exec','--yes','--package=esbuild@0.25.9','--','esbuild',...args],{stdio:'inherit'});
}
// The iframe and the server-rendered page must load the same route prices.
const registry=JSON.parse(fs.readFileSync(new URL('../src/lib/route-registry.json',import.meta.url),'utf8'));
const data=`window.ZM_TRIP=${JSON.stringify({revision:registry.revision,routes:registry.records})};\n`;
fs.writeFileSync(new URL('trip-data.js',folder),data);
const version=createHash('sha256').update(data).update(fs.readFileSync(new URL('constructor.bundle.js',folder))).update(fs.readFileSync(new URL('constructor.bundle.css',folder))).digest('hex').slice(0,12);
const htmlFile=new URL('constructor.html',folder);
let html=fs.readFileSync(htmlFile,'utf8');
html=html.replace(/<link rel="stylesheet"[^>]*>/g,'');
html=html.replace('</head>',`<link rel="stylesheet" href="constructor.bundle.css?v=${version}"></head>`);
html=html.replace(/<script[^>]*\bsrc="trip-data.js[^\"]*"[^>]*><\/script>/g,'');
html=html.replace(/<script type="module" src="constructor(?:\.bundle)?\.js[^\"]*"><\/script>/g,'');
html=html.replace(/<script id="constructor-loader">[\s\S]*?<\/script>/g,'');
html=html.replace(/<img\b[^>]*>/g,tag=>tag.replace(/\ssrc=/,' data-src='));
const loader=`<script id="constructor-loader">const params=new URLSearchParams(location.search);const airportLayout=params.get('layout')==='airport'&&params.get('embed')==='1';if(airportLayout)document.body.classList.add('airport-pilot');document.body.setAttribute('aria-busy','true');setTimeout(async()=>{try{await import('./trip-data.js?v=${version}');await import('./constructor.bundle.js?v=${version}');document.body.setAttribute('aria-busy','false')}catch(error){if(airportLayout){document.body.textContent='Не удалось загрузить расчёт. Обновите страницу или свяжитесь с диспетчером по телефону вверху страницы.';document.body.setAttribute('aria-busy','false');return;}document.body.setAttribute('aria-busy','false');document.getElementById('errors').textContent='Не удалось загрузить конструктор. Обновите страницу или свяжитесь с нами по телефону.';document.getElementById('price').textContent='Расчёт временно недоступен';}},airportLayout?0:1800);</script>`;
html=html.replace('</body>',loader+'</body>');
fs.writeFileSync(htmlFile,html);
console.log('Constructor assets version:',version);
