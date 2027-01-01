# 한국어 홈페이지(index.html)를 그대로 옮겨 en·ru·ne 페이지를 만들고, world/give.html로 네 언어 헌금 페이지(give/)도 만듭니다.
# '우리의 항해' 앨범(album/)은 world/album.html(틀)과 world/album.py(행사)로 만들고, 맨 위 행사를 index.html 공동체 부분에 넣습니다.
# index.html이나 world/give.html을 고친 뒤 실행하세요: python3 world/build.py  (번역이 빠진 글이 있으면 알려 주고 멈춥니다)
import re,os,sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,'world');sys.dont_write_bytecode=True
from text import HEAD,GIVE,ALBUM,NOTE,TAXI,T
import album;T=T+[r for r in album.rows() if r not in T]
H=re.compile('[가-힣]')
old=open('index.html',encoding='utf-8').read()
src,n=re.subn(r'(<!-- 최근 행사:.*?-->).*?(<!-- /최근 행사 -->)',lambda m:m[1]+'\n'+album.latest()+m[2],old,flags=re.S);assert n==1
css=re.search(r'<style>.*?</style>',src,re.S)[0][7:-8];body=src[src.index('<body>'):]
css=re.sub(r'/\*.*?\*/','',css,flags=re.S).replace('url(img/','url(../img/').replace('url(fonts/','url(../fonts/')
EXTRA='''
@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(../fonts/inter-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+2000-206F,U+2190-2193}
@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(../fonts/inter-cyrillic.woff2) format("woff2");unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:NotoDeva;font-weight:100 900;font-display:swap;src:url(../fonts/noto-devanagari.woff2) format("woff2");unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}
body{font-family:Inter,NotoDeva,Pretendard,"Apple SD Gothic Neo",sans-serif}
:lang(ne) :is(h1,h2,h3,.big,.nf span){letter-spacing:0!important}:lang(ne) h2{line-height:1.5}:lang(ne) body{font-weight:400}:lang(ne) .nf span{top:34px;line-height:14px}
.prow h3{line-height:1.35}.src{display:block;margin-top:8px;font-size:12px;color:#ccc}
.hero .cap{max-width:calc(100% - 2*var(--gut) - 60px);text-align:left}
.note{margin-top:30px;padding:16px 20px;border:1px solid var(--line);border-radius:12px}
.taxi{max-width:620px;margin:28px auto 0;padding:20px;border-radius:12px;background:var(--sub)}.taxi b{display:block;margin-top:6px;font:400 19px/1.55 Pretendard,"Apple SD Gothic Neo",sans-serif;color:var(--ink)}.taxi .btn{margin-top:14px;cursor:pointer}
dt{width:8.6em;hyphens:auto}#way .lead span{display:block}@media(max-width:480px){dt{width:7.6em;font-size:15px}dl div{gap:14px}}
@media(min-width:1100px) and (max-width:1399px){.tn{margin-left:18px}.tn a{padding:0 8px;font-size:14px}}
.btn{text-align:center;line-height:1.35}.fold>.btn{max-width:100%}.acct b{overflow-wrap:anywhere}
'''
body=re.sub(r'<p class="wk".*?</p>\n','',body,flags=re.S);body=re.sub(r'<!--.*?-->','',body,flags=re.S);body=re.sub(r'(?m)^//.*\n','',body)
body=re.sub(r'(src|href)="(img/|word/|popup\.js)',r'\1="../\2',body)
body=body.replace('<span style="white-space:nowrap">','<span>')
def once(s,a,b):
    assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
# 헌금·앨범 페이지: 윗줄·메뉴·맨 아래쪽과 그 동작은 홈페이지 것을 그대로 쓰고, 가운데만 world/give.html, world/album.html로 바꿉니다.
a=src.rindex('<script>{\n');shared=once(src[a:src.index('<script src="popup',a)],"if(location.hash==='#give')location.replace('give/');\n",'')
def outer(x):return re.sub(r'<a href="#',r'<a href="HOME#',x.replace('<a href="#top"','<a href="HOME"'))
def page(name,fill=''):
    c,m,j=re.search(r'<style>\n(.*?)</style>\n(<main.*?</main>)\n(<script>.*?</script>)',open(f'world/{name}.html',encoding='utf-8').read(),re.S).groups()
    m=m.replace('EVENTS',fill).replace('href="#sunday"','href="HOME#sunday"')
    b=outer(src[src.index('<body>'):src.index('<main')])+m+outer(src[src.index('</main>')+7:a])+shared+j+re.search(r'<script src="popup.*',src,re.S)[0]
    b=re.sub(r'(?m)^//.*\n','',re.sub(r'<!--.*?-->','',b,flags=re.S))
    return c,re.sub(r'(src|href)="(img/|word/|popup\.js)',r'\1="/\2',b).replace('href="give/"','href="HOMEgive/"').replace('href="album/"','href="HOMEalbum/"')
PAGES={'give':(GIVE,'hall',*page('give')),'album':(ALBUM,'awards',*page('album',album.album()))}
bad=0;used=set()
LANGS=r'<summary aria-label="Language.*?</details>|<div class="fl">.*?</div>'
def translate(b,i,l,keep):
    def hold(x):keep.append(x);return f'\0{len(keep)-1}\0'
    b=re.sub(LANGS,lambda m:hold(m[0]),b,flags=re.S)
    for row in sorted(T,key=lambda r:-len(r[0])):
        b,n=re.subn(r'''(?<=[>"'])'''+re.escape(row[0])+r'''(?=[<"'])''',lambda m:hold(row[i]),b)
        if n:used.add(row[0])
    for m in re.finditer(r'[^<>"\n]*[가-힣][^<>"\n]*',b):
        global bad;print(l,'번역 없음:',m[0][:80]);bad=1
    return b
