// 팝업: 묵상 앱 관리 화면의 '홈페이지 팝업'에서 넣은 소식을 보여 줍니다. (config/popups, 포스터는 config/popup_{id})
{
const DB='https://firestore.googleapis.com/v1/projects/tfty-sunday-to-everyday/databases/(default)/documents/config/';
const val=v=>v.arrayValue?(v.arrayValue.values||[]).map(val):v.mapValue?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):v.stringValue??v.booleanValue??'';
const get=async n=>{const r=await fetch(DB+n);return r.ok?val({mapValue:await r.json()}):{}};
const drawn=()=>{try{return !!localStorage.getItem('1tfty-word-2027')}catch{return false}};
// 영상 팝업은 여기에 직접 적습니다. end 날짜가 지나면 저절로 나오지 않습니다.
const FIXED=[{video:'img/award.mp4',image:'img/award.jpg',title:'2026 연말 어워드',when:'12월 27일 주일 오후 2시 30분',text:'이번 주일만 평소보다 일찍 시작합니다',end:'2026-12-27'},
  {image:'img/word.jpg?5',title:'2027 나의 말씀 뽑기',when:'1월 3일까지',text:'새해에 붙들 말씀 한 구절을 영수증으로 받아 보세요',link:'https://www.1tfty.com/word/',button:drawn()?'내 말씀 보기':'말씀 뽑기',start:'2026-12-31',end:'2027-01-03'},
  {image:'img/new27.jpg',title:'신입생 환영회',when:'1월 3일, 10일 주일',text:'새로 만나는 새내기 여러분을 환영합니다',link:'#way',button:'오시는 길',end:'2027-01-10'},
  {image:'img/appopen.jpg',title:'말씀 앱이 열렸습니다',when:'월요일부터 금요일까지',text:'주일에 들은 말씀을 앱에서 함께 묵상해요',link:'https://sanghyun2612-ux.github.io/devotional/',button:'앱 열기',end:'2027-01-31'},
  {image:'img/evening.jpg',title:'신년 특별 저녁기도회',when:'1월 4일(월)~8일(금) 저녁 8시',text:'신관 본당\n8일 금요일은 1·2청년 연합 콰이어가 함께합니다',end:'2027-01-08'},
  {image:'img/dawn.jpg',title:'1청 특별새벽기도회',when:'1월 18일(월)~22일(금) 새벽 6시',text:'예배 후 라운지에서 아침이 제공됩니다',end:'2027-01-22'}];
const KEY='1tfty-popup-hide', d=new Date(), today=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
// data-until 날짜까지만 보이는 안내
document.querySelectorAll('[data-until]').forEach(e=>{e.hidden=today>e.dataset.until});
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const hidden=()=>{try{return localStorage.getItem(KEY)===today}catch{return false}};
const safe=u=>/^(https?:\/\/|#)/.test(u||'');
const open=list=>{
  const dlg=el('dialog','pop'),bar=el('div','pbar'),dots=el('div','pdots'),row=el('div','prow');
  dlg.setAttribute('aria-label','1청년함대 소식');row.tabIndex=0;row.setAttribute('aria-label','소식 목록');
  const chk=(id,t,on)=>{const l=el('label'),i=el('input');i.type='checkbox';i.id=id;i.checked=on;l.append(i,t);return [l,i]};
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const [autoL,auto]=chk('pauto','자동 넘김',!calm),[dayL,day]=chk('pday','하루 동안 열지 않기',false);
  const x=el('button','px','×');x.setAttribute('aria-label','팝업 닫기');
  bar.append(autoL,dayL);
  list.forEach(p=>{const a=el('article'),t=el('div','ptx');
    if(p.video){const v=el('video');v.muted=v.loop=v.playsInline=true;v.autoplay=!calm;v.controls=calm;v.poster=p.image;v.src=p.video;v.setAttribute('aria-label',p.title+' 초대 영상');a.append(v)}
    else if(p.image){const i=el('img');i.src=p.image;i.alt=p.title||'행사 포스터';a.append(i)}
    if(p.title)t.append(el('h3','',p.title));if(p.when)t.append(el('p','when',p.when));if(p.text)t.append(el('p','',p.text));
    if(safe(p.link)){const b=el('a','btn',p.button||'자세히 보기');b.href=p.link;if(p.link[0]==='#')b.onclick=()=>dlg.close();t.append(b)}
    a.append(t);
    row.append(a)});
  const step=()=>row.children[1]?row.children[1].offsetLeft-row.children[0].offsetLeft:row.clientWidth;
  const pages=()=>Math.round((row.scrollWidth-row.clientWidth)/step())+1,at=()=>Math.round(row.scrollLeft/step());
  const go=n=>{const m=pages();row.scrollTo({left:((n+m)%m)*step(),behavior:calm?'auto':'smooth'})};
  const draw=()=>{const m=pages(),n=at();if(dots.children.length!==m)dots.replaceChildren(...Array.from({length:m},(_,i)=>{const b=el('button');b.setAttribute('aria-label',(i+1)+'번째 소식');b.onclick=()=>{auto.checked=false;go(i)};return b}));
    [...dots.children].forEach((b,i)=>b.setAttribute('aria-current',i===n));
    const one=m<2;dots.hidden=autoL.hidden=one};
  // showModal을 쓰지 않아 뒤의 홈페이지를 그대로 볼 수 있습니다.
  dlg.append(x,row,dots,bar);document.body.append(dlg);dlg.setAttribute('open','');draw();
  row.addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);
  row.addEventListener('pointerdown',()=>{auto.checked=false});
  const t=setInterval(()=>{if(auto.checked&&!document.hidden)go(at()+1)},5000);
  day.onchange=()=>{try{day.checked?localStorage.setItem(KEY,today):localStorage.removeItem(KEY)}catch{}};
  x.onclick=()=>dlg.close();
  dlg.onclose=()=>{clearInterval(t);removeEventListener('resize',draw);dlg.remove()};
};
if(!hidden()&&!location.hash)(async()=>{
  const l=[...FIXED,...((await get('popups').catch(()=>({}))).items||[])].filter(p=>(!p.start||p.start<=today)&&(!p.end||today<=p.end));
  await Promise.all(l.map(async p=>{if(p.img){const d=(await get('popup_'+p.id).catch(()=>({}))).data;if(/^data:image\//.test(d||''))p.image=d}}));
  const show=l.filter(p=>p.title||p.image);
  if(show.length&&!location.hash&&!document.documentElement.classList.contains('open'))open(show);
})().catch(()=>{});
}
