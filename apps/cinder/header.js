// 헤더 메뉴 여닫기와 목차의 현재 위치 표시. 성빈전(chart.js)과 같은 동작이다.
const menus=document.querySelectorAll('.bar details');
document.addEventListener('click',event=>{
  for(const menu of menus) if(!menu.querySelector('summary').contains(event.target)) menu.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape') for(const menu of menus) if(menu.open) {
    menu.open=false;
    menu.querySelector('summary').focus();
  }
});

const sections=[...document.querySelectorAll('#toc a')];
function updateSection() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current=atEnd ? sections.at(-1) : sections.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<=120).pop() || sections[0];
  document.querySelector('#toc .toc-current').textContent=current.textContent;
}
window.addEventListener('scroll',updateSection,{passive:true});
updateSection();

// 새로고침: 보던 자리는 브라우저가 되돌린다. 주소에 #섹션이 있으면 다른 페이지들처럼 글꼴을 받은 뒤 그 섹션으로 간다
document.fonts.ready.then(() => {
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
});
