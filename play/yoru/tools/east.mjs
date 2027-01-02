// 新しいキャラの体と色が、東アジアの若い大人の実測の幅に入っているかを見る。使い方：node tools/east.mjs（外れたら終了コード1）
// 体：身長・体重・ひざ・腰・肩の高さ、腕の長さ。同じ身長の平均とくらべて、標準偏差の2.2倍までをよいとする。色：髪は黒〜こげ茶、目は茶、肌は ITA°（東アジアの人の実測の平均は 40〜42°、標準偏差 5.5〜5.8。PMID 25573440）で見る
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { STAT } from '../src/motion/east.js';
import { BONES3, FLESH, sexOf } from '../src/motion/people-new.js';
const rq = createRequire(import.meta.url), BODY = rq('../src/motion/body.js'), J = { hip: 0.868, knee: 0.515, ank: 0.101, sho: 1.274, neck: 1.313, head: 1.386, ua: 0.219, fa: 0.215 }, SOLE = 0.012;
const lab = (h) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92; }), f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const look = fs.readFileSync(new URL('../src/who-new.js', import.meta.url), 'utf8'); let bad = 0;
const say = (id, n, z, v) => { const ok = Math.abs(z) <= 2.2; if (!ok) { bad++; console.log('  NG', id, n, v, 'z', z.toFixed(1)); } return `${n} ${v}(${z >= 0 ? '+' : ''}${z.toFixed(1)})`; };
for (const id in BONES3) {
  const P = BONES3[id], sex = sexOf(id), S = STAT[sex], H = P.H / 100, r = H / S.ref, hd = Math.pow(P.H / 159, 0.35); // 高さの式は光の駅伝の people.js の scales と同じ
  const u = (H - hd * (1.59 - J.head) - J.ank * hd) / ((J.knee - J.ank) * P.leg * P.shin + (J.hip - J.knee) * P.leg + (J.neck - J.hip) * P.tor + (J.head - J.neck) * P.nk);
  const knee = J.ank * hd + (J.knee - J.ank) * P.leg * P.shin * u, hip = knee + (J.hip - J.knee) * P.leg * u, sho = hip + (J.sho - J.hip) * P.tor * u, arm = (J.ua + J.fa) * P.arm * u + 0.022, w = BODY.body({ ...P, ...FLESH[id] });
  const z = (k, v) => (v - S[k][0] * r) / (S[k][1]), out = [say(id, '身長', (H - S.H[0]) / S.H[1], P.H), say(id, '体重', (w.mass - S.kg[0] * Math.pow(H / S.H[0], 2)) / S.kg[1], w.mass.toFixed(1)), say(id, 'ひざ', z('knee', knee - SOLE), (knee / H).toFixed(3)), say(id, '腰', z('hip', hip - SOLE), (hip / H).toFixed(3)), say(id, '肩', z('shoulder', sho + 0.03 * r - SOLE), (sho / H).toFixed(3)), say(id, '腕', z('arm', arm), arm.toFixed(3))];
  if (!look.includes(`\n  ${id}: {`)) { console.log(id, out.join(' '), `BMI ${w.bmi.toFixed(1)} 脂肪${(w.fat * 100).toFixed(0)}% 筋肉${(w.muscle * 100).toFixed(0)}% （絵はまだ）`); continue; }
  const s = look.slice(look.indexOf(`\n  ${id}: {`)), tone = /skin\(([\d.]+), ([\d.]+), ([\d.]+)/.exec(s).slice(1).map(Number), eye = /eye\('(#\w+)', '(#\w+)'/.exec(s), hair = /hue\('(#\w+)', '(#\w+)'/.exec(s), [L, , b] = tone, ita = Math.atan2(L - 50, b) * 180 / Math.PI;
  const [hl, ha, hb] = hair ? lab(hair[1]) : [99, 0, 0], e = eye ? lab(eye[2]) : [0, 0, 0]; if (hl > 32 || hb < -5 || Math.hypot(ha, hb) > 22) { bad++; console.log('  NG', id, '髪', hair && hair[1], hl.toFixed(0)); } if (!(e[1] > 0 && e[2] > 3)) { bad++; console.log('  NG', id, '目', eye && eye[2]); } if (ita < 28 || ita > 56) { bad++; console.log('  NG', id, '肌', tone, ita.toFixed(0)); }
  console.log(id, out.join(' '), `BMI ${w.bmi.toFixed(1)} 脂肪${(w.fat * 100).toFixed(0)}% 筋肉${(w.muscle * 100).toFixed(0)}% 肌ITA ${ita.toFixed(0)}° 髪L ${hl.toFixed(0)}`);
}
console.log(bad ? `NG ${bad}` : '全部、実測の幅の中'); process.exit(bad ? 1 : 0);
