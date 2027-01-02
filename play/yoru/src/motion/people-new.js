// 新しいキャラの体と動きのくせ。長さと量の意味は body.js・people.js、くせの意味は style.js と同じ。どれも Claude の案（仮）
import { bones } from './east.js';
// 体の数だけ先に決めた人（女性 jun・mei、男性 hiro・gen・yuto・toma・ryo・jin・nao・dai）は、絵はまだない。呼び名は仮
export const MEN = ['taku', 'sou', 'kai', 'hiro', 'gen', 'yuto', 'toma', 'ryo', 'jin', 'nao', 'dai'], WOMEN = ['chika', 'aki', 'mio', 'saki', 'tomo', 'nagi', 'ren', 'kaya', 'shino', 'ritsu', 'maki', 'jun', 'mei'];
export const sexOf = (id) => MEN.includes(id) ? 'm' : WOMEN.includes(id) ? 'f' : '';
export const BUILD = { f: { chest: 0.84, neck: 1 }, m: { chest: 0.62, neck: 1.2 } }; // 焼く時（tools/frame.mjs）の、上着の胸の厚み・首の太さ
// 1人ずつのちがい。sex のあとの数は、東アジアの若い大人の平均（east.js）を1とした長さ。H は身長 cm
const DIFF = {
  // 身長は、東アジアの20代の幅にちらした（2026-12-25 本人「身長など東アジアにあわせ、バラエティを追加」）。日本の20代の平均と標準偏差は 女 157.6±5.6cm・男 170.3±6.3cm（令和5年 国民健康・栄養調査 第14表）、韓国の大人の平均は 女 159.6・男 172.5cm（第8次 Size Korea）
  // 女性13人の平均 160.6cm、男性11人の平均 173.9cm。運動をする人なので、平均より少し高い
  tomo: { H: 150, tor: 0.99, sh: 0.97 }, jun: { H: 152, leg: 0.985, sh: 1.05, arm: 0.985 }, ren: { H: 154, leg: 0.985, shin: 0.98, sh: 1.03, nk: 1.06 }, shino: { H: 157, leg: 0.985, shin: 0.99, tor: 1.01 }, aki: { H: 158 },
  mio: { H: 159, leg: 1.015, shin: 1.015 }, maki: { H: 161, leg: 0.995, sh: 1.07 }, kaya: { H: 162, leg: 1.035, shin: 1.035, tor: 0.975, sh: 0.95, nk: 1.04 }, chika: { H: 163, leg: 1.01, shin: 0.99 }, ritsu: { H: 165, leg: 1.005, tor: 1.01, arm: 1.035, sh: 1.06 },
  nagi: { H: 166, leg: 1.02, shin: 1.015, tor: 0.985, arm: 1.02, sh: 1.10 }, mei: { H: 169, leg: 1.03, shin: 1.02, tor: 0.98, arm: 1.02, sh: 0.97, nk: 1.05 }, saki: { H: 172, tor: 1.01, arm: 1.02, sh: 1.1 },
  hiro: { H: 163, arm: 1.02, sh: 1.0 }, gen: { H: 166, leg: 0.98, shin: 0.985, tor: 1.01, sh: 1.06 }, yuto: { H: 168 }, taku: { H: 170, tor: 1.01, sh: 1.04 }, toma: { H: 172, tor: 1.015, sh: 0.98 }, ryo: { H: 174, leg: 1.015, shin: 1.025, sh: 0.97 },
  sou: { H: 175, leg: 1.025, shin: 1.02, tor: 0.985, sh: 0.98, nk: 1.03 }, jin: { H: 177, sh: 1.07 }, nao: { H: 179, leg: 1.03, shin: 1.02, tor: 0.985, arm: 1.02, sh: 0.95, nk: 1.05 }, kai: { H: 183, leg: 0.985, tor: 1.025, arm: 1.03, sh: 1.12 }, dai: { H: 186, sh: 1.08 } };
