// 성빈록 넘기기. 넓은 화면은 두 쪽씩(낱장의 앞뒤), 좁은 화면은 한 쪽씩 넘긴다.
const book = document.querySelector('#book');
const pages = [...book.children];
const nav = document.querySelector('.book-nav');
const [prev, next] = nav.querySelectorAll('button');
const narrow = matchMedia('(max-width:620px)');
let page = 0; // 지금 펼친 쪽. 화면 폭이 바뀌어도 같은 쪽을 보여 준다.
let settle;

const stepOf = index => narrow.matches ? index : Math.ceil(index / 2);
const lastStep = () => stepOf(pages.length - 1);

function show(turning = -1) {
  const step = stepOf(page);
  pages.forEach((sheet, i) => {
    const leaf = narrow.matches ? i : i >> 1;
    const back = !narrow.matches && i % 2 === 1;
    const turned = leaf < step;
    sheet.style.transform = `rotateY(${back ? (turned ? 0 : 180) : (turned ? -180 : 0)}deg)`;
    sheet.style.zIndex = leaf === turning ? 50 : turned ? leaf : pages.length - leaf;
    sheet.inert = narrow.matches ? i !== step : i !== step * 2 && i !== step * 2 - 1;
  });
  // 덮여 있을 때는 표지가 한가운데 오도록 옮긴다.
  book.style.translate = !narrow.matches && step === 0 ? '-25%' : '0';
  prev.disabled = step === 0;
  next.disabled = step === lastStep();
  nav.querySelector('span').textContent = step === 0 ? '표지를 넘겨 보세요' : `${step} / ${lastStep()}`;
  clearTimeout(settle);
  if (turning >= 0) settle = setTimeout(show, 950);
}

function turn(direction) {
  const step = stepOf(page), to = step + direction;
  if (to < 0 || to > lastStep()) return;
  page = narrow.matches ? to : Math.max(0, to * 2 - 1);
  show(Math.min(step, to));
}

nav.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) turn(Number(button.dataset.turn));
});

let startX = 0, startY = 0, swiped = false;
book.addEventListener('pointerdown', event => { startX = event.clientX; startY = event.clientY; swiped = false; });
book.addEventListener('pointerup', event => {
  const x = event.clientX - startX;
  if (event.pointerType === 'mouse' || Math.abs(x) < 40 || Math.abs(x) < Math.abs(event.clientY - startY)) return;
  swiped = true;
  turn(x < 0 ? 1 : -1);
});
book.addEventListener('click', event => {
  if (swiped || event.target.closest('a') || !getSelection().isCollapsed) return;
  const box = book.getBoundingClientRect();
  turn(event.clientX < box.left + box.width * (narrow.matches ? .3 : .5) ? -1 : 1);
});

narrow.addEventListener('change', () => show());
book.classList.add('bound');
nav.hidden = false;
show();
