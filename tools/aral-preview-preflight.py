#!/usr/bin/env python3
"""ARAL read-only preview preflight. Requires Python 3.12+, beautifulsoup4, lxml and Playwright/Chromium.
No network, Git writes, mail, or source changes. The standalone adapter is scoped to
'advantages' only. Other pages are tested as resource-connected snapshots, not
standalone exports. Supply a verified HEAD and site tree. Integration uses templates/r12 with original virtual URLs. The draft is a separate input.
Only the six currently approved Advantages photo slots are supported.
"""
import argparse, base64, hashlib, io, json, mimetypes, os, re, shutil, subprocess, sys, zipfile
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ADV='pages/advantages-employer-feedback-r12-preview.html'
HOME='design/hero/prototypes/hero-4s-k-views/ARAL_home_links_preview.html'
PAGES=[HOME,'index-employer-feedback-r12-preview.html','pages/products-employer-feedback-r12-preview.html',ADV,*['pages/'+p+'-employer-feedback-r12-preview.html' for p in ('contacts','drivers','partners')],'pages/ARAL-business-preview-B11.html']
ORIGIN='https://aral-preview.invalid/'
PHOTOS=['media/03_pages/advantages/hero/aral-advantages-pitstop.webp']+['media/03_pages/advantages/content/advantages-%s.jpg'%i for i in range(5)]
FONT='design/review/brand-compromise-20261123/nunito-review.woff2'

def git_hash(kind,data): return hashlib.sha1((kind+' '+str(len(data))+'\0').encode()+data).digest()
def blob(data): return git_hash('blob',data).hex()
def tree_hash(files, overrides=None):
    dirs={}
    for path,data in files.items():
        cur=dirs
        parts=path.split('/')
        for part in parts[:-1]: cur=cur.setdefault(part,{})
        cur[parts[-1]]=bytes.fromhex((overrides or {}).get(path,blob(data)))
    def calc(d):
        entries=[]
        for k,v in d.items():
            isdir=isinstance(v,dict)
            entries.append((k+('/' if isdir else ''),(b'40000 ' if isdir else b'100644 ')+k.encode()+b'\0'+(calc(v) if isdir else v)))
        return git_hash('tree',b''.join(v for _,v in sorted(entries)))
    return calc(dirs).hex()
HEX40=re.compile(r'[0-9a-f]{40}\Z')
HEX64=re.compile(r'[0-9a-f]{64}\Z')
SLOTS=dict(zip((".adv-race-media img", "#adv-xmf .xmf-logo", "#adv-deposits .xmf-comparison figure:nth-of-type(1) img", "#adv-deposits .xmf-comparison figure:nth-of-type(2) img", "#adv-protection .topic-media img", "#adv-aging .topic-media img"), PHOTOS))
MAX_FILE=64*1024**2
MAX_SITE=256*1024**2

def sha256(data): return hashlib.sha256(data).hexdigest()
def check_hex(value,pattern=HEX40):
    if not value or not pattern.fullmatch(value): raise ValueError('Expected full lowercase hash: '+str(value))
    return value

def safe_key(k):
    if not k or '\\' in k or ':' in k or any(x in ('','.','..') for x in k.split('/')):
        raise ValueError('Unsafe source path: '+k)
    return k

def read_zip(src, folder='site'):
    marker=folder+'/'
    with zipfile.ZipFile(src) as z:
        roots={n.split(marker,1)[0] for n in z.namelist() if not n.endswith('/') and (n.startswith(marker) or '/'+marker in n)}
        if len(roots)!=1: raise ValueError('Ambiguous/missing archive root')
        prefix=roots.pop()+marker; data={}; total=0; folded=set()
        for info in z.infolist():
            n=info.filename
            if n.startswith(prefix) and not info.is_dir():
                k=safe_key(n[len(prefix):]); total+=info.file_size
                if k.casefold() in folded or (info.external_attr>>16)&0o170000==0o120000: raise ValueError('Duplicate/symlink ZIP member: '+k)
                if info.file_size>MAX_FILE or total>MAX_SITE: raise ValueError('Source exceeds read limit')
                folded.add(k.casefold()); data[k]=z.read(info)
        return data

