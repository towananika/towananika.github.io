/* 読み込み中の骨組みを、画面ごとの本当の形に（2026-12-11 remitech「ロードするUIにあわせて」）。しくみは /skeleton.js。
   画面の名前＝パス＋ハッシュのはじめの区切り（/univ/learn/#review など）。app.js が #app に描いたら（いつもの骨組み .sk が消えたら）読み込み終わり */
window.TwSkel && TwSkel.auto({
  key: () => location.pathname + (location.hash.split(/[/?&=]/)[0] || ''),
  ready: () => { const a = document.getElementById('app'); return !!a && a.childElementCount > 0 && !a.querySelector('.sk'); }
});
