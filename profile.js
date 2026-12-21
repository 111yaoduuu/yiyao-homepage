(()=>{
const q=s=>document.querySelector(s),btn=q('#lang'),copy=q('#astronaut-btn'),toast=q('#toast');
let en=false;
try{en=localStorage.getItem('yd-lang')==='en'}catch{}
function render(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.querySelectorAll('[data-english]').forEach(n=>{n.dataset.cn??=n.textContent;n.textContent=en?n.dataset.english:n.dataset.cn});
 document.querySelectorAll('[data-tip]').forEach(n=>{n.dataset.cn??=n.dataset.hint;n.dataset.hint=en?n.dataset.tip:n.dataset.cn;n.setAttribute('aria-label',n.dataset.hint)});
 btn.textContent=en?'中':'EN';
 btn.title=en?'切换到中文':'Switch to English';
 copy.title=en?'Copy biography':'点击复制简介';copy.setAttribute('aria-label',copy.title);
 document.title=en?'Yiyao Du | Applied Statistics':'杜奕瑶 | 应用统计';
 window.dispatchEvent(new Event('resize'));
}
render();btn.onclick=()=>{en=!en;render();try{localStorage.setItem('yd-lang',document.documentElement.lang)}catch{}};
copy.onclick=async()=>{
const bio=q('.biography p');
try{await navigator.clipboard.writeText(bio.innerText);toast.textContent=en?'Bio copied':'已复制简介'}
catch{const r=document.createRange();r.selectNodeContents(bio);getSelection().removeAllRanges();getSelection().addRange(r);toast.textContent=en?'Selected for copying':'已选中，请手动复制'}
toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),1900)
};
})();