def git_read(repo,*args):
    return subprocess.run(['git','-C',str(repo),*args],check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=60,env={**os.environ,'GIT_OPTIONAL_LOCKS':'0'}).stdout

def load_site(src,git_repo=False,head=None,expected_tree=None,folder='site'):
    src=Path(src)
    if git_repo:
        actual=git_read(src,'rev-parse','HEAD').decode().strip()
        branch=git_read(src,'branch','--show-current').decode().strip()
        if actual!=head or branch!='aral-approved': raise ValueError('Local Git HEAD/branch differs from verified remote')
        if git_read(src,'rev-parse',head+':'+folder).decode().strip()!=expected_tree: raise ValueError('Local source tree differs from verified remote')
        # Read committed bytes (not Windows CRLF working-tree bytes); no temporary archive upload.
        return read_zip(io.BytesIO(git_read(src,'archive','--format=zip',head,folder)), folder)
    if src.is_dir():
        if src.is_symlink() or getattr(src,'is_junction',lambda:False)(): raise ValueError('Symlink/junction source unsupported')
        data={};folded=set();total=0
        for x in src.rglob('*'):
            if x.is_symlink() or getattr(x,'is_junction',lambda:False)(): raise ValueError('Symlink/junction in source: '+str(x))
            if x.is_file():
                k=safe_key(x.relative_to(src).as_posix()); size=x.stat().st_size;total+=size
                if k.casefold() in folded or size>MAX_FILE or total>MAX_SITE: raise ValueError('Duplicate or oversized source')
                folded.add(k.casefold());data[k]=x.read_bytes()
        return data
    return read_zip(src,folder)

def load_templates(source, git_repo, head, expected):
    # Keep the physical path separate from the virtual URL used by relative links.
    src=Path(source)
    if git_repo:
        expected=expected or git_read(src,'rev-parse',head+':templates/r12').decode().strip()
    elif src.is_dir():
        if src.name!='site': raise ValueError('Pass site/ alongside templates/r12/')
        src=src.parent/'templates'/'r12'
        if src.parent.is_symlink() or not src.is_dir(): raise ValueError('Missing or linked templates/r12')
    if not expected: raise ValueError('--templates-tree required for ZIP/directory integration')
    check_hex(expected)
    templates=load_site(src,git_repo,head,expected,'templates/r12')
    verify(templates,expected)
    if set(templates)!=set(PAGES[:-1]): raise ValueError('Expected seven R12 templates')
    return templates

def verify(files, expected, original_blob=None, cache_blob=None):
    check_hex(expected)
    actual=tree_hash(files)
    if actual==expected:
        if original_blob or cache_blob: raise ValueError('Cache exception not necessary for exact tree')
        return dict(tree=actual,matches=True,mode='exact',excluded=[])
    # Only a specifically identified cached experimental HTML may be excluded. It is NEVER a baseline or draft input.
    if original_blob and cache_blob:
        check_hex(original_blob);check_hex(cache_blob)
        if ADV in files and blob(files[ADV])==cache_blob and tree_hash(files,{ADV:original_blob})==expected:
            return dict(tree=actual,matches=True,mode='verified_resources_only',excluded=[ADV],cached_blob=cache_blob,expected_original_blob=original_blob)
    raise ValueError('Source differs from expected tree: '+actual)

def mime(path):
    return {'.woff2':'font/woff2','.woff':'font/woff','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'}.get(Path(path).suffix.lower(),mimetypes.guess_type(path)[0] or 'application/octet-stream')
def data_uri(data,typ): return 'data:'+typ+';base64,'+base64.b64encode(data).decode('ascii')
def local_path(url,base,refs=()):
    u=urlsplit(urljoin(base,url)); path=unquote(u.path)
    if u.scheme!='https' or u.username or u.password or u.port or u.query: raise ValueError('Unsupported resource URL: '+url[:160])
    if u.netloc=='aral-preview.invalid': return safe_key(path.lstrip('/'))
    if u.netloc in ('raw.githack.com','raw.githubusercontent.com'):
        match=re.fullmatch(r'/AlexALP9/ARAL-/([0-9a-f]{40})/site/(.+)',path)
        if match and match[1] in refs: return safe_key(match[2])
        raise ValueError('Unverified remote reference: '+url[:160])
    raise ValueError('External dependency: '+url[:160])

