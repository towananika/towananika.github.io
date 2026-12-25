// 化粧品と手入れ（2026-12-25 本人「化粧品全般追加　美容効果など」）。品物は全部、ゲームの中の架空の物。塗りは toon.js の FRAG が、ここで決めた数だけで描く
// 決まり（Claude の案）：肌を白くする・若くする・体型を変える効果は作らない。色は、どの肌でも、その肌の明るさに合わせて出る。全員大人の化粧
import * as T from 'three';
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

// 種類ごとの品物。k＝こさ
export const COSME = {
  base: { n: '下地と粉', of: {
    veil: { n: 'しずくの下地', say: '赤みのむらをならし、少しつやを足す', even: 0.55, dew: 0.35 },
    cloud: { n: '雲の粉', say: 'てかりをおさえて、さらさらに', even: 0.7, matte: 0.9 },
    pearl: { n: '水玉クッション', say: 'むらをならして、ぬれたようなつやに', even: 0.85, dew: 1 },
    shade: { n: '木かげの粉', say: 'ほおの下と鼻の横に、うすい影を足す', even: 0.4, matte: 0.3, con: 0.9 } } },
  cheek: { n: 'ほお紅', of: {
    coral: { n: 'さんご', say: 'ほおの真ん中に、丸く', c: '#f07c66', k: 0.5, at: [0.046, 0, 0.015, 0.0085], tilt: 0 },
    rose: { n: 'ばら', say: 'ほお骨にそって、ななめ上へ', c: '#dd6a78', k: 0.52, at: [0.052, 0.003, 0.02, 0.007], tilt: 0.5 },
    sunny: { n: '日だまり', say: '鼻の上まで、横に広く', c: '#ee8a5a', k: 0.46, at: [0.042, 0.004, 0.02, 0.0075], tilt: 0.05, nose: 0.6 },
    plum: { n: 'すもも', say: '濃い肌にもはっきり出る、赤むらさき', c: '#c04a68', k: 0.55, at: [0.05, 0.002, 0.018, 0.008], tilt: 0.35 } } },
  lid: { n: 'アイシャドウ', of: {
    sand: { n: '砂浜', say: '肌になじむ、うすい茶', c: '#c89272', k: 0.6, out: ['#9a644a', 0.45], under: ['#e0a88c', 0.3] },
    dusk: { n: '夕やけ', say: 'だいだいから、目じりの赤茶へ', c: '#e0824c', k: 0.75, out: ['#9c3f34', 0.75], under: ['#e08a5c', 0.45] },
    rain: { n: '雨上がり', say: '水色に、細かい光', c: '#6cb6c8', k: 0.75, out: ['#2f6f8c', 0.65], under: ['#9fd4dc', 0.4], spark: 0.5 },
    violet: { n: 'すみれ', say: 'うすむらさきに、目じりだけ濃く', c: '#a98ac8', k: 0.7, out: ['#6a4a8c', 0.65], under: ['#c8a8d8', 0.35], spark: 0.25 },
    smoke: { n: '夜道', say: '灰みの茶を、目のまわり全体に', c: '#6a5048', k: 0.85, out: ['#33262a', 0.85], under: ['#6a5048', 0.6] },
    lamp: { n: '灯の金', say: '金の粒が、向きを変えると光る', c: '#d8a050', k: 0.7, out: ['#8a5530', 0.6], under: ['#f0cc80', 0.45], spark: 1 } } },
  line: { n: 'アイライン', of: {
    ink: { n: 'すみ', say: '黒の線を、目じりで少しはね上げる', c: '#120c10', k: 0.9, wing: 0.5, low: 0.25 },
    wing: { n: 'つばめ', say: '黒の線を、長くはね上げる', c: '#0e0a0e', k: 1, wing: 1.25, low: 0.45 },
    tea: { n: 'こげ茶', say: 'やわらかい茶の線。目じりは下げぎみ', c: '#4a2a1e', k: 0.95, wing: 0.25, low: 0.35 },
    navy: { n: '夜の紺', say: '近くで見ると青い線', c: '#152052', k: 1, wing: 0.7, low: 0.5 },
    wine: { n: 'ぶどう酒', say: '赤むらさきの線を、下まぶたにも', c: '#4e1428', k: 1, wing: 0.6, low: 0.8 } } },
  lash: { n: 'まつげ', of: {
    soft: { n: '細いくし', say: '1本ずつ、短くとかす', len: 0.55 },
    long: { n: '長いくし', say: '目じりへ向かって長く', len: 1 },
    both: { n: '上下のくし', say: '下のまつげも、はっきり', len: 0.95, low: 1 } } },
  brow: { n: 'まゆ', of: {
    ash: { n: '灰茶', say: '赤みをおさえた茶', c: '#5c5048', k: 0.85 },
    warm: { n: '明るい茶', say: '髪より少し明るく', c: '#8a5c3c', k: 0.85 },
    black: { n: 'すみ色', say: 'はっきり濃く', c: '#1c1718', k: 0.9 },
    red: { n: 'れんが', say: '赤みの茶', c: '#7c3a2e', k: 0.85 } } },
  lip: { n: '口紅とつや', of: {
    beige: { n: '木の実', say: '落ち着いた、うすい茶', c: '#c07a66', k: 0.75, gloss: 0.7 },
    vermil: { n: '朱', say: 'はっきりした朱色', c: '#dc3c28', k: 0.95, gloss: 0.8 },
    berry: { n: 'にじむ実', say: '内がわほど濃い、赤むらさき', c: '#b02448', k: 0.95, gloss: 0.9, grad: 1 },
    brick: { n: 'れんが', say: 'つやのない、深い赤茶', c: '#96382c', k: 1, gloss: 0, matte: 1 },
    water: { n: '水のつや', say: '色はそのまま、つやだけ', c: '#e08f86', k: 0.45, gloss: 2.6 },
    peach: { n: '桃のつや', say: '細かい光の入った桃色', c: '#ee7f74', k: 0.75, gloss: 2, spark: 0.8 } } },
  glow: { n: '光の粉', of: {
    pearl: { n: '真珠', say: 'ほお骨と鼻すじに、白い光', c: '#fff4ee', k: 0.6 },
    honey: { n: 'はちみつ', say: '金色の光', c: '#ffd890', k: 0.65, spark: 0.3 },
    shell: { n: '桜貝', say: '桃色の光に、細かい粒', c: '#ffc4c8', k: 0.65, spark: 0.7 } } },
  // 爪は、手の形を作り直してからぬる（いまの手には爪の面がない）。wait が付いている間は、選ぶ所に出さない
  nail: { n: '爪の色', wait: true, of: {
    clear: { n: '透明', say: 'つやだけ', c: '#f6c8bc', k: 0.45 },
    vermil: { n: '朱', say: '1色で、はっきり', c: '#d8362a', k: 1 },
    rain: { n: '雨のしずく', say: '先へ行くほど、青く', c: '#cfe8ec', c2: '#2f86a4', k: 1, style: 2 },
    moon: { n: '三日月', say: '先だけ白く', c: '#f2c0b2', c2: '#ffffff', k: 0.9, style: 1 },
    night: { n: '夜の町', say: '紺に、灯のような粒', c: '#1c2650', c2: '#ffd070', k: 1, style: 3 },
    tea: { n: 'ミルク茶', say: 'やわらかい茶', c: '#b98468', k: 1 } } },
};
// ひとそろい
export const SETS = {
  none: { n: '素顔', say: '何もつけない', of: {} },
  morning: { n: '朝の町', say: 'なじむ色だけで、手早く', of: { base: 'veil', cheek: 'coral', lid: 'sand', line: 'tea', lash: 'soft', brow: 'ash', lip: 'beige', nail: 'clear' } },
  after: { n: '雨上がり', say: '水色のまぶたと、ぬれたつや', of: { base: 'pearl', cheek: 'rose', lid: 'rain', line: 'navy', lash: 'long', lip: 'peach', glow: 'pearl', nail: 'rain' } },
  sunset: { n: '夕やけ', say: 'だいだいと朱を、広く', of: { base: 'veil', cheek: 'sunny', lid: 'dusk', line: 'tea', lash: 'both', brow: 'warm', lip: 'vermil', glow: 'honey', nail: 'vermil' } },
  night: { n: '灯の夜', say: '夜道の目もとに、金の光', of: { base: 'shade', cheek: 'plum', lid: 'smoke', line: 'wing', lash: 'both', brow: 'black', lip: 'brick', glow: 'honey', nail: 'night' } },
};

