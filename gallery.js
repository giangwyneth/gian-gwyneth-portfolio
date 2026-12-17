
for(const rail of document.querySelectorAll('.rail')){
 const track=rail.querySelector('.track'), buttons=rail.querySelectorAll('button');
 function sync(){
  buttons[0].disabled=track.scrollLeft<2;
  buttons[1].disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;
 }
 buttons.forEach((button,i)=>button.onclick=()=>{
  const step=track.children[1].offsetLeft-track.children[0].offsetLeft;
  track.scrollBy({left:(i?1:-1)*step*Math.max(1,Math.floor(track.clientWidth/step))});
 });
 track.addEventListener('scroll',()=>{sync();hideArt()},{passive:true});
 new ResizeObserver(sync).observe(track);
 sync();
}
const preview=document.querySelector('#art-preview');
const hideArt=()=>preview.hidden=true;
for(const tile of document.querySelectorAll('.gallery__item')){
 function show(){
 const box=tile.getBoundingClientRect();
 preview.src=tile.href;
 preview.style.left=(box.left+box.width/2>innerWidth/2?Math.max(12,box.left-innerWidth*.47-16):Math.min(innerWidth*.53-12,box.right+16))+'px';
 preview.hidden=false;
 }
 tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});
 tile.addEventListener('pointerleave',hideArt);
 tile.addEventListener('focus',()=>{if(tile.matches(':focus-visible'))show()});
 tile.addEventListener('blur',hideArt);
}
window.addEventListener('keydown',e=>{if(e.key==='Escape')hideArt()});
window.addEventListener('scroll',hideArt,{passive:true});
window.addEventListener('resize',hideArt);