export const BONES3 = Object.fromEntries(Object.keys(DIFF).map((id) => [id, bones(sexOf(id), DIFF[id])])); // 骨の長さ
export const FLESH = { // 骨の太さ・筋肉・脂肪。sex で部位の重さの割合が変わる。男性は、骨盤のはば pel がせまい。細い人、がっしりした人、やわらかい人を、どれも入れる
  tomo: { sex: 'f', frame: 0.96, muU: 0.84, muL: 1.12, fat: 0.62, low: 0 }, jun: { sex: 'f', frame: 1.04, muU: 1.35, muL: 1.4, fat: 1.05, low: -0.1 }, ren: { sex: 'f', frame: 0.96, muU: 1.02, muL: 1.46, fat: 0.95, low: 0.05 }, shino: { sex: 'f', frame: 1.0, muU: 0.94, muL: 1.02, fat: 1.55, low: 0.25 }, aki: { sex: 'f', frame: 1.0, muU: 1.0, muL: 1.08, fat: 0.95, low: 0.05 },
  mio: { sex: 'f', frame: 0.97, muU: 0.92, muL: 1.25, fat: 0.6, low: 0.05 }, maki: { sex: 'f', frame: 1.04, muU: 1.28, muL: 1.35, fat: 1.25, low: 0 }, kaya: { sex: 'f', frame: 1.0, muU: 0.9, muL: 1.08, fat: 0.84, low: -0.15 }, chika: { sex: 'f', frame: 1.0, muU: 1.06, muL: 1.4, fat: 0.7, low: 0.15 }, ritsu: { sex: 'f', frame: 0.99, muU: 1.1, muL: 0.92, fat: 0.7, low: -0.05 },
  nagi: { sex: 'f', frame: 0.96, muU: 1.14, muL: 1.08, fat: 0.9, low: 0 }, mei: { sex: 'f', frame: 0.97, muU: 0.86, muL: 0.92, fat: 0.85, low: 0.35 }, saki: { sex: 'f', frame: 1.05, muU: 1.2, muL: 1.18, fat: 1.2, low: -0.05 },
  hiro: { sex: 'm', pel: 0.9, frame: 0.98, muU: 1.12, muL: 1.08, fat: 0.42, low: 0 }, gen: { sex: 'm', pel: 0.92, frame: 1.07, muU: 1.35, muL: 1.5, fat: 0.95, low: -0.2 }, yuto: { sex: 'm', pel: 0.91, frame: 1.02, muU: 1.05, muL: 1.1, fat: 0.6, low: -0.2 }, taku: { sex: 'm', pel: 0.95, frame: 1.0, muU: 1.48, muL: 1.32, fat: 0.62, low: -0.25 }, toma: { sex: 'm', pel: 0.95, frame: 1.03, muU: 1.0, muL: 1.05, fat: 1.55, low: -0.3 },
  ryo: { sex: 'm', pel: 0.89, frame: 0.99, muU: 0.9, muL: 1.15, fat: 0.34, low: 0 }, sou: { sex: 'm', pel: 0.97, frame: 1.08, muU: 1.16, muL: 1.14, fat: 0.58, low: -0.4 }, jin: { sex: 'm', pel: 0.9, frame: 1.05, muU: 1.35, muL: 1.32, fat: 0.5, low: -0.2 }, nao: { sex: 'm', pel: 0.9, frame: 1.0, muU: 0.86, muL: 0.92, fat: 0.6, low: -0.2 }, kai: { sex: 'm', pel: 0.99, frame: 1.0, muU: 1.5, muL: 1.06, fat: 0.52, low: -0.3 }, dai: { sex: 'm', pel: 0.92, frame: 1.06, muU: 1.14, muL: 1.12, fat: 0.98, low: -0.2 } };
