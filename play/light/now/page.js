// 前とあとをくらべる絵：<div class="ba" data-a="前" data-b="あと" data-l="説明"><img><img></div>
document.querySelectorAll('.ba').forEach((el) => {
  el.insertAdjacentHTML('beforeend', `<b>${el.dataset.a}</b><b>${el.dataset.b}</b><input type="range" min="0" max="100" value="50" aria-label="${el.dataset.l}。左が${el.dataset.a}、右が${el.dataset.b}"><span class="knob"></span>`);
  const i = el.querySelector('input');
  i.addEventListener('input', () => el.style.setProperty('--x', i.value + '%'));
});
