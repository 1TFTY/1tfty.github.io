// 팝업: 묵상 앱 관리 화면의 '홈페이지 팝업'에서 넣은 소식을 보여 줍니다. (config/popups, 포스터는 config/popup_{id})
{
const DB='https://firestore.googleapis.com/v1/projects/tfty-sunday-to-everyday/databases/(default)/documents/config/';
const val=v=>v.arrayValue?(v.arrayValue.values||[]).map(val):v.mapValue?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):v.stringValue??v.booleanValue??'';
const get=async n=>{const r=await fetch(DB+n);return r.ok?val({mapValue:await r.json()}):{}};
const drawn=()=>{try{return !!localStorage.getItem('1tfty-word-2027')}catch{return false}};
// card:[제목,날짜,한 줄 안내]가 있는 소식은 홈페이지의 '다가오는 일정' 칸에도 나옵니다. (외국어는 아래 W의 card)
// cal:{d:시작 날짜,t:한국 시각(없으면 하루 일정),n:며칠 반복,to:끝나는 날짜,at:장소}은 '내 캘린더에 추가'에 쓰입니다. 고친 뒤 python3 world/build.py를 실행해야 공유 주소(e/)도 바뀝니다.
// 영상 팝업은 여기에 직접 적습니다. end 날짜가 지나면 저절로 나오지 않습니다.
const FIXED=[{video:'img/award.mp4',image:'img/award.jpg',title:'2026 연말 어워드',when:'12월 27일 주일 오후 2시 30분',text:'이번 주일만 평소보다 일찍 시작합니다',end:'2026-12-27'},
  {image:'img/sched.jpg',title:'1청년함대 1월 일정',when:'2027년 1월',text:'3일 비전선포예배·새내기 환영식\n10일 함대대모임\n17일 목장 프로필 발표회\n18~22일 특별새벽기도회\n2월 12~13일 겨울수련회',end:'2027-01-22'},
  {card:['2027 Closer Sunday','1월 3일 주일','비전선포예배와 새내기 환영식'],cal:{d:'2027-01-03',at:'온세계교회, 인천광역시 부평구 부흥로 422-10'},image:'img/new27.jpg?3',title:'2027 Closer Sunday',when:'1월 3일 주일',text:'비전선포예배와 새내기 환영식',link:'#way',button:'오시는 길',end:'2027-01-03'},
  {image:'img/word.jpg?5',title:'2027 나의 말씀 뽑기',when:'1월 3일까지',text:'새해에 붙들 말씀 한 구절을 영수증으로 받아 보세요',link:'https://www.1tfty.com/word/',button:drawn()?'내 말씀 보기':'말씀 뽑기',start:'2026-12-31',end:'2027-01-03'},
  {image:'img/appopen.jpg',title:'말씀 앱이 열렸습니다',when:'월요일부터 금요일까지',text:'주일에 들은 말씀을 앱에서 함께 묵상해요',link:'https://sanghyun2612-ux.github.io/devotional/',button:'앱 열기',end:'2027-01-31'},
  {card:['신년 특별 저녁기도회','1월 4일 월 – 8일 금','저녁 8시 · 신관 본당'],cal:{d:'2027-01-04',t:20,n:5,at:'온세계교회 신관 본당, 인천광역시 부평구 부흥로 422-10'},image:'img/evening.jpg?2',title:'신년 특별 저녁기도회',when:'1월 4일(월)~8일(금) 저녁 8시',text:'신관 본당\n8일 금요일은 1·2청년 연합 콰이어가 함께합니다',end:'2027-01-08'},
  {card:['함대대모임','1월 10일 주일','목장 발표 및 목장 프로필 모임'],cal:{d:'2027-01-10'},image:'img/gather.jpg',title:'함대대모임 〈마을 도난 사건〉',when:'1월 10일 주일',text:'목장 발표 및 목장 프로필 모임',start:'2027-01-04',end:'2027-01-10'},
  {card:['목장 프로필 발표회','1월 17일 주일','목장별 프로필 발표'],cal:{d:'2027-01-17'},image:'img/profile.jpg?3',title:'목장 프로필 발표회',when:'1월 17일 주일',start:'2027-01-11',end:'2027-01-17'},
  {card:['1청 특별새벽기도회','1월 18일 월 – 22일 금','새벽 6시 · 본관 지하 1층 주쉼'],cal:{d:'2027-01-18',t:6,n:5,at:'온세계교회 본관 지하 1층 주쉼, 인천광역시 부평구 부흥로 422-10'},image:'img/dawn.jpg?2',title:'1청 특별새벽기도회',when:'1월 18일(월)~22일(금) 새벽 6시',text:'주쉼 (본관 지하 1층 청년부실)\n예배 후 라운지에서 아침이 제공됩니다',end:'2027-01-22'},
  {card:['2027 겨울수련회','2월 12일 금 – 13일 토','강화도 이삭의 우물교회'],cal:{d:'2027-02-12',to:'2027-02-13',at:'강화도 이삭의 우물교회'},image:'img/retreat.jpg',title:'2027 겨울수련회 CLOSER',when:'2월 12일 금 – 13일 토 (1박 2일)',text:'강화도 이삭의 우물교회',start:'2027-01-23',end:'2027-02-13'}];
