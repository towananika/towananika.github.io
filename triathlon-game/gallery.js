// 絵を大きく見る
const d = document.querySelector('dialog'), i = d.querySelector('img');
document.querySelectorAll('[data-big]').forEach(b => b.onclick = () => { i.src = b.dataset.big; i.alt = b.querySelector('img').alt; d.showModal(); });
d.onclick = () => d.close();
// 1曲を流したら、ほかの曲を止める
const a = [...document.querySelectorAll('audio')];
a.forEach(x => x.onplay = () => a.forEach(y => y !== x && y.pause()));
