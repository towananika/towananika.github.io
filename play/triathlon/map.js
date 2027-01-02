// 3Dマップ（/triathlon-map/?game）を枠に借りて、遊ぶ人ごとの町を出す。二重には持たない。出なければ TRI_MAP.fail になり、絵のまま遊べる
(() => {
  'use strict';
  const SRC = '/triathlon-map/?game', LEVEL = ['light', 'mid', 'high'], QKEY = 'tri-quality';
  const M = { src: SRC, ready: false, fail: false, choice: 'auto' };
  try { const q = localStorage.getItem(QKEY); if (LEVEL.includes(q)) M.choice = q; } catch (e) {}
  let g = null, want = null, aim = null, frame = null, turn = 0;
  // 画質。自動は、機械の力で決め、動かしてみて遅ければ「軽い」にする
  let auto = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4 ? 'light' : 'mid';
  const tone = () => { if (g) g.quality(M.choice === 'auto' ? auto : M.choice); };
  M.quality = (q) => { M.choice = LEVEL.includes(q) ? q : 'auto'; try { M.choice === 'auto' ? localStorage.removeItem(QKEY) : localStorage.setItem(QKEY, q); } catch (e) {} tone(); };
  function watch() { const a = []; let p = performance.now(); (function f() { requestAnimationFrame((n) => { a.push(n - p); p = n; if (a.length < 40) return f(); a.sort((x, y) => x - y); if (M.choice === 'auto' && a[20] > 34 && auto !== 'light') { auto = 'light'; tone(); } }); })(); }

  const put = () => { if (g && want && !g.town(want)) console.warn('地図に町を出せません'); };
  M.town = (t) => { want = t; put(); };
  M.look = (x, y, z, o) => { aim = [x, y, z, o]; if (g) g.look(...aim); };
  // 会話が始まってから、枠を作って読む
  M.load = async (box, done) => {
    if (frame) return; const me = ++turn, old = () => me !== turn;
    try {
      if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
      const f = frame = document.createElement('iframe'), end = Date.now() + 60000; f.title = '雨坂の立体の地図'; f.src = SRC; box.prepend(f);
      let put1 = false;
      for (;;) {
        await new Promise((r) => setTimeout(r, 60)); if (old()) return;
        const w = f.contentWindow, a = w && w.MAP && w.MAP.game;
        if (a && !put1) { put1 = true; g = a; tone(); put(); if (!aim) aim = [90, -188, 330]; g.look(aim[0], aim[1], aim[2], { T: 1 }); } // 先に町をわたすと、木を2回植えずにすむ
        if (a && a.ready) break; if (Date.now() > end) throw new Error('map');
      }
      M.ready = true; f.classList.add('on'); done(true); setTimeout(watch, 1500);
    } catch (e) { if (old()) return; M.drop(); M.fail = true; console.warn('地図なしで続けます', e && e.message); done(false); }
  };
  // 見ていない時：枠ごと消して、メモリーを返す。次に見た時に読みなおす
  M.drop = () => { turn++; M.ready = false; g = null; if (frame) { try { const gl = frame.contentDocument.getElementById('c').getContext('webgl2'); gl.getExtension('WEBGL_lose_context').loseContext(); } catch (e) {} frame.remove(); } frame = null; };
  window.TRI_MAP = M;
})();
