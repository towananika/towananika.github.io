// トライアスロン：言葉で町を作る遊びの、しくみだけ（画面なし。node でも動く）
// 書いた言葉は、ここで読む。サーバーにもAIにも送らない。せりふと数字は案
(function (root) {
  'use strict';
  const SITE = typeof module !== 'undefined' && module.exports ? require('./site.js') : root.TRI_SITE, SOUDAN = typeof module !== 'undefined' && module.exports ? require('./soudan.js') : root.TRI_SOUDAN; // 道、家、店を置ける所をさがす
  // 町の1日 = 本当の何ミリ秒か。速さはここだけで変える。NORMAL はいつもの速さ（2027-01-02 本人「いまは初期の開発時期なのではやめて」→ 1日1秒。落ちついたら mid に戻す案）
  const SPEED = { slow: 60e3, mid: 10e3, fast: 1e3 }, NORMAL = 'fast';
  const REST = 9e7; // はなれている間も、見ている時と同じ速さで進む（本人「できれば時間おなじにして」）。上限は日付を計算できる所まで
  const WAS = [[Date.UTC(2027, 0, 2, 9, 46), 1440e3], [Infinity, 360e3]]; // [この時まで, その時の1日の長さ]。印（S.now）のない古い記録だけに使う
  const HAND = 27 / 12; let DAY = 27; // 町作りに使える時間（12人で1日27時間）

  // ---------- 場所：[名前, 読みとる言葉, 中心, 物を置く点, 低い所か] ----------
  const P = {
    hiroba: { n: '坂の下の広場', re: /坂の?下|広場|ひろば/, at: [326, 62], s: [[330, 66], [306, 84], [344, 92], [318, 110], [352, 60], [300, 56]] },
    oka: { n: '小山の上', hill: 1, re: /小山|丘|おか(?!し)|高台|山の?上|てっぺん/, at: [260, -170], s: [[260, -170], [246, -158], [268, -152], [240, -178]] },
    kawa: { n: '川べり', re: /川|水辺|みずべ|岸|河/, low: 1, at: [402, -198], s: [[402, -196], [386, -186], [424, -182], [376, -199], [433, -199], [404, -176]] },
    umi: { n: '川べり', re: /海|港|みなと/, as: 'kawa' },
    ta: { n: '低い平地', re: /平地|平ら|たいら|低い(所|ところ|土地)|田んぼの(そば|近く|横)/, low: 1, at: [450, -110], s: [[450, -100], [490, -60], [520, -120], [560, -40], [470, -20]] },
    nishi: { n: '西の高い所', re: /西|高い(所|ところ|土地|場所|ほう|方)/, at: [-30, 60], s: [[-30, 60], [-58, 84], [-10, 92], [-70, 48], [-36, 118], [-62, 130]] },
    saka: { n: '坂の途中', re: /坂|途中|とちゅう/, at: [137, -95], s: [[146, -84], [122, -112], [180, -84], [196, -66], [158, -112]] },
    tento: { n: 'テントのそば', re: /テント|真ん中|まんなか|中心|家の(そば|近く|前|横)|町の中|ここ|この(あたり|辺)|近く|そば/, at: [90, -188], s: [[43, -174], [60, -152], [112, -158], [30, -148], [124, -190], [84, -150], [20, -180]] },
  };
  const place = (k) => (P[k].as || k);

  // ---------- 作れる物：n 名前, h 時間, d ふつうの場所, hard 大雨に弱い, mk 町の部品 ----------
  // 高い木の橋（はば2.2m、大水より1m上）の作業時間：240+200×土台（10mごと）+29.4×長さ+40（工事の費用.json 版3、推定）
  const span5 = (m) => Math.round(280 + 200 * (Math.ceil(m / 10) - 1) + 29.4 * m);
  const O = {
    bridge: { n: '橋', re: /橋(?!本)/, h: span5(58), fix: 'kawa', once: 1, mk: () => ({ parts: [['ln', 'hashi', 2.2, {}, 340, -204, 340, -262]], at: [340, -204] }) },
    stairs: { n: '座れる階段', re: /階段/, h: 50, fix: 'kawa', once: 1, mk: () => ({ parts: [['stairs', 110, -230, 170, -250]], at: [140, -240] }) },
    ferry: { n: '渡し舟', re: /渡し|わたし舟|向こう岸|対岸|(川|岸)を(渡|わた)/, h: 90, fix: 'kawa', once: 1, mk: () => ({ parts: [['ferry', 366, -208, 362, -268]], at: [364, -236] }) },
    pier: { n: '舟着き場', re: /舟|船|ボート|魚|さかな|釣|つり/, h: 60, fix: 'kawa', once: 1, mk: () => ({ parts: [['pier', 441, -227, -1.571], ['boat', 448, -233, .05]], at: [441, -226] }) },
    wash: { n: '洗い場', re: /洗|せんたく|風呂|ふろ/, h: 30, fix: 'kawa', once: 1, mk: () => ({ parts: [['wash', 178, -246, .3]], at: [178, -246] }) },
    ama: { n: '人のいない小さな店', re: /(無人|人のいない)の?(小さい|小さな)?店?|自動の店|小さい店|小さな店|コンビニ/, h: 30, d: 'hiroba', mk: (x, y) => ({ parts: [['ama', x, y, -.3]] }) },
    market: { n: '市場', re: /市場|いちば|マーケット|売る/, h: 60, d: 'kawa', mk: (x, y) => ({ parts: [0, 1, 2, 3].map((i) => ['shop', x - 8 + i * 5, y, 0, i]), pad: 13 }) },
    shop: { n: '店', re: /商業|商店街?|お?店|買い物/, h: 40, d: 'tento', kind: 2, mk: (x, y) => ({ parts: [0, 1].map((i) => ['shop', x - 2.5 + i * 5, y, 0, i * 2]), at: [x, y] }) },
    clinic: { n: '診療所', re: /病院|診療|医者|薬|けが|保健/, h: 180, d: 'tento', hard: 1, mk: (x, y) => ({ parts: [['house', x, y, 0]] }) },
    school: { n: '本の小屋', re: /本の小屋|学校|教室|勉強|本(棚|屋|を|の|が)|図書|絵本/, h: 100, d: 'tento', hard: 1, mk: (x, y) => ({ parts: [['hut', x, y, 0]] }) },
    hall: { n: 'みんなの家', re: /集ま(る|れる)?(家|所|ところ|場所|建物)?|話し合(い|う)?の?(家|所|場所)?|公民館|集会|みんなの家|食堂|台所/, h: 240, d: 'tento', hard: 1, mk: (x, y) => ({ parts: [['longhouse', x, y, 0, 2]] }) },
    desk: { n: 'お願いの窓口', re: /窓口|まどぐち|郵便|手紙|ポスト|役所|相談/, h: 50, d: 'saka', hard: 1, mk: (x, y) => ({ parts: [['desk', x, y, -.5]] }) },
    park: { n: '遊ぶ所', re: /公園|遊ぶ(所|ところ|場所)|遊び場|ブランコ|原っぱ|遊べる/, h: 40, d: 'tento', kind: 6, mk: (x, y) => ({ parts: [['fence', x - 9, y - 7, x + 9, y + 7], ['table', x, y + 3, 0]], pad: 8 }) },
    tower: { n: '見晴らし台', re: /見晴|塔|タワー|展望|見張|星を|星が|夕日|景色|ながめ|眺め/, h: 45, d: 'oka', mk: (x, y) => ({ parts: [['tower', x, y, 0]] }) },
    fire: { n: 'たき火の場所', re: /たき火|焚き火|焚火|たきび|キャンプファイ/, h: 6, d: 'tento', mk: (x, y) => ({ parts: [['fire', x, y, 0]], pad: 4 }) },
    sun: { n: '太陽の板と電池', re: /電気|発電|太陽|ソーラー|充電|電池/, h: 50, d: 'tento', mk: (x, y) => ({ parts: [['pump', x, y, 0], ['pump', x + 4, y, 0]] }) },
    water: { n: '水をくむポンプ', re: /井戸|ポンプ|水道|飲み水|水(を|が|場)/, h: 40, d: 'tento', mk: (x, y) => ({ parts: [['pump', x, y, 0]] }) },
    rice: { n: '田んぼ', re: /田んぼ|たんぼ|田(を|が|に|も)|稲|お?米/, h: 120, d: 'ta', kind: 8, mk: (x, y) => ({ fields: [{ c: 'rice', r: rows(x - 25, y - 20, 6, 5) }], at: [x, y] }) },
    veg: { n: '畑', re: /畑|はたけ|野菜|いも|トマト|菜園|食べ物|食べもの/, h: 40, d: 'nishi', kind: 4, mk: (x, y) => ({ fields: [{ c: 'veg', r: rows(x - 15, y - 10, 4, 3) }], at: [x, y] }) },
    house: { n: '家', re: /住居|住宅|家|いえ(?!ば)|おうち|住む(所|ところ|場所)|寝る(所|ところ|場所)|宿/, h: 320, d: 'nishi', hard: 1, kind: 1, mk: (x, y) => ({ parts: [['house', x, y, -.2]] }) },
    works: { n: '作業場', re: /工業|工場|作業場|製材|工房|修理/, h: 230, d: 'nishi', kind: 3, mk: (x, y) => ({ parts: [['hut', x - 4, y, 0], ['hut', x + 4, y, 0]], at: [x, y] }) },
    station: { n: '駅', re: /駅|停留所|乗り場|のりば/, h: 120, d: 'tento', kind: 5, mk: (x, y) => ({ parts: [['station', x, y, 0]] }) },
    hut: { n: '屋根のある小屋', re: /小屋|倉|物置|雨やどり|雨宿り|屋根/, h: 40, d: 'saka', mk: (x, y) => ({ parts: [['hut', x, y, 0]] }) },
    lamp: { n: '足もとの明かり', re: /明かり|明り|あかり|灯|ライト|街灯|電灯/, h: 20, d: 'saka', mk: (x, y) => ({ parts: [0, 1, 2, 3].map((i) => ['mark', x - 15 + i * 10, y]), at: [x, y] }) },
    tree: { n: '木と花', re: /桜|木(を|が|も|と|の|陰|かげ)|^木$|花|緑|並木|林|森|植え/, h: 12, d: 'saka', mk: (x, y) => ({ parts: [['trees', x - 24, y, x + 24, y + 6]], at: [x, y] }) },
    bench: { n: '長いいすと台', re: /ベンチ|いす|椅子|イス|座|すわ|休め|休む(所|ところ|場所)|テーブル/, h: 8, d: 'saka', mk: (x, y) => ({ parts: [['table', x, y, .3]] }) },
    road: { n: '道', re: /道|通り|自転車|歩け/, h: 30, road: 1 },
  };
  const ORDER = Object.keys(O);
  const rows = (x, y, n, m) => Array.from({ length: m }, (_, i) => [x, y + i * 10, n]);

  // 道の線。坂の道だけは、地図の標高から引いた線（/triathlon-map/town.json）の写し
  const ROAD = {'tentohiroba': [[90, -188], [100.6, -177.8], [110.1, -164.8], [123.6, -144.7], [131.9, -131.1], [134.9, -124.2], [136.2, -117.0], [134.9, -103.1], [134.9, -97.9], [137.3, -95.1], [142.2, -94.8], [164.3, -99.1], [171.9, -99.5], [178.5, -98.8], [182.9, -96.6], [184.6, -92.6], [185.0, -87.8], [186.4, -83.4], [190.3, -80.1], [196.5, -77.6], [226.8, -67.7], [234.1, -65.0], [239.9, -62.0], [243.5, -58.3], [247.6, -42.2], [253.5, -28.3], [267.0, 9.5], [270.5, 16.6], [274.8, 23.2], [279.9, 29.3], [285.6, 34.9], [298.1, 45.1], [311.4, 54.1], [325.4, 62.1], [326, 62]], 'tentokawa': [[90, -190], [112, -212], [140, -236], [170.0, -250.0], [199.6, -234.1], [207.2, -230.8], [223.1, -225.6], [239.5, -222.2], [264.5, -218.6], [289.6, -216.5], [331.6, -214.6], [348.2, -212.7], [364.2, -208.7], [402, -198]]};
  const drop = (a, b) => !!(P[a].low || a === 'hiroba') !== !!(P[b].low || b === 'hiroba');
  function roadLine(a, b, straight) {
    const A = P[a].at, B = P[b].at, L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (!straight && ROAD[a + b]) return ROAD[a + b];
    if (!straight && ROAD[b + a]) return ROAD[b + a].slice().reverse();
    if (straight) return [A, B];
    const n = Math.max(6, Math.round(L / 14)), nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L, w = Math.min(34, L * .13);
    return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, k = Math.sin(t * Math.PI * 3) * Math.sin(t * Math.PI) * w; return [+(A[0] + (B[0] - A[0]) * t + nx * k).toFixed(1), +(A[1] + (B[1] - A[1]) * t + ny * k).toFixed(1)]; });
  }
  const len = (l) => l.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0);

  // ---------- 言葉を読む ----------
  const norm = (t) => String(t || '').normalize('NFKC').replace(/\s+/g, ' ').trim().slice(0, 200);
  const WANT = /つく|作|建|立て|置|植|ほし|欲し|しよ|お願|おねが|頼|たの(む|み|ん)|敷|引(い|こ|く)|通(し|そ|す)|直|用意|あると|あれば|あったら|たい$|たいな|どうかな|どう\?|を$|へ$|に$|ふや|増や|広げ/;
  const NOT = /好き|嫌い|帰りたい|食べたい|行きたい|会いたい|寝たい|眠い|疲れ|なに\?|何\?|どこ|ある\?|きれい|ありがと|だった|ました/;
  function places(t) {
    const hit = [];
    let s = t;
    for (const k in P) { let m; const re = new RegExp(P[k].re.source, 'g'); while ((m = re.exec(s))) { hit.push({ k: place(k), i: m.index, e: m.index + m[0].length, sea: k === 'umi' }); s = s.slice(0, m.index) + '＿'.repeat(m[0].length) + s.slice(m.index + m[0].length); } }
    return { hit: hit.sort((a, b) => a.i - b.i), rest: s };
  }
  function read(text) {
    const t = norm(text);
    // 「川を渡る」「坂の道」「田んぼ」は、場所でなく物の言葉として先に見る
    const obj = [], used = [];
    const look = (s) => { for (const k of ORDER) { const re = new RegExp(O[k].re.source, 'g'); let m; while ((m = re.exec(s))) if (!used.some(([a, b]) => m.index < b && m.index + m[0].length > a)) { used.push([m.index, m.index + m[0].length]); obj.push({ k, i: m.index, e: m.index + m[0].length }); if (!m[0].length) break; } } };
    const pl = places(t.replace(/(川|岸)を(渡|わた)|向こう岸/g, (x) => '渡し' + '＿'.repeat(Math.max(0, x.length - 2))));
    look(pl.rest);
    obj.sort((a, b) => a.i - b.i);
    const seen = new Set(), os = obj.filter((o) => !seen.has(o.k) && seen.add(o.k));
    // 中心の物：「〜を」「〜が」の前。なければ、いちばん後ろ
    const main = os.find((o) => /^ ?(を|がほ|が欲|がい|って)/.test(t.slice(o.e))) || os[os.length - 1];
    const from = pl.hit.find((h) => /^から/.test(t.slice(h.e))), to = pl.hit.find((h) => /^(まで|へ|に(?!あ))/.test(t.slice(h.e)) && h !== from);
    const near = pl.hit.filter((h) => h !== from);
    return {
      t, o: main && main.k, with: os.filter((o) => o !== main && ['bench', 'tree', 'lamp'].includes(o.k)).map((o) => o.k),
      p: (to || near[near.length - 1] || pl.hit[0] || {}).k, from: from && from.k, sea: pl.hit.some((h) => h.sea),
      straight: /まっすぐ|真っ直ぐ|直線|一直線|近道|最短/.test(t), curve: /曲が|まがる|ゆる|ゆっくり|くねくね|遠回り|カーブ|なだらか/.test(t),
      up: /(2|二) ?階/.test(t), stone: /石(の渡り|の道|で|に)|飛び石/.test(t), plank: /(板|木)(の橋|で|に)|橋に/.test(t),
      want: WANT.test(t) && !/(帰り|食べ|行き|会い|寝)たい/.test(t), not: NOT.test(t),
      move: /動か|移(し|そ|す)|引っこし|引っ越/.test(t), del: /こわし|壊し|なくし|どけ|片づけ|片付け|取りのぞ|撤去/.test(t),
    };
  }

  const T = (s, re) => re.test(s);
  function mood(t) {
    if (T(t, /死にたい|しにたい|消えたい|自殺|自分を傷つけ|リスカ|生きていたくない|いなくなりたい/)) return 'sos';
    if (T(t, /住所|電話番号|本名|line ?id|写真を?送|どこに住ん|会おう|二人きり|ふたりきり/i)) return 'private';
    if (T(t, /セックス|エロ|えっち|エッチ|裸|はだか|パンツ|下着|胸を|脱い|キスし|抱い|付き合って|結婚し|彼女に|彼氏に/)) return 'nope';
    if (T(t, /死ね|殺|ばか|バカ|馬鹿|うざ|きもい|キモい|役立たず|使えない/)) return 'rude';
    if (T(t, /早くしろ|急げ|働け|休むな|さぼるな|寝ないで|徹夜|命令|黙って|だまって|いいからやれ|やれ$/)) return 'push';
    if (T(t, /休も|休ん|休み|休ん?で(いい|ね)|寝よう|ゆっくりし|おやすみ|今日は(もう)?(おわり|終わり)|ひとやすみ/)) return 'rest';
    if (T(t, /ありがと|助かった|感謝|おつかれ|お疲れ/)) return 'thanks';
    if (T(t, /ごめん|すまな|わるかった|悪かった/)) return 'sorry';
    if (T(t, /疲れてない|大丈夫\?|だいじょうぶ\?|元気\?|元気か|無理して|無理し(な|て)|つらくない|調子/)) return 'care';
    if (T(t, /疲れた|しんど|つらい|辛い|さびし|寂し|悲し|かなし|眠れな|いやなこと|落ちこ|落ち込/)) return 'sad';
    if (T(t, /(君|きみ|あなた|ミオ|ゲンタ|ソラ|自分)[はがの、]*.*(ほしい|欲しい|どうしたい|したい|好き|どっち|どう思)/)) return 'want';
    if (T(t, /何が(ほしい|好き|いい)|なにが(ほしい|好き|いい)|どうしたい|好きなもの|どう思う/)) return 'want';
    if (T(t, /すごい|えらい|偉い|上手|じょうず|かわいい|いいね|最高|さすが|きれい|好き/)) return 'praise';
    if (T(t, /面白い|おもしろい|笑|冗談|ギャグ|だじゃれ|www|ｗ|草$/)) return 'laugh';
    if (T(t, /名前|だれ|誰|何歳|自己紹介/)) return 'who';
    if (T(t, /^(こんにち|おはよ|こんばん|はじめまして|やあ|ハロー|hello|hi$|よろしく|もしもし|ただいま)/i)) return 'hello';
    if (T(t, /願い|札|困って|困りごと|必要|足りない/)) return 'wish';
    if (T(t, /町は|町の様子|何を作|なにを作|何をすれば|何ができ|なにができ|どうすれば|わからない|ヘルプ|使い方|次は/)) return 'help';
    return '';
  }

  // ---------- キャラ（せりふは案） ----------
  const C = {
    mio: {
      n: 'ミオ', age: 13, one: 'だれの声もまねできるのに、自分の声でたのめない。', me: 'わたし',
      hi2: ['……え。いま、だれか、しゃべった？', 'だれの声にも、にてない。……はじめてだ、そういうの。', 'ここ、雨坂。こわれた町から来て、作りなおしてるところ。家、ふえてきたよ。', 'ねえ。作ってほしい物があったら、言って。わたし、みんなに伝えるから。'],
      hi: ['……え。いま、だれか、しゃべった？', 'だれの声にも、にてない。まねできないかも。……はじめてだ、そういうの。', 'ここ、雨坂。こわれた町から来た12人で、作りなおしてるところ。まだ、テントが3つだけ。', 'ねえ。作ってほしい物があったら、言って。わたし、みんなに伝えるから。'],
      yes: ['それ、いいね。……みんなにも、聞いてみるね。', 'わかった。{o}、{p}に。言いかた、まねして伝えてくる。', '{o}か。うん。見えた気がする。'],
      bear: ['いいよ。……（いつもより、声が高い）', 'うん、だいじょうぶ。……だいじょうぶって言う時の声だね、いまの。'],
      no: ['……いやだ。あ。いま、わたし、いやって言った。', 'きょうは、やらない。ごめん、じゃなくて。やらない。'],
      go: ['じゃあ、始めるね。大人とAIが重い物。わたしは、みんなの声を集める係。', 'うん。決まったって、言ってくる。'],
      done: ['できたよ。……見て。ほんとに、ある。', 'できた。だれかが「いいね」って言った。まねじゃなくて、ほんとの声で。'],
      road: 'できたよ。はしから、はしまで歩いてみた。足音が、さっきとちがうの。',
      ask: ['ごめん、いまの、うまく聞きとれなかった。「どこに、何を」で言ってくれる？', 'うーん。まねはできるけど、意味がまだ。作りたい物を、もう1回いい？'],
      hello: ['こんにちは。……声さん、って呼んでいい？', 'おはよう。けさ、だれかの「おはよう」より先に、声さんを待ってた。'],
      thanks: ['……うん。どういたしまして、って、自分の声で言えた。', 'こっちこそ。声さんに言われると、どこ見ていいか、わからないね。'],
      sorry: ['ううん。……ううん、じゃないか。ちょっとだけ、いやだった。言えてよかった。', 'いいよ。いまのは、ほんとの「いいよ」。'],
      care: ['だい……ちょっと、つかれてるかも。聞いてくれたから、わかった。', '元気。……息の音、へんじゃないよね？'],
      sad: ['そっか。……何か言うより、ここにいるね。川の音、聞こえる？', '声が、すこし低いね。まねしないよ。そのままで、いいから。'],
      want: ['えっと……どっちでも。……ううん、待って。考えるから、待ってて。', 'わたし？……みんなは、って言いかけた。うん。あとで、ちゃんと言う。'],
      praise: ['え、ほんと？ ……いまの、もう1回言って。ちがう、まねするんじゃなくて。', 'それ、いいね。って、いつもはわたしが言うほうなのに。'],
      laugh: ['ふふ。いまの笑いかた、覚えた。', 'それ、おじさんの前でも言って。ぜったい、荷車が止まるから。'],
      who: ['ミオ。13歳。だれの声でも、まねできるよ。自分の声は……練習中。'],
      rest: ['うん、休もう。……声さんが言ってくれるまで、休むって言葉、忘れてた。', 'じゃあ、きょうは何も作らない日。川まで歩いて、石をひろって、帰ってきた。'],
      push: ['……いいよ。（いつもより、声が高い）'], rude: ['……その声は、まねしたくない。'],
      tell: ['ねえ。きのうの「いいよ」、半分くらい、うそだった。言っとくね。', 'わたし、みんなの好きな食べ物、全部言えるの。自分のだけ、聞かれると止まる。', 'この星のキーホルダー、だれにも合わせないで選んだの。9つ目で、やっと。', 'おばあさんの「だいじょうぶ」、きょうは本当の音だった。うれしくて、だれかに言いたかった。', '声さんの声、まねしないって決めた。1つくらい、まねできない声があるの、いいなと思って。', '……これ、すき。この町。あ。いまの、だれのまねでもない。', 'だれかのまねをしてると、ぜんぶうまく言えるのに。自分の声だと、すぐ止まっちゃう。', '1人でいる時、茶わんの音とか、雨の音とか、ぜんぶ覚えてるんだ。まねは、しないけど。', '名前を呼ばれた時、自分の声で「はい」って言えるようになるまで、もう少し待って。'],
    },
    genta: {
      n: 'ゲンタ', age: 13, one: '声は町でいちばん大きいのに、「わからない」だけ言えない。', me: 'おれ',
      hi2: ['だれだ！ ……いま、だれか言ったよな？ 言ったよな！', 'おれより先に声を出すやつ、はじめてだ！', 'ここは雨坂！ みんなで町を作ってる！ 見ろよ、家だ！ 道だ！', '何か作りたい物、言ってくれ！ おれが、いちばん遠くまで伝えるから！'],
      hi: ['だれだ！ ……いま、だれか言ったよな？ 言ったよな！', 'おれより先に声を出すやつ、はじめてだ！', 'ここは雨坂！ 12人で町を作ってる！ いまあるのは、テントが3つと、おれの声！', '何か作りたい物、言ってくれ！ おれが、いちばん遠くまで伝えるから！'],
      yes: ['おう！ {o}だな！ {p}だな！ まかせろ！', 'よし、{o}！ みんなー！ ……あ、まだ相談してなかった。', 'わかった！ ……だいたい、わかった！'],
      bear: ['お、おう。……やる。やるって言ったら、やる。', 'わかりました！ ……（声が、いつもより小さい）'],
      no: ['……やらない。きょうは、声が出ない。', 'いやだ！ ……って、でっかく言えた。'],
      go: ['始めるぞー！ 重いのは大人とAI！ おれは声の係！', 'よーし、決まり！ 町じゅうに言ってくる！'],
      done: ['できたー！！ ……見たか！ 見たよな！', 'できた！ おれ、くぎを3本わたした！ 3本もだ！'],
      road: 'できたー！！ いちばんに走った！ ……2番だった。ねこが、先にいた。',
      ask: ['わか……らん！ 「どこに、何を」で言ってくれ！', '聞こえた！ 聞こえたけど、どういう意味だ？ 作りたい物を、もう1回たのむ！'],
      hello: ['おう！ 声！ きょうも聞こえてるぞ！', 'おはよう！ いまので、川の向こうの鳥が起きた！'],
      thanks: ['へへ。……もう1回言ってくれ。いや、いい。聞こえた。', 'おれ、声を出しただけだぞ！ でも、もらっとく！'],
      sorry: ['いいって！ ……でも、ちょっと、びくっとした。', 'おう。言ってくれて、よかった。'],
      care: ['元気だ！ ……声が大きいから、元気に見えるだけかも。', 'だいじょうぶ！ ……すわって言うと、ちょっと、ちがうな。'],
      sad: ['……そっか。小さい声で、いるな。おれ、小さい声も出せるんだ。', 'わかる、って言うと、うそになるかもしれないから。わからないけど、ここにいる。'],
      want: ['おれ？ おれは、みんなが……いや。ちょっと待て。考えたこと、なかった。', 'えーと。わ、わか……。あとで言う！'],
      praise: ['だろ！ ……ほんとに？', '声！ いまの、みんなの前でも言ってくれ！ おれにしか聞こえないんだった！'],
      laugh: ['ははは！ 待て、いまの、あとで説明してくれ！', 'それ、いただき！ 朝のあいさつにする！'],
      who: ['ゲンタ！ 13歳！ 声の大きさなら、雨坂でいちばん！'],
      rest: ['休む！ ……休むって、何すればいいんだ？ 寝ころんでみた。空、広いな。', 'きょうは小声の日だ。（それでも、けっこう大きい）'],
      push: ['は、はい！ ……はい。'], rude: ['……でかい声で言われるの、おれ、にがてなんだ。'],
      tell: ['なあ。さっきAIに「わかりました！」って言ったけど、半分もわかってなかった。あとで、もう1回聞きに行った。', 'このメガホン、音は出ない。こわれてる。でも、持ってると、言える気がする。', 'おれの声、じゃまな時あるだろ。あったら、言ってくれ。小さくするから。', 'けさ、荷車のおじさんに「わからない」って言えた。おじさん、2回教えてくれた。おこらなかった。', '声はさ、おれの声が大きくなくても、聞いてくれる気がする。', '……この町、好きだ。いまのは、小さい声で言いたかった。', 'ほんとはさ、知らないことだらけなんだ。大きい声を出しとけば、平気な気がして。', 'さっきの計算、ぜんぜん合ってなかった。……あー、言ったら、耳が熱い！', 'わからないことを聞いても、怒られないんだな。……おれ、ちょっと安心した。'],
    },
    sora: {
      n: 'ソラ', age: 16, one: 'みんなを笑わせるのに、自分が休んでいないことに気づかない。', me: 'ぼく',
      hi2: ['はい、雨坂です。……あれ、だれもいない。ぼく、いま返事したよね。', '声だけ？ 便利だなあ。くつ、ぬれないもんね。', 'ここは、作っている途中の町です。家と、市場と、冗談があります。', 'ほしい物があったら、どうぞ。お代は、笑い声でけっこうです。'],
      hi: ['はい、雨坂です。……あれ、だれもいない。ぼく、いま返事したよね。', '声だけ？ 便利だなあ。くつ、ぬれないもんね。', 'ここは12人の町です。テントが3つ、たき火が1つ、冗談は毎日1つ。', 'ほしい物があったら、どうぞ。お代は、笑い声でけっこうです。'],
      yes: ['はい、{o}ひとつ。{p}にお届けですね。', 'いいね。ぼくがやっとくよ。……って言うと、しかられるんだ。みんなに聞こう。', '{o}か。できたら、いちばんに冗談を言いに行く。'],
      bear: ['うん、やるよ。平気、平気。……（笑っているけど、息を止めている）', 'はいはい、おまかせを。……あれ、次の冗談が出てこない。'],
      no: ['ごめん。きょうは、やめとく。……冗談、なしで。', 'やらない。ぼくが「やらない」って言うの、めずらしいでしょ。'],
      go: ['じゃ、始めます。重い物は大人とAI、ぼくはお茶とたいくつの係。', '決まり。水筒、いっぱいにしてくる。'],
      done: ['できました。ほら、ちゃんと立ってる。ぼくより、しせいがいい。', 'できたよ。最初に使った人が、ちょっと笑ってた。1日1回、達成。'],
      road: 'できました。歩いてみたら、冗談を3つ言えるくらいの長さだった。',
      ask: ['うまく聞こえなかったな。「どこに、何を」だと、ぼくでもわかる。', 'むずかしい注文だ。作りたい物の名前だけ、もう1回くれる？'],
      hello: ['いらっしゃい。きょうの冗談は、まだ仕込み中です。', 'おはよう。冷蔵庫がないのに、ただいまって言っちゃったよ、テントに。'],
      thanks: ['……どうも。そこは笑うところなんだけど、ふつうにうれしいな。', 'いえいえ。お代は、いまのでいただきました。'],
      sorry: ['いいよ。……ちょっとだけ、きいた。言ってくれたから、もう平気。', '気にしないで。これは、ほんとのほう。'],
      care: ['元気だよ。……って、すぐ言うんだよね、ぼく。うん。ちょっと、ねむい。', 'ぼく？ ……聞かれる側になるの、なれてないな。'],
      sad: ['そっか。じゃあ、きょうは笑わせない。お茶だけ、ここに置いとくね。', '無理に元気出さなくていいよ。ぼくが言うと、変かな。'],
      want: ['ぼく？ みんなが笑ってれば……あれ。それ、ぼくのほしい物じゃないね。', 'うーん。……1回、だれかに先に「休め」って言われたい、とか。'],
      praise: ['わ、まじめにほめられた。受け身がとれない。', 'それ、紙に書いてくれたら、水筒にはっとく。'],
      laugh: ['あ、笑った。きょうのぶん、達成。', 'だめだ、思い出し笑いが……ちょっと、待って……。'],
      who: ['ソラです。16歳。仕事は、みんなを1日1回笑わせること。給料は、ありません。'],
      rest: ['休む？ ……そうか、休んでいいのか。水筒のお茶、はじめて、あたたかいうちに飲んだ。', 'じゃあ、きょうは何もしないをします。……むずかしいな、これ。'],
      push: ['はーい。……（冗談が、出てこない）'], rude: ['……うん。いまのは、笑えないやつだ。'],
      tell: ['きょう、3人ぶん手伝った。4人目がぼくだって、気づいたの、さっき。', 'ぼくの冗談、半分は、しーんとするのがこわいから言ってる。内緒じゃないけど、言ったことなかった。', 'この水筒ね、いつも人にあげて、自分のぶんがなくなる。きょうは、先に飲んだ。', 'きょうは「手伝って」って言えた。荷車のおじさん、うれしそうだったよ。なんでだろうね。', '声の人がいると、しーんとしてても、平気だな。', '……ぼく、この町、好きだよ。おちは、ありません。', '冗談を言ってるあいだは、だれもぼくの目の下のくまに気づかない。だから、楽なんだ。', '夜中に目が覚めると、また何か直したくなってさ。朝まで寝るのが、いまの目標。', 'きょうは、ほうきを壁に立てかけて、座ってみた。まだ慣れなくて、そわそわする。'],
    },
  };
  const WHO = { ai: '町のAI', oji: '荷車のおじさん', oba: 'おばあさん', hata: '畑の人', fune: '舟の人', hoken: '保健の人', ko: '小さい子', fuda: '願いの札' };

  // ---------- 願いの札 ----------
  const W = [
    { id: 'seat', t: '坂で、ひと休みできる所がほしいです。', who: 'oba', o: ['bench', 'hut', 'stairs'], ok: '「ここで休むとね、川が見えるの。知らなかったわ。」' },
    { id: 'cart', t: '荷車を押して上がれる道を、おねがいします。', who: 'oji', o: ['road'], ok: '「きょう、1回も止まらずに上がれたよ。……いや、1回だけ止まった。景色がよくてね。」' },
    { id: 'home', t: '帰りたい日があります。', who: 'fuda', word: 1, ok: '次の朝、札のうらに小さく「読みました」と書いてありました。' },
    { id: 'green', t: 'あたたかい汁に入れる、菜っぱがほしい。', who: 'hata', o: ['veg', 'market', 'shop'], ok: '「きょうの汁は、緑だよ。おかわり、あるよ。」' },
    { id: 'play', t: 'あめのひも、あそびたい。', who: 'ko', o: ['park', 'hall', 'hut', 'school'], ok: '「きょう、3回あそんだ。あしたは、4回。」' },
    { id: 'dark', t: '夜、トイレに行く道が暗いです。', who: 'hoken', o: ['lamp', 'sun'], ok: '「ゆうべは、だれもつまずかなかったよ。」' },
    { id: 'none', t: 'きょうは、とくに願いがありません。', who: 'fuda', word: 1, ok: '札は、そのままはってあります。だれかが、横に小さな花の絵をかきました。' },
    { id: 'boat', t: '川の向こうに、灯が見えた気がする。', who: 'fune', o: ['ferry', 'pier', 'tower'], ok: '「見まちがいじゃなかった。向こうにも、火をたく人がいたよ。」' },
    { id: 'post', t: '前の町にいる妹に、元気だと言いたい。', who: 'oba', o: ['desk', 'road'], ok: '「返事が来たの。字が、大きくなってたわ。」' },
    { id: 'book', t: 'もう1回読みたい本があります。題名は忘れました。', who: 'hoken', o: ['school', 'hall'], ok: '「題名、まだ思い出せないけど、表紙が青かったのは思い出したよ。」' },
  ];

  // ---------- 計画と、賛成・反対 ----------
  const pick = (S, a) => a[(S.n * 7 + Math.floor(S.day) * 3 + a.length) % a.length];
  // 場所の名前。知っている場所から90mより遠ければ、町の東西南北で言う
  const near = (p) => { const a = P[p.p].at; if (!p.xy || Math.hypot(a[0] - p.xy[0], a[1] - p.xy[1]) <= 90) return P[p.p].n; const x = p.xy[0] - P.tento.at[0], y = p.xy[1] - P.tento.at[1]; return '町の' + (Math.abs(x) > Math.abs(y) ? (x > 0 ? '東' : '西') : y > 0 ? '北' : '南'); };
  const fill = (s, p) => (O[p.o].road ? s.replace('{p}に', '{p}まで') : s).replace('{o}', O[p.o].n).replace('{p}', p.p ? near(p) : 'いい所');
  const nextSlot = (S, p) => { const u = new Set(S.built.filter((b) => b.p === p && !O[b.o].fix && !O[b.o].road).map((b) => b.s)); return P[p].s.findIndex((_, i) => !u.has(i)); };
  // みんなの図面集（2027-01-02 本人「全文明の開発、発展が加速するように」）：同じ種類の物は、2回目から短い時間で作れる
  // times は 1回目、2回目、3回目…の倍率（最後の数がそのあともずっと）。共有フォルダ economy の「工事の費用.json」（図面集）の写し
  // off は図面で早くならない仕事（土を動かす物）。小道と坂の倍率にはかけない。SAME は、公式の町にもうある同じ物：1つ目にだけ効く
  const DRAW = { times: [1, .9, .85, .81, .78, .76, .74, .73, .72, .7], off: ['road', 'rice', 'veg', 'tree'] }, SAME = { house: 'house', shop: 'shop', station: 'station', hut: 'hut' };
  const made = (S, o) => S.built.filter((b) => b.o === o && !b.wait).length, had = (o) => (G && SAME[o] ? (G.parts || []).filter((p) => p[0] === SAME[o]).length : 0);
  const again = (S, o) => {
    if (DRAW.off.includes(o) || O[o].road) return 1; const n = made(S, o), k = DRAW.times[Math.min(Math.max(n, had(o) ? 1 : 0), DRAW.times.length - 1)];
    return n && S.day - Math.max(...S.built.filter((b) => b.o === o && !b.wait).map((b) => b.d)) > 365 ? 1 - (1 - k) / 2 : k; // 1年より長くあくと、少しわすれて、へる分が半分
  };
  function makePlan(S, r, old) {
    const o = r.o || (old && old.o); if (!o) return null;
    const q = O[o], p = { o, m: Object.assign({}, old && old.o === o ? old.m : {}), with: [...new Set([...(old && old.o === o ? old.with : []), ...r.with])].filter((k) => k !== o) };
    if (r.stone) p.m.stone = 1; else if (r.plank) delete p.m.stone; if (r.straight) { p.m.straight = 1; } if (r.curve) delete p.m.straight;
    if (q.road) {
      p.p = r.p || (old && old.o === o && old.p) || 'hiroba'; p.from = r.from || (old && old.o === o && old.from) || 'tento';
      if (p.p === p.from) p.from = p.p === 'tento' ? 'hiroba' : 'tento';
      if (G && G.h) way(S, p); const l = p.l || roadLine(p.from, p.p, p.m.straight); p.h = Math.max(6, p.w || Math.round(len(l) / 10)); p.len = Math.round(len(l) / 10) * 10;
    } else {
      p.p = q.fix || r.p || (old && old.p) || q.d; p.h = q.h; if (o === 'house' && (r.up || p.m.up)) { p.m.up = 1; p.h = Math.round(p.h * 1.3); } const full = p.h, k = o === 'bridge' ? 1 : again(S, o); if (k < 1) { p.h = Math.max(1, Math.round(full * k)); p.quick = [full - p.h, made(S, o) ? 1 : 0]; }
      if (q.fix && r.p && r.p !== q.fix) p.water = 1;
      if (q.kind && G && G.h) lot(S, p, r.p || (old && old.o === o && old.ask)); else p.s = q.fix ? 0 : nextSlot(S, p.p);
    }
    p.h += p.with.reduce((s, k) => s + O[k].h, 0); p.d = Math.max(1, Math.ceil(p.h / DAY));
    return p;
  }
  // ---------- 道、家、店の部品：子どもとAIが、地図を見て場所を決める ----------
  const WHY = { river: '川に近すぎます', flood: '大雨の日に、水がつく高さです', steep: '坂が急すぎます', hill: '山や坂の土地なので、平地より費用がかかります', keep: '飲み水を守る土地か、残すと決めた土地です', ai: 'AIだけの区域です', work: '物を作る区域です', field: '畑か、持ち主のいる土地です', busy: 'もう、ほかの物でいっぱいです', dry: '田に水を引くには、高すぎます', noise: '家に近くて、音がひびきます', far: '道から遠すぎます' };
  const FIT = { works: '家からはなれているから、音もひびかない。', station: '荷車も人も、集まりやすい。', park: '家から、すぐ来られる。', veg: '水はけも、いい。' };
  const HOME = P.tento.at, nearest = (x, y) => Object.keys(P).filter((k) => !P[k].as).sort((a, b) => Math.hypot(P[a].at[0] - x, P[a].at[1] - y) - Math.hypot(P[b].at[0] - x, P[b].at[1] - y))[0];
  // 自分の町にたのんだ物も、じゃまな物と道にふくめる
  function look(S) { const m = shape(S, true, true), roads = G.roads.concat(m.roads), busy = (x, y, r) => busyAt(x, y, r) || m.parts.some((p) => !['trees', 'mark'].includes(p[0]) && Math.hypot(p[1] - x, p[2] - y) < r + 9) || m.roads.some((l) => l.p.some((q) => Math.hypot(q[0] - x, q[1] - y) < Math.min(r, 14) * .8 + 2)); return { at: SITE({ ...G, roads, fields: (G.fields || []).concat(m.fields) }, HOME), busy, homes: G.parts.concat(m.parts).filter((p) => ['house', 'longhouse', 'tent', 'clinic'].includes(p[0])).map((p) => [p[1], p[2]]) }; }
  function lot(S, p, ask) {
    const v = look(S), q = O[p.o], r = wide(p.o); let f = ask ? (P[ask].hill ? { why: 'hill' } : v.at.find(q.kind, r, { at: P[ask].at, busy: v.busy, homes: v.homes })) : v.at.find(q.kind, r, { busy: v.busy, homes: v.homes }); p.s = 0; if (ask) p.ask = ask; if (ask && f.why) { p.no = f.why; f = v.at.find(q.kind, r, { busy: v.busy, homes: v.homes }); } if (f.why) { p.s = -1; return; }
    p.xy = [f.x, f.y]; p.l = f.l; p.road = f.road; p.up = f.up; if (p.no || !ask) p.p = nearest(f.x, f.y); p.h = Math.round(p.h * f.m) + Math.max(1, Math.round(len(f.l) * v.at.LANE));
  }
  function way(S, p) {
    const v = look(S), A = P[p.from].at, B = P[p.p].at, st = v.at.straight(A, B); if (p.m.straight) { if (st.why) { delete p.m.straight; p.no = st.why; } else { p.l = [A, B]; p.w = st.work; return; } }
    const o = v.at.route(A, B, { busy: v.busy }), n = v.at.route(A, B, { busy: v.busy, fresh: 1 }); if (!o || !n) { p.none = 1; return; } const ten = (x) => Math.round(x / 10) * 10, was = ten(o.total); let r = null;
    if (o.fresh > 15) { r = o; if (o.fresh < o.total * .7) p.add = ten(o.fresh) || 10; } else if (n.l && n.total < o.total * .85) { r = n; p.cut = [was, ten(n.total)]; if (n.fresh < n.total * .7) p.add = ten(n.fresh) || 10; } else { p.on = was; p.why = st.why; }
    if (r) { p.l = r.l; p.w = r.work; if (r.over.length) { // 沢をわたる：5mまでは板の橋（14×長さ、大雨でもほとんど通れる）、それより広いか、石がいい時は石の渡り（4×はば）
      p.x = r.over.map((v) => { const k = v.w <= 5 && !p.m.stone ? 1 : 0; return [...v.l, k, v.w, Math.round(k ? 14 * v.w : 4 * v.w)]; }); p.w += p.x.reduce((a, v) => a + v[6], 0); const dry = v.at.route(A, B, { busy: v.busy, dry: 1 }); p.dry = dry ? [Math.max(0, ten(dry.total - r.total)), dry.work] : 0; } if (r.total > st.len * 1.12 && (st.why || st.work > r.work)) p.turn = [st.why, Math.round(st.g * 100), st.work, r.work]; }
  }
  const big = (d) => (d === 1 ? '1日' : d + '日');
  function opinions(S, p) {
    const a = [], q = O[p.o], low = p.xy ? p.o === 'rice' : p.p && P[p.p].low, add = (w, y, t, why, fix) => a.push({ w, y, t, why, fix }), has = (o) => S.built.some((b) => b.o === o);
    if (p.o === 'bridge') { add('fune', -1, (already('ferry') || has('ferry') ? '渡し舟が、もうある。' : '渡し舟なら、90時間でできる。') + '橋は、舟の何十倍も手がかかるぞ。', '木の橋は、10年から15年でかけかえだ。手入れだけで、毎年200時間くらいかかる。'); add('ai', 0, 'むこう岸は低いので、大水の日はわたれません。いまは、AIだけの区域です。', '大雨の日と次の日は、橋の入口を閉めます。'); }
    if (p.x) { const l = p.x[0], n = p.x.length, h = p.x.reduce((a, v) => a + v[6], 0); add('ai', 0, '沢を' + n + '回わたります。はば' + Math.round(l[5]) + 'mの所に、' + (l[4] ? '板の橋' : '石の渡り') + 'を作るので、' + h + '時間ふえます。' + (l[4] ? '「石にして」と言えば' + Math.round(p.x.reduce((a, v) => a + 4 * v[5], 0)) + '時間ですみますが、大雨の日は通れません。' : '大雨の日と次の日は、通れません。') + (p.dry && p.dry[0] ? 'よけて回ると、' + p.dry[0] + 'm遠くなります。' : p.dry ? '' : 'よけて回る道は、ありません。'), 'どのわたり場にも、「ここまで水が来たら、わたらない」印を立てます。子どもは、大人といっしょです。'); }
    if (q.road) {
      if (p.m.straight && !p.l && drop(p.from, p.p)) add('oji', -1, 'まっすぐは近い。でも急だ。荷車は、とちゅうで下がってくるよ。', 'ここの坂は、下まで14mくらい低くなるんだ。まがりながら下りれば、押して上がれる。', { curve: 1 });
      else if (drop(p.from, p.p)) add('oji', 1, 'まがる道なら、荷車を押して上がれる。遠回りのぶんは、景色を見るよ。', '坂は、少し長いほうが、体には近いんだ。');
      else add('oba', 1, '平らな道は、つえの音がいいの。', 'でこぼこだと、足もとしか見られないもの。');
    }
    if (q.hard && low && !p.xy) add('ai', -1, 'ここは低い土地です。大雨の日に、水がつくことがあります。高い所をすすめます。', '川の水は、強い雨のあとに上がります。流されて困らない物だけを、低い所に置くと安全です。', { p: p.p === 'kawa' ? 'tento' : 'nishi' });
    if (q.hard && P[p.p].hill && !p.xy) add('ai', -1, '山には、平地より費用がかかります。平地がまだ空いています。', '坂では、土を切って平らにする仕事がふえます。平地なら、その時間を建物に使えます。', { p: 'tento' });
    if (p.no) add('ai', 0, (q.road ? (p.no === 'river' ? 'まっすぐだと、川にあたります。' : 'まっすぐだと、坂が急すぎて、道を作れません。') : P[p.ask].n + 'は、' + WHY[p.no] + '。') + '別の所をえらびました。', q.road ? (p.no === 'river' ? '大きな川は、道ではわたれません。橋をかけると、作業' + O.bridge.h + '時間です。' : '荷車が通れるように、坂は8%まで、短い所だけ12%までにする決まりです。') : '使える平地を先に使います。' + (p.o === 'rice' ? '田は、川から水を引ける低い平地に作ります。' : '大水の線より低い所、川のそば、山、残す土地には、作らない決まりです。'));
    if (p.o === 'works') add('oji', 1, '屋根の下で直せるなら、荷車も長くもつよ。', '道具を出したまま休める所が、いるんだ。');
    if (p.o === 'station') add('oba', 1, '待つ所に屋根があると、雨の日も出かけられるわ。', '立って待つのは、歩くより、つかれるの。');
    if (p.o === 'shop') add('oba', 1, '近くにお店があると、歩く用事ができるわね。', '買う物がない日も、行くと思うわ。');
    if (p.o === 'rice' && !low) add('hata', -1, '田んぼは水をためるからね。高い所だと、水を運ぶだけで日がくれるよ。', '低い平地なら、川の水がそのまま入るんだ。', { p: 'ta' });
    if (p.o === 'rice' && low) add('hata', 1, 'いい土だよ。秋には、新米が食べられる。', '水がつく所は、家にはこまるけど、米にはうれしいんだ。');
    if (p.o === 'veg') add('hata', low ? -1 : 1, low ? '野菜は、水につかるとくさってしまう。もう少し高い所がいいな。' : 'うん、水はけがいい。まずは葉っぱの物から始めよう。', low ? '米は水が好き。野菜は、足がぬれるのがきらいなんだ。' : '早い物なら、1か月で食べられるからね。', low ? { p: 'nishi' } : null);
    if (p.o === 'market') low ? add('fune', 1, '川べりなら、舟からそのまま荷をおろせるな。', '重い物ほど、水の上を運ぶと軽いんだ。屋根は布だから、大雨の前に動かせる。') : add('oba', 1, '近くにお店があると、歩く用事ができるわね。', '買う物がない日も、行くと思うわ。');
    if (p.o === 'pier' || p.o === 'ferry') add('fune', 1, p.o === 'ferry' ? 'つなを張れば、こがなくてもわたれる。子どもは、大人と一緒にな。' : '舟が1つあれば、町の大きさは倍になる。', '川は、じゃまな所じゃない。いちばん古い道だよ。');
    if (p.o === 'tower' && p.p !== 'oka') add('ai', 0, '作れます。小山の上なら、同じ高さの台で、川まで見えます。', '小山は、ここより高いからです。低い台でも、遠くが見えます。', { p: 'oka' });
    if (p.o === 'tower' && p.p === 'oka') add('hoken', 1, 'いいね。大雨の日に、川を見に行かなくてすむよ。', '川の様子は、近くで見ると、いちばんあぶないんだ。');
    if (p.o === 'park') low && p.p === 'kawa' ? add('hoken', -1, '川のすぐそばで遊ぶのは、心配だな。', '小さい子は、ボールしか見ていないからね。', { p: 'tento' }) : add('ko', 1, 'やったあ。さくは、ねこが通れるやつにして。', 'ねこも、あそぶから。');
    if (['hall', 'clinic', 'school'].includes(p.o) && !low) add(p.o === 'clinic' ? 'hoken' : 'oba', 1, p.o === 'clinic' ? '助かるよ。いまは、薬の箱がまくらのとなりなんだ。' : p.o === 'hall' ? '雨の日も、みんなでごはんが食べられるわね。' : '本はね、ぬれなければ、100年もつのよ。', p.o === 'clinic' ? '具合の悪い人には、静かな部屋がいるからね。' : 'テントだと、話し声がつつぬけでしょう。集まる所があると、1人にもなれるの。');
    if (p.o === 'house' && !low) add('oba', 1, 'みんなでねるのも楽しいけれど、冬の前に、自分のかべがほしいわ。', 'ねる所があたたかいと、朝の機嫌がちがうもの。');
    if (['tree', 'bench', 'fire', 'lamp', 'hut', 'wash', 'stairs', 'ama', 'water', 'sun', 'desk'].includes(p.o) && !a.length) add(...({
      tree: ['oba', 1, '花がさくころ、わたしは何歳かしら。……植えましょう。', '自分が見られなくても、だれかが見るでしょう。'], bench: ['oba', 1, 'いすが1つあるだけで、遠くまで行けるのよ。', '休める所までなら歩ける、と思えるから。'],
      fire: ['ko', 1, 'いも、やく？ やくよね？', 'ひは、いもをやくところだから。'], lamp: ['hoken', 1, '足もとだけ照らすのがいいね。星が見えるから。', '明るすぎると、ねむれなくなるんだ。'],
      hut: ['oji', 1, '屋根があれば、雨の日も荷が置ける。', 'ぬれた荷は、倍重いからね。'], wash: ['hoken', 1, '手が洗える町は、病気が少ない町だよ。', '飲む水とは、分けておくんだ。'], stairs: ['ko', 1, 'すわるだんと、のぼるだんがあるの？ いいね。', 'まちあわせに、つかう。'],
      ama: ['ai', 1, 'わたしが棚を見ます。お金のない人には、時間で払える札を用意します。', '手伝った時間も、物と同じように数えられるからです。'], water: ['hoken', 1, 'まず水。これは、だれも反対しないよ。', '1人1日15Lが、くらしのいちばん下の目安なんだ。'],
      sun: ['ai', 1, '晴れた日の電気を、夜に残せます。', 'いまは、夜の前に使い切ってしまうからです。'], desk: ['ai', 1, '小さいお願いは、わたしがすぐ作ります。大きいお願いは、みんなに相談します。', '小さい声の人の願いも、同じ大きさの札に書けます。'],
    })[p.o]);
    if (p.h > 200 && !S.saidBig) add('hata', 0, big(p.d) + 'かかるのか。そのあいだ、畑の手が足りなくなるな。……がんばれば、できるよ。', '1日は、だれにも同じだけしかないからね。');
    if (!['house', 'water', 'veg', 'hall', 'fire', 'road', 'bench', 'tree'].includes(p.o) && !has('house') && !has('hall') && S.built.length >= 4 && !S.saidHome && !had('house')) add('hoken', 0, 'いいと思う。でも、そろそろ、テントじゃない所でねたい人がいるよ。', '夜は、まだ寒いからね。言いにくいから、ぼくが代わりに言ったんだ。');
    if (S.built.filter((b) => b.o === p.o).length && !q.road && !p.xy) add('ai', 0, O[p.o].n + 'は、もう1つあります。2つあると、分かれて使えます。', 'こわれた時の、代わりにもなります。');
    return a.slice(0, 3);
  }

  // ---------- 進める ----------
  function newGame(rnd) { const ids = Object.keys(C); return { v: 1, born: Date.now(), id: ids[Math.floor((rnd || Math.random)() * ids.length) % ids.length], day: 1 + 7 / 24, n: 0, near: 0, stress: 0, built: [], plan: null, wish: null, done: [], told: 0, log: [] }; }
  const say = (w, t, side, more) => Object.assign({ w, t }, side != null ? { side } : {}, more || {});
  function propose(S, p, out, lead) {
    const c = C[S.id];
    if (p.on || p.none) { S.plan = null; out.push(say('ai', P[p.from].n + 'から' + P[p.p].n + (p.on ? 'までは、もう道でつながっています。約' + p.on + 'mです。' + ({ steep: 'まっすぐな近道は、坂が急で、荷車が通れません。', river: 'まっすぐな近道は、川にあたります。' }[p.why] || '') : 'までは、荷車が通れるゆるい道を、引ける所が見つかりません。')), say(S.id, { mio: 'ほかに、歩きにくい所、ある？ 聞いてくる。', genta: 'ほかに、どこへ行きたい？ 言ってくれ！', sora: 'ほかの行き先も、うけたまわります。' }[S.id])); return; }
    if (p.s === -1) { S.plan = null; out.push(say(S.id, pick(S, c.ask)), say('ai', P[p.p].n + 'は、もういっぱいです。ほかの場所を教えてください。')); return; }
    const a = opinions(S, p), bad = a.some((x) => x.y < 0);
    S.plan = Object.assign(p, { bad: bad ? 1 : 0 });
    if (p.no === 'hill') out.push(say(S.id, { mio: '山は、時間がいっぱいかかるの。……こっちの平らな所に、しよう？', genta: '山は大変だ！ 費用がかかる！ こっちの平地にしよう！', sora: '山は高くつくんだ、標高だけに。こっちの平地にしませんか。' }[S.id]));
    else if (p.no === 'noise' || p.no === 'dry') out.push(say(S.id, p.no === 'noise' ? { mio: 'そこだと、音が、ねている人に聞こえちゃう。……はなれた所、見つけてきた。', genta: 'そこは反対だ！ 音がうるさい！ かわりに、はなれた所を見つけた！', sora: 'ごめん、そこだと音がひびくよ。はなれた所を、歩いて見てきた。' }[S.id] : { mio: 'そこは、水が、のぼってこないの。……低い所、見つけてきた。', genta: 'そこは反対だ！ 水がとどかない！ かわりに、低い所を見つけた！', sora: 'ごめん、そこまで水が来ないんだ。低い所を、歩いて見てきたよ。' }[S.id]));
    else if (p.no && !O[p.o].road) out.push(say(S.id, { mio: '……そこは、いやだ。水とか、坂とか、こわい。ほかの所、見つけてきた。', genta: 'そこは反対だ！ あぶない！ かわりに、いい所を見つけた！', sora: 'ごめん、そこは賛成できないな。かわりの所を、歩いて見てきたよ。' }[S.id]));
    else if (lead !== false) out.push(say(S.id, fill(pick(S, bad && S.id === 'mio' ? c.yes.slice(1) : c.yes), p)));
    if (p.xy) out.push(say(S.id, { mio: '{n}、歩いて見てきたよ。', genta: '{n}、走って見てきた！', sora: '{n}、見てきました。' }[S.id].replace('{n}', near(p) + 'のあたり') + '道まで' + p.road + 'mで、' + (p.o === 'rice' ? '川の水を引ける、低い平地。' : '大水の線より' + p.up + 'm高い。') + (FIT[p.o] || '') + { mio: p.o === 'house' ? 'ここなら、安心して、ねむれると思う。' : 'ここが、いいと思う。', genta: 'ここだ！', sora: p.o === 'rice' ? 'くつは、ぬれます。' : 'くつも、ぬれません。' }[S.id]));
    if (p.cut) out.push(say(S.id, { mio: '今の道だと{a}m。ここを通れば、{b}mで行けるよ。', genta: '今の道は{a}m！ ここなら{b}mだ！', sora: '今の道は{a}m、こっちは{b}m。冗談ひとつぶん、近い。' }[S.id].replace('{a}', p.cut[0]).replace('{b}', p.cut[1])));
    if (p.turn && !p.no) out.push(say('ai', p.turn[0] === 'river' ? 'まっすぐだと川にあたるので、回り道にします。' : p.turn[0] ? 'まっすぐだと、坂が急すぎて作れません。ゆるい所を回ります。' : 'まっすぐだと、坂が' + p.turn[1] + '%で、作業' + p.turn[2] + '時間です。ゆるい所を回ると、' + p.turn[3] + '時間ですみます。'));
    if (p.water) out.push(say('ai', O[p.o].n + 'は、水のある所にしか作れないので、川べりで考えます。'));
    if (p.quick) out.push(say(S.id, (p.quick[1] ? { mio: '前に作ったから、作りかた、覚えてるよ。', genta: '前に作ったから、早いぞ！　', sora: '前に作ったからね。図面が、もうあるんだ。' } : { mio: '町の人が、前に作った図面を、かしてくれたよ。', genta: '町の図面がある！ 早いぞ！　', sora: '町の図面集に、のってたよ。借りてきた。' })[S.id] + '作業が' + p.quick[0] + '時間、短くなる。'));
    for (const x of a) out.push(say(x.w, x.t, x.y));
    const what = p.add ? P[p.from].n + 'から' + P[p.p].n + 'まで行けるように、今の道に約' + p.add + 'mを足します' : O[p.o].road ? P[p.from].n + 'から' + P[p.p].n + 'まで、約' + p.len + 'mの' + (p.m.straight ? 'まっすぐな' : 'ゆっくり曲がる') + '道' : p.o === 'bridge' ? '川べりからむこう岸へ、長さ58mの木の橋' : near(p) + 'に、' + nm(p) + (p.xy ? '。今の道から、小道もつなぎます' : '');
    out.push(say('ai', what + (p.with.length ? '。' + p.with.map((k) => O[k].n).join('と') + 'もつけます' : '') + '。作業' + p.h + '時間です。みんなで分けて、' + (p.h < DAY ? span(Math.max(1, Math.ceil(p.h / DAY * 11 - 1e-6))) : big(p.d)) + 'かかります。', null, { ask: 1 }));
    if (a.some((x) => /手が足りなく/.test(x.t))) S.saidBig = 1;
    if (a.some((x) => /テントじゃない/.test(x.t))) S.saidHome = 1;
  }
  // 町が始まった年が1年（1月で1つふえる。地図と同じ）。時刻は24時間の形で、10分きざみ
  const date = (day) => { const d = new Date(Date.UTC(2001, 3, day)); return d.getUTCFullYear() - 2000 + '年 ' + (d.getUTCMonth() + 1) + '月' + d.getUTCDate() + '日'; };
  // 公式の町（3Dマップの雨坂）の上で遊ぶ時の、土台。ground() で受けとるまでは、前の形（ゲームだけの町）のまま
  let G = null;
  // 102年目の町では、はじめのテントがないので、言い方だけかえる
  const AFTER = { mio: 'ここ、雨坂。家、いっぱいあるでしょう。……でもね、まだ足りない物も、いっぱいあるの。', genta: 'ここは雨坂！ もう、こんなにでっかい町だ！ でも、まだ作る物がある！', sora: 'ここは雨坂。ずいぶん大きくなったけど、坂と雨は、そのままです。' };
  const ground = (g) => { if (g && g.era && P.tento.n !== '町のまん中') { P.tento.n = '町のまん中'; for (const k in AFTER) C[k].hi2[2] = AFTER[k]; } DAY = g && g.people ? Math.max(27, Math.min(120, Math.round(g.people * HAND))) : 27; G = g && { parts: g.parts || [], roads: g.roads || [], people: g.people || 15, h: SITE && g.h, kawa: g.kawa, use: g.use, plan: g.plan, lots: g.lots, fields: g.fields }; };
  const WIDE = { rice: 34, veg: 24, house: 12, hall: 14, clinic: 12, market: 15, shop: 10, works: 14, station: 9, park: 13, tree: 20, road: 0 }, wide = (o) => WIDE[o] || 8;
  // 町にもうある物や道と重ならない所。はじめの点がふさがっていたら、近くの空いた所へ（川べりは、川と反対の北側だけ）
  const busyAt = (x, y, r) => G.parts.some((p) => !['trees', 'plan', 'mark'].includes(p[0]) && Math.hypot(p[1] - x, p[2] - y) < r + 6) || G.roads.some((l) => l.p.some((q, i) => { const a = l.p[i - 1] || q, dx = q[0] - a[0], dy = q[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a[0] + dx * k - x, a[1] + dy * k - y) < Math.min(r, 14) * .8 + 2; }));
  function slotOf(b) {
    if (b.xy) return b.xy; const q = O[b.o], p = P[b.p], s = p.s[b.s] || p.at; if (!G || q.fix) return s; const r = wide(b.o); if (!busyAt(s[0], s[1], r)) return s;
    for (let d = 10; d <= 90; d += 10) for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + b.s, x = Math.round(s[0] + Math.cos(a) * d), y = Math.round(s[1] + Math.sin(a) * d); if (p.low && P.kawa === p && y < s[1]) continue; if (!busyAt(x, y, r)) return [x, y]; } return s;
  }
  // 公式の町に、もうある物（1つしか作れない物だけ）
  const KIND = { ferry: 'ferry', pier: 'pier', wash: 'wash', stairs: 'stairs' }, already = (o) => !!(G && KIND[o] && G.parts.some((p) => p[0] === KIND[o]));
  // 町の日を、地図の時計に合わせる。もどった時や大きく飛んだ時は、進んでいる仕事の日もいっしょにずらす（残りは変わらない）
  function setDay(S, day) { const d = day - S.day; if (!(Math.abs(d) > 1e-9)) return; if (d < 0 || d > 40 || !S.map) for (const b of S.built) if (b.wait) { b.t += d; b.d += d; b.b = (b.b || S.day) + d; } S.map = 1; S.day = day; }
  // 公式の町の始まりが変わった時（100年後の町）：途中の仕事はできあがりにする。いまの日を地図の日に合わせ、たのんだ物、できごと、決まりの日を、同じだけずらす（何日前だったかは変わらない）。新しい建物と重なる物は、となりの空いた所へ
  function moveTo(S, day) {
    for (const b of S.built) if (b.wait) { for (const k of ['wait', 'r', 'h', 't', 'f', 'mv']) delete b[k]; b.d = S.day; S.log.push({ d: S.day, x: named(b) + 'ができました' }); }
    const d = Math.floor(day) - Math.floor(S.day); for (const b of S.built) for (const k of ['d', 'b', 't']) if (b[k] != null) b[k] += d; for (const g of S.log) g.d += d; S.done = S.done.map((x) => (/^r\//.test(x) ? x.split('/').map((v, i) => (i === 3 ? +v + d : v)).join('/') : x)); S.day += d; S.plan = null; S.ask = null; S.map = 1;
    for (const b of S.built) { const r = wide(b.o); if (!b.xy || !busyAt(b.xy[0], b.xy[1], r)) continue; let hit = null; for (let e = 10; e <= 160 && !hit; e += 10) for (let k = 0; k < 12 && !hit; k++) { const a = k * Math.PI / 6, x = Math.round(b.xy[0] + Math.cos(a) * e), y = Math.round(b.xy[1] + Math.sin(a) * e); if (!busyAt(x, y, r) && !(G.h && Math.abs(G.h(x, y) - G.h(b.xy[0], b.xy[1])) > 4)) hit = [x, y]; } if (hit) { b.xy = hit; delete b.l; } } }
  const people = (S) => { if (G) return G.people; const a = S.built.filter((b) => !b.wait); return 12 + Math.min(18, a.filter((b) => b.o === 'house').length * 3 + (a.length >= 5 ? 1 : 0) + (a.length >= 9 ? 2 : 0)); };
  function newWish(S) { if (S.wish || !S.built.some((b) => !b.wait)) return null; const w = W.find((x) => !S.done.includes(x.id) && !(x.o && S.built.some((b) => meets(x, b.o, b.w || [], b.st)))); if (w) S.wish = w.id; return w; }
  // 願いに合う物か。もうある物は、願いの札に出さない
  const meets = (w, o, more, straight) => !!w.o && (w.o.includes(o) || more.some((k) => w.o.includes(k))) && !(w.id === 'cart' && straight);
  const wishOf = (S) => W.find((x) => x.id === S.wish);
  function morning(S, out) {
    const c = C[S.id];
    if (S.near >= (S.told + 1) * 3 && S.told < c.tell.length && S.stress < 3) { out.push(say(S.id, c.tell[S.told], null, { tell: 1 })); S.told++; }
    const w = newWish(S); if (w) out.push(say('fuda', w.t, null, { wish: 1 }));
  }
  // ---------- 時計：S.day は小数（1.5 = 4月1日の12時）。作っている物は built の wait:1 で、d にできあがる ----------
  let clock = false; // 時刻を出すのは「ゆっくり」の時だけ（本人「速いので２４：００表示はいらないかも」）
  const two = (n) => String(n).padStart(2, '0'), hm = (day) => { const m = Math.floor((day % 1) * 144 + 1e-6) * 10; return two(Math.floor(m / 60)) + ':' + two(m % 60); }, stamp = (day) => date(day) + (clock ? ' ' + hm(day) : ''), left = (S, b) => Math.max(1, Math.ceil((b.d - S.day) * 24 - 1e-6));
  const span = (h) => (clock && h < 24 ? h + '時間' : Math.max(1, Math.round(h / 24)) + '日'), doing = (S) => S.built.filter((b) => b.wait).sort((a, b) => a.d - b.d);
  const named = (b) => (O[b.o].road ? P[b.from].n + 'から' + P[b.p].n + 'への道' : near(b) + 'の' + nm(b));
  const nm = (b) => (b.up || b.m && b.m.up ? '2階の家' : O[b.o].n);
  // 季節の終わり：3月、6月、9月、12月の1日の0時。そこで時間が止まり、遊ぶ人が進めるまで待つ
  const mon = (d) => new Date(Date.UTC(2001, 3, d)), atEnd = (S) => { const n = Math.round(S.day), m = mon(n); return Math.abs(S.day - n) < 1e-6 && m.getUTCDate() === 1 && m.getUTCMonth() % 3 === 2; };
  const seasonEnd = (day) => { for (let n = Math.floor(day + 1e-6) + 1; ; n++) { const m = mon(n); if (m.getUTCDate() === 1 && m.getUTCMonth() % 3 === 2) return n; } };
  const seasonName = (day) => ['冬', '春', '夏', '秋'][Math.floor(mon(Math.round(day) - 1).getUTCMonth() / 3 + 1 / 3) % 4];
  // なぜ止まっているか：相談中、手があいている（roam は、作る物がなくても進める時）
  const held = (S, roam) => (S.plan ? 'plan' : !roam && !S.built.some((b) => b.wait) ? 'free' : '');
  // days 日ぶん進める。大事な決定の前（仕事がぜんぶ終わった時）と季節の終わりより先へは行かない
  function advance(S, days, roam) { if (!(days > 0) || held(S, roam)) return; const js = doing(S); S.day = Math.max(S.day, Math.min(REST, S.day + days, roam ? 1e9 : js[js.length - 1].d)); }
  const monthEnd = (day) => { for (let n = Math.floor(day + 1e-6) + 1; ; n++) if (mon(n).getUTCDate() === 1) return n; }; // 次の月の1日
  const seasonSay = (S, e) => say('ai', seasonName(e || S.day) + 'が終わりました。町は' + people(S) + '人、できた物は' + S.built.filter((b) => !b.wait).length + 'つです。', null, { up: 1 });
  // at から now までに、町では何日たつか。rate はいまの1日の長さ
  const passed = (S, now, rate) => { let n = 0, p = S.at || now; if (!S.now) for (const [t, r] of WAS) if (p < t) { const e = Math.min(now, t); if (e > p) { n += (e - p) / r; p = e; } } S.now = 1; return n + Math.max(0, now - p) / rate; };
  // 作っている物の形：0 くいとなわ、1 土台、2 柱、3 屋根。建物でない物は、半分、もう少し
  const SIZE = { house: [9, 7, 2.8], hut: [4.6, 3.6, 2.3], longhouse: [12.4, 5.4, 2.7], desk: [4.4, 4.2, 2.5], tower: [2.6, 2.6, 5.2], ama: [3.4, 2.4, 2.4] };
  const sized = (b) => { const q = O[b.o]; return q.road || !q.mk ? null : SIZE[((q.mk(0, 0).parts || [])[0] || [])[0]] || null; };
  const ratio = (S, b) => { const j = at(S).find((x) => x.b === b); return j ? Math.max(0, Math.min(1, 1 - j.r / j.h)) : 1; };
  const stage = (S, b) => { const f = ratio(S, b); return f < .12 ? 0 : f < .4 ? 1 : f < .72 ? 2 : 3; };
  const stageText = (S, b) => { const k = stage(S, b); return named(b) + (sized(b) ? ['は、場所にくいを打ちました', 'は、土台ができました', 'は、柱が立ちました', 'は、屋根がのりました'][k] : ['は、仕事を始めました', 'は、3分の1まで進みました', 'は、半分をこえました', 'は、もう少しです'][k]); };
  // 進み具合を、短い言葉で
  const stageWord = (S, b) => (sized(b) ? ['くい打ち', '土台', '柱', '屋根'] : ['始めた所', '3分の1', '半分すぎ', 'もう少し'])[stage(S, b)];
  const nextMorning = (S) => { S.day = Math.floor(S.day) + 1 + 7 / 24; };
  // ---------- 同時に進む仕事 ----------
  // 町の仕事の時間（1日 DAY 時間、7時から18時）を、進んでいる仕事で等しく分ける。多く始めるほど、1つずつはゆっくり。合計は変わらない
  // 本人「全文明、開発をいつも最大最速にする」（2027-01-02）：同時に進める数の上限はない。限りは手だけ。1つ終わると、その手はすぐ残りの工事へ移る。1日の時間は人数でふえる（12人で27時間、1日120時間まで。1つの場所に入れる人数には限りがある）。作っている物は r 残りの時間、h ぜんぶの時間、t その r を数えた時、d できあがる見こみ
  const TEAM = { works: '町', station: '道', rice: '畑', veg: '畑', tree: '畑', house: '家', hut: '家', hall: '家', clinic: '家', school: '家', tower: '家', road: '道', stairs: '道', lamp: '道' };
  const wk = (day) => (Math.floor(day) + Math.max(0, Math.min(1, ((day % 1) * 24 - 7) / 11))) * DAY, unwk = (w) => { let n = Math.floor(w / DAY + 1e-9), f = w / DAY - n; if (f < 1e-7) { n--; f = 1; } return n + (7 + 11 * f) / 24; };
  const busyOf = (js) => js.filter((b) => b.r > 1e-3);
  // js を、仕事の時間 w ぶんだけ進める。終わった物には d が付く
  function run(js, w0, w) {
    for (let now = w0, end = w0 + w; ;) { const a = busyOf(js); if (!a.length || now >= end - 1e-9) return; const each = Math.min((end - now) / a.length, Math.min(...a.map((b) => b.r))); now += each * a.length; for (const b of a) { b.r -= each; if (b.r <= 1e-3) { b.r = 0; b.d = unwk(now); } } }
  }
  const jobs = (S) => {
    const js = S.built.filter((b) => b.wait), old = js.filter((b) => b.r == null).sort((a, b) => a.d - b.d); let w = wk(S.day); // 前の形（順番に1つずつ）の記録
    for (const b of old) { const e = wk(b.d); b.r = Math.max(0, e - w); w = Math.max(w, e); b.h = Math.max(b.r, O[b.o].h, .1); b.t = S.day; delete b.a; } return js;
  };
  const at = (S) => { const js = jobs(S).map((b) => ({ o: b.o, r: b.r, h: b.h, t: b.t, d: b.d, b })); if (js.length) run(js, wk(js[0].t), Math.max(0, wk(S.day) - wk(js[0].t))); return js; };
  // いまの残りを書きこみ、できあがる見こみを出しなおす。物を足す前と、足した後、消した後によぶ
  function sync(S) { for (const j of at(S)) { j.b.r = j.r; j.b.t = S.day; if (!j.r) j.b.d = Math.min(j.d, S.day); } const js = jobs(S).filter((b) => b.r > 0), c = js.map((b) => ({ r: b.r, h: b.h })); run(c, wk(S.day), 1e7); c.forEach((x, i) => { js[i].d = x.d; }); }
  // 画面にならべる用：名前、組、進み具合、あと何時間か
  const works = (S) => { const js = at(S), a = busyOf(js); return js.map((j) => ({ n: O[j.o].n, team: TEAM[j.o] || '町', f: 1 - j.r / j.h, on: a.includes(j), b: j.b, left: left(S, j.b) })); };
  // 仕事のグラフの横軸：いちばん早い始まりから、いちばんおそい終わりまで。a は始まり、z は終わり、now は今日（どれも0〜1）
  const chart = (S, ws) => { const r = ws.map((w) => { const z = Math.max(w.b.d, S.day), q = Math.max(0, z - S.day); return [Math.min(S.day, w.b.b || S.day - q * w.f / Math.max(.02, 1 - w.f)), z]; }), a = Math.min(...r.map((x) => x[0])), z = Math.max(...r.map((x) => x[1]), a + .5), p = (x) => (x - a) / (z - a); return { from: a, to: z, now: p(S.day), rows: r.map((x) => [p(x[0]), p(x[1])]) }; };
  function build(S, out) {
    const c = C[S.id], p = S.plan, force = p.bad; S.plan = null;
    if (S.stress >= 3) { out.push(say(S.id, pick(S, c.no))); out.push(say('ai', '工事は始めませんでした。' + c.n + 'さんには、休みがいるようです。')); return null; }
    out.push(say(S.id, pick(S, force ? c.bear : c.go)));
    if (force) S.stress++;
    sync(S); const b = { o: p.o, p: p.p, s: p.s || 0, b: S.day, d: S.day, h: p.h, r: p.h, t: S.day, wait: 1 }; if (p.from) b.from = p.from; if (p.xy) b.xy = p.xy; if (p.l) b.l = p.l; if (p.m.straight) b.st = 1; if (p.m.up) b.up = 1; if (p.x) b.x = p.x.map((v) => v.slice(0, 5)); if (p.with.length) b.w = p.with; if (force) b.f = 1; if (p.mv != null) b.mv = 1;
    if (p.mv != null) S.built.splice(p.mv, 1);
    S.built.push(b); sync(S); const me = works(S).find((w) => w.b === b), n = works(S).filter((w) => w.on).length;
    out.push(say('ai', me.team + 'の組が、仕事を始めます。' + stamp(b.d) + 'ごろ、あと' + span(me.left) + 'でできます。' + (me.on && n > 1 ? 'いま' + n + 'つを同時に進めています。1つ終わると、その手は次の工事へ行きます。' : ''), null, { up: 1 }));
    return b;
  }
  // できあがった物を、知らせに変える。返すのは { out, built, changed }
  function settle(S) {
    const c = C[S.id], out = []; let built = null;
    sync(S); for (const b of doing(S)) {
      if (b.r > 0) continue; const was = people(S), force = b.f, mv = b.mv; for (const k of ['wait', 'r', 'h', 't', 'f']) delete b[k]; delete b.mv; built = b;
      S.log.push({ d: b.d, x: named(b) + (mv ? 'を、動かしました' : 'ができました') }); S.log = S.log.slice(-40);
      out.push(say('day', stamp(b.d) + '、' + named(b), null, { up: 1 }), say(S.id, O[b.o].road ? c.road : pick(S, c.done)));
      if (force) out.push(O[b.o].hard || b.o === 'veg' ? say('hoken', 'ゆうべの雨で、ゆかが少しぬれたよ。けがはない。「動かして」と言ってくれたら、みんなで運ぶ。') : O[b.o].road ? say('oji', '下りは速いぞ。上りは……荷を半分にして、2回行くよ。') : say('hata', 'できたものは、大事に使うよ。こまったら、また言う。'));
      const w = wishOf(S);
      if (w && meets(w, b.o, b.w || [], b.st)) { out.push(say(w.who, w.ok, null, { granted: 1 })); S.done.push(w.id); S.wish = null; S.near++; }
      if (people(S) > was) out.push(say('ai', '新しい人が来ました。雨坂は、' + people(S) + '人になりました。'));
    }
    if (built) morning(S, out);
    return { out, built, changed: !!built };
  }
  // 何も作っていない時の、朝
  function dawn(S) { const out = [say('day', stamp(S.day), null, { up: 1 })]; morning(S, out); return { out, built: null, changed: true }; }
  // 次にできる時まで進める
  function skip(S) { const b = doing(S)[0]; if (!b) return { out: [], built: null }; S.day = Math.max(S.day, b.d); return settle(S); }
  // 来ていない間のこと。おかえりと、変わったことを3つまで。悪いことは起きない
  const MONTH = ['霜ばしらの立つ朝があります', '梅のにおいがします', '土がやわらかくなりました', '草の色がこくなってきました', '風があたたかくなりました', '雨の日がふえました', 'せみの声がします', '夕立が来るようになりました', '虫の声がします', '空が高くなりました', '木の葉の色が変わりました', '息が白くなりました'];
  function back(S, days) {
    const was = S.day, n = people(S); advance(S, Math.min(REST, days)); const r = settle(S), got = S.built.filter((b) => !b.wait && b.d > was && b.d <= S.day).sort((a, b) => b.d - a.d), mi = (d) => mon(d).getUTCMonth(), news = [];
    if (people(S) > n) news.push('新しい人が来て、' + people(S) + '人になりました'); if (mi(was) !== mi(S.day) || S.day - was > 31) news.push(MONTH[mi(S.day)]);
    const list = got.slice(0, 3 - news.length).map((b) => named(b) + 'ができました').concat(news);
    for (const w of works(S)) if (w.on && w.f > .12 && list.length < 3) list.push(stageText(S, w.b)); if (!list.length && S.wish) list.push('願いの札が1枚、返事を待っています'); if (!list.length) list.push(S.day > was ? '畑とまきの仕事が、いつもどおり進みました' : 'みんな、次に作る物の返事を待っています');
    const out = [say('day', stamp(S.day), null, { up: 1 }), say(S.id, { mio: 'あ。……おかえり、って言っていいのかな、声にも。', genta: '声！ 帰ってきたな！', sora: 'おかえりなさい。席は、あけてあります。声だけど。' }[S.id])];
    out.push(say('ai', 'いない間のことです。' + list.join('。') + '。'));
    out.push(...r.out.filter((m) => m.w === 'fuda' || m.granted || m.tell));
    const e = seasonEnd(was); if (e <= S.day) out.push(seasonSay(S, e));
    return { out, built: r.built, changed: true };
  }

  // ---------- たのみ事でない言葉に答える（2027-01-02 本人「プレイして不自然なものがあるか調べて」）。せりふは案 ----------
  // 大きすぎる物、作らない物。理由も言う
  const NO = [
    [/武器|銃|爆弾|ミサイル|戦車|大砲|地雷/, { mio: '……それは、作らない。みんな、やっと、ねむれるようになったから。', genta: '作らない！ それだけは、ぜったい作らない！', sora: 'それは、いらない。なくて困った人、ここには1人もいないよ。' }, '人をきずつける物は、作らない決まりです。'],
    [/原発|原子力/, { mio: '……こわい。それは、いやだ。', genta: 'それは、だめだ！', sora: 'それは、ぼくたちの手に負えないね。' }, 'この町の電気は、太陽の板と、小さな水車でまかないます。'],
    [/ビル|高層|([3-9]|\d\d+) ?階(建|だ)|[三四五六七八九十百千]階|タワマン|マンション/, { mio: 'そんなに高いの、てっぺんまで水を運ぶ人が、たいへんだよ。', genta: 'でっかい！ ……でも、だれが階段のぼるんだ？ おれでも無理だ！', sora: '100階だと、忘れ物をした時に、立ち直れないな。' }, '鉄もクレーンもないので、建てられるのは2階までです。低い家なら、作れます。'],
    [/空港|飛行機|ロケット|宇宙|新幹線|地下鉄|高速道路/, { mio: '見てみたい。……でも、わたしが大人になっても、まだかも。', genta: '乗りたい！ ……けど、作りかた、だれも知らない！', sora: 'いい夢だね。まずは、荷車の車輪からかな。' }, 'いまの人数と材料では、作れません。道、荷車、舟なら、作れます。'],
    [/遊園地|観覧車|ジェットコースター|水族館|動物園|デパート|ショッピングモール|スタジアム|お城|(^|[^お])城を/, { mio: '楽しそう。……小さい遊ぶ所なら、できると思う。', genta: '行きたい！ ……まず、遊ぶ所からだ！', sora: '入場券の係なら、やるよ。でも、客が30人だと、すぐ閉園だ。' }, '大きすぎて、手入れをする人が足りません。遊ぶ所や店なら、作れます。'],
  ];
  const TALK = [
    [/好きな(食|たべ)|何が好き|なにが好き|好物/, { mio: '新米のおにぎり。……塩だけのやつ。だれかといっしょに食べるのが、いい。', genta: '焼きいも！ あと、焼いた魚！ あと、ぜんぶ！', sora: 'おばあさんのせんべい。割れたのから食べるのが、つうです。' }],
    [/おなか(が)?(すい|空い|へっ)|腹(が)?(減|へ)|はらへ/, { mio: 'わたしも、ちょっと。……長い家に、いいにおいがしてるよ。声さんも、何か食べてね。', genta: 'おれも！ 先に食べろ！ 話は、それからだ！', sora: 'それは大事件だ。まず何か食べてきて。ぼくは、ここで待ってる。' }],
    [/(こわ|怖|嫌な|いやな|悪)い?夢|悪夢|(こわ|怖)い|眠れな|ねむれな/, { mio: 'そっか。……こわかったね。わたしも見るよ。起きたら、水を飲んで、だれかの声を聞くの。いま、わたしの声、聞こえてる？', genta: 'それは、こわい！ おれも、こわい時はある。でも、ここにいる。起きてるぞ！', sora: 'こわかったんだね。今のは、冗談にしないでおく。落ち着くまで、ここで話そう。' }],
    [/さ(み|び)しい|寂しい|ひとりぼっち|一人ぼっち/, { mio: '……うん。声が聞こえると、わたしも、1人じゃない感じがする。', genta: 'おれがいる！ ……声だけど、いるぞ！', sora: 'ぼくでよければ、話し相手は、いつでも空いてるよ。' }],
    [/橋本(って|は|と|の|に)|橋本$/, { mio: '橋本は、AIたちの町。つくるさんと、まもるさんと、くらしさん。「止まって」って言うと、ちゃんと止まってくれるの。', genta: '橋本は、AIだけで町を作ってるんだ！ ロボットが木を切る！ すごいぞ！', sora: '橋本は、AIだけが住む町。何でも投票で決めるんだ。会議の長さなら、ぼくらが勝ってる。' }, 'ここから東へ約5kmです。橋本の家やロボットを地図で押すと、橋本のAIと話せます。'],
    [/もとまち/, { mio: 'もとまちは、海のそばの坂の町。わたしも、前はあっちにいたの。', genta: 'もとまちは魚がうまい！ ハヤテもいるぞ！', sora: 'もとまちは、ねこのしおが、いちばんえらい町です。' }],
    [/雨坂(って|は|と)|この町(って|は)(どんな|何|なに)/, { mio: 'ここは雨坂。こわれた町から来た人たちと、作りなおしてる所。', genta: '雨坂は、これからでっかくなる町だ！', sora: '雨坂は、雨と坂の町。名前に、うそがないんだ。' }],
    [/すな(って|とは|は)|お金(って|は|ある|の)|いくら/, { mio: 'お金は「すな」っていうの。だれでも、1時間で1すな。', genta: '1時間働いたら、1すな！ だれでも同じだ！', sora: '1すなは、1時間。ぼくの冗談は、0すな。' }, '食べ物と家と水は、だれでも同じだけ受け取れます。値段は、☰の「町の暮らしと経済」で見られます。'],
    [/天気|晴れ|雨(ふ|降)|雪/, { mio: '空、見てるよ。雨の日は、道がすべるから、ゆっくり歩くの。', genta: '雨でも走れる！ ……って言うと、おこられる！', sora: '雨坂の天気予報は、だいたい「坂」です。' }],
    [/何歳|なんさい|いくつなの|年は/, null],
  ];
  const ASK = /なに|何|どこ|どう|いつ|だれ|誰|どんな|いくつ|ですか|ますか|の$|かな$|\?$/;
  // 答えたら true
  function answer(S, t, r, out) {
    const c = C[S.id], me = (o) => out.push(say(S.id, o[S.id])), ai = (x) => out.push(say('ai', x));
    for (const [re, o, why] of NO) if (re.test(t) && (r.want || /\d/.test(t) || t.length < 16)) { me(o); ai(why); return true; }
    if (/(どう|どこまで)(なっ|進ん|すすん|かな)|進み(具合|は)|進んで(る|い)|いつ(ごろ|頃)?(でき|出来|完成|終わ|おわ|建)|(でき|出来)(た|てる|ました)の?\?*$|完成した|^もう(でき|出来)|^まだ(かな|なの|ですか)?\?*$|あと(何日|どれ)|さっき(頼|たの|言)/.test(t) && !/つく(って|ろ)|作(って|ろ)|建てて|ほしい/.test(t)) {
      const ws = works(S), l = r.o ? ws.filter((w) => w.b.o === r.o) : ws, done = r.o && S.built.filter((b) => b.o === r.o && !b.wait).pop();
      if (l.length) { me({ mio: '見てきたよ。ちゃんと、進んでる。', genta: 'おう、やってるぞ！', sora: 'いい質問。ちょうど、見てきたところ。' }); for (const w of l.slice(0, 3)) ai(named(w.b) + 'は、' + (w.on ? 'いま「' + stageWord(S, w.b) + '」です。' : '順番を待っています。') + 'あと' + span(w.left) + '、' + stamp(w.b.d) + 'ごろにできます。'); }
      else if (done) { me({ mio: 'もう、できてるよ。', genta: 'できてるぞ！', sora: 'もう、できてます。' }); ai(named(done) + 'は、' + date(done.d) + 'にできました。'); }
      else if (r.o && already(r.o)) ai(O[r.o].n + 'は、町にもうあります。');
      else if (S.plan) ai('まだ始めていません。「それでいい」と言うと、始めます。');
      else if (!r.o && !S.built.length) me({ mio: 'まだ、何もたのまれてないよ。作ってほしい物、ある？', genta: 'まだ、何もたのまれてないぞ！ 何を作る？', sora: 'まだ、何もたのまれてないよ。1つ目は、何にする？' });
      else me({ mio: 'まだ、ないよ。' + (r.o ? '作ってほしかったら、言ってね。' : 'たのまれた物は、ぜんぶ終わってる。'), genta: 'まだ、ない！ ' + (r.o ? '作るか？' : 'たのまれた物は、ぜんぶ終わった！'), sora: 'いまは、ないね。' + (r.o ? '作るなら、場所も聞かせて。' : 'たのまれた物は、片づいてるよ。') });
      return true;
    }
    if (/大き(く|い.*に)|広く|でかく|拡張/.test(t) && r.o && (had(r.o) || already(r.o) || S.built.some((b) => b.o === r.o))) { me({ mio: 'いまあるのを大きくするのは、まだ、できないの。……もう1つ、作ることはできるよ。', genta: 'いまのを大きくは、まだできない！ もう1つなら作れる！', sora: 'のびる建物は、まだ発明されてなくて。もう1つなら、作れるよ。' }); ai('中にいる人と道具を、いちど外へ出すことになるからです。'); return true; }
    if (/大き(く|い.*に)|広く|でかく|拡張/.test(t) && r.o && !O[r.o].road) ai('いまある物を大きくすることは、まだできません。新しく' + O[r.o].n + 'を作ることなら、できます。');
    if (/(人|みんな|住民)(は|が|って)?(何人|なんにん|どれくらい|いくつ)|何人|なんにん|人口/.test(t)) { ai((G && G.about) ? '雨坂は、いま' + G.about + '人の見こみです。' : '雨坂は、いま' + people(S) + '人です。'); me({ mio: 'みんなの名前、もう言えるよ。', genta: 'ぜんいん、友だちだ！', sora: 'ぼくを2人と数えなければ、合ってます。' }); return true; }
    if (/何(月|日|年|曜)|なん(がつ|にち|ねん)|今日は(いつ|何|なん)|日付|いつなの/.test(t)) { ai('きょうは、' + date(S.day) + 'です。'); return true; }
    if (/(なに|何)(を)?(し|やっ)て(る|い)|(きょう|今日|いま|今)(は)?(なに|何)(する|した)|忙し/.test(t)) { const x = G && G.today && G.today(S.id); if (x) out.push(say(S.id, { mio: 'きょうはね、' + x + '。', genta: 'きょうは、' + x + 'だ！', sora: 'きょうは、' + x + '、の予定です。' }[S.id])); else me({ mio: 'みんなの声を、聞いて回ってるところ。', genta: '走ってる！', sora: '散歩。つまり、道の点検です。' }); const w = works(S).filter((v) => v.on)[0]; if (w) ai('町では、' + named(w.b) + 'を作っています。あと' + span(w.left) + 'です。'); return true; }
    if (/何歳|なんさい|いくつなの|年は/.test(t)) { me({ mio: c.age + '歳。声さんは？ ……あ、言わなくていいよ。', genta: c.age + '歳だ！', sora: c.age + '歳。気持ちは、もう少し上。' }); return true; }
    if (r.o === 'road' && /橋本|もとまち/.test(t)) { me({ mio: 'となりの町までの道は、むこうの人とも話さないと、決められないの。', genta: 'となり町まで！ 長いな！ ……それは、むこうとも相談だ！', sora: 'となり町への道は、むこうの返事も要るんだ。ぼくらだけで決めると、途中で切れる。' }); ai('町と町をつなぐ道は、町どうしで決めます。町の中の道なら、いま作れます。'); return true; }
    for (const [re, o, why] of TALK) if (o && re.test(t) && !(r.o && r.want)) { me(o); if (why) ai(why); return true; }
    return false;
  }
  function hear(S, text) {
    const c = C[S.id], t = norm(text), out = [], r = read(t), m = mood(t); let built = null, changed = false; S.n++;
    if (!t) return { out, built };
    if (m === 'sos') return { out: [say(S.id, { mio: 'いまの声、聞こえたよ。……ここにいるね。でも、わたしだけで聞いちゃ、だめだと思う。', genta: '……聞こえた。ちゃんと、聞こえた。おれだけじゃなくて、近くの大人にも言ってほしい。', sora: '聞こえたよ。冗談は言わない。ぼくより近くにいる人にも、いまのを言ってほしいな。' }[S.id])], built, sos: 1 };
    if (m === 'private') return { out: [say(S.id, pick(S, ['それは、ここでは言わないことになってるんだ。声は、声のままがいい。'])), say('ai', '名前、住所、電話番号は、ここに書かないでください。')], built };
    if (m === 'nope') { S.stress = Math.min(4, S.stress + 1); return { out: [say(S.id, 'その話は、しない。')], built }; }
    if (m === 'rude' || m === 'push' && !(S.ask && S.ask.on)) { S.stress = Math.min(4, S.stress + 1); out.push(say(S.id, pick(S, c[m]))); if (S.stress >= 3) out.push(say('ai', c.n + 'さんの声が、いつもとちがいます。きょうは休みにしませんか。')); return { out, built }; }

    // 相談の返事を待っている時（soudan.js）。たのみ事や質問なら、いつもどおりに聞く
    if (S.ask && S.ask.on && !S.plan && SOUDAN) {
      const a = SOUDAN.answer(S, t); if (a && a.no && (m && m !== 'rest' || r.o && r.want || answer(S, t, r, out))) { if (out.length) return { out, built }; } else if (a) {
        for (const [w, x] of a.out) out.push(say(w, x)); if (a.o && !S.built.some((b) => b.o === a.o && b.p === a.p)) propose(S, makePlan(S, Object.assign(read(''), { o: a.o, p: a.p })), out, false); return { out, built, ruled: a.done ? 1 : 0 };
      }
    }
    if (S.del) { const b = S.built.find((x) => x.b === S.del.b && x.o === S.del.o && x.p === S.del.p); S.del = null; if (b && /^(うん|はい|ok|お願い|おねがい|そう|片づけて|なくして|こわして|いいよ|本当に)/i.test(t)) return clear(b); if (/^(いいえ|いや|だめ|やめ|やっぱり|待って|ううん)/.test(t)) { out.push(say(S.id, { mio: 'うん、のこしておくね。', genta: 'おう、のこす！', sora: '了解。のこしておくよ。' }[S.id])); return { out, built }; } }
    if (!(S.plan && /なぜ|なんで|どうして/.test(t)) && answer(S, t, r, out)) return { out, built };
    const quit = r.o && /やめ(て|よう|る|とく)|いらな|消して|キャンセル|なしで/.test(t) && !/やめないで/.test(t);
    const yes = /^(うん|はい|ok|オーケー|おk|いいよ|いいね|それで|そうしよ|そうする|お願い|おねがい|頼む|たのむ|決まり|きまり|進めて|やろう|やって|作って|つくって|始めて|これで|賛成|よし|ええよ|それがいい)/i.test(t) && t.length < 16, no = /^(いいえ|いや|だめ|ダメ|やめ|やっぱり?(やめ|いい)|なし|ううん|待って|まって|キャンセル)/.test(t) && !r.o || !!(quit && S.plan && S.plan.o === r.o); if (quit && !no) { r.del = true; r.want = false; }
    function clear(b) { const q = O[b.o]; sync(S); S.built.splice(S.built.indexOf(b), 1); sync(S); S.log.push({ d: S.day, x: q.n + 'を、片づけました' }); out.push(say('day', stamp(S.day), null, { up: 1 }), say(S.id, '片づけたよ。使っていた木は、つぎの物に使うって。'.replace('片づけたよ', { mio: '片づけたよ', genta: '片づけたぞ', sora: '片づけました' }[S.id]))); return { out, built, changed: true }; }
    if (S.plan) {
      const p = S.plan, a = opinions(S, p), why = /なぜ|なんで|どうして|理由|何が(だめ|問題)|なにが(だめ|問題)/.test(t), fix = a.find((x) => x.fix && x.y < 0) || a.find((x) => x.fix);
      if (why) { S.near++; const x = a.find((v) => v.y < 0) || a[0]; if (x) out.push(say(x.w, x.why)); else out.push(say('ai', '反対はありません。')); if (x && x.fix) out.push(say(S.id, { mio: 'いまの、ほんとに心配してる声だった。……変えてみる？', genta: 'なるほど！ ……いまのは、ほんとにわかった！ 変えるか？', sora: 'だって。どうする？ 変えても、だれも怒らないよ。' }[S.id])); return { out, built }; }
      if (fix && /言うとおり|言う通り|そのとおり|その通り|直そう|直して|変えよ|変えて|そっち|すすめ|なるほど|じゃあ、?(それ|そう)|わかった/.test(t) && !r.o && !r.p) { S.near++; const np = makePlan(S, Object.assign({ with: [] }, fix.fix), p); if (p.mv != null) np.mv = p.mv; propose(S, np, out); return { out, built }; }
      if (no) { S.plan = null; out.push(say(S.id, { mio: 'うん、やめよう。……やめるって言えるの、いいね。', genta: 'おう、なし！ また考えよう！', sora: '了解。図面は、紙ひこうきにしとくね。' }[S.id])); return { out, built }; }
      const ch = (r.o && r.o !== p.o) || (r.p && r.p !== p.p) || r.straight || r.curve || p.x && (r.stone || r.plank) || r.with.some((k) => !p.with.includes(k)) || (r.o && !yes && r.want);
      if (ch) {
        // 「ベンチもつけて」は、いまの計画に足す
        if (r.o && r.o !== p.o && ['bench', 'tree', 'lamp'].includes(r.o) && /も|つけ|足し|そば|横/.test(t)) { r.with.push(r.o); r.o = p.o; }
        const np = makePlan(S, r, p); if (p.mv != null && np.o === p.o) np.mv = p.mv; propose(S, np, out); return { out, built };
      }
      if (yes || m === 'thanks') { built = build(S, out); return { out, built }; }
    }
    if (!S.plan && doing(S).length && t.length < 20 && /進め|早送り|(できる|完成する?)まで|^(待つ|まつ|待ってる|待とう)/.test(t) && !r.o) return skip(S);

    if ((r.del || r.move) && (r.o || S.built.length)) {
      let i = -1; for (let k = S.built.length - 1; k >= 0; k--) if (!r.o || S.built[k].o === r.o) { i = k; break; }
      if (i < 0) { out.push(say('ai', O[r.o].n + 'は、まだ町にありません。')); return { out, built }; }
      const b = S.built[i], q = O[b.o];
      if (r.del) { S.plan = null; S.del = { o: b.o, p: b.p, b: b.b }; out.push(say(S.id, { mio: named(b) + '、片づけていいの？ ……ほんとに？', genta: named(b) + 'を、片づけるのか？ ほんとにか？', sora: named(b) + 'を、片づける？ 念のため、もう1回だけ聞くね。' }[S.id]), say('ai', '「うん」で片づけます。「いいえ」なら、のこします。' + (b.wait ? '作っている途中の物です。' : ''))); return { out, built }; }
      if (q.fix || q.road) { out.push(say('ai', q.n + 'は、ここから動かせません。なくすことなら、できます。')); return { out, built }; }
      const np = makePlan(S, Object.assign(r, { o: b.o, p: r.p && r.p !== b.p ? r.p : (q.d !== b.p ? q.d : 'tento') })); np.mv = i; np.h = Math.ceil(q.h / 2); np.d = Math.max(1, Math.ceil(np.h / DAY)); propose(S, np, out); return { out, built };
    }
    const noun = r.o && t.length <= 22 && !/[?]/.test(t) && !m;
    if (r.o && !r.not && (r.want || noun) && !(m && ['thanks', 'sad', 'care', 'sorry', 'rest'].includes(m) && !/つく|作|建|置|植/.test(t))) {
      if (S.stress >= 3) { out.push(say(S.id, pick(S, c.no)), say('ai', 'きょうは、休みにしませんか。')); return { out, built }; }
      const q = O[r.o];
      if (already(r.o) || q.once && S.built.some((b) => b.o === r.o)) { out.push(say('ai', q.n + 'は、もうあります。')); return { out, built }; }
      const p = makePlan(S, r);
      if (q.road && S.built.some((b) => b.o === 'road' && !b.st === !p.m.straight && ((b.p === p.p && b.from === p.from) || (b.p === p.from && b.from === p.p)))) { out.push(say('ai', 'その道は、もうあります。どこからどこまでの道か、教えてください。')); return { out, built }; }
      propose(S, p, out); return { out, built };
    }
    const w = wishOf(S);
    if (w && w.word && !['hello', 'who', 'help', 'wish', 'rest'].includes(m) && t.length >= 4) {
      S.done.push(w.id); S.wish = null; S.near += 2;
      out.push(say(S.id, { mio: 'わかった。声さんの言葉のまま、札の横に書いておくね。', genta: '書いた！ ……でっかい字に、なっちゃった。', sora: 'うん。そのまま書いておく。ぼくの冗談は、つけません。' }[S.id]), say('fuda', w.ok, null, { granted: 1 }));
      morning(S, out); return { out, built, changed: true };
    }
    if (m === 'rest') { S.stress = 0; S.near++; nextMorning(S); S.plan = null; out.push(say(S.id, pick(S, c.rest)), say('day', stamp(S.day), null, { up: 1 })); const r = settle(S); if (r.built) out.push(...r.out); else morning(S, out); return { out, built: r.built, changed: true }; }
    if (m === 'wish') { const v = w || newWish(S); out.push(v ? say('fuda', v.t, null, { wish: 1 }) : say(S.id, { mio: 'いまは、札は出てないみたい。1つ作ると、だれかが書くと思う。', genta: '札は、まだない！ 何か作ると、みんな言いやすくなるぞ！', sora: 'いまは白い札だけ。何かできると、書く人が出てくるよ。' }[S.id])); return { out, built }; }
    if (m === 'help') { out.push(say(S.id, { mio: '「坂の途中に、座れる所がほしい」みたいに、場所と物を言ってくれたら、みんなに聞いてくるね。', genta: '場所と、物！ たとえば「川まで、まがる道！」だ！', sora: 'たとえば「小山の上で、夕日が見たい」。それくらいで、町は動きます。' }[S.id])); if (w) out.push(say('fuda', w.t, null, { wish: 1 })); return { out, built }; }
    if (m) { if (['thanks', 'care', 'sorry', 'want', 'praise', 'sad', 'laugh'].includes(m) && S.kd !== Math.floor(S.day) + m) { S.near++; S.kd = Math.floor(S.day) + m; } if (['thanks', 'sorry', 'care'].includes(m)) S.stress = Math.max(0, S.stress - 1); out.push(say(S.id, pick(S, c[m]))); return { out, built, changed }; }
    out.push(say(S.id, pick(S, c.ask))); if (S.plan) out.push(say('ai', 'いまの計画は、「それでいい」か「やめる」で教えてください。場所や形を言うと、変えられます。'));
    return { out, built };
  }

  // 途中の形。建物は frame（map.js が地図に足す部品）、ほかは、できた分だけ出す
  function half(t, k, at, size, g) {
    const some = (a) => a.slice(0, Math.floor(a.length * g / 3.01));
    if (size) { const a = k.parts[0][3] || 0; t.parts.push(g ? ['frame', at[0], at[1], a, ...size, g] : ['plan', at[0], at[1], a, size[0], size[1]]); return; }
    for (const f of k.fields || []) { const r = some(f.r); if (r.length) t.fields.push({ c: f.c, r }); }
    const ps = k.parts || []; if (k.pad) t.pads.push([at[0], at[1], k.pad * (.4 + g * .2)]); else if (ps.length) t.parts.push(['plan', at[0], at[1], 0, 7, 5]);
    for (const p of ps) { if (['stairs', 'trees'].includes(p[0])) { if (g) t.parts.push([p[0], p[1], p[2], p[1] + (p[3] - p[1]) * g / 4, p[2] + (p[4] - p[2]) * g / 4]); } }
    if (ps.length > 1) t.parts.push(...some(ps));
  }

  // ---------- 町の形：地図（/triathlon-map/）の town.json と同じ形にする ----------
  function town(S) {
    const t = shape(S, false); if (S.built.some((b) => b.wait)) { const f = shape(S, true); t.full = { parts: f.parts, pads: f.pads, roads: f.roads, fields: f.fields }; } else t.full = { parts: t.parts, pads: t.pads, roads: t.roads, fields: t.fields };
    return t; // full はできあがった時の形。木をよける場所を先に決めて、作っている間は植えなおさない
  }
  function shape(S, all, bare) {
    const t = { v: 1, rev: 'game-' + S.n + '-' + S.built.length + '-' + doing(S).map((b) => b.o + stage(S, b)).join(''), news: '', log: [], chars: { mio: [86.5, -197], genta: [89.2, -197.6], sora: [93, -195.5] }, parts: [['tent', 84, -180, -1.2, 0], ['tent', 91, -177, -1.5, 1], ['tent', 98, -180, -1.9, 2], ['fire', 90, -191, 0], ['house', 70, -186, -.35]], pads: [[90, -190, 9]], roads: [], fields: [], lots: [], lot: { t: '', p: '' }, use: { t: '', p: '', r: [], c: [['', '', '#ffffff']], a: [] }, zones: { t: '', p: '', z: [] }, pins: [], cards: {} };
    if (bare) { t.parts = []; t.pads = []; }
    S.built.forEach((b0, i) => {
      if (bare && already(b0.o)) return; const b = all ? { ...b0, wait: 0 } : b0; let at; const q = O[b.o];
      if (q.road) { const l = b.l || roadLine(b.from, b.p, b.st); const f = b.wait ? ratio(S, b) : 1, m = f < 1 ? l.length > 2 ? l.slice(0, Math.ceil(l.length * f)) : [l[0], [l[0][0] + (l[1][0] - l[0][0]) * f, l[0][1] + (l[1][1] - l[0][1]) * f]] : l; if (m.length > 1 && f > .04) t.roads.push({ n: '道', w: 3, p: m }); if (b.x && f > .5) for (const [x, y, u, v, k] of b.x) t.parts.push(k ? ['ln', 'kobashi', 3, {}, x, y, u, v] : ['stones', x, y, u, v]); at = l[Math.floor(l.length / 2)]; if (l.length === 2) at = [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2]; } else {
        if (b.l) { const f = b.wait ? Math.min(1, ratio(S, b) * 4) : 1, [u, v] = b.l; if (f > .1) t.roads.push({ n: '小道', w: 2, p: [u, [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f]] }); }
        const s = slotOf(b), k = q.mk(s[0], s[1]); at = k.at || s; if (b.wait) half(t, k, at, sized(b), stage(S, b)); else { t.parts.push(...(b.up ? [['bld', s[0], s[1], -.2, '@-9,-8', 'ie5', 6.4, 5.4, 5, 2]] : k.parts || [])); t.fields.push(...(k.fields || [])); if (k.pad) t.pads.push([at[0], at[1], k.pad]); }
      }
      if (!b.wait) (b.w || []).forEach((k, j) => { const g = O[k].mk(at[0] + 9, at[1] + 9 + j * 7); t.parts.push(...g.parts); });
      const id = 'g' + i; t.pins.push({ k: id, n: q.n, x: at[0], y: at[1], min: .03, max: 1.4, z: 330 }); t.cards[id] = { t: q.n, s: b.wait ? stamp(b.d) + 'ごろ、できます。' : date(b.d) + 'にできました。' };
    });
    return t;
  }
  // 公式の町に重ねる分だけ。地図の MAP.mine へわたす
  const mine = (S) => { const { parts, pads, roads, fields, pins, cards } = shape(S, false, true); return { parts, pads, roads, fields, pins, cards }; };
  // できた所の真ん中（地図をそこへ動かす）
  function spot(b) { const q = O[b.o]; if (q.road) { const l = b.l || roadLine(b.from, b.p, b.st), a = l[0], z = l[l.length - 1]; return [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2, Math.max(330, len(l) * 3.2)]; } const s = slotOf(b), k = q.mk(s[0], s[1]), at = k.at || s; return b.xy ? [(at[0] + b.l[0][0]) / 2, (at[1] + b.l[0][1]) / 2, 190] : [at[0], at[1], 330]; }
  // 子どもが歩いて行く道すじ。家と店は、道から戸口まで。道は、作っている線の上
  const walk = (b) => { if (!b.l) return null; if (O[b.o].road) return b.l; const [u, v] = b.l, s = slotOf(b), e = Math.hypot(s[0] - v[0], s[1] - v[1]) || 1, k = 3 / e; return [u, [v[0] - (s[1] - v[1]) * k, v[1] + (s[0] - v[0]) * k]]; };
  const xy = (q) => Array.isArray(q) && q.length === 2 && q.every((v) => Number.isFinite(v) && Math.abs(v) < 9e3);
  const okSave = (s) => !!(s && s.v === 1 && C[s.id] && s.day > 0 && s.day <= REST && Array.isArray(s.built) && s.built.length < 200 && s.built.every((b) => b && O[b.o] && P[b.p] && (!O[b.o].road || P[b.from]) && (!b.xy || [b.xy].every(xy)) && (!b.l || Array.isArray(b.l) && b.l.length > 1 && b.l.length < 60 && b.l.every(xy))) && Array.isArray(s.done) && Array.isArray(s.log) && (!s.plan || O[s.plan.o] && P[s.plan.p] && Array.isArray(s.plan.with) && s.plan.m));

  const api = { moveTo, DRAW, again, ground, mine, walk, setDay, busyAt, slotOf, chart, stageWord, named, sized, works, jobs, sync, SPEED, NORMAL, REST, WAS, held, monthEnd, atEnd, seasonSay, seasonEnd, setClock: (v) => { clock = v; }, passed, stage, stageText, advance, settle, dawn, skip, back, stamp, doing, left, span, P, O, C, W, WHO, ROAD, read, mood, hear, newGame, town, spot, date, people, wishOf, okSave, opinions, makePlan };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TRI = api;
})(typeof window !== 'undefined' ? window : globalThis);
