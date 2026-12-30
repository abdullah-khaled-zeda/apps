(function(){
  var path=location.pathname.split('/').filter(Boolean);
  var root=(path.length>=2)?'../':'./';
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register(root+'sw.js',{scope:root}).catch(function(){});
    });
  }
  var btn=document.querySelector('[data-install]'),prompt=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt=e;if(btn)btn.hidden=false;});
  if(btn){btn.addEventListener('click',function(){
    if(!prompt)return;
    prompt.prompt();
    prompt.userChoice.then(function(){prompt=null;btn.hidden=true;});
  });}
  window.addEventListener('appinstalled',function(){if(btn)btn.hidden=true;});
})();