def restore(b,keep):
    while '\0' in b:b=re.sub('\0(\\d+)\0',lambda m:keep[int(m[1])],b)
    return b
made={}
for i,l in enumerate(['en','ru','ne'],1):
    keep=[];b=re.sub(LANGS,lambda m:m[0].replace(' aria-current="page"','').replace('href="./"','href="../"').replace('href="./','href="../').replace(f'lang="{l}"',f'lang="{l}" aria-current="page"'),body,flags=re.S)
    b=translate(b,i,l,keep)
    b=once(b,'</ol>\n<div class="btns"><a class="btn" href="https://youtube.com/@1tfty">',f'</ol>\n<p class="note">{NOTE[l]}</p>\n<div class="btns"><a class="btn" href="https://youtube.com/@1tfty">')
    x=TAXI[l];b=once(b,'<div class="map">',f'<div class="taxi">{x[0]}<b lang="ko" id="ka">인천광역시 부평구 부흥로 422-10<br>온세계교회 본관 2층 은혜홀</b><button class="btn" id="ca" type="button">{x[1]}</button></div>\n<div class="map">')
    b=once(b,'&amp;hl=ko&amp;',f'&amp;hl={l}&amp;')
    b=once(b,'<script src="../popup.js',"<script>document.getElementById('ca').onclick=async e=>{const b=e.currentTarget,o=b.textContent;try{await navigator.clipboard.writeText('인천광역시 부평구 부흥로 422-10');b.textContent='"+x[2]+"';setTimeout(()=>b.textContent=o,2000)}catch{getSelection().selectAllChildren(document.getElementById('ka'))}}</script>\n<script src=\"../popup.js")
    b=restore(b,keep)
    t,d,w,loc=HEAD[l];u=f'https://www.1tfty.com/{l}/'
    alt=''.join(f'<link rel="alternate" hreflang="{k}" href="https://www.1tfty.com/{p}">' for k,p in [('ko',''),('en','en/'),('ru','ru/'),('ne','ne/')])
    out=f'''<!DOCTYPE html>
<!-- world/build.py가 만든 파일입니다. 직접 고치지 말고 index.html과 world/text.py를 고친 뒤 다시 만드세요. -->
<html lang="{l}"><head><meta charset="utf-8"><title>{t}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{d}">
<meta property="og:type" content="website"><meta property="og:locale" content="{loc}"><meta property="og:title" content="{t}"><meta property="og:description" content="{w}"><meta property="og:url" content="{u}"><meta property="og:image" content="https://www.1tfty.com/img/hall.jpg">
<link rel="canonical" href="{u}">{alt}
<meta name="theme-color" content="#2b2b2b"><link rel="icon" href="/favicon.png" type="image/png" sizes="192x192">
<script>try{{if(localStorage.getItem('1tfty-theme')==='light')document.documentElement.dataset.theme='light'}}catch{{}}</script>
<style>{css}{EXTRA}</style></head>{b}'''
    made[l+'/index.html']=out
PRE={'ko':'','en':'en/','ru':'ru/','ne':'ne/'}
for name,(META,og,pcss,pbody) in PAGES.items():
  for i,(l,p) in enumerate(PRE.items()):
    keep=[];x=pbody.replace('HOME','/'+p)
    x=re.sub(LANGS,lambda m:re.sub(r'href="\./([^"]*)"',r'href="/\1'+name+'/"',m[0].replace(' aria-current="page"','')).replace(f'lang="{l}"',f'lang="{l}" aria-current="page"'),x,flags=re.S)
    if i:x=restore(translate(x,i,l,keep),keep)
    t,d=META[l];u=f'https://www.1tfty.com/{p}{name}/';c=css+(EXTRA if i else '')+pcss
    alt=''.join(f'<link rel="alternate" hreflang="{k}" href="https://www.1tfty.com/{q}{name}/">' for k,q in PRE.items())
    made[p+name+'/index.html']=f'''<!DOCTYPE html>
<!-- world/build.py가 만든 파일입니다. 직접 고치지 말고 world/{name}.html, index.html, world/text.py를 고친 뒤 다시 만드세요. -->
<html lang="{l}"><head><meta charset="utf-8"><script>if(location.protocol==='http:'&&/(^|\\.)1tfty\\.com$/.test(location.hostname))location.replace('https://www.1tfty.com'+location.pathname+location.search+location.hash)</script>
<title>{t}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{d}">
<meta property="og:type" content="website"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{u}"><meta property="og:image" content="https://www.1tfty.com/img/{og}.jpg">
<link rel="canonical" href="{u}">{alt}
<meta name="theme-color" content="#2b2b2b"><link rel="icon" href="/favicon.png" type="image/png" sizes="192x192">
<script>try{{if(localStorage.getItem('1tfty-theme')==='light')document.documentElement.dataset.theme='light'}}catch{{}}</script>
<style>{c.replace('url(../','url(/')}</style></head>{x}'''
for row in T:
    if row[0] not in used:print('쓰이지 않는 번역:',row[0]);bad=1
if not bad:
    if src!=old:open('index.html','w',encoding='utf-8').write(src)
    for f,x in made.items():os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'w',encoding='utf-8').write(x)
    bad=os.system('node world/events.js')and 1
sys.exit(bad)