def check_slots(soup,files,refs,embedded=False):
    for sel,k in SLOTS.items():
        found=soup.select(sel)
        if len(found)!=1: raise ValueError('Expected exactly one photo in slot: '+sel)
        src=found[0].get('src','')
        if embedded:
            try: actual=decode_data(src)
            except Exception as exc: raise ValueError('Nonembedded photo in '+sel) from exc
            if actual!=files[k]: raise ValueError('Photo bytes differ in '+sel)
        elif local_path(src,ORIGIN+ADV,refs)!=k: raise ValueError('Wrong photo in '+sel+'; expected '+k)
    if not embedded and len(soup.find_all('img'))!=len(SLOTS): raise ValueError('Unexpected number of draft images; new slots need explicit approval')

def decode_data(uri):
    head,sep,b64=uri.partition(',')
    if not sep or not head.startswith('data:') or not head.endswith(';base64'): raise ValueError('Expected embedded base64 resource')
    return base64.b64decode(b64,validate=True)

CSS_URL=re.compile(r'url\(\s*(?:"([^"]*)"|\'([^\']*)\'|([^)]*?))\s*\)',re.I)

def build_adv(files,html,refs):
    """Static visual draft only; no PHP; links to other pages deliberately blocked."""
    used={}; base=ORIGIN+ADV
    def raw(k):
        if k not in files: raise ValueError('Missing resource: '+k)
        used[k]=blob(files[k]);return files[k]
    def embed(url,b):
        if not url or url.startswith(('data:','#')):return url
        k=local_path(url,b,refs); d=raw(k)
        if k.endswith('.svg'):
            # SVGs on this page have no external image references; fail closed if present.
            sx=BeautifulSoup(d,'xml');changed=False
            for el in sx.find_all(['image','use']):
                for attr in ('href','xlink:href'):
                    if el.has_attr(attr) and not el[attr].startswith(('data:','#')):el[attr]=embed(el[attr],ORIGIN+k);changed=True
            d=str(sx).encode() if changed else d
        return data_uri(d,mime(k))
    def css(code,b):
        if re.search(r'@import\b',code,re.I):raise ValueError('CSS @import needs explicit handling')
        return CSS_URL.sub(lambda m:'url("'+embed(next(g for g in m.groups() if g is not None).strip(),b)+'")',code)
    def script(k):
        s=raw(k).decode('utf-8-sig')
        if k.endswith('aral-header-11b.js'):
            s=s.replace("to('assets/aral-header-11b.css')",json.dumps(data_uri(css(raw('assets/aral-header-11b.css').decode('utf-8-sig'),ORIGIN+'assets/aral-header-11b.css').encode(),'text/css;charset=utf-8')))
            s=s.replace("to('assets/aral-logo-header-r9.svg')",json.dumps(embed('assets/aral-logo-header-r9.svg',ORIGIN)))
        if k.endswith('aral-employer-feedback-r12.js'):
            needle="headerScript.src=to('assets/aral-header-11b.js');"
            if s.count(needle)!=1:raise ValueError('Header dynamic loader changed: adapt preview explicitly')
            s=s.replace(needle,'headerScript.src='+json.dumps(script('assets/aral-header-11b.js'))+';')
        if k.endswith('aral-magnetic.js'):
            s=s.replace('.test(s.src)', '.test(s.dataset.aralSource || s.src)')
        return data_uri(s.encode(),'text/javascript;charset=utf-8')
    soup=BeautifulSoup(html,'html.parser')
    if not soup.head or not soup.body:raise ValueError('Not a complete HTML document')
    if soup.find(['form','iframe','frame','object','embed','video','audio']) or soup.find('meta',attrs={'http-equiv':True}): raise ValueError('Unsupported active document element in Advantages visual draft')
    check_slots(soup,files,refs)
    # Protected styles and scripts must be the verified shared resources; reject missing or substituted assets.
    expected_css={'assets/'+x for x in ('aral-footer-preview.css','aral-line-sidebar-preview.css','aral-employer-feedback-r12.css','aral-magnetic.css','aral-brand-colors-r12.css','aral-brand-r12.css')}
    expected_js={'assets/'+x for x in ('aral-magnetic.js','aral-footer-preview-r12.js','aral-line-sidebar-preview.js','aral-markup-footer-links.js','aral-employer-feedback-r12.js')}
    css_paths=[local_path(t['href'],base,refs) for t in soup.find_all('link',href=True) if 'stylesheet' in t.get('rel',[])]
    js_paths=[local_path(t['src'],base,refs) for t in soup.find_all('script',src=True)]
    if set(css_paths)!=expected_css or len(css_paths)!=len(expected_css) or set(js_paths)!=expected_js or len(js_paths)!=len(expected_js): raise ValueError('Shared CSS/JS set changed; explicit adapter review required')
    for tag in soup.find_all('base'):tag.decompose()
    tag=soup.new_tag('base',href=base);soup.head.insert(0,tag)
    csp=soup.new_tag('meta');csp['http-equiv']='Content-Security-Policy';csp['content']="default-src 'none'; img-src data: blob:; font-src data:; style-src 'unsafe-inline' data:; script-src 'unsafe-inline' data:; connect-src 'none'; form-action 'none'; object-src 'none'; frame-src 'none'";soup.head.insert(0,csp)
    for tag in soup.find_all('link',href=True):
        rel=tag.get('rel',[]);href=tag['href']
        if 'stylesheet' in rel:
            k=local_path(href,base,refs);tag['href']=data_uri(css(raw(k).decode('utf-8-sig'),ORIGIN+k).encode(),'text/css;charset=utf-8')
        elif 'icon' in rel:tag['href']=embed(href,base)
        else:raise ValueError('Unhandled link dependency: '+str(rel))
    for tag in soup.find_all('style'):
        code=tag.get_text()
        if re.search(r'@font-face\b',code,re.I):raise ValueError('Unapproved inline font definition')
        tag.string=css(code,base)
    for tag in soup.find_all(style=True):tag['style']=css(tag['style'],base)
    for tag in soup.find_all(['img','source']):
        if tag.has_attr('srcset'):raise ValueError('srcset requires explicit handling')
        if tag.has_attr('src'):tag['src']=embed(tag['src'],base)
    for tag in soup.find_all('script',src=True):
        k=local_path(tag['src'],base,refs);tag['data-aral-source']='/'+k;tag['src']=script(k)
        for a in ('data-site-root','data-feedback-root'):
            if tag.has_attr(a):tag[a]=ORIGIN
    # Block navigation in one-page artefact; defense in depth with CSP form-action/connect-src.
    guard=soup.new_tag('script');guard.string="""(()=>{const stop=e=>e.preventDefault();document.addEventListener('submit',stop,true);const neutralize=()=>{document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h&&!h.startsWith('#')){a.dataset.aralPreviewHref=h;a.setAttribute('href','#');a.removeAttribute('target');a.removeAttribute('download')}})};document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;stop(e);const h=a.getAttribute('href');if(h&&h.length>1&&h.startsWith('#')){try{document.getElementById(decodeURIComponent(h.slice(1)))?.scrollIntoView()}catch{}}},true);document.addEventListener('auxclick',stop,true);document.addEventListener('DOMContentLoaded',neutralize);new MutationObserver(neutralize).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});})();""";soup.head.insert(1,guard)
    check_slots(soup,files,refs,embedded=True)
    return str(soup),used

