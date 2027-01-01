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
// 외국어 페이지(en, ru, ne)에서는 같은 소식을 아래 글로 보여 줍니다. 소식을 고치면 여기도 함께 고쳐 주세요. (그림 이름이 열쇠입니다)
const LANG=document.documentElement.lang,W={
en:{ui:['1TFTY news','News list','Auto-play','Hide for today','Close popup','Learn more','News '],
  word:['A Bible verse for your 2027','Until January 3','Draw one verse to hold on to this year (in Korean)','Draw a verse'],
  new27:['Freshmen Welcome','Sundays, January 3 and 10','A warm welcome to our new freshmen','How to find us'],
  appopen:['Our Bible app is open','Monday to Friday','Reflect on Sunday’s message together in the app (in Korean)','Open the app'],
  evening:['New Year Evening Prayer','January 4–8 (Mon–Fri)\n8 PM','Main Sanctuary, New Building\nOn Friday the 8th, the young adult groups sing as one choir'],
  dawn:['Special Dawn Prayer Week','January 18–22 (Mon–Fri)\n6 AM','Breakfast is provided in the lounge after worship']},
ru:{ui:['Новости 1TFTY','Список новостей','Автопоказ','Скрыть на сегодня','Закрыть окно','Подробнее','Новость '],
  word:['Библейский стих на 2027 год','До 3 января','Получите стих, с которым вы проживёте этот год (на корейском)','Получить стих'],
  new27:['Встреча первокурсников','Воскресенье, 3 и 10 января','Рады приветствовать наших первокурсников','Как нас найти'],
  appopen:['Наше библейское приложение открыто','С понедельника по пятницу','Вместе размышляем над воскресной проповедью (на корейском)','Открыть приложение'],
  evening:['Новогодние вечерние молитвы','4–8 января (пн–пт)\n20:00','Главный зал, новое здание\nВ пятницу, 8 января, молодёжные общины поют одним хором'],
  dawn:['Особые утренние молитвы','18–22 января (пн–пт)\n6:00','После богослужения в лаундже будет завтрак']},
ne:{ui:['1TFTY का खबर','खबरको सूची','आफैँ सर्ने','आज फेरि नदेखाउने','बन्द गर्नुहोस्','थप हेर्नुहोस्','खबर '],
  word:['२०२७ का लागि बाइबलको एक पद','जनवरी ३ सम्म','यो वर्ष सम्झिरहने एउटा पद लिनुहोस् (कोरियालीमा)','पद लिनुहोस्'],
  new27:['नयाँ विद्यार्थी स्वागत कार्यक्रम','आइतबार, जनवरी ३ र १०','नयाँ विद्यार्थीहरूलाई हार्दिक स्वागत छ','कसरी आउने'],
  appopen:['हाम्रो बाइबल एप सुरु भयो','सोमबारदेखि शुक्रबारसम्म','आइतबारको सन्देश एपमा सँगै मनन गरौँ (कोरियालीमा)','एप खोल्नुहोस्'],
  evening:['नयाँ वर्षको साँझको प्रार्थना सभा','जनवरी ४–८ (सोम–शुक्र)\nसाँझ ८ बजे','नयाँ भवन, मुख्य हल\nशुक्रबार, जनवरी ८ मा युवा समूहहरू मिलेर एउटै क्वायरमा गाउनेछन्'],
  dawn:['विशेष बिहानी प्रार्थना सभा','जनवरी १८–२२ (सोम–शुक्र)\nबिहान ६ बजे','आराधनापछि लाउन्जमा बिहानको खाना दिइन्छ']}}[LANG];
const UI=W?.ui||['1청년함대 소식','소식 목록','자동 넘김','하루 동안 열지 않기','팝업 닫기','자세히 보기',''];
if(W)FIXED.forEach(p=>{const k=p.image.match(/img\/(\w+)/)[1],t=W[k];p.image='../'+(['new27','appopen','dawn'].includes(k)?`img/${k}-${LANG}.jpg`:p.image);if(p.video)p.video='../'+p.video;if(t)[p.title,p.when,p.text]=t,p.button=t[3]});
const KEY='1tfty-popup-hide', d=new Date(), today=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
// data-until 날짜까지만 보이는 안내
document.querySelectorAll('[data-until]').forEach(e=>{e.hidden=today>e.dataset.until});
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const hidden=()=>{try{return localStorage.getItem(KEY)===today}catch{return false}};
const safe=u=>/^(https?:\/\/|#)/.test(u||'');
const open=list=>{
  const dlg=el('dialog','pop'),bar=el('div','pbar'),dots=el('div','pdots'),row=el('div','prow');
  dlg.setAttribute('aria-label',UI[0]);row.tabIndex=0;row.setAttribute('aria-label',UI[1]);
  const chk=(id,t,on)=>{const l=el('label'),i=el('input');i.type='checkbox';i.id=id;i.checked=on;l.append(i,t);return [l,i]};
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const [autoL,auto]=chk('pauto',UI[2],!calm),[dayL,day]=chk('pday',UI[3],false);
  const x=el('button','px','×');x.setAttribute('aria-label',UI[4]);
  bar.append(autoL,dayL);
  list.forEach(p=>{const a=el('article'),t=el('div','ptx');
    if(p.video){const v=el('video');v.muted=v.loop=v.playsInline=true;v.autoplay=!calm;v.controls=calm;v.poster=p.image;v.src=p.video;v.setAttribute('aria-label',p.title+' 초대 영상');a.append(v)}
    else if(p.image){const i=el('img');i.src=p.image;i.alt=p.title||'행사 포스터';a.append(i)}
    if(p.title)t.append(el('h3','',p.title));if(p.when)t.append(el('p','when',p.when));if(p.text)t.append(el('p','',p.text));
    if(safe(p.link)){const b=el('a','btn',p.button||UI[5]);b.href=p.link;if(p.link[0]==='#')b.onclick=()=>dlg.close();t.append(b)}
    a.append(t);
    row.append(a)});
  const step=()=>row.children[1]?row.children[1].offsetLeft-row.children[0].offsetLeft:row.clientWidth;
  const pages=()=>Math.round((row.scrollWidth-row.clientWidth)/step())+1,at=()=>Math.round(row.scrollLeft/step());
  const go=n=>{const m=pages();row.scrollTo({left:((n+m)%m)*step(),behavior:calm?'auto':'smooth'})};
  const draw=()=>{const m=pages(),n=at();if(dots.children.length!==m)dots.replaceChildren(...Array.from({length:m},(_,i)=>{const b=el('button');b.setAttribute('aria-label',W?UI[6]+(i+1):(i+1)+'번째 소식');b.onclick=()=>{auto.checked=false;go(i)};return b}));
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
