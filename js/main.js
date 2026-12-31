function go(){var h=location.hash.slice(1)||'home';var el=document.getElementById('v-'+h);if(!el){h='home';el=document.getElementById('v-home')}
document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v===el));
document.querySelectorAll('nav a').forEach(a=>a.dataset.p===h.split("-")[0]?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',go);go();
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();var d=new FormData(e.target);open('https://wa.me/918306332905?text='+encodeURIComponent('Hello Dalbro, I am '+d.get('n')+'. Category: '+d.get('c')+'. Requirement: '+d.get('r')),'_blank')});
