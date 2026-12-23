/* ミュージック：声でクラシックを歌う練習スタジオ（2026-12-22）。
   外部音源・有料APIなし。すべてブラウザ内の Web Audio API とマイク解析だけで動く。
   app.js の musicPage（#music/<tab>）が枠を作り、ここが中身（app.js には twApi() の窓口だけ）。
   練習ログはこの端末の localStorage（towana-music-v1）に保存し、音声は録音・送信しない。 */
(() => {
  const STORE_KEY = 'towana-music-v1';
  const TABS = [['sing', '🎶 クラシックを歌う'], ['anthem', '🏛️ 校歌・BGM'], ['health', '🌿 健康のうた'], ['vocal', '🌬️ 発声ウォームアップ'], ['pitch', '🎹 音程・マイク'], ['log', '📝 練習の記録']];
  const NOTE_EN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NOTE_DO = ['ド', 'ド#', 'レ', 'レ#', 'ミ', 'ファ', 'ファ#', 'ソ', 'ソ#', 'ラ', 'ラ#', 'シ'];
  const VOICES = [
    { id: 'sop', name: 'ソプラノ', range: 'C4–A5', shift: 0, base: 60, note: '高めで軽やかな声域' },
    { id: 'alt', name: 'アルト', range: 'G3–E5', shift: -5, base: 55, note: '深くあたたかい中低音' },
    { id: 'ten', name: 'テノール', range: 'C3–G4', shift: -12, base: 48, note: '力強く伸びる男性高音' },
    { id: 'bas', name: 'バス', range: 'G2–D4', shift: -17, base: 43, note: '重厚で響きのある低音' }
  ];
  const VOWELS = ['ア', 'エ', 'イ', 'オ', 'ウ'];

  /* 音高ヘルパー */
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const midiName = (m, mode) => {
    const idx = ((Math.round(m) % 12) + 12) % 12;
    const oct = Math.floor(Math.round(m) / 12) - 1;
    return mode === 'do' ? NOTE_DO[idx] : NOTE_EN[idx] + oct;
  };
  const solfegeOf = (m, tonic) => NOTE_DO[(((Math.round(m) - tonic) % 12) + 12) % 12];

  /* クラシック名曲データ（すべてパブリックドメイン）
     notes: [midi (0=休符), beats, lyric/hint, breath(1=息継ぎ)]
     chords: [beatStart, durBeats, [midi...]] */
  const SONGS = [
    {
      id: 'ode', title: '歓喜の歌（交響曲第9番）', comp: 'L. v. ベートーヴェン',
      era: '古典派', bpm: 108, tonic: 60, meter: 4, level: '★☆☆ 入門',
      tip: 'フレーズの頭をそろえ、息を細く長く保ちながらレガートでつなげましょう。',
      notes: [
        [64,1,'フ'], [64,1,'ロイ'], [65,1,'デ'], [67,1,'シェー'],
        [67,1,'ネ'], [65,1,'ゲッ'], [64,1,'テル'], [62,1,'フン'],
        [60,1,'ケン'], [60,1,'トホ'], [62,1,'テル'], [64,1,'アウ'],
        [64,1.5,'ス'], [62,0.5,'エ'], [62,2,'リジウム',1],
        [64,1,'ヴィア'], [64,1,'ベ'], [65,1,'トレー'], [67,1,'テン'],
        [67,1,'フォイ'], [65,1,'エル'], [64,1,'トルン'], [62,1,'ケン'],
        [60,1,'ヒン'], [60,1,'ムリッ'], [62,1,'シェ'], [64,1,'ダイン'],
        [62,1.5,'ハイ'], [60,0.5,'リヒ'], [60,2,'トゥム',1]
      ],
      chords: [
        [0,4,[48,55,60]], [4,4,[43,50,55]], [8,4,[48,55,60]], [12,4,[43,50,55]],
        [16,4,[48,55,60]], [20,4,[43,50,55]], [24,4,[48,55,60]], [28,4,[43,50,55]]
      ]
    },
    {
      id: 'ave_g', title: 'アヴェ・マリア', comp: 'J. S. バッハ / C. グノー',
      era: 'バロック／ロマン派', bpm: 64, tonic: 60, meter: 4, level: '★★☆ 定番',
      tip: 'アルペジオの上を浮くように。長い音符の後半で母音を明るく保つと響きが落ちません。',
      notes: [
        [64,4,'ア',0], [65,4,'ヴェ',0], [67,4,'マ',0], [69,2,'リー',0], [67,2,'ア',1],
        [72,3,'グラ',0], [71,1,'ツィ',0], [69,2,'ア',0], [67,2,'プレー',1],
        [65,3,'ナ',0], [64,1,'ド',0], [62,2,'ミ',0], [60,2,'ヌス',1]
      ],
      chords: [
        [0,4,[48,52,55,60]], [4,4,[48,53,57,60]], [8,4,[48,52,55,60]], [12,4,[45,52,57,60]],
        [16,4,[48,52,55,60]], [20,4,[43,50,55,59]], [24,4,[45,48,52,57]], [28,4,[48,52,55,60]]
      ]
    },
    {
      id: 'air_g', title: 'G線上のアリア', comp: 'J. S. バッハ',
      era: 'バロック', bpm: 58, tonic: 60, meter: 4, level: '★★☆ レガート',
      tip: '最初のロングトーンはのどを押さず、息の支えだけでまっすぐ伸ばします。',
      notes: [
        [76,4,'アー',0], [76,1,'ー',0], [74,1,'ー',0], [72,1,'ー',0], [71,1,'ー',1],
        [69,2,'アー',0], [67,2,'ー',0], [65,1,'ー',0], [64,1,'ー',0], [62,2,'ー',1],
        [74,3,'アー',0], [72,1,'ー',0], [71,2,'ー',0], [69,2,'ー',0],
        [67,2,'ー',0], [65,2,'ー',0], [64,4,'アー',1]
      ],
      chords: [
        [0,4,[48,55,60]], [4,4,[47,55,59]], [8,4,[45,52,57]], [12,4,[43,50,55]],
        [16,4,[41,48,53]], [20,4,[43,50,55]], [24,4,[48,52,55]]
      ]
    },
    {
      id: 'canon', title: 'カノン（主旋律）', comp: 'J. パッヘルベル',
      era: 'バロック', bpm: 72, tonic: 62, meter: 4, level: '★☆☆ 安定',
      tip: '低いバスが繰り返す安定した和声に、やさしい息を乗せて歌いましょう。',
      notes: [
        [78,2,'アー',0], [76,2,'アー',0], [74,2,'アー',0], [73,2,'アー',1],
        [71,2,'アー',0], [69,2,'アー',0], [71,2,'アー',0], [73,2,'アー',1],
        [74,1,'ド',0], [73,1,'シ',0], [74,1,'ド',0], [69,1,'ソ',0],
        [71,1,'ラ',0], [69,1,'ソ',0], [67,1,'ファ',0], [66,1,'ミ',1],
        [67,2,'ファ',0], [69,2,'ソ',0], [74,4,'ド',1]
      ],
      chords: [
        [0,2,[50,54,57]], [2,2,[45,49,52]], [4,2,[47,50,54]], [6,2,[42,45,49]],
        [8,2,[43,47,50]], [10,2,[38,42,45]], [12,2,[43,47,50]], [14,2,[45,49,52]],
        [16,2,[50,54,57]], [18,2,[45,49,52]], [20,2,[47,50,54]], [22,2,[42,45,49]],
        [24,2,[43,47,50]], [26,2,[45,49,52]], [28,4,[50,54,57]]
      ]
    },
    {
      id: 'lullaby', title: '子守歌（Wiegenlied）', comp: 'J. ブラームス',
      era: 'ロマン派', bpm: 78, tonic: 60, meter: 3, level: '★☆☆ 3拍子',
      tip: '3拍子のゆりかごのように、1拍目にやわらかい重心を置いて歌いましょう。',
      notes: [
        [64,0.5,'グー',0], [64,0.5,'テン',0], [67,2,'アー',0], [64,0.5,'ベント',0], [64,0.5,'グート',0],
        [67,2,'ナハト',1], [64,0.5,'ミット',0], [67,0.5,'ロー',0], [72,1,'ゼン',0],
        [71,1,'ベ',0], [69,1,'ダハト',1], [69,1,'ミット',0], [67,1,'ネー',0], [62,1,'グレ',0],
        [65,1,'ライン',0], [64,1,'ベ',0], [62,1,'シュテクト',1],
        [62,0.5,'シュ',0], [64,0.5,'ルプフ',0], [65,1,'ウン',0], [67,1,'ター',0], [60,3,'ディック',1]
      ],
      chords: [
        [0,3,[48,55,60]], [3,3,[48,55,60]], [6,3,[48,55,60]], [9,3,[41,48,53]],
        [12,3,[43,50,55]], [15,3,[43,50,55]], [18,3,[43,50,55]], [21,3,[48,55,60]]
      ]
    },
    {
      id: 'jesu', title: '主よ、人の望みの喜びよ', comp: 'J. S. バッハ',
      era: 'バロック', bpm: 84, tonic: 67, meter: 3, level: '★★☆ 教会声楽',
      tip: 'コラール（讃美歌）のように、子音はやわらかく母音を長く響かせます。',
      notes: [
        [67,1,'ヴォー',0], [69,1,'ル',0], [71,2,'ミール',0], [74,1,'ダ',0], [72,1,'ス',0],
        [72,2,'イ',0], [76,1,'ヒ',0], [74,2,'イェー',0], [74,1,'ズ',1],
        [79,1,'ハ',0], [78,1,'ー',0], [79,1,'べ',0], [74,1,'オ',0], [71,1,'ー',0], [67,1,'ヴィー',1],
        [69,1,'ラ',0], [71,1,'ン',0], [72,1,'ゲ',0], [71,1,'シュ',0], [69,1,'オ',0], [67,3,'ン',1]
      ],
      chords: [
        [0,3,[43,50,55,59]], [3,3,[48,52,55,60]], [6,3,[48,52,55,60]], [9,3,[43,50,55,59]],
        [12,3,[43,50,55,59]], [15,3,[43,50,55,59]], [18,3,[45,50,54,57]], [21,3,[43,50,55,59]]
      ]
    },
    {
      id: 'lascia', title: '私を泣かせてください', comp: 'G. F. ヘンデル',
      era: 'バロック（イタリア歌曲）', bpm: 60, tonic: 65, meter: 3, level: '★★☆ アリア',
      tip: '息をためず、嘆きの中にも品格あるレガート。母音（ア・イ・オ）の縦の響きを意識しましょう。',
      notes: [
        [65,1,'ラ',0], [69,2,'シャ',0], [67,1,'キオ',0], [65,2,'ピャン',1],
        [65,1,'ガ',0], [70,2,'クル',0], [69,1,'ダ',0], [67,2,'ソル',1],
        [69,1,'テ',0], [72,2,'エ',0], [70,1,'ケ',0], [69,1,'ソ',0], [67,1,'スピー',1],
        [67,1,'リ',0], [69,1,'ラ',0], [65,1,'リ',0], [64,1,'ベ',0], [65,2,'タ',1]
      ],
      chords: [
        [0,3,[41,48,53,57]], [3,3,[41,48,53,57]], [6,3,[46,50,53,58]], [9,3,[48,52,55,60]],
        [12,3,[41,48,53,57]], [15,3,[46,50,53,58]], [18,3,[48,52,55,60]], [21,3,[41,48,53,57]]
      ]
    },
    {
      id: 'verum', title: 'アヴェ・ヴェルム・コルプス', comp: 'W. A. モーツァルト',
      era: '古典派（合唱・声楽）', bpm: 56, tonic: 62, meter: 4, level: '★★☆ 合唱',
      tip: '静かな祈りのように、弱い声（ピアノ）でも息のスピードを落とさないのがコツです。',
      notes: [
        [69,2,'ア',0], [74,1,'ー',0], [66,1,'ヴェ',0], [69,2,'ヴェー',0], [67,2,'ルム',1],
        [67,2,'コー',0], [71,1,'ル',0], [69,1,'プ',0], [67,2,'ス',0], [66,2,'ナートゥム',1],
        [64,2,'デー',0], [66,2,'マ',0], [67,2,'リー',0], [66,2,'ア',0],
        [64,4,'ヴィルギネ',1]
      ],
      chords: [
        [0,4,[50,54,57]], [4,4,[43,50,55]], [8,4,[43,47,50]], [12,4,[50,54,57]],
        [16,4,[45,49,52]], [20,4,[43,47,50]], [24,4,[45,49,52]], [28,4,[50,54,57]]
      ]
    }
  ];

  const VOCALS = [
    { id: 'hum', name: 'ハミング（5音スケール）', desc: '口を閉じて眉間・鼻腔に響きを集めます。力を抜く最初の1本。', syll: ['ンー', 'ンー', 'ンー', 'ンー', 'ンー', 'ンー', 'ンー', 'ンー', 'ンー'], pat: [0, 2, 4, 5, 7, 5, 4, 2, 0], stepDur: 0.45 },
    { id: 'vowel', name: 'イタリア母音（A-E-I-O-U）', desc: '同じ音の高さで5つの母音を滑らかにつなぎ、響きの位置をそろえます。', syll: ['ア', 'エ', 'イ', 'オ', 'ウ'], pat: [0, 0, 0, 0, 0], stepDur: 0.9 },
    { id: 'arp', name: 'アルペジオ（1-3-5-8-5-3-1）', desc: '胸声と頭声をつなぐ定番練習。高い音ほど顎を下げて軽く歌います。', syll: ['ラ', 'ー', 'ー', 'ー', 'ー', 'ー', 'ー'], pat: [0, 4, 7, 12, 7, 4, 0], stepDur: 0.5 },
    { id: 'lip', name: 'リップトリル（息の支え）', desc: '唇を軽く震わせながら、一定の息のスピードを保つ感覚をつかみます。', syll: ['ブ', 'ル', 'ル', 'ル', 'ル', 'ル', 'ル'], pat: [0, 2, 4, 5, 7, 4, 0], stepDur: 0.4 }
  ];

  /* 学生の健康のための歌の空間（呼吸・気分転換・リラックス） */
  const HEALTH_SPACES = [
    { id: 'calm', name: '呼吸をととのえる', tag: '勉強の合間', desc: '静かなハミングと4-4-8呼吸で、緊張をほどいて心拍を落ち着けます。', cue: '肩をふっと落として、吸うときより長く「ンー」と細く声を出します。', chord: [48, 55, 60], inSec: 4, holdSec: 4, outSec: 8 },
    { id: 'bright', name: '気分を明るくする', tag: '朝・気分転換', desc: 'やわらかな長三和音に合わせて、軽い声で背伸びするように歌います。', cue: '目を画面から離し、口角を少し上げて「ラー」と響かせましょう。', chord: [55, 59, 62, 67], inSec: 3, holdSec: 1, outSec: 6 },
    { id: 'rest', name: '頭を休める', tag: '夜・リラックス', desc: '低めのあたたかい和音の上で、ため息まじりの小さな声で休みます。', cue: '音程は気にしなくて大丈夫。眠る前の静かな息づかいを大切にします。', chord: [45, 52, 57, 60], inSec: 4, holdSec: 2, outSec: 8 },
    { id: 'release', name: '肩・のどをほぐす', tag: '長時間作業のあと', desc: 'あくびのように喉の奥を開いた軽い「フー」「ブーン」でこわばりをほどきます。', cue: '首や顎に力を入れず、リップトリルやハミングでそっと揺らす感覚で。', chord: [50, 57, 62], inSec: 3, holdSec: 2, outSec: 7 }
  ];
  /* 現来書院 校歌（オリジナル・賛歌調） */
  const ANTHEM = {
    id: 'genrai_anthem', title: '現来書院 校歌「現と来の光」', comp: '現来書院（Lux et Nexus）',
    era: '校歌・オリジナル', bpm: 88, tonic: 62, meter: 4, level: '🏛️ 校歌',
    tip: '1番・2番とも、言葉のまとまりごとに息をつなぎ、結びの「Lux et Nexus」はやわらかく響かせます。',
    lyrics: [
      '1番\nいまをみつめ　あすをひらく\nことばのうみ　こえてつなぐ\nとわのひかり　むねにともし\nわれらあゆむ　げんらいしょいん',
      '2番\nひとつひとつの　ちいさなとい\nせかいのちえ　むすぶかけはし\nしずかにまなび　ゆたかにうたう\nLux et Nexus　げんらいしょいん'
    ],
    notes: [
      [62,1,'い'], [66,1,'ま'], [69,1.5,'を'], [67,0.5,'み'], [66,2,'つ'], [64,2,'め',1],
      [64,1,'あ'], [67,1,'す'], [71,1.5,'を'], [69,0.5,'ひ'], [67,2,'ら'], [66,2,'く',1],
      [69,1,'こ'], [71,1,'と'], [74,1.5,'ば'], [73,0.5,'の'], [71,1,'う'], [69,1,'み'], [67,2,'よ',1],
      [66,1,'げ'], [67,1,'ん'], [69,1,'ら'], [64,1,'い'], [62,4,'しょいん',1]
    ],
    chords: [
      [0,4,[50,54,57]], [4,4,[45,49,52]], [8,4,[43,47,50]], [12,4,[50,54,57]],
      [16,4,[47,50,54]], [20,4,[43,47,50]], [24,4,[45,49,52]], [28,4,[50,54,57]]
    ]
  };

  /* 学校のBGM（Web Audio API で静かにループ生成） */
  const BGMS = [
    { id: 'library', name: '図書館（集中）', desc: '静かなピアノ風の循環アルペジオ。読書や講義の背景に。', stepMs: 650, seq: [[50,57,62], [45,52,61], [47,54,62], [43,50,59]], type: 'sine', arp: true },
    { id: 'courtyard', name: '中庭（ひと休み）', desc: 'あたたかいハープ風のやわらかな和音。休憩時間に。', stepMs: 900, seq: [[48,55,60,64], [45,52,57,60], [41,48,53,57], [43,50,55,59]], type: 'triangle', arp: true },
    { id: 'morning', name: '朝の講堂', desc: '透明感のある明るい広がり。一日の学びの始まりに。', stepMs: 1400, seq: [[50,57,62,66], [43,50,55,62], [45,52,57,64], [50,57,62,66]], type: 'sine', arp: false },
    { id: 'night', name: '夜の自習室', desc: '低めで落ち着いたアンビエント和音。夜の復習や整理に。', stepMs: 1800, seq: [[45,52,57], [41,48,53], [43,50,55], [45,52,57]], type: 'sine', arp: false }
  ];

  const HEALTH_MOODS = ['すっきり', 'おだやか', 'ぽかぽか', 'すこし眠い'];

  /* 状態 */
  const st = {
    songId: 'ode',
    voiceId: 'sop',
    shift: 0,
    bpm: 108,
    mode: 'both',      // both | acc | mel
    syll: 'lyric',     // lyric | do | vowel
    playing: false,
    noteIdx: -1,
    vocalId: 'hum',
    vocalStep: 0,      // 半音ステップ
    vocalRunning: false,
    micOn: false,
    micNote: null,
    breathOn: false,
    healthId: 'calm',
    healthMin: 3,
    healthOn: false,
    bgmId: 'library',
    bgmVol: 0.05,
    bgmOn: false
  };

  let ac = null, playTimers = [], micStream = null, micRaf = 0, micAnalyser = null, micBuf = null, breathTimer = 0, healthTimer = 0, bgmTimer = 0;

  const loadLog = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch { return []; } };
  const saveLog = arr => { try { localStorage.setItem(STORE_KEY, JSON.stringify(arr.slice(0, 60))); } catch {} };
  const addLog = (title, detail) => {
    const arr = loadLog();
    arr.unshift({ id: Date.now().toString(36), at: new Date().toISOString().slice(0, 16).replace('T', ' '), title, detail });
    saveLog(arr);
  };

  const ensureAudio = () => {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  };

  /* 声に近いあたたかいガイド音（triangle + フォルマント寄りローパス + 微ビブラート） */
  function playVoiceNote(midi, durSec, vol = 0.22) {
    const ctx = ensureAudio(); if (!ctx || midi <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator(), vib = ctx.createOscillator(), vGain = ctx.createGain();
    const flt = ctx.createBiquadFilter(), gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(mtof(midi), now);
    vib.type = 'sine'; vib.frequency.value = 5.2;
    vGain.gain.value = mtof(midi) * 0.008;
    vib.connect(vGain); vGain.connect(osc.frequency);
    flt.type = 'lowpass'; flt.frequency.value = Math.min(2600, mtof(midi) * 4.2); flt.Q.value = 1.6;
    const atk = Math.min(0.08, durSec * 0.2), rel = Math.min(0.14, durSec * 0.3);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + atk);
    gain.gain.setValueAtTime(vol * 0.9, Math.max(now + atk, now + durSec - rel));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.03);
    osc.connect(flt); flt.connect(gain); gain.connect(ctx.destination);
    osc.start(now); vib.start(now);
    osc.stop(now + durSec + 0.05); vib.stop(now + durSec + 0.05);
  }

  /* やわらかな伴奏和音（ピアノ／ハープ風） */
  function playChord(midis, durSec, vol = 0.06) {
    const ctx = ensureAudio(); if (!ctx || !midis.length) return;
    const now = ctx.currentTime;
    midis.forEach((m, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      const t0 = now + i * 0.04;
      osc.frequency.setValueAtTime(mtof(m), t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec + 0.2);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + durSec + 0.25);
    });
  }

  function stopPlay() {
    playTimers.forEach(t => clearTimeout(t));
    playTimers = [];
    st.playing = false;
    st.vocalRunning = false;
    st.noteIdx = -1;
    const b = document.getElementById('muPlay'); if (b) b.textContent = '▶ 再生して歌う';
    document.querySelectorAll('.mu-note').forEach(el => el.classList.remove('on'));
    const cur = document.getElementById('muCur'); if (cur) cur.textContent = '待機中';
  }

  function stopBreath() {
    clearInterval(breathTimer); breathTimer = 0; st.breathOn = false;
    const b = document.getElementById('muBreathBtn'); if (b) b.textContent = '🌬️ 呼吸ガイドを始める';
    const lab = document.getElementById('muBreathLab'); if (lab) lab.textContent = '4拍で吸う → 8拍で細く長く歌う';
    const bar = document.getElementById('muBreathBar'); if (bar) bar.style.width = '0%';
  }

  function stopMic() {
    cancelAnimationFrame(micRaf); micRaf = 0;
    if (micStream) { micStream.getTracks().forEach(tr => tr.stop()); micStream = null; }
    micAnalyser = null; st.micOn = false; st.micNote = null;
    const b = document.getElementById('muMicBtn'); if (b) b.textContent = '🎤 マイクON（音程を見る）';
    const o = document.getElementById('muPitchOut'); if (o) o.textContent = 'マイクはオフです（音声は送信・保存されません）';
    const n = document.getElementById('muPitchNeedle'); if (n) n.style.left = '50%';
  }

  function stopHealth() {
    clearInterval(healthTimer); healthTimer = 0; st.healthOn = false;
    const b = document.getElementById('muHealthBtn'); if (b) b.textContent = '▶ 静かに始める';
    const lab = document.getElementById('muHealthLab'); if (lab) lab.textContent = '好きな時間を選んで、深呼吸と一緒に声を出しましょう';
    const bar = document.getElementById('muHealthBar'); if (bar) bar.style.width = '0%';
    const tm = document.getElementById('muHealthTime'); if (tm) tm.textContent = `${st.healthMin}:00`;
  }

  function stopBgm() {
    clearInterval(bgmTimer); bgmTimer = 0; st.bgmOn = false;
    const b = document.getElementById('muBgmBtn'); if (b) b.textContent = '▶ BGMを流す';
    const lab = document.getElementById('muBgmLab'); if (lab) lab.textContent = 'BGMは停止中です';
  }

  function stopAll() { stopPlay(); stopMic(); stopBreath(); stopHealth(); stopBgm(); }

  /* 自己相関法によるピッチ検出（声の帯域 75〜1100Hz） */
  function detectPitch(buf, sr) {
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.015) return null;
    const minLag = Math.floor(sr / 1100), maxLag = Math.min(Math.floor(sr / 75), buf.length >> 1);
    let bestLag = -1, bestCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let c = 0, e = 0;
      for (let i = 0; i < buf.length - lag; i++) { c += buf[i] * buf[i + lag]; e += buf[i] * buf[i]; }
      const r = e ? c / e : 0;
      if (r > bestCorr) { bestCorr = r; bestLag = lag; }
    }
    return bestCorr > 0.78 && bestLag > 0 ? sr / bestLag : null;
  }

  function startMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const o = document.getElementById('muPitchOut');
      if (o) o.textContent = 'このブラウザではマイク入力に対応していません。';
      return;
    }
    ensureAudio();
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      .then(stream => {
        micStream = stream;
        const src = ac.createMediaStreamSource(stream);
        micAnalyser = ac.createAnalyser();
        micAnalyser.fftSize = 2048;
        micBuf = new Float32Array(micAnalyser.fftSize);
        src.connect(micAnalyser);
        st.micOn = true;
        const b = document.getElementById('muMicBtn'); if (b) b.textContent = '⏹ マイクOFF';
        const tick = () => {
          if (!st.micOn || !micAnalyser) return;
          micAnalyser.getFloatTimeDomainData(micBuf);
          const hz = detectPitch(micBuf, ac.sampleRate);
          const out = document.getElementById('muPitchOut');
          const needle = document.getElementById('muPitchNeedle');
          if (hz) {
            const mf = 69 + 12 * Math.log2(hz / 440);
            const mr = Math.round(mf);
            const cent = Math.round((mf - mr) * 100);
            st.micNote = mr;
            if (out) out.innerHTML = `<b>${midiName(mr, 'do')}</b>（${midiName(mr, 'en')}） · ${hz.toFixed(1)} Hz · <span class="${Math.abs(cent) <= 15 ? 'mu-ok' : 'mu-warn'}">${cent >= 0 ? '+' : ''}${cent} cent</span>`;
            if (needle) needle.style.left = Math.max(5, Math.min(95, 50 + cent)) + '%';
          } else if (out) {
            out.textContent = '声を出してください…（例：アー / ンー）';
          }
          micRaf = requestAnimationFrame(tick);
        };
        tick();
      })
      .catch(() => {
        const o = document.getElementById('muPitchOut');
        if (o) o.textContent = 'マイクの利用が許可されませんでした。ブラウザの設定を確認してください。';
      });
  }

  /* 簡易ピアノロール SVG（音の高さを視覚化） */
  function rollSvg(song, shift, activeIdx) {
    const valid = song.notes.filter(n => n[0] > 0).map(n => n[0] + shift);
    const minM = Math.min(...valid) - 2, maxM = Math.max(...valid) + 2;
    const totalB = song.notes.reduce((a, n) => a + n[1], 0);
    const W = 560, H = 128, P = 12;
    const X = b => P + (b / (totalB || 1)) * (W - P * 2);
    const Y = m => H - 18 - ((m - minM) / ((maxM - minM) || 1)) * (H - 30);
    let beat = 0;
    const bars = song.notes.map((n, i) => {
      const [m, d, l, br] = n;
      const x = X(beat), w = Math.max(4, X(beat + d) - x - 2);
      beat += d;
      if (m <= 0) return '';
      const y = Y(m + shift);
      return `<g class="mu-note${i === activeIdx ? ' on' : ''}" data-ni="${i}"><rect x="${x.toFixed(1)}" y="${(y - 6).toFixed(1)}" width="${w.toFixed(1)}" height="12" rx="4"/>${br ? `<text x="${(x + w + 1).toFixed(1)}" y="${(y - 9).toFixed(1)}" font-size="9" class="mu-br">V</text>` : ''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="mu-roll" role="img" aria-label="${song.title} 旋律ロール">${bars}</svg>`;
  }

  const labelOfNote = (n, i, song, shift) => {
    const [m, , lyric] = n;
    if (m <= 0) return '休';
    if (st.syll === 'do') return solfegeOf(m + shift, song.tonic + shift);
    if (st.syll === 'vowel') return VOWELS[i % VOWELS.length];
    return lyric || solfegeOf(m + shift, song.tonic + shift);
  };

  function songById(id) { return SONGS.find(s => s.id === id) || SONGS[0]; }

  function playSong(song) {
    stopPlay(); ensureAudio();
    st.playing = true;
    const beatMs = 60000 / st.bpm;
    const btn = document.getElementById('muPlay'); if (btn) btn.textContent = '⏹ 停止';
    if (st.mode !== 'mel') {
      song.chords.forEach(([bs, dur, ms]) => {
        playTimers.push(setTimeout(() => {
          if (!st.playing) return;
          playChord(ms.map(x => x + st.shift), (dur * beatMs) / 1000, 0.065);
        }, bs * beatMs));
      });
    }
    let acc = 0;
    song.notes.forEach((n, i) => {
      const [m, dur, , br] = n;
      const start = acc; acc += dur;
      playTimers.push(setTimeout(() => {
        if (!st.playing) return;
        st.noteIdx = i;
        document.querySelectorAll('.mu-note').forEach(el => el.classList.toggle('on', Number(el.dataset.ni) === i));
        const cur = document.getElementById('muCur');
        const next = song.notes[i + 1];
        if (cur) cur.innerHTML = `いま：<b>${labelOfNote(n, i, song, st.shift)}</b>（${m > 0 ? midiName(m + st.shift, 'en') : '休符'}）${br ? ' <span class="mu-bv">V 息継ぎ</span>' : ''}${next ? `　→　つぎ：${labelOfNote(next, i + 1, song, st.shift)}` : ''}`;
        if (st.mode !== 'acc' && m > 0) playVoiceNote(m + st.shift, (dur * beatMs) / 1000 * 0.94, 0.2);
      }, start * beatMs));
    });
    playTimers.push(setTimeout(() => {
      stopPlay();
      addLog(song.title, `${song.comp} · 移調 ${st.shift >= 0 ? '+' : ''}${st.shift} · ♩=${st.bpm}`);
      const cur = document.getElementById('muCur'); if (cur) cur.textContent = '最後まで歌いました！記録に1回追加しました。';
    }, acc * beatMs + 250));
  }

  function playVocal(v) {
    stopPlay(); ensureAudio();
    st.vocalRunning = true;
    const voice = VOICES.find(x => x.id === st.voiceId) || VOICES[0];
    const root = voice.base + st.vocalStep;
    const cur = document.getElementById('muVocCur');
    v.pat.forEach((iv, i) => {
      playTimers.push(setTimeout(() => {
        if (!st.vocalRunning) return;
        const m = root + iv;
        playVoiceNote(m, v.stepDur * 0.92, 0.22);
        if (cur) cur.innerHTML = `<b>${v.syll[i] || 'ー'}</b>（${midiName(m, 'do')} / ${midiName(m, 'en')}）`;
      }, i * v.stepDur * 1000));
    });
    playTimers.push(setTimeout(() => {
      st.vocalRunning = false;
      if (cur) cur.textContent = 'おつかれさま！「＋半音上げて次へ」でもう1回歌えます。';
    }, v.pat.length * v.stepDur * 1000 + 120));
  }

  function html(A, tab) {
    const { t, esc } = A;
    const curTab = TABS.some(x => x[0] === tab) ? tab : 'sing';
    const bar = `<p class="chipsrow" role="tablist">${TABS.map(([k, l]) => `<button class="fchip${k === curTab ? ' on' : ''}" data-mtab="${k}">${t(l)}</button>`).join('')}</p>`;
    let body = '';

    if (curTab === 'sing') {
      const song = songById(st.songId);
      body = `
        <div class="mu-card">
          <p class="small mu-lead">${t('声でクラシックの名曲を歌う練習スタジオです。声域に合わせてキーを変え、ガイド音や伴奏に合わせて歌えます（外部音源なし）。')}</p>
          <div class="mu-songs">${SONGS.map(s => `<button type="button" class="mu-song${s.id === song.id ? ' on' : ''}" data-msong="${s.id}"><b>${esc(s.title)}</b><span>${esc(s.comp)} · ${esc(s.level)}</span></button>`).join('')}</div>
        </div>
        <div class="mu-card">
          <div class="mu-head"><div><h3>${esc(song.title)}</h3><p class="small">${esc(song.comp)}（${esc(song.era)}）· ${song.meter}拍子</p></div>
            <div class="mu-actions"><button type="button" class="go mu-play" id="muPlay">▶ ${t('再生して歌う')}</button><button type="button" class="back" id="muLogNow">✓ ${t('練習記録')}</button></div>
          </div>
          <p class="mu-tip">${esc(song.tip)}</p>
          <div class="mu-cur" id="muCur">${t('待機中')} · ${t('「再生して歌う」を押すと音と視覚ガイドが動きます')}</div>
          ${rollSvg(song, st.shift, st.noteIdx)}
          <div class="mu-lyrics" aria-label="${t('歌う音符')}">${song.notes.map((n, i) => `<span class="mu-note${i === st.noteIdx ? ' on' : ''}" data-ni="${i}">${esc(labelOfNote(n, i, song, st.shift))}${n[3] ? '<sup class="mu-bv">V</sup>' : ''}</span>`).join('')}</div>
          <div class="mu-ctrl">
            <label><span>${t('声域プリセット')}</span>
              <span class="chipsrow">${VOICES.map(v => `<button type="button" class="fchip${st.voiceId === v.id ? ' on' : ''}" data-mvoice="${v.id}">${esc(v.name)}</button>`).join('')}</span>
            </label>
            <label><span>${t('移調（キー）')}：<b id="muShiftV">${st.shift >= 0 ? '+' : ''}${st.shift}</b> ${t('半音')}</span><input id="muShift" type="range" min="-17" max="7" step="1" value="${st.shift}"></label>
            <label><span>${t('テンポ')}：♩=<b id="muBpmV">${st.bpm}</b></span><input id="muBpm" type="range" min="44" max="144" step="2" value="${st.bpm}"></label>
            <label><span>${t('再生モード')}</span>
              <span class="chipsrow">${[['both', 'ガイド＋伴奏'], ['acc', '伴奏のみ'], ['mel', 'メロディのみ']].map(([k, l]) => `<button type="button" class="fchip${st.mode === k ? ' on' : ''}" data-mmode="${k}">${t(l)}</button>`).join('')}</span>
            </label>
            <label><span>${t('歌う表記')}</span>
              <span class="chipsrow">${[['lyric', '原詞・発声'], ['do', 'ドレミ（移動ド）'], ['vowel', '母音（アエイオウ）']].map(([k, l]) => `<button type="button" class="fchip${st.syll === k ? ' on' : ''}" data-msyll="${k}">${t(l)}</button>`).join('')}</span>
            </label>
          </div>
        </div>`;
    } else if (curTab === 'anthem') {
      const bg = BGMS.find(x => x.id === st.bgmId) || BGMS[0];
      body = `
        <div class="mu-card mu-acard">
          <div class="mu-head">
            <div><h3>${esc(ANTHEM.title)}</h3><p class="small">${esc(ANTHEM.comp)} · ♩=${ANTHEM.bpm} · ${ANTHEM.meter}拍子</p></div>
            <button type="button" class="go mu-play" id="muAnthPlay">▶ ${t('校歌を歌う')}</button>
          </div>
          <p class="mu-tip">${esc(ANTHEM.tip)}</p>
          <div class="mu-cur" id="muCur">${t('待機中')} · ${t('伴奏とガイド音に合わせて歌えます')}</div>
          ${rollSvg(ANTHEM, st.shift, st.noteIdx)}
          <div class="mu-av">
            ${ANTHEM.lyrics.map(v => `<p class="mu-verse">${esc(v).replace(/\n/g, '<br>')}</p>`).join('')}
          </div>
          <div class="mu-actions">
            <span class="chipsrow">${VOICES.map(vx => `<button type="button" class="fchip${st.voiceId === vx.id ? ' on' : ''}" data-mvoice="${vx.id}">${esc(vx.name)}</button>`).join('')}</span>
          </div>
        </div>
        <div class="mu-card">
          <h3>${t('学校のBGM（勉強・休憩の環境音楽）')}</h3>
          <p class="small mu-lead">${t('すべてこのブラウザの中で静かに生成してループ再生します。外部通信や音源読み込みはありません。')}</p>
          <div class="mu-songs">${BGMS.map(x => `<button type="button" class="mu-song${x.id === bg.id ? ' on' : ''}" data-mbgm="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.desc)}</span></button>`).join('')}</div>
          <div class="mu-ctrl">
            <label><span>${t('BGMの音量')}：<b id="muBgmVolV">${Math.round(st.bgmVol * 100)}</b>%</span><input id="muBgmVol" type="range" min="1" max="15" step="1" value="${Math.round(st.bgmVol * 100)}"></label>
          </div>
          <p class="mu-cur" id="muBgmLab">${t('BGMは停止中です')}</p>
          <button type="button" class="go" id="muBgmBtn">▶ ${t('BGMを流す')}</button>
        </div>`;
    } else if (curTab === 'health') {
      const hs = HEALTH_SPACES.find(x => x.id === st.healthId) || HEALTH_SPACES[0];
      body = `
        <div class="mu-card mu-hcard">
          <h3>${t('学生の健康のための歌の空間')}</h3>
          <p class="small mu-lead">${t('勉強の合間や一日の終わりに、小さな声で呼吸をととのえて気分転換するための静かな場所です。上手に歌う必要はありません。')}</p>
          <div class="mu-songs">${HEALTH_SPACES.map(x => `<button type="button" class="mu-song${x.id === hs.id ? ' on' : ''}" data-mhs="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.tag)} · ${esc(x.desc)}</span></button>`).join('')}</div>
          <p class="mu-tip">${esc(hs.cue)}</p>
          <div class="mu-hmeta">
            <span class="chipsrow">${[1, 3, 5].map(m => `<button type="button" class="fchip${st.healthMin === m ? ' on' : ''}" data-mhmin="${m}">${m}${t('分')}</button>`).join('')}</span>
            <span class="mu-htime" id="muHealthTime">${st.healthMin}:00</span>
          </div>
          <div class="mu-bwrap"><div class="mu-bbar mu-hbar" id="muHealthBar"></div></div>
          <p class="mu-cur" id="muHealthLab">${t('好きな時間を選んで、深呼吸と一緒に声を出しましょう')}</p>
          <div class="mu-actions">
            <button type="button" class="go" id="muHealthBtn">▶ ${t('静かに始める')}</button>
            <button type="button" class="back" id="muHealthToSong">🎶 ${t('クラシックを歌うへ')}</button>
          </div>
        </div>
        <div class="mu-card">
          <h3>${t('歌ったあとの気分メモ（任意）')}</h3>
          <p class="small">${t('ワンタップで「練習の記録」にそっと残せます（この端末のみ保存）。')}</p>
          <p class="chipsrow">${HEALTH_MOODS.map(m => `<button type="button" class="fchip" data-mhmood="${esc(m)}">${esc(m)}</button>`).join('')}</p>
          <p class="small mu-hnote" id="muHealthNote">${t('無理に高い声や大きな声を出さず、のどの痛みやめまいを感じたらすぐ休んでください。ここは医療の代わりではなく、学びの合間の休憩空間です。')}</p>
        </div>`;
    } else if (curTab === 'vocal') {
      const voice = VOICES.find(x => x.id === st.voiceId) || VOICES[0];
      const v = VOCALS.find(x => x.id === st.vocalId) || VOCALS[0];
      body = `
        <div class="mu-card">
          <h3>${t('呼吸ガイド（クラシック発声の基礎）')}</h3>
          <p class="small">${t('肩を上げず、みぞおち・背中が広がるように4拍で吸い、8拍で細く一定の息を吐きながら「ンー」や「アー」で歌います。')}</p>
          <div class="mu-bwrap"><div class="mu-bbar" id="muBreathBar"></div></div>
          <p class="mu-cur" id="muBreathLab">${t('4拍で吸う → 8拍で細く長く歌う')}</p>
          <button type="button" class="back" id="muBreathBtn">🌬️ ${t('呼吸ガイドを始める')}</button>
        </div>
        <div class="mu-card">
          <h3>${t('声のウォームアップ')}</h3>
          <p class="chipsrow">${VOICES.map(vx => `<button type="button" class="fchip${st.voiceId === vx.id ? ' on' : ''}" data-mvoice="${vx.id}">${esc(vx.name)}（${esc(vx.range)}）</button>`).join('')}</p>
          <div class="mu-songs">${VOCALS.map(x => `<button type="button" class="mu-song${x.id === v.id ? ' on' : ''}" data-mvoc="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.desc)}</span></button>`).join('')}</div>
          <p class="mu-cur" id="muVocCur">${t('開始音')}：<b>${midiName(voice.base + st.vocalStep, 'en')}</b>（${midiName(voice.base + st.vocalStep, 'do')}） · ${esc(voice.note)}</p>
          <div class="mu-actions">
            <button type="button" class="go" id="muVocPlay">▶ ${t('再生して歌う')}</button>
            <button type="button" class="back" id="muVocDown">− ${t('半音下げる')}</button>
            <button type="button" class="back" id="muVocUp">＋ ${t('半音上げる')}</button>
          </div>
        </div>`;
    } else if (curTab === 'pitch') {
      const keys = [];
      for (let m = 57; m <= 72; m++) keys.push(m); // A3〜C5
      const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
      body = `
        <div class="mu-card">
          <h3>${t('マイク音程チェック（チューナー）')}</h3>
          <p class="small">${t('マイクで拾った声の高さをリアルタイムに表示します。音声はこの端末の中で解析するだけなので、録音・送信は一切しません。')}</p>
          <button type="button" class="go" id="muMicBtn">🎤 ${t('マイクON（音程を見る）')}</button>
          <div class="mu-gauge"><span class="mu-gmid"></span><i id="muPitchNeedle"></i></div>
          <p class="mu-cur" id="muPitchOut">${t('マイクはオフです（音声は送信・保存されません）')}</p>
        </div>
        <div class="mu-card">
          <h3>${t('基準音・ミニ鍵盤（音取り）')}</h3>
          <p class="small">${t('鍵盤を押すと声になじむ柔らかい音で鳴ります。A4（440Hz）は合唱・声楽の基準音です。')}</p>
          <div class="mu-keys">${keys.map(m => `<button type="button" class="mu-key${isBlack(m) ? ' blk' : ''}${m === 69 ? ' ref' : ''}" data-mkey="${m}"><span>${midiName(m, 'do')}</span><small>${midiName(m, 'en')}</small></button>`).join('')}</div>
        </div>`;
    } else {
      const logs = loadLog();
      body = `
        <div class="mu-card">
          <div class="mu-head"><h3>${t('歌った記録')}</h3>${logs.length ? `<button type="button" class="back" id="muClearLog">${t('記録を消す')}</button>` : ''}</div>
          ${logs.length ? `<ul class="mu-logs">${logs.map(x => `<li><b>${esc(x.title)}</b><span>${esc(x.detail)}</span><small>${esc(x.at)}</small></li>`).join('')}</ul>` : `<p class="small">${t('まだ記録がありません。クラシック曲を最後まで再生するか、「練習記録」ボタンを押すとここに残ります。')}</p>`}
        </div>`;
    }

    return `${bar}${body}`;
  }

  function bind(A, redraw, tab) {
    const curTab = TABS.some(x => x[0] === tab) ? tab : 'sing';
    const root = A.app;

    root.querySelectorAll('[data-mtab]').forEach(b => b.onclick = () => {
      stopAll();
      redraw(b.dataset.mtab);
    });

    const onVoice = id => {
      const v = VOICES.find(x => x.id === id); if (!v) return;
      st.voiceId = v.id; st.shift = v.shift; st.vocalStep = 0;
      stopPlay(); redraw(curTab);
    };
    root.querySelectorAll('[data-mvoice]').forEach(b => b.onclick = () => onVoice(b.dataset.mvoice));

    if (curTab === 'sing') {
      const song = songById(st.songId);
      root.querySelectorAll('[data-msong]').forEach(b => b.onclick = () => {
        stopPlay();
        st.songId = b.dataset.msong;
        st.bpm = songById(st.songId).bpm;
        redraw('sing');
      });
      root.querySelectorAll('[data-mmode]').forEach(b => b.onclick = () => { st.mode = b.dataset.mmode; redraw('sing'); });
      root.querySelectorAll('[data-msyll]').forEach(b => b.onclick = () => { st.syll = b.dataset.msyll; redraw('sing'); });
      const sh = document.getElementById('muShift');
      if (sh) sh.oninput = () => { st.shift = Number(sh.value); const v = document.getElementById('muShiftV'); if (v) v.textContent = (st.shift >= 0 ? '+' : '') + st.shift; };
      const bp = document.getElementById('muBpm');
      if (bp) bp.oninput = () => { st.bpm = Number(bp.value); const v = document.getElementById('muBpmV'); if (v) v.textContent = st.bpm; };
      const pl = document.getElementById('muPlay');
      if (pl) pl.onclick = () => st.playing ? stopPlay() : playSong(song);
      const lg = document.getElementById('muLogNow');
      if (lg) lg.onclick = () => {
        addLog(song.title, `${song.comp} · 移調 ${st.shift >= 0 ? '+' : ''}${st.shift} · ♩=${st.bpm}`);
        lg.textContent = '✓ 記録しました';
      };
    } else if (curTab === 'anthem') {
      const bg = BGMS.find(x => x.id === st.bgmId) || BGMS[0];
      const ap = document.getElementById('muAnthPlay');
      if (ap) ap.onclick = () => {
        if (st.playing) { stopPlay(); ap.textContent = '▶ 校歌を歌う'; return; }
        const oldBpm = st.bpm; st.bpm = ANTHEM.bpm;
        playSong(ANTHEM);
        ap.textContent = '⏹ 停止';
        st.bpm = oldBpm;
      };
      root.querySelectorAll('[data-mbgm]').forEach(b => b.onclick = () => { stopBgm(); st.bgmId = b.dataset.mbgm; redraw('anthem'); });
      const bv = document.getElementById('muBgmVol');
      if (bv) bv.oninput = () => { st.bgmVol = Number(bv.value) / 100; const el = document.getElementById('muBgmVolV'); if (el) el.textContent = bv.value; };
      const bb = document.getElementById('muBgmBtn');
      if (bb) bb.onclick = () => {
        if (st.bgmOn) return stopBgm();
        ensureAudio();
        st.bgmOn = true; bb.textContent = '⏹ BGMを止める';
        const lab = document.getElementById('muBgmLab'); if (lab) lab.textContent = `再生中：${bg.name}`;
        let step = 0;
        const playStep = () => {
          if (!st.bgmOn) return;
          const chord = bg.seq[step % bg.seq.length];
          if (bg.arp) {
            chord.forEach((m, i) => {
              const t0 = i * (bg.stepMs / chord.length);
              setTimeout(() => { if (st.bgmOn) playChord([m], (bg.stepMs * 1.4) / 1000, st.bgmVol); }, t0);
            });
          } else {
            playChord(chord, (bg.stepMs * 1.6) / 1000, st.bgmVol * 0.65);
          }
          step++;
        };
        playStep();
        bgmTimer = setInterval(playStep, bg.stepMs);
      };
    } else if (curTab === 'health') {
      const hs = HEALTH_SPACES.find(x => x.id === st.healthId) || HEALTH_SPACES[0];
      root.querySelectorAll('[data-mhs]').forEach(b => b.onclick = () => { stopHealth(); st.healthId = b.dataset.mhs; redraw('health'); });
      root.querySelectorAll('[data-mhmin]').forEach(b => b.onclick = () => { stopHealth(); st.healthMin = Number(b.dataset.mhmin); redraw('health'); });
      const toSong = document.getElementById('muHealthToSong'); if (toSong) toSong.onclick = () => { stopHealth(); redraw('sing'); };
      root.querySelectorAll('[data-mhmood]').forEach(b => b.onclick = () => {
        const mood = b.dataset.mhmood;
        addLog(`🌿 健康のうた：${hs.name}`, `気分「${mood}」 · ${st.healthMin}分`);
        const note = document.getElementById('muHealthNote');
        if (note) note.textContent = `記録しました：${hs.name}（${mood}）`;
      });
      const hb = document.getElementById('muHealthBtn');
      if (hb) hb.onclick = () => {
        if (st.healthOn) return stopHealth();
        ensureAudio();
        st.healthOn = true; hb.textContent = '⏹ そっと止める';
        const total = st.healthMin * 60;
        const cycle = hs.inSec + hs.holdSec + hs.outSec;
        let sec = 0;
        const fmtT = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        const tick = () => {
          if (!st.healthOn) return;
          if (sec >= total) {
            stopHealth();
            playChord(hs.chord.map(x => x + 12), 1.8, 0.05);
            addLog(`🌿 健康のうた：${hs.name}`, `${st.healthMin}分 完了`);
            const lab = document.getElementById('muHealthLab');
            if (lab) lab.textContent = 'おつかれさま。ひと息ついたら、記録に1回残りました。';
            return;
          }
          const left = total - sec;
          const p = sec % cycle;
          const tm = document.getElementById('muHealthTime'); if (tm) tm.textContent = fmtT(left);
          const lab = document.getElementById('muHealthLab');
          const bar = document.getElementById('muHealthBar');
          if (p === 0) playChord(hs.chord, Math.min(cycle - 0.3, 6), 0.045);
          if (p < hs.inSec) {
            if (lab) lab.textContent = `吸う（${p + 1} / ${hs.inSec}）… やわらかく鼻から`;
            if (bar) bar.style.width = ((p + 1) / hs.inSec * 100) + '%';
          } else if (p < hs.inSec + hs.holdSec) {
            const h = p - hs.inSec + 1;
            if (lab) lab.textContent = `ひと呼吸（${h} / ${hs.holdSec}）… 肩の力を抜く`;
            if (bar) bar.style.width = '100%';
          } else {
            const o = p - hs.inSec - hs.holdSec + 1;
            if (lab) lab.textContent = `歌う・吐く（${o} / ${hs.outSec}）… 小さく「ンー」「アー」`;
            if (bar) bar.style.width = Math.max(0, (hs.outSec - o) / hs.outSec * 100) + '%';
          }
          sec++;
        };
        tick();
        healthTimer = setInterval(tick, 1000);
      };
    } else if (curTab === 'vocal') {
      const v = VOCALS.find(x => x.id === st.vocalId) || VOCALS[0];
      root.querySelectorAll('[data-mvoc]').forEach(b => b.onclick = () => { stopPlay(); st.vocalId = b.dataset.mvoc; redraw('vocal'); });
      const vp = document.getElementById('muVocPlay'); if (vp) vp.onclick = () => playVocal(v);
      const vd = document.getElementById('muVocDown'); if (vd) vd.onclick = () => { st.vocalStep = Math.max(-7, st.vocalStep - 1); redraw('vocal'); };
      const vu = document.getElementById('muVocUp'); if (vu) vu.onclick = () => { st.vocalStep = Math.min(7, st.vocalStep + 1); redraw('vocal'); };
      const bb = document.getElementById('muBreathBtn');
      if (bb) bb.onclick = () => {
        if (st.breathOn) return stopBreath();
        st.breathOn = true; bb.textContent = '⏹ 呼吸ガイドを止める';
        let sec = 0;
        const step = () => {
          const p = sec % 12;
          const lab = document.getElementById('muBreathLab');
          const bar = document.getElementById('muBreathBar');
          if (p < 4) {
            if (lab) lab.textContent = `吸う（${p + 1} / 4）… 肩を下げて背中を広げる`;
            if (bar) bar.style.width = ((p + 1) / 4 * 100) + '%';
          } else {
            const o = p - 3;
            if (lab) lab.textContent = `吐く・歌う（${o} / 8）… 細く一定の息で「ンー」`;
            if (bar) bar.style.width = ((8 - o) / 8 * 100) + '%';
          }
          sec++;
        };
        step();
        breathTimer = setInterval(step, 1000);
      };
    } else if (curTab === 'pitch') {
      const mb = document.getElementById('muMicBtn');
      if (mb) mb.onclick = () => st.micOn ? stopMic() : startMic();
      root.querySelectorAll('[data-mkey]').forEach(b => b.onclick = () => {
        playVoiceNote(Number(b.dataset.mkey), 0.75, 0.22);
      });
    } else {
      const cl = document.getElementById('muClearLog');
      if (cl) cl.onclick = () => { saveLog([]); redraw('log'); };
    }

    const back = document.getElementById('muBack');
    if (back) back.addEventListener('click', stopAll, { once: true });
    window.addEventListener('hashchange', () => { if (!String(location.hash).startsWith('#music')) stopAll(); }, { once: true });
  }

  window.TW_MUSIC = { html, bind, stopAll };
})();
