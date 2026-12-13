/* LIFE — 人生を生きる（とわなにか /play/life/）
   ゲームの中身（状態・イベント・1年の進み方・振り返り）。画面は index.html。
   node でも読める（tools/sim.js が500人生を自動で遊んで確かめる）。 */
(function (root) {
'use strict';

/* ---------- 乱数（種つき。セーブに状態を残す） ---------- */
function rnd(s) { // mulberry32
  s.r = (s.r + 0x6D2B79F5) | 0;
  let t = s.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const pick = (s, a) => a[Math.floor(rnd(s) * a.length)];
const between = (s, a, b) => a + Math.floor(rnd(s) * (b - a + 1));
const clamp = (v) => Math.max(0, Math.min(100, Math.round(v)));

/* ---------- 生まれる場所 ----------
   wealth: 家の豊かさの平均、comp: 受験・競争の強さ、net: 困ったときの支え（制度）、chance: 機会の多さ（0〜1） */
const PLACES = [
  { id: 'kr-city', name: '韓国の大都市', wealth: 58, comp: .95, net: .6, chance: .75 },
  { id: 'kr-town', name: '韓国の地方の町', wealth: 45, comp: .8, net: .55, chance: .5 },
  { id: 'jp-tokyo', name: '東京', wealth: 60, comp: .75, net: .65, chance: .75 },
  { id: 'jp-town', name: '日本の海辺の町', wealth: 48, comp: .55, net: .65, chance: .45 },
  { id: 'cn-city', name: '中国の沿岸の大都市', wealth: 55, comp: .95, net: .4, chance: .8 },
  { id: 'cn-village', name: '中国の内陸の村', wealth: 25, comp: .85, net: .3, chance: .35 },
  { id: 'tw-port', name: '台湾の港町', wealth: 52, comp: .7, net: .6, chance: .55 },
  { id: 'vn-city', name: 'ベトナムの大都市', wealth: 38, comp: .7, net: .35, chance: .65 },
  { id: 'in-farm', name: 'インドの農村', wealth: 22, comp: .6, net: .25, chance: .35 },
  { id: 'us-suburb', name: 'アメリカの郊外', wealth: 62, comp: .45, net: .4, chance: .8 },
  { id: 'fr-town', name: 'フランスの地方都市', wealth: 55, comp: .4, net: .8, chance: .55 },
  { id: 'ng-city', name: 'ナイジェリアの大都市', wealth: 28, comp: .55, net: .2, chance: .55 },
];
const FAMILY = [
  { id: 'both', name: '両親と暮らす', bond: 8, p: 6 },
  { id: 'one', name: 'ひとり親の家', bond: 2, money: -8, p: 2 },
  { id: 'grand', name: '祖父母に育てられる', bond: 5, money: -4, p: 1 },
  { id: 'big', name: 'にぎやかな大家族', bond: 10, money: -5, free: -5, p: 2 },
];
const TALENTS = {
  mind: '考えること', body: '体を動かすこと', hand: '手先の器用さ',
  people: '人と話すこと', sense: '感じとる力', grit: 'ねばり強さ',
};
const STATS = [
  ['health', '健康'], ['happy', '幸福'], ['money', 'お金'],
  ['free', '自由'], ['bond', 'つながり'], ['skill', '力'],
];
const VALUES = { happy: '毎日の幸せ', free: '自由', health: '健康', bond: '人とのつながり', money: '豊かさ', skill: '自分の力をのばすこと' };
const JOBS = {
  big: { name: '大きな会社の社員', pay: 8, free: -4, stress: 3 },
  small: { name: '小さな会社の社員', pay: 5, free: 0, stress: 1 },
  public: { name: '公務員', pay: 5, free: -1, stress: 1, safe: true },
  craft: { name: '職人', pay: 5, free: 1, stress: 1 },
  own: { name: '自分の店の店主', pay: 0, free: 3, stress: 2, own: true },
  part: { name: 'アルバイト', pay: 2, free: 1, stress: 1 },
  farm: { name: '家の畑と市場の仕事', pay: 3, free: 1, stress: 1 },
  care: { name: '介護・看護の仕事', pay: 4, free: -1, stress: 2, bond: 1 },
  art: { name: '作る仕事（フリー）', pay: 2, free: 4, stress: 1, own: true },
};

/* ---------- 新しい人生 ---------- */
function newLife(seed) {
  const s = { v: 1, r: (seed >>> 0) || ((Date.now() ^ (Math.random() * 1e9)) >>> 0) };
  const place = pick(s, PLACES);
  let tot = FAMILY.reduce((a, f) => a + f.p, 0), x = rnd(s) * tot, fam = FAMILY[0];
  for (const f of FAMILY) { x -= f.p; if (x < 0) { fam = f; break; } }
  const keys = Object.keys(TALENTS);
  const t1 = pick(s, keys); let t2 = pick(s, keys); if (t2 === t1) t2 = keys[(keys.indexOf(t1) + 1) % keys.length];
  const wealth = clamp(place.wealth + (rnd(s) - .5) * 50 + (fam.money || 0));
  Object.assign(s, {
    age: 0, place: place.id, fam: fam.id, wealth, talents: [t1, t2],
    st: { health: clamp(70 + rnd(s) * 25), happy: 60, money: wealth, free: clamp(55 + (fam.free || 0)), bond: clamp(45 + fam.bond), skill: 10 },
    value: null, edu: 'なし', job: null, partner: false, married: false, kids: 0,
    flags: {}, done: {}, log: [], hist: [], pending: null, dead: false, cause: '',
    sum: { health: 0, happy: 0, money: 0, free: 0, bond: 0, skill: 0 }, years: 0, shocks: 0, helps: 0,
  });
  s.hist.push({ age: 0, t: `${place.name}の、${fam.name}に生まれた。家の豊かさは${wealthWord(wealth)}。得意なのは「${TALENTS[t1]}」と「${TALENTS[t2]}」。` });
  return s;
}
function wealthWord(w) { return w >= 75 ? 'とても豊か' : w >= 55 ? 'ゆとりがある' : w >= 35 ? 'ふつう' : w >= 18 ? '苦しい' : 'とても苦しい'; }
const P = (s) => PLACES.find((p) => p.id === s.place);
const has = (s, t) => s.talents.includes(t);
const stage = (a) => a < 6 ? '幼いころ' : a < 13 ? '子ども' : a < 19 ? '十代' : a < 31 ? '若者' : a < 56 ? 'おとな' : a < 70 ? '熟年' : '老年';

/* ---------- できごと ----------
   age:[下,上]  w:出やすさ  once  if(s)  at:必ず起きる年齢
   ch: { t:ボタン, fx:{能力:増減}, out:結果, do(s) }  または  { t, ok(s):成功の確率, win:{fx,out,do}, lose:{fx,out,do} }
   shock:社会のせいで個人が受けた不運  help:支えられた出来事 */
const EV = [
  // 幼いころ・子ども
  { id: 'play3', at: 4, text: 'どんな遊びがいちばん好きだった？', ch: [
    { t: '絵本をくりかえし読んでもらう', fx: { skill: 4, bond: 3 }, out: 'ことばが早く育った。' },
    { t: '外で泥だらけになる', fx: { health: 5, happy: 3 }, out: '体がじょうぶになった。' },
    { t: 'ひとりで何かを組み立てる', fx: { skill: 3, free: 3 }, out: 'ひとりの時間が好きになった。' },
  ] },
  { id: 'fight', age: [6, 12], w: 3, once: true, text: '仲のよい友だちと大げんかをした。', ch: [
    { t: '自分からあやまる', fx: { bond: 6, happy: 2 }, out: '前より仲よくなった。' },
    { t: 'しばらく口をきかない', fx: { bond: -5, free: 2 }, out: '別の友だちと遊ぶようになった。' },
  ] },
  { id: 'parentjob', age: [5, 14], w: 2, once: true, shock: true, if: (s) => s.wealth < 70, text: '景気が悪くなり、親の会社が人を減らした。親が仕事を失った。あなたのせいではない。', ch: [
    { t: '家のことを手伝う', fx: { money: -10, bond: 5, skill: 2, happy: -4 }, out: '早くおとなになった気がした。' },
    { t: 'いつも通りにふるまう', fx: { money: -10, happy: -6 }, out: 'だれにも言えない不安が残った。' },
    { t: '先生に話してみる', ok: (s) => P(s).net, win: { fx: { money: -5, bond: 4 }, out: '学校の支援で給食や学用品の助けを受けられた。', do: (s) => s.helps++ }, lose: { fx: { money: -10, happy: -5 }, out: '話を聞いてもらえたが、使える支えはなかった。' } },
  ] },
  { id: 'lesson', age: [7, 11], w: 3, once: true, text: '親が習い事をすすめてきた。', ch: [
    { t: 'ピアノ', fx: { skill: 4, happy: 2, money: -3 }, out: '指が少しずつ動くようになった。', do: (s) => s.flags.music = 1 },
    { t: '水泳', fx: { health: 6, money: -3 }, out: '息が長くつづくようになった。' },
    { t: 'やりたくないと言う', fx: { free: 5 }, out: '放課後は自由に過ごした。' },
  ] },
  { id: 'grandma', age: [6, 12], w: 2, once: true, text: '祖母の家で夏休みを過ごすことになった。', ch: [
    { t: '昔の話をたくさん聞く', fx: { bond: 6, happy: 3 }, out: '家族の歴史を知った。' },
    { t: 'ずっとゲームをする', fx: { happy: 3, bond: -2 }, out: '楽しかったが、少しさびしそうだった。' },
  ] },
  { id: 'bully', age: [9, 15], w: 2, once: true, text: 'クラスでだれかが無視されているのに気づいた。', ch: [
    { t: 'その子に話しかける', ok: (s) => has(s, 'people') ? .85 : .6, win: { fx: { bond: 7, happy: 3 }, out: '新しい友だちができた。' }, lose: { fx: { bond: -3, happy: -5 }, out: 'こんどは自分も少し避けられた。でも後悔はしていない。' } },
    { t: '先生に伝える', fx: { bond: 2 }, out: '少しずつ空気が変わった。' },
    { t: '見ないふりをする', fx: { happy: -4 }, out: '心のどこかに引っかかりが残った。' },
  ] },
  // 十代
  { id: 'value', at: 15, text: '15歳。これからの人生で、いちばん大事にしたいものは？（振り返りの物差しになる）', ch:
    Object.entries(VALUES).map(([k, v]) => ({ t: v, fx: {}, out: `「${v}」を大事にしようと決めた。`, do: (s) => s.value = k })) },
  { id: 'exam', age: [14, 17], w: 6, once: true, if: (s) => P(s).comp >= .6, shock: true, text: (s) => `${P(s).name}では受験の競争がきびしい。まわりは夜遅くまで塾に通っている。`, ch: [
    { t: '夜まで塾に通う', fx: { skill: 10, health: -6, happy: -6, money: -6 }, out: '成績は上がったが、眠れない夜が増えた。', do: (s) => s.flags.study = 1 },
    { t: 'ほどほどにする', fx: { skill: 5 }, out: 'まあまあの成績を保った。' },
    { t: '好きなことに時間を使う', fx: { happy: 6, free: 5, skill: 2 }, out: '自分の好きなものがはっきりした。', do: (s) => s.flags.passion = 1 },
  ] },
  { id: 'club', age: [13, 17], w: 3, once: true, text: '部活を選ぶ時期になった。', ch: [
    { t: '運動部', fx: { health: 6, bond: 4 }, out: '仲間と汗を流した。' },
    { t: '音楽や美術', fx: { happy: 5, skill: 3 }, out: '作る楽しさを知った。', do: (s) => s.flags.art = 1 },
    { t: '入らずにアルバイト', fx: { money: 6, free: 3 }, out: '自分で稼ぐ感覚を知った。' },
  ] },
  { id: 'firstlove', age: [14, 18], w: 3, once: true, text: '同じクラスの人のことが気になって仕方ない。', ch: [
    { t: '気持ちを伝える', ok: () => .5, win: { fx: { happy: 10, bond: 5 }, out: 'つきあうことになった。世界が明るく見えた。' }, lose: { fx: { happy: -6 }, out: 'ことわられた。でも言えたことは誇りに思う。' } },
    { t: '胸にしまっておく', fx: { happy: -2 }, out: 'いい思い出として残った。' },
  ] },
  { id: 'dream', age: [16, 18], w: 4, once: true, text: '親は安定した道を望んでいる。でも自分にはやってみたいことがある。', ch: [
    { t: '親の期待にこたえる', fx: { bond: 4, free: -6 }, out: '親はほっとしていた。', do: (s) => s.flags.safe = 1 },
    { t: '自分の夢を話す', fx: { free: 6, bond: -3 }, out: 'けんかになったが、本気だと伝わった。', do: (s) => s.flags.passion = 1 },
  ] },
  { id: 'path', at: 18, text: '18歳。高校を出たあと、どうする？', ch: [
    { t: '大学に行く', ok: (s) => Math.min(.95, .25 + s.st.skill / 100 + s.st.money / 250), win: { fx: { skill: 8, money: -8, happy: 3 }, out: '合格した。新しい街での暮らしが始まった。', do: (s) => { s.edu = '大学'; s.flags.uni = 1; } }, lose: { fx: { happy: -8 }, out: '不合格だった。働きながら考えることにした。', do: (s) => { s.job = 'part'; } } },
    { t: 'すぐに働く', fx: { money: 8, free: 3 }, out: '社会に出た。', do: (s) => { s.job = P(s).wealth < 30 && rnd(s) < .5 ? 'farm' : 'small'; } },
    { t: '専門学校で技術を学ぶ', fx: { skill: 6, money: -4 }, out: '手に職をつけた。', do: (s) => { s.edu = '専門学校'; s.flags.craft = 1; } },
    { t: '1年ゆっくり考える', fx: { free: 8, happy: 4, money: -3 }, out: '旅をして、いろんな人に会った。', do: (s) => { s.flags.gap = 1; } },
  ] },
  { id: 'scholar', age: [18, 19], once: true, help: true, if: (s) => s.flags.uni && s.st.money < 35, text: '学費が足りなくなりそうだ。', ch: [
    { t: '奨学金を申しこむ', ok: (s) => .3 + P(s).net * .7, win: { fx: { money: 10 }, out: '給付の奨学金が通った。助けてもらった分、いつか返したいと思った。', do: (s) => s.helps++ }, lose: { fx: { money: 5, happy: -4 }, out: '借りる奨学金しかなかった。卒業後に返していく。', do: (s) => s.flags.loan = 1 } },
    { t: 'アルバイトを増やす', fx: { money: 6, health: -5, skill: -2 }, out: '授業中に眠くなる日が増えた。' },
  ] },
  // 若者
  { id: 'jobhunt', at: 22, if: (s) => s.flags.uni || s.flags.craft || s.flags.gap, text: (s) => s.flags.hard ? '就職先を決める時期。ただ今年は不景気で、採用がとても少ない。' : '就職先を決める時期になった。', ch: [
    { t: '大きな会社をめざす', ok: (s) => Math.min(.9, (s.flags.uni ? .3 : .1) + s.st.skill / 150 + P(s).chance * .2 - (s.flags.hard ? .25 : 0)), win: { fx: { money: 8, happy: 4 }, out: '内定をもらった。', do: (s) => s.job = 'big' }, lose: { fx: { happy: -8 }, out: '何十社も落ちた。小さな会社に入った。', do: (s) => { s.job = 'small'; if (s.flags.hard) s.shocks++; } } },
    { t: '公務員試験を受ける', ok: (s) => Math.min(.8, .2 + s.st.skill / 140), win: { fx: { money: 4, free: -2 }, out: '合格した。安定した毎日が始まる。', do: (s) => s.job = 'public' }, lose: { fx: { happy: -5 }, out: '落ちた。アルバイトをしながら次を考える。', do: (s) => s.job = 'part' } },
    { t: '技術を生かす仕事', fx: { skill: 4 }, out: '職人として働き始めた。', do: (s) => s.job = 'craft' },
    { t: '人を支える仕事', fx: { bond: 4 }, out: '介護・看護の仕事に就いた。', do: (s) => s.job = 'care' },
  ] },
  { id: 'recess', age: [19, 26], w: 2, once: true, shock: true, text: 'ニュースは「就職氷河期」と言っている。若い人の仕事がとつぜん減った。', ch: [
    { t: 'しかたないと受けとめる', fx: { happy: -5 }, out: '自分の努力不足ではない、と何度も自分に言い聞かせた。', do: (s) => s.flags.hard = 1 },
    { t: '同じ立場の人と集まる', fx: { bond: 6, happy: -2 }, out: 'ひとりではないと知った。', do: (s) => s.flags.hard = 1 },
  ] },
  { id: 'rent', age: [22, 34], w: 3, once: true, shock: true, if: (s) => /city|tokyo|suburb/.test(s.place), text: '家賃と家の値段が、給料よりずっと速く上がっていく。', ch: [
    { t: '実家に住みつづける', fx: { money: 6, free: -6, bond: 2 }, out: 'お金はたまるが、自分の暮らしではない気がした。' },
    { t: '狭い部屋を借りる', fx: { money: -6, free: 5 }, out: '小さくても自分の城だ。' },
    { t: '遠くても安い郊外へ', fx: { money: 2, health: -3, happy: -2 }, out: '通勤が片道1時間半になった。' },
  ] },
  { id: 'overwork', age: [23, 45], w: 4, if: (s) => s.job === 'big' || s.job === 'own', text: '仕事が終わらない。終電の日がつづいている。', ch: [
    { t: 'がんばりつづける', ok: (s) => s.st.health / 120, win: { fx: { money: 6, skill: 5, health: -6 }, out: '成果が認められ、給料が上がった。', do: (s) => s.flags.promo = (s.flags.promo || 0) + 1 }, lose: { fx: { health: -15, happy: -10 }, out: '体をこわし、しばらく休むことになった。', do: (s) => s.shocks++ } },
    { t: '上司に相談して減らす', fx: { free: 3, money: -2, health: 3 }, out: '少し楽になった。' },
    { t: '転職を考える', fx: { free: 4 }, out: '別の道を探し始めた。', do: (s) => { s.job = 'small'; } },
  ] },
  { id: 'meet', age: [20, 45], w: 4, if: (s) => !s.partner, text: (s) => pick(s, ['友だちの紹介で、気の合う人に出会った。', '仕事先で、何度も目が合う人がいる。', '趣味の集まりで、話がとまらない人ができた。']), ch: [
    { t: '食事にさそう', ok: (s) => .45 + s.st.bond / 250 + (has(s, 'people') ? .15 : 0), win: { fx: { happy: 10, bond: 8 }, out: 'つきあうことになった。', do: (s) => s.partner = true }, lose: { fx: { happy: -4 }, out: 'いい人だったが、ご縁はなかった。' } },
    { t: 'いまはひとりがいい', fx: { free: 4 }, out: 'ひとりの時間を大切にした。' },
  ] },
  { id: 'marry', age: [24, 50], w: 5, if: (s) => s.partner && !s.married, text: '恋人と、これからのことを話し合った。', ch: [
    { t: '結婚する', fx: { happy: 8, bond: 8, money: -5, free: -4 }, out: '家族になった。', do: (s) => s.married = true },
    { t: 'いまの形のままでいる', fx: { free: 3 }, out: 'ふたりらしい形を選んだ。' },
    { t: '別れる', fx: { happy: -10, free: 6 }, out: 'さびしいが、自分の道を選んだ。', do: (s) => s.partner = false },
  ] },
  { id: 'abroad', age: [22, 38], w: 2, once: true, if: (s) => s.st.skill > 40, text: '海外で働かないか、とさそわれた。', ch: [
    { t: '行ってみる', ok: () => .6, win: { fx: { skill: 10, free: 6, bond: -4 }, out: '言葉の壁をこえて、新しい自分を見つけた。' }, lose: { fx: { happy: -8, money: -5 }, out: 'なじめずに1年で帰ってきた。それも経験だ。' } },
    { t: 'ことわる', fx: { bond: 2 }, out: 'いまの場所でがんばることにした。' },
  ] },
  { id: 'startshop', age: [25, 50], w: 2, once: true, if: (s) => !JOBS[s.job || 'part'].own, text: (s) => s.flags.passion ? 'ずっと心にあった「自分の店」を開くチャンスが来た。' : '友だちが「いっしょに店をやらないか」と言ってきた。', ch: [
    { t: '開く', ok: (s) => .3 + s.st.skill / 200 + (has(s, 'grit') ? .15 : 0), win: { fx: { money: 10, free: 8, happy: 8 }, out: '店に常連さんがつき始めた。', do: (s) => s.job = 'own' }, lose: { fx: { money: -20, happy: -10 }, out: '2年で店をたたんだ。借金が残った。', do: (s) => { s.job = 'part'; s.shocks++; } } },
    { t: 'いまの仕事をつづける', fx: {}, out: '夢はいつかの楽しみにとっておいた。' },
  ] },
  { id: 'art', age: [20, 60], w: 2, once: true, if: (s) => s.flags.art || s.flags.music || has(s, 'sense'), text: '作ったものを人に見せてみないか、と言われた。', ch: [
    { t: '発表してみる', ok: (s) => .35 + s.st.skill / 250, win: { fx: { happy: 10, free: 5, bond: 4 }, out: '「また見たい」と言ってくれる人がいた。', do: (s) => { if (s.st.skill > 55 && rnd(s) < .5) s.job = 'art'; } }, lose: { fx: { happy: -3 }, out: 'あまり反応はなかった。でも作るのはやめない。' } },
    { t: '自分のためだけに作る', fx: { happy: 5, free: 3 }, out: '作る時間が心を休めてくれた。' },
  ] },
  // おとな
  { id: 'baby', age: [26, 42], w: 5, if: (s) => s.married && s.kids < 3, text: (s) => s.kids ? 'もう一人、子どもを迎えるか話し合った。' : '子どもを迎えるか、ふたりで話し合った。', ch: [
    { t: '迎える', fx: { happy: 8, bond: 10, money: -10, free: -8, health: -2 }, out: '小さな命が家にやってきた。', do: (s) => s.kids++ },
    { t: 'いまはふたりで', fx: { free: 3 }, out: 'ふたりの時間を大切にした。' },
  ] },
  { id: 'daycare', age: [27, 45], once: true, shock: true, if: (s) => s.kids > 0, text: '保育所に空きがない。働きつづけるには、だれかが仕事を減らすしかない。', ch: [
    { t: '自分が仕事を減らす', fx: { money: -8, bond: 6, skill: -4 }, out: '子どもとの時間は宝物だ。でも職場での立場は下がった。' },
    { t: '家族に頼る', fx: { bond: 3, free: -3 }, out: '祖父母が毎日来てくれた。' },
    { t: '地域の支えを探す', ok: (s) => P(s).net, win: { fx: { money: -2, bond: 4 }, out: '地域の一時預かりと支援金に助けられた。', do: (s) => s.helps++ }, lose: { fx: { money: -8, happy: -6 }, out: '見つからず、無理をして働きつづけた。' } },
  ] },
  { id: 'kidgrow', age: [35, 60], w: 3, once: true, if: (s) => s.kids > 0, text: '子どもが「やりたいことがある」と言ってきた。', ch: [
    { t: '全力で応援する', fx: { bond: 8, money: -6, happy: 5 }, out: '子どもの目が輝いた。' },
    { t: '安定した道をすすめる', fx: { bond: -3 }, out: 'かつての自分の親の顔が浮かんだ。' },
  ] },
  { id: 'carer', age: [40, 62], once: true, shock: true, w: 4, text: '親が倒れた。介護が必要になった。', ch: [
    { t: '仕事をやめて介護する', fx: { money: -15, bond: 6, health: -6, free: -10 }, out: '親との最後の時間をいっしょに過ごした。', do: (s) => { if (s.job && !JOBS[s.job].own) s.job = 'part'; } },
    { t: '施設とサービスを使う', ok: (s) => P(s).net * .9 + s.st.money / 400, win: { fx: { money: -6 }, out: '公的な介護サービスに助けられ、仕事をつづけられた。', do: (s) => s.helps++ }, lose: { fx: { money: -14, happy: -6 }, out: '空きがなく、高いお金を払うことになった。' } },
    { t: 'きょうだいと分け合う', fx: { bond: 3, money: -6, health: -3 }, out: '話し合いはたいへんだったが、ひとりで背負わずにすんだ。' },
  ] },
  { id: 'restructure', age: [40, 58], w: 3, once: true, shock: true, if: (s) => s.job && !JOBS[s.job].safe && !JOBS[s.job].own, text: '会社が自動化を進め、あなたの部署がなくなると知らされた。', ch: [
    { t: '新しい技術を学び直す', ok: (s) => .3 + s.st.skill / 160 + (has(s, 'grit') ? .15 : 0), win: { fx: { skill: 10, money: 2 }, out: '新しい仕事についた。学び直しは遅くなかった。' }, lose: { fx: { money: -8, happy: -6 }, out: 'うまくいかず、給料の低い仕事に移った。', do: (s) => s.job = 'part' } },
    { t: '早期退職して休む', fx: { money: 4, free: 8, happy: -3 }, out: 'しばらく立ち止まって考えた。', do: (s) => s.job = 'part' },
  ] },
  { id: 'invest', age: [30, 60], w: 3, once: true, if: (s) => s.st.money > 35, text: '同僚が「いま話題の投資」をすすめてきた。', ch: [
    { t: '大きく賭ける', ok: () => .35, win: { fx: { money: 20, happy: 5 }, out: '大きくもうかった。' }, lose: { fx: { money: -25, happy: -8 }, out: '値が大きく下がり、半分以上を失った。' } },
    { t: '少しだけ、長く', fx: { money: 6 }, out: 'ゆっくりと増えていった。' },
    { t: 'やめておく', fx: {}, out: '心は静かなままだった。' },
  ] },
  { id: 'checkup', age: [40, 65], w: 3, if: (s) => s.st.health < 60, text: '健康診断で「数値に注意」と言われた。', ch: [
    { t: '生活を変える', fx: { health: 8, free: -2 }, out: '朝に歩くようになった。' },
    { t: 'いつか直す', fx: { health: -4 }, out: 'そのまま忙しい日がつづいた。' },
  ] },
  { id: 'friend', age: [30, 70], w: 2, text: '昔の友だちから、ひさしぶりに連絡が来た。', ch: [
    { t: '会いに行く', fx: { bond: 6, happy: 4 }, out: '何年たっても、すぐ昔にもどれた。' },
    { t: '返事だけ送る', fx: { bond: 1 }, out: 'また今度、と書いた。' },
  ] },
  { id: 'hobby', age: [28, 75], w: 2, once: true, text: '休みの日に、何か新しいことを始めたくなった。', ch: [
    { t: '山歩き', fx: { health: 6, happy: 4 }, out: '季節の移り変わりに気づくようになった。' },
    { t: '料理教室', fx: { bond: 4, happy: 4, skill: 2 }, out: '家族が喜んだ。' },
    { t: '本を書いてみる', fx: { skill: 4, free: 4 }, out: '自分の言葉が少しずつたまっていった。', do: (s) => s.flags.art = 1 },
  ] },
  { id: 'crisis', age: [35, 60], w: 2, once: true, if: (s) => s.married, text: '夫婦の会話が減り、すれちがいがつづいている。', ch: [
    { t: 'ふたりで旅に出る', fx: { bond: 8, money: -4, happy: 4 }, out: '昔のように笑いあえた。' },
    { t: '距離をおく', fx: { free: 6, bond: -6 }, out: 'それぞれの時間を持つようにした。' },
    { t: '別れる', fx: { happy: -8, free: 10, money: -8 }, out: 'ひとりにもどった。', do: (s) => { s.married = false; s.partner = false; } },
  ] },
  { id: 'disaster', age: [10, 80], w: 1, once: true, shock: true, text: '大きな災害で、住んでいた町が被害を受けた。', ch: [
    { t: '町に残って立て直す', fx: { bond: 8, money: -10, health: -4 }, out: '近所の人と助け合って、少しずつ元にもどした。' },
    { t: '別の町に移る', fx: { money: -8, bond: -4, free: 4 }, out: '新しい場所で一からやり直した。' },
  ] },
  // 熟年・老年
  { id: 'retire', age: [60, 66], once: true, w: 6, if: (s) => s.job && s.job !== 'own' && s.job !== 'art', text: '定年の年になった。', ch: [
    { t: '仕事をやめる', fx: { free: 10, money: -5 }, out: '長いおつとめが終わった。', do: (s) => s.job = null },
    { t: 'もう少し働く', fx: { money: 5, bond: 2, free: -2 }, out: '頼りにされるのはうれしい。' },
  ] },
  { id: 'pension', age: [62, 75], once: true, shock: true, w: 3, if: (s) => s.st.money < 45, text: '年金だけでは暮らしていけない。物の値段も上がっている。', ch: [
    { t: '小さな仕事を見つける', fx: { money: 6, health: -3 }, out: '朝の配達の仕事を始めた。' },
    { t: '家族と暮らす', fx: { money: 6, bond: 4, free: -6 }, out: '子どもの家に移った。', },
    { t: '支援の窓口に行く', ok: (s) => P(s).net, win: { fx: { money: 8 }, out: '使える制度があると教えてもらえた。', do: (s) => s.helps++ }, lose: { fx: { happy: -6 }, out: '条件に合わなかった。' } },
  ] },
  { id: 'grandkid', age: [55, 85], w: 3, once: true, if: (s) => s.kids > 0, text: '孫が生まれた。', ch: [
    { t: 'よく会いに行く', fx: { happy: 10, bond: 8 }, out: '小さな手をにぎった。' },
    { t: '遠くから見守る', fx: { happy: 4, free: 2 }, out: '写真が届くのが楽しみになった。' },
  ] },
  { id: 'teach', age: [58, 85], w: 2, once: true, if: (s) => s.st.skill > 45, text: '地域の若い人に、あなたの経験を教えてほしいと頼まれた。', ch: [
    { t: '引き受ける', fx: { bond: 8, happy: 6 }, out: '若い人の成長がうれしかった。' },
    { t: 'ことわる', fx: { free: 2 }, out: '静かな時間を選んだ。' },
  ] },
  { id: 'travel', age: [55, 80], w: 2, once: true, if: (s) => s.st.money > 30, text: 'ずっと行きたかった場所がある。', ch: [
    { t: '思いきって行く', fx: { happy: 10, money: -8, health: -2 }, out: '景色を見て、長生きしてよかったと思った。' },
    { t: '近所を散歩する', fx: { health: 3, happy: 2 }, out: 'いつもの道にも新しい発見があった。' },
  ] },
  { id: 'lose', age: [60, 95], w: 3, once: true, text: '長年の友が先に旅立った。', ch: [
    { t: '思い出を語る会をひらく', fx: { bond: 6, happy: -3 }, out: 'みんなで泣いて、笑った。' },
    { t: 'ひとりで静かに偲ぶ', fx: { happy: -5 }, out: 'ふたりで歩いた道を、ひとりで歩いた。' },
  ] },
  { id: 'sick', age: [55, 95], w: 2, if: (s) => s.st.health < 50, text: '病院で、少し大きな病気が見つかった。', ch: [
    { t: '手術を受ける', ok: (s) => .4 + s.st.health / 120 + s.st.money / 300, win: { fx: { health: 12, money: -8 }, out: '手術は成功した。' }, lose: { fx: { health: -15, money: -8 }, out: '回復には長い時間がかかった。' } },
    { t: '残りの時間を大切にする', fx: { health: -8, happy: 5, bond: 4 }, out: '好きな人たちとの時間を増やした。' },
  ] },
];

/* ---------- できごとのない年の一言 ---------- */
const QUIET = {
  '幼いころ': ['よく笑う子だと言われた。', 'はじめての言葉をしゃべった。', '熱を出して、親が一晩中そばにいた。'],
  '子ども': ['運動会で走った。', '夏休みの宿題を最後の日にやった。', '友だちと秘密基地を作った。'],
  '十代': ['夜遅くまで友だちと話した。', '好きな音楽が見つかった。', '将来のことをぼんやり考えた。'],
  '若者': ['仕事にも少し慣れてきた。', '週末は眠ってばかりだった。', 'ひとりで旅行に行った。'],
  'おとな': ['忙しい1年だった。', '季節の行事を家で楽しんだ。', '体力の変化を感じ始めた。'],
  '熟年': ['朝の散歩が日課になった。', '昔の写真を整理した。', 'ゆっくり料理をした。'],
  '老年': ['縁側で日なたぼっこをした。', '昔の歌を口ずさんだ。', '近所の子どもにあいさつされた。'],
};

/* ---------- 1年の進み方 ---------- */
function choiceOf(ev, s) { return typeof ev.text === 'function' ? ev.text(s) : ev.text; }
function eligible(s) {
  return EV.filter((e) => {
    if (e.at != null) return false;
    if (s.age < e.age[0] || s.age > e.age[1]) return false;
    if (e.once && s.done[e.id]) return false;
    if (e.if && !e.if(s)) return false;
    return true;
  });
}
function apply(s, fx) {
  for (const k in fx) s.st[k] = clamp(s.st[k] + fx[k]);
}
/* 1年進める。できごとが起きたら s.pending にのせて止まる。戻り値：止まったか */
function step(s) {
  if (s.dead || s.pending) return true;
  s.age++;
  const p = P(s), j = s.job && JOBS[s.job];
  // 体・お金・気持ちのゆるやかな変化
  let dh = s.age < 30 ? 0 : s.age < 50 ? -.5 : s.age < 70 ? -1.2 : -2;
  if (j) dh -= j.stress * .3;
  if (has(s, 'body')) dh += .4;
  s.st.health = clamp(s.st.health + dh + (rnd(s) - .5) * 3);
  if (s.age >= 18) {
    let pay = j ? (j.own ? Math.round((rnd(s) - .35) * 10 + s.st.skill / 20) : j.pay + (s.flags.promo || 0)) : (s.age >= 65 ? 1 + p.net * 2 : -1);
    pay += (p.chance - .5) * 2;
    const cost = 3 + s.kids * 1.2 + (s.flags.loan && s.age < 35 ? 1 : 0);
    s.st.money = clamp(s.st.money + (pay - cost) * .9);
    if (j) s.st.free = clamp(s.st.free + j.free * .2 - .2);
    if (j && j.bond) s.st.bond = clamp(s.st.bond + j.bond * .3);
  }
  if (s.age >= 6 && s.age <= 22) s.st.skill = clamp(s.st.skill + 2 + (has(s, 'mind') ? 1 : 0));
  else if (j && s.age < 55) s.st.skill = clamp(s.st.skill + .6);
  s.st.bond = clamp(s.st.bond + (s.married ? .5 : 0) + (s.kids ? .4 : 0) - (s.age > 70 ? .5 : 0));
  const target = (s.st.health + s.st.bond + s.st.free + Math.min(s.st.money, 60) * 1.2) / 4.2;
  s.st.happy = clamp(s.st.happy + (target - s.st.happy) * .15 + (rnd(s) - .5) * 4);
  for (const k in s.sum) s.sum[k] += s.st[k];
  s.years++;
  // 死
  let die = s.age < 40 ? .0004 : Math.pow(Math.max(0, s.age - 50), 2) / 9000;
  if (s.st.health < 15) die += .08;
  if (s.st.health <= 0 || s.age >= 108 || rnd(s) < die) {
    s.dead = true;
    s.cause = s.age >= 85 ? '家族に見守られて、静かに眠るように' : s.st.health < 25 ? '病気で' : '思いがけない事故で';
    s.hist.push({ age: s.age, t: `${s.cause}、${s.age}歳で人生を終えた。` });
    return true;
  }
  // 決まった年齢のできごと
  const fixed = EV.find((e) => e.at === s.age && !s.done[e.id] && (!e.if || e.if(s)));
  let ev = fixed;
  if (!ev && s.age >= 3 && rnd(s) < (s.age < 13 ? .3 : .42)) {
    const list = eligible(s);
    if (list.length) {
      let tot = list.reduce((a, e) => a + (e.w || 1), 0), x = rnd(s) * tot;
      for (const e of list) { x -= e.w || 1; if (x < 0) { ev = e; break; } }
    }
  }
  if (ev) {
    s.pending = { id: ev.id, text: choiceOf(ev, s) };
    return true;
  }
  if (s.age % 2 === 0 || s.age < 3) s.hist.push({ age: s.age, t: pick(s, QUIET[stage(s.age)]), q: 1 });
  return false;
}
/* 選ぶ。戻り値：結果の文 */
function choose(s, i) {
  if (!s.pending) return '';
  const ev = EV.find((e) => e.id === s.pending.id), c = ev.ch[i];
  let r = c;
  if (c.ok) r = rnd(s) < Math.max(.05, Math.min(.95, c.ok(s))) ? c.win : c.lose;
  apply(s, r.fx || {});
  if (r.do) r.do(s);
  s.done[ev.id] = 1;
  if (ev.shock) s.shocks++;
  s.hist.push({ age: s.age, t: `${s.pending.text}→「${c.t}」。${r.out}`, ev: 1, shock: !!ev.shock });
  s.pending = null;
  return r.out;
}
/* 何年か進む（できごとで止まる） */
function run(s, years) {
  for (let i = 0; i < years; i++) if (step(s)) return;
}

/* ---------- 振り返り ---------- */
const TITLE = {
  health: '体とともに歩いた人生', happy: '笑顔の多い人生', money: '豊かさを築いた人生',
  free: '自分の道を選んだ人生', bond: '人に囲まれた人生', skill: '力をのばしつづけた人生',
};
function review(s) {
  const avg = {};
  for (const k in s.sum) avg[k] = s.years ? Math.round(s.sum[k] / s.years) : 0;
  const top = Object.keys(avg).sort((a, b) => avg[b] - avg[a])[0];
  const val = s.value || 'happy';
  // 大事にしたものの平均 60%、全体のバランス 40%
  const all = Object.values(avg).reduce((a, b) => a + b, 0) / 6;
  const score = Math.round(avg[val] * .6 + all * .4);
  const words = score >= 70 ? 'とても満ちた' : score >= 58 ? '満ちた' : score >= 45 ? 'でこぼこの' : 'きびしい';
  const notes = [];
  if (s.shocks) notes.push(`社会のゆがみによる不運を${s.shocks}回うけた。あなたのせいではなかった。`);
  if (s.helps) notes.push(`制度や人の支えに${s.helps}回助けられた。`);
  if (s.kids) notes.push(`${s.kids}人の子どもを育てた。`);
  return { avg, top, title: TITLE[top], value: val, valueName: VALUES[val], score, words, notes };
}

const API = { newLife, step, choose, run, review, PLACES, FAMILY, TALENTS, STATS, VALUES, JOBS, EV, P, stage, wealthWord };
if (typeof module !== 'undefined' && module.exports) module.exports = API;
else root.LIFE = API;
})(this);
