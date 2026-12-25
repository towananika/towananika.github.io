// 9人のくせ。走り（GAIT）は光の駅伝のレース（play/light/run/view.js の GAIT）と同じ数。こぐ・泳ぐは、そのくせに合わせて Claude が決めた仮の数
// 走りの数の意味は stride.js の STYLE、こぐは bike.js の STYLE、泳ぐは swim.js の STYLE
export const GAIT = {
  coco: { rd: { sp: -4, ch: -5, hd: -4, Y: 0.012 }, bounce: 1.12, arm: 1.08, len: 0.95, out: 0.03 }, sora: { rd: { sp: -6, ch: -7, hd: -7, arm: -16, el: -10, Y: 0.02 }, bounce: 0.9, arm: 0.88, head: 2, twist: 0.9 }, yuna: { rd: { arm: -8, el: 6 }, knee: 1.03, elbow: -4, arm: 0.95, bounce: 0.92 },
  rina: { rd: { sp: 2, ch: 3, hd: -5, arm: 6 }, knee: 1.07, kick: 1.05, arm: 1.12, lean: 1.5 }, toki: { rd: { sp: 4, ch: 4, hd: 5, arm: 8, Y: -0.015 }, len: 0.94, arm: 1.1, lean: 2 }, mata: { rd: { sp: 1, ch: 2, hd: 3, el: 4 }, knee: 0.97, elbow: 5 },
  biri: { rd: { sp: 3, ch: 4, arm: 4, Y: -0.02 }, out: 0.05, arm: 1.12, bounce: 1.1 }, kagami: { rd: { sp: -2, ch: -3, hd: 7, arm: -5 }, twist: 0.85, elbow: 3, arm: 0.92 }, sumi: { rd: { sp: -4, ch: -4, hd: 9, arm: -11, el: 4, Y: 0.008 }, len: 0.98, arm: 0.94, bounce: 0.94, out: -0.02 },
};
export const BIKE = { coco: { cad: 1.06, sway: 1.15 }, sora: { cad: 0.94, sway: 0.8, head: 2 }, yuna: { sway: 0.85 }, rina: { sway: 1.1 }, toki: { cad: 1.05, head: 2 }, mata: { cad: 0.96, head: 2 }, biri: { cad: 1.04, sway: 1.1 }, kagami: { cad: 0.96, sway: 0.9, head: 3 }, sumi: { cad: 0.97, sway: 0.75, head: 3 } };
export const SWIM = { coco: { kick: 1.1 }, sora: { kick: 0.88, glide: 0.03, breath: 3 }, yuna: { glide: 0.02, breath: 3 }, rina: { kick: 1.05 }, toki: { rate: 1.05, side: -1 }, mata: { kick: 0.95 }, biri: { kick: 1.08 }, kagami: { roll: 0.95, side: -1 }, sumi: { kick: 0.9, glide: 0.02, breath: 3 } };
