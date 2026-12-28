const C='ficha-unica-3.12.0-1de1ae2531',L=["./","chaves.js","guia.html","privacidade.html","telas/1.webp","telas/10.webp","telas/11.webp","telas/12.webp","telas/13.webp","telas/14.webp","telas/15.webp","telas/16.webp","telas/17.webp","telas/18.webp","telas/19.webp","telas/2.webp","telas/20.webp","telas/21.webp","telas/22.webp","telas/23.webp","telas/24.webp","telas/25.webp","telas/26.webp","telas/3.webp","telas/4.webp","telas/5.webp","telas/6.webp","telas/7.webp","telas/8.webp","telas/9.webp","demografico-de-teste.xlsx","app.js","app.css","fonte.woff2","vendor/xlsx.js","cid10.txt","app.webmanifest","icones/logo2-180.png","icones/logo2-192.png","icones/logo2-512.png","icones/logo2-mascara.png","icones/selo2.png"];
const pega=u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.redirected?r.blob().then(b=>new Response(b,{status:200,headers:{'Content-Type':r.headers.get('Content-Type')||''}})):r});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(L.map(u=>pega(u).then(r=>c.put(u,r)))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ficha-unica-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='trocar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),f=u.pathname.split('/').pop();if(q.method!=='GET'||u.origin!==location.origin)return;
if(f==='chaves.js')e.waitUntil(pega('chaves.js').then(r=>caches.open(C).then(c=>c.put('chaves.js',r))).catch(()=>{}));
e.respondWith(caches.open(C).then(c=>c.match(q.mode==='navigate'&&!["guia.html","privacidade.html"].includes(f)&&!/\.xlsx$/.test(f)?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
const CAIXA='fu-avisos',lerAv=()=>caches.open(CAIXA).then(c=>c.match('avisos.json')).then(r=>r?r.json():{}).catch(()=>({})),diaDe=d=>d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
async function chegouAviso(){
  const a=await lerAv(),hoje=diaDe(new Date()),l=[];let foi=null;
  if(a.id&&a.porteiro)for(let i=0;i<2&&!foi;i++)try{const c=typeof AbortController!=='undefined'?new AbortController():null,t=setTimeout(()=>c&&c.abort(),12000);try{foi=await(await fetch(a.porteiro,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({acao:'av_pega',id:a.id}),redirect:'follow',credentials:'omit',signal:c?c.signal:undefined})).json()}finally{clearTimeout(t)}}catch(_){foi=null}
  if(foi&&foi.l)l.push(...foi.l);
  // o lembrete do dia está na agenda deste aparelho; sem resposta do porteiro, vale a hora
  if(foi?foi.d:new Date().getHours()>=16)l.push(...(a.ag||[]).filter(x=>x.d===hoje));
  // dois toques quase juntos: o primeiro já buscou os dois textos. O segundo só repete, sem barulho, o que está na tela
  if(!l.length){const v=(await self.registration.getNotifications().catch(()=>[])).filter(x=>x.data&&Date.now()-x.data.em<180000).pop();l.push(v?{t:v.title,b:v.body,k:v.tag,a:v.data.abre}:{t:'Ficha Única',b:'Há novidade. Toque para ver.',k:'geral',a:''})}
  for(const x of l){const antes=(await self.registration.getNotifications({tag:x.k}).catch(()=>[]))[0],ha=antes&&antes.data?Date.now()-antes.data.em:1e9,quieto=!x.al&&ha<600000; // o mesmo assunto em menos de dez minutos troca o texto sem tocar de novo
    await self.registration.showNotification(String(x.t).slice(0,80),{body:String(x.b||'').slice(0,240),tag:x.k||'geral',renotify:!quieto,silent:quieto,lang:'pt-BR',icon:'icones/logo2-192.png',badge:'icones/selo2.png',vibrate:quieto?undefined:[120,70,120],timestamp:x.em||Date.now(),data:{abre:x.a||'',em:quieto?antes.data.em:Date.now()}})}
  if(self.navigator&&self.navigator.setAppBadge){const n=await self.registration.getNotifications().catch(()=>[]);self.navigator.setAppBadge(n.length||1).catch(()=>{})}
}
let fila=Promise.resolve();self.addEventListener('push',e=>e.waitUntil(fila=fila.then(chegouAviso,chegouAviso)));
self.addEventListener('notificationclick',e=>{e.notification.close();const abre=(e.notification.data||{}).abre||'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{for(const c of l)if(c.url.startsWith(self.registration.scope)&&'focus'in c){c.postMessage({abre});return c.focus()}return self.clients.openWindow('./?abre='+encodeURIComponent(abre))}))});