def browser_checks(browser, files, html, path, standalone=False, file_url=None):
    rows=[]
    for w,h in ((1440,1000),(390,844)):
        ctx=browser.new_context(offline=True,viewport={'width':w,'height':h},service_workers='block')
        log={'missing':[],'blocked':[],'errors':[],'loaded':[],'warnings':[],'csp':[]}
        def route(r):
            u=urlsplit(r.request.url);k=unquote(u.path).lstrip('/')
            if file_url and r.request.url==file_url and r.request.is_navigation_request(): return r.continue_()
            if standalone or u.netloc!='aral-preview.invalid' or r.request.method!='GET' or k.endswith('.php'):
                log['blocked'].append(u.netloc+u.path);return r.abort()
            if not standalone and path==HOME and k==HOME and r.request.is_navigation_request():
                return r.fulfill(status=200,body=text,content_type='text/html; charset=utf-8')
            if k not in files:log['missing'].append(k);return r.fulfill(status=404,body='missing')
            log['loaded'].append(k);return r.fulfill(status=200,body=files[k],content_type=mime(k),headers={'Access-Control-Allow-Origin':'*'})
        ctx.route('**/*',route)
        page=ctx.new_page();page.on('pageerror',lambda e:log['errors'].append(str(e)[:400]))
        def console(e):
            if e.type in ('warning','error'):log['warnings'].append(e.text[:300])
            if 'Content Security Policy' in e.text or 'violates the following' in e.text:log['csp'].append(e.text[:300])
        page.on('console',console)
        try:
            text=html if isinstance(html,str) else html.decode('utf-8-sig')
            if not standalone:
                # Like site-pages.cjs, omit redirect-only blocks in memory, never in source.
                if path in PAGES[:-1]:
                    text=re.sub(r"<!--legacy-->.*?<!--/legacy-->", "", text)
                # set_content is used because network navigation is unavailable in this environment.
                text=text.replace('<head>','<head><base href="'+ORIGIN+path+'">',1)
                if '<base ' not in text: raise ValueError('Cannot insert base')
            if file_url: page.goto(file_url,wait_until='load',timeout=20000)
            # HERO resolves media against location.href, not the document base.
            elif not standalone and path==HOME: page.goto(ORIGIN+HOME,wait_until='load',timeout=20000)
            else: page.set_content(text,wait_until='load',timeout=20000)
            page.wait_for_timeout(400)
            page.evaluate('''async () => { for(const i of document.images){i.loading="eager"} const cap=Math.min(document.documentElement.scrollHeight,30000); for(let y=0;y<cap;y+=Math.max(innerHeight-100,200)){window.scrollTo(0,y)}window.scrollTo(0,0);await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]);await Promise.race([Promise.allSettled([...document.images].map(i=>i.decode())),new Promise(r=>setTimeout(r,2000))]);}''')
            page.wait_for_timeout(300)
            state=page.evaluate('''() => ({title:document.title,imgs:document.images.length,bad:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.getAttribute('alt')||i.getAttribute('src')?.slice(0,80)),nunito:[...document.fonts].some(f=>f.family.replace(/['"]/g,'')==='Nunito'&&f.status==='loaded'),font:getComputedStyle(document.querySelector('main')||document.body).fontFamily,header:!!document.querySelector('#aral-header-11b'),footer:!!document.querySelector('.aral-global-footer'),overflow:document.documentElement.scrollWidth>innerWidth,heroReady:!!document.querySelector('.aral-scene.ready'),products:document.querySelectorAll('[data-product-open]').length,form:!!document.querySelector('#request-form')})''')
            # Verify exact bytes in each rendered semantic slot, not merely image count.
            if standalone:
                results={}
                for sel,k in SLOTS.items():
                    nodes=page.locator(sel)
                    if nodes.count()!=1: results[k]={'ok':False,'reason':'slot count'};continue
                    im=nodes.first.evaluate("""i=>({src:i.currentSrc,visible:i.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}),width:i.naturalWidth,height:i.naturalHeight,renderWidth:i.getBoundingClientRect().width,renderHeight:i.getBoundingClientRect().height})""")
                    try: actual=decode_data(im.pop('src'));identical=actual==files[k]
                    except Exception: identical=False
                    results[k]={**im,'identical':identical,'ok':identical and im['visible'] and min(im['width'],im['height'],im['renderWidth'],im['renderHeight'])>0}
                state['photo_slots']=results
                # Font family actually selected for main copy and loaded for Cyrillic; header has a separate family.
                state['font_check']=page.evaluate("""async()=>{const p=document.querySelector('#adv-xmf p');const header=document.querySelector('#aral-header-11b');if(!p||!header)return false;const f=getComputedStyle(p).fontFamily;const h=getComputedStyle(header).fontFamily;const faces=[...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family.replace(/['\"]/g,''));return f.split(',')[0].replace(/['\"]/g,'').trim()==='Nunito'&&faces.includes('Nunito')&&h.includes('ARAL Header Nunito')&&faces.includes('ARAL Header Nunito')&&document.fonts.check('400 16px Nunito','Проверка');}""")
                state['navigation_guard']=page.evaluate("""()=>{const links=[...document.querySelectorAll('a[href]')];const f=document.createElement('form');document.body.append(f);const allowed=f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));f.remove();return links.every(a=>a.getAttribute('href').startsWith('#'))&&!allowed&&!!document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content.includes("form-action 'none'");}""")
                state['header_contents']=page.evaluate("""()=>{const h=document.querySelector('#aral-header-11b');if(!h)return false;const t=s=>[...h.querySelectorAll(s)].map(x=>x.textContent.trim());const visible=[...h.querySelectorAll('.h11-main-nav a,.h11-audience-inner a,.h11-header-control,.h11-brand img')].every(x=>x.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&x.getBoundingClientRect().width>0);return visible&&JSON.stringify(t('.h11-audience-inner a'))===JSON.stringify(['Водителям','Бизнесу'])&&JSON.stringify(t('.h11-main-nav a'))===JSON.stringify(['Продукция','О бренде','Где купить','Сотрудничество','Преимущества ARAL'])&&h.querySelector('.h11-header-control')?.textContent.trim().startsWith('Сравнение')&&h.querySelector('.h11-count')?.hidden===true;}""")
                logo=page.locator('#aral-header-11b .h11-brand img')
                state['logo_exact']=logo.count()==1 and decode_data(logo.first.evaluate('i=>i.currentSrc'))==files['assets/aral-logo-header-r9.svg']
                state['footer_contents']=page.evaluate("""()=>{const f=document.querySelector('.aral-global-footer');return !!f?.querySelector('.af-wordmark')&&f.querySelector('.af-wordmark').textContent==='ARAL'&&f.querySelectorAll('.af-links a').length===7&&f.querySelector('.af-contact')?.checkVisibility()===true;}""")
            state.update({k:len(log[k]) for k in ['loaded','blocked','missing','errors','csp']});state['details']={k:list(dict.fromkeys(log[k]))[:8] for k in ['blocked','missing','errors','warnings']};state['size']=[w,h]
        except Exception as e:state={'size':[w,h],'exception':str(e)[:500],'environment_unavailable':('ERR_BLOCKED_BY_ADMINISTRATOR' in str(e))}
        rows.append(state);ctx.close();print('checked',path,standalone,w,h,{k:state.get(k) for k in ('imgs','bad','nunito','header','footer','blocked','missing','errors','exception')},flush=True)
    return rows