// 手入れ。moist うるおい、blood 血色、eye くま、hair 髪のつや、lip くちびる、guard 日焼けのしにくさ。half＝効き目が半分になる時間
export const CARE = {
  lotion: { n: 'しずくの化粧水', say: '肌にうるおい。朝から夕方まで', moist: 1.0, eye: 0.1, half: 6 },
  cream: { n: '夜のクリーム', say: 'しっとりしたつやが、長くつづく', moist: 1.15, blood: 0.25, eye: 0.15, half: 14 },
  sun: { n: 'ひなたの日焼け止め', say: '日なたにいても、赤くなりにくい', guard: 0.88, moist: 0.2, half: 4 },
  pack: { n: '雨ぐものパック', say: 'いちばんうるおう。よく休んだ顔に', moist: 1.6, blood: 0.35, eye: 0.35, half: 9 },
  warm: { n: '目もとの温め布', say: '目の下のくまが、うすくなる', eye: 0.8, blood: 0.3, half: 8 },
  cheek: { n: 'ほおの温めジェル', say: 'ほおに血色がもどる', blood: 1.35, moist: 0.3, half: 3 },
  hair: { n: 'つばき色の髪油', say: '髪のつやの帯が、はっきりする', hair: 1.5, half: 16 },
  lip: { n: 'みつろうの棒', say: 'くちびるの、かさつきが消える', lip: 1.2, half: 4 },
};
const KEYS = ['moist', 'blood', 'eye', 'hair', 'lip', 'guard'];
// 1日よく歩いたあとの、つかれた肌（ふつうの日は 0）
export const TIRED = { moist: -0.85, blood: -0.7, eye: 0.85, hair: -0.8, lip: -0.8, guard: 0 };
// 肌の調子：use(品物) でつけ、step(時間, 日なた 0〜1) で進む。効き目は、だんだん消える
export function careOf(base = {}) {
  const on = new Map(), S = { burn: base.burn || 0, base: { moist: 0, blood: 0, eye: 0, hair: 0, lip: 0, guard: 0, ...base } };
  S.use = (id) => { if (CARE[id]) on.set(id, 1); return S; };
  S.step = (h, sun = 0) => { const n = Math.max(1, Math.ceil(h * 4)); for (let i = 0; i < n; i++) { S.burn = Math.max(0, Math.min(1.2, S.burn + (sun * (1 - S.now().guard) * 0.2 - 0.01) * h / n)); for (const [id, k] of on) { const q = k * 0.5 ** (h / n / CARE[id].half); if (q < 0.02) on.delete(id); else on.set(id, q); } } return S; };
  S.now = () => { const o = { ...S.base }; for (const [id, k] of on) for (const n of KEYS) if (CARE[id][n]) o[n] = n === 'eye' ? o[n] * (1 - Math.min(1, CARE[id][n] * k)) : n === 'guard' ? Math.max(o[n], CARE[id][n] * Math.min(1, k * 1.6)) : o[n] + CARE[id][n] * k * (o[n] < 0 ? 1 : 0.75); o.moist = Math.min(1.1, o.moist); o.blood = Math.min(1, o.blood); o.hair = Math.min(1, o.hair); o.lip = Math.min(1, o.lip); o.burn = S.burn; return o; };
  return S; }

