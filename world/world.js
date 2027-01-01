// 외국어 페이지의 윗줄: 메뉴, 언어, 라이트·다크 모드, 주소 복사
{
const root=document.documentElement,$=i=>document.getElementById(i),mb=$('mb'),th=$('th'),gl=document.querySelector('.gl');
const set=o=>{root.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>set(!root.classList.contains('open'));$('shade').onclick=()=>set(false);
$('menu').onclick=e=>{if(e.target.closest('a'))set(false)};
document.querySelector('.quick').onclick=e=>{if(e.target.closest('a')){set(false);document.querySelector('.pop')?.close()}};
const paint=()=>{const l=root.dataset.theme==='light';th.setAttribute('aria-label',th.title=l?th.dataset.d:th.dataset.l);document.querySelector('meta[name=theme-color]').content=l?'#ffffff':'#2b2b2b'};paint();
th.onclick=()=>{const l=root.dataset.theme!=='light';if(l)root.dataset.theme='light';else delete root.dataset.theme;try{localStorage.setItem('1tfty-theme',l?'light':'dark')}catch{}paint()};
addEventListener('click',e=>{if(gl.open&&!gl.contains(e.target))gl.open=false});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;gl.open=false;if(root.classList.contains('open')){set(false);mb.focus()}});
new IntersectionObserver(([x])=>document.querySelector('header').classList.toggle('clear',x.isIntersecting),{rootMargin:'-65px 0px 0px'}).observe(document.querySelector('.hero'));
$('cp').onclick=async e=>{const b=e.currentTarget,o=b.textContent;try{await navigator.clipboard.writeText('인천광역시 부평구 부흥로 422-10');b.textContent=b.dataset.ok;setTimeout(()=>b.textContent=o,2000)}catch{getSelection().selectAllChildren($('ka'))}};
}