def protected_dest(dest,source,draft,git_repo=False):
    p=Path(dest).absolute()
    if p.exists() or p.is_symlink(): raise ValueError('Destination already exists: '+str(p))
    # Reject symlink/junction parents, including when the output is a new file.
    for a in p.parents:
        if a.is_symlink() or getattr(a,'is_junction',lambda:False)(): raise ValueError('Destination has symlink/junction parent')
        if (a/'.git').exists() or ((a/'AGENTS.md').exists() and (a/'site').is_dir()): raise ValueError('Destination inside a working repository')
    p=p.resolve();source=Path(source).resolve();draft=Path(draft).resolve()
    if p in (source,draft) or (source.is_dir() and source in p.parents): raise ValueError('Destination overlaps input')
    if not p.parent.is_dir(): raise ValueError('Output parent must exist')
    return p

def write_new(dest,content,source,draft,git_repo=False):
    dest=protected_dest(dest,source,draft,git_repo)
    with dest.open('x',encoding='utf-8',newline='') as f:f.write(content)

def check_viewports(rows):
    return len(rows)==2 and {tuple(r.get('size',[])) for r in rows}=={(1440,1000),(390,844)}

def aggregate(statuses):
    if 'FAIL' in statuses:return 'FAIL'
    if not statuses or 'NOT TESTED' in statuses:return 'NOT TESTED'
    return 'PASS'

