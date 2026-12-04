/* Sets the colour theme before the page paints. Remembers the choice in this browser (megabase:theme).
   With no saved choice it always starts in dark mode. Any element with data-theme-toggle becomes the switch. */
(function(){
 var K='megabase:theme',d=document.documentElement;
 function pref(){try{var t=localStorage.getItem(K);if(t=='light'||t=='dark')return t}catch(e){}return'dark'}
 function apply(t,anim){
  if(anim){d.classList.add('mb-anim');setTimeout(function(){d.classList.remove('mb-anim')},450)}
  d.dataset.theme=t;
  var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t=='light'?'#f6f6f3':'#050709');
  document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.textContent=t=='light'?'Dark mode':'Light mode';b.setAttribute('aria-label','Switch to '+(t=='light'?'dark':'light')+' mode')});
  document.dispatchEvent(new Event('mb-theme'))}
 window.MBTheme={get:function(){return d.dataset.theme},set:function(t){try{localStorage.setItem(K,t)}catch(e){}apply(t,true)},toggle:function(){this.set(d.dataset.theme=='light'?'dark':'light')}};
 d.dataset.theme=pref();
 document.addEventListener('DOMContentLoaded',function(){apply(d.dataset.theme,false);document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){MBTheme.toggle()})})});
})();
