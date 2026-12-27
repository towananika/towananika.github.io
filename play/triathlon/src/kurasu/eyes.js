// 目の高さと、そこから分かること。画面なし。長さは m
// eye＝目の高さ。手の届く所、上がれる段、手を置ける台は、目の高さからの、おおよその計算（人によってちがう）
'use strict';
const walk = (id, eye, name, note) => ({ id, eye, name, note, reach: eye * 1.32, step: eye * 0.28, table: eye * 0.8, half: 0.22, wide: 0.6, down: 9, speed: 1.9 });
export const EYES = [
  walk('180', 1.8, '180cm'), walk('160', 1.6, '160cm'), walk('144', 1.44, '144cm', '身長155cmの大人の女性'), walk('120', 1.2, '120cm'),
  { id: 'chair', eye: 1.18, name: '118cm', note: '車いす', reach: 1.22, step: 0.02, table: 0.9, half: 0.35, wide: 0.8, down: 0.05, speed: 1.5, chair: true }, walk('100', 1, '100cm')
];
// 段のほかに、1cm ごとの高さ。範囲は LOW〜HIGH（cm）
export const LOW = 100, HIGH = 190, find = (id) => { const n = Math.round(+id); return EYES.find((e) => e.id === id) || (n >= LOW && n <= HIGH ? walk(String(n), n / 100, `${n}cm`) : EYES[1]); };
export const label = (e) => (e.note ? `${e.note}（${e.name}）` : e.name), short = (e) => (e.chair ? '車いす' : e.id);
const cm = (v) => `${Math.round(v * 100)}cm`, up = (e, f) => (f === 2 && !e.chair ? 0.25 : 0); // 踏み台の分
// 直せる所。at＝丸い印の場所 [横, 高さ, 奥]、fix＝直し方2つ、see(e, 直し方) → [使えるか, 分かったこと]
export const ITEMS = [
  { id: 'step', name: '入口の段', at: [0.4, 0.35, 1.5], fix: ['スロープ', '半分の段と手すり'], see: (e, f) => { const h = f === 1 ? 0 : f === 2 ? 0.15 : 0.3; return e.step > h ? [true, f === 1 ? '段を使わずに上がれる' : `${cm(h)}の段を上がれる`] : [false, e.chair ? `${cm(h)}の段があり、車輪では上がれない` : `${cm(h)}の段は、足を上げるだけでは上がれない`]; } },
  { id: 'door', name: '店の戸', at: [-3.1, 1.05, 1.25], fix: ['広い引き戸', '小窓を低く足す'], see: (e, f) => { const w = f === 1 ? 0.95 : 0.7, y = f ? 0.6 : 1.4; return w < e.wide ? [false, `戸のはばが${cm(w)}で、通れない`] : e.eye < y + 0.05 ? [false, `小窓は${cm(y)}から上。向こうの人が見えない`] : [true, f === 1 ? '通れて、向こうも見える' : '小窓から、向こうの人が見える']; } },
  { id: 'counter', name: 'カウンター', room: true, at: [-0.9, 1.15, -1.1], fix: ['はしを低くする', '踏み台を置く'], see: (e, f) => { const h = f === 1 ? 0.72 : 1.1, u = up(e, f); return e.eye + u < h + 0.05 ? [false, `高さ${cm(h)}。上のパンが見えない`] : e.table + u < h ? [false, `高さ${cm(h)}。見えるけれど、手を置くには高い`] : [true, `パンが見えて、手も置ける`]; } },
  { id: 'shelf', name: '棚のコップ', room: true, at: [0.75, 1.8, 0.1], fix: ['低い棚を足す', '踏み台を置く'], see: (e, f) => { const h = f === 1 ? 1 : 1.75, r = e.reach + up(e, f); return r >= h ? [true, `${cm(h)}のコップに手が届く`] : [false, `コップは${cm(h)}。手が届くのは${cm(r)}まで`]; } },
  { id: 'sign', name: '案内の地図', at: [3.7, 1.2, 2.5], fix: ['低くする', '縦に長くする'], see: (e, f) => { const lo = f ? 0.8 : 1.3; return e.eye >= lo ? [true, '楽に読める高さ'] : [false, `地図は${cm(lo)}から上。見上げないと読めない`]; } },
  { id: 'rail', name: '海側のさく', at: [2.7, 1.2, -5], fix: ['板にすきまを作る', 'さくを低くする'], see: (e, f) => { const h = f === 2 ? 0.8 : 1.1; return f === 2 && e.eye > 1.3 ? [false, `高さ${cm(h)}。海は見えるが、体が前に出やすい`] : f === 1 || e.eye >= h + 0.05 ? [true, f === 1 ? '座っていても、すきまから海が見える' : 'さくの上から海が見える'] : [false, `板の高さ${cm(h)}。海が見えない`]; } }
];
