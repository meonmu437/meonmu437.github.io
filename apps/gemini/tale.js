// 어린 시절 이야기 두루마리. 바깥을 누르거나 Esc, 닫기 단추로 다시 만다.
const tale = document.querySelector('.tale');
const taleBody = tale.querySelector('.tale-body');

document.querySelector('.rolled').addEventListener('click', () => {
  tale.showModal();
  taleBody.scrollTop = 0;
  taleBody.focus({ preventScroll: true });
});
tale.addEventListener('click', event => {
  if (event.target === tale || event.target.closest('.tale-close,.tale-roll')) tale.close();
});
