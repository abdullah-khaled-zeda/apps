var CACHE='apps-v2';
self.addEventListener('install',function(e){
  e.waitUntil((async function(){
    var list=['./','./styles.css','./app.js','./index.html','./offline.html','./manifest.webmanifest'];
    try{var r=await fetch('./precache.json',{cache:'no-store'});if(r.ok){var more=await r.json();list=list.concat(more);}}catch(_){}
    var c=await caches.open(CACHE);
    await Promise.all(list.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){});}));
    self.skipWaiting();
  })());
});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    var ks=await caches.keys();
    await Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
    self.clients.claim();
  })());
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(req.mode==='navigate'){
    e.respondWith((async function(){
      try{var r=await fetch(req);var c=await caches.open(CACHE);c.put(req,r.clone());return r;}
      catch(_){return (await caches.match(req))||(await caches.match('./offline.html'))||(await caches.match('./'));}
    })());
    return;
  }
  e.respondWith((async function(){
    var hit=await caches.match(req);
    if(hit)return hit;
    try{var r=await fetch(req);if(r&&r.ok){var c=await caches.open(CACHE);c.put(req,r.clone());}return r;}
    catch(_){return hit||Response.error();}
  })());
});
