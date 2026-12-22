var b=document.getElementById('menu');b.onclick=function(){b.setAttribute('aria-expanded',document.body.classList.toggle('open'))};
addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('open');b.setAttribute('aria-expanded',false)}});
document.querySelectorAll('iframe[data-auto]').forEach(function(f){var n=0;function size(){try{var h=Math.ceil(f.contentDocument.body.getBoundingClientRect().height);if(h>50&&Math.abs(h-f.offsetHeight)>4&&n<40){n++;f.style.height=h+'px'}}catch(e){}}
f.addEventListener('load',function(){n=0;size();setInterval(size,700)});addEventListener('resize',function(){n=0})});
