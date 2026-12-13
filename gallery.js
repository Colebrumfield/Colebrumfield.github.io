const dialog=document.querySelector('dialog'), image=dialog.querySelector('img'), photos=[...document.querySelectorAll('article img')]
let pos
function show(i){
 pos=(i+photos.length)%photos.length
 const pic=photos[pos]
 image.src=pic.src
 image.alt=pic.alt
 image.classList.remove('zoom')
 dialog.querySelector('p').textContent=pic.alt
 dialog.querySelector('span').textContent=(pos+1)+' / '+photos.length
 if(!dialog.open)dialog.showModal()
}
photos.forEach((pic,i)=>{
 let link=pic.closest('a')
 if(!link){
  link=document.createElement('a')
  link.href=pic.src
  pic.replaceWith(link)
  link.append(pic)
 }
 link.onclick=e=>{e.preventDefault();show(i)}
})
dialog.querySelector('#prev').onclick=()=>show(pos-1)
dialog.querySelector('#next').onclick=()=>show(pos+1)
dialog.querySelector('#close').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')show(pos+1)
 if(e.key==='ArrowLeft')show(pos-1)
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
image.onclick=()=>image.classList.toggle('zoom')