// 외국어 페이지(en, ru, ne)에서는 같은 소식을 아래 글로 보여 줍니다. 소식을 고치면 여기도 함께 고쳐 주세요. (그림 이름이 열쇠입니다)
const LANG=document.documentElement.lang,W={
en:{ev:['Add to my calendar','Share with a friend','Save image','Link copied','Press and hold the picture to save it','Close','Details'],
  ui:['1TFTY news','News list','Auto-play','Hide for today','Close popup','Learn more','News '],
  word:['A Bible verse for your 2027','Until January 3','Draw one verse to hold on to this year (in Korean)','Draw a verse'],
  sched:['January at 1TFTY','January 2027','3 · Vision service and freshmen welcome\n10 · All-community gathering\n17 · Mokjang profile day\n18–22 · Special dawn prayer\nFeb 12–13 · Winter retreat'],
  new27:['2027 Closer Sunday','Sunday, January 3','Vision service and freshmen welcome','How to find us'],
  gather:['All-Community Gathering: The Village Theft','Sunday, January 10','Small groups (mokjang) are announced and make their group profiles'],
  profile:['Mokjang Profile Day','Sunday, January 17','Small groups (mokjang) present their profiles'],
  appopen:['Our Bible app is open','Monday to Friday','Reflect on Sunday’s message together in the app (in Korean)','Open the app'],
  evening:['New Year Evening Prayer','January 4–8 (Mon–Fri)\n8 PM','Main Sanctuary, New Building\nOn Friday the 8th, the young adult groups sing as one choir'],
  dawn:['Special Dawn Prayer Week','January 18–22 (Mon–Fri)\n6 AM','Jushim (youth room), Main Building, B1\nBreakfast is provided in the lounge after worship'],
  retreat:['2027 Winter Retreat: CLOSER','February 12–13 (Fri–Sat)','Isaac’s Well Church (이삭의 우물교회), Ganghwado Island'],
  card:{new27:['2027 Closer Sunday','Sunday, January 3','Vision service and freshmen welcome'],evening:['New Year Evening Prayer','Mon–Fri, January 4–8','8 PM · Main Sanctuary, New Building'],gather:['All-Community Gathering','Sunday, January 10','Small groups (mokjang) announced'],profile:['Mokjang Profile Day','Sunday, January 17','Small groups present their profiles'],dawn:['Special Dawn Prayer Week','Mon–Fri, January 18–22','6 AM · Jushim, Main Building, B1'],retreat:['2027 Winter Retreat','Fri–Sat, February 12–13','Isaac’s Well Church, Ganghwado']}},
ru:{ev:['Добавить в календарь','Поделиться с другом','Сохранить картинку','Ссылка скопирована','Нажмите и удерживайте картинку, чтобы сохранить','Закрыть','Подробнее'],
  ui:['Новости 1TFTY','Список новостей','Автопоказ','Скрыть на сегодня','Закрыть окно','Подробнее','Новость '],
  word:['Библейский стих на 2027 год','До 3 января','Получите стих, с которым вы проживёте этот год (на корейском)','Получить стих'],
  sched:['1TFTY в январе','Январь 2027','3 · Богослужение видения и встреча первокурсников\n10 · Общая встреча\n17 · Знакомство с малыми группами\n18–22 · Утренние молитвы\n12–13 фев. · Зимний ретрит'],
  new27:['2027 Closer Sunday','Воскресенье, 3 января','Богослужение видения и встреча первокурсников','Как нас найти'],
  gather:['Общая встреча: «Кража в деревне»','Воскресенье, 10 января','Объявим малые группы («мокчан») и составим их профили'],
  profile:['Знакомство с малыми группами','Воскресенье, 17 января','Малые группы («мокчан») представят свои профили'],
  appopen:['Наше библейское приложение открыто','С понедельника по пятницу','Вместе размышляем над воскресной проповедью (на корейском)','Открыть приложение'],
  evening:['Новогодние вечерние молитвы','4–8 января (пн–пт)\n20:00','Главный зал, новое здание\nВ пятницу, 8 января, молодёжные общины поют одним хором'],
  dawn:['Особые утренние молитвы','18–22 января (пн–пт)\n6:00','Зал «Чусим» (молодёжная комната), главное здание, этаж B1\nПосле богослужения в лаундже будет завтрак'],
  retreat:['Зимний ретрит 2027: CLOSER','12–13 февраля (пт–сб)','Церковь «Колодец Исаака» (이삭의 우물교회), остров Канхвадо'],
  card:{new27:['2027 Closer Sunday','Воскресенье, 3 января','Богослужение видения и встреча первокурсников'],evening:['Новогодние вечерние молитвы','Пн–пт, 4–8 января','20:00 · Главный зал, новое здание'],gather:['Общая встреча','Воскресенье, 10 января','Объявим малые группы («мокчан»)'],profile:['Знакомство с группами','Воскресенье, 17 января','Малые группы представят себя'],dawn:['Особые утренние молитвы','Пн–пт, 18–22 января','6:00 · Зал «Чусим», главное здание, B1'],retreat:['Зимний ретрит 2027','Пт–сб, 12–13 февраля','Церковь «Колодец Исаака», Канхвадо']}},
ne:{ev:['मेरो क्यालेन्डरमा थप्नुहोस्','साथीलाई पठाउनुहोस्','तस्बिर सेभ गर्नुहोस्','लिङ्क कपी भयो','सेभ गर्न तस्बिर थिचिराख्नुहोस्','बन्द गर्नुहोस्','थप हेर्नुहोस्'],
  ui:['1TFTY का खबर','खबरको सूची','आफैँ सर्ने','आज फेरि नदेखाउने','बन्द गर्नुहोस्','थप हेर्नुहोस्','खबर '],
  word:['२०२७ का लागि बाइबलको एक पद','जनवरी ३ सम्म','यो वर्ष सम्झिरहने एउटा पद लिनुहोस् (कोरियालीमा)','पद लिनुहोस्'],
  sched:['जनवरीका कार्यक्रम','जनवरी २०२७','३ · दर्शन आराधना र नयाँ विद्यार्थी स्वागत\n१० · सबैको ठूलो भेला\n१७ · मोकजाङ परिचय कार्यक्रम\n१८–२२ · विशेष बिहानी प्रार्थना\nफेब्रुअरी १२–१३ · जाडो रिट्रिट'],
  new27:['2027 Closer Sunday','आइतबार, जनवरी ३','दर्शन आराधना र नयाँ विद्यार्थी स्वागत','कसरी आउने'],
  gather:['सबैको ठूलो भेला: गाउँको चोरी काण्ड','आइतबार, जनवरी १०','साना समूह (मोकजाङ) घोषणा र समूहको प्रोफाइल बनाउने भेला'],
  profile:['मोकजाङ परिचय कार्यक्रम','आइतबार, जनवरी १७','साना समूह (मोकजाङ) हरूले आफ्नो प्रोफाइल प्रस्तुत गर्नेछन्'],
  appopen:['हाम्रो बाइबल एप सुरु भयो','सोमबारदेखि शुक्रबारसम्म','आइतबारको सन्देश एपमा सँगै मनन गरौँ (कोरियालीमा)','एप खोल्नुहोस्'],
  evening:['नयाँ वर्षको साँझको प्रार्थना सभा','जनवरी ४–८ (सोम–शुक्र)\nसाँझ ८ बजे','नयाँ भवन, मुख्य हल\nशुक्रबार, जनवरी ८ मा युवा समूहहरू मिलेर एउटै क्वायरमा गाउनेछन्'],
  dawn:['विशेष बिहानी प्रार्थना सभा','जनवरी १८–२२ (सोम–शुक्र)\nबिहान ६ बजे','जुसिम (युवा कोठा), मुख्य भवन, भूमिगत तला B1\nआराधनापछि लाउन्जमा बिहानको खाना दिइन्छ'],
  retreat:['जाडो रिट्रिट २०२७: CLOSER','फेब्रुअरी १२–१३ (शुक्र–शनि)','इसहाकको इनार चर्च (이삭의 우물교회), काङ्ह्वादो टापु'],
  card:{new27:['2027 Closer Sunday','आइतबार, जनवरी ३','दर्शन आराधना र नयाँ विद्यार्थी स्वागत'],evening:['नयाँ वर्षको साँझको प्रार्थना','सोम–शुक्र, जनवरी ४–८','साँझ ८ बजे · नयाँ भवन, मुख्य हल'],gather:['सबैको ठूलो भेला','आइतबार, जनवरी १०','साना समूह (मोकजाङ) घोषणा'],profile:['मोकजाङ परिचय कार्यक्रम','आइतबार, जनवरी १७','साना समूहको परिचय'],dawn:['विशेष बिहानी प्रार्थना सभा','सोम–शुक्र, जनवरी १८–२२','बिहान ६ बजे · जुसिम, मुख्य भवन, B1'],retreat:['जाडो रिट्रिट २०२७','शुक्र–शनि, फेब्रुअरी १२–१३','इसहाकको इनार चर्च, काङ्ह्वादो']}}}[LANG];
