#!/usr/bin/env python3
"""Rebuild the approved R12 content color overrides without changing source layout."""
from pathlib import Path
import re, colorsys
root=Path(__file__).resolve().parents[1]
files=[root/'design/hero/prototypes/hero-4s-k-views/ARAL_home_employer_feedback_r12_preview.html',root/'index-employer-feedback-r12-preview.html',*sorted((root/'pages').glob('*r12*'))]
# Read the existing rules, changing color declarations only. All output is scoped
# to its source R12 page and to subjects inside main or the hero; no layout or motion copies.
def rules(text):
 text=re.sub(r'/\*.*?\*/','',text,flags=re.S)
 i=0
 while i<len(text):
  start=text.find('{',i)
  if start<0:return
  head=text[i:start].strip();j=start+1;depth=1;quote=None
  while j<len(text) and depth:
   c=text[j]
   if quote:
    if c==quote and text[j-1]!='\\':quote=None
   elif c in ('\x22','\x27'):quote=c
   elif c=='{':depth+=1
   elif c=='}':depth-=1
   j+=1
  yield head,text[start+1:j-1]
  i=j

def selectors(head):
 start=0;depth=0
 for i,c in enumerate(head):
  if c in '([':depth+=1
  elif c in ')]':depth-=1
  elif c==',' and depth==0:yield head[start:i].strip();start=i+1
 yield head[start:].strip()

def color(m, prop):
 raw=m.group(0);h=raw[1:];alpha=''
 if len(h) in (4,8):alpha=h[-1:]*2 if len(h)==4 else h[-2:];h=h[:-1] if len(h)==4 else h[:-2]
 if len(h)==3:h=''.join(c*2 for c in h)
 if len(h)!=6:return raw
 r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
 hue,l,s=colorsys.rgb_to_hls(r,g,b)
 # Keep white, neutral black and intentionally warm/green accents.
 if not (b>r+.025 and b>=g and .50<hue<.72):return raw
 if 'border' in prop:
  target='d6e3f1' if l>.72 else '0055c3'
 elif l>.85:target='e6eef9'
 elif l>.65:target='c9dcf6' if prop=='color' else 'e6eef9'
 elif s<.36:target='49637e'
 elif l<.29:target='0a3266'
 else:target='0055c3'
 return '#'+target+alpha

exclude=re.compile(r'header|footer|\.af-|\.aral-line-|\.aral-menu|\.home-(nav|brand|menu)|\.nav(?:\b|-)|\.navtools|\.navlinks|\.menu\b|\.brand(?:\b|-)|\.icon-btn|\.primary-link|\.aral-hbg|\.camera|\.aral-scene|\.k-|\.studio-floor|\[data-product|adv-race-media|\.aral-approved-messengers|\.aral-approved-vk|aral-contact-channels',re.I)
props=re.compile(r'^(?:color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-color)?|fill|stroke)$')
hexes=re.compile(r'#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b')
def convert(css,scope):
 out=[]
 for head,body in rules(css):
  if head.startswith(('@media','@supports')):
   inner=convert(body,scope)
   if inner:out.append(head+'{\n'+inner+'\n}')
   continue
  if head.startswith('@'):continue
  decl=[]
  for item in body.split(';'):
   name,sep,value=item.partition(':');name=name.strip()
   if not sep or not props.match(name) or 'url(' in value:continue
   new=hexes.sub(lambda m:color(m,name),value)
   decl.append(name+':'+new.strip())
  if not decl:continue
  sel=[]
  for s in selectors(head):
   if not s or exclude.search(s) or s in ('*','html','body',':root') or ':host' in s:continue
   s=re.sub(r'^body\s+','',s)
   # Constrain the selector's subject rather than guessing its ancestors.
   bound=':where(main,main *,.hero,.hero *)'
   match=re.search(r'::[a-z-]+|:(?:before|after)\b',s)
   if match:s=s[:match.start()]+bound+s[match.start():]
   else:s+=bound
   sel.append(scope+' '+s)
  if sel:out.append(','.join(sel)+'{'+(';'.join(decl))+'}')
 return '\n'.join(out)

out=['/* Approved R12 colors, scoped by page and main content. Header, photography,\n   photographic overlays, warm/green accents and animation declarations are excluded. */']

for p in files:
 key='home' if p.name.startswith('ARAL_home') else 'company' if p.name.startswith('index') else p.name.split('-')[0]
 text=p.read_text()
 scope=f'body[data-feedback-preview="r12"][data-aral-brand-page="{key}"]'
 sources=[]
 for fragment in re.findall(r'<style\b[^>]*>.*?</style>|<link\b[^>]*>',text,re.S):
  if fragment.startswith('<style'):
   sources.append(re.sub(r'^<style\b[^>]*>|</style>$','',fragment))
  elif re.search(r'rel=[\"\']stylesheet[\"\']',fragment):
   match=re.search(r'href=[\"\']([^\"\']+)',fragment)
   if match and not re.search(r'(?:^https?:|aral-brand-)',match[1]):
    sources.append((p.parent/match[1]).read_text())
 css='\n'.join(sources)
 out.append(convert(css,scope))
(root/'assets/aral-brand-colors-r12.css').write_text('\n'.join(out)+'\n')
print('Palette bytes:',(root/'assets/aral-brand-colors-r12.css').stat().st_size)
