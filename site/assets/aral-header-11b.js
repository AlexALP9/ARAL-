/* Approved 11B header, with R12 routes and original local resources. */
(()=>{'use strict';
 const root=new URL(document.currentScript.dataset.siteRoot||'../',document.baseURI);
 const to=path=>new URL(path,root).href;
 const home=to('design/hero/prototypes/hero-4s-k-views/ARAL_home_links_preview.html');
 const products=to('pages/products-employer-feedback-r12-preview.html');
 const menu=[
  ['Продукция',products+'#/catalog'],
  ['О бренде',to('index-employer-feedback-r12-preview.html#company')],
  ['Где купить',to('pages/contacts-employer-feedback-r12-preview.html#contacts-stores')],
  ['Сотрудничество',to('pages/partners-employer-feedback-r12-preview.html')],
  ['Преимущества ARAL',to('pages/advantages-employer-feedback-r12-preview.html')]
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
   header.innerHTML=`<div class="h11-audience-bar"><nav class="h11-audience-inner" aria-label="Быстрые переходы"><a href="${to('pages/contacts-employer-feedback-r12-preview.html')}">Водителям</a><a href="${to('pages/ARAL-business-preview-B11.html')}">Бизнесу</a></nav></div><div class="h11-header-row"><a class="h11-brand" href="${home}" aria-label="ARAL — на главную с HERO-анимацией"><img src="${to('assets/aral-logo-header-r9.svg')}" alt="Логотип ARAL" width="64" height="64"></a><nav class="h11-main-nav" aria-label="Основные разделы ARAL">${menu.map(([text,url])=>`<a href="${url}">${text}</a>`).join('')}</nav><div class="h11-header-tools"><a class="h11-header-control" id="${compareId}" href="${products}#/compare">Сравнение <span class="h11-count" id="${countId}" hidden>0</span></a></div></div>`;
   old.replaceWith(header);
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
