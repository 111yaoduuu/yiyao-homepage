const viewer=document.querySelector('#figure-view'),pan=viewer.querySelector('.pan'),pic=pan.querySelector('img'),ctrl=viewer.querySelectorAll('button');
function fit(){if(!pic.naturalWidth)return;pic.style.width=Math.floor(Math.min(pan.clientWidth,pan.clientHeight*pic.naturalWidth/pic.naturalHeight,pic.naturalWidth))+'px';pic.style.cursor='zoom-in'}
function scaleTo(w,x=.5,y=.5){
 const width=pic.offsetWidth,height=pic.offsetHeight;
 const left=(pan.scrollLeft+x*pan.clientWidth-Math.max(0,(pan.clientWidth-width)/2))/width;
 const top=(pan.scrollTop+y*pan.clientHeight-Math.max(0,(pan.clientHeight-height)/2))/height;
 fit();if(w<=pic.offsetWidth)return;
 pic.style.width=Math.min(pic.naturalWidth,w)+'px';pic.style.cursor='zoom-out';
 pan.scrollLeft=left*pic.offsetWidth-x*pan.clientWidth;pan.scrollTop=top*pic.offsetHeight-y*pan.clientHeight
}
pic.onload=fit;ctrl[1].onclick=()=>scaleTo(pic.offsetWidth/1.6);ctrl[2].onclick=fit;ctrl[3].onclick=()=>scaleTo(pic.offsetWidth*1.6);ctrl[4].onclick=()=>scaleTo(pic.naturalWidth);
pic.onclick=e=>{if(pic.style.cursor==='zoom-out')return fit();const x=e.offsetX/pic.offsetWidth,y=e.offsetY/pic.offsetHeight;scaleTo(pic.naturalWidth);pan.scrollLeft=pic.offsetWidth*x-pan.clientWidth/2;pan.scrollTop=pic.offsetHeight*y-pan.clientHeight/2};
addEventListener('resize',()=>{if(viewer.open)fit()});

const figure=document.querySelector('.diagram'),lang=document.querySelector('#language');
document.querySelectorAll('.diagram').forEach(figure=>figure.onclick=()=>{pic.src=figure.querySelector('img').src;pic.alt=figure.querySelector('img').alt;viewer.showModal();fit()});
ctrl[0].onclick=()=>viewer.close();viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
let en=false;try{en=localStorage.getItem('yd-lang')==='en'}catch{}
function translate(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.querySelectorAll('[data-english]').forEach(el=>{el.dataset.cn??=el.textContent;el.textContent=en?el.dataset.english:el.dataset.cn});
 lang.textContent=en?'中':'EN';document.title=document.querySelector('h1').textContent
}
lang.onclick=()=>{en=!en;translate();try{localStorage.setItem('yd-lang',document.documentElement.lang)}catch{}};translate();
const steps=[...document.querySelectorAll('.step')];
steps.forEach(b=>b.onclick=()=>{steps.forEach(a=>{a.setAttribute('aria-pressed',a===b);document.getElementById(a.getAttribute('aria-controls')).hidden=a!==b})});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}));
document.querySelectorAll('section').forEach(el=>reveal.observe(el));

const gallery=[...document.querySelectorAll('.gallery-tab')];
gallery.forEach(b=>b.onclick=()=>gallery.forEach(a=>{a.setAttribute('aria-pressed',a===b);document.getElementById(a.getAttribute('aria-controls')).hidden=a!==b}));