const UI=W?.ui||['1청년함대 소식','소식 목록','자동 넘김','하루 동안 열지 않기','팝업 닫기','자세히 보기',''];
const EV=W?.ev||['내 캘린더에 추가','친구에게 공유하기','이미지 저장','링크를 복사했어요','그림을 길게 눌러 저장해 주세요','닫기','자세히 보기'];
FIXED.forEach(p=>{p.id=p.image.match(/img\/(\w+)/)[1]});
if(W)FIXED.forEach(p=>{const k=p.id,t=W[k];p.image='../'+(['sched','new27','appopen','evening','gather','profile','dawn','retreat'].includes(k)?p.image.replace(k,k+'-'+LANG):p.image);if(p.card)p.card=W.card[k];if(p.video)p.video='../'+p.video;if(t)[p.title,p.when,p.text]=t,p.button=t[3]});
let FROM=0;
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
// 행사 창: 카드를 누르면 포스터가 크게 열리고 캘린더·공유·저장 단추가 나옵니다.
const ICON={cal:'<rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 2.800v4M16 2.800v4M12 12.800v5M9.500 15.300h5"/>',share:'<path d="M12 15V3.500M7.800 7.300 12 3.200l4.200 4.100M5 12v6.500A2.500 2.500 0 0 0 7.500 21h9a2.500 2.500 0 0 0 2.500-2.500V12"/>',save:'<path d="M12 3.500V15M7.800 11 12 15.200l4.200-4.200M4 16v2.500A2.500 2.500 0 0 0 6.500 21h11a2.500 2.500 0 0 0 2.500-2.500V16"/>',go:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const UA=navigator.userAgent,APPLE=/iPhone|iPad|Macintosh/.test(UA),KAKAO=/KAKAOTALK/i.test(UA),INAPP=KAKAO||/Instagram|FBAN|FBAV|NAVER\(inapp|Line\//i.test(UA);
const SITE='https://www.1tfty.com',page=p=>p.cal?`${SITE}/e/${p.id}${W?'-'+LANG:''}`:`${SITE}/${W?LANG+'/':''}#coming`;
// 애플 기기는 일정 파일을, 나머지는 구글 캘린더를 엽니다. 카카오톡 안에서는 일정 파일이 열리지 않아 사파리로 넘깁니다.
const calUrl=p=>{const c=p.cal,z=s=>s.toISOString().replace(/[-:]|\.\d+/g,''),day=(s,n)=>new Date(Date.parse(s+'T00:00Z')+n*864e5).toISOString().slice(0,10).replace(/-/g,'');
  if(APPLE&&(!INAPP||KAKAO)){const u=`${location.protocol==='https:'?SITE:''}/e/${p.id}${W?'-'+LANG:''}.ics`;return KAKAO?'kakaotalk://web/openExternal?url='+encodeURIComponent(u):u}
  const s=c.t&&new Date(Date.parse(c.d+'T00:00+09:00')+c.t*36e5),q=new URLSearchParams({action:'TEMPLATE',text:p.title,dates:s?z(s)+'/'+z(new Date(+s+36e5)):day(c.d,0)+'/'+day(c.to||c.d,1),details:(p.text?p.text+'\n\n':'')+page(p),ctz:'Asia/Seoul'});
  if(c.at)q.set('location',c.at);if(c.n)q.set('recur','RRULE:FREQ=DAILY;COUNT='+c.n);return 'https://calendar.google.com/calendar/render?'+q};
const show1=(p,back)=>{
  const d=el('dialog','ev'),i=el('img'),t=el('div','et'),x=el('button','ex','×'),a=el('div','ea');i.src=p.image;i.alt=p.title;
  x.setAttribute('aria-label',EV[5]);d.setAttribute('aria-label',p.title);
  const btn=(tag,icon,text)=>{const b=el(tag),s=el('span','',text);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg>`;b.append(s);a.append(b);return [b,x=>{s.textContent=x;s.setAttribute('role','status');setTimeout(()=>{s.textContent=text},3000)}]};
  t.append(x,el('h3','',p.title));if(p.when)t.append(el('p','when',p.when));if(p.text)t.append(el('p','',p.text));t.append(a);
  let file,next;fetch(p.image).then(r=>r.blob()).then(b=>{file=new File([b],`1TFTY-${p.id}.jpg`,{type:b.type||'image/jpeg'})}).catch(()=>{});
  if(p.cal){const [b]=btn('a','cal',EV[0]);b.href=calUrl(p);if(!APPLE){b.target='_blank';b.rel='noopener'}}
  const [sh,say]=btn('button','share',EV[1]);sh.onclick=async()=>{const u=page(p);
    if(navigator.share)try{return await navigator.share({title:p.title,text:[p.title,p.when].filter(Boolean).join('\n'),url:u})}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(u);say(EV[3])}catch{prompt(EV[1],u)}};
  const [sv,tell]=btn('button','save',EV[2]);sv.onclick=async()=>{
    if(INAPP)return tell(EV[4]);
    if((/iPhone|iPad/.test(UA)||APPLE&&navigator.maxTouchPoints>1)&&file&&navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}
    const l=el('a');l.href=p.image;l.download=`1TFTY-${p.id}.jpg`;l.click()};
  if(safe(p.link)){const [b]=btn('a','go',p.button||EV[6]);b.href=p.link;if(p.link[0]==='#')b.onclick=e=>{e.preventDefault();next=p.link;d.close()};else{b.target='_blank';b.rel='noopener'}}
  d.append(i,t);document.body.append(d);d.showModal();
  // 휴대폰의 뒤로 가기로도 닫힙니다.
  history.pushState({ev:1},'');const pop=()=>d.close();addEventListener('popstate',pop);
  x.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
  d.onclose=()=>{removeEventListener('popstate',pop);d.remove();const end=()=>{back?.focus({preventScroll:true});if(next)location.hash=next};
    if(history.state?.ev){addEventListener('popstate',()=>setTimeout(end),{once:true});history.back()}else end()}};
// 다가오는 일정: 행사 소식을 날짜순 카드로 보여 줍니다. 관리 화면에서 올린 소식도 함께 나옵니다.
const cards=list=>{const l=list.filter(p=>p.title&&p.image).sort((a,b)=>(a.end||'9')<(b.end||'9')?-1:1);
  document.querySelector('.cm')?.replaceChildren(...l.map(p=>{const li=el('li'),i=el('img'),h3=el('h3'),b=el('button'),[h,w,x]=p.card||[p.title,p.when,p.text];i.src=p.image;i.alt='';i.loading='lazy';b.textContent=h;b.setAttribute('aria-haspopup','dialog');b.onclick=()=>show1(p,b);h3.append(b);li.append(i,h3);if(w)li.append(el('p','when',w));if(x)li.append(el('p','',x));return li}));
  document.querySelectorAll('[data-coming]').forEach(e=>{e.hidden=!l.length})};
const coming=FIXED.filter(p=>p.card&&today<=p.end);cards(coming);
// 공유받은 주소(#event-이름)로 들어오면 그 행사를 바로 엽니다.
if(location.hash.startsWith('#event-')&&document.querySelector('.cm')){const p=coming.find(p=>'#event-'+p.id===location.hash);history.replaceState(null,'',location.pathname);const s=document.getElementById('coming');if(!s.hidden)s.scrollIntoView({behavior:'instant'});if(p)show1(p);FROM=1}
(async()=>{
  const added=((await get('popups').catch(()=>({}))).items||[]).filter(p=>(!p.start||p.start<=today)&&(!p.end||today<=p.end));
  await Promise.all(added.map(async p=>{if(p.img){const d=(await get('popup_'+p.id).catch(()=>({}))).data;if(/^data:image\//.test(d||''))p.image=d}}));
  if(added.length)cards([...coming,...added]);
  const show=[...FIXED.filter(p=>(!p.start||p.start<=today)&&(!p.end||today<=p.end)),...added].filter(p=>p.title||p.image);
  if(show.length&&document.querySelector('.hero')&&!hidden()&&!FROM&&!location.hash&&!document.documentElement.classList.contains('open'))open(show);
})().catch(()=>{});
}
