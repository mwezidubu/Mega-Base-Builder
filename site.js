/* Fills any element marked data-notices with each game's trademark notice, from games.js. */
(function(){var g=window.MEGABASE_GAMES||[];document.querySelectorAll('[data-notices]').forEach(function(el){g.forEach(function(x){var li=document.createElement('li'),b=document.createElement('b');b.textContent=x.name+': ';li.append(b,document.createTextNode(x.notice));el.appendChild(li)})})})();
