// ゲームの棚の中身。ここだけ直せば play/list/ が変わる。
// id=絵の名前（img/<id>.webp） n=仮名 o=もとの名前 d=1行の説明 s=状態（now 作っている／play 遊べる／try 試作／stop 止めた） u=場所 t=いちばん新しい日
// 仮名は一覧の中だけの呼び名。ページの中の名前・URL・セーブの鍵は変えない。公開していない物はここに書かない。
window.GAMES = [
  { g: 'いまの中心', a: [
    { id: 'tria', n: 'トライアスロン', o: '言葉で作る町', d: '自分の言葉で町を作りなおす。町の人やAIが賛成し、反対する。', s: 'play', u: '/play/triathlon/', t: '2027-01-02' },
    { id: 'tri', n: 'よるの灯', o: '最初の夜', d: '眠ると着く、もう1つの町を3Dで歩き、言えなかった言葉の灯を集める。', s: 'now', u: '/play/yoru/', t: '2026-12-27' },
    { id: 'scene', n: '丘のひとこま', o: '海の見える丘', d: '1枚の景色と会話だけで進む、2Dの1場面。', s: 'now', u: '/play/yoru/scene.html', t: '2026-12-27' },
    { id: 'hoshii', n: '五つの味見', o: 'もう一回やりたいのは、どれ？', d: '1分の遊びが5つ。町・気持ち・屋根・灯・手に入れる。', s: 'now', u: '/play/hoshii/', t: '2026-12-27' },
    { id: 'first', n: 'さいしょの一軒', o: 'がれきの町の、最初の家', d: '3人の心配を聞いて案を直し、最初の家を建てる。約5分。', s: 'play', u: '/play/yoru/first.html', t: '2026-12-25' },
    { id: 'home', n: '灯ともし地図', o: '灯をともす町', d: '家を決め、暗い土地3つを田舎か町にして、灯を広げる。', s: 'try', u: '/play/yoru/home.html', t: '2026-12-25' },
    { id: 'who', n: 'となりの一人', o: 'いっしょに走るのはだれ？', d: '5つの場面に答えると、3人のうち1人がとなりに来る。約1分。', s: 'play', u: '/play/yoru/who/', t: '2026-12-25' },
    { id: 'map', n: '雨上がり散歩', o: '町を歩く', d: '3Dの町を、目的なしで自由に歩く。', s: 'try', u: '/play/yoru/map.html', t: '2026-12-25' },
    { id: 'grow', n: '町の早送り', o: '街が建っていく', d: '何もない土地に建物がふえていく様子を見る。', s: 'try', u: '/play/yoru/grow.html', t: '2026-12-25' }
  ] },
  { g: '走る・光', a: [
    { id: 'run', n: '夜道の九人', o: '光の駅伝', d: '町の1500mを9人が走る。1人を選んで応援し、見守る。', s: 'play', u: '/play/light/run/', t: '2026-12-25' },
    { id: 'raise', n: '三日の練習', o: '選んだ子を育てる', d: '3日間の練習と眠りを選び、同じ道をもう一度走る。', s: 'play', u: '/play/light/grow/', t: '2026-12-25' },
    { id: 'walk', n: 'ゆっくり道', o: '町をさんぽ', d: '勝ち負けなしで、だれかと町を歩く。', s: 'try', u: '/play/light/walk/', t: '2026-12-25' },
    { id: 'town', n: '線画の町', o: '線の町', d: '線だけの町で、どこかにいる8人を見つける。', s: 'try', u: '/play/light/town/', t: '2026-12-25' },
    { id: 'lamp', n: '紙の灯り', o: '9人のまわり灯籠', d: '9人が切った紙がつながり、灯が1周する。見るだけ。', s: 'play', u: '/play/light/lamp/', t: '2026-12-25' },
    { id: 'relay', n: '氷の手わたし', o: '光のリレー', d: '押しつづけて、輪が満ちたらはなす。氷の上のリレー。約2分。', s: 'try', u: '/play/light/relay/', t: '2026-12-23' },
    { id: 'core', n: '三色の陣', o: '白の試作', d: '3人を並べ、赤・緑・青の技を重ねて戦う。', s: 'try', u: '/play/light/core/', t: '2026-12-21' },
    { id: 'core1', n: '三色の陣・初版', o: '白の試作 第1版', d: '相手の予告に合わせて、顔を押す前の版。', s: 'stop', u: '/play/light/core/v1/', t: '2026-12-20' },
    { id: 'hikari', n: '光のたまご', o: 'ひかりのこ', d: '光の子を育て、10日目の大きな影に白い光で向かう。', s: 'play', u: '/play/light/first/', t: '2026-12-25' },
    { id: 'music', n: '青い鍵盤', o: '光の歌', d: '落ちてくる光に合わせて押すと、旋律が鳴る。', s: 'try', u: '/play/light/music.html', t: '2026-12-20' }
  ] },
  { g: '町と暮らし', a: [
    { id: 'house', n: '日なたの平屋', o: '人にやさしい家', d: '4つの間取りを日ざしでくらべ、中を歩く。', s: 'play', u: '/play/house/', t: '2026-12-25' },
    { id: 'uni', n: '八匹の部屋', o: 'ユニバース25', d: 'ネズミ8匹の暮らしを見守り、1匹の気持ちと一生を見る。', s: 'play', u: '/play/universe25/', t: '2026-12-25' },
    { id: 'uni1', n: '八匹の部屋・初版', o: 'ユニバース25のつづき', d: '上の、前の版。', s: 'stop', u: '/play/universe25/v1/', t: '2026-12-25' },
    { id: 'astra', n: '小麦の七日', o: 'ASTRA 川辺の市場', d: '小麦を売るか、パン屋に渡すか。7日間の売上で街を育てる。', s: 'play', u: '/play/astra/', t: '2026-12-13' }
  ] },
  { g: '短い遊び', a: [
    { id: 'mygf', n: '二択のひと', o: 'MYGF', d: '2人のうち好きなほうを選び続けて、タイプの人を見つける。', s: 'play', u: '/mygf/', t: '2026-12-31' },
    { id: 'drive', n: '川ぞいドライブ', o: '漢江ハイウェイ', d: '川ぞいの高速道路を走る。', s: 'play', u: '/drive/', t: '2026-12-25' },
    { id: 'uso', n: '三人の話', o: 'ひとりだけ、うそ', d: '3人の話を聞いて、うそをついている1人を当てる。', s: 'play', u: '/uso/', t: '2026-12-25' },
    { id: 'nyanya', n: 'ねこの夜店', o: 'にゃん屋（仮）', d: '材料を2つまぜて料理を作り、お客さんに投げる。', s: 'play', u: '/nyanya/', t: '2026-12-07' },
    { id: 'asobi', n: '好みのものさし', o: 'あそびの好みさがし', d: '1分の遊びを試すと、好きな種類が％で分かる。', s: 'play', u: '/asobi/', t: '2026-12-07' }
  ] },
  { g: '九つの光', a: [
    { id: 'ichiwa', n: 'ひよこの板', o: 'あと一羽', d: '傾く板に、2人でひよこを座らせる。2分。', s: 'play', u: '/triathlon/play/ato-ichiwa/', t: '2026-12-01' },
    { id: 'chess', n: '五人の盤', o: '盤の試作', d: '9人から5人を選んで並べ、自動の戦いを見る。', s: 'try', u: '/triathlon/play/autochess/', t: '2026-12-01' },
    { id: 'boss', n: '大きな影', o: 'ボス戦', d: '攻撃で力をため、技でボスをたおす。', s: 'try', u: '/triathlon/play/boss/', t: '2026-11-22' },
    { id: 'day1', n: '川の町の一日目', o: '二水のはじまり', d: '川の町で、1人の人生を始める。', s: 'try', u: '/triathlon/play/day-one/', t: '2026-11-21' },
    { id: 'sagashi', n: '今日の光', o: '光さがし', d: '今日やったことを押すと、自分の光が見えてくる。', s: 'try', u: '/triathlon/play/hikari/', t: '2026-11-21' },
    { id: 'learn', n: '川の町の教室', o: '二水の学び場', d: '小さな出来事を見て、くらべて、確かめる。約5分。', s: 'try', u: '/triathlon/play/learn/', t: '2026-11-21' },
    { id: 'plaza', n: '広場の一日', o: '小さな広場', d: '広場に物を置くと、街の人が反応する。', s: 'try', u: '/triathlon/living-plaza/', t: '2026-11-21' },
    { id: 'watch', n: '見守り日記', o: '見守る', d: '毎日1人、だれかの一日を見守る。', s: 'try', u: '/triathlon/watch/', t: '2026-11-21' },
    { id: 'civ', n: '二十四人の村', o: '文明シミュ', d: '24人の群れが、年ごとに村や町になる。', s: 'try', u: '/triathlon/dev/civ.html', t: '2026-11-21' },
    { id: 'region', n: '小さな年代記', o: '小地域の年代記', d: '作る・建てる・守るを選び、1年ずつ進める。', s: 'try', u: '/triathlon/dev/region.html', t: '2026-11-21' },
    { id: 'squad', n: '班長つかまえ', o: '分隊戦', d: '作戦を選び、相手の班長をつかまえる。60秒。', s: 'try', u: '/triathlon/dev/squad.html', t: '2026-11-21' },
    { id: 'battle', n: '技くらべ', o: '戦闘シミュレーター', d: '組んだ技のまま、2人が自動で戦う。', s: 'try', u: '/triathlon/dev/battle.html', t: '2026-11-21' },
    { id: 'world', n: '升目の見回り', o: '升目の地図', d: '自分で動く3人に、声だけを届ける。', s: 'try', u: '/triathlon/dev/world.html', t: '2026-11-21' }
  ] },
  { g: 'しまってある物', a: [
    { id: 'city', n: '渋滞ほどき', o: 'bmw（Bus Metro Walk）', d: '道を引いて町を育て、車の流れをよくする。', s: 'stop', u: '/play/city/', t: '2026-12-13' },
    { id: 'life', n: 'ひとつの一生', o: 'LIFE 人生を生きる', d: 'どこかの国の家に生まれ、選びながら一生を歩く。', s: 'stop', u: '/play/life/', t: '2026-12-25' },
    { id: 'seoul', n: 'フリマ暮らし', o: 'SEOUL LIFE', d: '売り買いと配達で、街の暮らしをよくする。', s: 'stop', u: '/triathlon/archive/game/world.html', t: '2026-11-06' },
    { id: 'hours', n: '十人の街', o: 'LIFE HOURS', d: '10人の街を観測し、途中から自分も生まれる。', s: 'stop', u: '/triathlon/archive/game/', t: '2026-11-06' },
    { id: 'charge', n: '充電屋さん', o: 'CHARGE SHOP', d: '預かったスマホに合う線を選び、熱に気をつけて充電する。', s: 'stop', u: '/triathlon/archive/game/charge.html', t: '2026-11-06' },
    { id: 'ep1', n: '小さな一歩', o: 'ちいさな声 第1話', d: '選ぶだけで進む、15分のお話。', s: 'stop', u: '/triathlon/archive/game/ep1/', t: '2026-11-06' },
    { id: 'natsu', n: '夏の記憶', o: 'あの夏、君と走った。', d: '夏の物語の、最初の場面だけ。', s: 'stop', u: '/triathlon/archive/game/aonami.html', t: '2026-11-06' },
    { id: 'concept', n: '予想のずれ', o: '現実女子', d: '相手の一日を予想し、ずれに気づく練習。', s: 'stop', u: '/triathlon/archive/game/concept/', t: '2026-11-06' },
    { id: 'hunt', n: '夢たたき', o: 'ゆめ狩り', d: '出てきた影をタップ。爆弾はさわらない。', s: 'stop', u: '/triathlon/archive/game/arcade/hunt/', t: '2026-11-06' },
    { id: 'cards', n: '札あわせ', o: '渡し札めくり', d: '同じ札をめくってそろえる。', s: 'stop', u: '/triathlon/archive/game/arcade/cards/', t: '2026-11-06' },
    { id: 'jump', n: '島とび', o: '霧の島へ', d: 'タップでとんで、島をわたる。', s: 'stop', u: '/triathlon/archive/game/arcade/jump/', t: '2026-11-06' }
  ] }
];
