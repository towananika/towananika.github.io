// 新しいキャラの体と動きのくせ。長さと量の意味は body.js・people.js、くせの意味は style.js と同じ。どれも Claude の案（仮）
export const BONES3 = { // 骨の長さ
  nagi: { H: 171, leg: 0.985, shin: 1.0, tor: 1.04, arm: 1.05, sh: 1.15, nk: 1.03 }, ren: { H: 160, leg: 0.985, shin: 0.985, tor: 1.0, arm: 0.98, sh: 1.0, nk: 1.02 }, kaya: { H: 166, leg: 1.045, shin: 1.045, tor: 0.965, arm: 1.02, sh: 0.95, nk: 1.07 } };
export const FLESH = { // 骨の太さ・筋肉・脂肪
  nagi: { frame: 1.02, muU: 1.5, muL: 1.02, fat: 1.08, low: -0.1 }, ren: { frame: 1.0, muU: 0.98, muL: 1.62, fat: 0.95, low: 0.25 }, kaya: { frame: 0.98, muU: 0.84, muL: 0.98, fat: 0.5, low: 0.1 } };
export const MOVE = { nagi: { move: { arm: 0.8, body: 0.9, head: -1, tempo: 0.9, smile: 0.8 }, wear: { top: 0.9, leg: 1 } }, ren: { move: { arm: 0.9, body: 0.9, head: 0, tempo: 1.04 }, wear: { top: 0.7, leg: 0.6 } }, kaya: { move: { arm: 0.7, body: 0.7, head: -1, tempo: 0.92, smile: 0.6, late: 0.2 }, wear: { top: 0.8, leg: 0.9, topW: 0.6 } } };
export const HAIR = { ren: 1.1, kaya: 1.1 }, LAUGH = { nagi: 0.4, ren: 0.5, kaya: 0.15 };
export const GAIT3 = { nagi: { rd: { sp: 1, ch: 1, arm: 6 }, len: 0.96, arm: 1.12, bounce: 1.08, twist: 1.1 }, ren: { rd: { sp: 2, ch: 2 }, len: 0.95, knee: 0.97, bounce: 0.96, lean: 1 }, kaya: { rd: { sp: -1, ch: -2, el: 6 }, len: 1.03, knee: 1.04, arm: 0.9, bounce: 0.86, twist: 0.92 } };
export const BIKE3 = { nagi: { cad: 0.94, sway: 1.1 }, ren: { cad: 1.06, sway: 0.7 }, kaya: { cad: 1.02, sway: 0.9 } }, SWIM3 = { nagi: { glide: 0.05, kick: 1.1, breath: 3 }, ren: { kick: 0.9, rate: 1.05 }, kaya: { kick: 0.85, rate: 1.04, side: -1 } };
// 立ち方（stand.js の Q と同じ形）
const FT = { pt: 0, tw: 0, pdrop: 0, hy: 0, pL: 0, pR: 0 };
export const STAND = {
  // 足を肩はばに開き、胸を開いて、腕は体から少しはなす
  nagi: { ...FT, sp: [0, 1, 0], ch: [0, 0.999, -0.045], hd: [0.03, 0.998, 0.03], tw: 0.04, hy: 0.1, aL: [0.34, -0.93, -0.1], fL: [0.12, -0.95, 0.28], aR: [-0.34, -0.93, -0.1], fR: [-0.12, -0.95, 0.28], tL: [0.13, -0.99, 0.01], sL: [0.1, -0.99, -0.06], dL: [0.24, 0, 0.97], eL: [0.24, 0, 0.97], tR: [-0.13, -0.99, 0.01], sR: [-0.1, -0.99, -0.06], dR: [-0.24, 0, 0.97], eR: [-0.24, 0, 0.97] },
  // 片足に重さをかけて、左手を腰に
  ren: { ...FT, sp: [-0.04, 0.999, 0], ch: [0.05, 0.998, -0.02], hd: [0.08, 0.995, 0.04], pdrop: 0.07, tw: -0.08, hy: 0.05, aL: [0.74, -0.66, -0.12], fL: [-0.62, -0.64, 0.45], aR: [-0.24, -0.97, 0], fR: [-0.02, -0.96, 0.27], tL: [0.2, -0.97, 0.13], sL: [0.12, -0.98, -0.14], dL: [0.42, 0, 0.91], eL: [0.42, 0, 0.91], tR: [-0.03, -1, 0], sR: [-0.02, -0.998, -0.06], dR: [-0.14, 0, 0.99], eR: [-0.14, 0, 0.99] },
  // 走る前に、右腕を頭の後ろへのばす
  kaya: { ...FT, sp: [0.03, 0.999, 0], ch: [0.08, 0.996, 0], hd: [0.05, 0.998, 0.05], tw: 0.05, hy: 0.12, aL: [0.24, -0.97, 0.02], fL: [0.08, -0.97, 0.23], aR: [-0.36, 0.92, 0.14], fR: [0.62, -0.42, -0.66], tL: [0.09, -0.995, 0.03], sL: [0.05, -0.996, -0.08], dL: [0.2, 0, 0.98], eL: [0.2, 0, 0.98], tR: [-0.09, -0.995, 0.02], sR: [-0.06, -0.996, -0.07], dR: [-0.2, 0, 0.98], eR: [-0.2, 0, 0.98] } };
// 頭の大きさ（焼く時の who-new.js・asa.js の head と同じ。9人は 0.9 とみなす）。目のまわりの場所を出すのに使う
export const HEAD = { asa: 0.875, nagi: 0.85, ren: 0.86, kaya: 0.85 };
