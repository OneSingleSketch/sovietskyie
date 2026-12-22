var b=document.getElementById('menu');b.onclick=function(){b.setAttribute('aria-expanded',document.body.classList.toggle('open'))};
addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('open');b.setAttribute('aria-expanded',false)}});
try{var ss=JSON.parse(localStorage.getItem('sb-abawrmkmrtztulzgamab-auth-token'));if(ss&&ss.access_token)document.querySelector('.signin').textContent='My account'}catch(e){}
var dr=document.querySelector('.drop');if(dr){addEventListener('keydown',function(e){if(e.key==='Escape')dr.classList.add('shut')});dr.addEventListener('mouseleave',function(){dr.classList.remove('shut')});dr.addEventListener('focusout',function(e){if(!dr.contains(e.relatedTarget))dr.classList.remove('shut')})}
var sd=document.getElementById('sd'),sr=document.getElementById('sr');
if(sd){var day=function(n){return new Date(Date.now()+n*864e5).toISOString().slice(0,10)};sd.min=sr.min=day(0);sd.value=day(7);sr.value=day(14);sd.onchange=function(){sr.min=sd.value;if(sr.value&&sr.value<sd.value)sr.value=sd.value}}
document.querySelectorAll('iframe[data-auto]').forEach(function(f){f.setAttribute('scrolling','no');
function size(){try{var d=f.contentDocument;
var h=Math.ceil(d.documentElement.getBoundingClientRect().height);
if(d.querySelector('.ov.open'))h=Math.max(h,Math.min(720,innerHeight-40));
if(h>50&&Math.abs(h-f.offsetHeight)>0)f.style.height=h+'px'}catch(e){}}
function go(){size();try{new f.contentWindow.ResizeObserver(size).observe(f.contentDocument.body);f.contentDocument.addEventListener('click',function(){setTimeout(size,60)})}catch(e){}}
f.addEventListener('load',go);if(f.hasAttribute('data-q')&&location.search)f.src=f.getAttribute('src')+location.search;if(f.contentDocument&&f.contentDocument.readyState==='complete')go();setInterval(size,800)});
