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
  const MORE = [[' const K={', ` const K={frame(x,y,a,w,d,h,s){const z=H(x,y),f=F(x,y,a),at=(u,v,e,l,m,t,c)=>{const p=f.p(u,v,0);box(p[0],p[1],z+e,l,m,t,c,a)};at(0,0,-1.5,w,d,1.75,[.80,.78,.73]);if(s<2){for(let i=0;i<4;i++)at(w/2+1.6,-1.2+i*.5,0,3,.3,.3+i%2*.3,WOOD);return}const n=Math.max(1,Math.round(w/3));for(let i=0;i<=n;i++)for(const v of[-1,1])at(-w/2+.15+i*(w-.3)/n,v*(d/2-.15),.25,.22,.22,h-.25,WOOD);for(const v of[-1,1])at(0,v*(d/2-.15),h-.1,w,.2,.2,WOOD);for(const u of[-1,1])at(u*(w/2-.15),0,h-.1,.2,d,.2,WOOD);if(s>2){roof(x,y,z+h+.1,w+1,d+1,Math.max(.8,d*.25),[.80,.70,.52],a)}},`]];
  const CSS = '#stage h1,.foot,.side,#mlist,#trip,#logb,#logl,#zones,#use,#town,#end,#tilt,#comp,#land,#note,#load{display:none!important}body,html{background:#b9d8ee}';
  const M = { ready: false, fail: false };
  let win = null, want = null, aim = null;
  const put = () => { if (!win || !want) return; try { if (!win.MAP.okTown(want)) throw new Error('town'); win.MAP.useTown(want, 1); } catch (e) { console.warn('地図に町を出せません', e); } };
  const go = () => { if (win && aim) { win.MAP.hideCard(); win.MAP.go(...aim); } };
  M.town = (t) => { want = t; put(); };
  M.look = (x, y, z, o) => { aim = [x, y, z, o]; go(); };
  M.load = async (frame, done) => {
    try {
      if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
      const r = await fetch(SRC); if (!r.ok) throw new Error('http ' + r.status);
      let s = await r.text();
      for (const [a, b] of PATCH) { if (s.split(a).length !== 2) throw new Error('地図の形が変わりました: ' + a); s = s.replace(a, () => b); }
      for (const [a, b] of MORE) if (s.split(a).length === 2) s = s.replace(a, () => b);
      s = s.replace('<head>', () => '<head><base href="/triathlon-map/" target="_blank">').replace('</head>', () => '<style>' + CSS + '</style></head>');
      const url = URL.createObjectURL(new Blob([s], { type: 'text/html' }));
      await new Promise((ok, ng) => { const t = setTimeout(() => ng(new Error('time')), 90000); frame.onload = () => { const end = Date.now() + 60000; (function wait() { const w = frame.contentWindow; if (w && w.MAP && w.MAP.s.ready && w.MAP.s.drawn > 3) { clearTimeout(t); win = w; ok(); } else if (Date.now() > end) { clearTimeout(t); ng(new Error('map')); } else setTimeout(wait, 150); })(); }; frame.src = url; });
      put(); M.ready = true; if (!aim) aim = [90, -188, 330]; win.MAP.hideCard(); win.MAP.go(aim[0], aim[1], aim[2], { T: 1 }); setTimeout(() => done(true), 700);
    } catch (e) { M.fail = true; console.warn('地図なしで続けます', e && e.message); done(false); }
  };
  window.TRI_MAP = M;
})();
