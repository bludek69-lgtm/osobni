for(const button of document.querySelectorAll('[data-show]')){
 const dialog=document.getElementById(button.dataset.show)
 button.addEventListener('click',()=>{dialog.showModal();dialog.scrollTop=0})
 dialog.addEventListener('click',event=>{
  const r=dialog.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()
 })
}
