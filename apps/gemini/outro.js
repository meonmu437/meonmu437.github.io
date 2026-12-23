// 맺음말의 글은 화면에 들어올 때 인트로처럼 먹이 번지듯 나타난다 (wrapInk는 intro.js, 효과는 style.css의 ink).
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watch = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      watch.unobserve(target);
      wrapInk(target, target.lang ? /(?:)/u : /(\s+)/);
      target.querySelectorAll('.ink').forEach(ink => ink.style.setProperty('--delay', Math.round(Math.random() * 1300) + 'ms'));
      target.classList.remove('dry');
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.poem p,.poem figcaption,.wish,.journey p').forEach(text => { text.classList.add('dry'); watch.observe(text); });
}
