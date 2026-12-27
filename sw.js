const C='ficha-unica-3.9.0-35cca466ef',L=["./","chaves.js","guia.html","privacidade.html","telas/1.webp","telas/10.webp","telas/11.webp","telas/12.webp","telas/13.webp","telas/14.webp","telas/15.webp","telas/16.webp","telas/2.webp","telas/3.webp","telas/4.webp","telas/5.webp","telas/6.webp","telas/7.webp","telas/8.webp","telas/9.webp","demografico-de-teste.xlsx","app.js","app.css","fonte.woff2","vendor/xlsx.js","cid10.txt","app.webmanifest","icones/192.png","icones/512.png","icones/180.png","icones/mascara.png"];
const pega=u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.redirected?r.blob().then(b=>new Response(b,{status:200,headers:{'Content-Type':r.headers.get('Content-Type')||''}})):r});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(L.map(u=>pega(u).then(r=>c.put(u,r)))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ficha-unica-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='trocar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),f=u.pathname.split('/').pop();if(q.method!=='GET'||u.origin!==location.origin)return;
if(f==='chaves.js')e.waitUntil(pega('chaves.js').then(r=>caches.open(C).then(c=>c.put('chaves.js',r))).catch(()=>{}));
e.respondWith(caches.open(C).then(c=>c.match(q.mode==='navigate'&&!["guia.html","privacidade.html"].includes(f)&&!/\.xlsx$/.test(f)?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
