/* ARAL R9 preview: shared navigation and original logo with a tight transparent SVG viewport. */
(()=>{'use strict';
 const script=document.currentScript;
 const ROOT=new URL(script?.dataset.feedbackRoot||'./',document.baseURI);
 const to=p=>new URL(p,ROOT).href;
 const routes={
  home:to('design/hero/prototypes/hero-4s-k-views/ARAL_home_links_preview.html'),
  company:to('index-employer-feedback-r12-preview.html#company'),
  products:to('pages/products-employer-feedback-r12-preview.html#/catalog'),
  drivers:to('pages/drivers-employer-feedback-r12-preview.html'),
  partners:to('pages/partners-employer-feedback-r12-preview.html'),
  advantages:to('pages/advantages-employer-feedback-r12-preview.html'),
  interesting:to('index-employer-feedback-r12-preview.html#interesting'),
  contacts:to('pages/contacts-employer-feedback-r12-preview.html#contacts-stores')
 };
 const linkMapping=[
 ['index-employer-feedback-r11-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r11-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r11-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r11-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r11-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r11-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],

 ['index-employer-feedback-r10-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r10-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r10-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r10-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r10-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r10-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],

 ['index-employer-feedback-r9-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r9-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r9-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r9-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r9-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r9-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],

 ['index-employer-feedback-r8-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r8-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r8-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r8-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r8-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r8-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],
 ['index-employer-feedback-r5-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r5-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r5-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r5-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r5-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r5-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],
 ['index-employer-feedback-r4-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r4-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r4-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r4-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r4-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r4-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],
 ['index-employer-feedback-r3-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r3-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r3-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r3-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r3-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r3-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],
 ['index-employer-feedback-r1-preview.html',to('index-employer-feedback-r12-preview.html')],
 ['pages/products-employer-feedback-r1-preview.html',to('pages/products-employer-feedback-r12-preview.html')],
 ['pages/drivers-employer-feedback-r1-preview.html',to('pages/drivers-employer-feedback-r12-preview.html')],
 ['pages/partners-employer-feedback-r1-preview.html',to('pages/partners-employer-feedback-r12-preview.html')],
 ['pages/advantages-employer-feedback-r1-preview.html',to('pages/advantages-employer-feedback-r12-preview.html')],
 ['pages/contacts-employer-feedback-r1-preview.html',to('pages/contacts-employer-feedback-r12-preview.html')],
 ['design/hero/prototypes/hero-4s-k-views/ARAL_home_contour_2A_footer_preview.html',routes.home],
 ['design/hero/prototypes/hero-4s-k-views/ARAL_home_markup_preview.html',routes.home],
 ['index-footer-preview.html',routes.company],
 ['index-markup-preview.html',routes.company],
 ['pages/products-r15-contour-2A-footer-preview.html',routes.products],
 ['pages/products-r15-markup-preview.html',routes.products],
 ['pages/drivers-08-footer-preview.html',routes.drivers],
 ['pages/drivers-08-markup-preview.html',routes.drivers],
 ['pages/partners-11-footer-preview.html',routes.partners],
 ['pages/partners-11-markup-preview.html',routes.partners],
 ['pages/advantages-04-footer-preview.html',routes.advantages],
 ['pages/advantages-04-markup-preview.html',routes.advantages],
 ['pages/contacts-03-footer-preview.html',routes.contacts],
 ['pages/contacts-03-markup-preview.html',routes.contacts],
 ];
 const menu=[
  ['Продукция',routes.products,'products'],
  ['О бренде',routes.company,'company'],
  ['Где купить',routes.contacts,'contacts'],
  ['Сотрудничество',routes.partners,'partners'],
  ['Преимущества ARAL',routes.advantages,'advantages']
 ];
 function rewriteInternalLinks(){
  const rootPath=ROOT.pathname;
  document.querySelectorAll('a[href]').forEach(a=>{
   const raw=a.getAttribute('href');
   if(!raw||raw.startsWith('#')||/^(?:mailto:|tel:|javascript:)/i.test(raw))return;
   let old;try{old=new URL(raw,document.baseURI)}catch{return}
   if(old.origin!==ROOT.origin||!old.pathname.startsWith(rootPath))return;
   for(const [from,target] of linkMapping){
    if(old.pathname.endsWith('/'+from)){
     const u=new URL(target);
     if(old.hash)u.hash=old.hash;
     a.href=u.href;return;
    }
   }
  });
 }
 function installHeader11B(){
  const headerScript=document.createElement('script');
  headerScript.src=to('assets/aral-header-11b.js');
  headerScript.dataset.siteRoot=ROOT.href;
  document.head.appendChild(headerScript);
 }
 function installAudienceMotion(){
  document.querySelectorAll('#audiences .audience-tile .card-link-label').forEach((label,i)=>{
   label.dataset.magnetic=i===0?'audience-drivers':'audience-partners';
  });
 }
 function hideCoolantPublicReferences(){
  const obsolete=/Silikatfrei\s*G12|охлаждающ(?:ие|ая|их)\s+жидкост(?:и|ь|ей)|антифриз/iu;
  document.querySelectorAll('.mini,.part-benefit').forEach(el=>{
   if(obsolete.test(el.textContent||'')){
    if(el.classList.contains('mini'))el.remove();
    else{
     const p=el.querySelector('p');
     if(p) p.textContent='В каталоге представлены масла для легковых автомобилей и грузового транспорта. Ассортимент можно отфильтровать по типу транспорта и техническим характеристикам.';
    }
   }
  });
  document.querySelectorAll('p').forEach(p=>{
    if(/Для Aral Silikatfrei G12/.test(p.textContent||''))p.remove();
  });
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const textNodes=[];while(walker.nextNode())textNodes.push(walker.currentNode);
  for(const t of textNodes){
   if(!t.parentElement||['SCRIPT','STYLE','NOSCRIPT'].includes(t.parentElement.tagName))continue;
   const old=t.nodeValue||'';
   const next=old
    .replace(/(?:,\s*)?и технические жидкости/giu,'')
    .replace(/,\s*охлаждающие жидкости/giu,'')
    .replace(/и одну охлаждающую жидкость/giu,'')
    .replace(/17 продуктов для формирования закупочного перечня/giu,'16 моторных масел для формирования закупочного перечня');
   if(next!==old)t.nodeValue=next;
  }
 }
 function makeRouteInspection(){
  const btn=document.createElement('button');
  btn.className='aral-review-toggle';btn.type='button';btn.textContent='Показать пути к скрытым разделам';btn.setAttribute('aria-pressed','false');
  document.body.appendChild(btn);
  function mark(){
   let n=0;
   document.querySelectorAll('main a[href],.aral-global-footer a[href]').forEach(a=>{
    if(a.classList.contains('aral-review-toggle'))return;
    let u;try{u=new URL(a.href)}catch{return}
    let category=u.pathname.includes('drivers-employer-feedback-')?'ДЛЯ ВОДИТЕЛЕЙ':u.hash==='#interesting'?'ИНТЕРЕСНОЕ':null;
    if(!category)return;
    n++;a.classList.add('aral-review-route');a.dataset.aralReviewTip=category+' · '+n;
   });
   return n;
  }
  mark();
  function update(on){
   document.body.classList.toggle('aral-review-links-on',on);
   btn.setAttribute('aria-pressed',String(on));
   btn.textContent=on?'Скрыть подсветку переходов':'Показать пути к скрытым разделам';
  }
  btn.addEventListener('click',()=>update(!document.body.classList.contains('aral-review-links-on')));
  update(new URLSearchParams(location.search).get('review')==='links');
 }
 function setDotLink(el){
  if(!el||el.classList.contains('aral-r3-dot-link'))return;
  el.classList.add('aral-r3-dot-link');
  el.querySelectorAll('[aria-hidden="true"]').forEach(n=>{if(n.textContent?.trim()==='↗')n.remove()});
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const n of nodes){if(n.nodeValue?.includes('↗'))n.nodeValue=n.nodeValue.replace(/\s*↗/g,'')}
 }
 function applyR9ContentReview(){
  document.querySelectorAll('#audiences .card-link-label').forEach(setDotLink);
  for(const foot of document.querySelectorAll('.aral-global-footer')){
   const lead=foot.querySelector('.af-lead');
   if(lead){const link=lead.querySelector('a');if(link){lead.replaceChildren(link);setDotLink(link)}}
   // Retain all original editorial teasers: Интересное, Каталог, Техническая информация (PDS / SDS).
   foot.querySelectorAll('.af-news .af-teaser').forEach(link=>link.classList.remove('aral-r3-dot-link'));
   const contact=foot.querySelector('.af-contact');
   const partner=contact?.querySelector('a.af-cta:not(.aral-r9-driver-cta)');
   if(partner){
    partner.classList.remove('aral-r3-dot-link');
    partner.textContent='Для партнёров';
    partner.classList.add('aral-r9-footer-cta');
    partner.setAttribute('data-magnetic','footer-partners');
    let driver=contact.querySelector('a.aral-r9-driver-cta');
    if(!driver){
     driver=document.createElement('a');
     driver.className='af-cta aral-r9-driver-cta';
     partner.insertAdjacentElement('afterend',driver);
    }
    driver.href=routes.drivers;
    driver.classList.remove('aral-r3-dot-link');
    driver.textContent='Для автомобилистов';
    driver.classList.add('aral-r9-footer-cta');
    driver.setAttribute('data-magnetic','footer-motorists');
   }
  }
  document.querySelector('.aral-contour-compare')?.remove();
 }

 function installContactAndMenu(){
  for(const layout of document.querySelectorAll('.aral-global-footer .af-layout')){
   if(layout.querySelector('.af-column'))continue;
   const [identity,nav,news,contact]=layout.children;
   const left=document.createElement('div'),right=document.createElement('div');left.className=right.className='af-column';
   left.append(identity,news);right.append(nav,contact);layout.append(left,right);
  }

  for(const button of document.querySelectorAll('.home-menu-toggle,.nav-toggle,.mobile-toggle')){
   button.classList.add('aral-menu-toggle');
   button.innerHTML='<span class="aral-menu-label">МЕНЮ</span>';
   const label=()=>button.setAttribute('aria-label',button.getAttribute('aria-expanded')==='true'?'Закрыть меню':'Открыть меню');
   label();new MutationObserver(label).observe(button,{attributes:true,attributeFilter:['aria-expanded']});
   const header=button.closest('header');
   const nav=header.querySelector('.aral-jelly-menu');
   const close=(restoreFocus=false)=>{
    if(button.getAttribute('aria-expanded')!=='true')return;
    button.setAttribute('aria-expanded','false');nav?.classList.remove('open','is-open');
    if(restoreFocus)button.focus();
   };
   header.addEventListener('keydown',e=>{if(e.key==='Escape'){close(true);e.preventDefault()}});
   nav?.addEventListener('click',e=>{if(e.target.closest('a'))close()});
   document.addEventListener('click',e=>{if(!header.contains(e.target))close()});
   matchMedia('(min-width:1201px)').addEventListener('change',e=>{if(e.matches)close()});
  }
  for(const b of document.querySelectorAll('[data-max-phone]')){
   if(b.dataset.boundMax)return;b.dataset.boundMax='true';
   b.addEventListener('click',async()=>{
    const card=b.closest('.aral-approved-contact,.aral-contact-card,.af-contact');
    let status=card.querySelector('.aral-copy-status');
    if(!status){status=document.createElement('p');status.className='aral-copy-status';status.setAttribute('role','status');card.appendChild(status)}
    try{await navigator.clipboard.writeText('+7 (964) 640-12-35');status.textContent='Номер MAX скопирован'}
    catch{status.textContent='Номер для MAX: +7 (964) 640-12-35'}
   });
  }
 }
 function installTimelineConnectors(){
  document.querySelectorAll('#timeline .years').forEach(group=>{
   if(group.dataset.segmentedTimeline)return;
   group.dataset.segmentedTimeline='true';
   const buttons=[...group.querySelectorAll('.year-btn')];
   const segments=buttons.slice(1).map(()=>{
    const line=document.createElement('span');line.className='aral-year-connector';line.setAttribute('aria-hidden','true');group.append(line);return line;
   });
   const measure=()=>segments.forEach((line,i)=>{
    const a=buttons[i],b=buttons[i+1],left=a.offsetLeft+a.offsetWidth,gap=b.offsetLeft-left;
    const sameRow=Math.abs(a.offsetTop-b.offsetTop)<2;
    line.hidden=!sameRow||gap<=0;
    if(!line.hidden){line.style.left=left+'px';line.style.top=(a.offsetTop+a.offsetHeight/2)+'px';line.style.width=gap+'px'}
   });
   const observer=new ResizeObserver(measure);observer.observe(group);buttons.forEach(b=>observer.observe(b));
   measure();document.fonts?.ready.then(measure);
  });
 }
 // Keep decorative CTA arrows out of both static pages and catalog rerenders.
 // Arrow-only navigation controls (for example map next/previous) retain direction.
 function installPlainLinkLabels(){
  const arrows=/[↗↘↖↙→➜]/gu;
  function clean(root){
   const links=[];
   if(root.nodeType===Node.ELEMENT_NODE){
    const owner=root.closest('a,button');if(owner)links.push(owner);
   }
   if(root.querySelectorAll)links.push(...root.querySelectorAll('a,button'));
   for(const link of new Set(links)){
    if(link.matches('.nav-arrow,[data-keep-direction]')||!/[\p{L}\p{N}]/u.test(link.textContent||''))continue;
    const walker=document.createTreeWalker(link,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
     const node=walker.currentNode;
     if(node.parentElement.closest('svg,script,style'))continue;
     const old=node.nodeValue,next=old.replace(/\s*[↗↘↖↙→➜]/gu,'');
     if(next!==old)node.nodeValue=next;
    }
    for(const attr of ['aria-label','title']){
     const old=link.getAttribute(attr);if(!old)continue;
     const next=old.replace(arrows,'').trim();if(next!==old)link.setAttribute(attr,next);
    }
   }
  }
  clean(document);
  const observer=new MutationObserver(records=>{
   const roots=new Set();
   for(const record of records){
    if(record.type==='characterData'){if(record.target.parentElement)roots.add(record.target.parentElement)}
    else for(const node of record.addedNodes)roots.add(node.nodeType===Node.TEXT_NODE?node.parentElement:node);
   }
   for(const root of roots)if(root?.isConnected)clean(root);
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 function install(){
  rewriteInternalLinks();
  installHeader11B();
  installAudienceMotion();
  installTimelineConnectors();
  installContactAndMenu();
  hideCoolantPublicReferences();
  applyR9ContentReview();
  installPlainLinkLabels();
  if(new URLSearchParams(location.search).get('review')==='links')makeRouteInspection();
  setTimeout(applyR9ContentReview,0);
  document.body.dataset.feedbackPreview='r12';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