// 体の線（figure.js）：[高さ, はば, 横を何割変える, 前後を何割変える, 前へずらす m]。高さは、もとの体（159cm、腕を横に広げた形）で測る
// 女性：胴が横も前後もしまり、腰の後ろが前へ反り、背中の上と腰の後ろへ丸くもどる。男性：胸の後ろと首の横が厚く、胴から腰はまっすぐ。どちらも胸やおしりだけを大きくはしない
export const FIG = {
  f: [[1.05, 0.085, -0.09, -0.20, 0.010], [0.875, 0.06, 0.02, 0.05, -0.008], [1.21, 0.07, 0, -0.03, -0.006]],
  m: [[1.05, 0.10, 0.02, -0.06, 0.003], [0.875, 0.07, -0.02, -0.03, 0], [1.20, 0.08, 0.03, 0.05, -0.006]] };
export const MOVE = {
  taku: { move: { arm: 0.75, body: 0.8, tempo: 0.92, smile: 0.6 }, wear: { top: 0.8, leg: 0.6 } }, sou: { move: { arm: 0.8, body: 0.8, tempo: 0.96, smile: 0.5 }, wear: { top: 0.9, leg: 1 } }, kai: { move: { arm: 0.8, body: 0.85, tempo: 0.86, smile: 0.9 }, wear: { top: 0.9, leg: 1 } },
  nagi: { move: { arm: 0.8, body: 0.34, head: -1, tempo: 0.9, smile: 0.8 }, wear: { top: 0.9, leg: 1 } }, ren: { move: { arm: 0.9, body: 0.38, head: 0, tempo: 1.04 }, wear: { top: 0.7, leg: 0.6 } }, kaya: { move: { arm: 0.7, body: 0.3, head: -1, tempo: 0.92, smile: 0.6, late: 0.2 }, wear: { top: 0.8, leg: 0.9, topW: 0.6 } },
  chika: { move: { arm: 1.0, body: 0.95, tempo: 1.08, smile: 0.8 }, wear: { top: 0.7, leg: 0.8 } }, aki: { move: { arm: 0.85, body: 0.85, tempo: 1.0, smile: 0.7 }, wear: { top: 0.8, leg: 0.9 } },
  mio: { move: { arm: 1.05, body: 1.05, tempo: 1.12, smile: 0.9 }, wear: { top: 0.8, leg: 0.9 } }, saki: { move: { arm: 0.75, body: 0.8, tempo: 0.88 }, wear: { top: 0.9, leg: 1 } }, tomo: { move: { arm: 0.8, body: 0.85, tempo: 1.05, smile: 0.5 }, wear: { top: 0.7, leg: 0.6 } },
  shino: { move: { arm: 0.8, body: 0.9, tempo: 0.85, smile: 0.9 }, wear: { top: 1, leg: 0.8 } }, ritsu: { move: { arm: 0.6, body: 0.7, tempo: 0.86, smile: 0.4, late: 0.2 }, wear: { top: 0.8, leg: 0.9 } }, maki: { move: { arm: 0.95, body: 0.95, tempo: 0.98, smile: 0.8 }, wear: { top: 0.8, leg: 0.9 } } };
export const HAIR = { chika: 1.2, aki: 1.1, ren: 1.1, kaya: 1.1, saki: 1.2 };
export const GAIT3 = {
  taku: { rd: { sp: 2, ch: 1, arm: 6 }, len: 0.96, arm: 1.06, bounce: 0.96, twist: 0.92 }, sou: { rd: { ch: -1, el: 4 }, len: 1.03, knee: 1.05, arm: 0.92, bounce: 0.9, twist: 0.9 }, kai: { rd: { arm: 8 }, len: 0.97, arm: 1.12, bounce: 1.06, twist: 1.05 },
  nagi: { rd: { sp: 1, ch: 1, arm: 6 }, len: 0.96, arm: 1.12, bounce: 1.08, twist: 1.1 }, ren: { rd: { sp: 2, ch: 2, arm: 8 }, len: 0.95, knee: 0.97, bounce: 0.96, lean: 1 }, kaya: { rd: { sp: -1, ch: -2, el: 6 }, len: 1.03, knee: 1.04, arm: 0.9, bounce: 0.86, twist: 0.92 },
  chika: { rd: { sp: 2, arm: 6 }, len: 1.04, knee: 1.1, kick: 1.06, arm: 1.14, lean: 1 }, aki: { rd: { sp: 1 }, len: 1.0, bounce: 0.98 },
  mio: { rd: { arm: 4 }, len: 1.03, knee: 1.08, kick: 1.05, bounce: 1.15, arm: 1.08 }, saki: { rd: { sp: 1, ch: 1, arm: 5 }, len: 0.98, arm: 1.05, twist: 1.05 }, tomo: { rd: { sp: 3, ch: 2 }, len: 0.95, bounce: 0.94, lean: 1 }, shino: { rd: { ch: -1 }, len: 0.92, knee: 0.94, bounce: 0.86, arm: 0.9 }, ritsu: { rd: { ch: -2, arm: 4 }, len: 0.98, arm: 0.94, bounce: 0.92 }, maki: { rd: { sp: 2, ch: 2, arm: 4 }, len: 1.02, knee: 1.05, arm: 1.12, lean: 1 } };
