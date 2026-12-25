// 暮らしで使う場所。地図が w.lives を返せば、それを使う（この表は、いまの町のための仮の物）
// { id, name, tags, at: [x, z] 立つ所, look: [x, z] 見る先, seat すわる所か, cap いっしょに使える人数, loop 泳ぐ時に回る点, via 道から場所までの通り道 }
'use strict';
import { PEOPLE } from './people.js';
const house = (id) => PEOPLE[id].name + 'の家';
const REAL = [
  { id: 'nagi', name: house('nagi'), tags: ['home'], road: ['naka', 62, 1] }, { id: 'ren', name: house('ren'), tags: ['home'], road: ['eki', 62, 1] }, { id: 'kaya', name: house('kaya'), tags: ['home'], road: ['ue', 52, 1] },
  { id: 'shop', name: '駅前の棚', tags: ['shop'], road: ['ekimae', 22, 1], cap: 4 },
  { id: 'station', name: '駅', tags: ['station', 'read', 'meet'], at: [146, 207], look: [146, 214], cap: 4 },
  { id: 'bench', name: '駅前のベンチ', tags: ['sit', 'meet'], at: [156, 206.5], look: [156, 200], seat: true, cap: 3 },
  { id: 'park', name: '公園', tags: ['sit', 'plant', 'ball', 'meet'], at: [27, 68], look: [27, 60], seat: true, cap: 4 },
  { id: 'school', name: '校庭', tags: ['ball', 'run', 'meet'], at: [-37, 137], look: [-48, 137], cap: 4 },
  { id: 'shrine', name: '神社', tags: ['shrine', 'sit', 'read'], at: [-140, 32], look: [-150, 16], seat: true, cap: 4 },
  { id: 'pier', name: '桟橋', tags: ['sea', 'sit', 'meet'], at: [59, 262], look: [40, 300], seat: true, cap: 4 },
  { id: 'cape', name: '灯台', tags: ['sea', 'far'], at: [244, 258], look: [262, 290], cap: 3 },
  { id: 'port', name: '港', tags: ['sea', 'read', 'far'], at: [-60, 244], look: [-70, 262], cap: 3 },
  { id: 'fair', name: '観覧車', tags: ['far', 'read'], at: [188, 200], look: [188, 184], cap: 3 },
  { id: 'hill', name: '坂の上', tags: ['sit', 'far'], at: [0, 4], look: [30, 120], seat: true, cap: 3 },
  { id: 'cove', name: '海', tags: ['swim'], at: [46, 240], via: [[60.6, 226.5], [53.5, 227.5]], look: [38, 270], cap: 3, loop: [[46, 258], [30, 262], [22, 272], [34, 281], [48, 272]] }
];
const MORE = { 川ぞい: { tags: ['sit', 'far'] }, 田んぼ: { tags: ['far', 'sit'] }, 交差点: { tags: ['read'] } };
export function spotsOf(w) {
  const raw = w.lives || REAL, S = {};
  for (const r of raw) { const s = { cap: 2, tags: [], ...r }; if (s.road) { const [id, m, k] = s.road, p = w.net.by(id), q = w.net.roads.find((o) => o.id === id), a = p.at(m), d = k * (q.w + 0.5), c = Math.cos(a.yaw), n = Math.sin(a.yaw); s.at = [a[0] + c * d, a[1] - n * d]; s.look = s.look || [a[0] - c * d, a[1] + n * d]; } S[s.id] = s; }
  for (const p of w.lives ? w.places || [] : []) if (MORE[p.name] && !S[p.name]) S[p.name] = { id: p.name, name: p.name, cap: 3, at: [p.x, p.z], look: null, ...MORE[p.name] }; // 地図の名前つきの所も、寄り道に使う
  const all = Object.values(S); if (!all.some((s) => s.tags.includes('tap'))) for (const s of all) if (s.tags.includes('station') || s.tags.includes('ball')) s.tags = [...s.tags, 'tap']; // 水を飲める所。地図が決めていなければ、駅と校庭
  return S;
}
