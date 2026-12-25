// 体型のしくみ：骨・筋肉・脂肪の量から、体の太さ・重さ・重心・脚の力が決まる。見た目だけを拡大縮小しない（2026-12-25 本人「キャラの体型の多様化は、現実の人間同様の仕組みを持つ」）
// 1. 骨：身長と、脚・すね・胴・腕・首の長さ、肩はば（光の駅伝の people.js の表と同じ数）。frame＝骨の太さ
// 2. 筋肉と脂肪：muU 上半身の筋肉、muL 下半身の筋肉、fat 脂肪の量、low 脂肪のつく所（＋は腰と脚、−はおなかと腕）。どれも、もとの体を1（low は0）とした量
// 3. 部位ごとに、輪切りの面積＝骨＋筋肉＋脂肪（＋内臓）。太さは面積の平方根。重さは、面積×長さ×それぞれの密度
// 数字のもと：部位の重さと重心の割合＝女性の実測（de Leva 1996）。もも の筋肉2911cm³・脂肪2.91kg＝22歳の女性18人（Maden-Wilkinson ほか 2013）。ほかの部位の、骨・筋肉・脂肪の割合は目安（仮）
// 画面なし・node でも動く
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const DEN = { bone: 1.4, mus: 1.06, fat: 0.92, org: 1.0 }; // 密度（g/cm³）
  // もとの体（159cm、体脂肪およそ25%）の、輪切りの割合 [骨, 筋肉, 脂肪, 内臓など]
  const CUT = { ch: [0.08, 0.32, 0.20, 0.40], wa: [0.05, 0.27, 0.30, 0.38], hi: [0.13, 0.43, 0.34, 0.10], gT: [0.05, 0.56, 0.39, 0], gC: [0.13, 0.65, 0.22, 0], gA: [0.08, 0.55, 0.37, 0], gF: [0.16, 0.64, 0.20, 0] };
  // 脂肪のつく所（low）が、どの部位にどれだけ効くか。筋肉は、上半身と下半身
  const LOW = { ch: -0.5, wa: -0.6, hi: 0.7, gT: 0.8, gC: 0.4, gA: -0.4, gF: -0.3 }, UP = { ch: 1, wa: 1, hi: 0, gT: 0, gC: 0, gA: 1, gF: 1 };
  const BASE = { frame: 1, muU: 1, muL: 1, fat: 1, low: 0 }, M0 = 51.5, H0 = 159; // もとの体の重さ（kg、BMI 20.4）
  const part = (b, k) => { const c = CUT[k], f = b.frame * b.frame, m = UP[k] ? b.muU : b.muL, a = Math.max(0.25, b.fat * (1 + b.low * LOW[k])); return [c[0] * f, c[1] * m, c[2] * a, c[3] * (0.75 + 0.25 * f)]; };
  const sum = (a) => a.reduce((x, y) => x + y, 0), wt = (p) => p[0] * DEN.bone + p[1] * DEN.mus + p[2] * DEN.fat + p[3] * DEN.org;
  const girths = (b) => { b = Object.assign({}, BASE, b); const o = {}; for (const k in CUT) o[k] = Math.sqrt(sum(part(b, k)) / sum(CUT[k])) * (k === 'hi' ? b.pel || 1 : 1); return o; }; // pel＝骨盤のはば（男性は女性よりせまい）
  // 部位の重さ：[もとの体での割合（%）, 太さを決める所, 長さを決める所, 重心の場所（体の上の端から、部位の長さの何割か）]
  const SEG = { head: [6.68, null, 'nk'], trunk: [42.57, 'ch wa hi', 'tor'], upperArm: [2.55 * 2, 'gA', 'arm'], foreArm: [1.38 * 2, 'gF', 'arm'], hand: [0.56 * 2, null, 'arm'], thigh: [14.78 * 2, 'gT', 'leg'], shank: [4.81 * 2, 'gC', 'shin'], foot: [1.29 * 2, null, 'leg'] };
  // sex を書いた体は、日本の若い運動選手の実測を使う（阿江・湯・横井 1992、男215人・女80人）。COM は 胴・上腕・前腕・もも・すね の重心
  const PCT = { m: { head: 6.9, trunk: 48.9, upperArm: 5.4, foreArm: 3.2, hand: 1.2, thigh: 22.0, shank: 10.2, foot: 2.2 }, f: { head: 7.5, trunk: 45.7, upperArm: 5.2, foreArm: 3.0, hand: 1.2, thigh: 24.6, shank: 10.6, foot: 2.2 } }, COM = { m: [0.493, 0.529, 0.415, 0.475, 0.406], f: [0.506, 0.523, 0.423, 0.458, 0.41] }, COM0 = [0.4151, 0.5754, 0.4559, 0.3612, 0.4416];
  // b＝{ H, leg, shin, tor, arm, sh, nk, frame, muU, muL, fat, low } → 重さ・重心・力
  function weigh(b) {
    b = Object.assign({ H: H0, leg: 1, shin: 1, tor: 1, arm: 1, sh: 1, nk: 1 }, BASE, b); const u = b.H / H0, len = { nk: 1, tor: b.tor, arm: b.arm, leg: b.leg, shin: b.leg * b.shin }, parts = {}, tis = [0, 0, 0, 0]; let mass = 0, leg = 0;
    const own = PCT[b.sex], cm = COM[b.sex] || COM0; for (const n in SEG) { const [p0, ks, l] = SEG[n], pc = own ? own[n] : p0, K = ks ? ks.split(' ') : null, now = K ? K.map((k) => part(b, k)) : [[0.15, 0.25, 0.12, 0.48]], was = K ? K.map((k) => CUT[k]) : now, w0 = sum(was.map(wt)), size = (n === 'head' ? Math.pow(u, 1.05) : u * u * u) * len[l] * (n === 'trunk' ? 0.6 + 0.4 * b.sh : 1), m = M0 * pc / 100 * size * sum(now.map(wt)) / w0; parts[n] = m; mass += m; [DEN.bone, DEN.mus, DEN.fat, DEN.org].forEach((d, i) => { const t = M0 * pc / 100 * size * sum(now.map((p) => p[i])) * d / w0; tis[i] += t; if (i === 1 && (n === 'thigh' || n === 'shank')) leg += t; }); }
    // 立った時の重心の高さ：部位の重心（もとの体で、足もとから m）を、骨の長さに合わせて動かす
    const th = 0.353 * b.leg, sh = 0.415 * b.leg * b.shin, an = 0.101, tr = 0.47 * b.tor, k = (b.H / 100) / (1.59 + (th + sh - 0.768) + (tr - 0.47)), hip = (an + sh + th) * k, top = hip + tr * k, Y = { head: top + 0.17 * k, trunk: top - cm[0] * (tr + 0.03) * k, upperArm: top - (0.05 + cm[1] * 0.22 * b.arm) * k, foreArm: top - (0.05 + 0.22 * b.arm + cm[2] * 0.215 * b.arm) * k, hand: top - (0.05 + 0.435 * b.arm + 0.05) * k, thigh: hip - cm[3] * th * k, shank: (an + sh * (1 - cm[4])) * k, foot: 0.04 }; let c = 0; for (const n in parts) c += parts[n] * Y[n];
    const force = leg / (0.55 * u); // 脚の筋肉の太さ（重さ÷長さ）が、出せる力
    return { mass, height: b.H / 100, bmi: mass / Math.pow(b.H / 100, 2), com: c / mass, leg: hip, radius: 0.19 * u * b.sh, fat: tis[2] / mass, muscle: tis[1] / mass, power: force / mass, parts, tissue: { bone: tis[0], muscle: tis[1], fat: tis[2], other: tis[3] } };
  }
  const P0 = weigh({}).power, body = (b) => { const w = weigh(b); w.power /= P0; return w; };
  // 9人の、骨のほかの量。太さが、光の駅伝の体（people.js の body）にいちばん近くなるように、tools/body-fit.js でさがした
  const MADE = {
    rina: {frame:1.01,muU:1.01,muL:1.09,fat:0.92,low:-0.15}, // 161cm 53.6kg BMI 20.7 脂肪23% 筋肉48% 重心58.4% 力1.08
    yuna: {frame:0.98,muU:1.16,muL:1.11,fat:0.66,low:0.01}, // 173cm 64.5kg BMI 21.6 脂肪18% 筋肉53% 重心58.4% 力1.10
    coco: {frame:0.93,muU:1.12,muL:1.49,fat:1.81,low:-0.21}, // 149cm 55.6kg BMI 25.0 脂肪33% 筋肉46% 重心57.5% 力1.15
    sora: {frame:1.03,muU:0.81,muL:0.74,fat:0.63,low:0.37}, // 167cm 49.5kg BMI 17.7 脂肪23% 筋肉43% 重心58.8% 力0.88
    toki: {frame:0.92,muU:1.5,muL:1.12,fat:1.27,low:-0.18}, // 163cm 64.1kg BMI 24.1 脂肪27% 筋肉49% 重心59.2% 力0.94
    mata: {frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-0.18}, // 157cm 62.2kg BMI 25.2 脂肪36% 筋肉40% 重心58.2% 力0.90
    kagami: {frame:0.97,muU:1.22,muL:1,fat:1.51,low:-0.13}, // 170cm 73.7kg BMI 25.5 脂肪33% 筋肉42% 重心58.8% 力0.77
    biri: {frame:0.96,muU:1.1,muL:1.6,fat:1.13,low:0.15}, // 153cm 55.6kg BMI 23.8 脂肪25% 筋肉52% 重心56.7% 力1.34
    sumi: {frame:1.03,muU:0.84,muL:0.83,fat:0.75,low:0.37}, // 158cm 45.8kg BMI 18.3 脂肪25% 筋肉43% 重心58.8% 力0.97
  };
  root.TriBody = { CUT, BASE, girths, body, MADE, DEN };
  if (node) module.exports = root.TriBody;
})(typeof window !== 'undefined' ? window : globalThis);
