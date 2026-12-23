// 제목과 서문이 한꺼번에, 그러나 단어마다 조금씩 어긋나게 먹처럼 번져 나온다 (효과는 style.css의 ink).
const SPREAD = 1500; // 가장 먼저 번지는 단어와 가장 늦은 단어의 시간 차(ms)

function wrapInk(element, pattern) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  for (const text of texts) {
    text.replaceWith(...text.data.split(pattern).filter(Boolean).map(part => {
      if (!part.trim()) return part;
      const ink = document.createElement('span');
      ink.className = 'ink';
      ink.textContent = part;
      return ink;
    }));
  }
}

async function bleedIn() {
  // 글꼴이 늦어도 화면을 오래 비워 두지 않는다.
  await Promise.race([document.fonts.ready, new Promise(done => setTimeout(done, 1500))]);
  const root = document.documentElement;
  if (!root.classList.contains('intro-booting')) return; // 동작 줄이기, 또는 이미 화면에 나온 경우

  wrapInk(document.querySelector('h1 > span'), /(?:)/u);
  wrapInk(document.querySelector('h1 > small'), /(\s+)/);
  document.querySelectorAll('.prose > p').forEach(p => wrapInk(p, /(\s+)/));

  // 고르게 나눈 시점을 뒤섞어, 순서는 없되 한쪽으로 몰리지 않게 한다.
  const inks = [...document.querySelectorAll('.ink')];
  const slots = inks.map((_, i) => i / (inks.length - 1) * SPREAD);
  for (const ink of inks) {
    const [delay] = slots.splice(Math.floor(Math.random() * slots.length), 1);
    ink.style.setProperty('--delay', Math.round(delay) + 'ms');
  }
  // 색을 입힌 낱말에 붙은 조사와 쉼표는 그 낱말과 함께 번진다.
  document.querySelectorAll('.prose .hue').forEach(hue => {
    hue.nextElementSibling?.style.setProperty('--delay', hue.lastElementChild.style.getPropertyValue('--delay'));
  });
  root.classList.remove('intro-booting');
}
bleedIn();
