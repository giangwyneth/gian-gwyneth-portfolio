const one=s=>document.querySelector(s);
one('#year').textContent=new Date().getFullYear();
const menu=one('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.setAttribute('aria-expanded','false')});
if(one('.gallery')){
 const js=document.createElement('script');js.src='../gallery.js';document.body.append(js);
 const dialog=one('dialog');
 function zoom(a){
 a.onclick=e=>{e.preventDefault();one('#art-preview').hidden=true;const img=dialog.querySelector('img');img.src=a.href;img.alt=a.querySelector('img').alt;dialog.showModal()}
 }
 document.querySelectorAll('.gallery__item').forEach(zoom);
 dialog.onclick=()=>dialog.close();
 fetch('../samples.json').then(r=>r.json()).then(groups=>{
 for(const [key,files] of Object.entries(groups)){
 const wrap=document.querySelector('[data-samples="'+key+'"]');
 for(const {file,alt} of files){
 const a=document.createElement('a'),img=new Image();img.alt=alt;img.loading='lazy';img.src=a.href='../assets/images/'+file;a.append(img);zoom(a);wrap.append(a)
 }
 }
 });
}
document.querySelectorAll('.movie').forEach(box=>{
 const v=box.querySelector('video'),btn=box.querySelector('button');
 btn.onclick=async()=>{try{await v.play()}catch{btn.hidden=true;v.controls=true;box.title='Use the video controls to retry playback.'}};
 v.addEventListener('play',()=>{btn.hidden=true;for(const other of document.querySelectorAll('video'))if(other!==v)other.pause()});
 v.onended=()=>{btn.hidden=false};
});
const form=one('form');
if(form){
 const message=form.querySelector('textarea'),status=form.querySelector('[role=status]');
 message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Please include a message.');
 form.onsubmit=e=>{
 if(form.elements.website.value||!navigator.onLine){e.preventDefault();status.textContent='Unable to send. Check your connection or email me directly.';return}
 status.textContent='Sending your message through Jotform…';
 };
}
const copyEmail=one('#copy-email');
if(copyEmail){
 const result=one('#copy-result');
 let timer;
 copyEmail.onclick=async()=>{
  const email='giangwyneth.create@gmail.com';
  let copied=false;
  try{await navigator.clipboard.writeText(email);copied=true}
  catch{
   const field=document.createElement('textarea');
   field.value=email;
   field.style.cssText='position:fixed;left:-9999px;top:0';
   document.body.append(field);
   field.select();
   try{copied=document.execCommand('copy')}catch{}
   field.remove();
   copyEmail.focus({preventScroll:true});
  }
  clearTimeout(timer);
  result.parentElement.classList.add('feedback');
  result.textContent=copied?'Email address copied!':'Copy blocked. Please allow clipboard access and try again.';
  timer=setTimeout(()=>{result.textContent='';result.parentElement.classList.remove('feedback')},3000);
 };
}
