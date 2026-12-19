const CACHE='shema-static-v76';
const ASSETS=[
 './','./index.html','./styles.css','./polish.css','./glass-ui.css','./rise-design-system.css','./exegesis.css','./knowledge.css','./connections.css','./research.css','./aurora.css','./motion.js','./notifications.js','./melquisedeque.js','./melquisedeque.css','./ios.css','./ios.js','./sermon-reader.css','./sermon-gallery.css','./sermon-gallery.js','./sermon-reader.js','./assets/ios/apple-touch-icon.png','./glass-ui.js','./app.js','./bible.js','./auth-ui.js','./backend.js',
 './supabase-config.js','./manifest.json','./exegesis.js','./exegesis.css','./knowledge.js','./knowledge.css','./connections.js','./connections.css','./research.js','./research.css','./assets/shema-logo.svg','./assets/shema-icon.svg','./assets/shema-app-icon.svg','./assets/fonts/manrope-latin-wght-normal.woff2','./assets/fonts/newsreader-latin-300-italic.woff2','./assets/fonts/frank-ruhl-libre-hebrew-300-normal.woff2'
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shema-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Rede primeiro para páginas, scripts e estilos: atualizações chegam na hora,
// inclusive no app instalado. O cache só é usado sem internet.
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==location.origin)return;
 const fresh=event.request.mode==='navigate'||/\.(html|js|css|json)$/.test(url.pathname)||url.pathname.endsWith('/');
 if(fresh){
  event.respondWith(fetch(event.request,{cache:'no-cache'}).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html'))));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 })));
});
