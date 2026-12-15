// Cursolândia: guarda a página para abrir sem internet. Busca a versão nova primeiro; sem rede, usa a guardada.
const C='cursolandia-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.webmanifest','./icon.svg'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // Só guarda arquivos do próprio site e das bibliotecas; nunca dados da conta (Supabase).
  const u=new URL(e.request.url);if(u.origin!==location.origin&&!/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|esm\.sh|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))));
});
