var b=document.getElementById('menu');b.onclick=function(){b.setAttribute('aria-expanded',document.body.classList.toggle('open'))};
function shut(){document.body.classList.remove('open');b.setAttribute('aria-expanded',false)}
addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
document.addEventListener('click',function(e){if(!e.target.closest('#nav,#menu'))shut()});
document.querySelectorAll('iframe[data-auto]').forEach(function(f){f.setAttribute('scrolling','no');
function size(){try{var d=f.contentDocument;
var h=Math.ceil(d.documentElement.getBoundingClientRect().height);
if(d.querySelector('.ov.open'))h=Math.max(h,Math.min(720,innerHeight-40));
if(h>50&&Math.abs(h-f.offsetHeight)>0)f.style.height=h+'px'}catch(e){}}
function go(){size();try{new f.contentWindow.ResizeObserver(size).observe(f.contentDocument.body);f.contentDocument.addEventListener('click',function(){setTimeout(size,60)})}catch(e){}}
f.addEventListener('load',go);if(f.contentDocument&&f.contentDocument.readyState==='complete')go();setInterval(size,800)});
