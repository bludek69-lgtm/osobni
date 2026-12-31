const el=s=>document.querySelector(s), menu=el('#menu'),nav=el('#nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Zavřít ×':'Menu ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
if(el('#cover')){
const img=el('#cover'),dialog=el('dialog'),flip=el('#flip')
let back=false
flip.onclick=()=>{back=!back;img.src='img/'+(back?'zadni':'predni')+'.webp';img.alt=(back?'Zadní':'Přední')+' obal The Road to the Stage';flip.textContent='↻　Otočit na '+(back?'přední':'zadní')+' stranu'}
el('#zoom').onclick=()=>{el('dialog img').src=img.src;el('dialog img').alt=img.alt;dialog.showModal()}
dialog.onclick=()=>dialog.close()
const list=el('#tracks'),songs=[...list.children],buttons=[...document.querySelectorAll('.sort button')]
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(c=>c.setAttribute('aria-pressed',c===b));list.append(...(i?[...songs].sort((a,b)=>a.dataset.order-b.dataset.order):songs))})
}

const redirects={'#kapela':'clenove','#merch':'merch','#hudba':'diskografie','#turne':'koncerty'}
if(document.body.classList.contains('index')&&redirects[location.hash])location.replace(redirects[location.hash]+'.html')
const viewer=el('#viewer'),photos=[...document.querySelectorAll('main a[href^="img/"]')]
let at=0
function photo(i){
 at=(i+photos.length)%photos.length
 const a=photos[at],img=el('#viewer img')
 img.src=a.href
 img.alt=a.querySelector('img')?.alt||a.textContent.trim()
 el('#viewer span').textContent=(at+1)+' / '+photos.length+'　'+img.alt
}
photos.forEach((a,i)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();photo(i);viewer.showModal()})
el('#viewer .close').onclick=()=>viewer.close()
el('#viewer div button:first-child').onclick=()=>photo(at-1)
el('#viewer div button:last-child').onclick=()=>photo(at+1)
viewer.onkeydown=e=>{if(e.key==='ArrowRight')photo(at+1);if(e.key==='ArrowLeft')photo(at-1)}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
function lyrics(){if(location.hash==='#text'&&el('details#text')){el('#text').open=true;el('#text').scrollIntoView()}}
lyrics()
window.addEventListener('hashchange',lyrics)
