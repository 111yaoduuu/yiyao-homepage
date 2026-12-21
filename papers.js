(()=>{
const all=s=>Array.from(document.querySelectorAll(s)),q=s=>document.querySelector(s);
const rows=all('#publications tr[data-tags]'),buttons=all('#tagFilter button');
function matches(row,tag){return tag==='all'||row.dataset.tags.split(',').includes(tag)}
for(const button of buttons){
 const tag=button.dataset.tag;
 button.querySelector('.tag-count').textContent=rows.filter(r=>matches(r,tag)).length;
 button.onclick=()=>{
  buttons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
  rows.forEach(row=>row.hidden=!matches(row,tag));
  window.dispatchEvent(new Event('scroll'));
 }
}
for(const id of ['figure-view','news-archive']){
 const dialog=q('#'+id);
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
all('.zoom-figure').forEach(b=>b.onclick=()=>{
 const dialog=q('#figure-view'),img=dialog.querySelector('img');
 img.src=b.querySelector('img').src;
 img.alt=b.closest('tr').querySelector('papertitle').textContent;
 dialog.showModal();fit()
});
q('#all-news').onclick=()=>{
 const archive=q('#news-archive'),list=archive.querySelector('.updates');
 list.replaceChildren(...all('#awards > .updates > li').map(n=>n.cloneNode(true)));
 archive.showModal();list.scrollTop=0
};
})();
document.querySelector('.publication-authors-toggle').onclick=function(){
 this.setAttribute('aria-expanded',String(this.parentElement.classList.toggle('expanded')))
};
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

function legacyPaper(){
 const route={'#paper-classcyclegan':'classcyclegan.html','#paper-head-ct':'head-ct.html'}[location.hash];
 if(route)location.replace(route);
}
addEventListener('hashchange',legacyPaper);legacyPaper();