def standalone_status(rows):
    if not check_viewports(rows):return 'NOT TESTED'
    results=[]
    required={'imgs','bad','font_check','header','footer','navigation_guard','header_contents','logo_exact','footer_contents','photo_slots','overflow','blocked','missing','errors','csp'}
    for r in rows:
        if r.get('exception'):
            results.append('NOT TESTED' if r.get('environment_unavailable') else 'FAIL');continue
        if not required<=r.keys():results.append('NOT TESTED');continue
        ok=(r['imgs']==7 and not r['bad'] and all(r[k] for k in ('font_check','header','footer','navigation_guard','header_contents','logo_exact','footer_contents')) and set(r['photo_slots'])==set(PHOTOS) and all(x.get('ok') for x in r['photo_slots'].values()) and not any(r[k] for k in ('overflow','blocked','missing','errors','csp')))
        results.append('PASS' if ok else 'FAIL')
    return aggregate(results)

def integration_reasons(rows,path):
    """Initial-render profile, not a complete functional or visual site test."""
    if not check_viewports(rows):return [{'status':'NOT TESTED','reason':'Both viewports required'}]
    results=[];b11=path==PAGES[-1]
    for r in rows:
        size=r['size'];problems=[]
        if r.get('exception'):
            results.append({'size':size,'status':'NOT TESTED' if r.get('environment_unavailable') else 'FAIL','reason':r['exception']});continue
        required={'imgs','bad','nunito','font','header','footer','blocked','missing','errors','overflow','heroReady'}
        if not required<=r.keys():results.append({'size':size,'status':'NOT TESTED','reason':'Incomplete measurement'});continue
        if r['bad'] or not r['imgs']:problems.append('Missing/failed HTML image')
        if not r['nunito'] or not r['font'].lower().startswith('nunito'):problems.append('Main Nunito not confirmed')
        if not r['header']:problems.append('11B not installed')
        # Approved B11 has no shared footer in its source; preserve that design.
        if not b11 and not r['footer']:problems.append('Expected footer absent')
        for k in ('blocked','missing','errors','overflow'):
            if r[k]:problems.append(k+'='+str(r[k]))
        if path==HOME and not r['heroReady']:problems.append('HERO not ready in simulated origin; real local site not verified')
        results.append({'size':size,'status':'FAIL' if problems else 'PASS','reasons':problems,'footer_expected':not b11})
    return results

