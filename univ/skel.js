/* 読み込み中の骨組みを、画面ごとの本物の形・色に（2026-12-11 remitech「ロードするUIにあわせて」「読込みするとき、UIをできる限りにせて」）。しくみは /skeleton.js。
   画面の名前＝パス＋ハッシュのはじめの区切り（/univ/learn/#review など。/univ/learn/ だけは #home）。
   この端末でまだ開いていない画面は、univ/skel/ に置いた主な画面の形を使う（作りなおし：リポジトリのルートで node .claude/skills/check-page/skel-defaults.mjs univ）。
   app.js が #app に描いたら（いつもの骨組み .sk が消えたら）読み込み終わり */
window.TwSkel && TwSkel.auto({
  key: () => location.pathname + (location.hash.split(/[/?&=]/)[0] || (/\/learn\/$/.test(location.pathname) ? '#home' : '')),
  ready: () => { const a = document.getElementById('app'); return !!a && a.childElementCount > 0 && !a.querySelector('.sk'); },
  defaults: k => '/univ/skel/' + k.replace(/^\/univ\//, '').replace(/[^a-z0-9@]+/gi, '_').replace(/^@/, 'top@') + '.json'
});
