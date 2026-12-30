// R12 remains the source of page content. Only permanent URLs are indexable.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {productPaths} = require('../site/assets/aral-catalog.js');
const hero = 'design/hero/prototypes/hero-4s-k-views/';
const pages = [
 ['/',hero+'ARAL_home_links_preview.html','ARAL — немецкие моторные масла для бизнеса и автомобилистов',
  'Моторные масла ARAL для магазинов, автосервисов и автопарков. Каталог для легкового и грузового транспорта, оптовые заявки и адреса магазинов.'],
 ['/about/','index-employer-feedback-r12-preview.html','О бренде ARAL — история немецких моторных масел',
  'История ARAL, этапы развития бренда и материалы о технологиях производства моторных масел.'],
 ['/partners/','pages/partners-employer-feedback-r12-preview.html','Моторные масла ARAL оптом — сотрудничество для бизнеса',
  'Сотрудничество с ARAL для магазинов, автосервисов и автопарков. Обсудите ассортимент, фасовки и условия оптовой поставки с менеджером.'],
 ['/advantages/','pages/advantages-employer-feedback-r12-preview.html','Преимущества масел ARAL — технология XMF',
  'Как технология ARAL XMF помогает контролировать отложения, защищать нагруженные детали и противодействовать загущению моторного масла.'],
 ['/where-to-buy/','pages/contacts-employer-feedback-r12-preview.html','Где купить моторное масло ARAL — магазины и контакты',
  'Контакты для оптовых закупок ARAL, розничные магазины, онлайн-каналы и сервисное обслуживание.'],
 ['/drivers/','pages/drivers-employer-feedback-r12-preview.html','Как выбрать моторное масло ARAL — водителям',
  'Как сверить требования автомобиля, вязкость SAE, классы API и ACEA и одобрения производителя с документацией на моторные масла ARAL.']
];
const aliases = new Map(pages.map(([url,file])=>[file.split('/').pop(),url]));
for (const [file,url] of Object.entries({
 'products-r15-markup-preview.html':'/catalog/', 'products-employer-feedback-r12-preview.html':'/catalog/',
 'drivers-08-markup-preview.html':'/drivers/', 'partners-11-markup-preview.html':'/partners/',
 'index-markup-preview.html':'/about/', 'advantages-04-markup-preview.html':'/advantages/',
 'contacts-03-markup-preview.html':'/where-to-buy/'
})) aliases.set(file,url);

function directLinks(html) {
 return html.replace(/href="([^"]+)"/g,(original,href)=>{
  if (/^(?:[a-z]+:|#|\/\/)/i.test(href)) return original;
  const old=new URL(href,'https://araloil.ru/');
  let target=aliases.get(old.pathname.split('/').pop());
  if (!target) return original;
  let hash=old.hash;
  if (target==='/catalog/' && hash.startsWith('#/')) {
   if (hash==='#/compare') target='/catalog/compare/';
   else if (hash!=='#/catalog') target=productPaths[hash.split('/').pop()];
   assert.ok(target,href);
   hash='';
  }
  if(hash==='#company') hash='';
  return 'href="'+target+old.search+hash+'"';
 });
}
function about(html) {
 // Only these two panels are reachable in R12. Exclude historical mock pages.
 const panel = /<div aria-label="[^"]+" class="aral-page[^"]*" data-route="(\w+)"[^>]*>[\s\S]*?<\/footer><\/div>/g;
 const keys=[];
 html=html.replace(panel,(block,key)=>{
  keys.push(key);
  if (key==='company') return block;
  if (key!=='interesting') return '';
  return block
   .replace(/<header class="nav">[\s\S]*?<\/header>/,'')
   .replace(/<h1([^>]* id="interesting-title"[^>]*)>(.*?)<\/h1>/,'<h2$1>$2</h2>');
 });
 assert.equal(keys.length,7);
 // Keep a single visible H1 and the same 11B header on either panel.
 return html
  .replace(/document.title = titles.*?;/,`const active = document.querySelector('.aral-page.is-active');
    active.prepend(document.getElementById('aral-header-11b'));
    for (const panel of pages) {
      const current=panel.querySelector(panel.dataset.route==='interesting'?'#interesting-title':'.hero-copy h1,.hero-copy h2');
      const tag=panel===active?'h1':'h2';
      if (current.localName!==tag) {
        const next=document.createElement(tag);
        for (const {name,value} of current.attributes) next.setAttribute(name,value);
        next.textContent=current.textContent;
        current.replaceWith(next);
      }
    }`)
  .replace('const requested = decodeURIComponent(location.hash.slice(1));','const requested = location.hash.slice(1);')
  .replace('window.scrollTo(0,0);', "if (!requested || routes.includes(requested)) window.scrollTo(0,0);")
  .replace('</head>','<noscript><style>#interesting[hidden]{display:block!important}</style></noscript></head>')
  .replace(/((?:src|href)="|url\(["\x27]?)(?:\.\/)?(media|assets)\//g,'$1/$2/');
}
function home(html) {
 return html.replaceAll('../../../../','/').replace('href="review.css"','href="/'+hero+'review.css"')
  .replace('src="review.js"','src="/'+hero+'review.js"')
  .replace('<a href="README.md">Инструкция и ограничения</a>','Инструкция и ограничения')
  .replace(/(<article [^>]*data-product-open="([^"]+)"[^>]*>\s*<h3 class="pc-title">)([^<]+)<\/h3>/g,
    (_,start,id,name)=>{
     assert.ok(productPaths[id]);
     return start+'<a style="color:inherit;text-decoration:none" href="'+productPaths[id]+'">'+name+'</a></h3>';
    })
  .replace(/const dest="[^"]+";/,'')
  .replace("function open(id){location.href=dest+'#/product/'+encodeURIComponent(id)}",
           "function open(id){document.querySelector('[data-product-open=\"'+id+'\"] .pc-title a').click()}");
}
function contentPages(templates) {
 return pages.map(([url,file,title,description])=>{
  let html=fs.readFileSync(path.join(templates,file),'utf8').replace(/\r\n/g,'\n');
  assert.ok(html.includes('location.replace("'+url+'"'));
  html=html.replace(/<!--legacy-->.*?<!--\/legacy-->/,'')
   .replace(/<meta [^>]*name="description"[^>]*>/,'')
   .replace(/data-(site|feedback)-root="[^"]*"/g,'data-$1-root="/"');
  if (url==='/about/') html=about(html);
  if (url==='/') html=home(html);
  return {path:url,title,description,template:directLinks(html)};
 });
}
module.exports={contentPages,directLinks};
