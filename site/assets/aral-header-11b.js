/* Approved 11B header, with R12 routes and original local resources. */
(()=>{'use strict';
 const root=new URL(document.currentScript.dataset.siteRoot||'../',document.baseURI);
 const to=path=>new URL(path,root).href;
 const home=to('/');
 const products=to('catalog/');
 const menu=[
  ['Продукция',products],
  ['О бренде',to('/about/')],
  ['Где купить',to('/where-to-buy/#contacts-stores')],
  ['Сотрудничество',to('/partners/')],
  ['Преимущества ARAL',to('/advantages/')]
 ];
 const css=to('assets/aral-header-11b.css');
 if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(link=>link.href===css)){
  const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=css;document.head.appendChild(sheet);
 }
 function install(){
  let header=document.getElementById('aral-header-11b');
  if(header?.dataset.h11Bound==='true')return;
  if(!header){
   const old=document.querySelector('header.home-nav,header.site-header,header.nav,header[data-aral-header-11b]');
   if(!old)return;
   const countId=old.querySelector('#compareCount')?'compareCount':old.querySelector('#homeCompareCount')?'homeCompareCount':'h11CompareCount';
   const compareId=old.querySelector('#headerCompare')?'headerCompare':old.querySelector('#compareShortcut')?'compareShortcut':'h11Compare';
   header=document.createElement('header');header.id='aral-header-11b';header.setAttribute('aria-label','Шапка сайта ARAL');
   header.innerHTML=`<div class="h11-audience-bar"><nav class="h11-audience-inner" aria-label="Быстрые переходы"><a href="${to('/where-to-buy/')}">Водителям</a><a href="${to('pages/ARAL-business-preview-B11.html')}">Бизнесу</a></nav></div><div class="h11-header-row"><a class="h11-brand" href="${home}" aria-label="ARAL — на главную с HERO-анимацией"><img src="${to('assets/aral-logo-header-r9.svg')}" alt="Логотип ARAL" width="64" height="64"></a><nav class="h11-main-nav" aria-label="Основные разделы ARAL">${menu.map(([text,url])=>`<a href="${url}">${text}</a>`).join('')}</nav><div class="h11-header-tools"><a class="h11-header-control" id="${compareId}" href="${products}compare/">Сравнение <span class="h11-count" id="${countId}" hidden>0</span></a></div></div>`;
   old.replaceWith(header);
  }
  const nav=header.querySelector('.h11-main-nav');
  if(nav && !header.querySelector('.h11-toggle')){
   const toggle=document.createElement('button');
   toggle.type='button';
   toggle.className='h11-toggle';
   toggle.textContent='МЕНЮ';
   if(!nav.id)nav.id='h11-main-links';
   toggle.setAttribute('aria-controls',nav.id);
   const setOpen=open=>toggle.setAttribute('aria-expanded',String(open));
   const close=()=>setOpen(false);
   close();
   nav.before(toggle);
   toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
   nav.addEventListener('click',close);
   header.addEventListener('keydown',event=>{
    if(event.key==='Escape' && toggle.getAttribute('aria-expanded')==='true'){
     close();
     toggle.focus();
    }
   });
   document.addEventListener('click',event=>{if(!header.contains(event.target))close()});
   matchMedia('(max-width:760px)').addEventListener('change',close);
   window.addEventListener('pagehide',close);
  }
  const count=header.querySelector('.h11-count');
  if(!count)return;
  header.dataset.h11Bound='true';
  const visibility=()=>{count.hidden=Number(count.textContent)===0};
  const sync=()=>{let n=0;try{const v=JSON.parse(localStorage.getItem('aralProductsV13Compare')||'[]');if(Array.isArray(v))n=v.filter(x=>typeof x==='string').slice(0,4).length}catch{};if(count.textContent!==String(n))count.textContent=String(n);visibility()};
  // Existing catalogue/home handlers retain their count IDs and behaviour.
  new MutationObserver(visibility).observe(count,{childList:true,characterData:true,subtree:true});
  sync();window.addEventListener('focus',sync);window.addEventListener('pageshow',sync);window.addEventListener('storage',sync);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
