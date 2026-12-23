// 접힌 쪽지를 누르면 그 장면을 펼친다. '책장 덮기', 바깥, Esc 모두 펼칠 때처럼 천천히 접힌 뒤 닫힌다.
async function fold(scene) {
  if (scene.classList.contains('closing')) return;
  scene.classList.add('closing');
  await Promise.allSettled(scene.getAnimations().map(animation => animation.finished));
  scene.close();
}
for (const button of document.querySelectorAll('[data-scene]')) {
  const scene = document.getElementById(button.dataset.scene);
  button.addEventListener('click', () => scene.showModal());
  scene.addEventListener('click', event => { if (event.target === scene) fold(scene); });
  scene.addEventListener('submit', event => { event.preventDefault(); fold(scene); });
  scene.addEventListener('cancel', event => { event.preventDefault(); fold(scene); });
  scene.addEventListener('close', () => scene.classList.remove('closing'));
}
