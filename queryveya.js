let en=false;try{en=localStorage.getItem('yd-lang')==='en';document.documentElement.dataset.theme=localStorage.getItem('yd-theme')||'light'}catch{}
const toggle=document.querySelector('#switch'),figures=[...document.querySelectorAll('.q-figure')],dialog=document.querySelector('#q-view'),image=dialog.querySelector('img'),pane=dialog.querySelector('section');
let active=null,actual=false;
function fit(){actual=false;image.style.width='100%';image.style.maxWidth='100%';pane.scrollTo(0,0)}
function render(){
 document.documentElement.lang=en?'en':'zh-CN';toggle.textContent=en?'中':'EN';
 document.querySelectorAll('span[data-en]').forEach(el=>{el.dataset.cn??=el.textContent;el.textContent=en?el.dataset.en:el.dataset.cn});
 figures.forEach(f=>f.querySelector('img').src=en?f.dataset.english:f.dataset.zh);
 if(active&&dialog.open){image.src=en?active.dataset.english:active.dataset.zh;fit()}
}
toggle.onclick=()=>{en=!en;render();try{localStorage.setItem('yd-lang',document.documentElement.lang)}catch{}};
figures.forEach(f=>f.onclick=()=>{active=f;image.src=en?f.dataset.english:f.dataset.zh;image.alt=f.querySelector('img').alt;dialog.showModal();fit()});
dialog.querySelector('#q-close').onclick=()=>dialog.close();
dialog.querySelector('#q-fit').onclick=fit;
dialog.querySelector('#q-zoom').onclick=()=>{actual=true;image.style.maxWidth='none';image.style.width=Math.max(image.naturalWidth,pane.clientWidth)+'px'};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{active=null};
render();