export const BIKE3 = { chika: { cad: 1.05, sway: 1.05 }, aki: { cad: 1.0, sway: 0.9 }, taku: { cad: 0.96, sway: 0.75 }, sou: { cad: 1.04, sway: 0.9 }, kai: { cad: 0.93, sway: 1.05 }, nagi: { cad: 0.94, sway: 1.1 }, ren: { cad: 1.06, sway: 0.7 }, kaya: { cad: 1.02, sway: 0.9 }, mio: { sway: 1.1 }, saki: { cad: 0.92 }, tomo: { cad: 1.1, sway: 0.85 }, shino: { cad: 0.97, sway: 0.75 }, ritsu: { cad: 0.96, sway: 0.85 }, maki: { cad: 0.95, sway: 1.05 } }, SWIM3 = { chika: { kick: 1.08, rate: 1.04 }, aki: { kick: 1.0, side: -1 }, taku: { kick: 0.85, rate: 1.03 }, sou: { kick: 0.85, rate: 1.04, side: -1 }, kai: { kick: 1.1, glide: 0.05, breath: 3 }, nagi: { glide: 0.05, kick: 1.1, breath: 3 }, ren: { kick: 0.9, rate: 1.05 }, kaya: { kick: 0.85, rate: 1.04, side: -1 }, mio: { kick: 1.1, rate: 1.05 }, saki: { kick: 1.15, glide: 0.02 }, tomo: { kick: 0.88, rate: 1.05 }, shino: { kick: 0.8, glide: 0.03 }, ritsu: { kick: 0.85, glide: 0.05, breath: 3 }, maki: { kick: 0.95, side: -1 } };
// 立ち方（stand.js の Q と同じ形）
const FT = { pt: 0, tw: 0, pdrop: 0, hy: 0, pL: 0, pR: 0 };
const leg = (t, s, f) => ({ tL: [t, -1, 0.01], sL: [s, -1, -0.07], dL: [f, 0, 0.98], eL: [f, 0, 0.98], tR: [-t, -1, 0.01], sR: [-s, -1, -0.07], dR: [-f, 0, 0.98], eR: [-f, 0, 0.98] }); // 左右同じに開いた足
export const STAND = {
  // 男性：両手を腰に／右腕を頭の後ろへ／腕を体から少しはなす
  taku: { ...FT, sp: [0, 1, 0], ch: [0, 0.999, -0.03], hd: [0.04, 0.998, 0.04], tw: 0.05, hy: 0.08, aL: [0.72, -0.68, -0.14], fL: [-0.6, -0.66, 0.45], aR: [-0.34, -0.94, 0], fR: [-0.05, -0.96, 0.27], ...leg(0.13, 0.1, 0.26) },
  sou: { ...FT, sp: [-0.03, 0.999, 0], ch: [0.04, 0.999, -0.02], hd: [-0.05, 0.998, 0.05], pdrop: 0.05, hy: -0.06, aL: [0.27, -0.96, 0.02], fL: [0.04, -0.96, 0.28], aR: [-0.3, -0.92, 0.24], fR: [0.12, 0.52, 0.85], ...leg(0.09, 0.06, 0.2) },
  kai: { ...FT, sp: [0, 1, 0], ch: [0, 0.999, -0.05], hd: [0.03, 0.998, 0.03], tw: -0.04, hy: 0.08, aL: [0.4, -0.91, -0.08], fL: [0.16, -0.94, 0.3], aR: [-0.4, -0.91, -0.08], fR: [-0.16, -0.94, 0.3], ...leg(0.13, 0.1, 0.24) },
  // 右足に重さをのせ、胸を開いて、腕の力をぬく。顔は少し遠くを見る
  // ネセマ：右足に重さ。骨盤と肩のかたむきは逆。左足は外へ開く。HOLD は、かさを持つ時の右手
  nagi: { ...FT, sp: [0.05, 0.998, 0.02], ch: [-0.065, 0.996, -0.05], hd: [0.07, 0.996, 0.03], pdrop: -0.085, tw: 0.08, hy: -0.14, aL: [0.30, -0.945, -0.12], fL: [0.10, -0.95, 0.30], aR: [-0.27, -0.96, -0.06], fR: [-0.05, -0.965, 0.26], tR: [0.055, -0.998, 0], sR: [0.03, -0.998, -0.06], dR: [-0.28, 0, 0.96], eR: [-0.28, 0, 0.96], tL: [0.22, -0.95, 0.20], sL: [0.06, -0.985, -0.14], dL: [0.62, 0, 0.78], eL: [0.62, 0, 0.78] },
  // 片足に重さをかけて、左手を腰に
  ren: { ...FT, sp: [-0.04, 0.999, 0], ch: [0.05, 0.998, -0.02], hd: [0.08, 0.995, 0.04], pdrop: 0.07, tw: -0.08, hy: 0.05, aL: [0.74, -0.66, -0.12], fL: [-0.62, -0.64, 0.45], aR: [-0.36, -0.93, 0.02], fR: [-0.12, -0.96, 0.25], tL: [0.2, -0.97, 0.13], sL: [0.12, -0.98, -0.14], dL: [0.42, 0, 0.91], eL: [0.42, 0, 0.91], tR: [-0.03, -1, 0], sR: [-0.02, -0.998, -0.06], dR: [-0.14, 0, 0.99], eR: [-0.14, 0, 0.99] },
  // 走る前に、右腕を頭の後ろへのばす
  kaya: { ...FT, sp: [0.03, 0.999, 0], ch: [0.08, 0.996, 0], hd: [0.05, 0.998, 0.05], tw: 0.05, hy: 0.12, aL: [0.24, -0.97, 0.02], fL: [0.08, -0.97, 0.23], aR: [-0.36, 0.92, 0.14], fR: [0.62, -0.42, -0.66], tL: [0.09, -0.995, 0.03], sL: [0.05, -0.996, -0.08], dL: [0.2, 0, 0.98], eL: [0.2, 0, 0.98], tR: [-0.09, -0.995, 0.02], sR: [-0.06, -0.996, -0.07], dR: [-0.2, 0, 0.98], eR: [-0.2, 0, 0.98] },
  // かかとを上げて、いつでもとべる。両手は後ろ
  chika: { ...FT, sp: [0.04, 0.999, 0], ch: [-0.05, 0.998, -0.02], hd: [-0.06, 0.997, 0.05], pdrop: -0.07, tw: 0.06, hy: -0.04, aR: [-0.74, -0.66, -0.12], fR: [0.62, -0.64, 0.45], aL: [0.26, -0.965, 0], fL: [0.05, -0.96, 0.27], tR: [-0.2, -0.97, 0.13], sR: [-0.12, -0.98, -0.14], dR: [-0.42, 0, 0.91], eR: [-0.42, 0, 0.91], tL: [0.03, -1, 0], sL: [0.02, -0.998, -0.06], dL: [0.14, 0, 0.99], eL: [0.14, 0, 0.99] },
  // 平均の体で、力をぬいて立つ
  aki: { ...FT, sp: [0, 1, 0], ch: [0.02, 0.999, -0.02], hd: [0.05, 0.998, 0.04], hy: 0.06, aL: [0.27, -0.96, 0.04], fL: [0.03, -0.95, 0.3], aR: [-0.27, -0.96, 0.02], fR: [-0.04, -0.95, 0.3], ...leg(0.09, 0.06, 0.2) },
  mio: { ...FT, sp: [0, 0.998, 0.05], ch: [0, 0.999, -0.04], hd: [-0.05, 0.998, 0.02], hy: -0.08, aL: [0.4, -0.86, -0.32], fL: [-0.3, -0.92, -0.24], aR: [-0.4, -0.86, -0.32], fR: [0.3, -0.92, -0.24], ...leg(0.07, 0.04, 0.12), tR: [-0.1, -0.985, 0.14], sR: [-0.06, -0.97, -0.24], pR: 0 },
  // まっすぐ立ち、右腕を曲げて時計を見る
  saki: { ...FT, sp: [0, 1, 0], ch: [0, 0.999, -0.04], hd: [0.02, 0.999, 0.02], hy: 0.06, aL: [0.28, -0.95, 0], fL: [0.06, -0.96, 0.27], aR: [-0.3, -0.92, 0.24], fR: [0.45, 0.3, 0.84], ...leg(0.1, 0.07, 0.2) },
  // 両手を腰に
  tomo: { ...FT, sp: [0, 1, 0], ch: [0, 0.999, -0.03], hd: [0.06, 0.996, 0.06], tw: 0.06, hy: 0.1, aL: [0.74, -0.66, -0.14], fL: [-0.62, -0.64, 0.45], aR: [-0.74, -0.66, -0.14], fR: [0.62, -0.64, 0.45], ...leg(0.08, 0.05, 0.22) },
  // 右手を小さく上げて、あいさつ
  shino: { ...FT, sp: [0.03, 0.999, 0], ch: [-0.03, 0.999, 0], hd: [-0.09, 0.994, 0.04], pdrop: -0.05, hy: -0.06, aL: [0.24, -0.97, 0.03], fL: [0.02, -0.96, 0.27], aR: [-0.36, -0.92, 0.12], fR: [-0.26, 0.86, 0.44], ...leg(0.05, 0.03, 0.16) },
  // 泳ぐ前に、両腕を頭の上へのばす
  ritsu: { ...FT, sp: [0, 1, 0], ch: [0, 0.997, -0.07], hd: [0, 0.998, 0.05], aL: [0.42, 0.9, -0.02], fL: [-0.66, 0.74, -0.06], aR: [-0.42, 0.9, -0.02], fR: [0.66, 0.74, -0.06], ...leg(0.08, 0.05, 0.16) },
  // 足を開いて、右手を腰に
  maki: { ...FT, sp: [0.03, 0.999, 0], ch: [-0.04, 0.998, -0.04], hd: [-0.05, 0.998, 0.03], pdrop: -0.05, tw: 0.08, hy: -0.04, aL: [0.3, -0.95, 0], fL: [0.06, -0.95, 0.3], aR: [-0.74, -0.66, -0.12], fR: [0.62, -0.64, 0.45], ...leg(0.14, 0.11, 0.26) } };
// 頭の大きさ（焼く時の who-new.js・asa.js の head と同じ。9人は 0.9 とみなす）。目のまわりの場所を出すのに使う
export const HOLD = { nagi: { aR: [-0.36, -0.93, 0.02], fR: [-0.12, -0.52, 0.85] } }; // 物を手に持って立つ時の腕（STAND に重ねる）
export const HEAD = { asa: 0.875, chika: 0.87, aki: 0.88, taku: 0.89, sou: 0.88, kai: 0.89, nagi: 0.85, ren: 0.845, kaya: 0.85, mio: 0.88, saki: 0.875, tomo: 0.865, shino: 0.88, ritsu: 0.87, maki: 0.875 };
