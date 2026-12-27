// 試し声を流す。もう一度押すと止まる
const a = new Audio(); let on;
const stop = () => { on?.classList.remove('on'); on = null; };
a.onended = a.onerror = stop;
document.querySelectorAll('[data-voice]').forEach(b => b.onclick = () => {
  const same = on === b; a.pause(); stop(); if (same) return;
  on = b; b.classList.add('on'); a.src = b.dataset.voice; a.play().catch(stop);
});
