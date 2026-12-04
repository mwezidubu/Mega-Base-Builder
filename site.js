/* Shared script for the home and information pages.
   1) Fills elements marked data-notices with each game's trademark notice, from games.js.
   2) Builds the contact email link in the browser, so the address is not written in the page source. */
(function(){
 var g=window.MEGABASE_GAMES||[];
 document.querySelectorAll('[data-notices]').forEach(function(el){g.forEach(function(x){var li=document.createElement('li'),b=document.createElement('b');b.textContent=x.name+': ';li.append(b,document.createTextNode(x.notice));el.appendChild(li)})});
 var addr=['mwezidubu','gmail.com'].join('@');
 document.querySelectorAll('[data-contact]').forEach(function(a){a.href='mailto:'+addr;a.textContent=addr;a.removeAttribute('data-contact')});
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js')}catch(e){}
})();
