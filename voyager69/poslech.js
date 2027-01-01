(()=>{
const section=document.querySelector('#poslech')
if(!section)return
const btn=document.createElement('a')
btn.className='outline';btn.href=location.href.split('#')[0]+'#poslech';btn.textContent='▶ Poslech'
document.querySelector('.record .actions').append(btn)
const local=section.dataset.local==='1'
const tracks=section.querySelectorAll('[data-audio]')
for(const link of tracks)link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 tracks.forEach(t=>t.removeAttribute('aria-current'));link.setAttribute('aria-current','true')
 const player=document.createElement(local?'video':'iframe')
 player.title=link.lastChild.textContent
 if(local){player.controls=true;player.src=link.href;player.playsInline=true}
 else{player.allowFullscreen=true;player.allow='autoplay; encrypted-media; picture-in-picture';player.src='https://www.youtube-nocookie.com/embed/'+link.dataset.audio+'?autoplay=1'}
 section.querySelector('#screen').replaceChildren(player)
 if(local)player.play().catch(()=>{})
 const info=section.querySelector('#playing')
 info.textContent=player.title
 if(!local){const open=document.createElement('a');open.href=link.href;open.textContent='　Na YouTube ↗';info.append(open)}
 if(matchMedia('(max-width:760px)').matches)player.scrollIntoView({block:'center'})
}
})()
