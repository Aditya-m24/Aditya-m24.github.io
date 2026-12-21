document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
$$('#nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
// active link
const act=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(s=>act.observe(s));
// reveal + counters
const count=el=>{const to=+el.dataset.to,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1500,1);el.textContent=Math.floor(to*p)+(p===1&&el.hasAttribute('data-plus')?'+':'');if(p<1)requestAnimationFrame(f)})(t0)};
const rev=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');$$('[data-to]',e.target).forEach(count);o.unobserve(e.target)}}),{threshold:.15});
$$('.reveal').forEach(el=>rev.observe(el));
// typing
const ty=$('#typed'),roles=['Data Analytics','Enterprise Platforms','Web Development','AI and Machine Learning'];
let r=0,c=0,d=false;
(function tick(){const w=roles[r];ty.textContent=w.slice(0,c);if(!d&&c===w.length){d=true;return setTimeout(tick,1500)}if(d&&c===0){d=false;r=(r+1)%roles.length}c+=d?-1:1;setTimeout(tick,d?35:75)})();
// card glow follows mouse
$$('.card').forEach(k=>k.addEventListener('mousemove',e=>{const b=k.getBoundingClientRect();k.style.setProperty('--x',e.clientX-b.left+'px');k.style.setProperty('--y',e.clientY-b.top+'px')}));
// form -> opens email app
const f=$('#form'),fs=$('#fs');
f.onsubmit=e=>{e.preventDefault();const n=f.elements.name.value.trim(),m=f.elements.email.value.trim(),g=f.elements.message.value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(m)||g.length<10){fs.textContent='Please add your name, a valid email and a message (10+ characters).';return}
location.href='mailto:adityamahesh18@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(g+'\n\nFrom: '+n+' ('+m+')');fs.textContent='Opening your email app...'};
$('#year').textContent=new Date().getFullYear();

// dark / light mode
const root=document.documentElement,tb=$('#theme');
function setTheme(t){root.setAttribute('data-theme',t);tb.textContent=t==='dark'?'Light':'Dark';try{localStorage.setItem('theme',t)}catch(e){}if(window.setBgTheme)window.setBgTheme(t)}
setTheme(root.getAttribute('data-theme')||'dark');
tb.onclick=()=>setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');