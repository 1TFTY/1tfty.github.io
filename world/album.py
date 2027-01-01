# '우리의 항해' 앨범(album/)에 나오는 행사. 새 행사는 맨 위에 한 칸 더하고 python3 world/build.py를 실행합니다.
# 맨 위 행사는 홈페이지 공동체 부분에도 자동으로 나옵니다. 글은 한국어 | 영어 | 러시아어 | 네팔어 순서입니다.
# 사진은 img/에 가로 3:2 흑백(960×640 이상)으로 넣습니다. 영상(.mp4)은 같은 이름의 .jpg(첫 장면)도 함께 넣습니다.
EVENTS=[
{'id':'awards2026','year':2026,
 'date':('2026년 12월 27일','December 27, 2026','27 декабря 2026 г.','२०२६ डिसेम्बर २७'),
 'title':('2026 연말 어워드','2026 Year-End Awards','Награды года 2026','२०२६ वर्षान्त पुरस्कार'),
 'text':('한 해를 함께 걸어온 서로를 축하했습니다.','We celebrated one another and the year we walked together.','Мы поздравили друг друга с годом, который прошли вместе.','सँगै हिँडेको एक वर्षका लागि हामीले एकअर्कालाई बधाई दियौँ।'),
 'media':[
  ('awards.mp4',('꽃다발을 앞에 놓고 함께 포즈를 취한 청년들','Young adults posing together with bouquets in front of them','Молодые люди позируют вместе, перед ними букеты','अगाडि फूलका गुच्छा राखेर सँगै पोज दिइरहेका युवाहरू')),
  ('awards-hall.jpg',('연말 어워드를 준비한 은혜홀','Grace Hall set up for the year-end awards','Зал «Ынхе», подготовленный к итоговому вечеру наград','वर्षान्त पुरस्कार समारोहका लागि तयार पारिएको Grace Hall')),
 ]},
]
def media(f,alt):
    if not f.endswith('.mp4'):return f'<img src="img/{f}" alt="{alt[0]}">'
    return f'<div class="vd"><img src="img/{f[:-4]}.jpg" alt="{alt[0]}"><video muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"><source src="img/{f}" type="video/mp4"></video><button class="pz" aria-label="배경 영상 재생"></button></div>'
def rows():
    return [r for e in EVENTS for r in (e['date'],e['title'],e['text'],*(m[1] for m in e['media']))]
def latest():
    e=EVENTS[0]
    return '<div class="aw"><div>'+''.join(media(*m) for m in e['media'][:2][::-1])+f'</div>\n<h3>{e["title"][0]}</h3><p>{e["text"][0]}</p><div class="btns"><a class="btn" href="album/">지난 항해 보기</a></div></div>'
def album():
    out='';year=None
    for e in EVENTS:
        if e['year']!=year:year=e['year'];out+=f'<h2 class="yr">{year}</h2>\n'
        out+=f'<article id="{e["id"]}"><div class="tx"><p class="dt">{e["date"][0]}</p><h3>{e["title"][0]}</h3><p>{e["text"][0]}</p></div><div class="md">'+'\n'.join(media(*m) for m in e['media'])+'</div></article>\n'
    return out
