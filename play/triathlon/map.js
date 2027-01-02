// 3Dマップ（/triathlon-map/index.html）を借りて、遊ぶ人ごとの町を出す。地図のファイルは直さず、二重にも持たない。
// 読む時に、下の4か所だけを書きかえて枠の中で動かす。形が変わって合わなくなったら TRI_MAP.fail になり、絵のまま遊べる
(() => {
  'use strict';
  const SRC = '/triathlon-map/index.html';
  const PATCH = [
    ['async function pollTown(){', 'async function pollTown(){return;'],                 // みんなの町（town.json）は読まない
    ['window.MAP={', 'window.MAP={useTown,okTown,hideCard:()=>hide(),go:(x,y,z,o)=>{spin=0;to(...a2ll(x,y),dOf(z*PXM),{b:-.25,f:.9,...o})},'],
    ['const soraAme=()=>', 'const soraAme=()=>true||'],                                      // ソラも毎日ここにいる
  ];
  // なくても動く足し物：作りかけの建物（s: 1 土台、2 柱、3 屋根の木組みと屋根の半分）
  const MORE = [[' const K={', ` const K={frame(x,y,a,w,d,h,s){const z=H(x,y),f=F(x,y,a),at=(u,v,e,l,m,t,c)=>{const p=f.p(u,v,0);box(p[0],p[1],z+e,l,m,t,c,a)};at(0,0,-1.5,w,d,1.75,[.80,.78,.73]);if(s<2){for(let i=0;i<4;i++)at(w/2+1.6,-1.2+i*.5,0,3,.3,.3+i%2*.3,WOOD);return}const n=Math.max(1,Math.round(w/3));for(let i=0;i<=n;i++)for(const v of[-1,1])at(-w/2+.15+i*(w-.3)/n,v*(d/2-.15),.25,.22,.22,h-.25,WOOD);for(const v of[-1,1])at(0,v*(d/2-.15),h-.1,w,.2,.2,WOOD);for(const u of[-1,1])at(u*(w/2-.15),0,h-.1,.2,d,.2,WOOD);if(s>2){roof(x,y,z+h+.1,w+1,d+1,Math.max(.8,d*.25),[.80,.70,.52],a)}},`],
    ['function mvLoop(n){', 'function mvLoop(n){return;'],                                  // 歩く人と残り時間の表示は使わないので、毎コマの仕事を止める
    ["pollTown();setInterval(pollTown,6e4);document.addEventListener('visibilitychange',pollTown);", ''],
    ['Math.min(dp,1.5)*q:Math.min(dp,2)*qs', 'Math.min(dp,1.25)*q:Math.min(dp,1.5)*qs'],   // 細かさより、軽さ
    ['pick((moving?2.3/Math.max(.6,q):1.7)*boost)', 'pick((moving?3/Math.max(.6,q):2.4)*boost)'],   // 地形のますの数をへらす
    ['if(wood2){for(const c of wood2)', 'if(wood2&&!window.keepWood){for(const c of wood2)'],   // 木は、場所が変わった時だけ植えなおす（1回が重い）
    ['function growAme(){', 'function TM(){return AM.full?{...AM,...AM.full}:AM}function growAme(){const AM=TM();'],
  ];
  const CSS = '#stage h1,.foot,.side,#mlist,#trip,#logb,#logl,#zones,#use,#town,#end,#tilt,#comp,#land,#note,#load{display:none!important}body,html{background:#b9d8ee}';
  const M = { ready: false, fail: false };
  let win = null, want = null, aim = null;
  const put = () => { if (!win || !want) return; try { if (!win.MAP.okTown(want)) throw new Error('town'); win.MAP.useTown(want, 1); } catch (e) { console.warn('地図に町を出せません', e); } };
  const go = () => { if (win && aim) { win.MAP.hideCard(); win.MAP.go(...aim); } };
  let wood = '';
  M.town = (t) => { want = t; if (win) { const k = JSON.stringify(t.full); win.keepWood = k === wood; wood = k; } put(); };
  M.look = (x, y, z, o) => { aim = [x, y, z, o]; go(); };
  // 地図のファイル（約7MB）を読んで、書きかえておく。はじめの画面で手があいた時に先にしておくと、始めてすぐ出る
  let made = null;
  M.prepare = () => made || (made = (async () => {
    if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
    const r = await fetch(SRC); if (!r.ok) throw new Error('http ' + r.status); const s = await r.text(), cut = [];
    const find = (a, must) => { const i = s.indexOf(a); if (i >= 0 && s.indexOf(a, i + a.length) < 0) return i; if (must) throw new Error('地図の形が変わりました: ' + a); return -1; };
    for (const [a, b] of PATCH) cut.push([find(a, 1), a.length, b]); for (const [a, b] of MORE) { const i = find(a); if (i >= 0) cut.push([i, a.length, b]); }
    cut.push([find('<head>', 1), 6, '<head><base href="/triathlon-map/" target="_blank">'], [find('</head>', 1), 7, '<style>' + CSS + '</style></head>']);
    const out = []; let p = 0; for (const [i, n, b] of cut.sort((a, b) => a[0] - b[0])) { out.push(s.slice(p, i), b); p = i + n; } out.push(s.slice(p)); return URL.createObjectURL(new Blob(out, { type: 'text/html' }));
  })());
  M.load = async (frame, done) => {
    try {
      const url = await M.prepare();
      await new Promise((ok, ng) => { const t = setTimeout(() => ng(new Error('time')), 90000); frame.onload = () => { const end = Date.now() + 60000; (function wait() { const w = frame.contentWindow; if (w && w.MAP && w.MAP.s.ready && w.MAP.s.drawn > 3) { clearTimeout(t); win = w; ok(); } else if (Date.now() > end) { clearTimeout(t); ng(new Error('map')); } else setTimeout(wait, 50); })(); }; frame.src = url; });
      wood = JSON.stringify(want && want.full); put(); M.ready = true; URL.revokeObjectURL(url); if (!aim) aim = [90, -188, 330]; win.MAP.hideCard(); win.MAP.go(aim[0], aim[1], aim[2], { T: 1 }); setTimeout(() => done(true), 250);
    } catch (e) { M.fail = true; console.warn('地図なしで続けます', e && e.message); done(false); }
  };
  window.TRI_MAP = M;
})();