def integration_status(rows,path):return aggregate([r['status'] for r in integration_reasons(rows,path)])

def main(argv=None):
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('source');p.add_argument('--templates-tree',help='Git tree SHA of templates/r12 for ZIP or directory integration');p.add_argument('--git-repo',action='store_true',help='Read committed site from existing local aral-approved Git repo');p.add_argument('--head',required=True,help='Full HEAD freshly verified through GitHub');p.add_argument('--tree',required=True,help='Full site tree SHA from same HEAD');p.add_argument('--equivalent-ref',action='append',default=[],help='Other full commit SHA independently verified to have identical site tree');p.add_argument('--adv-original-blob');p.add_argument('--cached-adv-blob',help='Exact known excluded archive page blob; both hashes required');p.add_argument('--draft',required=True);p.add_argument('--draft-sha256',required=True);p.add_argument('--report',required=True);p.add_argument('--output');p.add_argument('--chromium',default=shutil.which('chromium'));scope=p.add_mutually_exclusive_group();scope.add_argument('--all-pages',action='store_true');scope.add_argument('--integration-page',action='append',choices=PAGES,default=[],help='Check selected approved page(s); repeat for smaller batches');p.add_argument('--file-test',action='store_true',help='Attempt direct file:// browser test, in addition to in-memory test');a=p.parse_args(argv)
    check_hex(a.head);check_hex(a.tree);check_hex(a.draft_sha256,HEX64);refs={a.head,*a.equivalent_ref}
    for ref in refs:check_hex(ref)
    if bool(a.adv_original_blob)!=bool(a.cached_adv_blob):raise ValueError('Both cache exclusion hashes required')
    report_path=protected_dest(a.report,a.source,a.draft,a.git_repo);output_path=protected_dest(a.output,a.source,a.draft,a.git_repo) if a.output else None
    if output_path==report_path:raise ValueError('Output and report must differ')
    integration_scope=PAGES if a.all_pages else list(dict.fromkeys(a.integration_page))
    report={'integration_scope':integration_scope,'head':a.head,'expected_tree':a.tree,'head_verification':'caller supplies freshly checked remote HEAD/tree; no network in tool','equivalent_refs':a.equivalent_ref,'source_mode':'git archive of committed HEAD' if a.git_repo else 'zip or directory','checks':{},'integration':{},'standalone':'NOT TESTED','file_open':'NOT TESTED','integration_status':'NOT TESTED','output_written':False,'limits':['Advantages-only standalone adapter; no PHP or cross-page navigation.','Browser checks do not certify visual design or all JS/dynamic states.','No real mail. Windows and actual user browser not certified.']}
    exit_code=1
    try:
        files=load_site(a.source,a.git_repo,a.head,a.tree);verified=verify(files,a.tree,a.adv_original_blob,a.cached_adv_blob);report['verified']=verified;report['site_files']=len(files)
        if verified['excluded']:del files[ADV] # never use excluded experimental file as baseline
        templates={}
        if any(path != PAGES[-1] for path in integration_scope):
            templates=load_templates(a.source,a.git_repo,a.head,a.templates_tree)
            report['templates_tree']=tree_hash(templates)
        draft=Path(a.draft).read_bytes()
        if sha256(draft)!=a.draft_sha256:raise ValueError('Draft differs from explicitly selected SHA256')
        report['draft_sha256']=a.draft_sha256
        built,used=build_adv(files,draft,refs);report['standalone_bytes']=len(built.encode());report['embedded_resources']=used
        report['output_sha256']=sha256(built.encode())
        with sync_playwright() as pw:
            b=pw.chromium.launch(executable_path=a.chromium,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
            try:
                report['runtime']={'python':sys.version.split()[0],'platform':sys.platform,'chromium':b.version}
                rows=browser_checks(b,files,built,ADV,True);report['checks']['standalone_memory']=rows;report['standalone']=standalone_status(rows)
                if a.file_test and report['standalone']=='PASS':
                    import tempfile
                    with tempfile.TemporaryDirectory(prefix='aral-preview-check-') as tmp:
                        fp=Path(tmp)/'preview.html';fp.write_bytes(built.encode());rows=browser_checks(b,files,built,ADV,True,fp.as_uri());report['checks']['standalone_file']=rows;report['file_open']=standalone_status(rows)
                if integration_scope:
                    for path in integration_scope:
                        source=files if path==PAGES[-1] else templates
                        if path not in source: report['integration'][path]={'status':'NOT TESTED','reason':'approved page absent from verified resources-only snapshot'};continue
                        rows=browser_checks(b,files,source[path],path);report['integration'][path]={'status':integration_status(rows,path),'evaluation':integration_reasons(rows,path),'rows':rows}
                    report['integration_status']=aggregate([v['status'] for v in report['integration'].values()])
            finally:b.close()
        if report['standalone']=='PASS' and report['file_open']!='FAIL' and output_path:
            write_new(output_path,built,a.source,a.draft,a.git_repo);report['output_written']=True
        if report['standalone']=='PASS' and report['file_open']!='FAIL':
            exit_code=2 if integration_scope and report['integration_status']!='PASS' else (3 if a.file_test and report['file_open']=='NOT TESTED' else 0)
    except Exception as exc:
        report['error']=str(exc)[:1200]
        if report['standalone']=='NOT TESTED' and isinstance(exc,ValueError):report['standalone']='FAIL'
    report['overall_status']=('FAIL' if report.get('error') or exit_code==1 or report['integration_status']=='FAIL' else 'NOT TESTED' if exit_code in (2,3) else 'PASS')
    report['exit_code']=exit_code
    write_new(report_path,json.dumps(report,ensure_ascii=False,indent=2),a.source,a.draft,a.git_repo)
    print(json.dumps({k:report.get(k) for k in ('standalone','file_open','integration_status','output_written','exit_code','error')},ensure_ascii=False),flush=True)
    return exit_code

if __name__=='__main__':
    try:sys.exit(main())
    except Exception as exc:print('REFUSED:',exc,file=sys.stderr);sys.exit(1)
