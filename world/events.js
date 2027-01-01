// popup.js의 행사(cal이 있는 소식)마다 공유용 쪽지(e/이름.html)와 일정 파일(e/이름.ics)을 네 언어로 만듭니다. world/build.py가 불러 씁니다.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),src=fs.readFileSync(R+'/popup.js','utf8'),S='https://www.1tfty.com';
const code=src.slice(src.indexOf('const drawn='),src.indexOf('const EV='))+"FIXED.forEach(p=>{p.id=p.image.match(/img\\/(\\w+)/)[1]});\n"+src.slice(src.indexOf('if(W)FIXED'),src.indexOf('let FROM'))+';return FIXED';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),ics=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
// 일정 파일은 한 줄이 75바이트를 넘으면 나눠 적습니다.
const fold=l=>{let o='',n=0;for(const c of l){const b=Buffer.byteLength(c);if(n+b>73){o+='\r\n ';n=1}o+=c;n+=b}return o};
const day=(d,n=0)=>new Date(Date.parse(d+'T00:00Z')+n*864e5).toISOString().slice(0,10).replace(/-/g,''),utc=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,'');
fs.rmSync(R+'/e',{recursive:true,force:true});fs.mkdirSync(R+'/e');
for(const l of ['ko','en','ru','ne'])for(const p of new Function('document','localStorage',code)({documentElement:{lang:l}},{getItem:()=>null})){
  const c=p.cal;if(!c)continue;const f=p.id+(l==='ko'?'':'-'+l),img=S+'/'+p.image.replace('../',''),home='/'+(l==='ko'?'':l+'/')+'#event-'+p.id,sub=[p.when,p.text].filter(Boolean).join(' · ').replace(/\n/g,' · ');
  fs.writeFileSync(`${R}/e/${f}.html`,`<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><title>${esc(p.title)}</title><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(sub)}"><meta property="og:url" content="${S}/e/${f}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="640"><meta property="og:image:height" content="800"><meta name="twitter:card" content="summary_large_image">
<script>location.replace('${home}')</script></head><body><a href="${home}">${esc(p.title)}</a></body></html>
`);
  const s=c.t&&Date.parse(c.d+'T00:00+09:00')+c.t*36e5;
  fs.writeFileSync(`${R}/e/${f}.ics`,['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//1TFTY//homepage//KO','BEGIN:VEVENT',`UID:${p.id}-${c.d}@1tfty.com`,'DTSTAMP:20270101T000000Z',...(s?['DTSTART:'+utc(s),'DTEND:'+utc(s+36e5)]:['DTSTART;VALUE=DATE:'+day(c.d),'DTEND;VALUE=DATE:'+day(c.to||c.d,1)]),...(c.n?['RRULE:FREQ=DAILY;COUNT='+c.n]:[]),'SUMMARY:'+ics(p.title),...(c.at?['LOCATION:'+ics(c.at)]:[]),'DESCRIPTION:'+ics((p.text?p.text+'\n\n':'')+S+'/e/'+f),'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n'))}
