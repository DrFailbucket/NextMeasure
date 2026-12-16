const cacheName='nextmeasure-v2.1.3'
const root=self.registration.scope
const assets=['index.html','manifest.webmanifest','icon.svg'].map(p=>new URL(p,root).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))))
self.addEventListener('activate',event=>event.waitUntil(Promise.all([self.clients.claim(),caches.delete('nextmeasure-v2.1.2')])))
self.addEventListener('fetch',event=>{
 const url=event.request.url===root?assets[0]:event.request.url
 if(event.request.method!=='GET'||!assets.includes(url))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const response=await fetch(event.request)
   if(response.ok){await cache.put(url,response.clone());return response}
   return await cache.match(url)||response
  }catch(error){const saved=await cache.match(url);if(saved)return saved;throw error}
 })())
})
