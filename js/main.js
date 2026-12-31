function go(){var h=location.hash.slice(1)||'home';var el=document.getElementById('v-'+h);if(!el){h='home';el=document.getElementById('v-home')}
document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v===el));
document.querySelectorAll('nav a').forEach(a=>a.dataset.p===h.split("-")[0]?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',go);go();
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();var d=new FormData(e.target);open('https://wa.me/918306332905?text='+encodeURIComponent('Hello Dalbro, I am '+d.get('n')+'. Category: '+d.get('c')+'. Requirement: '+d.get('r')),'_blank')});

var s=document.querySelectorAll('.slide'),d=document.querySelectorAll('.dots button'),n=0,t;
function show(i){n=i%s.length;s.forEach((e,k)=>e.classList.toggle('on',k===n));d.forEach((e,k)=>k===n?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'))}
function play(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(()=>show(n+1),6000)}
d.forEach((e,k)=>e.onclick=()=>{show(k);play()});show(0);play();

document.querySelectorAll('form.wa').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();var m='Hello Dalbro, I would like a quote.';new FormData(f).forEach((v,k)=>m+=' '+k+': '+v+'.');open('https://wa.me/918306332905?text='+encodeURIComponent(m),'_blank','noopener')}));
document.querySelectorAll('.arrow').forEach(a=>a.onclick=()=>{show(n+(a.classList.contains('next')?1:s.length-1));play()});