// ---- toon.js に渡す数 ----
const v4 = () => ({ value: new T.Vector4() });
export const slots = () => ({ uBase: v4(), uCare: v4(), uCare2: v4(), uChkS: { value: new T.Vector4(0.047, 0, 0.0145, 0.008) }, uChkT: v4(), uLidO: v4(), uLidU: v4(), uSpk: v4(), uLine: v4(), uLineS: v4(), uLashS: v4(), uBrowC: v4(), uLipF: { value: new T.Vector4(1, 0, 0, 0) }, uHi: v4(), uNail: v4(), uNail2: v4() });
export const wears = (U, sel) => { const g = (k) => (COSME[k].of[sel[k]] || null), S = (u, c, k) => U[u].value.set(...(c ? rgb(c) : [0, 0, 0]), k || 0);
  const b = g('base') || {}, c = g('cheek'), l = g('lid'), n = g('line'), h = g('lash') || {}, w = g('brow'), p = g('lip'), i = g('glow') || {}, a = g('nail') || {};
  U.uBase.value.set(b.even || 0, b.matte || 0, b.con || 0, b.dew || 0);
  if (c) { S('uChk', c.c, c.k); U.uChkS.value.set(c.at[0], c.at[1], c.at[2], c.at[3]); U.uChkT.value.set(c.tilt || 0, c.nose || 0, 0, 0); } else { U.uChkS.value.set(0.047, 0, 0.0145, 0.008); U.uChkT.value.set(0, 0, 0, 0); }
  if (l) S('uLid', l.c, l.k); S('uLidO', l && l.out[0], l && l.out[1]); S('uLidU', l && l.under[0], l && l.under[1]);
  S('uLine', n && n.c, n && n.k); U.uLineS.value.set(n ? n.wing : 0, n ? n.low : 0, 0, 0); U.uLashS.value.set(h.len || 0, h.low || 0, 0, 0); S('uBrowC', w && w.c, w && w.k);
  if (p) { S('uLipC', p.c, p.k); U.uLipF.value.set(p.gloss == null ? 1 : p.gloss, p.grad || 0, p.matte || 0, p.spark || 0); } else U.uLipF.value.set(1, 0, 0, 0);
  S('uHi', i.c, i.k); U.uSpk.value.set((l && l.spark) || 0, i.spark || 0, a.style || 0, 0); S('uNail', a.c, a.k); S('uNail2', a.c2 || a.c, 0); };
