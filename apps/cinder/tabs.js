// 태블릿과 휴대폰 메뉴: 누르면 화면을 바꾼다. 좌우 화살표로도 옮길 수 있다.
// 휴대폰 안에서는 목록(첫 .view)에서 data-open으로 들어가고 data-back으로 돌아온다.
for (const tablet of document.querySelectorAll('.tablet')) {
  const tabs = [...tablet.querySelectorAll('[role=tab]')];
  const screen = tablet.querySelector('.screen');
  const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));
  // 아래에 볼 것이 남아 있으면 화면 아래쪽을 흐리게 해서 알려 준다
  const more = () => {
    const panel = screen.querySelector('.panel.on');
    screen.classList.toggle('more', panel.scrollTop + panel.clientHeight < panel.scrollHeight - 8);
  };
  const open = (tab) => {
    for (const other of tabs) {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      panelOf(other).classList.toggle('on', on);
    }
    tab.classList.remove('new');
    more();
  };
  const show = (panel, view) => {
    const views = [...panel.querySelectorAll('.view')];
    if (views[0].classList.contains('on')) panel.dataset.top = panel.scrollTop;
    views.forEach((other) => other.classList.toggle('on', other === view));
    panel.scrollTop = view === views[0] ? Number(panel.dataset.top || 0) : 0;
    more();
  };
  const home = (panel) => { const first = panel.querySelector('.view'); if (first && !first.classList.contains('on')) show(panel, first); };
  let calls = 1;
  screen.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const panel = button.closest('.panel');
    if (button.dataset.open) {
      const view = document.getElementById(button.dataset.open);
      panel.opener = button;
      show(panel, view);
      view.querySelector('[data-back]').focus({ preventScroll: true });
    } else if ('back' in button.dataset) {
      home(panel);
      panel.opener?.focus({ preventScroll: true });
    } else if ('decline' in button.dataset) {
      calls += 1;
      panel.querySelector('.h-state').textContent = `또 온다. ${calls}번째 전화`;
    }
  });
  tablet.querySelectorAll('.lines li').forEach((line, i) => line.style.setProperty('--i', i));
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') home(panelOf(tab)); // 보고 있던 메뉴를 다시 누르면 목록으로
      open(tab);
    });
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = tabs[(next + tabs.length) % tabs.length];
      open(target);
      target.focus();
    });
    panelOf(tab).addEventListener('scroll', more, { passive: true });
  });
  new ResizeObserver(more).observe(screen);
}
