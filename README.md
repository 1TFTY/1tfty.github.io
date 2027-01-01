# 1TFTY 홈페이지

온세계교회 1청년함대 홈페이지입니다. https://www.1tfty.com

- `index.html` — 홈페이지 전체
- `world/` — 영어·러시아어·네팔어 페이지와 헌금 페이지(`give/`)를 만드는 곳. `index.html`, `world/give.html`, `world/text.py`를 고친 뒤 `python3 world/build.py`를 실행합니다.
- `album/` — '우리의 항해' 행사 앨범. 새 행사는 사진을 `img/`에 넣고 `world/album.py` 맨 위에 한 칸 더한 뒤 `python3 world/build.py`를 실행하면, 네 언어 앨범과 홈페이지 공동체 부분에 함께 나옵니다.
- `e/` — 행사별 공유 주소와 캘린더 일정 파일. `popup.js`의 `cal`을 보고 `world/build.py`가 만듭니다(직접 고치지 않습니다).
- `popup.js` — 팝업. 포스터 팝업은 묵상 앱 관리 화면 '📣 홈페이지 팝업'에서 올리고, 영상 팝업은 이 파일의 `FIXED`에 직접 적습니다.
- `img/`, `fonts/` — 사진, 영상, 글꼴