export const cares = (U, o) => { U.uCare.value.set(o.moist || 0, o.blood || 0, o.eye || 0, o.hair || 0); U.uCare2.value.set(o.lip || 0, o.burn || 0, 0, 0); };

// ---- 塗り（toon.js の FRAG に入る） ----
export const COSME_U = 'uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;';
export const COSME_F = `float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// 色を、下の肌の明るさに合わせてのせる
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// 光の粒：小さな四角ごとに、向きがちがう
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1列の細い毛：根もと h=0 から先 h=len へ細くなる。外へ行くほど、外へたおれる
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`;
// 顔の肌。a＝横の距離、x,y＝顔の場所、b＝色、gloss＝つや
export const COSME_FACE = `
  {float yo=curve(uFold,a),yl=curve(uLow,a),u=(a-.04475)/.02178,h=y-yo,hl=yl-y,wi=smoothstep(-1.2,-.6,u)*smoothstep(1.55,.95,u);
   // 手入れ：血色、くま、日焼けの赤み、かわき
   vec2 qb=vec2((a-.047)/.022,(y-uAtF.w-.001)/.015);float bl2=exp(-dot(qb,qb))+.7*gs(x,.009)*gs(y-1.404,.006);b*=mix(vec3(1.),vec3(1.,.915,.90),clamp(uCare.y,-.0,1.)*bl2);b=mix(b,mix(b,vec3(dot(b,vec3(.36,.5,.14))),.16)*vec3(.985,.99,1.),clamp(-uCare.y,0.,1.));
   float ku=smoothstep(.0088,.0030,hl)*smoothstep(-.0005,.0012,hl)*smoothstep(-1.1,-.5,u)*smoothstep(1.15,.2,u);b*=mix(vec3(1.),vec3(.80,.745,.83),uCare.z*(1.-.65*uBase.x)*ku*.85);
   float br=uCare2.y*(gs(x,.012)*gs(y-1.412,.013)+exp(-dot(qb,qb)*.7)+.55*gs(x,.03)*gs(y-1.485,.012));b*=mix(vec3(1.),vec3(1.,.72,.68),clamp(br,0.,1.)*.62*(1.-.5*uBase.x));
   b*=1.-clamp(-uCare.x,0.,1.)*.045*smoothstep(.45,.8,h2(floor(vec2(x,y)/.00055)))*smoothstep(.02,.05,a)*step(y,1.44);
   // 影の粉
   float cs=gs((y-1.402)-(a-.050)*.62,.0085)*smoothstep(.030,.052,a)+gs(a-.0085,.0032)*smoothstep(1.405,1.415,y)*smoothstep(1.452,1.436,y)*.6+gs(y-1.366-(a*a)*6.,.007)*smoothstep(.02,.04,a)*.6;b*=mix(vec3(1.),vec3(.80,.68,.64),uBase.z*clamp(cs,0.,1.)*.32);
   if(uFold.x>0.){
    // まぶた：全体の色、目じりの濃い色、下まぶた
    float lu=smoothstep(.0165,.0040,h)*smoothstep(-.0020,.0,h)*wi,lo=smoothstep(.0130,.0030,h-.0022*max(0.,u))*smoothstep(-.0020,.0,h)*smoothstep(-.35,.85,u)*smoothstep(1.62,1.0,u),un=smoothstep(.0052,.0012,hl)*smoothstep(-.0010,.0004,hl)*smoothstep(-1.05,-.4,u)*smoothstep(1.2,.8,u);
    if(uLidO.a>0.){b=dye(b,uLid.rgb,uLid.a*lu*.92);b=dye(b,uLidO.rgb,uLidO.a*lo);b=dye(b,uLidU.rgb,uLidU.a*un*1.1);gloss+=mix(uLid.rgb,vec3(1.),.45)*uSpk.x*(lu*.9+un*.6)*(.05+1.5*spark(vec2(x,y),.00072,v,.42));}
    // 下の線
    {float li=uLine.a*uLineS.y*smoothstep(.00115,.00055,hl)*smoothstep(-.0012,-.0004,hl)*smoothstep(-.35,.75,u)*smoothstep(1.12,1.0,u);b=mix(b,uLine.rgb,li);ink=max(ink,li);}
    // まつげの毛
    vec3 lc=mix(vec3(.11,.065,.065),uLine.rgb,uLine.a);float ln=uLashS.x*(.0026+.0036*smoothstep(-.5,.9,u));if(ln>0.){float hr=hairs(u,h-.0032,ln,7.,1.7)*smoothstep(-.95,-.55,u)*smoothstep(1.12,1.0,u)*(1.-smoothstep(.15,.55,uMo.x/.03));b=mix(b,lc,.94*hr);ink=max(ink,hr);}
    float l2=uLashS.y*(.0012+.0015*smoothstep(-.3,.9,u));if(l2>0.){float hr=hairs(u,hl-.0002,l2,8.,1.1)*smoothstep(-.55,.1,u)*smoothstep(1.05,.95,u);b=mix(b,lc,.85*hr);ink=max(ink,hr*.8);}}
   // 光の粉：ほお骨の上、鼻すじ、上くちびるの山、まゆの下
   if(uHi.a>0.){float sd=.45+.55*pow(max(0.,dot(n,normalize(uSun+v))),3.),hp=gs((y-1.4305)-(a-.052)*.42,.0042)*gs(a-.055,.0125)+gs(x,.0019)*smoothstep(1.411,1.418,y)*smoothstep(1.446,1.434,y)*.75+gs(x,.0042)*gs(y-uAtF.x-.0068,.0012)*.8+gs(a-.052,.010)*gs(y-1.4672,.0022)*.45;gloss+=uHi.rgb*uHi.a*hp*sd*.24;gloss+=uHi.rgb*uSpk.y*hp*1.3*spark(vec2(x,y)+.013,.00085,v,.34);}}
`;
