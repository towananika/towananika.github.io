/* 現来・言語学習 — タップだけで遊べる、3分のことば旅。
   記録はこのブラウザの localStorage（towana-lang-v1）だけ。サーバーなし。
   パックは data/*.js。ふつうの言語（units に words/sentences、spell にスペル矯正）と、
   新しい言語（reform: true。letters に文字と音、units に [ふつう, 新つづり, 意味, ★]）の2種類。 */
(() => {
  'use strict';
  const PACKS = window.LANG_PACKS || {};
  /* 他学科の科目を取る（クロス登録。2026-12-04 ひびき「言語以外の科目が見えない」）：英語学科の学生も、教養学科の開講中の科目を
     選択科目（教養 gen）として申請できる。単位は 18 単位の上限の中で、ほかと同じに数える。学科ごとの記録はそのまま別。
     英語学科の 3年秋（S5）の中に置く（1〜2年を認定された編入生でも取れるように）。おすすめ6科目には入れない（自分で選ぶ科目） */
  /* 教養学科の科目には語の説明を出さない（2026-12-05 ひびき「選択した表示言語のコンテンツが有るべきで、単語説明は不要」）。英語学科で取る時も同じ */
  const CDEPTS = Object.keys(PACKS).filter(id => PACKS[id].content && PACKS[id].levels);   // 言語ではない学科（教養・心理・哲学・AI。2026-12-05 心理学科・哲学科・AI学科を追加）
  const NOGL = new Set();   // 語の説明を出さない科目（前の版の講に入れかえた時も、同じ印をつけなおす：edGl。2026-12-13）
  CDEPTS.forEach(id => PACKS[id].levels.forEach(l => l.subjects.forEach(sj => { if (sj && sj.id) NOGL.add(sj.id); (sj.units || []).forEach(u => { u.noGloss = true; }); })));
  /* 学科をなくして1つに（2026-12-06 ひびき「学科区分をなくし統一する。受講したすべてを見れるように。学科はべつに選択しなくてよい」）：
     英語以外の学科（心理・哲学・AI・韓国・日本・中国語圏）の開講中の科目を、ぜんぶ教養（la）の一覧に入れる。同じ学期（S1〜S8）の場所に、教養の選択科目（gen）として。
     科目の番号（KOR 101 など）と中身はそのまま。学生の記録は unifyDepts() で教養の記録へ写す（元は消さない） */
  const UNI = 'la', DNAME = {};   // DNAME：もとの学科の名前（科目選択の「学科」でしぼる時に使う）
  if (PACKS[UNI] && PACKS[UNI].levels) {
    const have = new Set(PACKS[UNI].levels.flatMap(l => l.subjects.map(sj => sj.id)));
    CDEPTS.filter(id => id !== UNI).forEach(id => PACKS[id].levels.forEach(l => l.subjects.forEach(sj => {
      if (sj.soon || !(sj.units || []).length || have.has(sj.id)) return;
      have.add(sj.id);
      const host = PACKS[UNI].levels.find(x => x.id === l.id) || PACKS[UNI].levels[0];
      host.subjects.push(Object.assign({}, sj, { cat: 'gen', core: false, req: false, from: id }));
    })));
    // 英語学科の科目も同じ一覧に（2026-12-06 ひびき「学科に英語学科ついか」）：番号は英語学科と同じ ENG ○○○（sjInfo と同じ数え方）。第二外国語・GEN などほかの番号の科目は入れない
    if (PACKS.en && PACKS.en.levels) {
      const band = { A1: 100, A2: 100, B1: 200, 'B1+': 200, B2: 300, 'B2+': 300 }, seen = {};
      PACKS.en.levels.forEach(l => l.subjects.forEach(sj => {
        const b = band[sj.cefr || l.cefr || 'C1'] || 400; if (!sj.code) seen[b] = (seen[b] || 0) + 1;
        // 番号はデータに書く（2026-12-12 科目コードの決まり）。英語学科の教養（GEN、バラエティ以外）は、この一覧では前から ENG で出している（1月版から英語学科でも ENG）
        const code = sj.code ? (sj.cat === 'gen' && !sj.variety ? sj.code.replace(/^GEN /, 'ENG ') : sj.code) : 'ENG ' + (b + seen[b]) + (sj.hard ? 'H' : '');
        if (sj.soon || sj.xl || !(sj.units || []).length || have.has(sj.id) || !code.startsWith('ENG ')) return;
        have.add(sj.id);
        const host = PACKS[UNI].levels.find(x => x.id === l.id) || PACKS[UNI].levels[0];
        host.subjects.push(Object.assign({}, sj, { code, cat: 'gen', core: false, req: false, from: 'en', cefr: sj.cefr || l.cefr }));
      }));
    }
    CDEPTS.forEach(id => { DNAME[id] = [PACKS[id].dept, String(PACKS[id].deptT || PACKS[id].dept).replace(/^Department of /, '')]; });
    PACKS[UNI].dept = '自由専攻'; PACKS[UNI].deptT = 'Open major';   // 2026-12-06 ひびき「とわなに入学したら自由選考（自由専攻）となる」   // 学部・学科を決めず、どの学部の科目もとれる（2026-12-06 ひびき「系列にせず、用語ある」→ まとまりは学部、入学はアメリカの「専攻未定」）
  }
  const OPEN_D = ['en', UNI];
  const toUni = id => CDEPTS.includes(id) ? UNI : id;   // 古い学科の入口（心理・韓国など）は、教養学部へ   // 入学・案内に出す入口は2つだけ：英語と、ほかのすべて（英語もあとで1つにする。2026-12-06 ひびき「英語も同じ一覧に（あとで）」）
  if (PACKS.en && PACKS.en.levels) {
    const host = PACKS.en.levels.find(l => l.id === 'S5') || PACKS.en.levels[PACKS.en.levels.length - 1];
    const have = new Set(PACKS.en.levels.flatMap(l => l.subjects.map(sj => sj.id)));
    CDEPTS.forEach(id => PACKS[id].levels.forEach(l => l.subjects.forEach(sj => {
      if (sj.soon || !(sj.units || []).length || have.has(sj.id)) return;
      have.add(sj.id);
      host.subjects.push(Object.assign({}, sj, { cat: 'gen', core: false, req: false, cefr: sj.cefr || l.cefr || 'B1', xl: id }));
    })));
  }
  const KEY = 'towana-lang-v1';
  const ROUND = 10;          // 1ラウンドの問題数（ボス1問を含む）
  const RUSH_SEC = 60;
  const TITLES = ['見習い', '灯りの旅人', 'ことば拾い', '港の通訳', '灯台守', '海図の読み手', 'ことばの船長', '灯りの賢者'];
  const app = document.getElementById('app');

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const graphemes = s => Array.from(String(s).normalize('NFC').matchAll(/\P{M}\p{M}*/gu), m => m[0]);

  /* ---------- 記録 ---------- */
  /* 記録のバックアップ（2026-12-13、生涯学習基盤の計画 04「学習記録を失わないことを最優先」）：
     開いた日ごとに、その日に最初に読んだままの記録（直す・移す前）を towana-langbk-<日付> に写す（新しい3日分）。読み込み・もどす前の記録は towana-langbk-pre-<時刻>（2つ）。
     この端末の中だけ（クラウドへ送らない・書き出しに入れない。「記録を消す」では消える）。記録が壊れて読めない時は、壊れたままの文字を towana-langbk-bad-<時刻> に残す（空の記録で上書きしても失わない）。
     マイページ →「あなたのデータ」から、どのバックアップにももどせる。S.fv＝記録の形の版（形を変える時は、上げる前にバックアップがある） */
  const BK = 'towana-langbk-', FMT = 1;
  const bkKeys = () => { try { return Object.keys(localStorage).filter(k => k.startsWith(BK)).sort(); } catch (e) { return []; } };
  function bkPrune() {
    const ks = bkKeys(), keep = { d: 3, pre: 2, bad: 2 }, g = k => k.slice(BK.length).startsWith('pre-') ? 'pre' : k.slice(BK.length).startsWith('bad-') ? 'bad' : 'd';
    ['d', 'pre', 'bad'].forEach(x => { const a = ks.filter(k => g(k) === x); a.slice(0, Math.max(0, a.length - keep[x])).forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* なし */ } }); });
  }
  function bkPut(k, raw) { if (!raw) return false; for (let i = 0; i < 4; i++) { try { localStorage.setItem(BK + k, raw); bkPrune(); return true; } catch (e) { const old = bkKeys()[0]; if (!old) return false; try { localStorage.removeItem(old); } catch (_) { return false; } } } return false; }
  function load() {
    let raw = null; try { raw = localStorage.getItem(KEY); } catch (e) { return {}; }
    if (!raw) return {};
    let o = null; try { o = JSON.parse(raw); } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || Array.isArray(o)) { bkPut('bad-' + Date.now(), raw); load.bad = true; return {}; }
    const d = new Date(), day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    try { if (!localStorage.getItem(BK + day)) bkPut(day, raw); } catch (e) { /* なし */ }
    return o;
  }
  const S = Object.assign({ lang: Object.keys(PACKS)[0], xp: 0, days: [], units: {}, items: {}, rush: {}, quest: null, sound: true }, load());
  if (!PACKS[S.lang]) S.lang = Object.keys(PACKS)[0];
  if (!S.fv) S.fv = FMT;
  if (!S.lxp) S.lxp = S.xp ? { [S.lang]: S.xp } : {};   // 言語ごとの XP（島のレベル）。全体の S.xp は船長のレベル
  const lxpOf = id => S.lxp[id] || 0;
  let view = 'chart';
  // 画面の文字：言語を選んだあとはその言語で（ui.js）。海図（言語えらび）と「日本語で表示」の時だけ日本語
  const UI = window.LANG_UI || {};
  // 表示言語の切りかえはなし：英語を学ぶなら画面も英語だけ。そのかわり短く、やさしい言葉で（2026-12-02 ひびき）
  // 言語の学科（英語など）は学ぶ言語ですべて。それ以外の学科（教養）は Language の設定（S.clang）で（2026-12-04 ひびき）
  const langDept = pk => !(pk && pk.content);
  const uiLang = () => { if (view === 'chart') return 'ja'; const pk = (window.LANG_PACKS || {})[S.lang]; if (pk && !langDept(pk) && S.clang === 'ja') return 'ja'; return (pk && pk.ui) || 'ja'; };
  function t(s, ...a) { const d = UI[uiLang()]; let r = (d && d[s]) || s; a.forEach((v, i) => { r = r.split('{' + i + '}').join(v); }); return r; }
  /* 科目の名前も版ごと（2026-12-06 ひびき「直すのは次の版」）：data/ed/ の TW_ED[科目][版] に title / titleT / desc / descT があれば、その学生の版（受け始めた版、なければ今月の版）の名前を出す */
  // 名前とコードは、変えた版より後の版でも続く（その版までで、いちばん新しい値。2026-12-25：1月にコードを変えた科目が、2月・3月の版で前のコードにもどるのを直した）
  const edVal = (E, e) => { const v = {}; Object.keys(E).filter(m => m <= e).sort().forEach(m => ['title', 'titleT', 'desc', 'descT', 'code'].forEach(f => { if (E[m][f]) v[f] = E[m][f]; })); return v; };
  const edNm = x => { const E = x && x.id && x.units && (window.TW_ED || {})[x.id]; if (!E) return null; let e = ''; try { e = edTook(pack(), x.id); } catch (_) { e = ''; } if (!e) { try { e = edFor(x, today().slice(0, 7)); } catch (_) { e = ''; } } return edVal(E, e); };
  const nm = (x, f = 'title') => { const v = edNm(x) || {}; return (uiLang() !== 'ja' && (v[f + 'T'] || x[f + 'T'])) || v[f] || x[f]; };
  const pname = p => (uiLang() !== 'ja' && p.self) || p.name;
  // 学校について：標語・ビジョン・ミッション（名門大学の「短い標語＋1文のミッション」の形。2026-12-02）
  const aboutBox = p => p.about ? `<details class="rules about"><summary>${t('学校について')}</summary>
      <p class="motto"><i>${esc(p.about.motto)}</i> · ${esc(nm(p.about, 'mottoJ'))}</p>
      <p><b>${t('ビジョン')}</b><br>${esc(nm(p.about, 'vision'))}</p>
      <p><b>${t('ミッション')}</b><br>${esc(nm(p.about, 'mission'))}</p>
      <p class="small">${t('Genrai Academy is not an accredited university yet. Its degrees, credits and GPA are its own honest records of learning.')}</p></details>` : '';
  // マスコット「Nex」（ラッコ）：絵文字1つで作る相棒。ラッコは手をつないで眠る＝Nexus（つながり）。2026-12-04
  // 寄付：お金の機能は入れない。外のサービス（Ko-fi など）へのリンク1行だけ。URL を入れるとマイページに出る（空なら出ない）。2026-12-04
  const DONATE_URL = '';
  const giveHtml = () => DONATE_URL ? `<p class="give">${t('Genrai is free, with no ads. If it helps your work or life,')} <a href="${esc(DONATE_URL)}" target="_blank" rel="noopener">${t('you can support it')}</a></p>` : '';
  const BUDDY = '🦦';
  const buddy = (mood, line) => `<div class="buddy m-${mood}"><span class="bf" aria-hidden="true">${BUDDY}<i>${{ joy: '🎉', ok: '✨', try: '💪', hi: '', rest: '🌙' }[mood] || ''}</i></span><p class="bb"><b>Nex</b> ${esc(line)}</p></div>`;
  const dayPick = a => a[Math.floor(Date.now() / 864e5) % a.length];
  // 自分で閉じるまで残す画面：課・テストの結果（.result）と「使ってみる」（.chuse）。結果が出た時は R がもう null なので、R だけでは見分けられない
  // （2026-12-31 本人「講義の後のテスト結果がすぐ閉じられる」：終わった直後のクラウド保存で記録が合わさると、描き直しで結果が消えていた）
  const keepScr = () => !!document.querySelector('#app .result, .chuse');
  let frozen = false;   // 記録を読み込む・消す時：ページを閉じる前の save で古い記録を書きもどさないように
  function save() {
    if (frozen) return;
    S.at = Date.now();   // 最後に記録が変わった時（ほかの端末と合わせる時に、新しいほうを選ぶ）
    const js = JSON.stringify(S);
    for (let i = 0; i < 6; i++) { try { localStorage.setItem(KEY, js); break; } catch (e) { const old = bkKeys()[0]; if (!old) break; try { localStorage.removeItem(old); } catch (_) { break; } } }   // いっぱいの時は古いバックアップから消して、記録を先に（保存できなくても遊べる）
    if (window.langSync) window.langSync.push(S);   // ログイン中はクラウドにも（sync.js）
  }
  // ログインした時：この端末の記録とクラウドの記録を合わせる。数は多いほう、復習の状態は新しいほう
  /* 端末だけにあった記録（学生証の名前・署名した誓約・出願書・立て直しの答え・学習リズム）も、ログインしたら同じアカウントのすべての端末で共有する
     （2026-12-05 ひびき「ログインしたユーザーの学習情報とか全ては共有されるように」）。クラウドの langProgress/{uid} の x に入れる。本人だけが読める */
  const sideKeys = () => { try { return Object.keys(localStorage).filter(k => k.startsWith('towana-lang-') && k !== KEY); } catch (e) { return []; } };
  window.LANG_SIDE = {
    get() { const o = {}; sideKeys().forEach(k => { try { o[k] = localStorage.getItem(k); } catch (e) { /* なし */ } }); return o; },
    // この端末にないものはクラウドから。両方にあれば、この端末のまま（学習リズムだけは長いほう）
    merge(x) {
      if (!x || typeof x !== 'object') return false; let ch = false;
      Object.entries(x).forEach(([k, v]) => {
        if (!k.startsWith('towana-lang-') || k === KEY || typeof v !== 'string') return;
        let a = null; try { a = localStorage.getItem(k); } catch (e) { /* なし */ }
        if (!a || (k === RKEY && v.length > a.length)) { try { localStorage.setItem(k, v); ch = true; } catch (e) { /* なし */ } }
      });
      return ch;
    }
  };
  // 最初に合わせる時は、この端末で開いた時の時刻で比べる（開いただけで動く save で、この端末が「新しい」にならないように）
  let at0 = S.at || 0;
  window.LANG_STATE = {
    merge(r, x) {
      if (r && typeof r === 'object') {
        const sideCh = window.LANG_SIDE.merge(x);
        const stab = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((a, x) => (a[x] = v[x], a), {}) : v);   // キーの順に左右されない比べ方
        const before = stab(S), rNew = (r.at || 0) > (at0 != null ? at0 : (S.at || 0)); at0 = null;
        // 学科と出願（2026-12-05 ひびき「PC で勉強したことがスマホでログインしたら同期されなくなった」）：
        // 入学している学科を、まだ入学していない端末にも。どちらも入学していれば、新しく使ったほう
        const inAt = (x, id) => !!(id && x.reg && x.reg[id] && x.reg[id].term);
        if (r.lang && PACKS[r.lang] && inAt(r, r.lang) && (!inAt(S, S.lang) || rNew)) { S.lang = r.lang; if (r.apl) S.apl = r.apl; }
        if (rNew) ['clang', 'sound', 'slow', 'helps', 'apt', 'when', 'quiet', 'rand', 'hideDone'].forEach(k => { if (r[k] !== undefined) S[k] = r[k]; });
        const max = (a, b) => { const o = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, v]) => { if (typeof v === 'number' && !(o[k] >= v)) o[k] = v; }); return o; };
        S.xp = Math.max(S.xp || 0, r.xp || 0);
        ['lxp', 'units', 'best', 'rush', 'grade', 'time'].forEach(k => { S[k] = max(S[k], r[k]); });
        ['qt', 'hr'].forEach(k => { if (r[k]) { S[k] = S[k] || {}; Object.entries(r[k]).forEach(([x, v]) => { if (!S[k][x] || v[1] > S[k][x][1]) S[k][x] = v; }); } });
        if (r.ret && (!S.ret || r.ret[1] > S.ret[1])) S.ret = r.ret;
        if (r.first) S.first = Object.assign({}, r.first, S.first);
        if (r.me) S.me = Object.assign({}, r.me, S.me);
        if (r.log) { S.log = S.log || {}; Object.entries(r.log).forEach(([d, o]) => { S.log[d] = max(S.log[d], o); }); }
        const it = Object.assign({}, S.items);
        Object.entries(r.items || {}).forEach(([k, v]) => { const a = it[k]; if (!a || (v.last || '') > (a.last || '') || ((v.last || '') === (a.last || '') && (v.box || 0) > (a.box || 0))) it[k] = v; });
        S.items = it;
        S.days = [...new Set([...(S.days || []), ...(r.days || [])])].sort().slice(-400);
        if (r.openLv) S.openLv = Object.assign({}, r.openLv, S.openLv);
        // 大学の記録（科目選択・学期・学位）：先に進んでいるほう
        /* 同じ学期で並んだ時は、登録した科目のうち実際に勉強した（講の記録がある）科目が多いほう。そのあとで新しいほう（2026-12-11 ひびき「経済学関連の３つ科目をやっていた…それにもどして」：
           ほかの端末のおすすめ6科目の登録で、勉強していた科目の登録が上書きされていた）。選ばれなかったほうにしかない記録（入学の署名・学籍番号など）は残す
           ただし本人が登録を変えた時刻（r.at、regTouch）がどちらかにあれば、そちらを先に見て新しいほう（2026-12-11 ひびき「とわな大学、科目変更したのに戻る」：
           勉強した科目を外して別の科目に変えると、勉強した科目が多い古い登録がクラウドから勝って、変更が戻っていた） */
        const studied = (k, x) => { try { const cs = ((x && x.terms) || {})[x.term] || [], p = PACKS[k]; return cs.filter(sid => { const i = p && infoOf(p, sid); return i && i.sj.units.some(u => S.units[k + '|' + u.id]); }).length; } catch (e) { return 0; } };
        if (r.reg) { S.reg = S.reg || {}; const sc = x => x ? (x.term || 0) * 1000 + Object.keys(x.closed || {}).length * 10 + Object.keys(x.terms || {}).length : -1; Object.entries(r.reg).forEach(([k, v]) => { const run0 = (S.reg[k] || {}).run, a = sc(v), b = sc(S.reg[k]), sa = a === b ? studied(k, v) : 0, sb = a === b ? studied(k, S.reg[k]) : 0, ta = (v && v.at) || 0, tb = (S.reg[k] && S.reg[k].at) || 0; if (a > b || (a === b && (ta || tb ? ta > tb : (sa > sb || (sa === sb && rNew))))) S.reg[k] = Object.assign({}, S.reg[k] || {}, v); else if (S.reg[k]) S.reg[k] = Object.assign({}, v, S.reg[k]); if (run0 && v && v.run) S.reg[k].run = runMerge(S.reg[k].run, S.reg[k].run === run0 ? v.run : run0); }); }
        // 期末試験・練習テスト・合格した日・講の回数（科目ごと）：よいほう・先のほう
        if (r.fin) { S.fin = S.fin || {}; Object.entries(r.fin).forEach(([k, v]) => { const a = S.fin[k]; if (!a || (v.best || 0) > (a.best || 0)) S.fin[k] = Object.assign({}, v, { tries: Math.max(v.tries || 0, (a && a.tries) || 0) }); }); }
        if (r.prac) { S.prac = S.prac || {}; Object.entries(r.prac).forEach(([k, v]) => { const a = S.prac[k]; if (!a || (v.d || '') > (a.d || '')) S.prac[k] = v; }); }
        if (r.hw) { S.hw = S.hw || {}; Object.entries(r.hw).forEach(([k, v]) => { if (!S.hw[k] || v > S.hw[k]) S.hw[k] = v; }); }   // 講の課題をやった日：新しいほう
        if (r.wr) { S.wr = S.wr || {}; Object.entries(r.wr).forEach(([k, v]) => { const a = S.wr[k]; if (!a || (v.d || '') > (a.d || '')) S.wr[k] = v; }); }   // 書く課題：新しいほう
        if (r.pre) { S.pre = S.pre || {}; Object.entries(r.pre).forEach(([k, v]) => { const a = S.pre[k]; if (!a || (v.d || '') < (a.d || '')) S.pre[k] = v; }); }   // はじめの力チェック：最初の1回を残す（伸びの起点）
        // 講ごとの免除（S.exm：新しいほう）・最後に合格した日（S.lp：新しいほう）（2026-12-12）
        if (r.exm) { S.exm = S.exm || {}; Object.entries(r.exm).forEach(([k, v]) => { const a = S.exm[k]; if (!a || (v.d || '') > (a.d || '')) S.exm[k] = v; }); }
        // 解き直し（2026-12-17、js/retry.js）：S.rt は講ごとに新しいほう（同じ日なら回が多いほう）
        if (r.rt) { S.rt = S.rt || {}; Object.entries(r.rt).forEach(([k, v]) => { const a = S.rt[k]; if (!a || (v.d || '') > (a.d || '') || ((v.d || '') === (a.d || '') && (v.r || 0) > (a.r || 0))) S.rt[k] = v; }); }
        if (r.wk) { S.wk = S.wk || {}; Object.entries(r.wk).forEach(([k, v]) => { const a = S.wk[k]; if (!a || (v.at || 0) > (a.at || 0)) S.wk[k] = v; }); }   // 週の章の試しの記録（js/week.js）：あとで変わったほう
        if (r.lp) { S.lp = S.lp || {}; Object.entries(r.lp).forEach(([k, v]) => { if (!S.lp[k] || v > S.lp[k]) S.lp[k] = v; }); }
        // 生涯学習基盤（2026-12-13）：誤答ノート S.miss・理解度の自己評価 S.lv（新しいほう）、日ごとの正答 S.dq（多いほう）、履修予定と目標 S.pl（あとで変えたほう）
        if (r.miss) { S.miss = S.miss || {}; Object.entries(r.miss).forEach(([k, v]) => { const a = S.miss[k]; if (!a || (v.d || '') > (a.d || '') || ((v.d || '') === (a.d || '') && (v.n || 0) > (a.n || 0))) S.miss[k] = v; }); }
        if (r.gt) { S.gt = S.gt || {}; Object.entries(r.gt).forEach(([k, v]) => { S.gt[k] = Math.max(S.gt[k] || 0, v || 0); }); }   // なんとなく（2026-12-22）：数は多いほう、問いごとは新しいほう
        if (r.gs) { S.gs = S.gs || {}; Object.entries(r.gs).forEach(([k, v]) => { const a = S.gs[k]; if (!a || (v.d || '') > (a.d || '') || ((v.d || '') === (a.d || '') && (v.n || 0) > (a.n || 0))) S.gs[k] = v; }); }
        if (r.lv) { S.lv = S.lv || {}; Object.entries(r.lv).forEach(([k, v]) => { const a = S.lv[k]; if (!a || (v.d || '') > (a.d || '')) S.lv[k] = v; }); }
        if (r.dq) { S.dq = S.dq || {}; Object.entries(r.dq).forEach(([d, v]) => { const a = S.dq[d]; if (!a || v[1] > a[1]) S.dq[d] = v; }); }
        if (r.pl && (!S.pl || (r.pl.at || 0) > (S.pl.at || 0))) S.pl = r.pl;
        // ライブラリ（2026-12-13）：学習ノート S.note・知識図鑑のメモ S.kn（新しいほう）
        // 研究・実践（2026-12-13）：参考文献 S.refs・研究ノート S.rs・実践課題 S.pr は id ごとに新しいほう、消した id（S.del）は消す。響との共有の設定 S.hb は新しいほう
        if (r.del) { S.del = S.del || {}; Object.entries(r.del).forEach(([k, v]) => { if (!S.del[k] || v > S.del[k]) S.del[k] = v; }); }
        ['refs', 'rs', 'pr'].forEach(f => { if (!r[f] && !S[f]) return; const m = {}; (S[f] || []).concat(r[f] || []).forEach(o => { if (o && o.id && (!m[o.id] || (o.at || 0) > (m[o.id].at || 0))) m[o.id] = o; }); S[f] = Object.values(m).filter(o => !(S.del || {})[o.id]); });
        if (r.hb && (!S.hb || (r.hb.at || 0) > (S.hb.at || 0))) S.hb = r.hb;
        ['note', 'kn'].forEach(f => { if (r[f]) { S[f] = S[f] || {}; Object.entries(r[f]).forEach(([k, v]) => { const a = S[f][k]; if (!a || (v.d || '') > (a.d || '')) S[f][k] = v; }); } });
        if (r.passOn) { S.passOn = S.passOn || {}; Object.entries(r.passOn).forEach(([k, v]) => { if (!S.passOn[k] || v < S.passOn[k]) S.passOn[k] = v; }); }
        S.ntry = max(S.ntry, r.ntry);
        if (r.done) S.done = Object.assign({}, r.done, S.done);
        if (r.regPast) { S.regPast = S.regPast || {}; Object.entries(r.regPast).forEach(([k, v]) => { if ((v || []).length > (S.regPast[k] || []).length) S.regPast[k] = v; }); }
        // そのほか、この端末にまだない記録は、クラウドのものを使う（あとで足した記録も、ここで抜けないように）
        Object.keys(r).forEach(k => { if (S[k] === undefined && k !== 'live' && k !== 'trv') S[k] = r[k]; });
        S.at = Math.max(S.at || 0, r.at || 0);
        // 学業上の誠実さの記録：どちらにあっても残す
        if (r.integ) { S.integ = S.integ || {}; Object.entries(r.integ).forEach(([k, v]) => { const a = S.integ[k] || { v: [], xf: {} }, seen = new Set(a.v.map(x => x.d + x.mode + x.sj));
          v.v.forEach(x => { if (!seen.has(x.d + x.mode + x.sj)) a.v.push(x); }); a.v.sort((x, y) => x.d < y.d ? -1 : 1); a.xf = Object.assign({}, v.xf, a.xf);
          ['susp', 'dis', 'placeBlock'].forEach(f => { if ((v[f] || '') > (a[f] || '')) a[f] = v[f]; }); if (v.past && !a.past) a.past = v.past; S.integ[k] = a; }); }
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* なし */ }
        // 変わった時だけ、いまのページを描き直す（課・テストの途中と、結果の画面では描き直さない）
        if (!R && !frozen && !keepScr() && (stab(S) !== before || sideCh)) { Object.keys(S.reg || {}).forEach(id => { if (PACKS[id]) edApply(PACKS[id]); }); edPreMark(); route(); }
      }
      return S;
    }
  };

  const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => fmt(new Date());
  const shiftDay = (s, n) => { const [y, m, d] = s.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };
  // やさしい連続：1日休んでも切れない（休んだ日は数えない）。2日続けて休むと切れる。習慣になるまで中央値で約66日（Lally ほか 2010）
  function streak() {
    const set = new Set(S.days); let d = today(); if (!set.has(d)) d = shiftDay(d, -1);
    if (!set.has(d)) d = shiftDay(d, -1);
    let n = 0; while (set.has(d)) { n++; d = shiftDay(d, -1); if (!set.has(d)) d = shiftDay(d, -1); } return n;
  }
  // 学習時間：B2 まで約 500〜600 時間（Cambridge の目安）。ラウンドの時間を日ごとにためる（1ラウンド最大20分）
  function addTime(sec) { S.time = S.time || {}; const d = today(); S.time[d] = (S.time[d] || 0) + Math.max(0, Math.min(1200, Math.round(sec))); }
  const minToday = () => Math.round(((S.time || {})[today()] || 0) / 60);
  const hoursAll = () => Object.values(S.time || {}).reduce((a, x) => a + x, 0) / 3600;
  // 1日の記録：r 復習・u 授業・s ストーリーのラウンド数（今週のチェックリスト用。60日分だけ）
  function logAdd(k) {
    S.log = S.log || {}; const o = S.log[today()] = S.log[today()] || {}; o[k] = (o[k] || 0) + 1;
    const ks = Object.keys(S.log).sort(); while (ks.length > 60) delete S.log[ks.shift()];
  }
  const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const weekStart = d => { const [y, m, x] = d.split('-').map(Number); return shiftDay(d, -((new Date(y, m - 1, x).getDay() + 6) % 7)); };   // 月曜から
  /* 学習効率の設計（2026-12-02 ひびき「最大の学習効率のための構造」）：
     ・Nation の4つの柱を毎週まぜる：i 意味の入力（読む・聞く）/ o 出力（話す・書く・場面・AI）/ l 形（語・文法・つづり・発音）/ f すらすら（復習・ラッシュ）
     ・その日の最初は復習（間隔をあけた想起）・ほかの島の語をまぜる（インターリーブ）・正答率 80〜85% になるよう難しさを調整・よく使う語（★）から紹介・最初の問いまで短く */
  const STRANDS = [['i', '聞く・読む'], ['o', '話す・書く'], ['l', '語と文法'], ['f', 'すらすら']];
  function strandWeek() {
    const ws = weekStart(today()), o = { i: 0, o: 0, l: 0, f: 0 };
    Object.entries(S.log || {}).forEach(([d, x]) => { if (d >= ws && d <= today()) STRANDS.forEach(([k]) => { o[k] += x['k' + k] || 0; }); });
    return o;
  }
  const strandOf = u => ['story', 'read'].includes(u.kind) ? 'i' : 'l';
  // 難しさの調整：最近の正答率が高すぎると難しい形を多く、低いとやさしく（望ましい困難：80〜85% をねらう）
  function hardRate() { const a = S.recent || []; if (a.length < 10) return 0.1; const acc = a.filter(Boolean).length / a.length; return acc > 0.92 ? 0.45 : acc > 0.85 ? 0.25 : acc < 0.7 ? 0 : 0.1; }
  function weekLog() {
    const ws = weekStart(today()), o = { r: 0, u: 0, s: 0, days: 0 };
    Object.entries(S.log || {}).forEach(([d, x]) => { if (d >= ws && d <= today()) { o.r += x.r || 0; o.u += x.u || 0; o.s += x.s || 0; if ((x.r || 0) + (x.u || 0) + (x.s || 0)) o.days++; } });
    return o;
  }
  /* 学び方の分析（学生ごと）：答えの記録から、問題の形・時間帯ごとの正答率と、7日以上あとの覚えている率を出す。
     自己申告の「学習スタイル」ではなく実際のデータで（Pashler ほか 2008：学習スタイルに合わせる効果は確かめられていない）。
     苦手な形は少し多めに出す（望ましい困難：Bjork 1994）。 */
  function stat2(o, k, ok) { const a = o[k] = o[k] || [0, 0]; a[1]++; if (ok) a[0]++; }
  function noteAnswer(q, ok) {
    S.qt = S.qt || {}; S.hr = S.hr || {};
    stat2(S.qt, q.type, ok); stat2(S.hr, String(new Date().getHours()), ok);
    S.dq = S.dq || {}; stat2(S.dq, today(), ok);   // 日ごとの正答（学習統計の正答率の推移。2026-12-13 計画 15）
    S.recent = (S.recent || []).concat(ok ? 1 : 0).slice(-40);
    if (q.type === 'speak' && ok) logAdd('ko');
  }
  /* 誤答ノート（2026-12-13 計画 11）：まちがえた問いを、その時の問い・自分の答え・正解・なぜの写しといっしょに S.miss[問いのキー] に残す（版が変わっても、その時の形で読める）。
     あとで正解したら ok に日付。新しい200問まで。次の復習日は S.items（間隔反復）から */
  /* まちがい方の分析（2026-12-22 ひびき「回答で、正解不正解を分析して、パターンと傾向がわかるかもしれない」、js/miss.js）のために、次も残す：
     o＝その時に出ていたまちがいの選択肢、h＝これまでに選んだまちがい（新しい4つ）、t＝[もう一度で正解した回数, もう一度えらんだ回数]。
     first＝もう一度えらぶ前の、最初に選んだ答え */
  function missNote(q, ok, btn, first) {
    const it = q && q.it; if (!it || !it.k) return; const M = S.miss = S.miss || {};
    if (ok) { if (M[it.k]) M[it.k].ok = today(); return; }
    const cl = (x, n) => String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n);
    const optOf = b => { const v = q.opts && b && b.dataset ? q.opts[+(b.dataset.i != null ? b.dataset.i : b.dataset.ti)] : null; return v == null ? '' : v; };
    let mine = first || optOf(btn) || (btn ? btn.textContent : '') || ((document.getElementById('tin') || {}).value || '');
    const a = M[it.k] || { n: 0 }, e = { n: (a.n || 0) + 1, d: today(), c: S.lang, u: it.unit || a.u, q: cl(q.prompt || q.label || it.q, 200), a: cl(q.answer, 120), m: cl(mine, 120), w: cl(q.why || it.why || it.def, 240) };
    if (it.kind === 'c' && q.opts) {
      e.o = q.opts.filter(x => x !== q.answer).map(x => cl(x, 120));
      e.h = (a.h || (a.m ? [a.m] : [])).concat(e.m).slice(-4);
      const t0 = a.t || [0, 0]; if (first) e.t = [t0[0] + (optOf(btn) === q.answer ? 1 : 0), t0[1] + 1]; else if (a.t) e.t = a.t;
    }
    M[it.k] = e;
    const ks = Object.keys(M); if (ks.length > 200) ks.sort((x, y) => (M[x].d < M[y].d ? -1 : 1)).slice(0, ks.length - 200).forEach(x => { delete M[x]; });
  }
  /* わかり方の数。S.gt＝{ c 1回で正解, s もう一度で正解, w まちがい }。g と S.gs（問いごと）は、外した「なんとなくだった」ボタンの前の記録（2026-12-23 ひびき「なんとなくわかったは必要性あるか疑問だ」）：もうふえないが、消さずに自己分析で使う。
     前の形：正解でも「なんとなく」（2026-12-22 ひびき「教養学入門で 完全にわかるわからないっていうより、ちょっとなんとなくって感じが多かった」）：
     正解のあとの「なんとなくだった」は「つぎへ」の代わりに押す（押す回数はふえない）。点と合格は変えない。復習だけ早めにもどす。
     S.gt＝{ c はっきり正解, g なんとなく正解, s もう一度で正解, w まちがい } の数、S.gs[問い]＝{ n なんとなくの回数, d 日, u 講 }（新しい200問） */
  const gtAdd = (q, k) => { if (!q || !q.it || q.it.kind !== 'c' || !q.opts) return; const g = S.gt = S.gt || {}; g[k] = (g[k] || 0) + 1; };
  const accOf = k => { const a = (S.qt || {})[k]; return a && a[1] >= 6 ? a[0] / a[1] : null; };
  function pickT(list) {   // 正答率が低い形ほど出やすく（最大で約2倍）
    const w = list.map(k => { const a = accOf(k); return a == null ? 1 : 1 + Math.max(0, 0.9 - a) * 2.5; });
    let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { x -= w[i]; if (x <= 0) return list[i]; }
    return list[list.length - 1];
  }
  // 今日は音なし（電車の中など）：聞く・話す問題を今日だけ出さない
  const quiet = () => S.quiet === today();
  // 名前はこの端末だけに置く（クラウドには送らない）
  const NAMEKEY = 'towana-lang-name';
  const myName = () => { try { return localStorage.getItem(NAMEKEY) || ''; } catch (e) { return ''; } };
  const setName = n => { try { localStorage.setItem(NAMEKEY, n); } catch (e) { /* なし */ } };
  const dLong = d => { const [y, m, x] = d.split('-').map(Number); try { return new Date(y, m - 1, x).toLocaleDateString(uiLang() === 'ja' ? 'ja-JP' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return d; } };
  const dShort = d => { const [y, m, x] = d.split('-').map(Number); try { return new Date(y, m - 1, x).toLocaleDateString(uiLang() === 'ja' ? 'ja-JP' : 'en-US', { month: 'short', day: 'numeric' }); } catch (e) { return d; } };
  const WD = ['日', '月', '火', '水', '木', '金', '土'];
  const level = xp => { let n = 1; while (xp >= 25 * n * (n + 1)) n++; return n; };
  const lvStart = n => 25 * (n - 1) * n;
  const title = lv => t(TITLES[Math.min(TITLES.length - 1, Math.floor((lv - 1) / 2))]);

  const QUESTS = [
    { id: 'xp', text: 'XP を 60 ためる', goal: 60 },
    { id: 'combo', text: '5問つづけて正解', goal: 5 },
    { id: 'rush', text: '60秒ラッシュを1回', goal: 1 }
  ];
  function quest() {
    if (!S.quest || S.quest.date !== today()) S.quest = { date: today(), xp: 0, combo: 0, rush: 0, bonus: false };
    return S.quest;
  }

  /* ---------- 音 ----------
     効果音（2026-12-05 ひびき「効果音を使った学習効率を高めよう」）。研究に合わせて：
     ・答えたすぐあとに、短く小さく、いつも同じ音（すぐのフィードバックと結びつく。Hattie & Timperley 2007、Kluger & DeNisi 1996）
     ・まちがいは低くやわらかい1音だけ。ブザーのような罰の音にしない（不安は学習の邪魔になる。Pekrun 2006）
     ・読む・聞く間は鳴らさない。音楽も流さない（関係のない音は理解を下げる：一貫性の原則 Mayer & Moreno 2003、無関係音効果 Salamé & Baddeley 1982）
     ・合格の時だけ少し長い音（区切りのごほうび）。オン・オフは右上のプロフィールのメニュー */
  /* 押した瞬間に鳴るように（2026-12-05 ひびき「音がちょっと遅れて再生させるように感じる」）：
     音の部品（AudioContext）は最初の音で作ると立ち上がりに時間がかかり、スマホでは止まった状態から始まる。
     そこで、画面に指が触れた時（pointerdown。押し終わる前）に先に作って起こしておく。止まっていたらその都度起こす */
  let ac = null, acWarm = false;
  const acGet = () => {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C({ latencyHint: 'interactive' }); }
    if (ac.state !== 'running') ac.resume().catch(() => {});
    return ac;
  };
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => {
    if (!S.sound) return;
    try { const c = acGet(); if (c && !acWarm) { const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); acWarm = true; } } catch (e) { /* なし */ }
  }, { capture: true, passive: true }));
  function tone(freqs, dur, vol) {
    if (!S.sound) return;
    try {
      const ac = acGet(); if (!ac) return;
      const t = ac.currentTime; dur = dur || 0.1; vol = vol || 0.06;
      freqs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), s = t + i * dur * 0.8;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, s + dur * 1.6);
        o.connect(g).connect(ac.destination); o.start(s); o.stop(s + dur * 1.6 + 0.03);
      });
    } catch (e) { /* 音なしで続ける */ }
  }
  /* やめる（2026-12-06 ひびき「理由が合ったのね。わかった」）：左上にいつも見える（.bar は上にとどまる）。右上は進む方向のボタンの場所なので置かない（Duolingo・Google の全画面の決まりと同じ）。
     押したら1回だけ確かめる：ボタンが「もう一度押すとやめる」に変わり、下に「記録は消えません」。もう一度押すとやめる */
  const QUIT_NOTE = () => t('やめても、ここまでの記録は消えません。');
  function quitAsk(btn, note) {
    const was = btn.innerHTML;
    btn.classList.add('sure'); btn.innerHTML = '✕ <span class="ql">' + t('もう一度押すとやめる') + '</span>';
    const bar = btn.closest('.bar'); if (bar && !bar.nextElementSibling?.classList.contains('quitnote')) { const n = document.createElement('p'); n.className = 'quitnote'; n.setAttribute('role', 'status'); n.textContent = note || QUIT_NOTE(); bar.after(n); }
    setTimeout(() => { if (!btn.isConnected || !btn.classList.contains('sure')) return; btn.classList.remove('sure'); btn.innerHTML = was; const n = bar && bar.nextElementSibling; if (n && n.classList.contains('quitnote')) n.remove(); }, 6000);   // 押しただけで続ける人のために、6秒で元にもどす（2027-01-02）
  }
  function quitGuard(btn, go, note) { if (btn) btn.onclick = () => btn.classList.contains('sure') ? go() : quitAsk(btn, note); }
  const sfx = {
    good: () => tone([660, 880]),   // 連続正解の特別な音はなし（2026-12-06 ひびき「連続正解の音を全問正解の時だけ」→「そうしよ」）：ふだんは正解・まちがいの短い音だけ
    perfect: () => tone([523, 659, 784, 1047, 1319], 0.12, 0.05),   // ミニテストで全問正解の時だけ（結果を出す時）
    bad: () => tone([262], 0.16, 0.04),
    pass: () => tone([523, 659, 784, 1047], 0.12, 0.05),
    up: () => tone([523, 659, 784, 1047], 0.12, 0.05)
  };
  // 読み上げ：その言語の声を端末から選ぶ。合う声がない端末では音声の問題を出さない
  //（声を指定しないと、韓国語や日本語の声が英語・中国語を読んでしまう端末がある）
  const hasSynth = 'speechSynthesis' in window;
  let voices = [];
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  const vlang = v => String(v.lang || '').toLowerCase().replace('_', '-');
  const vcache = {};
  function voiceFor(lang) {
    if (!voices.length) return null;
    if (vcache[lang] && voices.includes(vcache[lang])) return vcache[lang];
    const L = lang.toLowerCase(), base = L.split('-')[0];
    const good = v => /google|microsoft|natural|premium|enhanced|siri/i.test(v.name);
    let list;
    if (base === 'zh') {
      // 普通話（中国）を先に。広東語（zh-HK・yue）は使わない
      const rank = v => { const l = vlang(v); return l === 'zh-cn' || l.startsWith('cmn') || l.startsWith('zh-hans') ? 0 : l === 'zh-tw' || l === 'zh' ? 1 : 9; };
      list = voices.filter(v => rank(v) < 9).sort((x, y) => rank(x) - rank(y) || good(y) - good(x));
    } else {
      list = voices.filter(v => vlang(v) === L).sort((x, y) => good(y) - good(x))
        .concat(voices.filter(v => vlang(v).startsWith(base + '-') && vlang(v) !== L));
    }
    return (vcache[lang] = list[0] || null);
  }
  // 今の声の言語：作っている問い → 今の問い → 今の課 → 学科（英語）。第二外国語（スペイン語など）の科目だけ、その言語になる
  let qLang = null;
  const curLang = () => qLang || (R && R.qs && R.qs[R.i] && R.qs[R.i].it && R.qs[R.i].it.tts) || (R && ((R.unit && R.unit.tts) || (R.story && R.story.tts) || (R.scene && R.scene.tts))) || pack().tts;
  const canSpeakNow = () => !quiet() && hasSynth && !!voiceFor(curLang());
  // 声に出して言う：ブラウザの音声認識（Chrome・Safari など）。ない端末では出さない
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canMic = () => !!SR && !quiet();
  function matchScore(target, said) {
    const zh = pack().sep === '';
    const toks = x => zh ? Array.from(String(x).replace(/[\s，。！？、,.!?]/g, '')) : String(x).toLowerCase().replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(/\s+/).filter(Boolean);
    const a = toks(target), b = toks(said); if (!a.length) return 0;
    const pool = b.slice(); let hit = 0;
    a.forEach(w => { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } });
    return hit / a.length;
  }
  function speak(text, o = {}) {
    if (!text) return;
    const v = !quiet() && hasSynth && voiceFor(curLang());
    if (!v) { if (o.onend) o.onend(); return; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = 0.9 * (S.slow ? 0.75 : 1); u.pitch = o.pitch || 1;   // 🐢 ゆっくり
      if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
      setTimeout(() => speechSynthesis.speak(u), 60);
    } catch (e) { if (o.onend) o.onend(); }
  }
  if (hasSynth) {
    loadVoices();
    try { speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (!R && !keepScr()) { if (view === 'chart') { route(); } else if (PAGE === 'learn' && /^(home)?$/.test(curHash())) home(); } }); } catch (e) { /* 古いブラウザ */ }
  }
  const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* なし */ } };

  /* ---------- 問題のもと ---------- */
  const pack = () => PACKS[S.lang];
  // 英語学科は英語だけ：翻訳（日本語）を問題にもヒントにも答えにも出さない（2026-12-02 ひびき「翻訳問題は完全にだめ」）
  const enOnly = () => isUni(pack());
  /* 言語選択（名前は「Language」。2026-12-04 ひびき「授業の言語ではなく、言語選択である」。2026-12-04 ひびき「言語以外の科目は多数の言語で提供する。基本は英語」「日本語と英語のみ」「プロフィールに言語設定を追加すればいいよ」）：
     言語以外の科目（いまは教養）の本文と問いを日本語でも。設定はマイページだけ（S.clang：'en' ふつう／'ja'）。画面の文字は英語のまま。
     訳は data/la-ja.js（window.LA_JA[島] = { x: 本文, q: [[問い, 答え, [ちがう3つ]], …] }）。訳がない島は英語 */
  const gTxt = g => (S.clang === 'ja' && !langDept((window.LANG_PACKS || {})[S.lang]) && (window.LA_JA_G || {})[g]) || g;   // 教養の目標の日本語
  const jaU = id => S.clang === 'ja' && !langDept((window.LANG_PACKS || {})[S.lang]) && (window.LA_JA || {})[id];
  const disp = (p, s) => p.sep === '' ? s.replace(/ /g, '') : s;   // 中国語の文はスペースを消して見せる
  function itemsOf(p) {
    if (p._items) return p._items;
    const out = [];
    if (p.reform) {
      p.letters.forEach(u => u.list.forEach(([w, m, ex, say, star]) => out.push({ k: p.id + '|l|' + w, kind: 'l', unit: u.id, w, m, ex, exOld: ex.split(' → ')[0], say, star })));
      p.units.forEach(u => u.words.forEach(([old, w, m, star, say, orig]) => out.push({ k: p.id + '|r|' + old, kind: 'r', unit: u.id, old, w, m, star, say: say || old, orig: orig || old })));
      return (p._items = out);
    }
    if (p.levels) {
      // A1・A2 は「絵 ↔ 語」、B1 からは「英語の説明 ↔ 語」（2026-12-02 ひびき）
      const stage = {}; p.levels.forEach(l => l.subjects.forEach(sj => (sj.units || []).forEach(u => { stage[u.id] = l.cefr; if (sj.tts) u.tts = sj.tts; })));   // 第二外国語の科目は、その言語の声で（sj.tts）
      allUnits(p).forEach(u => {
        const picStage = stage[u.id] === 'A1' || stage[u.id] === 'A2';
        if (u.kind === 'vocab') {
          u.words.forEach(([w, m, star, img, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, img, def, say: w, picStage }));
          (u.sentences || []).forEach(s => out.push(Object.assign({ k: p.id + '|s|' + s.s, kind: 's', unit: u.id, say: s.s }, s)));
        } else if (u.kind === 'spell') {
          u.words.forEach(([w, m, star, ...bad]) => out.push({ k: p.id + '|p|' + w, kind: 'p', unit: u.id, w, m, star, bad, say: w }));
        } else if (u.kind === 'story') {
          // ストーリー：会話の語（説明つき）と内容の問い
          if (!u.noGloss) u.gloss.forEach(([w, m, star, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, def, say: w, picStage: false }));
          u.qs.forEach((c, qi) => out.push({ k: p.id + '|c|' + c.q, kind: 'c', unit: u.id, q: c.q, a: c.a, bad: c.bad, star: c.star, say: c.a, qi, why: c.why }));
        } else if (u.kind === 'read') {
          // 読み物：本文の語（説明つき）は語として、内容の問いは 'c' として（'c' は本文といっしょの時だけ出す）
          if (!u.noGloss) u.gloss.forEach(([w, m, star, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, def, say: w, picStage: false }));
          u.qs.forEach((c, qi) => out.push({ k: p.id + '|c|' + c.q, kind: 'c', unit: u.id, q: c.q, a: c.a, bad: c.bad, star: c.star, say: c.a, qi, why: c.why }));
          // 手順をならべる（2026-12-05 ひびき「分かるべきこと・知識・方法・順番を学習素材に」）：u.steps があれば1問
          if (u.steps) out.push({ k: p.id + '|c|' + u.id + '|ord', kind: 'c', ord: true, unit: u.id, q: u.stepsQ || 'Put the steps in the right order.', a: u.steps.join(' → '), steps: u.steps, star: 3, say: '', qi: -1 });
        } else if (u.kind === 'roots') {
          u.list.forEach(([w, m, ex, star, en]) => out.push({ k: p.id + '|g|' + w, kind: 'g', unit: u.id, w, m, ex, star, en, say: ex }));
        } else if (u.kind === 'build') {
          u.list.forEach(([w, parts, gloss, m, star, glossEn, def]) => out.push({ k: p.id + '|d|' + w, kind: 'd', unit: u.id, w, parts, gloss, m, star, glossEn, def, say: w }));
        } else if (u.kind === 'pairs') {
          // 発音：まぎらわしい2語（ミニマルペア）[語A, 語B, 絵A, 絵B, 大事さ]。どちらの語も問いになる
          u.pairs.forEach(([a, b, ia, ib, star]) => [[a, b, ia, ib], [b, a, ib, ia]].forEach(([w, alt, img, altImg]) =>
            out.push({ k: p.id + '|m|' + w, kind: 'm', unit: u.id, w, alt, img, altImg, star, say: w, ruleT: u.ruleT })));
        } else if (u.kind === 'grammar') {
          // 文法：[正しい文, よくあるまちがい, 大事な語, 大事さ, 穴うめの選択肢]（ルールは英語の例文で。訳はなし）
          u.items.forEach(([s, bad, f, star, opts]) => out.push({ k: p.id + '|x|' + s, kind: 'x', unit: u.id, s, bad, f, star, opts: opts || u.set, ruleT: u.ruleT, exact: !!u.exact, say: s }));
        }
      });
      // 文の中のつづりまちがい探し（つづりの島でまぜる）
      out.filter(it => it.kind === 's').slice().forEach(s => out.push({ k: p.id + '|e|' + s.s, kind: 'e', unit: '_err', s: s.s, m: s.m, star: s.star }));
      // 英語の説明がある語は、まずそれを例のヒントにも使う（つづりの島）
      const defs = {}; out.forEach(it => { if (it.kind === 'w' && it.def) defs[it.w.toLowerCase()] = it.def; });
      out.forEach(it => { if (it.kind === 'p') it.def = defs[it.w.toLowerCase()]; });
      const ttsU = {}; allUnits(p).forEach(u => { if (u.tts) ttsU[u.id] = u.tts; }); out.forEach(it => { if (ttsU[it.unit]) it.tts = ttsU[it.unit]; });
      return (p._items = out);
    }
    p.units.forEach(u => {
      u.words.forEach(([w, m, star, py]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, py, say: w }));
      u.sentences.forEach(s => out.push(Object.assign({ k: p.id + '|s|' + s.s, kind: 's', unit: u.id, say: disp(p, s.s) }, s)));
    });
    (p.spell || []).forEach(u => u.words.forEach(([w, m, star, ...bad]) =>
      out.push({ k: p.id + '|p|' + w, kind: 'p', unit: u.id, w, m, star, bad, say: p.spellSayHead ? m.split(' ')[0] : w })));
    (p.roots || []).forEach(u => u.list.forEach(([w, m, ex, star]) => out.push({ k: p.id + '|g|' + w, kind: 'g', unit: u.id, w, m, ex, star, say: ex.split(/[（ ]/)[0] })));
    (p.build || []).forEach(u => u.list.forEach(([w, parts, gloss, m, star]) => out.push({ k: p.id + '|d|' + w, kind: 'd', unit: u.id, w, parts, gloss, m, star, say: w })));
    if (p.find !== false) p.units.forEach(u => u.sentences.forEach(s => out.push({ k: p.id + '|e|' + s.s, kind: 'e', unit: '_err', s: s.s, m: s.m, star: s.star })));
    return (p._items = out);
  }
  const stat = it => S.items[it.k] || { r: 0, w: 0, box: 0 };
  const weight = it => { const st = stat(it); return it.star * (1 + 2 * st.w) / (1 + st.box) + (st.r + st.w ? 0 : 1.5); };
  function weightedPick(list, n) {
    const pool = list.slice(), out = [];
    while (out.length < n && pool.length) {
      const total = pool.reduce((a, it) => a + weight(it), 0); let r = Math.random() * total, i = 0;
      for (; i < pool.length - 1; i++) { r -= weight(pool[i]); if (r <= 0) break; }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }

  // ふつうの英語：つづりの間違いを作る（データに書いていない語用）
  function misspell(w) {
    const out = new Set(), v = 'aeiou', tries = [
      () => { const i = 1 + Math.floor(Math.random() * (w.length - 3)); return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2); },
      () => { const m = w.match(/(.)\1/); return m ? w.replace(m[0], m[1]) : null; },
      () => { const cs = [...w].map((c, i) => (!v.includes(c) && i > 0 && i < w.length - 1 && w[i + 1] !== c && w[i - 1] !== c) ? i : -1).filter(i => i > 0); if (!cs.length) return null; const i = pick(cs); return w.slice(0, i) + w[i] + w.slice(i); },
      () => { const vs = [...w].map((c, i) => v.includes(c) && i > 0 ? i : -1).filter(i => i > 0); if (!vs.length) return null; const i = pick(vs); const sw = { a: 'e', e: 'a', i: 'e', o: 'u', u: 'o' }[w[i]]; return w.slice(0, i) + sw + w.slice(i + 1); },
      () => w.includes('ie') ? w.replace('ie', 'ei') : w.includes('ei') ? w.replace('ei', 'ie') : null
    ];
    for (let k = 0; k < 40 && out.size < 3; k++) { const x = pick(tries)(); if (x && x !== w && x.length > 2) out.add(x); }
    return [...out];
  }
  const badOf = it => (it.bad && it.bad.length ? it.bad : misspell(it.w));

  // 新しい言語：つづりを「音のかたまり」に分ける（th・ee などは1枚のタイル）
  const TM = /[\u0304\u0301\u030C\u0300]/g;
  const TONES = ['\u0304', '\u0301', '\u030C', '\u0300'];
  const baseOf = g => g.normalize('NFD').replace(TM, '').normalize('NFC');
  function tokens(word, p) {
    const gs = graphemes(word).filter(g => g !== ' '), out = [];
    const ch = (p.chunks || []).slice().sort((a, b) => b.length - a.length);
    for (let i = 0; i < gs.length;) {
      const c = ch.find(c => gs.slice(i, i + c.length).join('') === c);
      if (c) { out.push(c); i += c.length; } else out.push(gs[i++]);
    }
    return out;
  }
  function altsOf(tok, p) {
    const tm = (tok.normalize('NFD').match(TM) || [''])[0], base = baseOf(tok), out = [];
    if (p.tones && tm) TONES.filter(t => t !== tm).forEach(t => out.push((base + t).normalize('NFC')));
    (p.swap || []).forEach(gr => { if (gr.includes(base)) gr.filter(x => x !== base).forEach(x => out.push((x[0] + tm + x.slice(1)).normalize('NFC'))); });
    return out;
  }
  // 「おしい」つづり：1か所だけ、まちがえやすいつづりに入れかえる
  function nearMiss(word, p, n) {
    const cands = new Set(), toks = tokens(word, p);
    toks.forEach((t, i) => altsOf(t, p).forEach(a => { const c = toks.slice(); c[i] = a; cands.add(c.join('')); }));
    (p.swap || []).forEach(gr => gr.forEach(m => { if (m.length > 1 && word.includes(m)) gr.filter(x => x !== m).forEach(x => cands.add(word.replace(m, x))); }));
    cands.delete(word);
    return shuffle([...cands]).slice(0, n);
  }

  function distract(it, field, n, kinds) {
    const all = itemsOf(pack()).filter(x => (kinds || ['w']).includes(x.kind) && x[field] !== it[field]);
    const same = shuffle(all.filter(x => x.unit === it.unit)), other = shuffle(all.filter(x => x.unit !== it.unit && (x.tts || '') === (it.tts || '')));   // 第二外国語の語は同じ言語の語とだけまぜる
    const seen = new Set([it[field]]), out = [];
    for (const x of same.concat(other)) { if (!seen.has(x[field])) { seen.add(x[field]); out.push(x[field]); } if (out.length >= n) break; }
    return out;
  }
  const choice = (it, type, label, prompt, sub, answer, wrongs, extra) =>
    Object.assign({ it, type, label, prompt, sub, answer, opts: shuffle([answer].concat([...new Set(wrongs)].filter(x => x !== answer).slice(0, 3))) }, extra || {});

  function tilesQ(it, label, prompt, sub) {
    const p = pack(), toks = p.reform ? tokens(it.w, p) : graphemes(it.w).filter(g => g !== ' ');
    const decoys = [];
    for (let k = 0; k < 30 && decoys.length < 2; k++) { const a = altsOf(pick(toks), p); if (a.length) { const d = pick(a); if (!decoys.includes(d)) decoys.push(d); } }
    if (!decoys.length) decoys.push(...shuffle([...'aeioulrnst'].filter(c => !toks.includes(c))).slice(0, 2));
    return { it, type: 'tiles', label, prompt, sub, answer: toks.join(''), need: toks.length, chips: shuffle(toks.concat(decoys)), say: it.say };
  }
  // 新しい言語の「おしい」選択肢：まず元のつづり（昔のくせ）、つぎに1か所ちがい
  function wrongNew(it, p) {
    const w = [];
    if (it.orig && it.orig !== it.w) w.push(it.orig);
    w.push(...nearMiss(it.w, p, 4));
    if (w.length < 3) w.push(...distract(it, 'w', 3, ['r']));
    return w.slice(0, 3);
  }

  // 文法の問い：正しい文をえらぶ・穴うめ・まちがいの語をタップ・聞いてならべる
  const reFocus = f => new RegExp('(^|[^A-Za-z\'])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z\'])');
  const capLike = (o, f) => f[0] === f[0].toUpperCase() ? o[0].toUpperCase() + o.slice(1) : o[0].toLowerCase() + o.slice(1);
  function gramQ(it, hard) {
    const ws = it.s.split(' '), bw = it.bad.split(' ');
    const diff = ws.length === bw.length ? ws.map((w, i) => w !== bw[i] ? i : -1).filter(i => i >= 0) : [];
    const voice = canSpeakNow();
    // 一度会った文は、ときどき声に出して言う（話す練習）
    if (!hard && canMic() && !(R && R.noSpeak) && stat(it).box >= 1 && Math.random() < 0.25)
      return { it, type: 'speak', label: t('声に出して言う'), prompt: it.s, say: it.say, sayBtn: true, answer: it.s, rule: it.ruleT };
    const ty = hard ? (diff.length === 1 ? 'gfix' : 'gpick')
      : pickT(['gpick', 'gfill', diff.length === 1 && 'gfix', voice && ws.length <= 8 && 'order'].filter(Boolean));
    const base = { hint: '', rule: it.ruleT };
    if (ty === 'order') return Object.assign({ it, type: 'order', label: t('聞いてならべる'), prompt: '🔊', answer: it.s, chips: shuffle(ws.slice()), say: it.say, auto: true, listenPrompt: true }, base);
    if (ty === 'gfix') {
      const i = diff[0];
      return Object.assign({ it, type: 'gfix', label: t('まちがいを直す'), prompt: 'One word is wrong.', sub: t('まちがっている語をタップ'), words: bw, answer: i, fix: ws[i], say: it.s }, base);
    }
    const alts = it.opts.map(o => it.exact ? o : capLike(o, it.f)).filter(o => o !== it.f);
    if (ty === 'gfill') {
      const m = it.s.match(reFocus(it.f));
      if (m) {
        const at = m.index + m[1].length, blanked = it.s.slice(0, at) + '＿＿＿' + it.s.slice(at + it.f.length);
        return choice(it, 'gfill', t('文法の穴うめ'), blanked, '', it.f, alts, Object.assign({ say: it.say }, base));
      }
    }
    const third = alts.map(o => it.s.replace(reFocus(it.f), (x, pre) => pre + o)).filter(x => x !== it.s && x !== it.bad);
    return choice(it, 'gpick', t('正しい文は？'), '', '', it.s, [it.bad].concat(third.slice(0, 1)), Object.assign({ say: it.say }, base));
  }
  function makeQ(it, hard) { qLang = it.tts || null; try { return unleak(makeQ0(it, hard)); } finally { qLang = null; } }
  // 答えが問いの中に見えていたら隠す（2026-12-04 ひびき「一部問いに答えがあるので、それは改善すべき」）。
  // データで直すのが先。これは新しい問いでうっかり出た時の安全網。まちがいの選択肢も同じく見えている時（区切り方の問いなど）はそのまま
  const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function unleak(q) {
    if (!q || q.type === 'speak' || typeof q.answer !== 'string' || !/[A-Za-z]/.test(q.answer)) return q;
    const root = q.it && q.it.kind === 'g';
    const vars = a => a.split(' / ').map(x => x.replace(/^-+|-+$/g, '').trim()).filter(x => x.length >= 3);
    const re = v => root ? new RegExp('[A-Za-z]*' + reEsc(v) + '[A-Za-z]*', 'gi') : new RegExp('(^|[^A-Za-z])' + reEsc(v) + "[A-Za-z]{0,3}(?![A-Za-z'’])", 'gi');
    const seen = (txt, a) => vars(a).some(v => { const r = re(v); r.lastIndex = 0; return r.test(txt); });
    const fields = ['prompt', 'sub'].filter(f => typeof q[f] === 'string' && q[f] && q[f] !== '🔊');
    if (!fields.some(f => seen(q[f], q.answer))) return q;
    if ((q.opts || []).some(o => o !== q.answer && typeof o === 'string' && fields.some(f => seen(q[f], o)))) return q;
    fields.forEach(f => vars(q.answer).forEach(v => { q[f] = q[f].replace(re(v), (m, pre) => (root || pre === undefined ? '' : pre) + '＿＿＿'); }));
    return q;
  }
  function makeQ0(it, hard) {
    const p = pack();
    if (it.kind === 'x') return gramQ(it, hard);
    if (it.kind === 'm') {   // 聞き分け：声がある端末は聞いて選ぶ、ない端末は絵とつづり。慣れたら声に出して言う
      if (!hard && canMic() && !(R && R.noSpeak) && stat(it).box >= 1 && Math.random() < 0.3)
        return { it, type: 'speak', label: t('声に出して言う'), prompt: it.img + ' ' + it.w, say: it.say, sayBtn: true, answer: it.w };
      if (canSpeakNow() && (hard || pickT(['mhear', 'mhear', 'mpic']) === 'mhear'))
        return choice(it, 'mhear', t('聞き分ける'), '🔊', '', it.img + ' ' + it.w, [it.altImg + ' ' + it.alt], { say: it.say, auto: true });
      return choice(it, 'mpic', t('絵に合う語は？'), it.img, '', it.w, [it.alt], { say: it.say, sayBtn: true, bigPrompt: true });
    }
    if (it.kind === 'c' && it.ord) { const J = jaU(it.unit), st = J && J.st ? J.st : it.steps; const f = unitById(it.unit), un = f ? f.u : null; return { it, type: 'steps', label: t('手順をならべる'), prompt: J && J.st ? (J.stq || (un ? un.title + '：' : '') + '正しい順にならべよう。') : (un && un.titleT ? un.titleT + ': ' : '') + it.q, answer: st.join(' '), chips: shuffle(st.slice()) }; }
    if (it.kind === 'c') { const jq = (jaU(it.unit) || {})[it.fx ? 'fx' : 'q'], j = it.rv ? it.vj : jq && jq.at(it.qi); return j ? choice(it, 'read', t('本文の内容は？'), j[0], '', j[1], j[2], { passage: true }) : choice(it, 'read', t('本文の内容は？'), it.q, '', it.a, it.bad, { passage: true }); }
    if (it.kind === 'l') {
      if (hard || Math.random() < 0.5) return choice(it, 'lhear', t('この音のつづりは？'), it.m, '', it.w, distract(it, 'w', 3, ['l']), { say: it.say, sayBtn: true });
      return choice(it, 'letter', t('このつづりの音が入っている語は？'), it.w, '', it.exOld, distract(it, 'exOld', 3, ['l']), { say: it.say, bigPrompt: true });
    }
    if (it.kind === 'r') {
      const ty = hard ? 'conv' : pick(canSpeakNow() ? ['conv', 'conv', 'hear', 'read'] : ['conv', 'conv', 'pick', 'read']);
      if (ty === 'conv') return tilesQ(it, t('つづりを矯正する'), it.old, it.m + ' · ' + t('新しいつづりを組み立てる'));
      if (ty === 'read') return choice(it, 'read', t('新つづりを読む'), it.w, t('どの語？'), it.old, distract(it, 'old', 3, ['r']), { say: it.say, bigPrompt: true });
      const wrong = wrongNew(it, p);
      if (ty === 'hear') return choice(it, 'listen', t('聞いて新つづりを選ぶ'), '🔊', it.m, it.w, wrong, { say: it.say, auto: true });
      return choice(it, 'pick', t('正しい新つづりは？'), it.old, it.m, it.w, wrong);
    }
    const H = { hint: it.m };
    if (it.kind === 'g') {
      if (it.en) {
        if (hard || Math.random() < 0.5) return choice(it, 'grev', t('この意味の部品は？'), it.en, '', it.w, distract(it, 'w', 3, ['g']), H);   // 例の語には部品そのものが入っているので出さない（答えが見える）
        return choice(it, 'gmean', t('部品の意味は？'), it.w, 'example: ' + it.ex, it.en, distract(it, 'en', 3, ['g']), H);
      }
      if (hard || Math.random() < 0.5) return choice(it, 'grev', t('この意味の部品は？'), it.m, '', it.w, distract(it, 'w', 3, ['g']));
      return choice(it, 'gmean', t('部品の意味は？'), it.w, '', it.m, distract(it, 'm', 3, ['g']));
    }
    if (it.kind === 'd') {
      const defF = it.def ? 'def' : 'm';
      if (hard || Math.random() < 0.5) {
        const others = [...new Set(itemsOf(p).filter(x => x.kind === 'd' && x !== it).flatMap(x => x.parts))].filter(x => !it.parts.includes(x));
        return Object.assign({ it, type: 'tiles', label: t('部品で組み立てる'), prompt: it[defF], sub: it.glossEn || it.gloss, answer: it.parts.join(''), need: it.parts.length, chips: shuffle(it.parts.concat(shuffle(others).slice(0, 2))), say: it.w }, it.def ? H : {});
      }
      return choice(it, 'guess', t('分けて意味を当てる'), it.parts.join(' · '), it.glossEn || it.gloss, it[defF], distract(it, defF, 3, ['d']), Object.assign({ say: it.w, sayBtn: true }, it.def ? H : {}));
    }
    if (it.kind === 'w') {
      const box = stat(it).box, voice = canSpeakNow();
      if (jaU(it.unit) && it.m) return box >= 2 && Math.random() < 0.4 ? choice(it, 'wdef', t('この語の説明は？'), it.w, '', it.m, distract(it, 'm', 3).filter(Boolean), Object.assign({ say: it.say, sayBtn: true }, H)) : choice(it, 'def', t('説明に合う語は？'), it.m, '', it.w, distract(it, 'w', 3), H);   // 日本語の授業：キーワードは英語の語 ↔ 日本語の意味
      if (it.img || it.def) {
        // その言語で理解する：はじめは絵 → 語、慣れたら英語の説明 → 語、語 → 説明
        const early = it.img && (it.picStage || (it.picStage === undefined && box < 2 && !hard));
        const ty = early ? pickT(voice ? ['pic', 'pic', 'hearpic', box >= 2 && 'listen'].filter(Boolean) : ['pic'])
          : !it.def ? pickT(voice ? ['pic', 'listen'] : ['pic'])
          : pickT(['def', 'def', box >= 2 && 'wdef', voice && 'listen'].filter(Boolean));
        const imgs = () => distract(it, 'img', 3).filter(Boolean);
        if (ty === 'pic') return choice(it, 'pic', t('絵に合う語は？'), it.img, '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, bigPrompt: true }, H));
        if (ty === 'hearpic') return choice(it, 'hearpic', t('聞いて絵をえらぶ'), '🔊', '', it.img, imgs(), Object.assign({ say: it.say, auto: true, bigOpts: true }, H));
        if (ty === 'wdef') return choice(it, 'wdef', t('この語の説明は？'), it.w, '', it.def, distract(it, 'def', 3).filter(Boolean), Object.assign({ say: it.say, sayBtn: true }, H));
        if (ty === 'listen') return choice(it, 'listen', t('聞いてえらぶ'), '🔊', '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, auto: true }, H));
        return choice(it, 'def', t('説明に合う語は？'), it.def, it.img || '', it.w, distract(it, 'w', 3), H);
      }
      // 中国語など：絵・説明がまだない語は、音・ピンイン・漢字で（翻訳はヒントだけ）
      if (it.py) {
        const ty = pick(voice ? ['listen', 'listen', 'py', 'hz'] : ['py', 'hz']);
        if (ty === 'listen') return choice(it, 'listen', t('聞いてえらぶ'), '🔊', '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, auto: true }, H));
        if (ty === 'py') return choice(it, 'py', t('ピンインに合う字は？'), it.py, '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, sayBtn: true }, H));
        return choice(it, 'hz', t('この字の読みは？'), it.w, '', it.py, distract(it, 'py', 3), Object.assign({ say: it.say, bigPrompt: true }, H));
      }
      if (enOnly()) return choice(it, 'spell', t('正しいつづりは？'), '', '', it.w, misspell(it.w), { say: it.say });
      return choice(it, 'rev', t('{0}をえらぶ', pname(p)), it.m, '', it.w, distract(it, 'w', 3));
    }
    if (it.kind === 's') {
      // 一度見た文は、ときどき声に出して言う（話す練習）
      if (!hard && canMic() && !(R && R.noSpeak) && stat(it).box >= 1 && Math.random() < 0.3)
        return { it, type: 'speak', label: t('声に出して言う'), prompt: disp(p, it.s), say: it.say, sayBtn: true, hint: it.m, answer: it.s };
      const words = it.s.split(' '), voice = canSpeakNow();
      if ((voice || !enOnly()) && (hard || (words.length <= 9 && pickT(['order', 'fill']) === 'order'))) {
        // 聞いてならべる（声がない端末だけ日本語を出す）
        return Object.assign({ it, type: 'order', label: voice ? t('聞いてならべる') : t('ならべかえ'), prompt: voice ? '🔊' : it.m, answer: words.join(' '), chips: shuffle(words), say: it.say }, voice ? { auto: true, listenPrompt: true, hint: it.m } : {});
      }
      const blanked = disp(p, words.map(w => w.replace(/[.,!?！？。]+$/, '') === it.blank ? w.replace(it.blank, '＿＿＿') : w).join(' '));
      return choice(it, 'fill', t('穴うめ'), blanked, '', it.blank, it.opts.filter(o => o !== it.blank), { say: it.say, hint: it.m });
    }
    if (it.kind === 'p') {
      const ex = enOnly() && !it.def ? exampleOf(it).replace(new RegExp('\\b' + it.w + '\\b', 'i'), '＿＿＿') : '';
      const voice = canSpeakNow(), pr = voice ? '🔊' : (it.def || (enOnly() ? ex : it.m)), sub = voice ? (it.def || '') : '';
      const X = voice ? { auto: true, listenPrompt: true, hint: it.m } : (it.def ? H : {});
      if (p.tiles !== false && (hard || pickT(['tiles', 'spell', 'spell']) === 'tiles')) return Object.assign(tilesQ(it, t('つづりを組み立てる'), pr, sub || t('文字を順にタップ')), X);
      return choice(it, 'spell', t(p.spellQ || '正しいつづりは？'), pr, sub, it.w, badOf(it), Object.assign({ say: it.say }, X));
    }
    // kind 'e': 文の中のつづりまちがいを見つける
    const words = it.s.split(' ');
    const cand = words.map((w, i) => /^[A-Za-z]{5,}/.test(w) ? i : -1).filter(i => i >= 0);
    const i = pick(cand.length ? cand : [0]);
    const core = words[i].match(/^[A-Za-z]+/)[0], tail = words[i].slice(core.length);
    const sp = itemsOf(p).find(x => x.kind === 'p' && x.w === core.toLowerCase());
    const wrong = pick(sp ? badOf(sp) : misspell(core.toLowerCase()));
    const shown = words.slice(); shown[i] = (core[0] === core[0].toUpperCase() ? wrong[0].toUpperCase() + wrong.slice(1) : wrong) + tail;
    return { it, type: 'find', label: t('まちがいを見つける'), prompt: 'Find the misspelled word.', sub: t('つづりがおかしい語をタップ'), words: shown, answer: i, fix: core, say: it.s, hint: it.m };
  }

  /* ---------- ラウンド ---------- */
  let R = null, timer = null;
  // カリキュラム：levels（CEFR）→ subjects（科目・単位）→ units（島）。古い形のパックは1段階にまとめて見せる
  function curriculum(p) {
    if (p.levels) return p.levels;
    return legacyGroups(p).map(g => ({ id: g.key, title: g.title, subjects: [{ id: g.key, title: g.title, credits: 0, units: g.list.map(u => Object.assign(u, { kind: u.kind || g.key })) }] }));
  }
  function allUnits(p) { return (p.levels || curriculum(p)).flatMap(l => l.subjects.flatMap(sj => sj.units || [])); }
  const groups = p => curriculum(p).map(l => ({ key: l.id, title: l.title, list: l.subjects.flatMap(sj => sj.units || []) }));
  const legacyGroups = p => p.reform
    ? [{ key: 'letters', title: t('文字と音'), list: p.letters }, { key: 'units', title: t('矯正して覚えることば'), list: p.units }]
    : [{ key: 'units', title: t('単語と表現'), list: p.units }].concat(p.spell ? [{ key: 'spell', title: t(p.spellTitle || 'スペル矯正'), list: p.spell }] : [])
      .concat(p.roots ? [{ key: 'roots', title: t(p.rootsTitle || '語根'), list: p.roots.concat(p.build || []) }] : []);
  const unitById = id => { for (const g of groups(pack())) { const u = g.list.find(x => x.id === id); if (u) return { u, g }; } return null; };
  const PASS = 0.8;   // 単位の合格ライン（80%）
  // 合格＝星2つ以上。ただし紹介カードで出す語が残っている島は、まだ（次の授業で残りを紹介する。読み物・会話の島は本文で出るので数えない）
  // 前のやり方で合格した島はそのまま（S.nw に印がある島だけ、この決まり）
  const NEW_MAX = 6, INTRO_K = ['w', 'p', 'g', 'd', 'r', 'l'];
  const isNewIt = it => !S.items[it.k] && INTRO_K.includes(it.kind);
  const leftNew = (pid, u) => u.kind === 'read' || u.kind === 'story' || !PACKS[pid] || !(S.nw || {})[pid + '|' + u.id] ? 0 : itemsOf(PACKS[pid]).filter(it => it.unit === u.id && isNewIt(it)).length;
  const passedBase = (pid, u) => (S.units[pid + '|' + u.id] || 0) >= 2 && !leftNew(pid, u);
  // 講ごとの免除（exmSync）：EXST[講] が 1 なら免除で合格あつかい、0 なら前の記録がうすれたので、確認テストか受け直しで合格するまで未合格
  const EXST = {};
  const passed = (pid, u) => { const v = EXST[pid + '|' + u.id]; return v === 1 ? true : v === 0 ? false : passedBase(pid, u); };
  function subjectOf(p, u) { for (const l of curriculum(p)) for (const sj of l.subjects) if ((sj.units || []).includes(u)) return sj; return null; }
  /* 科目の講は、はじめから全部開いている（2026-12-05 ひびき「14講までオープンにして」）。前は1つ前の講をやると次が開いた。
     80点は「その講に合格」の印（期末を受けるには全部の講に合格）。おすすめの「次の講」は、いまも順番どおり */
  function unitOpen(u) {
    if (subjectOf(pack(), u)) return true;
    const list = [u], i = list.indexOf(u);
    return i <= 0;
  }
  // 期末試験（2026-12-02 ひびき「テストはその科目ごとに必要な知識・内容を問う」）：科目の学習目標 goals [[目標, 島[], 問いの種類?]] ごとに、その島から出題。
  // goals がある科目は、島をすべて合格したあと期末試験 80% 以上で単位になる
  /* 成績のきまり（2026-12-02 ひびき「君のおすすめで」）：中間なし。成績＝毎週の小テスト（島の最高点の平均）50% ＋ 期末 50%。80（B-）で合格。
     期末に落ちたら：弱い目標を見せて復習 → 学期中に1回だけ再試験（最高 B-）。それでも落ちたら F、後の学期に取り直し（2回まで）。
     取り直しの成績が GPA では置きかわり、成績表には元の F と R の印が残る。特別な事情は I（未完了：次の学期の終わりまで）。優等（ラテン語の称号）は初回の成績で */
  const FIN_TRIES = 2, RETAKES = 2;
  const finKey = (p, sj) => p.id + '|' + sj.id;
  function finOf(p, sj) {
    S.fin = S.fin || {}; const k = finKey(p, sj);
    if (!S.fin[k] && S.final && S.final[k] != null) S.fin[k] = { best: S.final[k], tries: 1, term: regOf(p).term };   // 前の形から
    return S.fin[k] || null;
  }
  // 小テストの点は「最初の1回」（2026-12-03 ひびき「GPA が本当の英語の力と一致するように」）。何度もやり直した最高点では成績が上がりすぎるため。最初の記録がない島（前の記録）は最高点で
  const quizOf = (p, u) => { const k = p.id + '|' + u.id, f = (S.first || {})[k]; return f != null ? f : ((S.best || {})[k] || 0); };
  const unitsPct = (p, sj) => { const b = sj.units.map(u => quizOf(p, u)); return b.reduce((a, x) => a + x, 0) / b.length; };
  /* 科目ごとの評価の配分（シラバス。2026-12-03 ひびき「授業別に評価基準や方法は異なる」）。データの sj.grading があればそれ。
     なければ、どの科目も 40/60（2026-12-04 から。前は科目の形で 40/60・60/40・50/50） */
  const LECTURES = 14;   // 1科目＝3単位・15週（14講＋期末）
  function gradingOf(sj) {
    if (sj.grading) return sj.grading;
    if (!sj.goals) return { quiz: 100, final: 0 };
    // 科目の形はひとつ（2026-12-04 ひびき「一つの科目は3単位、15講を基本」「それにしよ」）：14講（毎回小テスト）＋ 第15週の期末。中間なし。
    // 合格のきまり（2026-12-05 ひびき「そうしよ」）：毎回の小テストは 80% でその講に合格（講は全部はじめから開いている。2026-12-05「14講までオープンにして」）。何回でもやり直せて、点は成績に入らない。
    // 成績は期末試験だけ：80 で単位、再試験は学期中に1回（最高 B-）で成績の信用を守る（前は 小テスト 40% ＋ 期末 60%。もう取った成績は S.done の点のまま）
    return { quiz: 0, final: 100 };
  }
  const mixPct = (sj, u, f) => { const g = gradingOf(sj); return Math.round((u * g.quiz + f * g.final) / 100); };
  /* 講座は時間とともに良くしていく（2026-12-03 ひびき）。島が増えたり問いが変わったりしても、もう取った単位と成績は変えない：
     科目を終えたときの点を S.done に残し、そのあとはそれを使う */
  const doneRec = (p, sj) => (S.done || {})[p.id + '|' + sj.id] || null;
  function markDone(p, sj) {
    S.done = S.done || {}; const k = p.id + '|' + sj.id;
    if (!S.done[k]) { S.done[k] = { d: today(), pct: coursePct(p, sj), n: (sj.units || []).length }; save(); }
    return true;
  }
  function coursePct(p, sj) {
    const rec = doneRec(p, sj); if (rec && rec.pct != null) return rec.pct;
    const u = unitsPct(p, sj); if (!sj.goals) return u;
    const f = finOf(p, sj); if (!f || f.best == null) return null;
    const v = mixPct(sj, u, f.best); return f.cap ? Math.min(v, 80) : v;
  }
  const finalOk = (p, sj) => !sj.goals || (coursePct(p, sj) || 0) >= 80;
  const unitsDone = (p, sj) => !!doneRec(p, sj) || (!!sj.units && sj.units.every(u => passed(p.id, u)));
  // 期末は講の80%を合格したら開く（2026-12-13 ひびき「期末テストは 80% 学習すればオープンする」。前は全部の講）。単位も 講80%＋期末80点
  const finOpen = (p, sj) => unitsDone(p, sj) || (!!sj.units && sj.units.length > 0 && passedUs(p, sj).length >= Math.ceil(sj.units.length * 0.8));
  const subjectDone = (p, sj) => !!doneRec(p, sj) || (finOpen(p, sj) && finalOk(p, sj) && markDone(p, sj));
  const finLeft = (p, sj) => { const f = finOf(p, sj); return !f || f.term !== regOf(p).term ? FIN_TRIES : Math.max(0, FIN_TRIES - (f.tries || 0)); };
  const needFinal = (p, sj) => !!sj.goals && finOpen(p, sj) && !finalOk(p, sj) && finLeft(p, sj) > 0;
  const failsOf = (p, id) => Object.values(regOf(p).fails || {}).filter(l => l.includes(id)).length;
  function startGoalReview(id, gis) {   // 期末で弱かった目標の島から、ゆっくり復習（再試験の前に）
    const p = pack(), sj = infoOf(p, id).sj, us = new Set(gis.flatMap(i => sj.goals[i][1]).filter(u => { const o = (sj.units || []).find(x => x.id === u); return !o || passed(p.id, o); })), kinds = new Set(gis.flatMap(i => sj.goals[i][2] || []));
    const pool = itemsOf(p).filter(it => us.has(it.unit) && it.kind !== 'e' && (!kinds.size || kinds.has(it.kind)));
    const qs = weightedPick(pool, ROUND).map(it => it.kind === 'c' ? readQ(p, it) : makeQ(it));
    if (qs.length) begin({ mode: 'review', qs }); else home();
  }
  /* 期末の問い：学習目標ごとに同じ数ずつ。問いの集まりは毎回の小テストと同じ（同じ形で練習できる）。
     前の2回（練習テスト・期末・再試験）に出た問いは、ほかに足りるだけあれば避ける（2026-12-05 ひびき「期末テストを信頼できるしっかりものに」：ローテーション）。
     only：練習テストでは合格した講だけから */
  // 期末の問いの数：ふつうは約12問。厚くした科目は sj.finN（約30問）
  const finPer = sj => Math.max(2, Math.round((sj.finN || 12) / sj.goals.length));
  /* 期末だけの初見の問い（2026-12-11 授業の物差し「評価の確かさ」：練習で見た問いだけだと、覚えた答えを選べば通ってしまう。
     初めて見る場面で使えるかを確かめる）：講の u.fx = [{ q, a, bad, why }]、日本語は LA_JA[講].fx = [[問い, 答え, [ちがう答え…], なぜ]]。
     小テスト・練習テスト・はじめの力チェック・復習には出さない。期末では目標ごとに半分まで（残りはいつもの問い） */
  const fxOf = (p, sj) => (sj.units || []).flatMap(u => (u.fx || []).map((c, qi) => ({ k: p.id + '|f|' + c.q, kind: 'c', fx: true, unit: u.id, q: c.q, a: c.a, bad: c.bad, star: c.star || 3, say: c.a, qi, why: c.why })));
  function finalQs(p, sj, only, noFx) {
    const all = itemsOf(p), n = finPer(sj), qs = [], fk = finKey(p, sj), fxAll = only || noFx ? [] : fxOf(p, sj);
    S.finSeen = S.finSeen || {}; const seen = new Set(S.finSeen[fk] || []), used = [];
    sj.goals.forEach(([, us, kinds], gi) => {
      const pool0 = all.filter(it => us.includes(it.unit) && (!only || only.has(it.unit)) && it.kind !== 'e' && (!kinds || kinds.includes(it.kind)));
      const fx0 = fxAll.filter(it => us.includes(it.unit)), fxF = fx0.filter(it => !seen.has(it.k)), nf = Math.max(1, Math.floor(n / 2)), fxP = fxF.length >= nf ? fxF : fx0;
      const fxPick = weightedPick(fxP, Math.min(fxP.length, nf)), m = n - fxPick.length;   // 3問なら1問、8問なら4問
      const fresh = pool0.filter(it => !seen.has(it.k)), pool = fresh.length >= m ? fresh : pool0;
      fxPick.concat(m > 0 ? weightedPick(pool, m) : []).forEach(it => {
        used.push(it.k);
        let q = it.kind === 'c' ? readQ(p, it) : makeQ(it, Math.random() < 0.5);
        if (q.type === 'speak') q = makeQ(it, true);
        delete q.hint; q.goal = gi; qs.push(q);
      });
    });
    S.finSeen[fk] = used.concat([...seen]).slice(0, used.length * 2);
    return shuffle(qs);
  }
  function startFinal(id) {
    const p = pack(), sj = infoOf(p, id).sj;
    const f = finOf(p, sj), term = regOf(p).term; if (!f || f.term !== term) S.fin[finKey(p, sj)] = { term, tries: 0, best: null, cap: false, first: f && f.first };
    begin({ mode: 'final', sj, qs: finalQs(p, sj) });
  }
  /* 期末の準備（2026-12-05 ひびき「テストは少なくするけど、いきなりしっかりしたテストで大変かもしれない。学生に良い構造化を」）：
     ① 毎回の講の小テスト＝期末と同じ問いの集まり ② 講の半分を合格したら、成績に入らない練習テスト（期末と同じ形・ヒントなし）
     ③ 期末の前に「準備はできた？」：目標ごとの準備度（講の点＋練習テスト）を見せ、弱い目標は復習へ。期末はいつでも受けられる（止めない）。
     根拠：思い出す練習（practice testing）と間をあけた復習が、いちばん効く学び方（Dunlosky ほか 2013） */
  const pracOf = (p, sj) => (S.prac || {})[finKey(p, sj)] || null;
  const passedUs = (p, sj) => (sj.units || []).filter(u => passed(p.id, u));
  const pracOpen = (p, sj) => !!sj.goals && passedUs(p, sj).length >= Math.ceil((sj.units || []).length / 2);
  function goalReady(p, sj) {   // 目標ごとの準備度（0〜100）：講の点（いちばん新しい力に近い最高点）4 ＋ 練習テスト 6
    const pr = pracOf(p, sj);
    return sj.goals.map(([g, us], gi) => {
      const uo = (sj.units || []).filter(u => us.includes(u.id)), q = uo.length ? uo.reduce((a, u) => a + (passed(p.id, u) ? Math.max(quizOf(p, u), (S.best || {})[p.id + '|' + u.id] || 0) : 0), 0) / uo.length : 0;
      const x = pr && pr.g && pr.g[gi] && pr.g[gi][1] ? pr.g[gi][0] / pr.g[gi][1] * 100 : null;
      const v = Math.round(x == null ? q : 0.4 * q + 0.6 * x), any = uo.some(u => passed(p.id, u));
      return { g, gi, v, st: !any ? 'new' : v >= 80 ? 'ok' : v >= 60 ? 'mid' : 'low' };
    });
  }
  /* はじめの力チェックと伸び（2026-12-11 ひびき「名門１００大学の授業を１として…」「だれでも自分の能力開発がもっとも伸びる場所にしたい」→ カード「この順で進める」の1つめ）：
     科目の講をまだ1つも合格していないうちに、期末と同じ形・同じ数の問い（成績に入らない、復習にも入れない）を1回だけ。
     期末のあと「はじめ → 期末」と、伸びしろのうちどれだけ伸びたか（正規化した伸び g＝(期末−はじめ)/(100−はじめ)。Hake 1998）を見せる。
     期末は前に出た問いを避けるので（finSeen）、はじめに出た問いはなるべく期末に出ない。はじめにまちがえて答えを見ることも学びになる（事前テストの効果） */
  const preOf = (p, sj) => (S.pre || {})[finKey(p, sj)] || null;
  const preChkOpen = (p, sj) => !!sj.goals && !sj.soon && !preOf(p, sj) && !passedUs(p, sj).length && !(finOf(p, sj) || {}).tries;
  function gainOf(p, sj) {   // { a: はじめ, b: 期末のいちばん高い点, g: 伸びしろのうち伸びた %（はじめが 100 なら null） }
    const pr = preOf(p, sj), f = finOf(p, sj); if (!pr || !f || f.best == null) return null;
    return { a: pr.sc, b: f.best, g: pr.sc >= 100 ? null : Math.round((f.best - pr.sc) / (100 - pr.sc) * 100) };
  }
  const gainHtml = x => !x ? '' : `<p class="can gainl"><span aria-hidden="true">📈</span> ${t('はじめ {0} 点 → 期末 {1} 点', x.a, x.b)}${x.g != null && x.g > 0 ? ' · ' + t('伸びしろの {0}% を伸ばしました', x.g) : ''}</p>`;
  function startPre(id) {
    const p = pack(), sj = infoOf(p, id).sj; if (!preChkOpen(p, sj)) return courseScreen(id);
    begin({ mode: 'pre', sj, qs: finalQs(p, sj, null, true) });
  }
  function startPrac(id) {
    const p = pack(), sj = infoOf(p, id).sj, only = new Set(passedUs(p, sj).map(u => u.id));
    const qs = finalQs(p, sj, only); if (!qs.length) return prepScreen(id);
    begin({ mode: 'prac', sj, qs });
  }
  function prepScreen(id) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), x = infoOf(p, id), sj = x.sj, rd = goalReady(p, sj), weak = rd.filter(r => r.st === 'mid' || r.st === 'low'), pr = pracOf(p, sj);
    const open = finOpen(p, sj), left = finLeft(p, sj), ok = finalOk(p, sj), po = pracOpen(p, sj), n = finPer(sj);
    const ST = { ok: ['✓', t('できている')], mid: ['△', t('もう少し')], low: ['✗', t('復習しよう')], new: ['○', t('まだ学んでいない')] };
    app.innerHTML = `
      <section class="home prep">
        <div class="where"><button class="back" id="back">← <span class="ql">${t('もどる')}</span></button><b class="tt">${t('期末の準備')}</b></div>
        <p class="small"><span class="code">${esc(x.code)}</span> · ${esc(nm(sj))}</p>
        <h1>${t('期末試験の準備はできた？')}</h1>
        <p class="small">${t('学習目標ごとの準備度です。講のクイズの点と、練習テストの結果から出しています。80 が合格の目安。')}</p>
        <ul class="prepg">${rd.map(r => `<li class="st-${r.st}"><span class="pm"><i aria-hidden="true">${ST[r.st][0]}</i> ${ST[r.st][1]}</span><span class="pg">${esc(gTxt(r.g))}</span><span class="fb" aria-hidden="true"><i style="width:${r.v}%"></i></span><b>${r.v}</b></li>`).join('')}</ul>
        ${pr ? `<p class="small">${t('最後の練習テスト：{0} · {1} 点（成績には入りません）', dLong(pr.d), pr.sc)}</p>` : ''}
        <div class="prepbtns">
          ${weak.length ? `<button class="go ${open ? '' : 'big'}" id="pRev">🔁 ${t('弱い目標を復習（{0}つ）', weak.length)}</button>` : ''}
          <button class="go ghost" id="pPrac" ${po ? '' : 'disabled'}>📝 ${t('練習テスト（成績に入らない）')}</button>
          ${po ? '' : `<p class="small">${t('講の半分ができたら、練習テストを受けられます。')}</p>`}
          <button class="go ${open && !weak.length ? 'big' : open ? '' : 'ghost'}" id="pFin" ${open && left && !ok ? '' : 'disabled'}>${ok ? '✓ ' + t('合格') : t('期末試験を受ける')}</button>
          ${!open ? `<p class="small">${t('講の80%ができたら受けられます')}</p>` : ''}
        </div>
        <details class="prepinfo"><summary>${t('期末試験のしくみ')}</summary><ul>
          <li>${t('学習目標ごとに {0} 問、ぜんぶで {1} 問。講のクイズと同じ形です。', n, n * sj.goals.length)}</li>${fxOf(p, sj).length ? `<li>${t('目標ごとに一部は、初めて見る場面で使う問いです（練習には出ません）。')}</li>` : ''}
          <li>${gradingOf(sj).quiz ? t(crHold(sj) ? 'クイズ {0}% ＋ 期末 {1}% で 80 なら合格。' : 'クイズ {0}% ＋ 期末 {1}% で 80 なら単位。', gradingOf(sj).quiz, gradingOf(sj).final) : t(crHold(sj) ? '期末 80 以上で合格。クイズの点は成績に入りません。' : '期末 80 以上で単位。クイズの点は成績に入りません。')}</li>
          <li>${t('はじめる前に誠実さの宣誓。ヒントなし、自分の力だけで。')}</li>
          <li>${t('80 にとどかなければ、弱い目標を復習して、学期中にもう1回（最高 B-）。')}</li>
          <li>${t('練習テストは何回でも。毎回ちがう問いが出やすくなっています。')}</li>
        </ul><p class="small">${t('根拠：思い出す練習と、間をあけた復習が、いちばん効く学び方です。')}</p></details>
      </section>`;
    window.scrollTo(0, 0);
    document.getElementById('back').onclick = home;
    const rv = document.getElementById('pRev'); if (rv) rv.onclick = () => startGoalReview(id, weak.map(r => r.gi));
    document.getElementById('pPrac').onclick = () => startPrac(id);
    document.getElementById('pFin').onclick = () => startFinal(id);
  }
  // 試験で単位（Credit by Exam）：授業を受けずに期末と同じ試験。80 で単位（T・GPA に入らない）。1科目1回、ぜんぶで 15 単位まで（アメリカの大学のやり方）
  function startCbe(id) { const p = pack(), sj = infoOf(p, id).sj; begin({ mode: 'cbe', sj, qs: finalQs(p, sj) }); }
  /* 学業上の誠実さ（Academic Integrity。2026-12-03 ひびき「とわなの GPA が信頼されるように。簡単ではなく正直に。テストの不正は謹慎か退学」）。規定は /lang/integrity/
     閉じたテスト（編入試験・期末・試験で単位・B2 チェック）：始める前に誓いの文を書き写す。テスト中にページを離れたら1回目は注意、2回目でテストが終わり違反。
     コピー・貼りつけは使えない。途中でやめたら、答えていない問いはまちがい（開いた試験は1回と数える）。
     違反 1回目＝その回は 0 点・成績表に警告、2回目＝その科目 XF（GPA に 0 が残る）・14日の謹慎、3回目＝退学（180日たてば入学し直せる。前の記録は残る） */
  const CLOSED = ['place', 'adm', 'final', 'cbe', 'xfer'], OATH_EN = 'I will complete this test on my own and accept my honest result.', OATH_JA = 'このテストを自分の力だけで受け、正直な結果を受け入れます。', SUSP_DAYS = 14, READMIT_DAYS = 180;
  const oathTxt = () => uiLang() === 'ja' ? OATH_JA : OATH_EN;   // 宣誓は表示言語で（2026-12-05 ひびき「言語は表示言語に」）
  function integ(p) { S.integ = S.integ || {}; return (S.integ[p.id] = S.integ[p.id] || { v: [], xf: {} }); }
  const suspended = p => { const g = integ(p); return !!g.susp && (today() < g.susp || g.v.some(v => v.act === 'susp' && !v.rec)); };   // 謹慎明けは回復相談を終えてから
  const dismissed = p => !!integ(p).dis;
  const isClosed = r => !!r && CLOSED.includes(r.mode) && isUni(pack());
  function addViolation(p, mode, sj) {
    const g = integ(p), n = g.v.filter(x => !(x.act === 'warn' && x.rec && shiftDay(x.rec, CLEAR_DAYS) <= today())).length + 1, act = n >= 3 ? 'dis' : n === 2 ? 'susp' : 'warn';
    g.v.push({ d: today(), mode, sj: sj ? sj.id : '', act });
    if (act === 'susp') { g.susp = shiftDay(today(), SUSP_DAYS); if (sj) g.xf[sj.id] = today(); }
    if (act === 'dis') g.dis = today();
    save(); return act;
  }
  const normTxt = x => String(x).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');   // 記号・空白は見ない（日本語の文も書き写せる。2026-12-05）
  // 書き写し：どこまで合っているかを見せる。貼りつけはできない（自分の手で）
  function copyCheck(vI, pm, want, onChange) {
    const run = () => {
      const w = normTxt(want), got = normTxt(vI.value), same = !!got && got === w;
      let k = 0; while (k < got.length && got[k] === w[k]) k++;
      pm.textContent = !got ? '' : same ? '✓ ' + t('ぴったり') : k === got.length ? t('その調子') : t('ちがうところがあります');
      pm.className = 'small pmatch ' + (same ? 'ok' : got && k < got.length ? 'ng' : '');
      onChange(same);
    };
    vI.oninput = run; vI.onpaste = e => e.preventDefault(); vI.ondrop = e => e.preventDefault(); run();
  }
  const testName = (p, r) => r.mode === 'place' || r.mode === 'adm' ? t('編入試験') : r.mode === 'xfer' ? t('B2 チェック（任意）') : esc(infoOf(p, r.sj.id).code) + ' · ' + (r.mode === 'cbe' ? t('試験で単位') : t('期末試験'));
  function oathScreen(r) {
    clearInterval(timer); R = null; view = 'home'; focus(true);
    const p = pack();
    app.innerHTML = `
      <section class="admit letter oath">
        <div class="paper">
          <p class="dept">🔒 ${t('閉じたテスト')} · ${testName(p, r)}</p>
          <h1>${t('自分の力で')}</h1>
          <ul class="orules">
            <li>${t('ひとりで解きます。人・AI・翻訳・辞書・メモは使いません。')}</li>
            <li>${t('テスト中はこのページから離れません。1回目は注意、2回目でテストが終わり、違反になります。')}</li>
            <li>${t('コピーと貼りつけは使えません。途中でやめると、答えていない問いはまちがいになります。')}</li>
          </ul>
          <div class="pledgebox"><p><b>✋ ${t('誠実さの宣誓')}</b></p>
            <p class="ptext">${esc(oathTxt())}</p>
            <label class="fld"><span>${t('上の文を、そのまま書き写してください')}</span><textarea id="vow" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea></label>
            <p class="small pmatch" id="pmatch" aria-live="polite"></p>
          </div>
          <p class="small"><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p>
        </div>
        <div class="row"><button class="go ghost" id="back">${t('もどる')}</button><button class="go big" id="sign" disabled>${t('テストを始める')}</button></div>
      </section>`;
    const sg = document.getElementById('sign');
    copyCheck(document.getElementById('vow'), document.getElementById('pmatch'), oathTxt(), ok => { sg.disabled = !ok; });
    document.getElementById('back').onclick = home;
    sg.onclick = () => begin(Object.assign(r, { oath: today() }));
    window.scrollTo(0, 0);
  }
  // テスト中にページを離れた（タブ・アプリの切りかえ、別のウィンドウに3秒より長く）。1回目は注意、2回目で終わり
  let blurT = null;
  function awayHit() {
    if (!isClosed(R) || R.ended || R.over) return;
    R.leaves = (R.leaves || 0) + 1;
    if (R.leaves >= 2) { R.ended = true; endForIntegrity(); } else R.warn = true;
  }
  function showWarn() {
    if (!R || !R.warn || R.ended) return; R.warn = false;
    const d = document.createElement('div'); d.className = 'iwarn'; d.setAttribute('role', 'alertdialog');
    d.innerHTML = `<div class="paper"><b>⚠ ${t('テストのページを離れました')}</b><p>${t('記録しました。もう一度離れると、テストは終わり、違反になります。')}</p><button class="go" id="iwok">${t('テストにもどる')}</button></div>`;
    document.body.appendChild(d); document.getElementById('iwok').onclick = () => d.remove();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(blurT); awayHit(); } else showWarn(); });
  window.addEventListener('blur', () => { clearTimeout(blurT); if (isClosed(R)) blurT = setTimeout(() => { if (!document.hidden) { awayHit(); showWarn(); } }, 3000); });
  window.addEventListener('focus', () => clearTimeout(blurT));
  ['copy', 'cut', 'paste', 'contextmenu'].forEach(ev => document.addEventListener(ev, e => { if (isClosed(R) && !R.over) e.preventDefault(); }));
  function endForIntegrity() {
    document.querySelectorAll('.iwarn').forEach(x => x.remove()); S.live = null;
    const p = pack(), mode = R.mode, act = addViolation(p, mode, R.sj);
    if (mode === 'place') {
      const r = regOf(p);
      if (r.term) r.retook = today(); else integ(p).placeBlock = shiftDay(today(), 1);
      save(); R = null; return integEnded(p, act, true);
    }
    R.ok = 0; R.xp = 0; R.marks = R.qs.map(() => 'off'); R.miss = []; R.integ = act; R.over = true;
    finish();
  }
  function integNote(p, act, place) {
    const g = integ(p);
    return `<div class="inote"><p><b>⚠ ${t('学業上の誠実さの違反')}</b></p>
      <p>${t('テスト中にページを2回離れたため、テストは終わりました。この回は 0 点です。')}${place ? ' ' + (regOf(p).term ? t('受け直しはこれで使いました。') : t('編入試験は明日からまた受けられます。')) : ''}</p>
      <p>${act === 'warn' ? t('1回目の違反：成績表に警告が残ります。') : act === 'susp' ? t('2回目の違反：この科目は XF になり、{0} まで謹慎です（授業とテストは受けられません。復習はできます）。', esc(dShort(g.susp))) : t('3回目の違反：退学です。')}</p>
      <p>${t('責めるためではなく、次に進むための時間があります。回復相談（約10分）を受けてください。')}</p>
      <p class="small"><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p>${recBtn(p)}</div>`;
  }
  function integEnded(p, act, place) {
    view = 'home'; focus(false);
    app.innerHTML = `<section class="result">${integNote(p, act, place)}<div class="row"><button class="go" id="home">${t('ホームへ')}</button></div></section>`;
    document.getElementById('home').onclick = home; bindRec(); window.scrollTo(0, 0);
  }
  // 謹慎・退学のあいだ：授業とテストは受けられない（復習とラッシュはできる）。退学から180日で入学し直せる
  function integBlock(p) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const g = integ(p), back = g.dis ? shiftDay(g.dis, READMIT_DAYS) : '', canRe = g.dis && today() >= back && !needRec(p);
    app.innerHTML = `
      <section class="home">
        <div class="inote"><p><b>${g.dis ? t('退学') : g.placeBlock && today() < g.placeBlock && !regOf(p).term ? t('編入試験は明日から') : t('謹慎中')}</b></p>
          <p>${g.dis ? t('{0} に、学業上の誠実さの違反が3回になり、退学になりました。', esc(dShort(g.dis))) + ' ' + (canRe ? t('もう一度、新しく入学できます。前の記録は成績表に残ります。') : t('{0} から、新しく入学し直せます。', esc(dShort(back))))
            : g.placeBlock && today() < g.placeBlock && !regOf(p).term ? t(g.placeWhy === 'closed' ? 'テストの途中でページを閉じたため、編入試験は明日からまた受けられます。' : 'テスト中にページを2回離れたため、編入試験は明日からまた受けられます。')
            : today() >= g.susp ? t('謹慎の期間は終わりました。回復相談を終えると、授業とテストにもどれます。') : t('{0} まで、授業とテストは受けられません。復習はできます。', esc(dShort(g.susp)))}</p>
          <p class="small"><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p>${recBtn(p)}</div>
        <div class="row">${canRe ? `<button class="go" id="readmit">${t('もう一度入学する')}</button>` : ''}${!g.dis && reviewList().length ? `<button class="go" id="rev">${t('復習')}</button>` : ''}${g.dis ? '' : `<button class="go ghost" id="back">${t('ホームへ')}</button>`}</div>
      </section>`;
    const re = document.getElementById('readmit');
    if (re) re.onclick = () => {
      S.regPast = S.regPast || {}; S.regPast[p.id] = (S.regPast[p.id] || []).concat([{ reg: S.reg[p.id], left: g.dis }]);
      g.past = (g.past || []).concat([{ dis: g.dis, v: g.v }]); g.v = []; g.xf = {}; delete g.dis; delete g.susp;
      delete S.reg[p.id]; save(); home();
    };
    const rv = document.getElementById('rev'); if (rv) rv.onclick = startReview;
    const bk = document.getElementById('back'); if (bk) bk.onclick = home; bindRec();
    window.scrollTo(0, 0);
  }
  const blockedFor = (p, mode) => isUni(p) && !['review', 'rush'].includes(mode) && (dismissed(p) || suspended(p) || (mode === 'place' && !regOf(p).term && integ(p).placeBlock && today() < integ(p).placeBlock));
  /* 回復相談（Integrity recovery。2026-12-03 ひびき「不正には厳しく、でも回復相談など優しく、学生のための時間を」）。
     アメリカの大学の integrity education／restorative の考え方：責めずに、なぜ起きたかを振り返り、次の学び方を決め、短い講座と約束で終える。
     警告のあと：任意。終えて180日新しい違反がなければ、その警告は段階に数えない（成績表には残る）。謹慎・退学のあと：戻る前に必須。答えはこの端末だけ */
  const CLEAR_DAYS = 180, REC_KEY = 'towana-lang-recovery', REC_VOW = 'I will do my own work, and I will ask for help in the right way.';
  const needRec = p => integ(p).v.some(v => !v.rec);
  const REC_WHY = ['電話や用事で、離れるしかなかった', '点数が心配で、あせっていた', '答えをたしかめたくなった', '決まりをよく知らなかった', '疲れていた・急いでいた', 'ほかの理由'];
  const REC_HELP = ['休んだ元気な時にテストを受ける', 'テストの前に弱い目標を復習する', 'テストの前にスマホを消音にする', '一度にまとめずに、毎日少しずつ学ぶ', 'まちがっていると思う問いは、調べずにテストのあとで伝える', '始める前に少し休む'];
  const REC_QS = [
    { q: 'You are about to start a final exam. What should you do first?', a: 'Silence my phone and make sure I have time.', bad: ['Open a translator in another tab, just in case.', 'Ask a friend to stay online with me.'], why: 'A quiet start keeps you on the test page. Leaving once is only a warning, but it is better not to leave at all.' },
    { q: 'A friend offers to send you the answers to a final. What do you do?', a: 'Say no, and study together before the test.', bad: ['Take them but only check a few.', 'Take them because everyone does it.'], why: 'Using answers from someone else is a violation, even for one question. Studying together before the test is great.' },
    { q: 'In a class island ("own work"), can you ask an AI for the answer?', a: 'No. I use "Learn first" and the hints, and use AI in "AI OK" activities.', bad: ['Yes, if I am stuck.', 'Yes, if I change the words.'], why: 'Islands count for your grade, so they are your own work. AI is welcome in "AI OK" activities like the role-play.' },
    { q: 'You think a test question is wrong. What is the right way?', a: 'Finish the test honestly, then tell Genrai about the question afterward.', bad: ['Look it up during the test.', 'Leave the test and ask someone.'], why: 'People and AI both make mistakes. Questions can be fixed, and fair fixes help everyone.' }
  ];
  function recovery() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), g = integ(p), st = { step: 0, why: new Set(), help: new Set(), qi: 0, miss: false };
    const chips = (list, set, key) => `<div class="recchips">${list.map((x, i) => `<button class="fchip ${set.has(i) ? 'on' : ''}" data-${key}="${i}">${t(x)}</button>`).join('')}</div>`;
    const paint = () => {
      const s = st.step, q = REC_QS[st.qi];
      const body = s === 0 ? `<h1>${t('回復相談')}</h1>
          <p class="lead">${t('これは罰ではなく、あなたのための時間です。約10分。答えはこの端末にだけ残り、だれにも送られません。')}</p>
          <ol class="recsteps"><li>${t('何があったかをふり返る')}</li><li>${t('次の学び方を決める')}</li><li>${t('短い誠実さ講座（4問）')}</li><li>${t('約束を書き写す')}</li></ol>
          <p class="small">${g.v.some(v => v.act !== 'warn' && !v.rec) ? t('謹慎・退学のあとは、戻る前にこの相談を終えてください。') : t('警告のあとは任意です。終えて180日新しい違反がなければ、その警告は処分の段階に数えません。')}</p>`
        : s === 1 ? `<h1>${t('何があったか')}</h1><p class="lead">${t('あてはまるものを選んでください（いくつでも）。正直に選んでも、処分は重くなりません。')}</p>${chips(REC_WHY, st.why, 'w')}`
        : s === 2 ? `<h1>${t('次は、どうすれば？')}</h1><p class="lead">${t('ありがとう。まちがいは学びの一部です。大事なのは、次にどうするかです。助けになりそうなものを選んでください。')}</p>${chips(REC_HELP, st.help, 'h')}`
        : s === 3 ? `<h1>${t('誠実さ講座')} · ${st.qi + 1} / ${REC_QS.length}</h1><p class="lead">${esc(q.q)}</p>
          <div class="opts one">${(q.opts = q.opts || shuffle([q.a].concat(q.bad))).map((o, i) => `<button class="opt" data-o="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div>
          ${st.miss ? `<p class="small warn">${esc(q.why)} ${t('もう一度選んでください。')}</p>` : ''}`
        : s === 4 ? `<h1>${t('約束')}</h1><div class="pledgebox"><p class="ptext">${esc(REC_VOW)}</p>
            <label class="fld"><span>${t('上の文を、そのまま書き写してください')}</span><textarea id="vow" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea></label>
            <p class="small pmatch" id="pmatch" aria-live="polite"></p></div>`
        : `<h1>${t('おかえりなさい')}</h1><p class="lead">${t('回復相談を終えました。成績表に記録されます。')} ${suspended(p) ? t('{0} から、授業とテストにもどれます。それまでは復習ができます。', esc(dShort(g.susp))) : g.dis ? '' : t('授業とテストに、またもどれます。')}</p>
          ${st.help.size ? `<h2 class="group">${t('わたしの次の一歩')}</h2><ul class="recsteps">${[...st.help].map(i => `<li>${t(REC_HELP[i])}</li>`).join('')}</ul>` : ''}`;
      app.innerHTML = `<section class="admit letter recov"><div class="paper"><p class="dept">${t('現来書院')} · ${t('回復相談')}</p>${body}</div>
        <div class="row">${s === 5 ? `<button class="go big" id="recDone">${t('ホームへ')}</button>` : s === 3 ? '' : `<button class="go ghost" id="recBack">${s ? t('もどる') : t('あとで')}</button><button class="go big" id="recNext" ${s === 1 && !st.why.size ? 'disabled' : ''} ${s === 4 ? 'disabled' : ''}>${s === 4 ? t('署名する') : s === 0 ? t('始める') : t('次へ')}</button>`}</div></section>`;
      const $ = id => document.getElementById(id);
      app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const i = +b.dataset.w; st.why.has(i) ? st.why.delete(i) : st.why.add(i); paint(); });
      app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const i = +b.dataset.h; st.help.has(i) ? st.help.delete(i) : st.help.add(i); paint(); });
      app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (q.opts[+b.dataset.o] !== q.a) { st.miss = true; return paint(); }
        st.miss = false; st.qi++; if (st.qi >= REC_QS.length) st.step = 4; paint();
      });
      if ($('recBack')) $('recBack').onclick = () => { if (!s) return home(); st.step = s === 4 ? 2 : s - 1; st.qi = 0; paint(); };
      if ($('recNext')) $('recNext').onclick = () => {
        if (s === 4) {
          g.v.forEach(v => { if (!v.rec) v.rec = today(); });
          try { localStorage.setItem(REC_KEY, JSON.stringify({ d: today(), why: [...st.why].map(i => REC_WHY[i]), help: [...st.help].map(i => REC_HELP[i]) })); } catch (e) { /* なし */ }
          save(); tone([523, 659, 784], 0.12);
        }
        st.step = s + 1; paint();
      };
      if (s === 4) copyCheck($('vow'), $('pmatch'), REC_VOW, ok => { $('recNext').disabled = !ok; });
      if ($('recDone')) $('recDone').onclick = home;
      window.scrollTo(0, 0);
    };
    paint();
  }
  const recBtn = p => needRec(p) ? `<button class="go ghost recb" data-rec>🤝 ${t('回復相談を受ける')}</button>` : '';
  const bindRec = () => app.querySelectorAll('[data-rec]').forEach(b => b.onclick = recovery);
  // 成績表の「学業上の誠実さ」
  function integTr(p) {
    const g = integ(p), rows = (g.past || []).flatMap(x => x.v.concat([{ d: x.dis, act: 'dis', mode: '' }])).concat(g.v);
    if (!rows.length) return '';
    const what = v => (v.mode === 'place' || v.mode === 'adm' ? t('編入試験') : v.mode === 'xfer' ? t('B2 チェック（任意）') : v.sj && infoOf(p, v.sj) ? esc(infoOf(p, v.sj).code) + ' · ' + (v.mode === 'cbe' ? t('試験で単位') : t('期末試験')) : '');
    const act = v => v.act === 'warn' ? t('警告') : v.act === 'susp' ? t('XF・謹慎 {0} 日', SUSP_DAYS) : t('退学');
    return `<h2 class="group">${t('学業上の誠実さ')}</h2><table class="tr grades">${rows.map(v => `<tr><td class="code">${esc(dShort(v.d))}</td><th>${what(v) || '—'}</th><td>${act(v)}${v.rec ? ' · ' + t('回復相談 済') : ''}</td></tr>`).join('')}</table>`;
  }
  // 間隔をあけた復習（ライトナー方式）：正解するたびに次の復習までの日数がのびる。まちがえたら今日もう一度
  const GAP = [0, 1, 2, 4, 7, 15, 30, 60, 120];   // 30日の先も 60・120日へ（長めの間隔は遅れたテストで強い：Cepeda ほか 2008）
  const isDue = it => { const st = S.items[it.k]; return !!(st && st.last && shiftDay(st.last, GAP[Math.min(st.box, GAP.length - 1)]) <= today()); };
  // まちがい直しがある講か・途中のまちがい直し（js/retry.js。2026-12-23）
  const fixOn = u => !!(window.TW_RT && window.TW_RT.on(twApi(), u));
  const fixOf = u => (window.TW_RT && S.rt && S.rt[S.lang + '|' + u.id] && window.TW_RT.of(twApi(), u)) || null;
  // まちがえた問いだけをもう一度（x＝{ ks: 問いのキー, r: 何回目か }）。問いが見つからない時（版が変わった時など）は、講をはじめから
  function startFix(u, x) {
    window.TW_RT.load(u.id).then(() => { const rq = window.TW_RT.qs(twApi(), x); if (rq.length) begin({ mode: 'unit', unit: u, qs: rq, retry: true, rr: x.r || 0 }); else startUnit(u.id, true); });
  }
  function reviewList() {
    return itemsOf(pack()).filter(it => it.kind !== 'c' && isDue(it))
      .sort((a, b) => b.star - a.star || stat(a).box - stat(b).box || stat(b).w - stat(a).w);
  }

  function startUnit(id, noRt) {
    if (brkGate()) return;
    if (needSign(pack())) return signScreen(() => startUnit(id));   // 2回目からの授業は、入学の署名のあと
    if (!noRt) { const f = unitById(id), x = f && fixOf(f.u); if (x) return startFix(f.u, x); }   // まちがい直しの途中で閉じた講は、残りの問いから（js/retry.js）
    const { u, g } = unitById(id), all = itemsOf(pack());
    S.cont = { u: id, d: today() };   // つづきから（contUnit）
    const pool = all.filter(it => it.unit === id);
    // はじめて会う語は、問題の前に「見て・聞いて・知る」カードで紹介してから（2026-12-02 ひびき）。よく使う語から、1回に NEW_MAX まで
    const fresh = pool.filter(isNewIt).sort((a, b) => b.star - a.star).slice(0, NEW_MAX);
    if (fresh.length && pool.filter(isNewIt).length > fresh.length) { S.nw = S.nw || {}; S.nw[S.lang + '|' + id] = 1; }   // 1回で紹介しきれない島に印
    let qs;
    if (u.kind === 'story') {
      // 3回まわす（聞くだけ → 読みながら → まねして言う）→ 英語で内容の問い → 会話の語を3つ
      qs = pool.filter(it => it.kind === 'c').map(it => Object.assign(makeQ(it), { passage: null, storyQ: true })).concat(shuffle(weightedPick(pool.filter(it => it.kind === 'w'), 3)).map(it => makeQ(it)));
      return begin({ mode: 'unit', unit: u, qs, story: u, pass: 1 });
    }
    if (u.kind === 'read') {
      // 先に本文を読む → 英語で内容の問い → 本文の語を3つ
      qs = pool.filter(it => it.kind === 'c').map(it => makeQ(it)).concat(shuffle(weightedPick(pool.filter(it => it.kind === 'w'), 3)).map(it => makeQ(it)));
      return begin({ mode: 'unit', unit: u, qs, passage: u });
    }
    if (u.kind === 'spell' && pack().find !== false) {
      const okS = pool.filter(it => !isNewIt(it) || fresh.includes(it));
      qs = fresh.concat(weightedPick(okS.filter(it => !fresh.includes(it)), Math.max(0, ROUND - 3 - fresh.length))).map(it => makeQ(it)).concat(weightedPick(all.filter(it => it.kind === 'e'), 2).map(it => makeQ(it)));
    } else {
      // 1つの島が10語より少なくても10問にする（2回目は別の形で出る）
      // まぜる練習：ほかの島で復習の日が来た語を2つまぜる
      // 同じテーマのほかの島で会った語・文をまぜる（語がくり返し出る：らせん型カリキュラム）
      const mixIn = [];   // 授業のテストは、その回で学んだことだけ（2026-12-04 ひびき「学習した以外の復習も出るけど、それはなくしてほしい。復習は別でやれるように」）。復習はホームの Review から
      // 新しい語の割合（2026-12-04 ひびき「学習していない内容はバランスあるレートで」→「授業の中の新しい語の割合」）：
      // 1回に紹介する新しい語は最大 NEW_MAX。紹介していない新しい語は問わない（次の回へ）。新しい語はそれぞれ1回は出し、残りは前に会った語で
      const newOnes = fresh.map(f => f), seenP = pool.filter(it => !isNewIt(it));
      const picked = newOnes.slice(0, ROUND - 1).concat(weightedPick(seenP, Math.max(0, ROUND - 1 - newOnes.length)));
      while (picked.length < ROUND - 1) picked.push(pick(newOnes.length ? newOnes : seenP.length ? seenP : pool));
      const hr = hardRate(); qs = picked.map(it => makeQ(it, Math.random() < hr));
    }
    qs = shuffle(qs);
    // 最後はボス：この島の仲間でまちがえた★★★、なければこの島のいちばん大事な語を難しい形で
    const kinds = new Set(pool.map(it => it.kind));
    const weak = reviewList().filter(it => it.unit === id && kinds.has(it.kind));
    const okP = pool.filter(it => !isNewIt(it) || fresh.includes(it));   // ボスも、紹介した語か前に会った語から
    const boss = weak[0] || weightedPick(okP.filter(it => it.star === 3), 1)[0] || pick(okP.length ? okP : pool);
    qs.push(Object.assign(makeQ(boss, true), { boss: true }));
    // 文法の島は、毎回まずルールのカード（例文で見る → すぐ使う）
    const rule = u.rule ? [{ kind: 'rule', u, say: u.rule.map(l => l.replace(/\*/g, '').replace(/[^\x20-\x7E]/g, ' ')).join(' ') }] : null;
    begin({ mode: 'unit', unit: u, qs, intro: rule || (fresh.length ? fresh : null), scene: u.scene || null });
  }
  // 段階の認定テスト（飛び級）：その段階の全部の島から15問。80% 以上で段階の単位をまとめて認定
  function startTest(levelId) {
    const lv = curriculum(pack()).find(l => l.id === levelId);
    const ids = new Set(lv.subjects.flatMap(sj => (sj.units || []).map(u => u.id)));
    const pool = itemsOf(pack()).filter(it => ids.has(it.unit));
    if (!pool.length) return;
    const qs = shuffle(weightedPick(pool, 15)).map(it => makeQ(it, Math.random() < 0.4));
    begin({ mode: 'test', level: lv, qs });
  }
  /* ---------- 大学のしくみ（英語学科）：アメリカ式の学期・科目選択・単位・学位（2026-12-02 ひびき） ----------
     学期は 秋・春。term 1＝1年秋 … 8＝4年春。学期ごとに 18 単位（6科目）まで申請。申請していない科目に受かっても「単位外」（記録だけ）。
     申請した科目がすべて合格すると学期が終わる。学年暦の最終日を過ぎても区切る（autoEnd。途中の科目は次の学期へ続く。期限は科目ごと＝runOf、2026-12-30。「学期を終える」ボタンは 2026-12-06 になくした）。
     4学期のあと：準学士（60）がそろえば取得して3年へ（アメリカの制度：出口のテストなし）。そろわなければ「2年 延長学期」で続ける。
     B2 チェック（もとの編入学テスト）はメニューから任意で。落ちたら弱い分野を表で見せ、その分野の語を復習に入れる。 */
  const SHOW_LV = false;
  const SHOW_MORE = false;   // ホームはシンプルに：時間割・4本の柱・テーマ・ストーリーのカードは出さない（2026-12-03 ひびき）   // ゲームのレベル・XP・連鎖・クエストは画面に出さない（計算と記録はそのまま。2026-12-03 ひびき）
  /* 科目の単位は 2・3・4・6 のどれか（2026-12-06 ひびき「講座の単位を２，３，４，６に設定できる。１単位は毎週１時間勉強する量が目安」）。CR_OK。
     1単位＝毎週1時間の学習が目安（時間は目安だけ。合否は学習目標で決まる＝能力基準のまま）。科目の中身の量に合わせて data の credits を選ぶ。ふつうは 3。
     受講の上限は韓国の大学と同じ形（2026-12-06 ひびき「韓国のようにしよ」）：ふつう MAX_CR 18、成績優秀なら HONOR_CR 21。目安は 15〜18（CR_GUIDE）。
     成績優秀（deanOf）＝前の学期（終えた学期のうち、いちばん新しい学期）に HONOR_MIN 12 単位以上の成績がつき、GPA が HONOR_GPA 3.5 以上（4.0 満点）で F がない。
     入学して最初の学期は前の学期がないので対象外。条件は現来の仮の数字（コーディネーターの案。ひびきに見せてある） */
  const CR_OK = [2, 3, 4, 6], CR_GUIDE = [15, 18], HONOR_CR = 21, HONOR_GPA = 3.5, HONOR_MIN = 12;
  /* 1学期は6科目まで（2026-12-11 ひびき「科目の追加を６つまでに制限。これはUIから表示されるきれいな個数が６つであるため」）：
     マイ学習の1画面にきれいに並ぶのが6行。単位外もマイ学習に1行ずつ並ぶので、単位と単位外を合わせて6。単位の上限（18・成績優秀 21）はそのまま、両方を守る。
     前から7つ以上ある登録は消さない（外すのは自由、足すのは6より少なくなってから） */
  const MAX_COURSES = 6;
  /* 履修済みの科目は6科目にも単位の上限にも数えない（2026-12-23 ひびき「受講する科目は修了した科目を除き、６科目を勉強できる」）：
     1つ終えたら、学期の途中でも1つ足せる。liveIds＝いま学んでいる科目だけ。学位に要る学期の数（termsNeed）は変わらない */
  const finished = (p, id) => { const x = infoOf(p, id); return !!x && (subjectDone(p, x.sj) || hasCr(p, x.sj) || lateF(p, id)); };
  const lateF = (p, id) => { const r = regOf(p); return !!r.term && ((r.fails || {})[r.term] || []).includes(id); };   // 今学期、その科目の期限（runOf）を過ぎて F になった。取り直しは次の学期から
  const liveIds = (p, ids) => (ids || []).filter(id => !finished(p, id));
  const MAX_CR = 18, STD_CR = 15, FT_CR = 12, XFER_WAIT = 3, ADD_DROP = 14, CBE_MAX = 15;   // 追加・取り消し期間（2週）と、試験で単位の上限（2026-12-03 ひびき：アメリカの方針どおり）   // アメリカの制度：期限どおり 15、フルタイムの最低 12、18 まで。1単位＝自習もふくめ15時間（週1時間）（2026-12-02 ひびき）
  const CATS = { req: '専攻必須', maj: '専攻選択', gen: '教養', min: '副専攻' };   // 副専攻＝Minor。どの区分にも入らない単位は総単位にだけ数える
  const SKILLS = { vocab: '語彙', sent: '文', read: '読む', listen: '聞く' };
  const LETTERS = [[93, 'A', 4], [90, 'A-', 3.7], [87, 'B+', 3.3], [83, 'B', 3], [80, 'B-', 2.7]];
  const isUni = p => !!(p && p.levels && p.degrees);
  const semNo = l => +String(l.id).replace(/\D/g, '') || 1;
  const yearOf = l => Math.ceil(semNo(l) / 2);
  /* 科目の分け方（2026-12-05 ひびき「B1とかC1とかは言語分類なので、非言語科目は別の分類にする。基本1～4年とシンプルに分類する」）：
     言語の学科（英語）は CEFR（A1〜C1）、それ以外の学科（教養・心理・哲学・AI・韓国学・日本学・中国語圏）は 1〜4年。中のしくみ（x.lv）はそのまま、見せ方だけ */
  // 言語の科目にも学年をつける（ひびき「その学年にはそのレベルを勉強するようにカリキュラムができているって意味で」）：「1年 · A1」
  const lvLab = (p, x) => langDept(p) ? t('{0}年', yearOf(x.l)) + ' · ' + x.lv : t('{0}年', yearOf(x.l));
  const yrsOf = xs => { const ys = [...new Set(xs.map(x => yearOf(x.l)))].sort(); return ys.length > 1 ? t('{0}〜{1}年', ys[0], ys[ys.length - 1]) : t('{0}年', ys[0]); };
  const degOf = (p, id) => p.degrees.find(d => d.id === id);
  function sjInfo(p) {   // 科目の一覧（学期・番号つき）。番号：1年秋 101〜、1年春 111〜、2年秋 201〜…。教養は GEN、むずかしい専攻は H
    if (p._sj) return p._sj;
    const out = [];
    // 番号は英語レベルで（2026-12-03 ひびき「学年より英語レベルで分ける」）：100番台＝A1・A2、200＝B1、300＝B2、400＝C1 以上。同じ帯の中は順に
    const band = { A1: 100, A2: 100, B1: 200, 'B1+': 200, B2: 300, 'B2+': 300 }, seen = {};   // 6段階（2026-12-04 ひびき）：B1+・B2+ は同じ帯
    curriculum(p).forEach(l => l.subjects.forEach(sj => {
      const lv = sj.cefr || l.cefr || 'C1', b = band[lv] || 400; if (!sj.code) seen[b] = (seen[b] || 0) + 1;   // 自分の番号がある科目（第二外国語・バラエティ）は、ほかの番号をずらさない
      out.push({ sj, l, lv, code: edCode(p, sj) || sj.code || ((sj.cat === 'gen' ? 'GEN ' : 'ENG ') + (b + seen[b]) + (sj.hard ? 'H' : '')) });   // 第二外国語は SPA 101 など自分の番号。番号のない科目はもうない（2026-12-12 にデータへ書いた）。新しい科目には必ず code を書く
    }));
    return (p._sj = out);
  }
  /* 科目コードも版ごと（2026-12-12 ひびき「科目コードに関するルールを決めよう」→「決める・1月版で直す」）：data/ed/ の TW_ED[科目][版].code があれば、
     その学生の版（受け始めた版、なければ今月の版）のコードを出す。中の id は変えないので記録はそのまま。決まりは METHOD.md「科目コードの決まり」 */
  function edCode(p, sj) {
    const E = sj && (window.TW_ED || {})[sj.id]; if (!E) return '';
    let e = ''; try { e = edTook(p, sj.id) || edFor(sj, today().slice(0, 7)); } catch (_) { e = ''; }
    return edVal(E, e).code || '';
  }
  const infoOf = (p, id) => sjInfo(p).find(x => x.sj.id === id);
  /* 科目の版（2026-12-05 ひびき「同じ科目でも、年度と学期によって内容は改善される」「講座の内容は毎月修正または変更される、変更されないこともある」）
     版＝月（'2027-01' → 2027年1月版）。内容を変えるのは月の区切りで、変えない月もある。誤字・バグの直しはいつでも（版は変えない）。
     内容を変えたら、その科目の sj.ed を新しい月にする（なければ ED0）。学生が申請した時の版を r.eds[科目] に残し、シラバスと成績表に出す。
     途中で版が変わっても、取った点・単位・成績はそのまま。
     学ぶ版（2026-12-05 ひびき「学生が学習する講座は科目選択した日が属する月のものである」）：科目選択した日の月の版に固定し、学期の途中で新しい版が出ても、その学生は申請した月の版のまま終える。
     そのために、内容を変える前の版を data/ed/<科目>-<版>.js に残す：window.TW_ED[科目][版] = { units, ja: { 講: LA_JA の形 }, fmt: { 講: LA_FMT の形 } }（index.html に足す）。
     変えてよいもの（2026-12-05 ひびき「わかった」）：学習目標（sj.goals）と合格基準（80%）は版が変わっても固定。月ごとに変えるのは例・話・データ・説明・問題の入れかえだけ。だから古い版にも goals は持たせない。（2026-12-12 ひびきのカード「目標の言い方も上げる」から：95%にするため、目標の言い方だけは次の版で上げてよい。目標の数・講・種類は同じ。前の版の学生には前の目標（edq.js TW_EDG → 写しの sjp.goals → edSjp）。）
     新しい版（sj.ed）は前もって入れておける。その月になるまでに申請した人には、前の版が出る */
  const ED0 = '2026-12';
  const edOf = sj => (sj && sj.ed) || ED0;
  const edList = sj => [edOf(sj)].concat(Object.keys(((window.TW_ED || {})[sj.id]) || {})).filter((e, i, a) => a.indexOf(e) === i).sort();
  const edFor = (sj, month) => { const es = edList(sj), ok = es.filter(e => e <= month); return ok.length ? ok[ok.length - 1] : es[0]; };   // その月に出ていた版
  // 学生が申請した版が今の版とちがい、古い版のデータがあるときは、その科目の講と訳を古い版に入れかえる（目標は固定なので入れかえない。この端末のこの学生だけ）
  // 前の版の講の形にもどす：null は「前の版にはなかった」なので消す（2026-12-12、次の版で講の形を足した科目のため）
  const edFmt = fm => { const F = window.LA_FMT = window.LA_FMT || {}; Object.entries(fm).forEach(([k, v]) => { if (v) F[k] = v; else delete F[k]; }); };
  const edSjp = (sj, old) => Object.entries(old.sjp || {}).forEach(([k, v]) => { if (v == null) delete sj[k]; else sj[k] = v; });   // 版ごとの科目の値（期末の数 finN など。TW_EDS）
  // 前の版の講（写し）は、教養などの科目の「語の説明なし」の印がない（写したのが印をつける前）。入れかえた時につけなおす（2026-12-13）
  const edGl = sj => { if (NOGL.has(sj.id)) (sj.units || []).forEach(u => { u.noGloss = true; }); };
  function edApply(p) {
    const r = p && S.reg && S.reg[p.id]; if (!r || !r.eds) return;
    Object.entries(r.eds).forEach(([id, e]) => {
      const old = ((window.TW_ED || {})[id] || {})[e]; if (!old) return;
      Object.values(PACKS).forEach(pk => (pk.levels || []).forEach(l => (l.subjects || []).forEach(sj => {
        if (!sj || sj.id !== id || sj._ed === e || edOf(sj) === e) return;
        if (old.units) sj.units = old.units; sj._ed = e; edSjp(sj, old); edGl(sj);
      })));
      if (old.ja) Object.assign(window.LA_JA = window.LA_JA || {}, old.ja);
      if (old.fmt) edFmt(old.fmt);
      Object.values(PACKS).forEach(pk => { delete pk._sj; });
    });
  }
  /* 新しい版を先に学ぶ（2026-12-19 ひびき「教養学入門の勉強をしている。学習経験を向上してほしい」→ カード「新しい版に切りかえる」）。
     申請した月の版のまま終えるのが基本。そのうえで、用意ずみの新しい版（data/ed/<科目>-YYYY-MM.js。まだその月でなくても）を、本人が科目のページで選べる。
     r.pre[科目] = 選ぶ前の版（もどす時に使う）、r.eds[科目] = 選んだ版。この端末の localStorage towana-pre に写し、load.js がその版までのファイルを読む。
     講は同じ id なので、合格した講・点・単位はそのまま。もどすと前の版の問いにもどる */
  const edFiles = id => { const tp = document.getElementById('tw-js'); if (!tp || !id) return []; const re = new RegExp('^data/ed/' + id + '(?:-[a-z]+)?-(\\d{4}-\\d{2})\\.js(?:\\?|$)'); return [...tp.content.querySelectorAll('script')].map(x => (re.exec(x.getAttribute('src') || '') || [])[1]).filter(Boolean); };
  const edNewest = id => edFiles(id).sort().pop() || '';
  const preMap = () => { const m = {}; Object.values(S.reg || {}).forEach(r => Object.keys((r && r.pre) || {}).forEach(id => { if (r.eds && r.eds[id]) m[id] = r.eds[id]; })); return m; };
  function edPreMark() {   // towana-pre を記録に合わせる。選んだ版のファイルをまだ読んでいない（ほかの端末で選んだ）時は、1回だけ読みなおす
    const m = preMap(), js = JSON.stringify(m); let was = '{}';
    try { was = localStorage.getItem('towana-pre') || '{}'; if (js !== was) localStorage.setItem('towana-pre', js); } catch (_) { return; }
    const lack = Object.entries(m).some(([id, e]) => Object.values(PACKS).some(pk => (pk.levels || []).some(l => (l.subjects || []).some(sj => sj && sj.id === id && sj.units && edOf(sj) < e))));
    let tried = ''; try { tried = sessionStorage.getItem('towana-pre-rl') || ''; } catch (_) { tried = js; }
    if (lack && tried !== js) { try { sessionStorage.setItem('towana-pre-rl', js); } catch (_) { return; } location.reload(); }
  }
  function edPreSet(p, id, on) {   // 新しい版にする（on）／前の版にもどす。読みなおして、その版のファイルを読む
    const r = regOf(p); r.eds = r.eds || {}; r.pre = r.pre || {};
    if (on) { const nw = edNewest(id); if (!nw) return; if (!r.pre[id]) r.pre[id] = r.eds[id] || ED0; r.eds[id] = nw; }
    else if (r.pre[id]) { r.eds[id] = r.pre[id]; delete r.pre[id]; }
    regTouch(r); save(); edPreMark(); location.reload();
  }
  /* まだ出ていない版（sj.ed が今月より先。例：12月に入れた2027年1月版）は、科目を申請していない人にも見せない（2026-12-06）。
     起動の時に、その月に出ている版（TW_ED の古い版）に入れかえる。申請した人は、このあと edApply が申請した月の版にそろえる。 */
  function edHideFuture() {
    const month = today().slice(0, 7), pm = preMap();
    Object.values(PACKS).forEach(pk => (pk.levels || []).forEach(l => (l.subjects || []).forEach(sj => {
      if (!sj || !sj.units || sj._ed || edOf(sj) <= month || pm[sj.id]) return;   // 新しい版を先に選んだ科目は、そのまま（edPreSet）
      const e = edFor(sj, month), old = ((window.TW_ED || {})[sj.id] || {})[e]; if (!old || !old.units) return;
      sj.units = old.units; sj._ed = e; edSjp(sj, old); edGl(sj);
      if (old.ja) Object.assign(window.LA_JA = window.LA_JA || {}, old.ja);
      if (old.fmt) edFmt(old.fmt);
      delete pk._sj;
    })));
  }
  const edName = e => { const [y, m] = String(e).split('-').map(Number); return uiLang() === 'ja' ? `${y}年${m}月版` : `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y} edition`; };
  const edTook = (p, id) => ((regOf(p) || {}).eds || {})[id];
  function edSync(p) {
    if (!p || !isUni(p)) return; const r = regOf(p); if (!r || !r.terms) return;
    r.eds = r.eds || {};
    const month = today().slice(0, 7); let added = false;
    Object.values(r.terms).forEach(ids => (ids || []).forEach(id => { if (!r.eds[id]) { const x = infoOf(p, id); if (x) { r.eds[id] = edFor(x.sj, month); added = true; } } }));
    if (added) edApply(p);
    sinceSync(p, r); runSync(p, r); exmSync(p);
  }
  /* ---------- 学習データと講ごとの免除（2026-12-12 ひびき「科目を免除されることはできるが、メインとしては講義の章単位で免除ができるようにしよ」→ カード「この設計で作る」） ----------
     学習データ：講ごとに、学んだか・最後に答えた日・答えた回数・いま覚えている度合い（%）。新しい記録は足さず、いまある S.items（問いごとの復習の箱と日）・S.units・S.passOn から出す。
     忘れ方：問いごとに、復習の間隔 GAP[箱]（1→2→4→…→120日）を「覚えている強さ」にして、R = 1 / (1 + 経過日数 / (9 × 強さ))（FSRS の形。次の復習の日でちょうど 90%）。
       最後にまちがえた問い（箱 0）は 0。講の R＝その講の答えたことのある問いの平均。KEEP（80%、合格ラインと同じ）以上＝覚えている。
     講の対応：同じ講は、版が変わっても同じ id（学習目標も同じ）なので、そのまま同じ内容。別の科目が同じ内容を持つ講は、データの u.same か window.TW_SAME['科目の学科|講'] に ['学科|講', …] を書く。
     判定（その学期に登録した科目。r.since[科目] = { t: 学期, d: その学期の始めの日 }）：
       その学期に合格した講 → ふつう（took）／前に学んで、いまも覚えている（80%以上）→ 免除（keep → S.exm に残し、その学期のあいだは変わらない）／
       前に学んだが、うすれた → 確認テスト（その講の問い、80% で免除）か、講を受け直す（chk）／学んでいない → 受ける（take）。
     期末試験はいつも受ける（成績と単位は期末で決まる）。全部の講が免除なら期末だけ。科目ごとの免除は、いまの「試験で単位」（cbe）。
     この仕組みより前からの登録（r.since がまだなかった時の科目）は今までどおり（d: '0'）。前に取った点・単位・成績は変えない */
  const KEEP = 0.8, CHK_MAX = 4, CHK_Q = 5;   // 確認テストは4講まで（1講5問・約10分）
  const itemR = (st, d) => { if (!st || !st.last) return null; if (!st.box) return 0; const s = GAP[Math.min(st.box, GAP.length - 1)] || 1; return 1 / (1 + Math.max(0, dayDiff(st.last, d)) / (9 * s)); };
  function unitItems(pid, uid) {
    const p = PACKS[pid]; if (!p) return [];
    const all = itemsOf(p); if (p._iuOf !== all) { p._iu = {}; p._iuOf = all; all.forEach(it => (p._iu[it.unit] = p._iu[it.unit] || []).push(it)); }
    return p._iu[uid] || [];
  }
  // 講の学習データ。d の日に覚えている度合い（答えた問いがなければ r は null）
  function knowU(pid, uid, d) {
    d = d || today(); const k = pid + '|' + uid; let n = 0, sum = 0, cnt = 0, last = '';
    unitItems(pid, uid).forEach(it => { const st = S.items[it.k]; if (!st || !st.last) return; n++; sum += itemR(st, d); cnt += (st.r || 0) + (st.w || 0); if (st.last > last) last = st.last; });
    return { k, n, r: n ? sum / n : null, cnt, last: last || null, pass: (S.units[k] || 0) >= 2, on: (S.passOn || {})[k] || null };
  }
  const sameOf = (p, u) => [].concat(u.same || [], ((window.TW_SAME || {})[p.id + '|' + u.id]) || []).map(x => String(x).includes('|') ? String(x).split('|') : [p.id, String(x)]).filter(([pid, uid]) => PACKS[pid] && !(pid === p.id && uid === u.id));
  // 科目を登録した学期と、その学期の始めの日。r.since がまだない時（この仕組みより前）に登録していた科目は d: '0'（今までどおり）
  function sinceSync(p, r) {
    const cur = ((r.terms || {})[r.term] || []).concat((r.audit || {})[r.term] || []);
    if (!r.since) { r.since = {}; cur.forEach(id => { r.since[id] = { t: r.term, d: '0' }; }); return; }
    const d0 = (r.dates || {})[r.term] ? r.dates[r.term].s : termSpan(today()).s;
    // 途中で外した科目（r.run[id].off）を、あとの学期でまた足した時は、前の始めの日のまま：終えた講は、やり直しにしない（2026-12-30）
    cur.forEach(id => { const s = r.since[id]; if (!s || s.t !== r.term) r.since[id] = { t: r.term, d: s && ((r.run || {})[id] || {}).off ? s.d : d0 }; });
  }
  // 講の状態：null（今までどおり）・took（この学期に合格）・ex（免除ずみ）・keep（覚えている → 免除に）・chk（うすれた → 確認テストか受け直し）・take（受ける）
  function lecSt(p, sj, u) {
    const r = regOf(p), s = (r.since || {})[sj.id], k = p.id + '|' + u.id, ex = (S.exm || {})[k];
    if (!s || s.d === '0' || s.t !== r.term) return ex && ex.sj === sj.id ? { st: 'ex', r: ex.r / 100, by: ex.by } : null;
    if (ex && ex.sj === sj.id && ex.d >= s.d) return { st: 'ex', r: ex.r / 100, by: ex.by };
    const lp = (S.lp || {})[k] || (S.passOn || {})[k];
    if (lp && lp >= s.d && passedBase(p.id, u)) return { st: 'took' };
    const src = [];
    if ((S.units[k] || 0) >= 2) src.push(knowU(p.id, u.id));
    sameOf(p, u).forEach(([pid, uid]) => { const x = knowU(pid, uid); if (x.pass || x.n) src.push(x); });
    if (!src.length) return { st: 'take' };
    const b = src.reduce((a, x) => ((x.r || 0) > (a.r || 0) ? x : a));
    return { st: (b.r || 0) >= KEEP ? 'keep' : 'chk', r: b.r || 0, src: b.k, last: b.last };
  }
  // 今学期の科目の講を見て、覚えている講を免除に（S.exm）。EXST を作りなおす（passed が使う）
  function exmSync(p) {
    Object.keys(EXST).forEach(k => { delete EXST[k]; });
    if (!p || !isUni(p)) return; const r = regOf(p); if (!r.since) { if (r.term) { sinceSync(p, r); save(); } return; }   // はじめて：いまの登録は今までどおりの印（d: '0'）
    if ((r.closed || {})[r.term]) return;
    let ch = false;
    ((r.terms || {})[r.term] || []).concat((r.audit || {})[r.term] || []).forEach(id => {
      const x = infoOf(p, id); if (!x || doneRec(p, x.sj)) return;
      (x.sj.units || []).forEach(u => {
        const st = lecSt(p, x.sj, u), k = p.id + '|' + u.id; if (!st) return;
        if (st.st === 'keep') { S.exm = S.exm || {}; S.exm[k] = { d: today(), sj: x.sj.id, r: Math.round(st.r * 100), by: 'keep', src: st.src }; ch = true; EXST[k] = 1; }
        else if (st.st === 'ex') EXST[k] = 1;
        else if (st.st === 'chk') EXST[k] = 0;
      });
    });
    if (ch) save();
  }
  const chkUnits = (p, sj) => (sj.units || []).filter(u => { const s = lecSt(p, sj, u); return s && s.st === 'chk'; });
  // 確認テスト：うすれた講（4講まで）の問いを1講5問ずつ。講ごとに 80% で免除。答えは復習の記録にも入る（覚えている期間がのびる）
  function startChk(id) {
    const p = pack(), x = infoOf(p, id); if (!x) return home();
    const us = chkUnits(p, x.sj).slice(0, CHK_MAX); if (!us.length) return courseScreen(id);
    const qs = us.flatMap(u => { const its = unitItems(p.id, u.id).filter(it => it.kind !== 'e'), cs = its.filter(it => it.kind === 'c' && !it.ord && !it.fx);
      return (cs.length ? shuffle(cs).slice(0, CHK_Q) : weightedPick(its, CHK_Q)).map(it => it.kind === 'c' ? readQ(p, it) : makeQ(it)); });
    if (!qs.length) return courseScreen(id);
    begin({ mode: 'chk', sj: x.sj, us, qs });
  }
  const LVS = ['A1', 'A2', 'B1', 'B1+', 'B2', 'B2+', 'C1', 'C2'];
  // 各レベルでできること（CEFR を短く。data の cando）
  const candoHtml = (p, v, head) => { const c = (p.cando || {})[v]; return c ? `<div class="cando">${head ? `<b>${head}</b>` : ''}<ul>${c.map(([ja, en]) => `<li>${esc(uiLang() === 'ja' ? ja : en)}</li>`).join('')}</ul></div>` : ''; };
  function regOf(p) {
    S.reg = S.reg || {};
    let r = S.reg[p.id];
    if (!r) {
      r = S.reg[p.id] = { term: 0, terms: {}, closed: {}, granted: [], fails: {}, tl: {}, deg: {} };
      const g = (S.grade || {})[p.id];   // 前の形（学年だけ）からの引っ越し：それまでに受かった科目は「これまでの記録」として単位に
      if (g && isUni(p)) {
        r.term = (g - 1) * 2 + 1; r.granted = curriculum(p).filter(l => yearOf(l) < g && !(g >= 3 && l.cefr === 'B2')).map(l => l.id);
        r.terms['0'] = sjInfo(p).filter(x => !r.granted.includes(x.l.id) && subjectDone(p, x.sj)).map(x => x.sj.id); r.closed['0'] = true;
        if (g >= 3) r.xfer = { ok: today(), entry: true };
      }
    }
    if (r.plan && ('major' in r.plan || 'minor' in r.plan)) { const { major, minor, d, ...rest } = r.plan; r.mplan = r.mplan || { major, minor, d }; r.plan = Array.isArray(rest.days) ? rest : { days: [1, 3, 5], cue: '夜ごはんのあと', time: '', min: 15 }; }   // 2026-12-06 PR 590 で希望専攻を週の予定と同じ r.plan に入れてしまった：r.mplan へ移し、週の予定を戻す
    return r;
  }
  /* 本人が登録を変えた時刻（2026-12-11 ひびき「とわな大学、科目変更したのに戻る」）：
     科目選択の確定・単位外の切りかえ・専攻・週の予定・目標など、本人が変えた時だけ r.at に今の時刻を書く。
     ほかの端末と合わせる時（LANG_STATE.merge）は、同じ学期なら r.at の新しいほうを残す。
     ひらいた時の自動の手直し（引っ越し・おすすめ6科目の仮登録など）では書かない（古い端末の登録が「新しい」にならないように） */
  const regTouch = r => { if (r) r.at = Date.now(); };
  function phase(p) {
    const r = regOf(p); if (!r.term) return 'new';
    const d = r.deg || {}; if (d.ba) return 'grad';
    if (stageNo(r) > 4 && !d.aa && !(r.xfer && r.xfer.entry)) return 'ext';   // アメリカの制度：準学士がそろえば3年へ（出口のテストなし。B2 チェックはメニューから任意で）
    return 'study';
  }
  /* やり直し（2026-12-04 ひびき「目指すのは4年で B2。ちょっと難しかったら、もうちょっとやり直し勉強してもいい雰囲気・仕組みを」）：
     学期の終わりに「同じレベルをもう1学期」を選べる。r.rep＝やり直した学期の数。学期の数（r.term）は進むが、学ぶ段階は r.term − r.rep */
  const stageNo = r => Math.max(1, (r.term || 1) - (r.rep || 0));
  const curSem = p => phase(p) === 'ext' ? 4 : Math.min(stageNo(regOf(p)), 8);
  /* 週のテーマ（2026-12-02 ひびき「つながったカリキュラム」）：学期の科目が同じテーマと語を共有する。level.weeks [{ theme, icon, units }]。
     いまのテーマ＝申請した科目の島がまだ残っている最初のテーマ（カレンダーではなく進み具合で） */
  const lvNow = p => curriculum(p).find(l => semNo(l) === curSem(p));
  function themeUnitsOf(p, uid) { const lv = lvNow(p), w = lv && (lv.weeks || []).find(w => w.units.includes(uid)); return w ? w.units : []; }
  function themeNow(p) {
    const lv = lvNow(p), r = regOf(p); if (!lv || !lv.weeks) return null;
    const reg = new Set(r.terms[r.term] || []), mine = u => { const sj = subjectOf(p, u); return sj && reg.has(sj.id); };
    const ws = lv.weeks.map((w, i) => { const us = w.units.map(id => (unitById(id) || {}).u).filter(u => u && mine(u)); return { w, i, us, left: us.filter(u => !passed(p.id, u)) }; }).filter(x => x.us.length);
    const now = ws.find(x => x.left.length); return now ? Object.assign(now, { n: ws.length, k: ws.indexOf(now) + 1 }) : null;
  }
  const tlCode = p => { const r = regOf(p); return phase(p) === 'ext' ? 'ext2' : r.term > 8 ? 'ext4' : 'S' + r.term; };
  const tlName = (p, c) => c === '0' ? t('これまでの記録') : c === 'ext2' ? t('2年 延長学期') : c === 'ext4' ? t('4年 延長学期') : nm(curriculum(p).find(l => l.id === c) || { title: c });
  /* 学期（2026-12-06 ひびき「季節による学期は、実際に学生ならその日程になるので、それを認識したうえで、オンライン勉強のスケジュールを作れるように助ける。
     お仕事されている方なら、それには違うものなので、学期は受講した日が属する学期からその次の学期までを基本とする」→ アメリカの大学のクォーター制（スタンフォード型）に「それにしてみよ」）：
     秋 9/22〜12/12 · 冬 1/5〜3/20 · 春 3/30〜6/12 · 夏 6/22〜8/22。あいだは休み。
     今学期＝申請した日が入るクォーター（休みの間なら次のクォーター）から、その次のクォーターの終わりまで（例：12月6日に申請 → 秋〜冬、3月20日まで）
     表示は1つ（2026-12-20 ひびき「学期表示を秋学期、冬学期など１つにする。また、受講する科目は、１学期は自動延長できる。これは、秋学期の期末に受講するなど、受講する期間に関係なく勉強できるようにするため」）：
     学期の名前は申請したクォーターだけ（n＝「秋学期」）。
     学期は成績表の区切りだけ（2026-12-30）：週と期限は科目ごと（下の r.run）。e（次のクォーターの終わり）を過ぎると学期を区切り、学んでいる途中の科目は次の学期へそのまま続く（autoEnd） */
  const QTR = [['冬', '01-05', '03-20'], ['春', '03-30', '06-12'], ['夏', '06-22', '08-22'], ['秋', '09-22', '12-12']];
  const qtrsAround = d => { const y = +d.slice(0, 4), out = []; for (let yy = y - 1; yy <= y + 1; yy++) QTR.forEach(([n, a, b]) => out.push({ n, s: yy + '-' + a, e: yy + '-' + b })); return out; };
  function termSpan(s0) {
    const qs = qtrsAround(s0), i = qs.findIndex(q => q.e >= s0), q = qs[i], nx = qs[i + 1];   // q：s0 が入るか、休みなら次のクォーター
    return { s: s0 > q.s ? s0 : q.s, e: nx.e, n: t('{0}学期', t(q.n)) };
  }
  /* 週と期限は科目ごと（2026-12-30 ひびき「科目追加したら、追加時点から1週目など周目をまわすようにするのはどう？」→「そうしよ」）：
     r.run[科目] = { s: 足した日, off: 外した日（学んでいる間はない）, x: 前の決まりの期限（移した科目だけ）, at: 足した・外した時刻 }。
     週は月〜日にそろえる（科目ごとに締め切りの曜日がちがわないように）。足した日の週が1週目。木〜日に足した時は、次の日曜までを1週目に（足してすぐ遅れないように）。
     RUN_W 15週（14講＋期末）＋ 余裕 RUN_SPARE 4週（案）。そこで終わらない科目だけ F。外している間は週も期限も止まり、また足すと続きの週から */
  const RUN_W = 15, RUN_SPARE = 4;
  const runMon = d => { const m = weekStart(d); return dayDiff(m, d) >= 3 ? shiftDay(m, 7) : m; };   // 1週目を数える月曜
  function runOf(r, id) {
    const o = (r.run || {})[id]; if (!o || o.off) return null;
    const m = runMon(o.s), k = Math.max(1, Math.floor(dayDiff(m, today()) / 7) + 1), due = shiftDay(m, RUN_W * 7 - 1), e = shiftDay(due, RUN_SPARE * 7), end = o.x && o.x > e ? o.x : e;
    return { w: Math.min(RUN_W, k), n: RUN_W, s: o.s, due, end, spare: k > RUN_W, over: today() > end };
  }
  const runTo = (L, w) => w <= 0 ? 0 : w >= RUN_W ? L : Math.min(L, Math.ceil(L * w / (RUN_W - 1)));   // w 週目の終わりまでに合格していたい講の数（最後の週は期末）
  // いまの登録に r.run を合わせる：足した科目は1週目から、外した科目は止め、また足した科目は続きの週から
  function runSync(p, r) {
    const n = r && r.term; if (!n || (r.closed || {})[n]) return false;
    const cur = [...new Set(((r.terms || {})[n] || []).concat((r.audit || {})[n] || []))], d = termDates(r), old = !r.run && !!d && d.s < today(), now = Date.now();
    let ch = !r.run; r.run = r.run || {};
    cur.forEach(id => {
      const o = r.run[id], x = infoOf(p, id); if (!x || (!o && (subjectDone(p, x.sj) || lateF(p, id)))) return;
      if (!o) {   // この仕組みより前からの科目（old）は足した日が分からない：今学期にはじめて合格した日から、まだなら今日から。期限は前より早くしない
        const ds = old ? (x.sj.units || []).map(u => (S.passOn || {})[p.id + '|' + u.id]).filter(v => v && v >= d.s).sort() : [];
        r.run[id] = old ? { s: ds[0] || today(), x: d.e, at: 0 } : { s: today(), at: now }; ch = true;
      } else if (o.off) { const k = dayDiff(weekStart(o.off), weekStart(today())); o.s = shiftDay(o.s, k); if (o.x) o.x = shiftDay(o.x, k); delete o.off; o.at = now; ch = true; }
    });
    Object.keys(r.run).forEach(id => { const o = r.run[id]; if (!cur.includes(id) && !o.off) { o.off = today(); o.at = now; ch = true; } });
    return ch;
  }
  // ほかの端末と合わせる：足した・外した時刻の新しいほう。同じなら（移した科目）早い日
  const runMerge = (a, b) => { const o = {}; Object.keys(a || {}).forEach(id => { const x = a[id], y = (b || {})[id]; o[id] = y && ((y.at || 0) > (x.at || 0) || ((y.at || 0) === (x.at || 0) && y.s < x.s)) ? y : x; }); return o; };
  const runNote = () => t('週は科目ごとに、足した週を1週目として数えます。15週で終わる目安で、期限はそのあと {0} 週。', RUN_SPARE);
  const termDates = r => { const d = (r.dates || {})[r.term]; if (d) { const sp = termSpan(d.s); if (d.e !== sp.e || d.s !== sp.s) { d.s = sp.s; d.e = sp.e; } } return d; };   // 前の決まりの記録も、クォーターに合わせる
  function termName(p) {
    const ph = phase(p), r = regOf(p), d = r && r.term ? termDates(r) : null;
    if (d && (ph === 'study' || ph === 'ext')) return t('{0}年', Math.min(4, Math.ceil(curSem(p) / 2))) + ' ' + termSpan(d.s).n;
    return ph === 'new' ? t('入学前') : ph === 'grad' ? t('卒業') : ph === 'xfer' ? t('準学士 · 編入学テスト待ち') : tlName(p, tlCode(p));
  }
  /* 成績は期末試験を終えてから（2026-12-06 ひびき「成績は期末試験を完了したら確認できる。その前までは確認できないように」）。
     期末のある科目は、期末を受けて科目を終えるまで成績（文字）を出さない。成績の表では「期末のあと」 */
  function letterOf(p, sj) {
    if (!subjectDone(p, sj)) return null;
    if (sj.goals && !doneRec(p, sj) && !((finOf(p, sj) || {}).best != null)) return null;
    const avg = coursePct(p, sj) || 80;
    return LETTERS.find(x => avg >= x[0]) || LETTERS[LETTERS.length - 1];
  }
  // 試験で単位（Credit by Exam）
  const cbeOk = (p, id) => !!(((regOf(p).cbe || {})[id]) || {}).ok;
  const cbeCr = p => Object.keys(regOf(p).cbe || {}).filter(id => cbeOk(p, id)).reduce((a, id) => a + (infoOf(p, id) ? infoOf(p, id).sj.credits : 0), 0);
  function canCbe(p, sj) {
    const r = regOf(p), st = sjState(p, sj), f = finOf(p, sj);
    return isUni(p) && r.term > 0 && !crHold(sj) && !!sj.goals && !sj.soon && !goneFor(p, sj) && ['', 'IP'].includes(st) && !(r.cbe || {})[sj.id] && !failsOf(p, sj.id) && !(f && f.tries) && cbeCr(p) + sj.credits <= CBE_MAX;
  }
  // 編入試験の受け直し：入学したあと1回だけ。次の日から、最初の学期の追加・取り消し期間（2週）のうち。上がれば上の学年へ、下がっても今の学年のまま
  const yrOf = r => r.yr || (r.granted.length ? Math.max(...r.granted.map(id => yearOf(curriculum(pack()).find(l => l.id === id) || { id }))) + 1 : 1);
  function retestState(p) {
    const r = regOf(p);
    if (!isUni(p) || p.noPlace || !r.term || r.retook || Object.keys(r.closed).length) return '';
    const s0 = ((r.dates || {})[r.term] || {}).s || r.enrolled || today();
    if (today() > shiftDay(s0, ADD_DROP)) return '';
    return r.placed && r.placed >= today() ? 'wait' : 'ok';
  }
  // 科目の状態：T 認定 / C 単位 / IP 申請中 / A 単位外（受かったが申請していない）/ F / ''（まだ）
  /* 単位の条件：14講以上（2026-12-10 ひびき「１科目は１４章以上の講義をもって単位取得の認定条件となる」「１４章未満の講義は単位取得にならない」）。
     現来の科目の単位（C）と試験での認定（CBE）にだけ使う。編入の認定・ほかの大学の成績の読み込みは、ほかの大学の科目なので別 */
  function crFull(sj) { return (sj.units || []).length >= 14; }   // READY_N と同じ数
  /* 単位は準備中（2026-12-23 ひびき「今はまだ、どの科目も単位付与にできない」、カード「前の単位も準備中にする」）：学ぶ量が 1単位＝15時間 にとどいた科目だけ、データに sj.cert = true をつける（いまは0科目）。
     cert のない科目は、終えても（C）試験で認定しても（CBE の T）単位の合計・区分・学位に数えず、準備中（earned().H）に数える。成績の文字・GPA・履修済みの記録（S.done・r.terms）は変えない。cert をつければ、前に終えた分もそのまま単位にもどる。
     編入の認定（granted）・ほかの大学の成績の読み込み（xcr・xext）は、ほかの大学の単位なので今までどおり */
  const crHold = sj => !sj.cert;
  const crHeld = (p, sj) => { const r = regOf(p), x = infoOf(p, sj.id); return crHold(sj) && !(x && r.granted.includes(x.l.id)) && !(r.xcr || {})[sj.id] && ['T', 'C'].includes(sjState(p, sj)); };
  const crCnt = (p, sj) => hasCr(p, sj) && !crHeld(p, sj);   // 単位として数える
  const heldNote = () => `<p class="small crhold">${t('いまは、どの科目も単位を「準備中」にしています。学ぶ量が 1単位＝15時間 にとどいた科目から、単位として数えます。成績と学習の記録は、すべて残っています。')}</p>`;
  function sjState(p, sj) {
    const r = regOf(p), x = infoOf(p, sj.id);
    if (x && r.granted.includes(x.l.id)) return 'T';
    if ((cbeOk(p, sj.id) && crFull(sj)) || (r.xcr || {})[sj.id]) return 'T';   // 試験で単位・ほかの大学の成績の読み込み
    const reg = Object.keys(r.terms).filter(k => r.terms[k].includes(sj.id)), done = subjectDone(p, sj);
    if (reg.length && done) return crFull(sj) ? 'C' : 'A';   // 14講に足りない科目は、終えても単位外
    if (reg.length && lateF(p, sj.id)) return 'F';
    if (reg.some(k => +k === r.term && !r.closed[k])) return 'IP';
    if ((r.inc || {})[sj.id]) return 'I';
    if (done) return 'A';
    return reg.length ? 'F' : '';
  }
  // 優等（ラテン語の称号）は初回の成績で：summa 3.9・magna 3.7・cum laude 3.5
  function firstGpa(p) {
    let gp = 0, cr = 0;
    sjInfo(p).forEach(({ sj }) => {
      if (!sj.goals) return; const f = finOf(p, sj), fails = failsOf(p, sj.id);
      if (fails) { cr += sj.credits; return; }
      if (f && f.first != null) { const L = LETTERS.find(x => f.first >= x[0]); gp += (L ? L[2] : 0) * sj.credits; cr += sj.credits; }
    });
    return cr ? gp / cr : null;
  }
  const honorOf = g => g >= 3.9 ? 'Summa cum laude' : g >= 3.7 ? 'Magna cum laude' : g >= 3.5 ? 'Cum laude' : '';
  /* 編入の認定単位（2026-12-06 ひびき「編入生のとき、必要な取得単位はすくないのが普通よね」）：入学前の学期（r.granted）1つにつき 15 単位まで
     （2年編入 30・3年編入 60。アメリカの大学の編入と同じくらい）。その学期の科目をすべて足すと多すぎるので、上限をこえた分は 教養 → 専攻選択 → 副専攻 → 専攻必須 の順に数えない。
     在学要件：学位の単位の 1/4（準学士 15・学士 30）は、現来で取る（認定でない単位） */
  /* → アメリカ式に（2026-12-06 ひびき「それを適用。２年なら30単位、３年なら、６０単位を読み込む」「４年編入は普通ないでしょ」）：学期ごとの15単位はやめた。
     編入の認定は学年で 2年編入 30・3年編入 60（grantCap、最大 60。ほかの大学で4年だった人も3年編入）。
     入学後の成績の読み込みと合わせても、現来書院で最低 resNeed（学士 30）を修得する（xferMax = 総単位 − resNeed。画面には 90 を出さない） */
  const grantCap = r => r.yr ? Math.min(60, Math.max(0, (r.yr - 1) * 30)) : Math.min(60, (r.granted || []).length * 15);
  const resNeed = d => Math.ceil(d.total / 4);
  const xferMax = d => d.total - resNeed(d);
  const ownCr = e => e.total - (e.G || 0) - (e.X || 0);
  /* 認定した単位に、その成績をとった大学の名前をつける（2026-12-06 ひびき「その成績の大学名をつける」）：
     編入の認定（r.granted）は前の大学（出願書の「前の大学の名前」→ r.prevSchool。あとから学籍で書ける）、ほかの大学の成績の読み込みは v.school、試験で認定（CBE）は「現来書院（試験）」 */
  const prevSchool = p => { const r = regOf(p); return r.prevSchool || (S.apl && S.apl.dept === p.id && S.apl.kind && S.apl.kind !== 'new' && S.apl.school) || ''; };   // 現来で取った単位（編入の認定・ほかの大学の成績の認定をのぞく）
  /* 大学（UNI）では、教養必修の7科目（GEN7）は区分「教養」に数える（2026-12-08。前は HUM 100・LA 101・LA 105・STA 110・PHI 101 が「専攻必須」で、教養30単位に入らなかった） */
  const catOf = (sj, p = pack()) => p && p.id === UNI && gen7Of(sj) ? 'gen' : sj.cat;
  function earned(p) {
    const o = { req: 0, maj: 0, gen: 0, min: 0, total: 0, H: 0, T: 0, G: 0, X: 0, gp: 0, gcr: 0, gpa: null }, r = regOf(p), gc = { req: 0, maj: 0, gen: 0, min: 0 }, xc = { req: 0, maj: 0, gen: 0, min: 0 };
    sjInfo(p).forEach(({ sj, l }) => {
      const st = sjState(p, sj), c = sj.credits, k = catOf(sj, p);
      if (crHeld(p, sj)) o.H += c;
      else if (st === 'T' || st === 'C') { o[k] += c; o.total += c; if (st === 'T') o.T += c; if (st === 'T' && (r.granted || []).includes(l.id)) { o.G += c; gc[k] = (gc[k] || 0) + c; } else if (st === 'T' && (r.xcr || {})[sj.id]) { o.X += c; xc[k] = (xc[k] || 0) + c; } }
      if (st === 'C' && letterOf(p, sj)) { o.gp += letterOf(p, sj)[2] * c; o.gcr += c; }
      if (st === 'F' || (integ(p).xf || {})[sj.id]) o.gcr += c;   // XF は取り直しても GPA に 0 が残る
    });
    let xe = 0; Object.values(r.xext || {}).forEach(v => { o.total += v.cr; o.T += v.cr; o.X += v.cr; xe += v.cr; });   // 現来に同じ科目がない、ほかの大学の科目：認定して総単位にだけ数える
    if (o.gcr) o.gpa = o.gp / o.gcr;
    let over = o.G - grantCap(r);
    for (const k of ['gen', 'maj', 'min', 'req']) { if (over <= 0) break; const cut = Math.min(over, gc[k] || 0); o[k] -= cut; gc[k] -= cut; o.total -= cut; o.T -= cut; o.G -= cut; over -= cut; }
    const dx = (p.degrees || [])[(p.degrees || []).length - 1];   // 編入＋読み込みは合わせて xferMax まで（こえた分は、区分に入らない単位 → 教養 → 専攻選択 → 副専攻 → 専攻必須 の順に数えない）
    let overX = dx ? o.G + o.X - xferMax(dx) : 0;
    if (overX > 0) { const cut = Math.min(overX, xe); o.total -= cut; o.T -= cut; o.X -= cut; overX -= cut; }
    for (const k of ['gen', 'maj', 'min', 'req']) { if (overX <= 0) break; const cut = Math.min(overX, xc[k] || 0); o[k] -= cut; o.total -= cut; o.T -= cut; o.X -= cut; overX -= cut; }
    /* 編入の認定は先に教養に充てる（2026-12-06 ひびき「まずはそれに上げて」教養 30）：前の大学の単位は、学士の教養が埋まるまで教養として数え、残りは元の区分に */
    const dg = (p.degrees || [])[(p.degrees || []).length - 1];
    let move = dg ? Math.max(0, dg.gen - o.gen) : 0;
    for (const k of ['maj', 'min', 'req']) { if (move <= 0) break; const mv = Math.min(move, gc[k] || 0); o[k] -= mv; gc[k] -= mv; o.gen += mv; move -= mv; }
    return o;
  }
  // 学位の必修科目（コア）と教養の分野。準備中しかないものは条件から外す
  const coreOf = (p, d) => subIds(p, d.core || []).map(id => infoOf(p, id)).filter(x => x && !x.sj.soon);   // 閉講の科目は代わりの科目に（reqSub）
  const areasOf = (p, d) => (d.areas || []).filter(a => sjInfo(p).some(x => x.sj.area === a && !x.sj.soon));
  const hasCr = (p, sj) => ['T', 'C'].includes(sjState(p, sj));
  function termGpaOf(p, k) {   // その学期の成績の単位・GPA・F があるか（成績表と同じ数え方）
    const r = regOf(p), ids = ((r && r.terms) || {})[k] || []; let cr = 0, pts = 0, f = false;
    ids.forEach(id => { const x = infoOf(p, id); if (!x) return; const st = ((r.fails || {})[k] || []).includes(id) ? 'F' : sjState(p, x.sj), L = letterOf(p, x.sj), c = x.sj.credits || 0;
      if (st === 'F') { f = true; cr += c; } else if (st === 'C' && L) { cr += c; pts += L[2] * c; } });
    return { cr, gpa: cr ? pts / cr : null, f };
  }
  function deanOf(p) {
    if (!p || !isUni(p)) return null; const r = regOf(p); if (!r || !r.terms) return null;
    const prev = Object.keys(r.terms).map(Number).filter(k => k < r.term && (r.closed || {})[k]).sort((a, b) => b - a)[0]; if (!prev) return null;
    const g = termGpaOf(p, prev); return g.cr >= HONOR_MIN && !g.f && g.gpa != null && g.gpa >= HONOR_GPA ? Object.assign({ k: prev }, g) : null;
  }
  const maxCr = p => deanOf(p) ? HONOR_CR : MAX_CR;
  const crHours = c => t('週 約{0}時間', c);   // 1単位＝毎週1時間の目安
  const areaDone = (p, a) => sjInfo(p).some(x => x.sj.area === a && hasCr(p, x.sj));
  /* 7つの学び（2026-12-06 ひびき「それでしよう」：中世の自由七科の現代版。教養必修＝7分野から1科目ずつ、のこりは教養選択）。
     科目の欄 ga（教養学科の LAS 科目はファイルに書く。前からある科目は GA_DEF）。その分野の科目なら、専攻の科目でも分野を満たす（アメリカの分野必修と同じ）。
     科目がまだない分野は、科目ができるまで条件に入れない。教養学科の学生には、7分野は教養必修ではなく専攻必修（ひびき「教養学科では…専攻必須」：majorsOf の LAS の met に入れる） */
  const SEVEN = [['lang', '言葉'], ['logic', '論理'], ['num', '数'], ['nat', '自然'], ['soc', '人間と社会'], ['cul', '文化と歴史'], ['eth', '倫理']];
  const GA_DEF = { la105: 'lang', lin110: 'lang', la101: 'logic', la110: 'logic', sta110: 'num', dat210: 'num', sci101: 'nat', bio110: 'nat', phy210: 'nat', env201: 'nat', hum100: 'soc', psy101: 'soc', eco101: 'soc', soc110: 'soc', hum230: 'soc', his101: 'cul', lit110: 'cul', ant110: 'cul', art201: 'cul', mus210: 'cul', rel210: 'cul', phi101: 'eth', phi115: 'eth', eth201: 'eth' };
  const gaOf = sj => (sj && (sj.ga || GA_DEF[sj.id])) || '';
  const gaNm = a => (SEVEN.find(x => x[0] === a) || ['', ''])[1];
  /* 教養必修を7科目に固定（2026-12-08 ひびき「教養科目の中で統合を行う。科目数を減らし、本当に大事なものだけを残す。他のものは教養選択として選べるようにする」→ カード「7科目を固定（21単位）」）：
     7つの分野は残し、分野ごとに決めた1科目だけが教養必修（GEN7）。ほかの教養科目（分野の欄 ga がある科目も）は、すべて教養選択（9単位）。
     教養学科の学生も同じ7科目をとる（前の「教養学科は7つの学びを専攻必修で」はやめ、教養学科は自由七科 LIB7 を専攻必修でとる）。科目が14講そろうまでは、その分野は条件に入れない */
  /* 2026-12-12 ひびき「人間学入門の科目を分解したい」→ カード「4科目に分ける」：HUM 100 人間学入門は HUM 110・120・130・140 の4科目に分け、
     「人間と社会」の教養必修は PSY 101 心理学入門へ。HUM 100 は 2027-01 から新しく登録できない（sj.endEd）。HUM 100 を一度でも登録した学生は、
     そのまま HUM 100 で必修を満たす（GEN7_ALT。版の決まり：いまの学生は今のまま） */
  const GEN7 = { lang: 'la105', logic: 'la101', num: 'sta110', nat: 'sci101', soc: 'psy101', cul: 'his101', eth: 'phi101' };
  const GEN7_ALT = { soc: ['hum100'] };
  const gen7Of = sj => sj ? Object.keys(GEN7).find(a => GEN7[a] === sj.id || (GEN7_ALT[a] || []).includes(sj.id)) || '' : '';
  const everReg = (p, id) => { const r = (S.reg || {})[p.id], x = infoOf(p, id); return !!r && (Object.values(r.terms || {}).some(v => (v || []).includes(id)) || (!!x && hasCr(p, x.sj))); };   // 学籍を作らずに見る
  const gen7Id = (p, a) => (GEN7_ALT[a] || []).find(id => infoOf(p, id) && everReg(p, id) && reqSub(p, id) === id) || reqSub(p, GEN7[a]);   // 前の必修科目を登録したことがあり、まだ終えられる（単位がある・閉講前・今学期とっている）なら、そちら
  const sevenOf = p => p && p.id === UNI ? SEVEN.map(x => x[0]).filter(a => { const x = infoOf(p, gen7Id(p, a)); return x && !notReady(x.sj); }) : [];
  const sevenDone = (p, a) => [GEN7[a], reqSub(p, GEN7[a])].concat(GEN7_ALT[a] || []).some(id => { const x = infoOf(p, id); return !!x && hasCr(p, x.sj); });
  const sevenGot = p => sevenOf(p).filter(a => sevenDone(p, a)).length;
  /* 卒業要件の学期数（2026-12-03 ひびき「新入生基準8学期の登録」「編入生はそれなりに」）：入った学期から d.after までの学期数。
     学士は 1年入学 8・2年 6・3年 4、準学士は 1年 4・2年 2。科目を登録して終えた学期だけ数える */
  const entryTerm = r => r.yr ? (r.yr - 1) * 2 + 1 : Math.max(1, Math.min(...Object.keys(r.terms || {}).map(Number).filter(k => k > 0).concat([r.term || 1])));
  const termsNeed = (r, d) => Math.max(0, d.after - entryTerm(r) + 1);
  const termsDone = r => Object.keys(r.closed || {}).filter(k => +k >= entryTerm(r) && (r.terms[k] || []).length).length;
  const termsOk = (p, d) => { const r = regOf(p); return termsDone(r) >= termsNeed(r, d); };
  /* 大学（UNI）の学士は、卒業要件ページどおり 総単位・教養・7つの学び・コア科目・在学・学期だけ（2026-12-06 バグ直し）：
     la の degrees の req 54 / maj 12 は、教養学部が1つの学科だったころの名残で、準備中の科目まで要るので、だれも卒業できなかった。専攻は満たせば学位に書く（満たさなければ自由専攻） */
  const uniBA = (p, d) => p && p.id === UNI && d.total >= 120;
  const degreeMet = (d, e, p = pack()) => (uniBA(p, d) || e.req >= d.req && e.maj >= d.maj) && e.gen >= d.gen && e.min >= (d.min || 0) && e.total >= d.total && ownCr(e) >= resNeed(d)
    && coreOf(p, d).every(x => hasCr(p, x.sj)) && areasOf(p, d).every(a => areaDone(p, a)) && (d.total < 120 || sevenGot(p) >= sevenOf(p).length);
  function skillOfSj(sj) { const k = new Set((sj.units || []).map(u => u.kind)); return k.has('story') ? 'listen' : k.has('read') ? 'read' : k.has('spell') || k.has('grammar') ? 'sent' : 'vocab'; }
  const weakOf = sk => Object.keys(sk || {}).filter(k => sk[k][1] && sk[k][0] / sk[k][1] < 0.8);
  // 科目選択のおすすめ6科目：必須が先（今の学期 → 前の学期の残り → 次の学期）、のこりを選択科目で。F は取り直しを先に。テストで弱い分野の科目を少し上に
  /* 単語と意味だけの科目（島がすべて vocab）は、全部の語に例文がそろうまで開かない（2026-12-04 ひびき「単語と意味だけの講座は非アクティブにする。例文や使い方をわかるように改善して」）。
     いまの学期にもう申請している人は、そのまま続けられる（外すこともできる） */
  const wordOnlyThin = (p, sj) => /^en/.test(p.tts || '') && !sj.tts && (sj.units || []).length && sj.units.every(u => u.kind === 'vocab') && sj.units.some(u => u.words.some(w => !hasExs(w[0])));
  /* C1 の科目は、B2 の必修がそろってから（2026-12-04 ひびき「すべてのC1を受講した学生からはずす。B2にかえる」）。B2 は語・読む・聞く・文法の土台 */
  const b2Done = p => sjInfo(p).filter(x => (x.lv === 'B2' || x.lv === 'B2+') && x.sj.cat === 'req' && !x.sj.soon && !wordOnlyThin(p, x.sj)).every(x => ['T', 'C'].includes(sjState(p, x.sj)));
  const c1Locked = (p, x) => ['C1', 'C2'].includes(x.lv) && !p.noPlace && !b2Done(p);
  /* 14講そろうまで準備中（2026-12-06 ひびき「講座は14講とテストが用意されるまでは準備中または非表示にして」）。
     講（どの講にも小テストがつく）が READY_N に足りない科目は、科目選択に出さず、学科・大学のページでは「準備中」。いまの学期にもう取っている人は続けられる */
  const READY_N = 14;
  const notReady = sj => !!sj.soon || (sj.units || []).length < READY_N;
  /* 閉講（2026-12-12 ひびき「科目を閉講するとき、まずは非表示および受講不可にするけど、以前の記録からは確認できるべき。関連してはアメリカルールに従おう」）。
     データ：sj.endEd = 'YYYY-MM'（その月から閉講）、sj.sub = [科目]（要件の代わりの科目。アメリカの course substitution）。くわしくは METHOD.md「閉講の決まり」。
     ① 科目選択・すべての科目・学部と学科・学問の地図・おすすめから消える（記録がある学生の「すべての科目」には 閉講 の印で残る）
     ② 新しく登録できない（取り直し・試験で単位・他大学の読み込みも）。閉講の時に今学期とっている学生と I（未完了）の学生は、そのまま終えられる（teach-out）
     ③ 成績・成績証明書・科目のページ・受けた版のシラバスは、いつまでも見られる（番号と名前は受けた時のまま）
     ④ 要件（コア科目・教養必修・自由七科）に入っていて、単位がなく終えられない学生には、sub の科目が代わりになる */
  const endedNow = sj => !!sj && !!sj.endEd && today().slice(0, 7) >= sj.endEd;
  const regNoMk = p => (S.reg || {})[p.id];   // 学籍を作らずに見る
  const hasRec = (p, id) => { const r = regNoMk(p); return everReg(p, id) || (!!r && Object.values(r.audit || {}).some(v => (v || []).includes(id))); };
  const teachOut = (p, id) => { const r = regNoMk(p); if (!r || !r.term) return false; const n = r.term;
    return (!(r.closed || {})[n] && [(r.terms || {})[n], (r.audit || {})[n]].some(v => (v || []).includes(id))) || !!(r.inc || {})[id]; };
  const goneFor = (p, sj) => endedNow(sj) && !teachOut(p, sj.id);   // 閉講して、この学生はもう単位をとれない
  const hideSj = (p, sj) => endedNow(sj) && !hasRec(p, sj.id);   // 閉講して、記録もない：一覧に出さない
  const ymName = e => { const [y, m] = String(e).split('-').map(Number); return uiLang() === 'ja' ? `${y}年${m}月` : `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`; };
  const closedTag = sj => endedNow(sj) ? ` <span class="tag ended" title="${esc(t('{0}に閉講', ymName(sj.endEd)))}">${t('閉講')}</span>` : '';
  /* 閉講の科目のお知らせ（シラバス・科目のページ）：いつ閉じたか・この学生ができること・要件の代わり */
  function endedBox(p, sj) {
    if (!endedNow(sj)) return '';
    const subs = (sj.sub || []).map(id => infoOf(p, id)).filter(Boolean), go = teachOut(p, sj.id), got = hasCr(p, sj);
    return `<div class="endbox" role="note"><b>${t('この科目は {0} に閉講しました', ymName(sj.endEd))}</b>
      <p>${got ? t(crHold(sj) ? '記録はそのまま。成績・成績証明書・受けた版のシラバスは、いつでもここで見られます。' : '単位はそのまま。成績・成績証明書・受けた版のシラバスは、いつでもここで見られます。') : go ? t(crHold(sj) ? 'いま受けている学期のうちは、最後まで受けられます。新しく登録・取り直しはできません。' : 'いま受けている学期のうちは、最後まで受けて単位をとれます。新しく登録・取り直しはできません。') : t('新しく登録・取り直しはできません。前の記録・成績・シラバスは、このまま見られます。')}</p>
      ${subs.length && !got ? `<p class="small">${t('必修やコア科目に入っていた時は、代わりの科目で満たせます：')}${subs.map(x => `<button class="linkb" data-syl="${esc(x.sj.id)}">${esc(x.code)} ${esc(nm(x.sj))}</button>`).join('、')}</p>` : ''}</div>`;
  }
  function reqSub(p, id, dep = 0) {   // 要件の科目 → この学生がとる科目（閉講して終えられないなら代わりの科目）
    const x = infoOf(p, id); if (!x || dep > 4 || !endedNow(x.sj) || hasCr(p, x.sj) || teachOut(p, id)) return id;
    const s = (x.sj.sub || []).find(k => infoOf(p, k)); return s ? reqSub(p, s, dep + 1) : id;
  }
  const subIds = (p, ids) => [...new Set(ids.map(id => reqSub(p, id)))];
  function regChoices(p) { const r = regOf(p), now = r.terms[r.term] || []; return sjInfo(p).filter(x => !x.sj.soon && x.sj.units && !(notReady(x.sj) && !now.includes(x.sj.id)) && !(endedNow(x.sj) && !teachOut(p, x.sj.id)) && !(wordOnlyThin(p, x.sj) && !now.includes(x.sj.id)) && !(c1Locked(p, x) && !now.includes(x.sj.id)) && !['T', 'C', 'A'].includes(sjState(p, x.sj)) && failsOf(p, x.sj.id) <= RETAKES); }
  /* 学科をなくして1つに：英語以外の学科の記録を、教養（la）の記録へ写す（一度だけ。元の記録は消さない）。
     講の点・合格日・最初の点・回数・最高点・復習の語・期末と練習テスト。申請は、教養に入学していなければ学科の申請をそのまま写し、
     入学していれば今学期の科目を足す（18 単位をこえる分は単位外）。いまの学科が英語以外なら、教養へ切りかえる */
  function unifyDepts() {
    if (!PACKS[UNI]) return;   // 記録の写しは毎回（同じ結果になる。クラウドから古い学科の記録が来ても写る）。申請の写しは一度だけ
    const others = CDEPTS.filter(id => id !== UNI);
    const copy = (o, mode) => { if (!o) return; Object.keys(o).forEach(k => { const i = k.indexOf('|'); if (i < 0 || !others.includes(k.slice(0, i))) return;
      const k2 = UNI + k.slice(i), v = o[k];
      if (o[k2] == null) o[k2] = v; else if (mode === 'max') o[k2] = Math.max(o[k2], v); else if (mode === 'min' && v < o[k2]) o[k2] = v; }); };
    copy(S.units, 'max'); copy(S.best, 'max'); copy(S.passOn, 'min'); copy(S.first); copy(S.ntry); copy(S.items); copy(S.fin); copy(S.prac); copy(S.pre); copy(S.wr);
    S.reg = S.reg || {};
    if (!S.uni1) others.forEach(id => {
      const r = S.reg[id]; if (!r || !r.term) return;
      const u = S.reg[UNI];
      if (!u || !u.term) { S.reg[UNI] = JSON.parse(JSON.stringify(r)); return; }
      const mine = (r.terms || {})[r.term] || [], cur = u.terms[u.term] = u.terms[u.term] || [], au = (u.audit = u.audit || {})[u.term] = u.audit[u.term] || [];
      let cr = cur.reduce((a, sid) => a + ((infoOf(PACKS[UNI], sid) || { sj: { credits: 3 } }).sj.credits), 0);
      mine.forEach(sid => { if (!infoOf(PACKS[UNI], sid) || cur.includes(sid) || au.includes(sid)) return; const c = infoOf(PACKS[UNI], sid).sj.credits; if (cr + c <= MAX_CR) { cur.push(sid); cr += c; } else au.push(sid); });
    });
    if (others.includes(S.lang) || (S.lang !== 'en' && S.reg[UNI] && S.reg[UNI].term && !(S.reg[S.lang] && S.reg[S.lang].term))) S.lang = UNI;
    if (S.apl && others.includes(S.apl.dept)) S.apl.dept = UNI;
    if (!S.uni1) S.uni1 = today(); save();
  }
  /* いま C1 の科目を取っている学生：一度だけ、C1 を外して B2 の科目にかえる。3年から入った人の B2 の認定も外す（進みの記録は消さない。あとで C1 を取る時にそのまま使える） */
  function c1ToB2() {
    Object.keys(S.reg || {}).forEach(id => {
      const p = PACKS[id], r = S.reg[id]; if (!p || !isUni(p) || p.noPlace || !r.term || r.b2fix) return;
      r.b2fix = today();
      const b2 = curriculum(p).filter(l => l.cefr === 'B2').map(l => l.id);
      if ((r.yr >= 3 || (r.xfer && r.xfer.entry)) && b2.some(x => r.granted.includes(x))) r.granted = r.granted.filter(x => !b2.includes(x));
      const n = r.term; if (r.closed[n] || !r.terms[n]) return;
      const isC1 = sid => { const x = infoOf(p, sid); return x && ['C1', 'C2'].includes(x.lv); };
      const had = r.terms[n], keep = had.filter(sid => !isC1(sid)); if (keep.length === had.length) return;
      r.terms[n] = keep; if (r.audit && r.audit[n]) r.audit[n] = r.audit[n].filter(sid => !isC1(sid));
      const cr = keep.reduce((a, sid) => a + infoOf(p, sid).sj.credits, 0);
      const add = []; let c = cr;
      recommend(p).filter(sid => !keep.includes(sid)).forEach(sid => { const k = infoOf(p, sid).sj.credits; if (c + k <= MAX_CR) { add.push(sid); c += k; } });
      r.terms[n] = keep.concat(add); r.c1out = had.filter(isC1);
      if (r.audit && r.audit[n]) r.audit[n] = r.audit[n].filter(sid => !isC1(sid));
    });
    save();
  }
  // 適性ラボの目標（話す／読む・聞く）：選択科目の並びを少しだけ寄せる（必須は変わらない）
  const goalFit = sj => { const g = S.apt && S.apt.goal, n = String(sj.titleT || sj.title || ''); if (!g || sj.cat === 'req') return 0;
    return g === 'speak' ? (/Speak|Talk|Listen|Convers|Pronun|Sound/i.test(n) ? 6 : 0) : (/Read|Writ|Liter|Listen|Book/i.test(n) ? 6 : 0); };
  function recommend(p) {
    const r = regOf(p), cur = curSem(p), weak = weakOf(r.place), b2first = !p.noPlace && cur >= 5 && !b2Done(p);
    const score = x => {
      const d = semNo(x.l) - cur;
      return (x.sj.cat === 'req' || gen7Of(x.sj) ? 100 : 50) + (x.sj.core ? 10 : 0) - (d === 0 ? 0 : d < 0 ? 10 * -d - 5 : 60 * d) + (sjState(p, x.sj) === 'F' ? 20 : 0) + (weak.includes(skillOfSj(x.sj)) ? 8 : 0) + goalFit(x.sj) - (x.sj.xl ? 500 : 0) + (b2first && x.lv === 'B2' ? 40 : 0);   // C1 の前に B2：3年でも B2 の科目を先に
    };
    return regChoices(p).filter(x => !x.sj.xl && !x.sj.endEd).sort((a, b) => score(b) - score(a)).slice(0, MAX_COURSES).map(x => x.sj.id);   // 閉講が決まった科目（endEd）は自分でえらぶ時だけ（2026-12-16 総レビュー：HUM 100 と PSY 101 が両方入っていた）   // 6科目（18単位）。2026-12-03 ひびき「学期で基本6つ」
  }
  function enroll(p, year) {   // 入学：入る学年より前の学期は「入学時に認定」。3年から入る人は編入と同じ扱い
    const r = regOf(p);
    r.term = (year - 1) * 2 + 1; r.yr = year; r.enrolled = today(); r.granted = curriculum(p).filter(l => yearOf(l) < year && !(year >= 3 && l.cefr === 'B2')).map(l => l.id);   // B2 は認定しない：3年から入る人も B2 の科目を取ってから C1 へ（2026-12-04 ひびき「C1をはずす。B2にかえる」）
    delete r.terms[r.term]; r.xfer = year >= 3 ? { ok: today(), entry: true } : null;
    if (year >= 2 && !r.prevSchool && S.apl && S.apl.dept === p.id && S.apl.school) r.prevSchool = S.apl.school;   // 編入の認定単位に書く前の大学の名前
    S.openLv = S.openLv || {}; S.openLv[p.id] = 'S' + r.term;
  }
  function termReady(p) { const r = regOf(p), list = r.terms[r.term]; return !!(list && list.length && !r.closed[r.term] && list.every(id => subjectDone(p, infoOf(p, id).sj) || (r.inc || {})[id] === r.term || cbeOk(p, id) || lateF(p, id))); }
  // keep（学年暦の区切り、autoEnd）：学んでいる途中の科目は F にせず、週も期限もそのままで次の学期へ。単位外の科目は、いつもそのまま続く
  const liveNow = (p, id) => !subjectDone(p, infoOf(p, id).sj) && !cbeOk(p, id) && !lateF(p, id) && (regOf(p).inc || {})[id] !== regOf(p).term;   // 今学期に、まだ学んでいる途中
  function closeTerm(p, keep) {
    const r = regOf(p), n = r.term, all = r.terms[n] || [], go = keep ? all.filter(id => liveNow(p, id)) : [], list = all.filter(id => !go.includes(id)),
      au0 = (r.audit || {})[n] || [], goA = au0.filter(id => { const o = runOf(r, id); return !subjectDone(p, infoOf(p, id).sj) && o && !o.over; }), name = tlName(p, r.tl[n] || tlCode(p));
    if (go.length) r.terms[n] = list; if (goA.length) r.audit[n] = au0.filter(id => !goA.includes(id));
    r.inc = r.inc || {};
    Object.keys(r.inc).forEach(id => { if (subjectDone(p, infoOf(p, id).sj)) delete r.inc[id]; else if (r.inc[id] < n) { const t0 = r.inc[id]; r.fails[t0] = (r.fails[t0] || []).concat(id); delete r.inc[id]; } });   // I の期限：次の学期の終わり
    r.fails[n] = [...new Set((r.fails[n] || []).concat(list.filter(id => !subjectDone(p, infoOf(p, id).sj) && r.inc[id] !== n && !cbeOk(p, id))))];
    list.concat(au0).forEach(id => { if (r.run && !goA.includes(id)) delete r.run[id]; });   // 終わった科目・F の科目は、次にとる時は1週目から
    const att = attendance(p, n, shiftDay(today(), 7)); if (att) { r.att = r.att || {}; r.att[n] = att; }   // 学期を終えた週までふくめて記録
    r.closed[n] = true; r.term = n + 1; r.deg = r.deg || {};
    if (r.mplanNext) { r.mplan = r.mplanNext; delete r.mplanNext; }   // 学期の途中に届け出た専攻は、学期の区切りで入れかえる
    const e = earned(p), aa = degOf(p, 'aa'), ba = degOf(p, 'ba'), got = [];
    if (!r.deg.aa && !(r.xfer && r.xfer.entry) && termsOk(p, aa) && degreeMet(aa, e, p)) { r.deg.aa = today(); got.push(aa); }
    if (!r.deg.ba && termsOk(p, ba) && (!langDept(p) || r.xfer && r.xfer.ok) && degreeMet(ba, e, p)) { r.deg.ba = today(); got.push(ba); }
    S.openLv = S.openLv || {}; S.openLv[p.id] = 'S' + curSem(p);
    go.concat(goA).forEach(id => { if ((r.since || {})[id]) r.since[id].t = n + 1; const f = (S.fin || {})[p.id + '|' + id]; if (f && f.term === n) f.term = n + 1; });   // 合格した講・期末を受けた回数も続き
    if (goA.length) (r.audit = r.audit || {})[n + 1] = goA;
    if (go.length) { r.terms[n + 1] = go; r.tl[n + 1] = tlCode(p); const sp = termSpan(today()); (r.dates = r.dates || {})[n + 1] = { s: sp.s, e: sp.e }; }
    return { name, on: go.length, fails: r.fails[n].map(id => infoOf(p, id)), got, e };
  }
  function termEndHtml(p, c) {
    return `<p class="levelup">${t('{0} 修了！', esc(c.name))}</p>
      ${c.got.map(d => `<p class="levelup">🎓 ${t('{0} を取得！', esc(nm(d)))}</p>`).join('')}
      ${c.fails.length ? `<p class="can">${t('F（次の学期に取り直せます）：')}${c.fails.map(x => esc(x.code + ' ' + nm(x.sj))).join(t('・'))}</p>` : ''}
      ${c.on ? `<p class="can">${t('学んでいる途中の {0} 科目は、週も期限もそのままで、次の学期に続きます。', c.on)}</p>` : ''}
      ${c.got.some(d => d.id === 'aa') ? `<p class="can">${t('準学士がそろったので、3年（学士の課程）へ進みます。')}</p>` : ''}`;
  }
  const xferReady = p => { const x = regOf(p).xfer; return !x || !x.last || shiftDay(x.last, XFER_WAIT) <= today(); };
  const skillTable = sk => `<table class="tr skills">${Object.keys(SKILLS).filter(k => sk[k] && sk[k][1]).map(k => { const [ok, n] = sk[k], r = ok / n; return `<tr class="${r >= 0.8 ? 'got' : ''}"><th>${t(SKILLS[k])}</th><td>${ok} / ${n}</td><td><span class="meter"><i style="width:${Math.round(r * 100)}%"></i></span></td><td>${r >= 0.8 ? '✓' : t('補強')}</td></tr>`; }).join('')}</table>`;
  function tally(qs, marks) { const sk = {}; qs.forEach((q, i) => { if (!q.skill || !marks[i]) return; const a = sk[q.skill] = sk[q.skill] || [0, 0]; a[1]++; if (marks[i] === 'lit') a[0]++; }); return sk; }
  // 試験の問い：読む（本文つき）・聞く（音だけ）
  function readQ(p, it) { const f = unitById(it.unit); return Object.assign(makeQ(it), { passage: null, psgU: f ? f.u : null }); }
  const listenQ = it => choice(it, 'listen', t('聞いてえらぶ'), '🔊', '', it.w, distract(it, 'w', 3), { say: it.say, auto: true });
  function examQs(p, pool, plan) {   // plan: [[skill, n]]。音声がない端末は「聞く」を語彙にかえる
    const voice = canSpeakNow(), used = new Set(), qs = [];
    const src = { vocab: pool.filter(it => it.kind === 'w'), sent: pool.filter(it => it.kind === 's' || it.kind === 'x'), read: pool.filter(it => it.kind === 'c'), listen: pool.filter(it => it.kind === 'w') };
    const make = { vocab: it => makeQ(it, false), sent: it => makeQ(it, true), read: it => readQ(p, it), listen: listenQ };
    plan.forEach(([sk, n]) => {
      if (sk === 'listen' && !voice) sk = 'vocab';
      shuffle(src[sk].filter(it => !used.has(it.k))).slice(0, n).forEach(it => { used.add(it.k); const q = make[sk](it); delete q.hint; q.skill = sk; qs.push(q); });
    });
    return qs;
  }
  /* 編入試験は適応型（CAT・項目反応理論）：答えるたびに、学生には正誤を見せずに力（θ）を推定し、次の問いの難しさを合わせる。
     1問ごとに重み：難しさ b（CEFR の段階 A1=0 … B2=3 ＋分野の差＋語の大事さ）、識別力 a（分野ごと）、当て推量 c（4択なら 1/4）。
     3パラメータのモデルで θ を事後平均（EAP）で出し、いちばん情報量が多い難しさの問いを選ぶ。誤差が 0.5 未満（8問以上）か 15問で終わる。
     段階 k に「合格」＝ θ ≥ k + 0.5（2026-12-02 ひびき「答えで次の問いを決める」「各問に重みをつけてレベルを計算」） */
  const CAT_SK = ['vocab', 'sent', 'read', 'listen'];
  const IRT_A = { vocab: 1.0, sent: 1.3, read: 0.9, listen: 1.1 };
  const IRT_B = { vocab: 0, sent: 0.2, read: 0.2, listen: 0.3 };
  const irtOf = (q, L) => ({ a: IRT_A[q.skill] || 1, b: L + (IRT_B[q.skill] || 0) + (2 - (q.it.star || 2)) * 0.25, c: q.opts ? 1 / q.opts.length : 0.05 });
  const P3 = (th, x) => x.c + (1 - x.c) / (1 + Math.exp(-1.7 * x.a * (th - x.b)));
  const infoAt = (th, x) => { const pr = P3(th, x), D = 1.7 * x.a; return D * D * ((1 - pr) / pr) * ((pr - x.c) / (1 - x.c)) ** 2; };
  function eap(resp) {   // 事前分布：平均 1.5（A2〜B1 のあいだ）、標準偏差 1.6
    let sw = 0, sm = 0, s2 = 0;
    for (let th = -1.5; th <= 5.5; th += 0.05) {
      let w = Math.exp(-((th - 1.5) ** 2) / (2 * 1.6 * 1.6));
      resp.forEach(r => { const pr = P3(th, r.x); w *= r.ok ? pr : 1 - pr; });
      sw += w; sm += w * th; s2 += w * th * th;
    }
    const m = sm / sw; return { th: m, se: Math.sqrt(Math.max(0, s2 / sw - m * m)) };
  }
  function catQ(r) {
    const c = r.cat, n = r.qs.length, voice = canSpeakNow();
    const want = CAT_SK.filter(sk => voice || sk !== 'listen');
    const order = want.slice(n % want.length).concat(want.slice(0, n % want.length));   // 分野はまわす
    for (const sk of order) {
      const cand = c.pools.map((pool, L) => ({ L, info: infoAt(c.th, { a: IRT_A[sk], b: L + IRT_B[sk], c: 0.25 }) })).sort((x, y) => y.info - x.info);
      for (const { L } of cand) {
        const qs = examQs(pack(), c.pools[L].filter(it => !c.used.has(it.k)), [[sk, 1]]);
        if (qs.length) { const q = qs[0]; c.used.add(q.it.k); q.stage = L; q.cefr = c.st[L].cefr; q.irt = irtOf(q, L); return q; }
      }
    }
    return null;
  }
  function catStep(ok) {   // 答えのあと：θ と誤差を計算しなおす
    const c = R.cat, q = R.qs[R.i]; c.resp.push({ x: q.irt, ok });
    const e = eap(c.resp); c.th = e.th; c.se = e.se;
  }
  const catDone = () => { const c = R.cat, n = c.resp.length; return n >= 15 || (n >= 8 && c.se < 0.5); };
  function placeStages(p) { return curriculum(p).filter(l => l.cefr && l.subjects.some(sj => sj.units)); }
  function startPlace() {
    const p = pack(), its = itemsOf(p), st = placeStages(p).filter(l => ['A1', 'A2', 'B1', 'B2'].includes(l.cefr));
    const pools = st.map(l => { const ids = new Set(l.subjects.flatMap(sj => (sj.units || []).map(u => u.id))); return its.filter(it => ids.has(it.unit)); });
    const r = { mode: 'place', qs: [], cat: { th: 1.5, se: 1.6, resp: [], used: new Set(), st, pools } };
    const q = catQ(r); if (!q) return;
    r.qs.push(q); begin(r);
  }
  function startXfer() {
    const p = pack(), ids = new Set(curriculum(p).filter(l => /^B[12]\+?$/.test(l.cefr || '')).flatMap(l => l.subjects.flatMap(sj => (sj.units || []).map(u => u.id))));
    const qs = examQs(p, itemsOf(p).filter(it => ids.has(it.unit)), [['vocab', 6], ['sent', 4], ['read', 4], ['listen', 4]]);
    begin({ mode: 'xfer', qs: shuffle(qs) });
  }
  // 編入試験のページ：英語を選んで、まだ入学していない人が最初に来るところ。シンプルに
  function admission() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();   // 上の校名と Log in は出す（別の端末から来た人がログインできるように）
    const p = pack();
    app.innerHTML = `
      <section class="admit first">
        <button class="back" id="toChart" aria-label="${t('海図へもどる')}">⚓</button>
        <div class="ad-l">
        <p class="dept">${t('現来書院')} · ${esc(nm(p, 'dept'))}</p>
        <h1>${p.noPlace ? esc(nm(p, 'promise')) : t('4年で、ゼロから B2 へ。')}</h1>
        </div>
        <div class="ad-r">
        ${p.noPlace ? `<p class="lead">${t(p.content ? 'Classes are in clear English or in Japanese. Choose in My Page.' : 'Courses are taught in clear English (about B1).')}</p>` : `<p class="lead">${t('Tap start. Your first class begins right away.')}</p>`}
        <button class="go big" id="year1">▶ ${t('Start my first class')}</button>
        <button class="go ghost" id="toApply">🎓 ${t('出願して入学する（約5分）')}</button>
        ${p.noPlace ? (PACKS.en ? `<p class="small">${t('New to English?')} <button class="link" id="toEn">${t('Start in the Department of English')}</button></p>` : '')
          : `<p class="small">${t('Know some English already?')} <button class="link" id="place">${t('Take the placement test first (5 min)')}</button></p>`}
        <p class="labln" hidden><button class="link" id="toLab">🧪 ${S.apt ? t('Your language gift') : t('Find your language gift (8 min, optional)')}</button></p>
        ${aboutBox(p)}
        ${polLinks()}
        </div>
      </section>`;
    document.getElementById('toChart').onclick = chart;
    if (document.getElementById('place')) document.getElementById('place').onclick = startPlace;
    if (document.getElementById('toEn')) document.getElementById('toEn').onclick = () => sail('en');
    document.getElementById('year1').onclick = () => quickStart(p);
    document.getElementById('toApply').onclick = () => goApply(p.id);
    document.getElementById('toLab').onclick = () => S.apt ? aptProfile(admission) : aptLab('admit');
    window.scrollTo(0, 0);
  }
  // 科目選択のページ（#register）：おすすめ6科目が選んである。どの科目も自由に外せる（2026-12-05）。18単位をこえた分は「単位外」で受けられる
  // ほかの学科の科目は、その学科で取る（両方の学科で学べる）。科目選択の下に入口を出す（2026-12-04 ひびき「科目追加でみえないよ」）
  const DICON = id => ((window.DEPT_INTRO || {})[id] || {}).icon || '📚';
  const DLINE = { en: 'English from zero to B2', la: 'Human Studies, Psychology, Economics, Linguistics, Science, History', psy: 'Mind, memory, emotion and relationships', phi: 'Big questions, logic and ethics', ai: 'How AI works, how to use it, and its ethics' };
  const otherDept = p => { const o = OPEN_D.filter(id => id !== p.id && PACKS[id] && isUni(PACKS[id])); return o.length ? `<div class="odept">${o.map(id => `<button class="aptrow" data-dept="${id}"><span>${DICON(id)}</span><span><b>${esc(PACKS[id].deptT || PACKS[id].dept)}</b><span class="small">${t(DLINE[id] || '')}</span></span><span aria-hidden="true">›</span></button>`).join('')}<p class="small">${t('You can study in more than one department. Each keeps its own courses and credits.')}</p></div>` : ''; };
  const bindOtherDept = () => app.querySelectorAll('[data-dept]').forEach(b => b.onclick = () => sail(b.dataset.dept));
  // 分野の名前（学科に fields がない時は、科目の番号の頭で分ける）
  // 学部（2026-12-06 ひびき「系列にせず、用語あると思う」：大学の用語どおり 学部 › 学科）。分野（科目番号の頭）＝学科 → 学部
  /* 学部は学位の系列に合わせる（2026-12-07 ひびき「その系列に合わせて学部を追加しよう」）：人文・社会科学・理学・工学・医療保健・専門職（経営・法・教育）・芸術、と分野をまたぐ教養学部。
     健康科学科は理学部→医療保健学部、法学科は社会科学部→法学部（専門職学部は 2026-12-07 ひびき「経営学部、法学部、教育学部は別々に」で3つに分けた）、メディア制作学科は人文学部→芸術学部へ。学科がまだない学部は、学部と学科のページで「これから開く学部」にまとめる */
  /* 健康科学科は理学部に戻した（2026-12-07 ひびき「理学部に入れよう」）。医療保健学部・医療保健大学は、免許につながる課程を作るときに改めて作る */
  const KEI = [['hum', '人文学部', ['HUM', 'PHI', 'HIS', 'LIT', 'LIN', 'KOR', 'JPN', 'CHN', 'ENG', 'ANG', 'REL']], ['soc', '社会科学部', ['ECO', 'PSY', 'SOC', 'ANT']], ['nat', '理学部', ['SCI', 'PHY', 'BIO', 'STA', 'HSC']], ['eng', '工学部', ['AI']], ['bus', '経営学部', ['BUS']], ['law', '法学部', ['LAW']], ['edu', '教育学部', ['EDU']], ['art', '芸術学部', ['ART']], ['gen', '教養学部', ['LAS', 'LA', 'GEN', 'xl', 'etc']]];
  /* 学位名は学部ごと（2026-12-06 ひびき「ICU の方法に従う」「学部別にするんじゃない？」）：学位名は主専攻の学部で決まり、専攻名は証書に別の行で書く（ICU の 学士（教養）＋メジャー と同じ形）。
     専攻がそろっていない（自由専攻）卒業は 学士（教養）。二重専攻でも学位は1つで、主専攻の学部の名前。準学士は今までどおり */
  const FAC_DEG = { hum: ['学士（人文学）', 'Bachelor of Arts'], soc: ['学士（社会科学）', 'Bachelor of Arts'], nat: ['学士（理学）', 'Bachelor of Science'], eng: ['学士（工学）', 'Bachelor of Engineering'], bus: ['学士（経営学）', 'Bachelor of Business Administration'], law: ['学士（法学）', 'Bachelor of Arts'], edu: ['学士（教育学）', 'Bachelor of Arts'], art: ['学士（芸術学）', 'Bachelor of Arts'], gen: ['学士（教養）', 'Bachelor of Arts'] };
  /* 英語の学位名は一般的な形（2026-12-06 ひびき「じゃあ一般的なそれを使おう」）：教養学部も Bachelor of Arts。分野は証書の別の行に「Major: 〇〇」（全学部で同じ書き方） */
  const facOf = f => (KEI.find(k => k[2].includes(f)) || ['gen'])[0];
  const DEPT_DEG = {};
  /* 〇〇大学（2026-12-07 ひびき「職業の学びは各学部ごとに大学をつけよう」、文理大学は「教養大学、人文大学のあの形にしたい」で4つに分けた。学部＝学位を決める土台、学科＝そこから分かれる専攻）：[id, 日本語名, 英語名, 学部, 'as'＝学問の学び / 'pro'＝職業の学び]。名前を変えるときはここだけ */
  const CLG = [['lib', '教養大学', 'College of Liberal Arts', ['gen'], 'as'], ['hum', '人文大学', 'College of Humanities', ['hum'], 'as'],
    ['soc', '社会科学大学', 'College of Social Sciences', ['soc'], 'as'], ['nat', '理学大学', 'College of Science', ['nat'], 'as'],
    ['eng', '工科大学', 'College of Engineering', ['eng'], 'pro'],
    ['bus', '経営大学', 'Business School', ['bus'], 'pro'], ['law', '法科大学', 'Law School', ['law'], 'pro'],
    ['edu', '教育大学', 'College of Education', ['edu'], 'pro'], ['art', '芸術大学', 'College of the Arts', ['art'], 'pro']];
  const clgOf = kk => CLG.find(c => c[3].includes(kk));   // 学科ごとに学位名を変えたいときだけ（専門職学部は 2026-12-07 に経営・法・教育の3学部に分けたので、いまは空）
  const dipMajors = p => { if (p.id !== UNI) return { m1: p.id === 'en' ? 'ENG' : '', m2: '' }; const pl = planOf(p), met = majorsOf(p).filter(o => o.met).map(o => o.f), m1 = pl.major && met.includes(pl.major) ? pl.major : (met[0] || ''); return { m1, m2: pl.major2 && met.includes(pl.major2) && pl.major2 !== m1 ? pl.major2 : '' }; };
  const facDegs = k => FAC_DEG[k] ? [FAC_DEG[k]] : (KEI.find(x => x[0] === k) || [, , []])[2].filter(f => DEPT_DEG[f]).map(f => DEPT_DEG[f]);   // 学部の学位名の一覧（専門職学部は学科ごと）
  const degNm = (p, d) => { if (d.total < 120) return [d.title, d.titleT || d.title]; const m1 = dipMajors(p).m1; return DEPT_DEG[m1] || FAC_DEG[facOf(m1)] || FAC_DEG.gen; };
  // 専攻（2026-12-06 ひびき「それも追加しよ」：大学 → 学部 → 学科 → 専攻）。科目の多い学科だけ。専攻を決めなくても、どの科目もとれる。
  // 番号で決める学科は科目番号の一覧、英語学科は科目名で（教養の科目などは専攻なし）
  const AREA = f => [['life', '社会と暮らし', [101, 105, 130, 135].map(n => f + ' ' + n)], ['pol', '政治と論争', [215, 250, 340].map(n => f + ' ' + n)]];
  const MAJ = { ECO: [['theory', '経済理論', ['ECO 101', 'ECO 310']], ['fin', '金融', ['ECO 130', 'ECO 210']], ['beh', '行動・デジタル経済', ['ECO 120', 'ECO 220']]], KOR: AREA('KOR'), JPN: AREA('JPN'), CHN: AREA('CHN'),
    ENG: [['biz', 'ビジネス・金融の英語', /ビジネス|金融|経済|交渉|Numbers/], ['ling', '英語学（音・語・文法）', /英語語彙|音声学|形態論|語根|つづり|文法|ゲルマン|ラテン|まちがえやすい音/], ['rw', '読む・書く', /Reading|Writing|講読|要約|Paper|長文|読む|原書|ニュアンス|翻訳/], ['sp', '話す・聞く', /語彙|物語|会話|Speaking|リスニング|議論|ディスカッション|プレゼン|生活|医療|聞き取る|通訳/]] };
  const majorOf = x => { const f = String(x.code).split(' ')[0], ms = MAJ[f]; if (!ms) return ''; const c = String(x.code).replace(/H$/, ''); const m = ms.find(([, , r]) => Array.isArray(r) ? r.includes(c) : r.test(x.sj.title || '')); return m ? m[0] : ''; };
  const keiOf = f => (KEI.find(k => k[2].includes(f)) || KEI[KEI.length - 1])[0];
  const FLD = { ECO: ['💰', '経済学'], PSY: ['🧠', '心理学'], HUM: ['🧍', '人間科学'], SCI: ['🔬', '自然科学'], PHY: ['⚛️', '物理学'], HIS: ['🏺', '歴史'], LA: ['🧭', '教養の基礎'], LIN: ['🗣️', '言語学'], STA: ['📊', '統計'], LIT: ['📚', '文学'], PHI: ['🤔', '哲学'], AI: ['🤖', 'AI'], BIO: ['🧬', '生物学'], SOC: ['👥', '社会学'], ANT: ['🌏', '人類学'], KOR: ['🇰🇷', '韓国学'], JPN: ['🇯🇵', '日本学'], CHN: ['🏮', '中国語圏'], GEN: ['🎨', '幅広いテーマ'], ENG: ['🔤', '英語'], ANG: ['🗽', '英語圏地域'], LAS: ['🧩', '教養学'], LAW: ['⚖️', '法学'], REL: ['🕊️', '宗教学'], HSC: ['🩺', '健康科学'], BUS: ['📈', '経営学'], EDU: ['🍎', '教育学'], ART: ['🎨', '芸術学'] };
  /* 芸術学部は学科を1つ（芸術学）にした（2026-12-07 ひびき「芸術学部のメディア制作は専攻に入れてシンプルにしよう。できれば学部だけにする」）：MDA の科目は ART のコードに。以下はもとのメディア制作学科のねらい（今は芸術学の中身）。
     メディア制作学科 MDA（2026-12-06 ひびき「YouTube 学科ではなくて放送コンテンツ学科、何かを作る学科」）：動画・放送・音声・文章などを「作る」学科。道具の名前ではなく作る力（企画・構成・撮影・編集・音・伝え方・著作権と倫理）。
     ねらい（ひびき「消費する側として楽しいから、ちょっと知っていればもっと消費者として楽しめる」）：まず作り手の目で見る力（なぜおもしろいか・どう作られたか）。作るのは短く試す程度。だから選択問題でも学べる科目から
     人文学部・学位は 学士（人文学）。作品の提出と評価のしくみ（サーバー）がまだないので、科目ができるまで準備中 */
  /* 法学・宗教学（神学のかわりに中立に）・健康科学（医学の基礎）（2026-12-06 ひびき「神学、法学、医学…まず追加する」「基礎の上に立つ学科」）：
     中世の上級3学部にあたる。教養の上に積む学科で、入門〜中級の基礎だけ（弁護士・医師などの資格にはつながらない）。科目ができるまで準備中 */
  /* 教養（卒業要件）と教養学科（専攻）は別もの（2026-12-06 ひびき「教養と教養学科はことなるので、教養学科追加して」）：
     教養＝すべての学生がとる 30 単位（区分「教養」の科目）。LA（教養の基礎）と GEN（幅広いテーマ）は科目のまとまりで、学科ではない（専攻にできない）。
     教養学科 LAS＝分野をまたぐ専攻（アメリカの Liberal Studies・ICU の形）。自分の科目 LAS（2026-12-06〜、区分は教養）と、人文・社会科学・理・工の科目を組み合わせる：
     FAC_REQ.gen 36（300番台以上 12）、そのうち LAS_SPREAD 3 つ以上の学部からそれぞれ LAS_FAC 6 単位以上。数えない科目：区分が教養の科目（教養に数えるので）、英語学科のことばの科目、
     ほかに届け出た専攻・副専攻の学科の科目。1つの科目は1回だけ：教養学科に数えた科目は、ほかの学科の専攻には数えない。届け出たときだけ数える */
  const LAS_SPREAD = 3, LAS_FAC = 6, NOT_DEPT = ['LA', 'GEN'];
  /* 自由七科は教養学科の専攻必修（2026-12-08 ひびき「自由な中の科目を全部教養学科の専攻必須とする。学年は1年、2年、3年はその科目の内容によって分けていいし、別に偏ってもいい」）：
     文法 170・論理 160・修辞 140（三科）＋ 算術 180・幾何 190・音楽 290・天文 210（四科）の7科目 21単位。教養学科を主専攻・第二専攻にした学生は全部とる。
     学年は内容どおり今のまま：1年 S1 文法・論理、S2 修辞・算術・幾何、2年 S3 音と数・天文（中世の順：三科 → 算術 → 幾何 → 音楽 → 天文）。14講そろっていない科目は、そろうまで条件に入れない */
  const LIB7 = ['las170', 'las160', 'las140', 'las180', 'las190', 'las290', 'las210'];
  const lib7Of = p => subIds(p, LIB7).map(id => infoOf(p, id)).filter(x => x && !notReady(x.sj));
  /* 自由専攻と専攻（2026-12-06 ひびき「とわなに入学したら自由選考となる。どの科目も自由に受けられる。専攻をとるには、決まった専攻科目など卒業要件を満たすべき」）：
     入学したらだれでも自由専攻。1つの学科（科目番号の前の文字）の科目で MAJOR_CR 単位、うち 300番台以上 MAJOR_UP 単位をとると、その学科が専攻（学士の学位に書く）。
     アメリカの大学の major（30〜36単位・上級科目つき）と同じくらい。満たさなければ学士（自由専攻）。2つ満たせば2つとも（ダブルメジャー）。
     学科の中の道すじ（MAJ）は「コース」と呼ぶ。14講そろった科目が MAJOR_CR 単位に足りない学科は、まだ専攻にできない（準備中） */
  /* 専攻の単位は、専攻の形で変わる（2026-12-06 ひびき「１つ以上の専攻の場合、専攻の必要単位はすくなくなる」。韓国の大学の 単一専攻 と 複数専攻 と同じ考え）：
     専攻1つ 42（14科目、300番台以上 12）・二重専攻 30＋30・専攻＋副専攻 36＋18・専攻＋副専攻2つ 30＋18＋18。どれも 3 の倍数で、総単位 120 に収まる */
  /* → 2026-12-06 あとで、アメリカの大学に合わせた（ひびき「またちょっとあっていないのを改善して」）：主専攻も第二専攻も、それぞれ専攻の全部の要件 42（300番台以上 12）。
     副専攻は 18（300番台以上 6）のまま。
     → 重ねて数えない（2026-12-06 ひびき「それは、主専攻に優先して配分されるから、いらないかも」）：両方の学科に入る科目は主専攻に1回だけ数え、第二専攻・副専攻には数えない（前の「9 単位まで両方に」はやめた） */
  /* 相互認定（2026-12-06 ひびき「アメリカ方法をとる。でも両学科は互いに専攻としてみとめるとか」→ おすすめで）：英語学科はことばに集中し、英語圏の社会・文化は英語圏地域学科へ。
     2つの学科は、相手の学科の科目を専攻の単位に XL_MAX（9単位＝3科目）まで数えられる。1つの科目は1回だけ：相手の学科も自分の専攻（主・第二）なら数えない */
  const XLIST = { ENG: ['ANG'], ANG: ['ENG'] }, XL_MAX = 9;
  const ownNeed = n => Math.ceil(n / 2 / 3) * 3;   // 専攻・副専攻のうち、現来書院で修得する単位（半分以上、3の倍数）
  /* 学部ごとの専攻の単位（2026-12-06 ひびき「学部別に違っていいけど、それは説明を書いて」）：アメリカの大学と同じく、積み上げる内容が多い分野ほど多い。
     人文学部・社会科学部 36（300番台以上 12）、理学部 42（12）、工学部 48（15）。3の倍数で、どれも総単位 120 に収まる。FAC_WHY を表のそばに出す */
  const FAC_REQ = { hum: [36, 12], soc: [36, 12], nat: [42, 12], eng: [48, 15], bus: [36, 12], law: [36, 12], edu: [36, 12], art: [36, 12], gen: [36, 12] };
  const FAC_WHY = '学部ごとに違うのは、理学部・工学部では基礎から順に積み上げる科目（数学・実験・プログラミングなど）が多いためです（アメリカの大学と同じ考え方）。';
  const majReqOf = f => FAC_REQ[keiOf(f)] || FAC_REQ.hum;
  const MAJOR_CR = FAC_REQ.hum[0], MAJOR_UP = FAC_REQ.hum[1];   // いちばん少ない学部の数（説明用）
  function majorsOf(p) {
    const m = {}; if (!p || !isUni(p)) return [];
    const pm = (regOf(p).mplan || {}).major, seen = new Set();   // 同じ科目が2つの学科に入るときは、主専攻の学科に1回だけ
    /* 教養の科目（区分 gen）は、その学科の専攻に GEN_MAJ 単位（3科目）まで数える（2026-12-06 ひびき「教養だけど専攻として認められる科目があれば…指定してもいい」「専攻として認められる教養の範囲は9単位まで」）。
       指定＝科目番号の学科（PHI 115 → 哲学）と、科目の majFor:['PSY'] に書いた学科。届け出た主専攻の学科を先に。教養学科の自分の科目 LAS は下の LAS の中で数える（この上限なし） */
    const GEN_MAJ = 9, MAJ_FOR = { hum230: ['PSY'], la110: ['PSY', 'EDU'], las250: ['BUS'], bio110: ['HSC'], phi115: ['LAW'], las150: ['ART'] }, gfOf = x => { const f = String(x.code).split(' ')[0], fs = [f].concat(x.sj.majFor || MAJ_FOR[x.sj.id] || []); return catOf(x.sj, p) === 'gen' && pm && fs.includes(pm) ? pm : f; };
    sjInfo(p).slice().sort((a, b) => (gfOf(b) === pm) - (gfOf(a) === pm)).forEach(x => { const f = gfOf(x), no = String(x.code).split(' ')[1], n = parseInt(no, 10) || 0; if (!FLD[f] || NOT_DEPT.includes(f) || f === 'LAS' || seen.has(x.sj.id)) return; seen.add(x.sj.id);
      const o = m[f] = m[f] || { f, cr: 0, up: 0, own: 0, avail: 0, upAvail: 0, gA: 0, gC: 0 }, g = catOf(x.sj, p) === 'gen', r0 = regOf(p);
      const cA = g ? Math.max(0, Math.min(x.sj.credits || 0, GEN_MAJ - o.gA)) : x.sj.credits || 0;
      if (!notReady(x.sj) && cA) { o.avail += cA; if (n >= 300) o.upAvail += cA; if (g) o.gA += cA; }
      const c = g ? Math.max(0, Math.min(x.sj.credits || 0, GEN_MAJ - o.gC)) : x.sj.credits || 0;
      if (crCnt(p, x.sj) && c) { o.cr += c; if (n >= 300) o.up += c; if (g) o.gC += c; if (!(r0.granted || []).includes(x.l.id) && !(r0.xcr || {})[x.sj.id]) o.own += c; } });
    /* 編入・成績の読み込みの単位も、内容が合えば専攻・副専攻に数える（2026-12-06 ひびき「そうする。ただし持ってこれる単位は学期ごとに15単位ずつ」、アメリカの大学と同じ）。
       ただし、それぞれの専攻・副専攻の半分以上（ownNeed）は、現来書院で修得する。編入の認定は最大 60（grantCap）、読み込みと合わせても 現来で最低 resNeed */
    const pm2 = (regOf(p).mplan || {}).major2, mine2 = [pm, pm2].filter(Boolean);
    Object.keys(XLIST).forEach(f => { if (!FLD[f]) return; XLIST[f].forEach(g => { const src = m[g]; if (!src || !mine2.includes(f) || mine2.includes(g)) return;   // 届け出た専攻にだけ。二重専攻で両方なら、重ねて数えない
      const o = m[f] = m[f] || { f, cr: 0, up: 0, own: 0, avail: 0, upAvail: 0 }, add = Math.min(XL_MAX, src.cr), r = add / (src.cr || 1);
      o.cr += add; o.up += Math.min(add, src.up); o.own += Math.min(add, Math.round(src.own * r)); o.xl = add; o.avail += Math.min(XL_MAX, src.avail); o.upAvail += Math.min(XL_MAX, src.upAvail); }); });
    { const mp = regOf(p).mplan || {}, decl = mine2.includes('LAS'), other = [pm, pm2, mp.minor, mp.minor2].filter(f => f && f !== 'LAS'), used = new Set(), r0 = regOf(p);   // 教養学科（上の LAS の説明）
      const o = { f: 'LAS', cr: 0, up: 0, own: 0, avail: 0, upAvail: 0, fac: {}, facA: {} };
      /* 教養学科の自分の科目 LAS（2026-12-06 ひびき「教養学科の学年別科目を追加」「他の専攻の学生はそれを教養として受ける」）：
         区分は教養（ほかの専攻の学生は教養に数える）。教養学科を届け出た学生には専攻の単位にも数える。学部の広さ（LAS_SPREAD）は科目の主な分野 sj.fac（hum・soc・nat・eng）で数える */
      sjInfo(p).forEach(x => { const [f, no] = String(x.code).split(' '), n = parseInt(no, 10) || 0, las = f === 'LAS', k = las ? (x.sj.fac || 'gen') : keiOf(f), c = x.sj.credits || 0;
        if (!FLD[f] || f === 'ENG' || NOT_DEPT.includes(f) && f !== 'LA' || other.includes(f) || catOf(x.sj, p) === 'gen' && !las || used.has(x.sj.id)) return; used.add(x.sj.id);
        if (!notReady(x.sj)) { o.avail += c; if (n >= 300) o.upAvail += c; o.facA[k] = (o.facA[k] || 0) + c; }
        if (!decl || !crCnt(p, x.sj)) return;
        const own = !(r0.granted || []).includes(x.l.id) && !(r0.xcr || {})[x.sj.id];
        o.cr += c; if (n >= 300) o.up += c; if (own) o.own += c; o.fac[k] = (o.fac[k] || 0) + c;
        const q = m[f]; if (q) { q.cr -= c; if (n >= 300) q.up -= c; if (own) q.own -= c; } });   // 教養学科に数えた科目は、ほかの学科には数えない
      const spr = fc => Object.keys(fc).filter(k => k !== 'gen' && fc[k] >= LAS_FAC).length;
      o.spread = spr(o.fac); o.spreadA = spr(o.facA); const l7 = lib7Of(p); o.lib = l7.filter(x => hasCr(p, x.sj)).length; o.libN = l7.length; m.LAS = o; }   // 自由七科は教養学科の専攻必修
    return Object.values(m).map(o => { const [MC, MU] = majReqOf(o.f), sp = o.f !== 'LAS' || o.spread >= LAS_SPREAD && o.lib >= o.libN, spA = o.f !== 'LAS' || o.spreadA >= LAS_SPREAD; return Object.assign(o, { need: MC, needUp: MU, ownNeed: ownNeed(MC), met: o.cr >= MC && o.up >= MU && o.own >= ownNeed(MC) && sp, open: o.avail >= MC && o.upAvail >= MU && spA }); })
      .sort((a, b) => (b.met - a.met) || (b.cr - a.cr) || (b.open - a.open) || (b.avail - a.avail));
  }
  const fldName = f => FLD[f] ? FLD[f][1] : f;
  const deptNm = f => { const x = fldName(f); if (NOT_DEPT.includes(f)) return x; return /科$|基礎/.test(x) ? x : /学$/.test(x) ? x + '科' : x + '学科'; };   // 経済学 → 経済学科、AI → AI学科
  /* 希望専攻と副専攻（2026-12-06 ひびき「学籍ー専攻でクリックし、希望専攻と副専攻を選択できる」）：
     学籍 → 専攻の行 → #status/major。r.mplan = { major, major2, minor, d }（学科の頭文字。major2＝二重専攻、ひびき「二重専攻もついか」。週の予定 r.plan とは別。'' はえらばない）。届け出は r.planLog に残し、学籍の履歴に出す。
     希望専攻は宣言だけ：自由専攻のまま、どの科目もとれる。専攻は今までどおり要件（MAJOR_CR・MAJOR_UP）を満たした学科に付く（希望していなくても）。
     副専攻（minor）は、届け出た学科で MINOR_CR 単位、うち 300番台以上 MINOR_UP 単位（アメリカの大学の minor 15〜18単位と同じくらい。仮の数字、ひびきにまだ聞いていない）。
     副専攻は届け出たものだけ学位に書く（アメリカの大学と同じ）。専攻と同じ学科は副専攻にできない */
  const MINOR_CR = 18, MINOR_UP = 6;
  /* 専攻ごとの必要単位（2026-12-06 ひびき「必要単位を専攻ごとにせつめいすべき」）：学部の中の学科（科目番号の前の文字）ごとに、専攻の単位・うち300番台以上・現来書院で最低。
     卒業要件のページ（gradRulesHtml）と卒業タブ（gradPage の折りたたみ）で同じ表。数字は FAC_REQ（学部ごと）から */
  function majTableHtml(mine) {
    const FN = KEI.map(([k, l, fs]) => [k, l, k === 'gen' ? ['LAS'] : fs]), cnt = n => `<span class="small">${t('{0}科目', n / 3)}</span>`;
    const ex = KEI[1][2][0], [ec, eu] = majReqOf(ex);
    return `<p>${t('専攻をとるには、その学科の科目（科目番号の前の文字が同じもの）で、次の単位を修得します。たとえば{0}は、{1} の科目で {2} 単位（{3}科目）、そのうち300番台以上の科目で {4} 単位、現来書院で {5} 単位以上です。', esc(t(fldName(ex))), ex, ec, ec / 3, eu, ownNeed(ec))}</p>
      <div class="tscroll"><table class="tr grades majtab"><tr class="gch"><th>${t('専攻')}</th><td>${t('必要')}</td><td>${t('うち300番台以上')}</td><td>${t('現来で最低')}</td></tr>${FN.map(([k, l, fs]) => `<tr class="mfac"><th colspan="4">${t(l)}</th></tr>` + fs.filter(f => FLD[f]).map(f => { const [c, u] = majReqOf(f); return `<tr class="${(mine || []).includes(f) ? 'on' : ''}"><th>${esc(t(fldName(f)))}<span class="small">${f}</span></th><td><b>${c}</b>${cnt(c)}</td><td>${u}</td><td>${ownNeed(c)}</td></tr>`; }).join('')).join('')}</table></div>
      <p class="small">${t('<b>教養学科</b>は、分野をまたぐ専攻です。教養学科の科目（LAS）と、人文・社会科学・理・工の科目を組み合わせ、そのうち {0} つ以上の学部からそれぞれ {1} 単位以上とります（LAS の科目は、その科目の主な分野の学部に数えます）。<b>自由七科の7科目（文法・論理・修辞・算術・幾何・音楽・天文、21単位）は専攻必修</b>です。LAS の科目は、ほかの専攻の学生には「教養」の科目です。ほかの学科の区分が「教養」の科目と、英語学科のことばの科目は数えません。', LAS_SPREAD, LAS_FAC)}</p>
      <p class="small">${t(FAC_WHY)} ${t('第二専攻も同じ数です。副専攻は、どの学科でも {0} 単位（うち300番台以上 {1}、現来書院で {2} 以上）です。教養学科は副専攻にはできません。', MINOR_CR, MINOR_UP, ownNeed(MINOR_CR))}</p>`;
  }
  const FAC_INTRO = {
    hum: ['人間が考え、語り、書いてきたものを学ぶ', '人文学部は、ことば・考え・歴史・文学・文化を通して「人間とは何か」を学ぶ学部です。昔の人の言葉や外国の文化にふれ、自分とちがう見方を本気で理解しようとすることで、ものごとを深く読み、自分の言葉で考えを伝えられる人を育てます。'],
    soc: ['人と社会がどう動くかを、理論とデータで学ぶ', '社会科学部は、お金・心・人の集まり・文化のしくみを、理論とデータで学ぶ学部です。身のまわりの出来事やニュースを「なぜそうなるのか」から説明でき、よりよい選択と社会のしくみづくりに生かせる人を育てます。'],
    nat: ['自然のしくみを、観察と数で確かめる', '理学部は、物質・生命・データを相手に、観察し、仮説を立て、数で確かめる学部です。思いこみではなく証拠で考え、わからないことを順序だてて調べられる人を育てます。'],
    eng: ['学んだ知識で、役に立つものを作る', '工学部は、知識を使って、実際に動くもの・役に立つしくみを作る学部です。いまは AI 学科から始め、AI のしくみと限界を理解して、上手に使い、責任をもって作れる人を育てます。'],
    bus: ['会社と組織が、どう価値とお金を生むかを学ぶ', '経営学部は、会社やお店、組織がどう動き、どう価値とお金を生むのかを、戦略・お金・人・マーケティングのしくみから学ぶ学部です。数字と根拠で判断できる人を育てます。'],
    law: ['社会のルールと権利のしくみを学ぶ', '法学部は、法の考え方・憲法・契約・権利など、社会のルールがどう作られ、どう使われるかを学ぶ学部です。筋道を立てて考え、公平に判断できる人を育てます。弁護士などの資格にはつながりません。'],
    edu: ['人がどう学び、どう教えると伝わるかを学ぶ', '教育学部は、人がどう学ぶのか、どう教えると伝わるのかを、学びの科学と教育のしくみから学ぶ学部です。自分の学びと、人に教えることの両方に生かせる人を育てます。教員の資格にはつながりません。'],
    art: ['作品を、作り手の目で見て味わう', '芸術学部は、美術・音楽・映像・メディアなどの作品が、どう作られ、なぜ心を動かすのかを学ぶ学部です。見る・聞く楽しみを深め、自分でも短く作ってみられる人を育てます。'],
    gen: ['すべての学生の教養と、分野をまたぐ教養学科', '教養学部には2つの役割があります。1つは、すべての学生がとる<b>教養</b>（卒業要件の30単位）の科目を開くこと。もう1つは、人文・社会・自然の分野を組み合わせて専攻をつくる<b>教養学科</b>をおくことです。ひとつの分野にしばられず、広く学びながら深く考えられる人を育てます。']
  };
  const DEPT_INTRO = {
    HUM: '人間らしさとは何かを、心・体・社会・文化をまたいで考えます。', PHI: '正しさ・幸せ・知ることの意味など、答えの出にくい問いを筋道立てて考えます。',
    HIS: '過去の出来事を資料から読み解き、いまの世界がどうできたかを学びます。', LIT: '物語や詩を深く読み、人の心と時代を言葉から理解します。',
    LIN: 'ことばのしくみ（音・語・文・意味）を科学として調べます。', KOR: '韓国の社会・政治・文化・暮らしを、ことばといっしょに学びます。',
    JPN: '日本の社会・政治・文化・暮らしを、内と外の両方の目で学びます。', CHN: '中国本土・台湾・香港などの社会と文化を、地域ごとに学びます。',
    ENG: 'ゼロから B2 まで、聞く・話す・読む・書くを物語で身につけます。', ANG: 'アメリカ・イギリスなど英語圏の社会・文化・暮らしを学びます。英語学科と相互認定。', REL: '世界の宗教の考え方・歴史・社会での役割を、特定の信仰によらず中立に学びます。教養の上に積む学科です。',
    BUS: '会社やお店がどう動き、どうお金を生むかを、経営のしくみから学びます。', EDU: '人がどう学び、どう教えると伝わるかを、学びの科学と教育のしくみから学びます（教員の資格にはつながりません）。', ART: '美術・音楽・映像・メディアなどの作品を、作り手の目で見て味わう力を学びます。どう作られ、なぜ心を動かすのかがわかると、見る・聞く楽しみが深まり、自分でも短く作ってみられます（メディア制作もここで学びます）。',
   
    LAW: '法の考え方・憲法・契約・権利など、法のしくみの基礎を学びます。教養の上に積む学科です（弁護士の資格にはつながりません）。', HSC: '体のしくみ・病気・健康を守るしくみの基礎を学びます。教養の上に積む学科です（医師などの資格にはつながりません）。', ECO: 'お金・市場・仕事のしくみを学び、身近な選択から国の経済までを説明します。',
    PSY: '心と行動のしくみを、実験と研究の結果から学びます。', SOC: '家族・学校・会社など、人の集まりと社会のルールを学びます。',
    ANT: '世界のさまざまな暮らし方を知り、「ふつう」を問い直します。', SCI: '物質・エネルギー・地球と宇宙など、自然の基本の法則を学びます。',
    BIO: '細胞から生態系まで、生命のしくみと進化を学びます。', STA: 'データの集め方・読み方を学び、数字にだまされない目を育てます。',
    AI: 'AI のしくみ・使い方・限界と、社会への影響を学びます。', LA: '考える技術・書く力など、すべての学びの土台をつくります。', GEN: '学部をこえた幅広いテーマを学びます。',
    LAS: '人文・社会科学・理・工のうち3つ以上の学部の科目を組み合わせ、広さと深さをそなえた自分の専攻をつくります。'
  };
  /* 卒業要件の本文（2026-12-06 ひびき「卒業要件をどっかにいれればいいな」「学習ページでも見れるようにすべきかも」）：
     大学のサイト students/requirements/（在学生の方へ › 学籍 › 卒業要件）と、マイ学習の 卒業 → #grad/rules の両方がこの1つを出す（数字は FAC_REQ・MINOR_CR・学位のデータから） */
  function gradRulesHtml() {
    const P = PACKS[UNI] || PACKS.en, D = (P && P.degrees) || [], ba = D.find(d => d.id === 'ba') || { total: 120, gen: 30, after: 8 };   // 学士の基準だけ（2026-12-06 ひびき「学士　準学士区分ない。学士基準のみ」）
    const res = Math.ceil(ba.total / 4), H = FAC_REQ.hum[0];
    const pat = [['主専攻のみ', H], ['二重専攻（主専攻＋第二専攻）', H * 2], ['主専攻＋副専攻', H + MINOR_CR], ['主専攻＋副専攻2つ', H + MINOR_CR * 2]];
    return `<div class="gradrules">
      <p>卒業に必要なのは、<b>総単位</b>と、<b>教養・専攻（あれば副専攻）</b>の単位です。要件は、新入生も編入生も同じです。科目は1つ3単位が基本です。</p>
      <h2 class="group">必要な単位</h2>
      <table class="tr grades"><tr class="gch"><th></th><td>単位</td></tr>
        <tr><th>総単位</th><td><b>${ba.total}</b></td></tr>
        <tr><th>教養<span class="small">すべての学生。教養学科（専攻）とは別</span></th><td><b>${ba.gen}</b></td></tr>
        <tr><th>主専攻<span class="small">専攻ごと（下の表）</span></th><td><b>${FAC_REQ.hum[0]}〜${FAC_REQ.eng[0]}</b></td></tr>
        <tr><th>副専攻<span class="small">届け出たときだけ。1つにつき</span></th><td><b>${MINOR_CR}</b></td></tr></table>
      <p class="small">教養・専攻・副専攻に入らない科目の単位も、総単位に数えます。</p>
      <h2 class="group">教養必修（7科目）</h2>
      <p>教養 ${ba.gen} 単位のうち、<b>7つの分野の決まった7科目（${SEVEN.length * 3} 単位）</b>が教養必修です。のこりの ${ba.gen - SEVEN.length * 3} 単位は、ほかの教養科目から好きなものをえらぶ教養選択です。中世の大学の「自由七科」を、いまの学びに合わせたものです。</p>
      <table class="tr ureq"><tbody>${SEVEN.map(([k, l]) => { const x = P ? infoOf(P, gen7Id(P, k)) : null; return `<tr><th>${l}</th><td>${x && !notReady(x.sj) ? esc(x.code) + ' ' + esc(nm(x.sj)) : '<span class="small">科目を準備中（できるまでは条件に入れません）</span>'}</td></tr>`; }).join('')}</tbody></table>
      <ul class="strl small"><li>ほかの教養科目は、どれも教養選択としてとれます。</li>
        <li><b>教養学科</b>の学生も、この7科目をとります。教養学科では、これとは別に自由七科の7科目が専攻必修です。</li></ul>
      <h2 class="group">専攻ごとの必要単位</h2>
      ${majTableHtml()}
      <p class="small">区分が「教養」の科目も、その学科の科目なら、専攻に<b>9単位（3科目）まで</b>数えます（例：PHI 115 正義論入門 → 哲学）。教養学科の自分の科目（LAS）は、教養学科の専攻にそのまま数えます。</p>
      <h2 class="group">専攻の組み合わせ</h2>
      <p>入学したら、だれでも<b>自由専攻</b>です。専攻の組み合わせは4つから選べます（人文学部・社会科学部の専攻の例）。</p>
      <table class="tr grades"><tr class="gch"><th>形</th><td>専攻・副専攻の単位</td></tr>${pat.map(([l, n]) => `<tr><th>${l}</th><td><b>${n}</b></td></tr>`).join('')}</table>
      <ul class="strl"><li>主専攻・第二専攻・副専攻は、それぞれが要件をすべて満たします。副専攻2つは、1つずつ ${MINOR_CR} 単位です（2つ合わせて ${MINOR_CR * 2} 単位、ではありません）。</li>
        <li>両方の学科に入る科目は<b>主専攻に数え</b>、第二専攻・副専攻には重ねて数えません。</li>
        <li>第二専攻と副専攻は同時に取れません。</li>
        <li><b>相互認定</b>：英語学科と英語圏地域学科は、相手の学科の科目を専攻の単位に<b>9単位（3科目）まで</b>数えられます（専攻を届け出たとき）。1つの科目は1回だけ数えます（両方を二重専攻にしたときは、相手の学科の科目は数えません）。</li>
        <li>二重専攻の学位は1つで、主専攻と第二専攻の名前が書かれます。副専攻は学位ではなく、成績証明書と卒業証明書に記載されます。</li></ul>
      <h2 class="group">4年の取り方（おすすめ）</h2>
      <p>現来書院の4年は、大学院の準備ではなく、学んだことを<b>実際に使える力に仕上げる</b>1年です。<b>4年だけの必修科目はありません。</b>卒業に必要なのは、上の単位だけです。</p>
      <table class="tr ureq"><tbody>
        <tr><th>実践を深める<span class="small">おすすめ</span></th><td>専攻の300番台と、つながる他学科の300番台の科目。仕事や暮らしで使う力を仕上げます。</td></tr>
        <tr><th>分野をつなぐ<span class="small">選択</span></th><td>学際研究：実際の問題を、2つ以上の分野を合わせて考えます。</td></tr>
        <tr><th>まとめの作品<span class="small">選択</span></th><td>LA 490 卒業プロジェクト：実践のプロジェクト（問題を解く・何かをつくる）か、研究論文のどちらかで、学びを1つの作品にします。研究員や大学院を考える人に向いています。</td></tr>
        <tr><th>のこりの単位</th><td>教養選択や、興味のある科目を自由に。</td></tr></tbody></table>
      <p class="small">科目の一覧で「4年」の学期に置かれている科目も、とるかどうかは自分で決めます。</p>
      <h2 class="group">学位の名前</h2>
      <p>学位の名前は<b>主専攻の学部</b>で決まり、専攻の名前は卒業証明書に別の行で書きます（例：学士（人文学）・主専攻 哲学）。専攻を満たさずに卒業したときは 学士（教養）です。</p>
      <table class="tr ureq"><tbody>${KEI.map(([k, l]) => `<tr><th>${l}</th><td>${facDegs(k).map(g => `${g[0]}<span class="small"> · ${g[1]}</span>`).join('<br>')}</td></tr>`).join('')}</tbody></table>
      <h2 class="group">編入・ほかの大学の単位</h2>
      <ul class="strl"><li>入学のときの認定は、<b>2年編入 30単位</b>・<b>3年編入 60単位</b>です。4年編入はありません（ほかの大学で4年だった人も3年編入）。</li>
        <li>入学のあと、ほかの大学の成績を読み込んで認定することもできます（T と書かれ、GPA には入りません）。</li>
        <li>認定した単位は、先に教養に充て、残りは内容が合えば専攻・副専攻にも数えます。</li>
        <li>それぞれの専攻・副専攻の<b>半分以上</b>と、学位の単位のうち<b>最低 ${res} 単位</b>は、現来書院で修得します。</li></ul>
      <h2 class="group">成績と学期</h2>
      <ul class="strl"><li>F の科目は 0 単位です。F が少しあっても、ほかの科目で単位がそろえば卒業できます。卒業に最低の GPA はありません。</li>
        <li>ただし、コア科目（学位の必修）は合格が必要です。F なら取り直します。</li>
        <li>科目を登録して終えた学期の数も見ます：学士は 新入生 ${ba.after || 8}・2年編入 ${(ba.after || 8) - 2}・3年編入 ${(ba.after || 8) - 4} 学期。同時に学べるのは18単位まで（前の学期の GPA が 3.5 以上なら21単位まで。履修済みの科目は数えません）です。</li>
        <li>単位は、かけた時間ではなく、学習目標を身につけたかで決まります。要件がそろうと学士の学位を授与します（ふつうは4年）。</li></ul>
      <p class="small">数字は単位数です（3単位＝1科目）。専攻と副専攻の単位はいまの仮の数字で、科目がそろうにつれて見直すことがあります。</p></div>`;
  }
  const planOf = p => regOf(p).mplan || { major: '', minor: '' };
  /* 専攻の形は4つだけ（2026-12-06 ひびき「１つ専攻、二重専攻、1+副専攻、1+２つの副専攻」）：MPAT。二重専攻と副専攻はいっしょにとれない。副専攻の2つめは r.mplan.minor2 */
  /* 呼び名（2026-12-06 ひびき「その表現にしよ」）：1つめの専攻＝主専攻（first major）、2つめ＝第二専攻（second major）。二重専攻＝主専攻＋第二専攻 */
  const MPAT = [['one', '主専攻のみ'], ['dbl', '二重専攻（主専攻＋第二専攻）'], ['min1', '主専攻＋副専攻'], ['min2', '主専攻＋副専攻2つ']];
  const patOf = pl => pl.major2 ? 'dbl' : pl.minor2 ? 'min2' : pl.minor ? 'min1' : 'one';
  const minorsOf = p => [planOf(p).minor, planOf(p).minor2].filter(Boolean).map(f => minorOf(p, f));
  const minorOf = (p, f0) => { const f = f0 || planOf(p).minor; if (!f) return null; const o = majorsOf(p).find(x => x.f === f) || { f, cr: 0, up: 0, avail: 0, upAvail: 0 };
    return Object.assign({}, o, { need: MINOR_CR, ownNeed: ownNeed(MINOR_CR), met: o.cr >= MINOR_CR && o.up >= MINOR_UP && (o.own || 0) >= ownNeed(MINOR_CR), open: o.avail >= MINOR_CR && o.upAvail >= MINOR_UP }); };
  const minorNow = p => minorsOf(p).filter(o => o && o.met && !majorsOf(p).some(m => m.met && m.f === o.f)).map(o => t(fldName(o.f))).join('・');
  const majorNow = p => { if (p.id !== UNI) return nm(p, 'dept'); const m = majorsOf(p).filter(o => o.met); return m.length ? m.map(o => t(fldName(o.f))).join('・') : t('自由専攻'); };
  function regScreen(focusOn) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    setHash('register');
    if (blockedFor(pack(), 'reg')) return integBlock(pack());
    if (enrollOut(pack())) return statusPage();   // 除籍のあいだは、学籍のページで再入学してから
    const p = pack(), r = regOf(p), list = regChoices(p), rec = recommend(p), cs = curSem(p);
    const locked = new Set((r.terms[r.term] || []).filter(id => lateF(p, id)));   // 期限を過ぎて F になった科目は、今学期の成績に残る。ほかの
    // 科目はどれも自由に外せる（2026-12-05 ひびき「科目選択で科目は自由に解除できる」。前は今の学期の必須をロックしていた）。外しても、それまでの点は消えない
    const sel = new Map();   // id → 'cr'（単位）/ 'au'（単位外）
    let fullTry = false;   // 6科目の時に足そうとした → 1回だけ言う
    const dk = p.id + '|' + r.term;
    if (regScreen.draft && regScreen.draft.k === dk) regScreen.draft.sel.forEach(([id, v]) => sel.set(id, v));   // シラバスを見てもどった時は、選びかけをそのまま
    else { const au0 = (r.audit || {})[r.term] || []; (r.terms[r.term] || rec.filter(id => !au0.includes(id)).slice(0, Math.max(0, MAX_COURSES - liveIds(p, au0).length))).forEach(id => sel.set(id, 'cr')); au0.forEach(id => sel.set(id, 'au')); }   // 前の学期から続く単位外の科目も、6科目に数える
    regScreen.draft = null;
    // あなたへのおすすめ（2026-12-22 ひびき「科目追加で、学生の分析により、おすすめの科目を提供するのはどうだろうか？」）：中身は js/rec.js。画面を開いた時に1回だけ決める（足しても並びは動かない）
    const mineRec = (() => { if (regScreen.rec && regScreen.rec.k === dk && regScreen.rec.keep) { regScreen.rec.keep = false; return regScreen.rec.v; }
      let v = null; try { v = window.TW_REC ? window.TW_REC.pick(twApi(), list, new Set(sel.keys()), { pre: LA_PRE, kei: keiOf, like: likeMap() }) : null; } catch (e) { /* なくても選べる */ }
      regScreen.rec = { k: dk, v }; return v; })();
    const first = !r.terms[r.term];   // この学期にはじめて申請する時（変更ではない）
    let filter = rec.some(id => !(r.terms[r.term] || []).includes(id)) && !r.terms[r.term] ? 'rec' : 'new', edit = !!r.terms[r.term], planOpen = focusOn === 'plan';   // ふだんは「おすすめのまま申請」の1ボタン。変えたい人だけ一覧を開く（2026-12-03 ひびき「コース選択をもっとシンプルに」）
    // 週の予定（実行意図：いつ・何のあとに・何分。Gollwitzer & Sheeran 2006）。学期は申請した日から15週
    const plan = Object.assign({ days: [1, 3, 5], cue: '夜ごはんのあと', time: '', min: 15 }, r.plan || {});
    const dates = termDates(r) || termSpan(today());
    const FIL = [['all', 'すべて'], ['req', '専攻必須'], ['maj', '専攻選択'], ['gen', '教養'], ['min', '副専攻'], ['core', 'Core']];
    const card = x => {
      const id = x.sj.id, st = sel.get(id), lk = locked.has(id);
      return `<button class="regc ${st ? 'on-' + st : ''} ${lk ? 'lk' : ''}" data-id="${esc(id)}" aria-pressed="${st ? 'true' : 'false'}">
        <span class="rbox" aria-hidden="true">${lk ? '🔒' : st ? '✓' : ''}</span>
        <span class="rs"><span class="code">${esc(x.code)}</span> <b>${esc(nm(x.sj))}</b>
          <span class="tags">${closedTag(x.sj)}${x.sj.core ? '<span class="tag hon">Core</span>' : ''}${x.sj.xl ? `<span class="tag">${esc((PACKS[x.sj.xl] || {}).self || t('Liberal Arts'))}</span>` : catTag(x.sj)}${x.sj.hard ? '<span class="tag hon">Honors</span>' : ''}<span class="tag cefr">${esc(x.sj.xl ? x.lv : lvLab(p, x))}</span>${!langDept(p) && (x.sj.units || []).length && x.sj.units.every(u => (window.LA_JA || {})[u.id]) ? '<span class="tag">EN · 日本語</span>' : ''}${sjState(p, x.sj) === 'F' ? '<span class="tag f">F</span>' : ''}${st === 'au' ? `<span class="tag">${t('単位外')}</span>` : ''}</span>${nm(x.sj, 'desc') ? `<span class="rdesc">${esc(nm(x.sj, 'desc'))}</span>` : ''}</span>
        <span class="cr">${t('{0} 単位', x.sj.credits)}</span></button>`;
    };
    const planHtml = () => {
      return `<div class="plan" id="planH">
          <p class="small">${t('学ぶ曜日')}</p>
          <div class="chipsrow">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button class="fchip ${plan.days.includes(d) ? 'on' : ''}" data-d="${d}">${wdName(d)}</button>`).join('')}</div>
          <p class="small">${t('時間')}</p>
          <div class="chipsrow"><button class="fchip ${plan.fixed ? '' : 'on'}" data-fix="0">${t('いつでも')}</button><button class="fchip ${plan.fixed ? 'on' : ''}" data-fix="1">${t('時間を決める')}</button>
            ${plan.fixed ? `<label class="fld in"><span>${t('時刻')}</span><input type="time" id="ptime" value="${esc(plan.time || '21:00')}"></label>` : ''}</div>
          <p class="small">${plan.fixed ? t('決まった時間のほうが続く人に。カレンダーに入れられます。') : t('その日のうちなら、いつでも。')}</p>
          <p class="small">${t('きっかけ（任意）')}</p>
          <div class="chipsrow">${CUES.map(c => `<button class="fchip ${plan.cue === c ? 'on' : ''}" data-cue="${esc(c)}">${t(c)}</button>`).join('')}</div>
          <p class="small">${t('1回')}</p>
          <div class="chipsrow">${[10, 15, 20, 30, 45, 60].map(m => `<button class="fchip ${plan.min === m ? 'on' : ''}" data-min="${m}">${t('{0} 分', m)}</button>`).join('')}</div>
          <p class="small">${esc(runNote())}</p>
          ${plan.days.length ? `<p class="small">${t('この予定で、アプリで週 約{0}分。のこりは読む・聞くなどの自習で。', plan.days.length * plan.min)}</p>` : `<p class="small">${t('曜日を選ばなくても申請できます。あとでメニューから決められます。')}</p>`}
        </div>`;
    };
    const paint = () => {
      const live = [...sel].filter(([id]) => !finished(p, id)), doneN = sel.size - live.length - [...sel].filter(([id]) => lateF(p, id)).length;   // 履修済みは数えない（2026-12-23）
      const sum = xs => xs.filter(([, v]) => v === 'cr').reduce((a, [id]) => a + infoOf(p, id).sj.credits, 0), cr = sum(live), crAll = sum([...sel]), au = live.filter(([, v]) => v === 'au').length;
      const recL = list.filter(x => rec.includes(x.sj.id)), more = list.filter(x => !rec.includes(x.sj.id) && !x.sj.xl && (filter === 'all' || (filter === 'core' ? x.sj.core : x.sj.cat === filter)));
      const xl = list.filter(x => x.sj.xl && !rec.includes(x.sj.id) && (filter === 'all' || filter === 'gen'));
      const mine = list.filter(x => sel.has(x.sj.id));
      const warn = crAll && crAll < FT_CR ? t('12単位より少ないと、卒業が2年より先になります。') : '';
      const full = live.length >= MAX_COURSES, fullMsg = fullTry ? t('同時に学べるのは {0} 科目までです。1つ終えるか、外してから足してください。', MAX_COURSES) : '';
      fullTry = false;
      /* 選択した科目を上に・確定ボタン（2026-12-06 ひびき「科目選択の上に選択した科目があればいいだろうか」「そうする。また、確定ボタンも必要」）：
         選ぶだけでは登録されない（かごと同じ）。「確定する」で今学期の科目になる。確定のあとも、いつでも外して「変更を確定」できる（外しても点は消えない） */
      const keyOf = ([id, v]) => id + '|' + v, saved = new Set((r.terms[r.term] || []).map(id => id + '|cr').concat(((r.audit || {})[r.term] || []).map(id => id + '|au')));
      const registered = !!r.terms[r.term], changed = !registered || saved.size !== sel.size || [...sel].some(e => !saved.has(keyOf(e)));
      const selHtml = `<div class="regsel" id="regsel"><p class="rsh"><b>${t('選択した科目')}</b><span>${t('{0} / {1} 単位', cr, maxCr(p))}</span>${registered ? (changed ? `<span class="tag warn">${t('未確定の変更')}</span>` : `<span class="tag ok">${t('確定済み')}</span>`) : `<span class="tag warn">${t('未確定')}</span>`}</p>
        ${mine.length ? `<ul>${mine.map(x => `<li><span class="code">${esc(x.code)}</span><b>${esc(nm(x.sj))}</b>${sel.get(x.sj.id) === 'au' ? `<span class="tag">${t('単位外')}</span>` : ''}<span class="cr">${t('{0} 単位', x.sj.credits)}</span>${locked.has(x.sj.id) ? '<span class="tag f">F</span>' : `<button class="rx" data-id="${esc(x.sj.id)}" aria-label="${esc(t('外す') + ' ' + nm(x.sj))}">✕</button>`}</li>`).join('')}</ul>` : `<p class="small">${t('下の一覧から科目を選んでください。')}</p>`}
        <p class="small">${t('同時に学べるのは {0} 科目まで（単位外もふくむ。履修済みは数えません）。', MAX_COURSES)}${doneN ? `<b>${t('今学期の履修済み {0} 科目。', doneN)}</b>` : ''}${t('目安は {0}〜{1} 単位（1単位＝毎週1時間）。', CR_GUIDE[0], CR_GUIDE[1])}${deanOf(p) ? t('前の学期の成績が優秀（GPA {0}）なので、今学期は {1} 単位までとれます。', deanOf(p).gpa.toFixed(2), HONOR_CR) : t('上限は {0} 単位。前の学期の GPA が {1} 以上なら {2} 単位まで。', MAX_CR, HONOR_GPA, HONOR_CR)}</p>
        <p class="small">${t('選んだだけでは登録されません。「確定する」を押すと今学期の科目になります。確定のあとも、科目はいつでも外せます（それまでの点は消えません）。')}${t('また足した時は、続きの週から始まります。')}</p></div>`;
      /* 科目選択＝新しい興味を探して、選んで、試してみるページ（2026-12-05 ひびき「科目選択ページでは、新しい興味あるものを探して選んで勉強してみる。
         この経験は、一つの講座をやり通すより、自分の好きなものを探すためにでもある」）。
         上に「今学期にとる科目」（押せば外れる）と申請ボタン。下は探すための棚：おすすめ・まだ試していない分野・分野ごと・ほかの学科。
         各カードに、科目の説明1行と第1講のつかみ（💡）、「＋ とる」とシラバス。外すのはいつでも自由（点は消えない） */
      const fOf = x => { if (p.fields) { const f = p.fields.find(f => f.ids.includes(x.sj.id)); return f ? f.id : 'etc'; } return String(x.code).split(' ')[0]; };
      const fName = k => { if (p.fields) { const f = p.fields.find(f => f.id === k); return f ? f.icon + ' ' + nm(f) : t('そのほか'); } return (FLD[k] ? FLD[k][0] + ' ' + t(FLD[k][1]) : k); };
      const pool = list.filter(x => !x.sj.xl), tried = new Set(pool.filter(x => sel.has(x.sj.id) || hasCr(p, x.sj) || Object.values(r.terms).flat().includes(x.sj.id)).map(fOf));
      const fks = [...new Set(pool.map(fOf))];
      // ひと目で全部（2026-12-06 ひびき「科目がひと目で見えない」）：オンライン大学の科目一覧のように、分野ごとに1科目1行。説明とつかみは押すと開く
      const groups = fks.map(k => [k, pool.filter(x => fOf(x) === k)]).concat(list.some(x => x.sj.xl) ? [['xl', list.filter(x => x.sj.xl)]] : []);
      const drow = x => { const id = x.sj.id, st = sel.get(id), u1 = (x.sj.units || [])[0], hk = u1 ? hookOf(u1) : '', ds = nm(x.sj, 'desc') || '';
        return `<li class="drow3 ${st ? 'on' : full ? 'full' : ''}" data-mj="${majorOf(x)}" data-q="${esc([x.code, nm(x.sj), x.sj.title || '', ds, hk].join(' ').toLowerCase())}"><button class="dtk" data-id="${esc(id)}" aria-pressed="${st ? 'true' : 'false'}" aria-label="${esc((st ? t('外す') : t('とる')) + ' ' + nm(x.sj))}">${st ? '✓' : '＋'}</button>
          <details><summary><span class="code">${esc(x.code)}</span><span class="dn">${esc(nm(x.sj))}${(mineRec && mineRec.list.some(y => y.x.sj.id === id)) ? ' <span class="tag rec">' + t('おすすめ') + '</span>' : rec.includes(id) ? ' <span class="tag rec">' + t('標準') + '</span>' : ''}${st === 'au' ? ' <span class="tag">' + t('単位外') + '</span>' : ''}</span><span class="cr">${x.sj.credits}</span></summary>
            ${ds ? `<p>${esc(ds)}</p>` : ''}${hk ? `<p class="dhook">💡 ${esc(hk)}</p>` : ''}<button class="link" data-syl="${esc(id)}">${t('シラバス')} ›</button></details></li>`; };
      /* あなたへのおすすめ：深める（か固める）・つながる・広げる を1つずつ。理由はその学生の記録のことばと数字だけで書く。ふだんの一覧と同じ「＋」で足す */
      const recWhy = y => { const ja = uiLang() === 'ja', ws = y.words.map(w => ja ? '「' + (w.j || w.w) + '」' : '“' + w.w + '”').join(ja ? '' : ', '), at = [...new Set(y.words.map(w => w.at))].sort((a, b) => a - b).join(ja ? '・' : ', '), f = t(fldName(y.f));
        const s = y.kind === 'deep' ? [t('{0}は、学んだ {1} 講がよく身についています。次の科目に進めます。', f, y.lec)] : y.kind === 'base' ? [t('{0}は、学んだ {1} 講がもう少しで身につきます。同じ分野の別の科目で、土台を固められます。', f, y.lec)] : y.kind === 'wide' ? [t('{0}は、まだ学んでいない分野です。', f)] : [];
        if (y.like) s.push(t('ランダム勉強で「{0}」を面白いと答えています。', y.like));
        if (ws) s.push(t('前に学んだ{0}が、第{1}講に出てきます。', ws, at)); return s.join(ja ? '' : ' '); };
      const KIND = { deep: '深める', base: '固める', link: 'つながる', wide: '広げる' };
      const recHtml = !mineRec ? '' : mineRec.need ? `<p class="small recs0">${t('あと {0} 講できると、あなたの記録からのおすすめがここに出ます。', mineRec.need)}</p>` : !mineRec.list.length ? '' : `<section class="recs" aria-labelledby="recH"><p class="rsh"><b id="recH">${t('あなたへのおすすめ')}</b><button class="link" id="recSelf">${t('自己分析')} ›</button></p>
        <ul>${mineRec.list.map(y => { const id = y.x.sj.id, on = sel.has(id); return `<li class="${on ? 'on' : full ? 'full' : ''}"><button class="dtk" data-id="${esc(id)}" aria-pressed="${on}" aria-label="${esc((on ? t('外す') : t('とる')) + ' ' + nm(y.x.sj))}">${on ? '✓' : '＋'}</button>
          <div><p class="rk">${t(KIND[y.kind])}</p><button class="rn" data-syl="${esc(id)}"><span class="code">${esc(y.x.code)}</span> <b>${esc(nm(y.x.sj))}</b> ›</button><p class="rw">${esc(recWhy(y))}</p></div></li>`; }).join('')}</ul>
        <p class="small">${t('できた講 {0} の記録から選んでいます。目安なので、自由に選んでください。', mineRec.n)}</p></section>`;
      app.innerHTML = `
      <section class="home reg disc">
        <div class="where"><button class="back" id="regBack">← <span class="ql">${t('マイ学習')}</span></button><b class="tt">${t('科目選択')}</b></div>
        ${list.length ? `
        <div class="regbar" role="region" aria-label="${esc(t('今学期にとる科目'))}"><span class="rbi"><b>${t('{0} / {1} 科目', live.length, MAX_COURSES)}</b><span>${t('{0} / {1} 単位', cr, maxCr(p))}${au ? ' · ' + t('単位外 {0}', au) : ''}</span>${fullMsg ? `<small class="warn" role="status">${fullMsg}</small>` : warn ? `<small class="warn">${warn}</small>` : ''}</span>
          <button class="go" id="doReg" ${crAll && changed ? '' : 'disabled'}>${registered ? (changed ? t('変更を確定') : t('確定済み')) : t('確定する')}</button></div>
        ${selHtml}
        ${recHtml}
        <div class="csearch"><input type="search" id="csq" placeholder="🔍 ${esc(t('科目をさがす'))}" aria-label="${esc(t('科目をさがす'))}" value="${esc(regScreen.q || '')}" autocomplete="off"></div>
        <div class="dtabs" role="tablist" aria-label="${esc(t('学部'))}">${['all'].concat(KEI.map(k => k[0]).filter(k => groups.some(([g]) => keiOf(g) === k))).map(k => `<button role="tab" class="${(regScreen.kei || 'all') === k ? 'on' : ''}" aria-selected="${(regScreen.kei || 'all') === k}" data-kei="${k}">${k === 'all' ? t('全体') : esc(t({ hum: '人文', soc: '社会科学', nat: '理学', eng: '工学', hea: '医療保健', bus: '経営', law: '法', edu: '教育', art: '芸術', gen: '教養' }[k] || KEI.find(x => x[0] === k)[1]))}</button>`).join('')}</div>
        <p class="small cnone" id="cnone" hidden>${t('見つかりません')}</p>
        ${groups.map(([k, xs]) => { const ns = xs.filter(x => sel.has(x.sj.id)).length, ms = k !== 'xl' && MAJ[k];
          return `<details class="dgrp" id="g-${esc(k)}" data-fn="${esc((k === 'xl' ? t('ほかの学科') : fName(k)).toLowerCase())}"${(regScreen.open || new Set()).has(k) ? ' open' : ''}><summary class="dfold"><span class="dfn">${esc(k === 'xl' ? t('ほかの学科') : fName(k).replace(/^\S+\s/, ''))}<small>${t('{0} 科目', xs.length)}</small></span><span class="dsn">${ns ? t('{0} 選択', ns) : ''}</span></summary>
            ${ms ? `<div class="chipsrow dmj" role="group" aria-label="${esc(t('コース'))}">${[['all', t('すべて')]].concat(ms.map(([m, n]) => [m, t(n)])).map(([m, n]) => `<button class="fchip sm ${((regScreen.mjg || {})[k] || 'all') === m ? 'on' : ''}" data-mjg="${esc(k)}" data-mj="${m}">${esc(n)}</button>`).join('')}</div>` : ''}
            ${k === 'LAS' && pack() && pack().id === UNI ? `<p class="small dtree"><a href="${urlOf('academics/gen')}#latree">🌳 ${t('教養学の学問ツリーで見る')} →</a></p>` : ''}
            <ul class="dlist">${xs.map(drow).join('')}</ul></details>`; }).join('')}
`
        : `<p class="can">${t('いま申請できる科目がありません（受かったか、準備中です）。次の学期へ進めます。')}</p><div class="cta"><button class="go big" id="skipTerm">${t('次の学期へ')}</button></div>`}
      </section>`;
      app.querySelectorAll('[data-syl]').forEach(b => b.onclick = () => { regScreen.draft = { k: dk, sel: [...sel] }; if (regScreen.rec) regScreen.rec.keep = true; syllabus.from = 'reg'; syllabus(b.dataset.syl); });
      const rs = document.getElementById('recSelf'); if (rs) rs.onclick = () => { regScreen.draft = { k: dk, sel: [...sel] }; if (regScreen.rec) regScreen.rec.keep = true; selfPage('reg'); };
      // 科目をさがす（2026-12-06 ひびき「科目の検索機能もつける」）：番号・名前・説明・分野で、打つたびにしぼる。空の分野はかくす
      // 学科でしぼる（2026-12-06 ひびき「科目選択でまずは、学科選択するように。基本は全体」）：ふつうは全体
      // 2026-12-06 ひびき「学科は学科分類による属したものにし、系列に集める」：学科＝科目の分野（経済学・心理学…）、系列＝韓国の大学の学科分類（人文・社会・自然・工学）＋教養。全体 → 系列 → 学科
      // 学科ごとにたたむ（2026-12-06 ひびき、案 A）：学部のタブ → 学科の行（押すと科目が開く）。さがす時は、見つかった学科を開く。専攻は開いた学科の中で
      regScreen.open = regScreen.open || new Set();
      const qIn = document.getElementById('csq'), applyQ = () => {
        const q = (regScreen.q || '').trim().toLowerCase(), kk = regScreen.kei || 'all'; let any = false;
        app.querySelectorAll('.dgrp').forEach(g => { const fm = q && g.dataset.fn.includes(q), gk = g.id.slice(2), inK = kk === 'all' || keiOf(gk) === kk, mm = (regScreen.mjg || {})[gk] || 'all'; let n = 0;
          g.querySelectorAll('.drow3').forEach(li => { const on = inK && (mm === 'all' || li.dataset.mj === mm) && (!q || fm || q.split(/\s+/).every(w => li.dataset.q.includes(w))); li.hidden = !on; if (on) n++; });
          g.hidden = !n; if (n) any = true; g.dataset.q = q ? '1' : ''; g.open = q ? !!n : regScreen.open.has(gk); });
        const nn = document.getElementById('cnone'); if (nn) nn.hidden = any;
      };
      app.querySelectorAll('.dgrp').forEach(g => g.addEventListener('toggle', () => { if (g.dataset.q) return; const k = g.id.slice(2); if (g.open) regScreen.open.add(k); else regScreen.open.delete(k); }));
      if (qIn) qIn.oninput = () => { regScreen.q = qIn.value; applyQ(); };
      applyQ();
      app.querySelectorAll('[data-mjg]').forEach(b => b.onclick = () => { regScreen.mjg = Object.assign(regScreen.mjg || {}, { [b.dataset.mjg]: b.dataset.mj }); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); applyQ(); });
      app.querySelectorAll('[data-kei]').forEach(b => b.onclick = () => { regScreen.kei = b.dataset.kei; app.querySelectorAll('[data-kei]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); applyQ(); });
      app.querySelectorAll('.plan-d').forEach(d => d.ontoggle = () => { planOpen = d.open; });
      const ed = document.getElementById('editReg'); if (ed) ed.onclick = () => { edit = true; paint(); window.scrollTo(0, 0); };
      const keep = f => () => { f(); const y = window.scrollY; paint(); window.scrollTo(0, y); };
      app.querySelectorAll('[data-d]').forEach(b => b.onclick = keep(() => { const d = +b.dataset.d; plan.days = plan.days.includes(d) ? plan.days.filter(x => x !== d) : plan.days.concat(d); }));
      app.querySelectorAll('[data-cue]').forEach(b => b.onclick = keep(() => { plan.cue = plan.cue === b.dataset.cue ? '' : b.dataset.cue; }));
      app.querySelectorAll('[data-min]').forEach(b => b.onclick = keep(() => { plan.min = +b.dataset.min; }));
      app.querySelectorAll('[data-fix]').forEach(b => b.onclick = keep(() => { plan.fixed = b.dataset.fix === '1'; if (plan.fixed && !plan.time) plan.time = '21:00'; }));
      const pt = document.getElementById('ptime'); if (pt) pt.onchange = () => { plan.time = pt.value; };
      app.querySelectorAll('.fchip[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; const y = window.scrollY; paint(); window.scrollTo(0, y); });
      app.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { const g = document.getElementById('g-' + b.dataset.jump); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      app.querySelectorAll('.regc, .dtk, .regsel .rx').forEach(b => b.onclick = () => {
        const id = b.dataset.id; if (locked.has(id)) return;
        const c = infoOf(p, id).sj.credits;
        if (sel.has(id)) sel.delete(id); else if (live.length >= MAX_COURSES) fullTry = true; else sel.set(id, cr + c <= maxCr(p) ? 'cr' : 'au');
        const y = window.scrollY; paint(); window.scrollTo(0, y);
      });
      const bk = document.getElementById('regBack');   // 確定していない変更があれば、1回だけ確かめる
      if (bk) bk.onclick = () => { if (!changed || !mine.length || bk.classList.contains('sure')) return home(); bk.classList.add('sure'); bk.innerHTML = '← <span class="ql">' + t('確定せずにもどる？') + '</span>'; };
      const go = document.getElementById('doReg');
      if (go) go.onclick = () => {
        r.terms[r.term] = [...sel].filter(([, v]) => v === 'cr').map(([id]) => id);
        if (r.eds) { const on = new Set(Object.values(r.terms).flat()); Object.keys(r.eds).forEach(id => { if (!on.has(id) && !doneRec(p, infoOf(p, id) ? infoOf(p, id).sj : { id })) delete r.eds[id]; }); }   // 外した科目は、次に申請した月の版で
        r.audit = r.audit || {}; r.audit[r.term] = [...sel].filter(([, v]) => v === 'au').map(([id]) => id);
        edSync(p);   // 単位外の科目も入れてから（講ごとの免除の r.since が単位外の科目にもつくように）
        r.tl[r.term] = tlCode(p);
        if (r.plan === undefined) r.plan = { days: [1, 3, 5], cue: '夜ごはんのあと', time: '', min: 15 };   // 週の予定はマイページで変える
        r.dates = r.dates || {}; if (!r.dates[r.term]) r.dates[r.term] = dates;
        regTouch(r); save(); if (!signedOk(p) && first) letterScreen(); else if (feeOf(p).due) feePage(); else home();   // 確定のあとは学費（0ドル）へ。入学の署名は最初の申請のあとだけ（2026-12-11 ひびき「入学署名…入学時にやるだけで、変更には不要」）
      };
      const sk = document.getElementById('skipTerm');
      if (sk) sk.onclick = () => { const c = closeTerm(p); save(); termEndScreen(c); };
    };
    paint();
    const ph = focusOn === 'plan' && document.getElementById('planH');
    if (ph) ph.scrollIntoView(); else window.scrollTo(0, 0);
  }
  function termEndScreen(c) {
    const p = pack();
    const next = ['study', 'ext'].includes(phase(p));
    const r = regOf(p), redone = r.redo && r.redo[r.term], was = curriculum(p).find(l => redone ? l.id === redone : semNo(l) === Math.min(stageNo(r), 9) - 1);
    const canRedo = next && was && semNo(was) <= 6 && was.cefr && langDept(p);   // 英語の6段階（A1〜B2+）だけ
    const redoHtml = !canRedo ? '' : redone ? `<div class="redo on"><p>${t('OK！ 次の学期も {0} です。2回目は、きっと楽に感じます。', esc(was.cefr))}</p><button class="linkb" id="redo">${t('やっぱり次のレベルへ進む')}</button></div>`
      : `<div class="redo"><p>${t('むずかしかった？ 同じレベルをもう1学期やってもいいです。単位と記録はそのまま。')}</p><button class="go ghost" id="redo">${t('{0} をもう1学期やる', esc(was.cefr))}</button></div>`;
    app.innerHTML = `<section class="result">${termEndHtml(p, c)}${redoHtml}<div class="row"><button class="go ghost" id="home">${t('ホームへ')}</button>${next ? `<button class="go" id="again">${c.on ? t('科目を追加・変更') : t('次の学期の科目選択へ')}</button>` : ''}</div></section>`;
    if (canRedo) document.getElementById('redo').onclick = () => { r.redo = r.redo || {};
      if (redone) { r.rep = Math.max(0, (r.rep || 0) - 1); delete r.redo[r.term]; } else { r.rep = (r.rep || 0) + 1; r.redo[r.term] = was.id; }
      S.openLv = S.openLv || {}; S.openLv[p.id] = 'S' + curSem(p); save(); termEndScreen(c); };
    document.getElementById('home').onclick = home;
    if (next) document.getElementById('again').onclick = regScreen;
    window.scrollTo(0, 0);
  }
  const catTag = sj => (catOf(sj) ? `<span class="tag c-${catOf(sj)}">${t(CATS[catOf(sj)])}</span>` : '') + (LIB7.includes(sj.id) && pack() && pack().id === UNI ? `<span class="tag hon" title="${t('教養学科の専攻必修')}">${t('自由七科')}</span>` : '') + (gen7Of(sj) && pack() && pack().id === UNI ? `<span class="tag c-ga" title="${t('教養必修')}">${t('教養必修')}・${t(gaNm(gen7Of(sj)))}</span>` : '');
  /* 休けい（2026-12-04 ひびき「間を空ける機能をつけたらどうだろう。設定はユーザーができる」）：
     オンにした人だけ（ふつうはオフ。ひびき「デフォルトとしてオフ」）。決めた時間学んだら、授業の終わりに休けいが始まる。
     2026-12-05 ひびき「連続して勉強し続けるのは良くない。休憩時間は勉強できないようにしたい。ただこれはオフできる」：
     休けい中は授業・復習・ラッシュ・ランダム勉強を開けない（成績表・マイページは見られる）。残り時間とやさしい一言を出す。編入試験・編入テストは止めない。
     短い休けいは疲れを減らし、集中をもどす（Albulescu ほか 2022 のメタ分析）。設定はマイページ（S.brk：off / 25-5 / 50-10 / me＝自分のリズム）
     自分のリズム（2026-12-05 ひびき「学生ごとにこの勉強・休憩の時間は勉強しながら分析し提案する」）：授業・復習ごとに
     [続けて学んだ分, 正答率, 1問の秒] をこの端末（towana-lang-rhythm。ログイン中は LANG_SIDE でクラウドにも）に残し、最初の20分とくらべて
     正答率が8点以上下がるか、1問の時間が1.25倍になる所を見つける。12回分たまるまでは提案しない。決めつけず、使うかは学生が選ぶ */
  const BRKS = [['off', 0, 0], ['25', 25, 5], ['50', 50, 10]];
  const brkOf = () => { const b = S.brk || {}; if (b.k === 'me' && b.st > 0 && b.rs > 0) return ['me', b.st, b.rs]; return BRKS.find(x => x[0] === (b.k || 'off')) || BRKS[0]; };
  const RKEY = 'towana-lang-rhythm';
  const rLog = () => { try { const a = JSON.parse(localStorage.getItem(RKEY)); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  function rAdd(min, acc, sec) {
    if (!(min >= 0) || !(acc >= 0) || !(sec > 0)) return;
    const a = rLog().concat([[Math.round(min * 10) / 10, Math.round(acc * 100) / 100, Math.round(sec)]]).slice(-120);
    try { localStorage.setItem(RKEY, JSON.stringify(a)); } catch (e) { /* なし */ }
  }
  const RNEED = 12;
  function rhythm() {
    const L = rLog(), n = L.length, avg = a => a.reduce((x, y) => x + y, 0) / a.length;
    const med = a => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
    const early = L.filter(x => x[0] < 20);
    if (n < RNEED || early.length < 4) return { n };
    const base = avg(early.map(x => x[1])), baseT = med(early.map(x => x[2]));
    let seen = 0;
    for (const b of [20, 30, 40, 50, 60]) {
      const seg = L.filter(x => x[0] >= b && (b === 60 || x[0] < b + 10));
      if (seg.length < 3) continue;
      seen = b + 10;
      const a = avg(seg.map(x => x[1])), tt = med(seg.map(x => x[2]));
      if (base - a >= 0.08 || tt >= baseT * 1.25) return { n, st: b, rs: Math.max(5, Math.round(b / 5)), drop: Math.max(0, Math.round((base - a) * 100)) };
    }
    return seen ? { n, st: 50, rs: 10, fine: Math.min(seen, 60) } : { n, late: true };
  }
  const brkLeft = () => brkOf()[0] !== 'off' && S.brkEnd > Date.now() ? S.brkEnd - Date.now() : 0;
  const brkGate = () => { if (!brkLeft()) return false; breakScreen(); return true; };   // 休けい中なら授業を開かず、休けいの画面へ
  function breakCard(t0, acc, n, quiet) {   // quiet：まちがい直しの前は、休けいを出さない（全部できたあとに出す）
    const [k, st, rs] = brkOf(), now = Date.now(), gap = Math.max(rs, 10) * 60000;
    if (!S.bt || now - S.bt.last > gap) S.bt = { since: t0 || now, last: now }; else S.bt.last = now;
    if (n && t0) rAdd(((t0 + now) / 2 - S.bt.since) / 60000, acc, (now - t0) / 1000 / n);
    save();
    if (k === 'off' || quiet) return '';
    const mins = Math.round((now - S.bt.since) / 60000);
    if (mins < st) return '';
    S.brkEnd = now + rs * 60000; S.bt = { since: S.brkEnd, last: S.brkEnd }; save();
    const at = new Date(S.brkEnd).toTimeString().slice(0, 5);
    return `<div class="brkc" id="brkc"><p><b>☕ ${t('{0} minutes of study. Now a {1}-minute break.', mins, rs)}</b></p>
      <p class="small">${t('Classes open again at {0}.', at)} ${t('A short break helps you focus again. Stand up, drink water, look far away.')}</p>
      <div class="brkb"><button class="go" id="brkGo">${t('Start the break')}</button></div></div>`;
  }
  function bindBrk() {
    const g = document.getElementById('brkGo');
    if (g) g.onclick = breakScreen;
  }
  /* 学び方の工夫（2026-12-05 ひびき「学習と休憩のバランスや研究で学習効率のために改善をいれて」）：
     どれも結果の画面の小さな一言だけで、授業は止めない。マイページでひとつずつオフにできる（ふつうはオン。S.helps[k] = 0 でオフ）
     ① 1日の目安：今日 60 分をこえたら、続きは明日に分けるとよく残る（分散学習：Cepeda ほか 2006）。1日1回
     ② 夜の勉強：23時〜4時は寝ることをすすめる（睡眠中に記憶が整理される：Diekelmann & Born 2010）
     ③ 目を休める：休けいをオフにしていて、続けて20分学んだら、20秒遠くを見る（20-20-20。米国眼科学会のすすめ）
     休けいの画面にも、スマホを見ずに静かに休むと覚えたことが残りやすい（Dewar ほか 2012）を足した */
  /* ④ 体を動かす（2026-12-21 ひびき「健康かつ学習効率で研究で立証されたものをてきよう」）：休けいをオフにしていて、続けて30分学んだら、2〜3分立って歩く。
     座りっぱなしを軽い歩きで区切ると、食後の血糖が下がる（Buffey ほか 2022 Sports Medicine のメタ分析。立つだけより歩くほうが効く） */
  const HELPS = [['day', '📅', '1日の目安（60分）'], ['night', '🌙', '夜は寝ることをすすめる'], ['move', '🚶', '30分ごとに立って歩く'], ['eye', '👀', '20分ごとに目を休める']];
  const helpOn = k => !(S.helps && S.helps[k] === 0);
  function helpNote() {   // 結果の画面の一言（いちばん大事なもの1つだけ）
    const h = new Date().getHours(), m = minToday(), now = Date.now();
    if (helpOn('night') && (h >= 23 || h < 4)) return ['🌙', t('もう遅い時間です。眠っている間に、今日学んだことが記憶に整理されます。続きは明日の朝の復習で。')];
    if (helpOn('day') && m >= 60 && S.dayNote !== today()) { S.dayNote = today(); save(); return ['📅', t('今日はもう {0} 分学びました。続きは明日に分けたほうが、長く残ります。', m)]; }
    if (helpOn('move') && brkOf()[0] === 'off' && S.bt && now - S.bt.since >= 30 * 60000 && (!S.moveAt || now - S.moveAt >= 30 * 60000)) { S.moveAt = now; S.eyeAt = now; save(); return ['🚶', t('続けて30分座って学びました。2〜3分、立って歩きましょう。遠くも見ると、目も休まります。')]; }
    if (helpOn('eye') && brkOf()[0] === 'off' && S.bt && now - S.bt.since >= 20 * 60000 && (!S.eyeAt || now - S.eyeAt >= 20 * 60000)) { S.eyeAt = now; save(); return ['👀', t('続けて20分学びました。20秒だけ、遠く（6メートルほど先）を見て目を休めましょう。')]; }
    return null;
  }
  function helpBox() {
    return `<div class="clangb" id="helpBox"><p><b>${t('学び方の工夫')}</b></p>
      <div class="chipsrow">${HELPS.map(([k, e, lab]) => `<button class="fchip ${helpOn(k) ? 'on' : ''}" data-help="${k}" aria-pressed="${helpOn(k)}">${e} ${t(lab)}</button>`).join('')}</div>
      <p class="small">${t('研究にもとづく小さな一言を、授業の終わりに出します。授業は止めません。押すとオン・オフ。')}</p></div>`;
  }
  function bindHelpBox() {
    app.querySelectorAll('[data-help]').forEach(b => b.onclick = () => {
      const k = b.dataset.help; S.helps = S.helps || {}; S.helps[k] = helpOn(k) ? 0 : 1; save();
      const box = document.getElementById('helpBox'); if (box) { box.outerHTML = helpBox(); bindHelpBox(); }
    });
  }
  const KIND = ['Rest without your phone. Quiet rest helps new memories settle.', 'Your brain keeps working while you rest. This is part of learning.', 'Stand up and stretch. Look at something far away.', 'Drink some water. You did good work.', 'Close your eyes for a minute. Breathe slowly.', 'Walk a little. Moving helps memory.'];
  function breakScreen() {
    clearInterval(timer); R = null; view = 'home'; focus(true); setHash('home');
    const end = S.brkEnd > Date.now() ? S.brkEnd : Date.now();
    app.innerHTML = `<section class="home brks"><p class="k">☕ ${t('Break')}</p><p class="brkt" id="brkT"></p>
      <p class="brkk">${t(pick(KIND))}</p>
      <p class="small">${t('Classes open again when the timer ends.')} ${t('You can turn breaks off in My Page.')}</p>
      <button class="go big" id="brkBack">${t('Home')}</button></section>`;
    document.getElementById('brkBack').onclick = () => { clearInterval(timer); home(); };
    const tick = () => { const left = Math.max(0, end - Date.now()), el = document.getElementById('brkT'); if (!el) return clearInterval(timer);
      el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0');
      if (!left) { clearInterval(timer); el.textContent = t('Break over'); try { sfx.good(1); } catch (e) {} S.brkEnd = 0; save(); document.getElementById('brkBack').textContent = t('Back to study'); } };
    tick(); timer = setInterval(tick, 500);
  }
  // マイページ：休けいの設定と、自分のリズムの提案
  function brkBox() {
    const r = rhythm(), cur = brkOf();
    const chip = (k, st, rs, lab) => `<button class="fchip ${cur[0] === k ? 'on' : ''}" data-brk="${k}"${k === 'me' ? ` data-st="${st}" data-rs="${rs}"` : ''}>${lab}</button>`;
    const sug = r.st ? `<div class="rhy"><p><b>${t('Your rhythm')}</b></p>
        <p class="small">${r.fine ? t('Your answers stay steady even after {0} minutes.', r.fine) : r.drop >= 8 ? t('After about {0} minutes, your accuracy falls by {1} points.', r.st, r.drop) : t('After about {0} minutes, you answer more slowly.', r.st)} ${t('Suggestion: {0} min study · {1} min break. (from {2} classes)', r.st, r.rs, r.n)}</p>
        ${cur[0] === 'me' && cur[1] === r.st && cur[2] === r.rs ? `<p class="small">✓ ${t('You use this rhythm.')}</p>` : `<div class="chipsrow">${chip('me', r.st, r.rs, t('Use {0} + {1}', r.st, r.rs))}</div>`}</div>`
      : `<p class="small">${r.late ? t('To suggest your rhythm, Genrai needs some longer study sessions (20 minutes or more).') : t('Genrai learns your rhythm as you study: when your answers slow down or start to slip. Suggestion after {0} classes ({1} so far).', RNEED, r.n)}</p>`;
    return `<div class="clangb" id="brkBox"><p><b>${t('Breaks')}</b></p>
      <div class="chipsrow">${BRKS.map(([k, st, rs]) => chip(k, st, rs, k === 'off' ? t('Off') : t('{0} min study · {1} min break', st, rs))).join('')}${cur[0] === 'me' ? chip('me', cur[1], cur[2], t('{0} min study · {1} min break', cur[1], cur[2])) : ''}</div>
      <p class="small">${t('When it is on, a break starts after this much study, and classes stay closed until the break ends.')}</p>
      ${sug}<p class="small">${t('The rhythm record stays on this device only.')}</p></div>`;
  }
  function bindBrkBox() {
    app.querySelectorAll('[data-brk]').forEach(b => b.onclick = () => {
      const k = b.dataset.brk; S.brk = k === 'me' ? { k, st: +b.dataset.st, rs: +b.dataset.rs } : { k }; if (k === 'off') S.brkEnd = 0; save();
      const box = document.getElementById('brkBox'); if (box) { box.outerHTML = brkBox(); bindBrkBox(); }
    });
  }
  /* ランダム勉強（2026-12-04 ひびき「いろいろな話題からランダム勉強を。学生がどういうことに興味または才能があるかを分かるため」「面白いボタン一つでいい」）。
     袋から引く：13 の分野を1周するまで同じ分野は出ない（順は毎回ランダム）。読む → 「面白い！」（押さない＝ふつう）→ 2問。成績（GPA）には入れない。
     興味＝(面白い+1)/(出た回数+3)、力＝(正解+1)/(問い+2) を自分の平均とくらべる。2回より少ない分野は「まだわからない」。低い所は「まだ少ない」と書く（苦手と言わない） */
  const RND = window.LANG_RANDOM;
  const hasRand = p => !!(RND && p && p.id === 'en');
  const randSt = () => (S.rand = S.rand || { bag: [], log: [], seen: {} });
  const rfName = f => { const x = RND.fields.find(y => y[0] === f) || [f, '•', f, f]; return x[1] + ' ' + (uiLang() === 'ja' ? x[2] : x[3]); };
  function randPick() {
    const st = randSt();
    if (!st.bag.length) st.bag = shuffle(RND.fields.map(f => f[0]));
    const f = st.bag.shift(), cs = RND.cards.filter(c => c.f === f), fresh = shuffle(cs.filter(c => !st.seen[c.id]));
    save();
    return fresh[0] || cs.slice().sort((a, b) => st.seen[a.id] - st.seen[b.id])[0];
  }
  function randProfile() {
    const st = randSt(), o = {};
    st.log.forEach(([d, id, f, like, ok, n]) => { const x = o[f] = o[f] || { f, n: 0, l: 0, c: 0, q: 0 }; x.n++; x.l += like; x.c += ok; x.q += n; });
    const xs = Object.values(o).filter(x => x.n >= 2);
    xs.forEach(x => { x.int = (x.l + 1) / (x.n + 3); x.ab = (x.c + 1) / (x.q + 2); });
    const avg = xs.length ? xs.reduce((a, x) => a + x.ab, 0) / xs.length : 0;
    xs.forEach(x => { x.box = x.int >= 0.4 ? (x.ab >= avg ? 'grow' : 'nurture') : (x.ab >= avg ? 'hidden' : 'try'); });
    return { total: st.log.length, xs, unknown: RND.fields.map(f => f[0]).filter(f => !xs.some(x => x.f === f)) };
  }
  const RBOX = [['grow', '🌳', 'Grow it', 'You like it and do well'], ['nurture', '🌱', 'Nurture it', 'You like it. Skill is still growing'], ['hidden', '💎', 'Hidden talent', 'You do well, even if it is not your favorite'], ['try', '🎲', 'Try sometimes', 'Still few signals here']];
  function randProfileHtml() {
    if (!RND) return '';
    const pr = randProfile();
    if (!pr.total) return '';
    return `<div class="rprof"><h2 class="group">🎲 ${t('Your interests (Random study)')}</h2>
      <p class="small">${t('Stories read: {0}. About 30 show the overall shape. Not part of your grades.', pr.total)}</p>
      ${RBOX.map(([k, ic, nmb, why]) => { const fs = pr.xs.filter(x => x.box === k).sort((a, b) => b.int - a.int); return fs.length ? `<div class="rbox"><b>${ic} ${t(nmb)}</b><span class="small">${t(why)}</span><p>${fs.map(x => `<span class="rchip">${esc(rfName(x.f))}</span>`).join('')}</p></div>` : ''; }).join('')}
      ${pr.unknown.length ? `<p class="small">${t('Not sure yet:')} ${pr.unknown.map(f => esc(rfName(f))).join(t('・'))}</p>` : ''}</div>`;
  }
  function randomScreen() {
    if (brkGate()) return;
    clearInterval(timer); R = null; view = 'home'; focus(true); paintHead();
    const c = randPick(), qs = c.qs.map(q => ({ q: q.q, a: q.a, opts: shuffle([q.a].concat(q.bad)) }));
    let liked = 0, qi = -1, ok = 0;
    const finish = () => { const st = randSt(); st.log.push([today(), c.id, c.f, liked, ok, qs.length]); if (st.log.length > 600) st.log = st.log.slice(-600); st.seen[c.id] = Date.now(); save(); };
    const draw = () => {
      if (qi < 0) {
        app.innerHTML = `<section class="home rnd"><div class="where"><button class="back" id="back" >← <span class="ql">${t('もどる')}</span></button><b class="tt">🎲 ${t('Random study')}</b></div>
          <p class="k">${esc(rfName(c.f))}</p><h1 class="rt">${esc(c.title)}</h1>
          <p class="rtext">${esc(c.text)}</p><p class="small src">${esc(c.src)}</p>
          <div class="row"><button class="go ghost" id="rSay">🔊 ${t('Listen')}</button><button class="likeb ${liked ? 'on' : ''}" id="rLike" aria-pressed="${liked ? 'true' : 'false'}">⭐ ${t('Interesting!')}</button></div>
          <button class="go big" id="rNext">▶ ${t('{0} quick questions', qs.length)}</button></section>`;
        document.getElementById('rSay').onclick = () => speak(c.text);
        document.getElementById('rLike').onclick = () => { liked = liked ? 0 : 1; draw(); };
        document.getElementById('rNext').onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} qi = 0; draw(); };
      } else if (qi < qs.length) {
        const q = qs[qi];
        app.innerHTML = `<section class="home rnd"><div class="where"><button class="back" id="back" >← <span class="ql">${t('もどる')}</span></button><b class="tt">🎲 ${qi + 1} / ${qs.length}</b></div>
          <h2 class="rq">${esc(q.q)}</h2><div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div><div id="rAfter"></div></section>`;
        app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
          const right = q.opts[+b.dataset.i] === q.a; if (right) ok++;
          app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.i] === q.a) x.classList.add('right'); });
          if (!right) b.classList.add('wrong');
          try { right ? sfx.good() : sfx.bad(); } catch (e) {}
          document.getElementById('rAfter').innerHTML = `<button class="go big" id="rGo">${t('次へ')}</button>`;
          document.getElementById('rGo').onclick = () => { qi++; if (qi >= qs.length) finish(); draw(); };
        });
      } else {
        const pr = randProfile(), top = pr.xs.filter(x => x.box === 'grow' || x.box === 'nurture').sort((a, b) => b.int - a.int)[0];
        app.innerHTML = `<section class="home rnd"><div class="where"><button class="back" id="back" >← <span class="ql">${t('もどる')}</span></button><b class="tt">🎲 ${t('Random study')}</b></div>
          <p class="pass ${ok === qs.length ? 'ok' : ''}">${ok} / ${qs.length}${liked ? ' · ⭐ ' + t('Interesting!') : ''}</p>
          <p class="small">${t('Stories read: {0}.', pr.total)}${top ? ' ' + t('Your top interest so far: {0}', esc(rfName(top.f))) : ''}</p>
          <div class="row"><button class="go ghost" id="rHome">${t('ホームへ')}</button><button class="go" id="rMore">🎲 ${t('Another one')}</button></div></section>`;
        document.getElementById('rHome').onclick = home;
        document.getElementById('rMore').onclick = randomScreen;
      }
      const bk = document.getElementById('back'); if (bk) bk.onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} home(); };
      window.scrollTo(0, 0);
    };
    draw();
  }
  // 成績表の「弱いところを復習」（2026-12-04 研究の調べ：成績を見るだけでは伸びない。見たらすぐ弱いところを練習）：
  // まちがえた回数が多く、まだ箱が低い語から
  const weakList = () => itemsOf(pack()).filter(it => { const st = S.items[it.k]; return st && st.w > 0 && st.box < 4 && !['c', 'e'].includes(it.kind); })
    .sort((a, b) => (stat(b).w - stat(b).box) - (stat(a).w - stat(a).box) || b.star - a.star);
  function startWeak() { const list = weakList().slice(0, ROUND); if (list.length) begin({ mode: 'review', qs: list.map(it => makeQ(it)) }); }
  function startReview() {
    const list = reviewList().slice(0, ROUND);
    if (!list.length) return;
    begin({ mode: 'review', qs: list.map(it => makeQ(it)) });
  }
  /* 途中で閉じた・読み込み直した時（2026-12-03 ひびき「URLでの不正を防ぐ」）：課や閉じたテストのあいだは S.live に進み具合を置く。
     次に開いた時に残っていたら、やめるボタンと同じに扱う：課は最初の1回の点を記録、閉じたテストは1回と数える（答えていない問いはまちがい）。
     読み込み直しで、まちがえた最初の1回やテストをやり直すことはできない */
  function liveSet() {
    if (!R || !isUni(pack()) || !(R.mode === 'unit' || CLOSED.includes(R.mode))) return;
    S.live = { m: R.mode, u: R.unit ? R.unit.id : null, sj: R.sj ? R.sj.id : null, ok: R.ok, i: R.i, n: R.qs.length, d: today() };
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* なし */ }
  }
  function liveRecover() {
    const L = S.live; if (!L) return; S.live = null;
    const p = PACKS[S.lang];
    if (p && isUni(p)) {
      const r = regOf(p), sc = L.n ? Math.round(L.ok / L.n * 100) : 0, x = L.sj ? infoOf(p, L.sj) : null;
      if (L.m === 'unit' && L.i > 0 && L.u) { const k = S.lang + '|' + L.u; S.first = S.first || {}; if (S.first[k] == null) S.first[k] = sc; }
      if (L.m === 'final' && x) { S.fin = S.fin || {}; const k = finKey(p, x.sj), f = S.fin[k] = S.fin[k] || { term: r.term }; f.tries = (f.tries || 0) + 1; f.best = Math.max(f.best || 0, sc); }
      if (L.m === 'cbe' && x) { r.cbe = r.cbe || {}; if (!r.cbe[L.sj]) r.cbe[L.sj] = { d: today(), ok: false, sc }; }
      if (L.m === 'place') { if (r.term) r.retook = r.retook || today(); else { integ(p).placeBlock = shiftDay(today(), 1); integ(p).placeWhy = 'closed'; } }
      if (L.m === 'xfer') r.xfer = Object.assign({}, r.xfer || {}, { last: today(), tries: ((r.xfer && r.xfer.tries) || 0) + 1 });
      if (CLOSED.includes(L.m)) S.liveNote = { d: today(), m: L.m };
    }
    save();
  }
  function begin(r) {
    const p = pack();
    if (!['place', 'xfer'].includes(r.mode) && brkGate()) return;
    if (blockedFor(p, r.mode)) return integBlock(p);
    if (['final', 'cbe'].includes(r.mode) && isUni(p) && !signedOk(p)) return signScreen(() => begin(r));   // 成績のつく試験も、署名のあと
    if (CLOSED.includes(r.mode) && isUni(p) && !r.oath) return oathScreen(r);
    R = Object.assign({ t00: Date.now(), i: 0, ok: 0, combo: 0, maxCombo: 0, xp: 0, miss: [], marks: [], lv0: level(lxpOf(S.lang)) }, r);
    if (window.TW_WHYX) window.TW_WHYX.load((R.qs || []).map(q => q && q.it && q.it.kind === 'c' ? q.it.unit : ''));   // 選択肢ごとの理由（js/why.js）
    liveSet(); showQ();
  }
  const mult = c => c >= 8 ? 3 : c >= 5 ? 2 : c >= 3 ? 1.5 : 1;

  const focus = on => { document.body.classList.toggle('focus', on); queueMicrotask(paintTabs); };
  /* 下のタブ（2026-12-03 ひびき「モバイルでも見やすく」：Duolingo・Coursera・Khan Academy・Canvas のように、よく使う4つのページを親指の届く下に）。
     入学したあとの4ページと科目のページだけ。課・テスト・入学の画面（body.focus）では出さない。PC では上にならぶ */
  // 科目選択はタブにせず、マイ学習の下のページ（2026-12-06 ひびき「科目選択を毎学習の下に置こう」）。マイ学習の「＋ 科目を追加・変更」から入る
  /* 下のメニューは毎日使うものに（2026-12-23 ひびき、カード「毎日の学習から」）：成績・学籍・卒業は「記録」（recNav）に、検索・図鑑・ツリー・研究などは「ライブラリ」（libNav）にまとめた。
     成績・学籍・卒業の URL（#transcript・#status・#grad）と中身は変えない */
  const TABS = [['home', ['マイ学習', 'My Learning'], '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
    ['review', ['復習', 'Review'], '<path d="M4 12a8 8 0 1 1 2.6 5.9"/><path d="M4 19.5v-5h5"/>'],
    ['know', ['ライブラリ', 'Library'], '<path d="M4.5 4h5v16h-5zM9.5 4h4.5v16H9.5zM15.3 5l3.6-.9 3 15-3.6.9z"/>'],
    ['dash', ['記録', 'Records'], '<path d="M5 20v-8M12 20V5M19 20v-11M3 20h18"/>'],
    ['mypage', ['マイページ', 'My page'], '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>']];
  const TAB_OF = { dash: 'dash', transcript: 'dash', status: 'dash', grad: 'dash', 'entrance-report': 'dash', know: 'know', lab: 'know', music: 'know', tree: 'know', map: 'know', review: 'review', mypage: 'mypage', aptitude: 'mypage' };   // ほかはマイ学習（科目選択・科目のページ・シラバスなど）
  function paintTabs() {
    paintName();
    const nav = document.getElementById('tabs'); if (!nav) return;
    const p = pack(), [k, a2] = curHash().split('/');
    // 自分の学科のページ（学科紹介・教育課程）も学習ページの中から見るので、タブを出したまま「授業」に
    const on = !R && !document.body.classList.contains('focus') && !!p && isUni(p) && phase(p) !== 'new' && (['home', 'dash', 'know', 'lab', 'music', 'review', 'map', 'register', 'transcript', 'status', 'grad', 'mypage', 'syllabus', 'course', 'entrance-report', 'aptitude', 'tree'].includes(k) || (k === 'dept' && a2 === p.id));
    document.body.classList.toggle('tabbed', on); nav.hidden = !on; if (!on) return;
    const cur = TAB_OF[k] || 'home';
    nav.innerHTML = TABS.map(([id, l, d]) => `<a href="${urlOf(id)}" data-tab="${id}" ${id === cur ? 'class="on" aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${uiLang() === 'ja' ? l[0] : l[1]}</span></a>`).join('');
    nav.querySelectorAll('a').forEach(a => a.onclick = e => {
      e.preventDefault(); if (R) return; window.scrollTo(0, 0);
      const id = a.dataset.tab; if (id === 'home') home(); else if (id === 'review') reviewPage(); else if (id === 'know') knowPage('find'); else if (id === 'dash') dashPage(); else myPage();
    });
  }
  // 本文：説明のある語はタップで英語の説明（日本語はその下に小さく、押した時だけ）
  function glossHtml(text, gloss) {
    const g = {}; gloss.forEach(([w]) => { g[w.toLowerCase()] = 1; });
    // 2語以上の説明語（in the meantime など）は、まとめて1つの下線に（2026-12-03）
    const ph = gloss.map(([w]) => w).filter(w => /\s/.test(w)).sort((a, b) => b.length - a.length);
    if (ph.length) {
      const re = new RegExp('(?<![A-Za-z])(' + ph.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z])', 'i');
      return String(text).split(re).map((t, i) => i % 2 ? `<button class="gw" data-g="${esc(t.toLowerCase())}">${esc(t)}</button>` : glossWords(t, g)).join('');
    }
    return glossWords(text, g);
  }
  function glossWords(text, g) {
    // 語のすぐ後ろの句読点は語といっしょに（行の頭に「.」だけが落ちないように）
    return String(text).split(/([A-Za-z][A-Za-z'-]*[.,!?;:]*)/).map(t => {
      const m = t.match(/^([A-Za-z][A-Za-z'-]*)([.,!?;:]*)$/);
      if (!m || !g[m[1].toLowerCase()]) return esc(t);
      const b = `<button class="gw" data-g="${esc(m[1].toLowerCase())}">${esc(m[1])}</button>`;
      return m[2] ? `<span class="nw">${b}${esc(m[2])}</span>` : b;
    }).join('');
  }
  /* 読み物の形（2026-12-05 ひびき「教科書的な文ではなく、情報収集に特化した文構造」）：
     この講の答え（1行・逆ピラミッド）→ 物語と説明（短い段落・大事な語は太字）→ まとめ（箇条書き）。
     答え・まとめ・太字の語は window.LA_FMT[id] = { b, s: [], k: [], bj, sj: [], kj: [] }（英語 / 日本語）。ないときは段落を短く分けるだけ */
  const sents = (s, ja) => String(s).split(ja ? /(?<=[。！？][」』）]?)(?![」』）])/ : /(?<!\b(?:Mr|Mrs|Ms|Dr|St|Mt)\.)(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/);
  const chunks = (s, ja) => { const out = []; let cur = ''; const lim = ja ? 120 : 280;
    String(s).split('\n').forEach(par => { sents(par, ja).forEach(x => { x = x.trim(); if (!x) return; if (cur && (cur + x).length > lim) { out.push(cur); cur = x; } else cur = cur ? cur + (ja ? '' : ' ') + x : x; }); if (cur) { out.push(cur); cur = ''; } });
    return out; };
  const boldK = (h, ks) => (ks || []).reduce((acc, k) => { const e = esc(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return acc.replace(new RegExp('(^|[^\\w>])(' + e + ')', 'i'), '$1<b>$2</b>'); }, h);
  /* 書く課題（2026-12-11 授業の物差し「書く課題」：名門の授業は書いて出す課題がある）：「ためしてみよう」に自分の答えを書いて残す（任意・点にならない）。
     残したら、3つの観点で自分で確かめ（まだ・少し・できた）、見本の答え（LA_FMT の tm / tmj。ない講は「まとめとくらべる」）を見る。
     観点は講ごとに F.rb / F.rbj（3つ）で変えられる。記録は S.wr[学科|講] = { t: 文, d: 日, r: [0〜2, …] }（端末とクラウド） */
  const WR_RB = () => [t('問いに答えている'), t('この講の考えや語を正しく使っている'), t('自分の例か理由がある')];
  const wrKey = u => S.lang + '|' + u.id, wrOf = u => (S.wr || {})[wrKey(u)] || null;
  function wrAfter(u, F, ja) {
    const w = wrOf(u), rb = (ja ? F.rbj : F.rb) || WR_RB(), tm = ja ? F.tmj : F.tm, L = [t('まだ'), t('少し'), t('できた')];
    return `<p class="small wrsaved">${t('残しました（{0}）。点にはなりません。', dLong(w.d))}</p>
      <h4>${t('自分で確かめる')}</h4><ol class="wrrb">${rb.map((x, i) => `<li><span>${esc(x)}</span><span class="wrsc" role="group">${L.map((l, k) => `<button type="button" class="${(w.r || [])[i] === k ? 'on' : ''}" data-rb="${i}" data-v="${k}">${l}</button>`).join('')}</span></li>`).join('')}</ol>
      ${tm ? `<h4>${t('見本の答え（一例）')}</h4><p class="wrtm">${esc(tm)}</p>` : `<p class="small">${t('この講のまとめとくらべてみよう。')}</p>`}`;
  }
  function wrHtml(u, F, ja) {
    const w = wrOf(u);
    return `<details class="wrbox" ${w ? 'open' : ''}><summary>✍️ ${t('書いてみる（任意・点にならない）')}</summary>
      <textarea id="wrT" rows="4" maxlength="2000" placeholder="${esc(t('自分の言葉で、2〜5文'))}">${w ? esc(w.t) : ''}</textarea>
      <div class="wrrow"><span class="small" id="wrN">${w ? w.t.length : 0}</span><button type="button" class="go ghost" id="wrSave">${w ? t('書き直して残す') : t('残す')}</button></div>
      <div id="wrAfter">${w ? wrAfter(u, F, ja) : ''}</div></details>`;
  }
  function bindWr(u) {
    const ta = document.getElementById('wrT'); if (!ta) return;
    const F = (window.LA_FMT || {})[u.id] || {}, ja = !!jaU(u.id), n = document.getElementById('wrN'), box = document.getElementById('wrAfter');
    const bindRb = () => box.querySelectorAll('[data-rb]').forEach(b => b.onclick = () => { const w = wrOf(u); if (!w) return; w.r = w.r || []; w.r[+b.dataset.rb] = +b.dataset.v; save(); box.querySelectorAll(`[data-rb="${b.dataset.rb}"]`).forEach(x => x.classList.toggle('on', x === b)); });
    ta.oninput = () => { n.textContent = ta.value.trim().length; };
    document.getElementById('wrSave').onclick = () => {
      const v = ta.value.trim(); if (v.length < 10) { n.textContent = t('もう少し書いてみよう（10字から）'); return; }
      S.wr = S.wr || {}; const old = wrOf(u); S.wr[wrKey(u)] = { t: v, d: today(), r: old && old.t === v ? old.r : [] }; save();
      box.innerHTML = wrAfter(u, F, ja); bindRb(); document.getElementById('wrSave').textContent = t('書き直して残す');
    };
    bindRb();
  }
  /* 講の課題（2026-12-12 ひびき「自由七科の講座の質を１００％までに改善」→ カード「原典・練習だけで約95%」）：10分の講の外で、名門の授業の読む量と練習に近づける。
     LA_FMT[講].hw / hwj = { rd: [[題, URL, 分, 読むときの問い, 'src'（原典）か 'tb'（教科書）], …], px: [[問い, 答え, なぜ], …], pm: 1問の分（ふつう6） }。
     点にはならない（任意）。「課題をやった」で S.hw[学科|講] = 日（端末とクラウド）。期末の初見の問いは、ここで練習した力を使う */
  const HW_PM = 6, hwKey = u => S.lang + '|' + u.id;
  const hwMin = h => !h ? 0 : (h.rd || []).reduce((a, r) => a + (+r[2] || 0), 0) + (h.px || []).length * (h.pm || HW_PM);
  function hwHtml(u, F, ja) {
    const h = (ja ? F.hwj : F.hw) || F.hw; if (!h) return '';
    const done = (S.hw || {})[hwKey(u)], ic = k => k === 'tb' ? '📘' : '📜', kn = k => k === 'tb' ? t('教科書') : t('原典');
    const rd = (h.rd || []).slice().sort((x, y) => (x[4] === 'src' ? 0 : 1) - (y[4] === 'src' ? 0 : 1));   // 原典を先に
    return `<details class="sumbox hwbox"><summary><b>📚 ${t('この講の課題')}</b> <span class="small">${t('約{0}分・点にならない', hwMin(h))}${done ? ' · ✓' : ''}</span></summary>
      <p class="small">${t('講（10分）のあとに。名門の授業と同じように、読んで、解いて、自分の力にします。')}</p>
      ${rd.length ? `<ul class="hwrd">${rd.map(([tt, url, m, g, k]) => `<li><span class="hwk">${ic(k)} ${kn(k)}</span> <a href="${esc(url)}" target="_blank" rel="noopener">${esc(tt)}</a> <span class="small">${t('約{0}分', m)}</span>${g ? `<br><span class="small">${t('読むときに：')}${esc(g)}</span>` : ''}</li>`).join('')}</ul>` : ''}
      ${(h.px || []).length ? `<h4>✏️ ${t('練習問題')} <span class="small">${t('{0}問・約{1}分', h.px.length, h.px.length * (h.pm || HW_PM))}</span></h4>
      <ol class="hwpx">${h.px.map(([q, a, w]) => `<li><p>${esc(q)}</p><details><summary>${t('答えを見る')}</summary><p><b>${esc(a)}</b></p>${w ? `<p class="small">${esc(w)}</p>` : ''}</details></li>`).join('')}</ol>` : ''}
      <p class="hwdone"><button type="button" class="go ghost${done ? ' on' : ''}" id="hwDone" aria-pressed="${done ? 'true' : 'false'}">${done ? t('✓ やった（{0}）', dLong(done)) : t('課題をやった')}</button></p></details>`;
  }
  function bindHw(u) {
    const b = document.getElementById('hwDone'); if (!b) return;
    b.onclick = () => { S.hw = S.hw || {}; const k = hwKey(u); if (S.hw[k]) delete S.hw[k]; else S.hw[k] = today(); save();
      const d = S.hw[k]; b.classList.toggle('on', !!d); b.setAttribute('aria-pressed', d ? 'true' : 'false'); b.textContent = d ? t('✓ やった（{0}）', dLong(d)) : t('課題をやった'); };
  }
  /* しるしつきの本文（2026-12-23 ひびき「もっとわかりやすく大事なものをおしえてほしいの」）：'# ' 小見出し・'- ' ことばの意味・'> ' 例を1行ずつ・'? 問い ｜ 答え' 自分でやってみる1問（点にならない）・'! ' よくある思いちがい・ほかは段落。
     続いた '- ' と '> ' は1つの箱にまとめる */
  function bodyHtml(s, ks, ja) {
    const out = [], ls = String(s).split('\n').map(l => l.trim()).filter(Boolean), tk = l => { const m = /^([#\->!?]) (.*)$/.exec(l); return m ? [m[1], m[2]] : ['', l]; };
    for (let i = 0; i < ls.length; i++) {
      const [k, x] = tk(ls[i]);
      if (k === '-' || k === '>') {
        const g = [x]; while (i + 1 < ls.length && tk(ls[i + 1])[0] === k) g.push(tk(ls[++i])[1]);
        if (k === '>') out.push(`<div class="bdex">${g.map(y => `<div>${esc(y)}</div>`).join('')}</div>`);
        else out.push(`<dl class="bddef">${g.map(y => { const c = y.search(ja ? /：/ : /: /); return c < 0 ? `<div><dd>${esc(y)}</dd></div>` : `<div><dt>${esc(y.slice(0, c))}</dt><dd>${esc(y.slice(c + 1).trim())}</dd></div>`; }).join('')}</dl>`);
      } else if (k === '#') out.push(`<h4 class="bdh">${esc(x)}</h4>`);
      else if (k === '?') { const [q, a] = x.split(' ｜ '); out.push(`<div class="bdtry"><p><b>${ja ? 'やってみよう' : 'Try it'}</b>${esc(q)}</p>${a ? `<details><summary>${t('答えを見る')}</summary><p>${esc(a)}</p></details>` : ''}</div>`); }
      else if (k === '!') out.push(`<p class="bdmis"><b>${ja ? 'よくある思いちがい' : 'Common mix-up'}</b>${boldK(esc(x), ks)}</p>`);
      else out.push(`<p>${boldK(esc(x), ks)}</p>`);
    }
    return out.join('');
  }
  const PSY_I = /^psy1[01]5u/;   // 心理学概論：考える前に「この講の答え」が見えないよう、たたむ。選ぶと開く（prePick）（2027-01-02 本人「しぜんなのかそのページを検証する」）
  function passageHtml(u, full) {
    if (u.lines) return u.lines.map(([w, x]) => `<p><b>${esc(castOf(w).name)}:</b> ${glossHtml(x, u.gloss)}</p>`).join('');
    const J = jaU(u.id), F = (window.LA_FMT || {})[u.id] || {}, ja = !!J;
    const b = ja ? F.bj : F.b, sm = (ja ? F.sj : F.s) || [], ks = ja ? F.kj : F.k;
    const bd = ja ? F.bdj : F.bd;   // しるしつきの本文（2026-12-23、data/ed/edq.js TW_EDP）
    /* つまずきやすい所（2026-12-31 本人、p値の問いで「５％をこえたらどうなる」）：F.hlp / F.hlpj = [[何番めの小見出しのあとか（0から）, 題, しるしつきの文, 図（SVG、なくてよい）], …]。
       しるしつきの本文（bd）の、その小見出しの節の終わりに箱で入れる。data/ed/<科目>-help-<版>.js */
    const hlp = (ja ? F.hlpj : F.hlp) || [], hlpH = ([, h, x, fig]) => `<aside class="hlp"><p class="hlpk">${ja ? 'つまずきやすい所' : 'Sticking point'}</p><h5>${esc(h)}</h5>${fig || ''}${bodyHtml(x, ks, ja)}</aside>`;
    /* 講の絵（2027-01-02、js/fig.js・data/fig/）：小見出しのあとの決まった行か、続きの節の初めに入れる */
    const fig = (window.TW_FIG_H && window.TW_FIG_H(u.id, ja)) || { b: {}, m: {} };
    const secH = (s, i) => { const F2 = fig.b[i]; if (!F2) return bodyHtml(s, ks, ja); const ls = s.split('\n').filter(x => x.trim()); let o = '', p = 0; F2.forEach(([n, h]) => { o += bodyHtml(ls.slice(p, n + 1).join('\n'), ks, ja) + h; p = n + 1; }); return o + bodyHtml(ls.slice(p).join('\n'), ks, ja); };
    const bdH = () => { const P = bd.split(/\n(?=# )/); return P.map((s, i) => secH(s, i) + hlp.filter(z => z[0] === i).map(hlpH).join('')).join(''); };
    const body = bd ? (hlp.length || Object.keys(fig.b).length ? bdH() : bodyHtml(bd, ks, ja)) : J ? chunks(J.x, true).map(x => `<p>${boldK(esc(x), ks)}</p>`).join('')
      : u.noGloss ? chunks(u.text).map(x => `<p>${boldK(esc(x), ks)}</p>`).join('')
      : chunks(u.text).map(x => `<p>${glossHtml(x, u.gloss)}</p>`).join('');
    // 厚くした講の続きの節（2026-12-05 ひびき「経済の３つ科目のみ厚く」）：u.more / LA_JA[id].m = [[見出し, 本文], …]
    const mo = (J ? J.m : u.more) || [];
    const more = mo.map(([h, x], i) => `<h3 class="ph">${esc(h)}</h3>${fig.m[i] || ''}${chunks(x, ja).map(y => `<p>${boldK(esc(y), ks)}</p>`).join('')}`).join('');
    if (!full || (!b && !sm.length)) return body + more;
    const st = (J && J.st) || u.steps;   // 手順（番号つき）：暮らしの科目など
    /* 科目ごとの形（2026-12-06 ひびき「講座は以前とはことなり、科目ごとに学習者が理解しやすく興味を持てるように構成すべき」）：
       F.lab = { ph: [英, 日], pre: [英, 日], tr: [英, 日] } 本文・まず考える・ためすの見出し。F.pre / F.prej = [問い, [選択肢], 結果, 正解の番号（0から）]（点にならない予想・あなたならどうする）。
       正解の番号があれば、選んだあとに ✓ 正解・✗ 不正解 を出す（2026-12-24 ひびき「論理パズル、正解なのかわかりづらい」）。正解が1つに決まらない問いには書かない。
       F.tr / F.trj = 今週ためすこと・自分の勉強に使うこと など（まとめの前）。ない科目は今までどおり */
    const L = F.lab || {}, lab = (k, d) => L[k] ? L[k][ja ? 1 : 0] : d, pre = ja ? F.prej : F.pre, tr = ja ? F.trj : F.tr;
    const preH = pre ? `<section class="prebox"><h3>${esc(lab('pre', t('まず考えよう')))}</h3><p>${esc(pre[0])}</p><div class="preo"${pre[3] >= 0 ? ` data-a="${pre[3]}"` : ''}>${pre[1].map((o, i) => `<button type="button" class="preb" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div><div class="prer" role="status" hidden><p class="prev"></p><p>${esc(pre[2])}</p></div></section>` : '';
    const trH = tr ? `<section class="sumbox trybox"><h3>${esc(lab('tr', t('ためしてみよう')))}</h3><p>${boldK(esc(tr), ks)}</p>${wrHtml(u, F, ja)}</section>` : '';
    /* 講の始まり（2026-12-31 本人「それを心理学概論でやってみよう」）：F.op / F.opj = { w: なぜ学ぶか, q: 先に見る問題, o: [選択肢], a: 正解の番号, x: 答えの説明, b: いちばん大きなこと }。
       ある講では、まず考える（pre）と「この講の答え」の代わりに出す。選んでも正解は出さず、本文のあと（aheadA）で答え合わせ。記録にも点にも入れない。data/ed/<科目>-open-<版>.js */
    const op = ja ? F.opj : F.op, opH = !op ? '' : `<p class="opw"><b>${ja ? 'なぜ学ぶ？' : 'Why learn this?'}</b> ${esc(op.w)}</p>
      <section class="prebox ahead"><h3>${ja ? '先に見る問題' : 'Look at this first'}</h3><p>${esc(op.q)}</p><div class="preo">${op.o.map((o, i) => `<button type="button" class="preb" aria-pressed="false" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div><p class="small aheadn" role="status">${ja ? '予想でかまいません。点にも記録にも入りません。' : 'A guess is fine. It is not scored or recorded.'}</p></section>
      <section class="bluf big"><h3>${ja ? 'いちばん大きなこと' : 'The biggest idea'}</h3><p>${esc(op.b)}</p></section>`;
    const opA = !op ? '' : `<section class="prebox aheadA"><h3>${ja ? '先に見た問題の答え' : 'Answer to the first question'}</h3><p>${esc(op.q)}</p><p class="aheady" hidden></p><details><summary>${t('答えを見る')}</summary><p>${esc(op.x)}</p></details></section>`;
    return `${op ? opH : preH + (b ? (pre && PSY_I.test(u.id) ? `<details class="bluf blufd"><summary>${t('この講の答え')}<small>${ja ? '先に考えてから開く' : 'think first, then open'}</small></summary><p>${boldK(esc(b), ks)}</p></details>` : `<section class="bluf"><h3>${t('この講の答え')}</h3><p>${boldK(esc(b), ks)}</p></section>`) : '')}<h3 class="ph">${esc(lab('ph', t('物語と説明')))}</h3>${body}${more}${opA}${st ? `<section class="sumbox stepbox"><h3>${t('手順')}</h3><ol>${st.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>` : ''}${trH}${sm.length ? `<section class="sumbox"><h3>${t('まとめ')}</h3><ul>${sm.map(x => `<li>${boldK(esc(x), ks)}</li>`).join('')}</ul></section>` : ''}${hwHtml(u, F, ja)}`;
  }
  function bindGloss(u, box) {
    const g = {}; u.gloss.forEach(([w, m, , def]) => { g[w.toLowerCase()] = [def, m]; });
    app.querySelectorAll('.gw').forEach(b => b.onclick = () => {
      const [def, m] = g[b.dataset.g]; app.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
      box.innerHTML = `<b>${esc(b.textContent)}</b> — ${esc(def)}${enOnly() ? '' : ` <button class="hintb" type="button" id="gjp">日本語</button><span class="jp" hidden>${esc(m)}</span>`}`; box.hidden = false;
      const gj = document.getElementById('gjp'); if (gj) gj.onclick = e => { e.target.nextElementSibling.hidden = false; e.target.remove(); };
    });
  }
  /* ---------- ストーリー（声つきの会話。1回目は聞くだけ、2回目は読みながら、3回目はまねして言う） ---------- */
  const castOf = id => ((pack().cast || {})[id]) || { e: '🙂', name: id, pitch: 1 };
  let playTok = 0;
  function playLines(from) {
    const tok = ++playTok, u = R.playU || R.story;
    const step = i => {
      if (tok !== playTok || !R || (R.playU || R.story) !== u) return;
      app.querySelectorAll('.pl').forEach(el => el.classList.toggle('on', +el.dataset.i === i));
      if (i >= u.lines.length) return;
      const el = app.querySelector(`.pl[data-i="${i}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      const [w, x] = u.lines[i];
      speak(x, { pitch: castOf(w).pitch, onend: () => setTimeout(() => step(i + 1), 350) });
    };
    step(from || 0);
  }
  /* 聞き取りの科目（2026-12-06、data/c-brl.js）：u.pre＝聞く前のねらい（1回目に出す）、u.rule＝この講の音 { n: 説明, ex: [[ゆっくり, ふつうの速さ], …] }（2回目から出す） */
  const ruleN = r => uiLang() === 'ja' ? r.n : (r.nT || r.n);
  const ruleHtml = r => `<section class="srule"><h3>${t(r.h || 'この講の音')}</h3><p>${esc(ruleN(r))}</p><table><tbody>${r.ex.map(([a, b]) => `<tr><td>${esc(a)}</td><td aria-hidden="true">→</td><td><b>${esc(b)}</b></td></tr>`).join('')}</tbody></table></section>`;
  function storyScreen() {
    focus(true);
    const u = R.story, voice = canSpeakNow();
    if (!voice && R.pass === 1) R.pass = 2;   // 声がない端末は聞くだけの回をとばす
    const pass = R.pass, PASS_L = { 1: t('1回目：聞くだけ（字は見ないで）'), 2: t('2回目：読みながら聞く（線の語はタップ）'), 3: t('3回目：まねして言う（シャドーイング）') };
    app.innerHTML = `
      <section class="play story">
        <div class="bar"><button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button><b class="rt">${esc(nm(u))}</b>
          ${voice ? `<button class="say ${S.slow ? 'on' : ''}" id="slow" aria-pressed="${S.slow ? 'true' : 'false'}" aria-label="${t('ゆっくり')}">🐢</button>` : ''}</div>
        <p class="qlabel">${PASS_L[pass]}</p>
        ${(pass === 1 || (pass === 2 && !voice)) && u.pre ? `<p class="spre"><span aria-hidden="true">🎯</span> ${t('聞く前に')}${uiLang() === 'ja' ? '：' : ': '}<b>${esc(u.pre)}</b></p>` : ''}${pass >= 2 && u.rule ? ruleHtml(u.rule) : ''}
        <ol class="strip">${u.lines.map(([w, x], i) => { const c = castOf(w); return `<li class="pl ${c.side || ''}" data-i="${i}"><span class="av" aria-hidden="true">${esc(c.e)}</span>
          <div class="bub"><small>${esc(c.name)}</small><p>${pass === 1 ? '<span class="dots">• • •</span>' : glossHtml(x, u.gloss)}</p>
          ${pass >= 2 && voice ? `<button class="say small" data-line="${i}" aria-label="${t('読み上げ')}">🔊</button>` : ''}${pass === 3 && canMic() ? `<button class="say small" data-mic="${i}" aria-label="${t('🎤 話す')}">🎤</button><span class="sc" id="sc${i}"></span>` : ''}</div></li>`; }).join('')}</ol>
        ${u.next ? `<p class="cliff">${pass === 3 ? esc(nm(u, 'next')) : ''}</p>` : ''}
        <p class="gloss" id="gloss" hidden></p>
        ${pass > 1 ? srcHtml(u) : ''}
        <div class="cta"><div class="row">${voice ? `<button class="go ghost" id="playAll">▶ ${t('もう一度聞く')}</button>` : ''}<button class="go" id="snext">${pass < 3 ? t('つぎへ') : t('問題へ')}</button></div></div>
      </section>`;
    quitGuard(document.getElementById('quit'), () => { playTok++; try { speechSynthesis.cancel(); } catch (e) { /* なし */ } home(); });
    const sl = document.getElementById('slow'); if (sl) sl.onclick = () => { S.slow = !S.slow; save(); sl.classList.toggle('on', !!S.slow); sl.setAttribute('aria-pressed', S.slow ? 'true' : 'false'); };
    const pa = document.getElementById('playAll'); if (pa) pa.onclick = () => playLines(0);
    app.querySelectorAll('[data-line]').forEach(b => b.onclick = () => { playTok++; const [w, x] = u.lines[+b.dataset.line]; speak(x, { pitch: castOf(w).pitch }); });
    app.querySelectorAll('[data-mic]').forEach(b => b.onclick = () => {
      const i = +b.dataset.mic, out = document.getElementById('sc' + i); let rec; try { rec = new SR(); } catch (e) { return; }
      rec.lang = curLang(); rec.maxAlternatives = 3; out.textContent = '…';
      rec.onresult = e => { const alts = Array.from(e.results[0] || []).map(a => a.transcript); const sc = alts.length ? Math.max(...alts.map(a => matchScore(u.lines[i][1], a))) : 0; out.textContent = sc >= 0.7 ? '✓' : '△'; out.className = 'sc ' + (sc >= 0.7 ? 'ok' : 'ng'); };
      rec.onerror = () => { out.textContent = ''; }; try { rec.start(); } catch (e) { out.textContent = ''; }
    });
    bindGloss(u, document.getElementById('gloss'));
    document.getElementById('snext').onclick = () => { playTok++; try { speechSynthesis.cancel(); } catch (e) { /* なし */ } if (pass < 3) { R.pass = pass + 1; storyScreen(); } else { R.storyDone = true; showQ(); } };
    window.scrollTo(0, 0);
    if (voice && pass < 3) setTimeout(() => playLines(0), 400);
  }
  /* 授業の最後の「使ってみる」：この島の語と形が出てくる短い場面。聞いて、自分の役（ミナ）のせりふをまねして言う（シャドーイング・ロールプレイ）。
     流れ：教える（カード）→ 練習（問い）→ 確認（灯台の問い）→ 使ってみる（場面）（2026-12-02 ひびき「全部改善したい」） */
  function sceneScreen() {
    focus(true);
    const sc = R.scene, voice = canSpeakNow(), mic = canMic(); R.playU = sc; logAdd('ko');
    const me = (sc.lines.find(([w]) => castOf(w).side === 'me') || ['M'])[0], meName = castOf(me).name;
    app.innerHTML = `
      <section class="play story scene">
        <div class="bar"><button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button><b class="rt">${esc(sc.icon || '')} ${esc(nm(sc))}</b>
          ${voice ? `<button class="say ${S.slow ? 'on' : ''}" id="slow" aria-pressed="${S.slow ? 'true' : 'false'}" aria-label="${t('ゆっくり')}">🐢</button>` : '<span></span>'}</div>
        <p class="qlabel">${t('使ってみる')} · ${voice ? t('聞いてから、{0}のせりふをまねして言う', esc(meName)) : t('{0}のせりふを声に出して読む', esc(meName))}</p>
        <ol class="strip">${sc.lines.map(([w, x], i) => { const c = castOf(w), mine = w === me; return `<li class="pl ${c.side || ''}" data-i="${i}"><span class="av" aria-hidden="true">${esc(c.e)}</span>
          <div class="bub"><small>${mine ? t('あなた') + ' · ' : ''}${esc(c.name)}</small><p>${esc(x)}</p>
          ${voice ? `<button class="say small" data-line="${i}" aria-label="${t('読み上げ')}">🔊</button>` : ''}${mine && mic ? `<button class="say small" data-mic="${i}" aria-label="${t('🎤 話す')}">🎤</button><span class="sc" id="sc${i}"></span>` : ''}</div></li>`; }).join('')}</ol>
        ${isUni(pack()) ? `<p class="aitalk"><button class="back" id="aiTalk">💬 ${t('AI と話してみる')}</button></p>` : ''}
        <div class="cta"><div class="row">${voice ? `<button class="go ghost" id="playAll">▶ ${t('もう一度聞く')}</button>` : ''}<button class="go" id="snext">${t('おわり')}</button></div></div>
      </section>`;
    const stop = () => { playTok++; try { speechSynthesis.cancel(); } catch (e) { /* なし */ } };
    quitGuard(document.getElementById('quit'), () => { stop(); R.sceneDone = true; finish(); });
    const sl = document.getElementById('slow'); if (sl) sl.onclick = () => { S.slow = !S.slow; save(); sl.classList.toggle('on', !!S.slow); sl.setAttribute('aria-pressed', S.slow ? 'true' : 'false'); };
    const pa = document.getElementById('playAll'); if (pa) pa.onclick = () => playLines(0);
    app.querySelectorAll('[data-line]').forEach(b => b.onclick = () => { playTok++; const [w, x] = sc.lines[+b.dataset.line]; speak(x, { pitch: castOf(w).pitch }); });
    app.querySelectorAll('[data-mic]').forEach(b => b.onclick = () => {
      const i = +b.dataset.mic, out = document.getElementById('sc' + i); let rec; try { rec = new SR(); } catch (e) { return; }
      stop(); rec.lang = curLang(); rec.maxAlternatives = 3; out.textContent = '…';
      rec.onresult = e => { const alts = Array.from(e.results[0] || []).map(a => a.transcript); const ok = alts.length && Math.max(...alts.map(a => matchScore(sc.lines[i][1], a))) >= 0.7; out.textContent = ok ? '✓' : '△'; out.className = 'sc ' + (ok ? 'ok' : 'ng'); if (ok) logAdd('ko'); };
      rec.onerror = () => { out.textContent = ''; }; try { rec.start(); } catch (e) { out.textContent = ''; }
    });
    document.getElementById('snext').onclick = () => { stop(); R.sceneDone = true; finish(); };
    const ai = document.getElementById('aiTalk'); if (ai) ai.onclick = () => { stop(); talkScreen(sc, me); };
    window.scrollTo(0, 0);
    if (voice) setTimeout(() => playLines(0), 400);
  }
  /* AI と話す（ロールプレイ）：場面の相手の役を AI（Gemini）が演じ、学生は自分のことばで続ける。英語だけ・短い文。
     まちがいは相手の返事のあとに「こう言うと自然」を1つだけ（人ではなく文へのフィードバック）。キーはこの端末だけ（hb-gemini-key、uso と同じ） */
  const AIKEY = 'hb-gemini-key', AIMAX = 6;
  const aiKey = () => { try { return localStorage.getItem(AIKEY) || ''; } catch (e) { return ''; } };
  function aiAsk(prompt) {
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': aiKey() },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.8 } })
    }).then(r => r.json().then(d => {
      if (!r.ok) throw new Error((d && d.error && d.error.message) || 'HTTP ' + r.status);
      const tx = ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(x => x.text || '').join('').replace(/^```(?:json)?\s*|\s*```$/g, '');
      return JSON.parse(tx);
    }));
  }
  function talkScreen(sc, me) {
    focus(true);
    const other = (sc.lines.find(([w]) => w !== me) || ['J'])[0], oc = castOf(other), mc = castOf(me);
    const lv = (lvNow(pack()) || {}).cefr || 'A1', T = R.talk = R.talk && R.talk.sc === sc ? R.talk : { sc, msgs: [], busy: false, err: '' };
    const voice = canSpeakNow(), mic = canMic();
    const prompt = () => [
      `You are ${oc.name}, talking with ${mc.name} (an English learner at CEFR ${lv}) in this situation: "${nm(sc)}".`,
      `The situation starts like this:\n${sc.lines.map(([w, x]) => castOf(w).name + ': ' + x).join('\n')}`,
      'Continue the conversation naturally as ' + oc.name + '. Rules:',
      `- Use only very easy English for ${lv} learners. 1 or 2 short sentences (under 12 words each). End with a simple question so the learner can answer.`,
      '- Use only English. Never use any other language. Be warm and friendly.',
      `- If the learner's last message has a clear grammar or word mistake, put one natural corrected version of their sentence in "fix". Otherwise "fix" is "".`,
      `- This is turn ${T.msgs.filter(m => m.me).length} of ${AIMAX}. On turn ${AIMAX}, say goodbye kindly and do not ask a question.`,
      'Reply as JSON: {"reply": "...", "fix": "..."}',
      'Conversation so far:', ...T.msgs.map(m => (m.me ? mc.name : oc.name) + ': ' + m.text)
    ].join('\n');
    const send = () => {
      T.busy = true; T.err = ''; paint();
      aiAsk(prompt()).then(o => {
        const last = T.msgs.filter(m => m.me).pop(); if (last && o.fix && o.fix.trim() && o.fix.trim() !== last.text.trim()) last.fix = o.fix.trim();
        T.msgs.push({ text: String(o.reply || '').trim() }); T.busy = false; paint(); if (voice) speak(o.reply, { pitch: oc.pitch });
      }).catch(e => { T.busy = false; T.err = String(e.message || e).slice(0, 140); paint(); });
    };
    const paint = () => {
      const key = aiKey(), done = T.msgs.filter(m => m.me).length >= AIMAX;
      app.innerHTML = `
      <section class="play story scene talk">
        <div class="bar"><button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button><b class="rt">💬 ${esc(nm(sc))}</b><span class="tag ai" title="AI allowed">🤖 AI OK</span></div>
        ${!key ? `<div class="aikey"><p>${t('AI と話すには、Google Gemini の API キーが要ります。キーはこの端末だけに保存します。')}</p>
          <label class="fld"><span>Gemini API key</span><input id="aik" type="password" autocomplete="off"></label><button class="go" id="aiks">${t('保存')}</button></div>`
        : `<p class="qlabel">${t('あなたは {0}。{1} と自由に話してみよう（{2}回まで）', esc(mc.name), esc(oc.name), AIMAX)}</p>
        <ol class="strip">${T.msgs.map(m => { const c = m.me ? mc : oc; return `<li class="pl ${m.me ? 'me' : ''}"><span class="av" aria-hidden="true">${esc(c.e)}</span><div class="bub"><small>${esc(c.name)}</small><p>${esc(m.text)}</p>${m.fix ? `<p class="fix">💡 ${t('こう言うと自然：')}<b>${esc(m.fix)}</b></p>` : ''}${!m.me && voice ? `<button class="say small" data-say="${esc(m.text)}" aria-label="${t('読み上げ')}">🔊</button>` : ''}</div></li>`; }).join('')}
          ${T.busy ? `<li class="pl"><span class="av">${esc(oc.e)}</span><div class="bub"><p><span class="dots">• • •</span></p></div></li>` : ''}</ol>
        ${T.err ? `<p class="small warn">${t('うまくつながりませんでした。')} ${esc(T.err)}</p>` : ''}
        ${done ? `<p class="small">${t('おつかれさま！ 会話はここまで。')}</p>` : `<div class="talkin"><input id="tin" type="text" autocomplete="off" placeholder="${t('英語で書く')}" ${T.busy ? 'disabled' : ''}>${mic ? `<button class="say" id="tmic" aria-label="${t('🎤 話す')}">🎤</button>` : ''}<button class="go" id="tsend" ${T.busy ? 'disabled' : ''}>${t('送る')}</button></div>`}
        <p class="foot">${t('あなたの文は返事を作るために Google Gemini に送られます。')}</p>`}
        <div class="cta"><button class="go ghost" id="tback">${t('おわり')}</button></div>
      </section>`;
      const $ = id => document.getElementById(id);
      $('tback').onclick = () => { try { speechSynthesis.cancel(); } catch (e) { /* なし */ } R.sceneDone = true; finish(); };
      quitGuard($('quit'), $('tback').onclick);
      if ($('aiks')) $('aiks').onclick = () => { const v = $('aik').value.trim(); if (!v) return; try { localStorage.setItem(AIKEY, v); } catch (e) { /* なし */ } paint(); if (!T.msgs.length) send(); };
      app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { pitch: oc.pitch }));
      const go = () => { const v = ($('tin').value || '').trim(); if (!v || T.busy) return; T.msgs.push({ me: true, text: v.slice(0, 200) }); logAdd('ko'); send(); };
      if ($('tsend')) { $('tsend').onclick = go; $('tin').onkeydown = e => { if (e.key === 'Enter') go(); }; }
      if ($('tmic')) $('tmic').onclick = () => { let rec; try { rec = new SR(); } catch (e) { return; } rec.lang = curLang(); rec.onresult = e => { const a = (e.results[0] || [])[0]; if (a) $('tin').value = a.transcript; }; try { rec.start(); } catch (e) { /* なし */ } };
      const st = app.querySelector('.strip'); if (st && st.lastElementChild) st.lastElementChild.scrollIntoView({ block: 'nearest' });
    };
    paint();
    if (aiKey() && !T.msgs.length) send();
  }
  // 教材の出典（2026-12-03 ひびき「記事やストーリーは根拠を」）：src があればそれ、なければ「現来のオリジナル（AI を使って作成）」
  /* 編入試験の結果と分析（2026-12-03 ひびき「編入試験の結果、分析も見れたら良いな」）：レベルごと・分野ごとの正答、強み・弱み、
     試験英語に多い形（読む・語彙は強く、聞くが弱い）なら補講をすすめる */
  const BRIDGE_FOR = { vocab: ['brr'], listen: ['brl', 'brs'], read: ['brf'], sent: ['brc'] };
  function placeReport() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('entrance-report');
    const p = pack(), r = regOf(p), all = r.tests || [], x = all[all.length - 1] || { d: r.placed, sk: r.place || {}, th: r.theta, top: r.top, st: null }, sk = x.sk || {};
    const pct = k => sk[k] && sk[k][1] ? sk[k][0] / sk[k][1] : null, ks = Object.keys(SKILLS).filter(k => pct(k) != null);
    const strong = ks.filter(k => pct(k) >= 0.8), weak = ks.filter(k => pct(k) < 0.8).sort((a, b) => pct(a) - pct(b));
    const exam = (pct('read') || 0) >= 0.7 && (pct('vocab') || 0) >= 0.7 && pct('listen') != null && pct('listen') < Math.min(pct('read'), pct('vocab')) - 0.15;
    const brs = [...new Set(weak.flatMap(k => BRIDGE_FOR[k] || []))].map(id => infoOf(p, id)).filter(y => y && !y.sj.soon && !hasCr(p, y.sj));
    const st = x.st || [];
    app.innerHTML = `
      <section class="home preport">
        <div class="where"><button class="back" id="back" >← <span class="ql">${t('もどる')}</span></button><b class="tt">${t('編入試験の結果と分析')}</b></div>
        <p class="small">${x.d ? esc(dShort(x.d)) : ''}${x.n ? ' · ' + t('{0} 問', x.n) : ''}${all.length > 1 ? ' · ' + t('受け直しをふくめて {0} 回', all.length) : ''}</p>
        <p class="pass ok">${x.top ? t('{0} まで合格', esc(x.top)) + ' · ' : ''}${t('{0}年生', x.year || r.yr || 1)}</p>
        ${st.length ? `<h2 class="group">${t('レベルごと')}</h2><div class="scale">${st.map(([c, , , g]) => `<span class="${g ? 'got' : ''}">${esc(c)}</span>`).join('')}${x.th != null ? `<i style="left:${Math.max(0, Math.min(100, (x.th + 0.5) / st.length * 100))}%"></i>` : ''}</div>
          <table class="tr">${st.map(([c, ok, n, g]) => `<tr class="${g ? 'got' : ''}"><th>${esc(c)}</th><td>${n ? ok + ' / ' + n : '—'}</td><td>${g ? t('合格') : n ? t('まだ') : t('出題なし')}</td></tr>`).join('')}</table>` : ''}
        <h2 class="group">${t('分野ごと')}</h2>${skillTable(sk)}
        ${strong.length ? `<p class="can"><b>${t('強み')}</b>: ${strong.map(k => t(SKILLS[k])).join(t('・'))}</p>` : ''}
        ${weak.length ? `<p class="can"><b>${t('のばしたいところ')}</b>: ${weak.map(k => t(SKILLS[k])).join(t('・'))}</p>` : ''}
        ${exam ? `<div class="inote soft"><p>${t('読む・語彙は強く、聞くが弱めです。入試の英語で学んだ人によくある形です。音と会話の補講が、ちょうどこのために作ってあります。')}</p></div>` : ''}
        ${brs.length ? `<h2 class="group">${t('おすすめの補講')}</h2><ul class="regpick">${brs.map(y => `<li><span class="code">${esc(y.code)}</span> <b>${esc(nm(y.sj))}</b><span class="cr">${t('{0} 単位', y.sj.credits)}</span></li>`).join('')}</ul>
          <button class="linkb" id="toReg">${t('科目選択で選ぶ')}</button>` : ''}
        <p class="foot">${t('編入試験は、答えに合わせてむずかしさが変わります（正しければ上、まちがえれば下）。最後に、答えの重みつきでレベルを推定します。結果は受け直し（1回）の高いほうを使います。')}</p>
      </section>`;
    document.getElementById('back').onclick = home;
    const tr = document.getElementById('toReg'); if (tr) tr.onclick = () => regScreen();
    window.scrollTo(0, 0);
  }
  /* シラバス（科目ごと）：目標・評価の配分と方法・出席・AI の使い方・教材と出典。アメリカの大学のシラバスの形 */
  function syllabus(id) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('syllabus/' + id);
    const p = pack(), x = infoOf(p, id), sj = x.sj, g = gradingOf(sj), us = sj.units || [];
    const row = (a, b) => `<tr><th>${a}</th><td>${b}</td></tr>`;
    edSync(p); const took = edTook(p, id);
    app.innerHTML = `
      <section class="home syllabus">
        <div class="where"><button class="back" id="back" >← <span class="ql">${t('もどる')}</span></button><b class="tt">${t('シラバス')}</b></div>
        <p class="small"><span class="code">${esc(x.code)}</span> · ${t('{0} 単位', sj.credits)}${crHold(sj) ? t('（単位は準備中）') : ''}（${crHours(sj.credits)}）· ${t(CATS[catOf(sj)])}${gen7Of(sj) && pack().id === UNI ? ' · ' + t('教養必修（{0}）', t(gaNm(gen7Of(sj)))) : ''} · ${t('{0}年の科目', yearOf(x.l))}${langDept(pack()) || sj.xl ? ' · ' + t('英語のレベル') + ' ' + esc(x.lv) : ''}${sj.tlv ? ' · ' + t('目標 {0}', esc(sj.tlv)) : ''}</p>
        <h1 class="syt">${esc(nm(sj))}</h1>
        ${endedBox(p, sj)}
        <p class="small edl">${esc(edName(edFor(sj, today().slice(0, 7))))}${took && took !== edFor(sj, today().slice(0, 7)) ? ' · ' + ((regOf(p).pre || {})[id] ? t('あなたが学ぶ版：{0}（新しい版を選びました）', esc(edName(took))) : t('あなたが受け始めた版：{0}', esc(edName(took)))) : ''}</p>
        ${nm(sj, 'desc') ? `<p class="sydesc">${esc(nm(sj, 'desc'))}</p>` : ''}
        ${sj.pow ? `<p class="sypow"><b>${uiLang() === 'ja' ? '鍛える力' : 'Skill you build'}</b>${uiLang() === 'ja' ? '：' : ': '}${esc(sj.pow[uiLang() === 'ja' ? 0 : 1])}</p>` : ''}
        <h2 class="group">${t('この科目でできるようになること')}</h2>
        <ul class="syl-l">${(sj.goals || us.map(u => [nm(u)])).map(([gl]) => `<li>${esc(gTxt(gl))}</li>`).join('')}</ul>
        ${sj.goals ? `<p class="small">${t('単位は、かけた時間ではなく、学習目標を身につけたかで決まります。講のクイズと期末試験が、目標ごとに確かめます。時間は目安で、人によってちがいます。')}</p>` : ''}
        <h2 class="group">${t('評価の方法')}</h2>
        <table class="tr">${row(t('毎週の課のクイズ'), g.quiz ? g.quiz + '% · ' + t('各課の最初の1回の点') : t('成績に入りません · まちがえた問いだけを、できるまでもう一度'))}${sj.goals ? row(t('期末試験'), g.final + '% · ' + t('目標ごとに出題。学期中に再試験1回（最高 B-）')) : ''}${row(t('合格の基準'), t(crHold(sj) ? '80 以上で合格（B-）。A 93・A- 90・B+ 87・B 83' : '80 以上で単位（B-）。A 93・A- 90・B+ 87・B 83'))}</table>
        <p class="small">${sj.goals ? (!g.quiz ? t('クイズは練習です。まちがえても大丈夫。まちがえた問いだけをその場でもう一度解いて、全部できたら次の講へ。点数は出しません。講は第1〜14講まで、どれからでも受けられます。成績を信頼できるものにするため、成績は期末試験で決めます。') : g.final > g.quiz ? t('成績を信頼できるものにするため、どの科目も期末を重くしています。') : g.quiz > g.final ? t('この科目は経験を積む科目なので、毎週の課を重くしています。') : t('毎週の課と期末を同じ重さで見ます。')) : t('期末試験はありません。課のクイズだけで評価します。')}</p>
        <h2 class="group">${t('15週の流れ')}</h2>
        <p class="small">${t('第1〜14週：毎週1講とクイズ。第15週：期末試験。中間試験はありません。')} ${sj.goals ? t('講の半分を終えたら、成績に入らない練習テストと準備チェックで期末にそなえます。') + ' ' : ''}${us.length < LECTURES ? t('いま開いている講：{0} / {1}（学期の中で足していきます）', us.length, LECTURES) : ''}</p>
        <h2 class="group">${t('出席')}</h2>
        <p class="small">${t('週ごとの出席を成績表に記録します（成績には入りません）。')}</p>
        <h2 class="group">${t('AI と手助け')}</h2>
        <p class="small">${t('課とクイズは自分の力で。期末試験は閉じたテストです。「Use it」の AI ロールプレイは自由に使えます。')} <a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p>
        <h2 class="group">${t('教材と出典')}</h2>
        <ul class="syl-l">${us.map(u => `<li><b>${esc(nm(u))}</b>${u.src || u.lines || u.text ? `<br><span class="small">${u.src ? esc(u.src) : t(u.lines ? '現来書院のオリジナル（AI を使って作成）。人物と出来事は架空です。' : '現来書院のオリジナル（AI を使って作成）。')}</span>` : ''}</li>`).join('')}</ul>
        ${sj.tts ? `<p class="small">${t('授業は英語で行います。読み上げはその言語の声です。')}</p>` : ''}
        <h2 class="group">${t('版と改善')}</h2>
        <p class="small">${t('科目の内容は、月の区切りで直したり新しくしたりします（変えない月もあります）。誤字の直しはいつでも。')} ${t('学習目標と合格基準（80%）はどの版でも同じです。月ごとに変わるのは例・話・データ・説明・問題だけです。')} ${t('あなたが学ぶのは、受講を申請した月の版です。学期の途中で新しい版が出ても、申請した版のまま終えられます。')} ${t('用意ずみの新しい版があれば、科目のページで選んで先に学べます（いつでももどせます）。')}</p>
      </section>`;
    const fromReg = syllabus.from === 'reg'; syllabus.from = '';
    document.getElementById('back').onclick = fromReg ? () => regScreen() : home;
    app.querySelectorAll('.endbox [data-syl]').forEach(b => b.onclick = () => syllabus(b.dataset.syl));   // 閉講の代わりの科目
    window.scrollTo(0, 0);
  }
  const rdHtml = u => u.rd ? `<p class="src rd">📖 ${t('もっと読む：')}<a href="${esc(u.rd[1])}" target="_blank" rel="noopener">${esc(u.rd[0])}</a></p>` : '';
  // 原典（2026-12-12 授業の物差し「出典」）：u.refs = [本・論文の名前…]。本文のもとになった原典を、読める形で
  const refsHtml = u => (u.refs || []).length ? `<p class="src refs">📚 ${t('原典：')}${u.refs.map(esc).join(' · ')}</p>` : '';
  const srcHtml = u => rdHtml(u) + refsHtml(u) + srcHtml0(u);
  const srcHtml0 = u => jaU(u.id) && jaU(u.id).src ? `<p class="src">出典：${esc(jaU(u.id).src)}</p>` : jaU(u.id) ? `<p class="src">出典：現来書院のオリジナル（AI を使って作成）。広く教えられている内容をもとに書いています。</p>` : `<p class="src">${t('出典：')}${u.src ? esc(u.src) : t(u.lines ? '現来書院のオリジナル（AI を使って作成）。人物と出来事は架空です。' : '現来書院のオリジナル（AI を使って作成）。')}</p>`;
  /* まず考える（パズルなど）で選んだとき：正解が決まっている問いは、正解・不正解を言葉と印で出す。番号は消さない（説明が「2番」と指すため） */
  function prePick(b) {
    if (b.closest('.ahead')) {   // 先に見る問題：予想を印すだけ。正解は言わない。本文のあとの答えの所に、予想を写す
      const ja = !!jaU(R.passage.id), y = app.querySelector('.aheady');
      b.closest('.preo').querySelectorAll('.preb').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      b.closest('.ahead').querySelector('.aheadn').textContent = ja ? '答えは、本文の中にあります。さがしながら読んでみましょう。' : 'The answer is in the text. Look for it as you read.';
      if (y) { y.textContent = (ja ? 'あなたの予想：' : 'Your guess: ') + b.lastElementChild.textContent; y.hidden = false; }
      return;
    }
    const o = b.closest('.preo'), r = b.closest('.prebox').querySelector('.prer'), v = r.querySelector('.prev'), bs = [...o.querySelectorAll('.preb')], a = o.dataset.a ? bs[+o.dataset.a] : null;
    const tag = (x, c, s) => { x.classList.add(c); x.insertAdjacentHTML('beforeend', `<span class="pret">${s}</span>`); };
    bs.forEach(x => { x.disabled = true; x.classList.toggle('on', x === b); });
    if (a) {
      const ok = a === b; o.classList.add('done'); r.classList.add(ok ? 'ok' : 'ng');
      tag(a, 'ok', '✓ ' + t('正しい答え')); if (!ok) tag(b, 'ng', '✗ ' + t('あなたの答え'));
      v.textContent = ok ? '✓ ' + t('正解！') : '✗ ' + t('不正解。正解は {0}番です。', +a.dataset.i + 1);
    } else v.remove();
    r.hidden = false; const bd = app.querySelector('.blufd'); if (bd) bd.open = true;
  }
  function readScreen() {
    focus(true);
    const u = R.passage;
    app.innerHTML = `
      <section class="play reading">
        <div class="bar"><button class="quit" id="quit" aria-label="${t('やめる')}">✕</button><span class="rwh">${R.unit ? esc(unitWhere(R.unit)) : ''}</span>${canSpeakNow() && !jaU(u.id) ? `<button class="say" id="sayAll" aria-label="${t('読み上げ')}">🔊</button>` : ''}</div>
        <h1 class="rt">${esc(jaU(u.id) ? u.title : nm(u))}</h1>
        ${goalTag(R.unit)}
        ${u.noGloss ? '' : `<p class="qlabel">${t('まず読む。線のある語をタップすると英語の説明が出ます')}</p>`}
        <article class="psg-text">${passageHtml(u, true)}</article>
        <p class="gloss" id="gloss" hidden></p>
        <div class="cta"><button class="go big" id="toQ">${t('読んだ → 問題へ（{0}問）', R.qs.length)}</button></div>
        ${srcHtml(u)}
      </section>`;
    bindGloss(u, document.getElementById('gloss')); bindWr(u); bindHw(u);
    quitGuard(document.getElementById('quit'), home);
    app.querySelectorAll('.preb').forEach(b => b.onclick = () => prePick(b));   // まず考える：選ぶと結果（点にならない）
    const sa = document.getElementById('sayAll'); if (sa) sa.onclick = () => speak(u.text);
    document.getElementById('toQ').onclick = () => { R.readDone = true; paintName(); showQ(); };
    if (window.TW_NOW) { try { window.TW_NOW.box(twApi(), u, !!jaU(u.id), app.querySelector('.reading .psg-text')); } catch (e) { /* なし */ } }
    if (window.TW_WARM && R.mode === 'unit' && isUni(pack())) { try { window.TW_WARM.box(twApi(), u, !!jaU(u.id), app.querySelector('.reading .psg-text')); } catch (e) { /* なし */ } }   // 前の講を思い出す（2026-12-17、js/warm.js。学びの6つの決まり ①）   // 今につなぐ・科目のレポート（2026-12-16、js/now.js）
    if (window.TW_CH && R.mode === 'unit' && isUni(pack())) { try { window.TW_CH.box(twApi(), u, !!jaU(u.id), app.querySelector('.reading .psg-text')); } catch (e) { /* なし */ } }   // 1章＝約25分の形：場面・1節ずつ・途中の確認（2026-12-23、js/chapter.js）
    if (window.TW_KNOW && isUni(pack())) { try { window.TW_KNOW.noteBox(twApi(), u, app.querySelector('.reading .cta')); } catch (e) { /* なし */ } }   // 学習ノート（計画 20）
    if (window.TW_UX) { try { window.TW_UX.readBtn(t, app.querySelector('section.reading')); } catch (e) { /* なし */ } }   // 読書モード（計画 23）
    window.scrollTo(0, 0);
  }
  // 紹介カード：絵・語・音・英語の説明・例文。日本語はボタンを押した時だけ
  function exampleOf(it) {
    const w = (it.w || '').toLowerCase(); if (!w) return '';
    const s = itemsOf(pack()).find(x => x.kind === 's' && x.unit === it.unit && (' ' + x.s.toLowerCase().replace(/[.,!?。！？]/g, ' ') + ' ').includes(' ' + w + ' '));
    return s ? disp(pack(), s.s) : '';
  }
  /* 単語の勉強のカードだけ：発音記号・例文3つ・語源（2026-12-04 ひびき「例文3つ」「発音記号は単語の勉強のときのみ」「語源も」）。英語の語だけ */
  const enWord = it => { const p = pack(); if (!/^en/.test(p.tts || '') || it.tts) return null;
    const W = window.EN_WORDS || {}, I = window.EN_IPA || {}, k = [it.w, String(it.w).toLowerCase()].find(x => W[x] || I[x]);
    if (!k) return null; const [ex, ety] = W[k] || ['', '']; return { ipa: I[k] || I[String(it.w).toLowerCase()] || '', exs: ex ? ex.split('|') : [], ety: ety || '' }; };
  const markWord = (s, w) => { const h = esc(s), w0 = String(w).toLowerCase().split(' ').sort((a, b) => b.length - a.length)[0].replace(/[^a-z'’-]/g, ''), m = w0.slice(0, Math.max(3, w0.length - 2));
    return m.length < 2 ? h : h.replace(new RegExp('\\b(' + m.replace(/[-'’]/g, '.') + '[a-z’\'-]*)', 'i'), '<b>$1</b>'); };
  const hasExs = w => !!(window.EN_WORDS || {})[w];
  function introCard(it) {
    const ex = exampleOf(it), xw = it.kind === 'w' ? enWord(it) : null;
    if (it.kind === 'w') return `${it.img ? `<p class="ibig">${esc(it.img)}</p>` : ''}<p class="iword">${esc(it.w)}</p>${it.py ? `<p class="ipy">${esc(it.py)}</p>` : ''}${xw && xw.ipa ? `<p class="ipa">${esc(xw.ipa)}</p>` : ''}
      ${it.def && !it.picStage ? `<p class="idef">${esc(it.def)}</p>` : ''}${jaU(it.unit) && it.m ? `<p class="idef">${esc(it.m)}</p>` : ''}${xw && xw.exs.length ? `<ul class="iexs">${xw.exs.map(e => `<li>${markWord(e, it.w)}</li>`).join('')}</ul>` : ex ? `<p class="iex">“${esc(ex)}”</p>` : ''}
      ${xw && xw.ety ? `<p class="iety"><b>${t('Word origin')}</b> · ${esc(xw.ety)}</p>` : ''}`;
    if (it.kind === 'p') return `<p class="iword">${esc(it.w)}</p>${it.def ? `<p class="idef">${esc(it.def)}</p>` : ''}${it.bad && it.bad[0] ? `<p class="ibad">${t('よくある間違い')}: <s>${esc(it.bad[0])}</s></p>` : ''}`;
    if (it.kind === 'g') return `<p class="iword">${esc(it.w)}</p><p class="idef">${esc(it.en || '')}</p><p class="iex">${t('例：')}</p><ul class="rootx">${rootEx(it).map(x => `<li>${rootMark(x, it.w)}</li>`).join('')}</ul>`;
    if (it.kind === 'd') return `<p class="iword">${esc(it.w)}</p><p class="ipy">${esc(it.parts.join(' + '))}（${esc(it.glossEn || it.gloss)}）</p>${it.def ? `<p class="idef">${esc(it.def)}</p>` : ''}`;
    if (it.kind === 'r') return `<p class="ipy">${esc(it.old)}</p><p class="iword newsp">${esc(it.w)}</p>`;
    if (it.kind === 'l') return `<p class="iword letter">${esc(it.w)}</p><p class="idef">${esc(it.m)}</p><p class="iex">${esc(it.ex)}</p>`;
    if (it.kind === 'rule') return `<p class="rtitle">${esc(nm(it.u))}</p><ul class="rulex">${it.u.rule.map(l => `<li>${esc(l).replace(/\*([^*]+)\*/g, '<b>$1</b>')}</li>`).join('')}</ul><p class="rulet">${esc(it.u.ruleT)}</p>`;
    return '';
  }
  function introScreen() {
    focus(true);
    const list = R.intro, i = R.introI || 0, it = list[i], last = i === list.length - 1;
    const jp = it.kind === 'l' || enOnly() ? '' : it.m;
    app.innerHTML = `
      <section class="play intro">
        <div class="bar"><button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button>
          <div class="lamps">${list.map((_, k) => `<span class="lamp ${k < i ? 'lit' : ''} ${k === i ? 'now' : ''}"></span>`).join('')}</div><span class="combo">${it.kind === 'rule' ? t('ルール') : t('新しいことば')}</span></div>
        <div class="qcard icard">
          <p class="qlabel">${it.kind === 'rule' ? t('まず例を見る') : t('まず覚える') + ' · ' + (i + 1) + ' / ' + list.length}${jp ? `<button class="hintb" id="hintb" type="button">${t('ヒント')}</button>` : ''}</p>
          ${i === 0 && R.unit && R.unit.kit ? `${R.unit.pre ? `<p class="spre"><span aria-hidden="true">💡</span> ${esc(R.unit.pre)}</p>` : ''}${ruleHtml(R.unit.kit)}` : ''}
          ${introCard(it)}
          ${canSpeakNow() && it.say ? `<p><button class="say huge" id="isay" aria-label="${t('読み上げ')}">🔊</button></p>` : ''}
          <p class="hinttext" id="hinttext" hidden></p>
        </div>
        <div class="cta"><button class="go big" id="inext">${last ? t('問題へ') : t('つぎへ')}</button></div>
      </section>`;
    if (canSpeakNow() && it.say) setTimeout(() => speak(it.say), 250);
    const sb = document.getElementById('isay'); if (sb) sb.onclick = () => speak(it.say);
    const hb = document.getElementById('hintb'); if (hb) hb.onclick = () => { hb.disabled = true; const h = document.getElementById('hinttext'); h.textContent = '日本語：' + jp; h.hidden = false; };
    quitGuard(document.getElementById('quit'), home);
    document.getElementById('inext').onclick = () => { if (last) { R.introDone = true; showQ(); } else { R.introI = i + 1; introScreen(); } };
    window.scrollTo(0, 0);
  }
  // 学習ランプ（2026-12-04 ひびき「テストの上にあるものをもっとわかりやすく」）：1つ＝1問。番号、✓ 正解、½ 2回目で正解、✗ まちがい
  // 語根の例は 5 つに固定（データの例 1 ＋ en-roots.js の 4）。よく使う語から
  const rootMark = (x, w) => { const v = w.split(' / ').map(y => y.replace(/^-+|-+$/g, '')).filter(Boolean).sort((m, n) => n.length - m.length), h = esc(x);
    for (const y of v) { const i = h.toLowerCase().indexOf(y.toLowerCase()); if (i >= 0) return h.slice(0, i) + '<b>' + h.slice(i, i + y.length) + '</b>' + h.slice(i + y.length); } return h; };
  const rootEx = it => [it.ex, ...((window.EN_ROOTS || {})[it.w] || [])].filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 5);
  /* 上のバー：正解するたびに、なめらかに伸びる。まちがえても減らさず、そのまま（2026-12-05 ひびき「ミニテストで正解したとき、上のバーがあがったらいいな」） */
  /* 2026-12-06 ひびき「不正解になったら、上のインディケーターが上がらない問題がある」：答えるたびに1マス進む（まちがいでも）。
     マスの色で結果：緑＝正解、うすい赤＝まちがい（2回目で正解も、2026-12-06 から 0 点なのでこちら）、灰色＝まだ */
  const qDone = () => R.marks.filter(m => m && m !== 'off').length;
  const qbarHtml = () => `<span class="qbar qsegs" role="progressbar" aria-valuemin="0" aria-valuemax="${R.qs.length}" aria-valuenow="${qDone()}" aria-label="${t('{0} / {1} 問目', Math.min(R.qs.length, R.i + 1), R.qs.length)}">${R.qs.map((_, i) => `<i class="${R.marks[i] || 'off'}${i === R.i ? ' now' : ''}"></i>`).join('')}</span>`;
  function qbarUp() { const b = app.querySelector('.qbar'); if (!b) return; requestAnimationFrame(() => { const is = b.querySelectorAll('i'); is.forEach((e, i) => { e.className = (R.marks[i] || 'off') + (i === R.i ? ' now up' : ''); }); b.setAttribute('aria-valuenow', qDone()); }); }
  const lampMark = (m, i) => m === 'lit' ? '✓' : m === 'half' ? '½' : m === 'out' ? '✗' : String(i + 1);
  function showQ() {
    if (R.intro && !R.introDone) return introScreen();
    if (R.passage && !R.readDone) return readScreen();
    if (R.story && !R.storyDone) return storyScreen();
    focus(true);
    const q = R.qs[R.i]; R.t0 = Date.now(); R.done = false; R.retried = false; R.built = []; R.sure = false; R.hinted = false;
    const lamps = R.mode === 'place' ? `<span class="catbar"><i style="width:${Math.min(100, Math.round(R.i / 12 * 100))}%"></i></span>`
      : qbarHtml();
    let body = '';
    if (q.opts) {
      body = `<div class="opts ${q.opts.some(o => o.length > 22) ? 'one' : ''} ${q.bigOpts ? 'emo' : ''}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div>`;
    } else if (q.chips) {
      body = `<div class="built ${q.type}" id="built" aria-live="polite"></div>
        <div class="chips ${q.type}" id="chips">${q.chips.map((c, i) => `<button class="chip" data-c="${i}">${esc(c)}</button>`).join('')}</div>
        <button class="go" id="check" disabled>${t('こたえる')}</button>`;
    } else if (q.type === 'speak') {
      body = `<p class="heard" id="heard" aria-live="polite"></p><button class="go big" id="mic">${t('🎤 話す')}</button><button class="back skipsp" id="skipSpeak">${t('今は話せない')}</button>`;
    } else if (q.type === 'find' || q.type === 'gfix') {
      body = `<p class="sent">${q.words.map((w, i) => `<button class="word" data-w="${i}">${esc(w)}</button>`).join(' ')}</p>`;
    }
    const sayHere = canSpeakNow() && (q.sayBtn || q.type === 'tiles');
    const promptHtml = (q.type === 'listen' || q.type === 'hearpic' || q.listenPrompt)
      ? `<button class="say huge" data-say aria-label="${t('もう一度聞く')}">🔊</button>`
      : `${esc(q.prompt)}${sayHere ? ` <button class="say" data-say aria-label="${t('読み上げ')}">🔊</button>` : ''}`;
    app.innerHTML = `
      <section class="play ${q.boss && SHOW_LV ? 'is-boss' : ''} ${q.psgU ? 'fit' : ''} ${R.mode === 'place' ? 'simple' : ''} ${isClosed(R) ? 'closed' : ''}">
        ${whereBar(null, R.mode === 'unit' ? R.unit : null)}
        <div class="bar">
          <button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button>
          <div class="lamps" aria-label="${t('{0} / {1} 問目', R.i + 1, R.qs.length)}">${lamps}</div>
          ${R.mode === 'place' ? '' : `<span class="qn">${R.i + 1} / ${R.qs.length}</span>`}
          ${R.mode === 'place' || !SHOW_LV ? '' : `<span class="combo ${R.combo >= 3 ? 'hot' : ''}">${R.combo >= 3 ? t('連鎖 ×{0}', mult(R.combo)) : t('{0} 連続', R.combo)}</span>`}
        </div>
        <div class="qcard qa">
          <div class="qmain">
          <p class="qlabel">${q.boss && SHOW_LV ? `<b>${t('灯台の問い')}</b> ${t('XP 2倍')} · ` : ''}${q.label}<span class="imp" title="${t('大事さ')}">${stars(q.it.star)}</span>${q.hint && !enOnly() ? `<button class="hintb" id="hintb" type="button">${t('ヒント')}</button>` : ''}</p>
          <p class="prompt ${q.bigPrompt ? 'huge' : ''} ${q.type === 'listen' ? 'big' : ''}">${promptHtml}</p>
          ${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ''}
          ${q.storyQ ? `<details class="psg"><summary>${t('会話を見る')}</summary><div class="psg-text">${passageHtml(R.story)}</div><p class="gloss" id="gloss" hidden></p></details>` : ''}
          ${q.psgU ? `<div class="psgbox" tabindex="0" aria-label="${t(q.psgU.lines ? '会話を見る' : '本文を見る')}"><div class="psg-text">${passageHtml(q.psgU)}</div></div><p class="gloss" id="gloss" hidden></p>` : ''}
          ${q.passage ? `<details class="psg"><summary>${t('本文を見る')}</summary><div class="psg-text">${passageHtml(R.passage)}</div><p class="gloss" id="gloss" hidden></p></details>` : ''}
          <p class="hinttext" id="hinttext" hidden></p>
          </div>
          <div class="answer">${body}</div>
          ${appealHtml(q)}
        </div>
        <div class="sheet" id="sheet" hidden></div>
      </section>`;
    if (q.passage) bindGloss(R.passage, document.getElementById('gloss'));
    if (q.storyQ) bindGloss(R.story, document.getElementById('gloss'));
    if (q.psgU) bindGloss(q.psgU, document.getElementById('gloss'));
    if (q.auto) setTimeout(() => speak(q.say), 250);
    const hb = document.getElementById('hintb');
    if (hb) hb.onclick = () => { if (R.done) return; R.hinted = true; hb.disabled = true; const t = document.getElementById('hinttext'); t.textContent = '日本語：' + q.hint; t.hidden = false; };
    bindAppeal(q);
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(q.say));
    const quit = document.getElementById('quit');
    quit.onclick = () => {
      if (isClosed(R) && R.sure) { R.over = true; return finish(); }   // 開いた試験は1回と数える（答えていない問いはまちがい）
      if (!isClosed(R) && R.sure && R.mode === 'unit' && R.i > 0) { const k = S.lang + '|' + R.unit.id; S.first = S.first || {}; if (S.first[k] == null) { S.first[k] = Math.round(R.ok / R.qs.length * 100); save(); } }   // 途中でやめても最初の1回は記録（答えていない問いはまちがい）
      if (!isClosed(R) && R.sure) return home();   // 1問目でも1回だけ確かめる（2026-12-06）
      R.sure = true; quitAsk(quit, isClosed(R) ? t('もう一度押すと終わります。答えていない問いはまちがいになり、1回と数えます。') : QUIT_NOTE());
    };
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(q.opts[+b.dataset.i] === q.answer, b));
    /* 正解の音を遅れなく（2026-12-06 ひびき「正解するとき結果を見るとき、サウンドが遅れないように」）：押し終わり（click）を待たず、指が触れた瞬間に鳴らす。
       鳴らす音は answer() と同じ決まり（まちがいの1回目・2回目の正解・連続）。同じボタンの click では、もう鳴らさない */
    app.querySelectorAll('.opt').forEach(b => b.addEventListener('pointerdown', () => {
      if (R.done || R.mode === 'place' || b.disabled || R.pre === b) return;
      const ok = q.opts[+b.dataset.i] === q.answer, again = !ok && q.opts.length > 2 && !R.retried && (R.mode === 'unit' || R.mode === 'review');
      R.pre = b; if (again || !ok) sfx.bad(); else sfx.good(R.retried ? 1 : R.combo + 1);
    }, { passive: true }));
    app.querySelectorAll('.word').forEach(b => b.onclick = () => answer(+b.dataset.w === q.answer, b));
    if (q.type === 'speak') {
      const mic = document.getElementById('mic'), heard = document.getElementById('heard');
      const fallback = () => { R.noSpeak = true; R.qs[R.i] = makeQ(q.it); showQ(); };   // このラウンドは話す問題をやめる
      document.getElementById('skipSpeak').onclick = fallback;
      mic.onclick = () => {
        if (R.done) return;
        let rec; try { rec = new SR(); } catch (e) { return fallback(); }
        rec.lang = curLang(); rec.interimResults = false; rec.maxAlternatives = 3;
        mic.disabled = true; heard.textContent = t('聞き取り中…');
        const miss = () => { if (!R || R.done) return; mic.disabled = false; heard.textContent = t('聞き取れませんでした。もう一度どうぞ'); };
        rec.onresult = e => {
          const alts = Array.from(e.results[0] || []).map(a => a.transcript);
          if (!alts.length) return miss();
          const sc = Math.max(...alts.map(a => matchScore(q.answer, a)));
          heard.textContent = t('聞こえた：') + alts[0];
          answer(sc >= 0.7, mic);
        };
        rec.onerror = e => { if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) return fallback(); miss(); };
        rec.onend = () => { if (R && !R.done && heard.textContent === t('聞き取り中…')) miss(); };
        try { rec.start(); } catch (e) { miss(); }
      };
    }
    if (q.chips) {
      const built = document.getElementById('built'), check = document.getElementById('check');
      const joiner = q.type === 'tiles' ? '' : ' ';
      const need = q.need || q.chips.length;
      const sync = () => {
        built.innerHTML = R.built.map((ci, k) => `<button class="chip in" data-k="${k}">${esc(q.chips[ci])}</button>`).join('') || `<span class="hint">${t('ここに並ぶ')}</span>`;
        app.querySelectorAll('#chips .chip').forEach(b => b.disabled = R.built.includes(+b.dataset.c));
        built.querySelectorAll('.chip').forEach(b => b.onclick = () => { if (R.done) return; R.built.splice(+b.dataset.k, 1); sync(); });
        check.disabled = R.built.length !== need;
      };
      app.querySelectorAll('#chips .chip').forEach(b => b.onclick = () => { if (R.done || R.built.length >= need) return; R.built.push(+b.dataset.c); sync(); });
      check.onclick = () => answer(R.built.map(ci => q.chips[ci]).join(joiner) === q.answer, check);
      sync();
    }
  }

  function record(it, ok) {
    const st = Object.assign({ r: 0, w: 0, box: 0 }, S.items[it.k]);
    if (st.last && dayDiff(st.last, today()) >= 7) { S.ret = S.ret || [0, 0]; S.ret[1]++; if (ok) S.ret[0]++; }   // 7日以上あいた復習で覚えていたか
    if (ok) { st.r++; st.box = Math.min(GAP.length - 1, st.box + 1); } else { st.w++; st.box = 0; }
    st.last = today(); S.items[it.k] = st;
  }

  /* 日本語で受けている教養などの科目：内容の問いの答え合わせも日本語で（2026-12-05 ひびき「回答のとき、英語で表示されるもの」） */
  const jaC = it => { if (it && it.rv) return it.vj || null; if (it && it.ord) { const J = jaU(it.unit); return J && J.st ? [J.stq || '正しい順にならべよう。', J.st.join(' → ')] : null; } const jq = it && it.kind === 'c' && (jaU(it.unit) || {})[it.fx ? 'fx' : 'q']; return jq ? jq.at(it.qi) : null; };
  function detailOf(q) {
    const it = q.it, p = pack();
    const jp = enOnly() ? '' : `<small class="jp">${esc(it.m || '')}</small>`;
    if (it.kind === 'w') return `${it.img ? `<span class="dimg">${esc(it.img)}</span> ` : ''}<b>${esc(it.w)}</b>${it.py ? ` <small>${esc(it.py)}</small>` : ''}${it.def ? ` — ${esc(it.def)}` : ''} ${jp}`;
    if (it.kind === 'p') return `<b>${esc(it.w)}</b>${it.def ? ` — ${esc(it.def)}` : ''} ${jp}`;
    if (it.kind === 's') return `<b>${esc(disp(p, it.s))}</b>${jp ? '<br>' + jp : ''}`;
    if (it.kind === 'g') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.en || (enOnly() ? '' : it.m))} <small>（e.g. ${esc(rootEx(it).join(', '))}）</small> ${it.en ? jp : ''}`;
    if (it.kind === 'd') return `<b>${esc(it.w)}</b> = ${esc(it.parts.join(' + '))}（${esc(it.glossEn || it.gloss)}）<br>${esc(it.def || (enOnly() ? '' : it.m))} ${it.def ? jp : ''}`;
    if (it.kind === 'c') { const j = jaC(it), a = j ? j[1] : it.a, ev = evidence(it, a); return `<b>${esc(a)}</b>${ev ? `<br><small>${t('本文：')}“${esc(ev)}”</small>` : ''}`; }   // 問いはくり返さない（2026-12-05 ひびき「問いと答えを繰り返すのは必要な表示だろうか」）
    if (it.kind === 'm') return `${esc(it.img)} <b>${esc(it.w)}</b> · ${esc(it.altImg)} ${esc(it.alt)}<br><small class="rulel">${esc(it.ruleT)}</small>`;
    if (it.kind === 'x') return `<b>${esc(it.s)}</b><br><small class="rulel">${t('ルール')}: ${esc(it.ruleT)}</small>`;
    if (it.kind === 'l') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.m)}　<small>${t('例：')}${esc(it.ex)}</small>`;
    if (it.kind === 'r') return `${esc(it.old)} → <b class="newsp">${esc(it.w)}</b><br><small>${esc(it.m)}</small>`;
    return `<b>${esc(q.words[q.answer])}</b> → <b>${esc(q.fix)}</b><br>${esc(it.s)}`;
  }

  // 2回目で正解：答えはもう緑で見えているので、くり返さず根拠（本文）だけ（2026-12-06 ミニテストの見なおし）
  /* 答えの「なぜ」（2026-12-11 授業の物差し：名門の授業は答えの理由まで返す。くわしいフィードバックは正誤だけより学びが残る：Shute 2008）：
     英語は qs[i].why、日本語は LA_JA[講].q[i][3]。表示の言語にない時は出さない（言語をまぜない）。正解の時も、まちがえた時も出す */
  const whyOf = it => { if (!it || it.kind !== 'c') return ''; const j = jaC(it); return j ? (j[3] || '') : (it.why || ''); };
  const whyHtml = it => { const w = whyOf(it); return w ? `<p class="detail qwhy"><b>${t('なぜ')}</b> ${esc(w)}</p>` : ''; };
  const evLine = it => { const j = jaC(it), ev = evidence(it, j ? j[1] : it.a); return ev ? `<p class="detail"><small>${t('本文：')}“${esc(ev)}”</small></p>` : ''; };
  // まちがえた時：選んだ答えが何だったかを1行で（人ではなく課題へのフィードバック：Kluger & DeNisi 1996）
  function whyLine(q, btn) {
    if (!q.opts || !btn || !btn.classList.contains('opt')) return '';
    const v = q.opts[+btn.dataset.i]; if (v == null || v === q.answer) return '';
    const all = itemsOf(pack()), w = all.find(x => x.kind === 'w' && x.w === v), d = !w && all.find(x => x.kind === 'w' && (x.def === v || x.img === v));
    const g = !w && !d && all.find(x => (x.kind === 'g' || x.kind === 'd') && (x.w === v || x.en === v || x.def === v));
    let m = '';
    if (w && (w.img || w.def)) m = `<b>${esc(v)}</b>${w.img ? ' ' + esc(w.img) : ''}${w.def ? ' — ' + esc(w.def) : ''}`;
    else if (d) m = `${esc(v)} → <b>${esc(d.w)}</b>`;
    else if (g) m = g.w === v ? `<b>${esc(v)}</b> = ${esc(g.en || g.def || '')}` : `${esc(v)} → <b>${esc(g.w)}</b>`;
    else if (['spell', 'pick'].includes(q.type)) m = `<s>${esc(v)}</s> ${t('は、つづりがちがいます。')}`;
    else if (q.type === 'fill' || q.type === 'gfill') m = `<b>${esc(v)}</b> ${t('は、この文に合いません。')}`;
    else if (q.type === 'gpick') m = `<s>${esc(v)}</s>`;
    return m ? `<p class="why">${t('あなたの答え：')}${m}</p>` : '';
  }
  function answer(ok, btn) {
    if (R.done) return;
    const q = R.qs[R.i], secs = (Date.now() - R.t0) / 1000;
    // まちがえたら、答えを見せる前に一度だけもう一度（自分で思い出すほうが残る）。2回目の正解は復習に戻す
    if (!ok && q.opts && q.opts.length > 2 && !R.retried && (R.mode === 'unit' || R.mode === 'review')) {
      R.retried = true; R.wrongTxt = (btn && q.opts[+btn.dataset.i]) || (btn ? btn.textContent : ''); if (!(R.pre && R.pre === btn)) sfx.bad(); buzz(30);
      if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
      const h = document.getElementById('hinttext'); if (h) { h.textContent = t('おしい！ もう一度。'); h.hidden = false; const w = window.TW_WHYX && q.it.kind === 'c' ? window.TW_WHYX.of(q.it.unit, R.wrongTxt) : ''; if (w) { h.insertAdjacentHTML('beforeend', `<span class="hintwhy">${esc(w)}</span>`); h.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
      return;
    }
    R.done = true;
    const second = R.retried && ok; if (second) ok = false;
    if (R.mode !== 'place' && !(R.pre && R.pre === btn)) { if (second) sfx.good(1); else if (ok) sfx.good(R.combo + 1); else sfx.bad(); }   // 音は記録・保存より先に（押した瞬間に鳴るように）   // 記録（復習）では「まちがい」のまま。点は半分（下）
    if (R.mode !== 'place' && R.mode !== 'pre') { record(q.it, ok); if (!R.retry) { noteAnswer(q, ok); missNote(q, ok, btn, R.retried ? R.wrongTxt : ''); gtAdd(q, ok ? 'c' : second ? 's' : 'w'); } }   // まちがい直し（R.retry）は答えを見たすぐあとなので、正答率・わかり方の分析に入れない。復習の箱だけ（次の日にもう一度出る）   // はじめの力チェックも、まだ習っていないので復習に入れない   // 力テストは習っていない語も出るので、復習には入れない
    let gain = 0, fast = false;
    if (ok) {
      R.ok++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo);
      fast = !R.hinted && secs < (q.chips ? 9 : 4);
      gain = Math.round((q.boss ? 20 : 10) * mult(R.combo) * (R.hinted ? 0.5 : 1)) + (fast ? 3 : 0);
      R.xp += gain; R.marks[R.i] = 'lit'; if (R.mode !== 'place') buzz(15);
    } else {
      R.combo = 0; R.marks[R.i] = 'out'; R.miss.push(q); if (!second && R.mode !== 'place') buzz([40, 40, 40]);   // 2回目の正解は 0 点（2026-12-06 ひびき「1回間違って2番目の回答が正解だったとき½点をもらうけど、なしにしたほうがいい」「そうする」。もう一度答えられるのはそのまま。前は½点）
    }
    // 編入試験：正誤は見せずに次へ（裏で力を計算して、次の問いの難しさを決める）
    if (R.mode === 'place') {
      catStep(ok);
      app.querySelectorAll('.opt, .word, .chip, #check').forEach(b => { b.disabled = true; });
      if (btn) btn.classList.add('picked');
      setTimeout(next, 260); return;
    }
    qbarUp();
    const q0 = quest(); q0.combo = Math.max(q0.combo, R.combo);
    app.querySelectorAll('.opt').forEach(b => { const v = q.opts[+b.dataset.i]; if (v === q.answer) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); b.disabled = true; });
    app.querySelectorAll('.word').forEach(b => { if (+b.dataset.w === q.answer) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); b.disabled = true; });
    if (q.chips) { document.getElementById('built').classList.add(ok ? 'right' : 'wrong'); app.querySelectorAll('.chip').forEach(b => b.disabled = true); document.getElementById('check').hidden = true; }

    const sheet = document.getElementById('sheet');
    sheet.className = 'sheet ' + (ok || second ? 'ok' : 'ng');
    sheet.innerHTML = `
      <p class="verdict">${second ? t(R.mode === 'unit' && fixOn(R.unit) ? '2回目で正解（あとでもう一度）' : '2回目で正解（点はなし）') : ok ? t('正解！') : t('おしい。正しくは')}
        ${ok && SHOW_LV ? `<span class="gain">+${gain} XP${fast ? ' · ' + t('はやい！') : ''}</span>` : ''}</p>
      ${!ok ? whyLine(q, btn) : ''}
      ${ok && q.it.kind === 'c' ? '' : second && q.it.kind === 'c' ? evLine(q.it) : `<p class="detail">${detailOf(q)}${canSpeakNow() && q.say ? ` <button class="say small" id="sayAns" aria-label="${t('読み上げ')}">🔊</button>` : ''}</p>`}
      ${whyHtml(q.it)}
      ${window.TW_WHYX && q.it.kind === 'c' ? window.TW_WHYX.html(q.it.unit, [R.retried ? R.wrongTxt : '', !ok && btn && q.opts ? q.opts[+btn.dataset.i] : ''], q.opts, q.answer, esc) : ''}
      <button class="go" id="next">${R.i + 1 < R.qs.length || (R.mode === 'unit' && R.miss.length && fixOn(R.unit)) ? t('つぎへ') : t('けっかを見る')}</button>`;
    sheet.hidden = false;
    const sa = document.getElementById('sayAns'); if (sa) sa.onclick = () => speak(q.say);
    if (!ok && !['s', 'e', 'c'].includes(q.it.kind)) speak(q.say);
    const nx = document.getElementById('next'); nx.focus({ preventScroll: true }); nx.onclick = next;
    fitSheet();
  }
  /* 答え合わせの帯は画面の下に重なる。縦長の画面でも、えらんだ答えと正しい答えが帯の上に見えるように、
     帯の高さだけ下をあけて、かくれていたら少しだけ上へ送る（2026-12-05 ひびき「正解したとき、縦長のUIだと、選択肢が見えなくなる」） */
  function fitSheet() {
    const sh = document.getElementById('sheet'), pl = app.querySelector('.play');
    if (!sh || sh.hidden || !pl) return;
    pl.style.setProperty('--sheet-h', sh.offsetHeight + 'px'); pl.classList.add('answered');
    requestAnimationFrame(() => {
      const ws = [...app.querySelectorAll('.opt.right, .opt.wrong, .word.right, .word.wrong, #built.right, #built.wrong')];
      if (!ws.length) return;
      const rs = ws.map(e => e.getBoundingClientRect()), top = Math.min(...rs.map(r => r.top)), bot = Math.max(...rs.map(r => r.bottom));
      const lim = innerHeight - sh.offsetHeight - 10;
      if (bot > lim) scrollBy({ top: Math.min(bot - lim, Math.max(0, top - 8)), behavior: 'smooth' });
    });
  }
  addEventListener('resize', fitSheet);

  function next() {
    R.i++; liveSet();
    // 編入試験：力の推定がじゅうぶん確かになったら終わり。まだなら次の問いを選ぶ
    if (R.mode === 'place') { const q = catDone() ? null : catQ(R); if (!q) return finish(); R.qs.push(q); }
    if (R.i < R.qs.length) showQ(); else if (R.mode === 'unit' && R.scene && !R.sceneDone) sceneScreen(); else finish();
  }

  function addXp(n) {
    S.xp += n; S.lxp[S.lang] = lxpOf(S.lang) + n; const q = quest(); q.xp += n;
    if (!S.days.includes(today())) S.days.push(today());
    if (S.days.length > 400) S.days = S.days.slice(-400);
  }
  function questBonus() {
    const q = quest();
    if (!q.bonus && q.xp >= 60 && q.combo >= 5 && q.rush >= 1) { q.bonus = true; S.xp += 30; S.lxp[S.lang] = lxpOf(S.lang) + 30; return 30; }
    return 0;
  }
  function missText(q) {
    const it = q.it, p = pack();
    if (it.kind === 's') return disp(p, it.s);
    if (it.kind === 'x') return it.s;
    if (it.kind === 'm') return it.img + ' ' + it.w + ' · ' + it.altImg + ' ' + it.alt;
    if (it.kind === 'c') { const j = jaC(it); return j ? j[0] + ' → ' + j[1] : it.q + ' → ' + it.a; }
    if (it.kind === 'e') return q.fix + '（' + it.s + '）';
    if (it.kind === 'r') return it.old + ' → ' + it.w;
    if (it.kind === 'l') return it.w + ' = ' + it.m;
    if (it.kind === 'g') return it.w + ' = ' + (it.en || it.m);
    if (it.def) return (it.img ? it.img + ' ' : '') + it.w + ' — ' + it.def;
    if (enOnly()) return it.w;
    return it.w + (it.py ? ' ' + it.py : '') + ' = ' + it.m;
  }

  const TIPS = [
    ['思い出す練習', '答えを見る前に自分で思い出すと、読み返すより記憶に残ります（テスト効果：Roediger & Karpicke 2006）。'],
    ['間をあけて復習', '同じ日にくり返すより、1日・2日・4日…と間をあけたほうが長く残ります（Cepeda ほか 2006）。復習の日はこのページが決めます。'],
    ['まぜて練習', 'ちがう島の語や問題の形をまぜると、区別する力がつきます（交互練習：Rohrer & Taylor 2007）。'],
    ['すぐ答え合わせ', 'まちがえたらすぐ正しい形を見ると、まちがいが固まりません（フィードバック：Hattie & Timperley 2007）。'],
    ['よく使う語から', 'よく出る語から覚えると、少ない語で多くの文が読めます（Nation 2001）。★が多い語ほど先に出ます。'],
    ['声に出す', '聞いたら 🔊 のあとにまねして言うと、話す力にもつながります（アウトプット仮説：Swain 1985）。']
  ];
  const tipHtml = () => { const [h, d] = pick(TIPS); return `<p class="tip"><b>${t('なぜ効く？')} ${t(h)}</b>${t(d)}</p>`; };
  /* 問題への意見（異議申し立て）：結果の画面から。2026-12-03 ひびき「人間もAIも完全完璧ではない。間違った問題については意見を」
     サーバーがないので、GitHub の Issue を下書きした状態で開く（名前・記録は入れない）。送ったものはこの端末に記録して「Reported」に。
     閉じたテスト（編入試験など）は答えを見せないよう、問いの語・文だけを出す */
  const APPEAL_URL = 'https://github.com/towananika/towananika.github.io/issues/new';
  const APPEAL_WHY = ['答えがまちがっている', '正しい答えが2つある', '問いがわかりにくい', 'つづり・文のまちがい', '音・読み上げのまちがい'];
    const appealLabel = q => isClosed(R) ? ((jaC(q.it) || [])[0] || q.it.q || q.it.s || q.it.w || '') : missText(q);
  /* 2026-12-06 ひびき「問題がおかしいときは、その問いのときにボタンがあればよい」：結果の画面のリストをやめて、各問いの下に小さなボタン。
     押すと理由のボタンが開く。送るとその問いは「報告ずみ」。答えの前でも後でも押せる。編入試験には出さない */
  const canAppeal = q => R && R.mode !== 'place' && q && q.it && isUni(pack());
  function appealHtml(q) {
    if (!canAppeal(q)) return '';
    const sent = (S.reports || []).some(r => r.k === q.it.k);
    return `<div class="aprep"><button class="link aprepb" id="aprepb" type="button" aria-expanded="false" ${sent ? 'disabled' : ''}>${sent ? t('報告ずみ') : '⚑ ' + t('問題がおかしい？')}</button>
      <div class="apform" id="apform" hidden>
        <div class="chipsrow">${APPEAL_WHY.map((w, j) => `<button class="fchip" data-aw="${j}" type="button">${t(w)}</button>`).join('')}</div>
        <label class="fld"><span>${t('くわしく（任意・英語で）')}</span><textarea id="apnote" rows="2" maxlength="400"></textarea></label>
        <button class="go" id="apsend" type="button" disabled>${t('報告を送る（GitHub が開きます）')}</button>
        <p class="small">${t('報告は公開されます。名前や個人の情報は書かないでください。')}</p></div></div>`;
  }
  function bindAppeal(q) {
    const b = document.getElementById('aprepb'), f = document.getElementById('apform'); if (!b || !f) return;
    const r0 = R; let why = null;
    b.onclick = () => { f.hidden = !f.hidden; b.setAttribute('aria-expanded', String(!f.hidden)); if (!f.hidden) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    f.querySelectorAll('[data-aw]').forEach(x => x.onclick = () => { why = +x.dataset.aw; f.querySelectorAll('[data-aw]').forEach(y => y.classList.toggle('on', y === x)); document.getElementById('apsend').disabled = false; });
    document.getElementById('apsend').onclick = () => {
      if (why == null) return;
      const note = document.getElementById('apnote').value.trim(), it = q.it, unit = r0.unit ? r0.unit.id : (r0.sj ? r0.sj.id : r0.mode);
      const body = ['**Question report** (from the question screen)', '', '- Item: `' + it.k + '`', '- Unit: `' + (it.unit || unit) + '` · Test: `' + r0.mode + '`', '- Shown: ' + appealLabel(q), '- Reason: ' + UI.en[APPEAL_WHY[why]], note ? '- Note: ' + note : '', '- Date: ' + today()].filter(Boolean).join('\n');
      const url = APPEAL_URL + '?title=' + encodeURIComponent('[Question report] ' + (it.unit || unit) + ': ' + UI.en[APPEAL_WHY[why]]) + '&body=' + encodeURIComponent(body);
      window.open(url, '_blank', 'noopener');
      S.reports = (S.reports || []).concat({ d: today(), k: it.k, why }).slice(-200); save();
      f.hidden = true; b.disabled = true; b.textContent = t('報告ずみ'); b.setAttribute('aria-expanded', 'false');
    };
  }
  function finish() {
    S.live = null;
    const acc = R.ok / R.qs.length, perfect = R.ok === R.qs.length;
    if (perfect) R.xp += 20;
    addXp(R.xp); addTime((Date.now() - R.t00) / 1000);
    if (R.mode === 'unit' && !R.retry && window.TW_WK && isUni(pack())) { try { window.TW_WK.first(twApi(), R.unit, (Date.now() - R.t00) / 1000); } catch (e) { /* なし */ } }   // 週のはじめの章にかかった時間
    if (R.mode === 'review') logAdd('r'); else if (R.mode === 'unit' && !R.retry) logAdd(R.story ? 's' : 'u');
    if (R.mode === 'review') logAdd('kf'); else if (R.mode === 'unit' && !R.retry) logAdd('k' + strandOf(R.unit));
    let star = 0;
    const toFix = R.mode === 'unit' && !perfect && fixOn(R.unit);
    const brkHtml = R.mode === 'place' ? '' : breakCard(R.t00, acc, ['unit', 'review'].includes(R.mode) && !R.retry ? R.qs.length : 0, toFix);
    const hn = !brkHtml && !toFix && !CLOSED.includes(R.mode) ? helpNote() : null;
    const p0 = pack(), semOf = u => curriculum(p0).find(l => l.subjects.some(sj => (sj.units || []).includes(u)));
    const semDone = l => !!l && l.subjects.every(sj => sj.soon || subjectDone(p0, sj));
    const sem = R.mode === 'test' ? R.level : R.mode === 'unit' ? semOf(R.unit) : null, wasDone = semDone(sem);
    if (R.mode === 'unit') {
      // 80% 以上で合格（★2）。90% 以上は★3。合格していないと単位にならない
      star = R.retry ? (perfect ? 2 : 1) : acc >= 0.9 ? 3 : acc >= PASS ? 2 : 1;   // まちがい直し（js/retry.js）は、まちがえた問いだけなので全部正解で合格
      const k = S.lang + '|' + R.unit.id;
      if ((S.units[k] || 0) < 2) { S.ntry = S.ntry || {}; S.ntry[k] = (S.ntry[k] || 0) + 1; }   // 合格するまでに何回この講をしたか（伸ばしどころ）
      S.units[k] = Math.max(S.units[k] || 0, star);
      if (star >= 2) { S.passOn = S.passOn || {}; if (!S.passOn[k]) S.passOn[k] = today(); S.lp = S.lp || {}; S.lp[k] = today(); }   // lp：最後に合格した日（講ごとの免除の「この学期に合格」）   // いつ合格したか（ホームの「今週できるようになったこと」）
      S.best = S.best || {}; S.best[k] = Math.max(S.best[k] || 0, R.retry ? (star >= 2 ? Math.round(PASS * 100) : 0) : Math.round(acc * 100));
      S.first = S.first || {}; if (S.first[k] == null && !R.retry) S.first[k] = Math.round(acc * 100);   // 最初の1回の点は内部の記録（分析・おすすめ用）。学生の画面には出さない（2026-12-23 ひびき「初見点数は内部資料として保存するが、表示はしない」）
      if (window.TW_RT) { try { R.rtNew = window.TW_RT.after(twApi(), R, star); } catch (e) { /* なし */ } }   // まちがえた問いがあれば、それだけをその場でもう一度
    }
    if (R.mode === 'test') {
      star = acc >= PASS ? 2 : 0;
      if (star) R.level.subjects.forEach(sj => (sj.units || []).forEach(u => { const k = S.lang + '|' + u.id; S.units[k] = Math.max(S.units[k] || 0, 2); S.best = S.best || {}; S.best[k] = Math.max(S.best[k] || 0, Math.round(acc * 100)); }));
      // 大学：認定テストに受かった学期は「試験で認定」（申請の 18 単位とは別）
      if (star && isUni(p0) && regOf(p0).term) { const r = regOf(p0); if (!r.granted.includes(R.level.id)) r.granted.push(R.level.id); }
    }
    let chk = null;   // 確認テスト：講ごとに 80% で免除
    if (R.mode === 'chk') {
      chk = R.us.map(u => { const ix = R.qs.map((q, i) => q.it && q.it.unit === u.id ? i : -1).filter(i => i >= 0), o = ix.filter(i => R.marks[i] === 'lit').length, sc = ix.length ? Math.round(o / ix.length * 100) : 0, ok = sc >= PASS * 100;
        if (ok) { S.exm = S.exm || {}; S.exm[p0.id + '|' + u.id] = { d: today(), sj: R.sj.id, r: sc, by: 'chk' }; }
        return { u, o, n: ix.length, sc, ok }; });
    }
    if (isUni(p0)) exmSync(p0);
    let fin = null;
    if (R.mode === 'final') {
      const sj = R.sj, f = finOf(p0, sj), sc = Math.round(acc * 100);
      f.tries = (f.tries || 0) + 1; const prev = f.best; f.best = Math.max(f.best || 0, sc);
      if (R.integ && R.integ !== 'warn') f.tries = Math.max(f.tries, FIN_TRIES);   // 2回目からの違反：この学期はもう受けられない（XF）
      if (f.tries >= 2 && (prev == null || mixPct(sj, unitsPct(p0, sj), prev) < 80)) f.cap = true;   // 学期中の再試験で受かった時は最高 B-
      const pct = coursePct(p0, sj); if (f.first == null && f.tries === 1) f.first = pct;   // 優等は初回の成績で
      fin = { ok: pct >= 80, sc, pct, left: finLeft(p0, sj), cap: f.cap, goals: R.sj.goals.map(([g], gi) => { const ix = R.qs.map((q, i) => q.goal === gi ? i : -1).filter(i => i >= 0); return [g, ix.filter(i => R.marks[i] === 'lit').length, ix.length]; }) };
    }
    let pre = null;
    if (R.mode === 'pre') {
      const sj = R.sj, sc = Math.round(acc * 100), g = sj.goals.map((x, gi) => { const ix = R.qs.map((q, i) => q.goal === gi ? i : -1).filter(i => i >= 0); return [ix.filter(i => R.marks[i] === 'lit').length, ix.length]; });
      S.pre = S.pre || {}; S.pre[finKey(p0, sj)] = { d: today(), sc, g }; pre = { sc, g }; R.miss = [];
    }
    let prac = null;
    if (R.mode === 'prac') {
      const sj = R.sj, sc = Math.round(acc * 100), g = sj.goals.map((x, gi) => { const ix = R.qs.map((q, i) => q.goal === gi ? i : -1).filter(i => i >= 0); return [ix.filter(i => R.marks[i] === 'lit').length, ix.length]; });
      S.prac = S.prac || {}; S.prac[finKey(p0, sj)] = { d: today(), sc, g }; prac = { sc, g };
    }
    if (R.mode === 'test' && star) R.level.subjects.forEach(sj => { if (sj.goals) { S.fin = S.fin || {}; const f = S.fin[finKey(p0, sj)] = S.fin[finKey(p0, sj)] || { term: regOf(p0).term, tries: 1 }; f.best = Math.max(f.best || 0, Math.round(acc * 100)); } });
    let cbe = null;
    if (R.mode === 'cbe') {
      const sc = Math.round(acc * 100), r = regOf(p0); r.cbe = r.cbe || {};
      r.cbe[R.sj.id] = { d: today(), ok: sc >= 80, sc }; cbe = { ok: sc >= 80, sc, code: infoOf(p0, R.sj.id).code };
    }
    let adm = null;
    if (R.mode === 'adm') {   // 教養の編入試験：80 で合格 → 希望の学年へ（それより前の学期を認定）。届かなければ新入生（1年）として入学
      const sc = Math.round(acc * 100), ok = sc >= 80, yr = ok ? R.yr : 1;
      if (!regOf(p0).term) enroll(p0, yr);
      regOf(p0).adm = { d: today(), sc, ok, want: R.yr }; adm = { sc, ok, yr, want: R.yr }; R.miss = [];
    }
    let placed = null, place = [], skills = null, xfer = null;
    if (R.mode === 'place') {
      const st = R.cat.st, th = R.cat.th;
      // 編入試験：θ から段階を判定（段階 k は θ ≥ k + 0.5 で合格）。B1 まで合格なら2年生、B2 まで合格なら3年生から。教える段階まで合格した人だけその学年へ（2026-12-04 ひびき「B1 までのレベルがあってからこそ2年になる。3年も同じく」）
      place = st.map((l, si) => { const m = R.marks.filter((_, i) => R.qs[i] && R.qs[i].stage === si); return { l, ok: m.filter(x => x === 'lit').length, n: m.length, got: th >= si + 0.5 }; });
      const passedL = place.filter(x => x.got).map(x => x.l.cefr);
      placed = { top: passedL[passedL.length - 1] || '', year: passedL.includes('B2') ? 3 : passedL.includes('B1') ? 2 : 1, th, se: R.cat.se };
      skills = tally(R.qs, R.marks);
      if (isUni(p0)) {
        const o = regOf(p0);
        if (o.term) {   // 受け直し（1回だけ）：高いほうの結果を使う。上がった時だけ入り直す（学生証・約束・週の予定はそのまま）
          const was = yrOf(o); placed.re = true; placed.was = was;
          if (placed.year > was) { S.reg[p0.id] = { term: 0, terms: {}, closed: {}, granted: [], fails: {}, tl: {}, deg: {}, student: o.student, pledge: o.pledge, plan: o.plan, cbe: o.cbe }; enroll(p0, placed.year); regOf(p0).place = skills; regOf(p0).theta = Math.round(th * 100) / 100; }
          else placed.year = was;
          regOf(p0).retook = today(); regOf(p0).placed = today();
        } else { enroll(p0, placed.year); regOf(p0).place = skills; regOf(p0).theta = Math.round(th * 100) / 100; regOf(p0).placed = today(); }
        if (!placed.re || placed.year > placed.was) regOf(p0).top = placed.top;
        const pi = { d: today(), n: R.qs.length, th: Math.round(th * 100) / 100, se: Math.round(R.cat.se * 100) / 100, st: place.map(x => [x.l.cefr, x.ok, x.n, x.got ? 1 : 0]), sk: skills, year: placed.year, top: placed.top };
        regOf(p0).tests = (regOf(p0).tests || []).concat(pi).slice(-3);   // 編入試験の分析（受け直しもふくめて）
      }
      R.miss = [];
    }
    if (R.mode === 'xfer') {
      // 編入学テスト：全体 80% と、分野ごとに 60% 以上で合格。落ちたら弱い分野の語を復習に入れ、3日後にまた
      skills = tally(R.qs, R.marks);
      const r = regOf(p0), okAll = acc >= PASS && Object.values(skills).every(([o, n]) => o / n >= 0.6), tries = ((r.xfer && r.xfer.tries) || 0) + 1;
      if (okAll) r.xfer = { ok: today(), tries, skills };
      else {
        r.xfer = { last: today(), tries, skills };
        const weak = weakOf(skills), ids = new Set(curriculum(p0).filter(l => /^B[12]\+?$/.test(l.cefr || '')).flatMap(l => l.subjects.flatMap(sj => (sj.units || []).map(u => u.id))));
        const kindOf = { vocab: 'w', listen: 'w', sent: 's', read: 'w' };
        const bridge = [...new Set(weak.map(k => kindOf[k]))].flatMap(kd => itemsOf(p0).filter(it => ids.has(it.unit) && it.kind === kd).sort((a, b) => b.star - a.star).slice(0, 8));
        bridge.forEach(it => { S.items[it.k] = Object.assign({ r: 0, w: 0 }, S.items[it.k], { box: 0, last: today() }); });
        R.bridge = bridge.length;
      }
      xfer = { ok: okAll, bridge: R.bridge || 0 };
    }
    const graduated = sem && sem.life && !wasDone && semDone(sem) ? sem : null;
    const closed = (R.mode === 'unit' || R.mode === 'test' || R.mode === 'final' || R.mode === 'cbe' || R.mode === 'chk') && isUni(p0) && termReady(p0) ? closeTerm(p0) : null;
    const bonus = questBonus();
    const saveNow = () => { save(); if (window.langSync && window.langSync.now) window.langSync.now(); };   // 課・テストが終わったら、待たずにクラウドへ（2026-12-05 ひびき「テスト完了するときにそのデータを保存」）
    const lv = level(lxpOf(S.lang)), up = lv > R.lv0;
    const mode = R.mode, unit = R.unit, fsj = R.sj, iact = R.integ;
    const rtNew = R.mode === 'unit' && !closed && !graduated ? R.rtNew : null;   // まちがい直しへ（学期や段階が終わった時は、その知らせを先に）
    const good = rtNew ? false : fin ? fin.ok : cbe ? cbe.ok : adm ? adm.ok : xfer ? xfer.ok : mode === 'unit' || mode === 'test' ? star >= 2 : chk ? chk.every(x => x.ok) : acc >= PASS;   // 確認テストは、全部の講が免除になった時だけ「できた」
    try { if (perfect && (mode === 'unit' || mode === 'review') && !iact) sfx.perfect(); else if (up || (good && mode !== 'review' && mode !== 'place' && !iact)) sfx.pass(); } catch (e) { /* なし */ }   // 合格の音：結果を出す前、保存より先に（2026-12-06 ひびき「結果を見るとき…遅れないように」。前は 250ms 待っていた）
    saveNow();
    const nextU = mode === 'unit' && star >= 2 && !rtNew ? (u => u && u !== unit ? u : null)(nextUnit(p0)) : null;
    const nextLbl = u => { const [sj, no] = unitSj(u), [sj0] = unitSj(unit), cd = sj && sj !== sj0 ? (infoOf(p0, sj.id) || {}).code : ''; return no ? `${cd ? esc(cd) + ' ' : ''}${t('第{0}講', no)} ${esc(nm(u))}` : t('次の授業へ'); };
    const resLine = mode === 'place' ? ['joy', t('Welcome to Genrai! I will study with you.')]
      : graduated ? ['joy', t('You finished a whole level. I am so proud!')]
      : mode === 'pre' ? ['ok', t('Now we know where you start. Let us grow from here.')]
      : perfect ? ['joy', t('Perfect! Every lamp is on.')]
      : mode === 'review' ? ['ok', t('Good review. Those words will stay longer now.')]
      : good ? ['ok', t('You did it. Nice work!')]
      : ['try', t('Almost there. Mistakes are how we learn. Once more?')];
    // ミニテスト（授業・復習）の結果は、点数・合格・ランプ・次へのボタンだけ（2026-12-06 ひびき「ミニテストの結果画面をもっとシンプルに」）
    const lean = mode === 'unit' || mode === 'review';
    app.innerHTML = `
      <section class="result ${lean ? 'lean' : ''}">${lean ? whereBar(mode, mode === 'unit' ? unit : null, rtNew ? '' : uiLang() === 'ja' ? 'の結果' : ' · Result') : ''}${iact ? integNote(p0, iact) : ''}
        ${isUni(p0) && !iact && !lean ? buddy(...resLine) : ''}
        ${closed ? termEndHtml(p0, closed) : ''}
        ${graduated ? `<p class="levelup">${t('🎓 {0} 修了！ もう「{1}」レベルです', esc(graduated.cefr), esc(nm(graduated, 'life')))}</p>` : ''}
        ${up && SHOW_LV ? `<p class="levelup">${t('レベルアップ！ Lv {0}「{1}」', lv, title(lv))}</p>` : ''}
        <h2>${mode === 'unit' ? esc(nm(unit)) : mode === 'test' ? t('{0} 認定テスト', esc(R.level.cefr || nm(R.level))) : mode === 'place' || mode === 'adm' ? t('編入試験') : mode === 'xfer' ? t('B2 チェック（任意）') : mode === 'final' ? esc(infoOf(p0, fsj.id).code) + ' · ' + t('期末試験') : mode === 'cbe' ? esc(infoOf(p0, fsj.id).code) + ' · ' + t('試験で単位') : mode === 'chk' ? esc(infoOf(p0, fsj.id).code) + ' · ' + t('確認テスト') : mode === 'prac' ? esc(infoOf(p0, fsj.id).code) + ' · ' + t('練習テスト') : mode === 'pre' ? esc(infoOf(p0, fsj.id).code) + ' · ' + t('はじめの力チェック') : t('復習')}</h2>
        ${prac ? `<p class="pass ${prac.sc >= 80 ? 'ok' : ''}">${t('練習 {0} 点（成績には入りません）', prac.sc)}</p>
          <p class="can">${prac.sc >= 80 ? t('期末と同じ形で 80 を超えました。この調子です。') : t('弱い目標を復習すると、期末の準備が進みます。')}</p>
          <table class="prof goals"><tbody>${fsj.goals.map(([g], i) => { const [o, n] = prac.g[i]; return `<tr><td>${!n ? '–' : o === n ? '✓' : o / n >= 0.5 ? '△' : '✗'}</td><td>${esc(gTxt(g))}</td><td>${n ? o + ' / ' + n : t('まだ')}</td></tr>`; }).join('')}</tbody></table>` : ''}
        ${pre ? `<p class="pass">${t('はじめの力 {0} 点（成績には入りません）', pre.sc)}</p>
          <p class="can">${t('いまの力の記録です。期末のあと、ここからどれだけ伸びたかを見せます。知らなかった問いは、これから講で学びます。')}</p>
          <table class="prof goals"><tbody>${fsj.goals.map(([g], i) => { const [o, n] = pre.g[i]; return `<tr><td>${!n ? '–' : o + ' / ' + n}</td><td>${esc(gTxt(g))}</td></tr>`; }).join('')}</tbody></table>` : ''}
        ${fin ? `<p class="pass ${fin.ok ? 'ok' : ''}">${gradingOf(fsj).quiz ? t('期末 {0} 点 · 科目の成績 {1}（クイズ {2}% ＋ 期末 {3}%）', fin.sc, fin.pct, gradingOf(fsj).quiz, gradingOf(fsj).final) : t('期末 {0} 点 · 科目の成績 {1}', fin.sc, fin.pct)}</p>
          <p class="can">${fin.ok ? t(crHold(fsj) ? '合格！ この科目は履修済みです。単位は準備中で、成績は残ります。' : '合格！ この科目の単位がとれました。') + (fin.cap ? ' ' + t('再試験なので成績は B- まで。') : '') : fin.left ? t('80 で合格。✗ の目標を復習してから、学期中にもう1回だけ受けられます（最高 B-）。') : t('今学期は F。後の学期にこの科目を取り直せます（2回まで）。')}</p>
          ${gainHtml(gainOf(p0, fsj))}
          <table class="prof goals"><tbody>${fin.goals.map(([g, o, n]) => `<tr><td>${o === n ? '✓' : o / n >= 0.5 ? '△' : '✗'}</td><td>${esc(gTxt(g))}</td><td>${o} / ${n}</td></tr>`).join('')}</tbody></table>` : ''}
        ${placed ? `<p class="pass ok">${placed.top ? t('{0} まで合格', esc(placed.top)) + ' · ' : ''}${t('{0}年生', placed.year)}</p>
          ${placed.re ? `<p class="can">${placed.year > placed.was ? t('上の学年へ移りました。{0}年生から始めます。', placed.year) : t('学年はそのまま（{0}年生）。受け直しは高いほうの結果を使います。', placed.year)}</p>` : ''}
          <p class="can" ${placed.re ? 'hidden' : ''}>${placed.year > 1 ? t('{0}年生から始めます。それより前の学年の単位は認定しました。', placed.year) : placed.top ? t('1年生から始めます。') : t('A1 にまだ届いていません。1年生から始めます。')}</p>
          ${placed.top && !placed.re ? `<p class="small">${t('合格したレベルから始めます。まずここでの学び方に慣れて、「自分はできる」という自信をつけてから、少しずつ上へ進みましょう。')}</p>` : ''}
          ${placed.top ? candoHtml(p0, placed.top, t('{0} でできること', esc(placed.top))) : ''}
          ${place.filter(x => x.got && x.l.life).slice(-1).map(x => `<p class="can">${t('{0} ＝「{1}」力はもうあります。', esc(x.l.cefr), esc(nm(x.l, 'life')))}</p>`).join('')}
          <div class="scale">${place.map((x, k) => `<span class="${x.got ? 'got' : ''}">${esc(x.l.cefr)}</span>`).join('')}<i style="left:${Math.max(0, Math.min(100, (placed.th + 0.5) / place.length * 100))}%"></i></div>
          <p class="small">${t('{0} 問で判定（重みつきの推定）', R.qs.length)}</p>
          <h3>${t('分野ごと')}</h3>${skillTable(skills)}
          <p class="can">${t('次は入学許可書と科目選択です。')}</p>` : ''}
        ${adm ? `<p class="pass ${adm.ok ? 'ok' : ''}">${t('{0} 点', adm.sc)} · ${adm.ok ? t('{0}年編入に合格', adm.want) : t('新入生（1年）として入学')}</p>
          <p class="can">${adm.ok ? t('{0}年生から始めます。それより前の学期の単位は認定しました。', adm.yr) : t('{0}年編入の基準（80 点）にとどきませんでした。1年生から始め、取った科目はそのまま単位になります。', adm.want)}</p>
          <p class="can">${t('次は合格通知です。')}</p>` : ''}
        ${cbe ? `<p class="pass ${cbe.ok ? 'ok' : ''}">${t('{0} 点', cbe.sc)}</p>
          <p class="can">${cbe.ok ? t('合格！ {0} の単位を認定しました（T。GPA には入りません）。', esc(cbe.code)) : t('80 にとどきませんでした。この科目は授業で学びます（試験で単位は1回だけ）。')}</p>` : ''}
        ${chk ? `<p class="pass ${chk.every(x => x.ok) ? 'ok' : ''}">${t('免除 {0} / {1} 講', chk.filter(x => x.ok).length, chk.length)}</p>
          <ul class="chkres">${chk.map(x => `<li class="${x.ok ? 'ok' : ''}"><span>${x.ok ? '✓' : '✗'}</span><b>${t('第{0}講', (fsj.units || []).indexOf(x.u) + 1)} ${esc(nm(x.u))}</b><small>${x.o} / ${x.n}</small></li>`).join('')}</ul>
          <p class="can">${chk.every(x => x.ok) ? t('覚えていました。この講は受けなくてよくなりました。') : t('✗ の講は、もう一度受けてください。答えは復習にも入れました。')}</p>` : ''}
        ${xfer ? `<p class="pass ${xfer.ok ? 'ok' : ''}">${xfer.ok ? t('B2 に届いています！ 英語で働ける力です') : t('B2 まで、もう少し。弱い分野を復習に入れました')}</p>
          ${skillTable(skills)}
          <p class="can">${xfer.ok ? t('次は3年の科目選択です。') : t('弱い分野の語を {0} 語、復習に入れました（補強）。{1} からまた受けられます。', xfer.bridge, shiftDay(today(), XFER_WAIT))}</p>` : ''}
        ${mode === 'test' ? `<p class="pass ${star >= 2 ? 'ok' : ''}">${star >= 2 ? t('合格！ この段階の単位をすべて認定') : t('80% で合格。もう一回！')}</p>` : ''}
        ${rtNew ? window.TW_RT.resHtml(twApi(), rtNew, unit) : mode === 'unit' ? `<p class="pass big ${star >= 2 ? 'ok' : ''}">${star >= 2 ? '✓ ' + t('できた！') : t('まだ')}</p>` : ''}
        ${mode === 'unit' && !rtNew && unitPts(unit).length ? `<section class="sumbox rpts"><h3>${t('この講のポイント')}</h3><ul>${unitPts(unit).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
        ${mode === 'unit' ? '' : mode === 'place' ? '' : `<div class="lamps big">${R.marks.map((m, i) => `<span class="lamp ${m}">${lampMark(m, i)}</span>`).join('')}</div>`}
        <dl class="nums">
          ${SHOW_LV ? '' : '<!--'}<div><dt>XP</dt><dd>+${R.xp}${bonus ? ` <small>${t('＋宝箱 {0}', bonus)}</small>` : ''}</dd></div>
          <div><dt>${t('正解')}</dt><dd>${R.ok} / ${R.qs.length}</dd></div>
          <div><dt>${t('最長連鎖')}</dt><dd>${R.maxCombo}</dd></div>${SHOW_LV ? '' : '-->'}
        </dl>
        ${perfect && SHOW_LV ? `<p class="note">${t('全部ともった！ ボーナス +20 XP')}</p>` : ''}
        ${uiLang() === 'ja' && !lean && mode !== 'unit' && mode !== 'chk' ? tipHtml() : ''}
        ${R.miss.length && !lean && mode !== 'unit' ? (mode === 'unit' ? `<details class="missd"><summary>${t('復習に入れたもの')} · ${R.miss.length}</summary><ul class="miss">${R.miss.sort((a, b) => b.it.star - a.it.star).map(q => `<li><span class="imp">${stars(q.it.star)}</span>${esc(missText(q))}</li>`).join('')}</ul></details>` : `<h3>${t('復習に入れたもの')}</h3><ul class="miss">${R.miss.sort((a, b) => b.it.star - a.it.star).map(q => `<li><span class="imp">${stars(q.it.star)}</span>${esc(missText(q))}</li>`).join('')}</ul>`) : ''}
        ${brkHtml}
        ${mode === 'unit' ? `<div class="row one"><button class="go big" id="again">${rtNew ? '▶ ' + t('まちがえた問いだけ、もう一度') : star >= 2 ? (nextU ? '▶ ' + nextLbl(nextU) : t('マイ学習へ')) : R.passage ? t('もう一度読む') : t('もう一回')}</button></div>
        ${star >= 2 && !rtNew && !nextU ? '' : `<p class="hlink"><button class="link" id="home">${t('マイ学習へ')}</button></p>`}` : `
        <div class="row">
          <button class="go ghost" id="home">${t('ホームへ')}</button>
          <button class="go" id="again">${mode === 'test' ? t('もう一回') : (reviewList().length ? t('つづけて復習') : t('ホームへ'))}</button>
        </div>`}
        ${hn ? `<p class="hnote"><span aria-hidden="true">${hn[0]}</span> ${hn[1]}</p>` : ''}
      </section>`;
    const hm = document.getElementById('home'); if (hm) hm.onclick = home; bindRec(); bindBrk();
    const lvl = R.level;
    if (mode === 'adm') { const a = document.getElementById('again'); a.textContent = t('合格通知を開く'); a.onclick = () => applyScreen(p0.id, 'review'); }
    else if (mode === 'place' && isUni(p0) && placed.re) { const a = document.getElementById('again'); if (placed.year > placed.was) { a.textContent = t('科目選択へ'); a.onclick = regScreen; } else { a.textContent = t('ホームへ'); a.onclick = home; } }
    else if (mode === 'place' && isUni(p0) && S.apl && S.apl.dept === p0.id && !S.apl.ok) { const a = document.getElementById('again'); a.textContent = t('合格通知を開く'); a.onclick = () => applyScreen(p0.id, 'review'); }
    else if (mode === 'place' && isUni(p0)) { const a = document.getElementById('again'); a.textContent = t('入学許可書を見る'); a.onclick = admitLetter; }
    else if (mode === 'place' || (mode === 'xfer' && xfer.ok)) { const a = document.getElementById('again'); a.textContent = t('科目選択へ'); a.onclick = isUni(p0) ? regScreen : home; }
    else if (closed && isUni(p0) && ['study', 'ext'].includes(phase(p0))) { const a = document.getElementById('again'); a.textContent = t('次の学期の科目選択へ'); a.onclick = regScreen; }
    else if (closed && isUni(p0) && phase(p0) === 'xfer') { const a = document.getElementById('again'); a.textContent = t('編入学テストへ'); a.onclick = home; }
    else if (mode === 'xfer') { const a = document.getElementById('again'); a.textContent = t('補強の復習'); a.onclick = () => reviewList().length ? startReview() : home(); }
    else if (mode === 'prac') { const a = document.getElementById('again'); a.textContent = t('準備チェックへ'); a.onclick = () => prepScreen(fsj.id); }
    else if (mode === 'chk') { const a = document.getElementById('again'); a.textContent = t('科目のページへ'); a.onclick = () => courseScreen(fsj.id); }
    else if (mode === 'pre') { const a = document.getElementById('again'), u1 = (fsj.units || []).find(u => unitOpen(u)); a.textContent = u1 ? '▶ ' + t('第{0}講', 1) + ' ' + nm(u1) : t('科目のページへ'); a.onclick = () => u1 ? startUnit(u1.id) : courseScreen(fsj.id); const hm2 = document.getElementById('home'); if (hm2) { hm2.textContent = t('科目のページへ'); hm2.onclick = () => courseScreen(fsj.id); } }
    else if (mode === 'final') {
      const a = document.getElementById('again');
      if (fin.ok) { a.textContent = '📄 ' + t('成績を見る'); a.onclick = transcript; }   // 2026-12-16 ひびき「期末テストでボタンがどっちもホームになっているバグ」：左は ホームへ、右は成績へ
      else if (!fin.left) { a.textContent = t('科目のページへ'); a.onclick = () => courseScreen(fsj.id); }
      else { const weakG = fin.goals.map((g, i) => g[1] < g[2] ? i : -1).filter(i => i >= 0); a.textContent = t('弱い目標を復習'); a.onclick = () => startGoalReview(fsj.id, weakG); }
    }
    else document.getElementById('again').onclick = () => mode === 'unit' ? (rtNew ? startFix(unit, rtNew) : star >= 2 ? (nextU ? startUnit(nextU.id) : home()) : startUnit(unit.id)) : mode === 'test' ? startTest(lvl.id) : (reviewList().length ? startReview() : home());
    if (mode === 'unit' && !rtNew && star >= 2 && window.TW_CH && isUni(p0)) { try { window.TW_CH.res(twApi(), unit, nextU); } catch (e) { /* なし */ } }   // クイズのあと「使ってみる」（2026-12-23、js/chapter.js）
    R = null;
    window.scrollTo(0, 0);
  }

  /* ---------- 60秒ラッシュ（○×） ---------- */
  function rushCard() {
    const p = pack(), it = pick(R.pool), truth = Math.random() < 0.5;
    if (it.kind === 'r') return { it, top: it.old, bottom: truth ? it.w : pick(wrongNew(it, p)), truth, show: it.old + ' → ' + it.w };
    if (it.kind === 'l') return { it, top: it.w, bottom: truth ? it.exOld : distract(it, 'exOld', 1, ['l'])[0], truth, show: it.w + ' = ' + it.ex };
    if (it.kind === 'p') return { it, top: truth || Math.random() < 0.5 ? it.w : pick(badOf(it)), bottom: t('正しいつづり？'), truth: truth || false, show: it.w, fix: true };
    if (it.kind === 'g' && it.en) return { it, top: it.w, bottom: truth ? it.en : distract(it, 'en', 1, ['g'])[0], truth, show: it.w + ' = ' + it.en };
    if (it.kind === 'd' && it.def) return { it, top: it.w, bottom: truth ? it.def : distract(it, 'def', 1, ['d'])[0], truth, show: it.w + ' — ' + it.def };
    if (it.kind === 'w' && (it.img || it.def)) {
      const f = it.img && Math.random() < 0.5 ? 'img' : (it.def ? 'def' : 'img');
      return { it, top: it.w, bottom: truth ? it[f] : distract(it, f, 1)[0], truth, show: (it.img || '') + ' ' + it.w + (it.def ? ' — ' + it.def : '') };
    }
    if (it.kind === 'w' && it.py) return { it, top: it.w, bottom: truth ? it.py : distract(it, 'py', 1)[0], truth, show: it.w + ' ' + it.py };
    return { it, top: it.w + (it.py ? '  ' + it.py : ''), bottom: truth ? it.m : distract(it, 'm', 1, [it.kind])[0], truth, show: it.w + ' = ' + it.m };
  }
  const rushOk = p => itemsOf(p).some(it => ['w', 'p', 'r', 'l', 'g', 'd'].includes(it.kind));
  function startRush() {
    if (brkGate()) return;
    focus(true);
    const pool = itemsOf(pack()).filter(it => ['w', 'p', 'r', 'l', 'g', 'd'].includes(it.kind));
    R = { mode: 'rush', end: Date.now() + RUSH_SEC * 1000, score: 0, combo: 0, maxCombo: 0, pool, lv0: level(lxpOf(S.lang)), miss: 0 };
    app.innerHTML = `
      <section class="play rush">
        <div class="bar">
          <button class="quit" id="quit">✕ <span class="ql">${t('やめる')}</span></button>
          <div class="clock"><span id="clockbar"></span></div>
          <span class="combo" id="rscore">0</span>
        </div>
        <div class="qcard">
          <p class="qlabel">${t('60秒ラッシュ')} · ${t('合っていれば ○')}<span class="imp">${t('まちがえると −3秒')}</span></p>
          <p class="prompt" id="rw"></p>
          <p class="sub big" id="rm"></p>
          <div class="opts tf">
            <button class="opt" id="yes"><span class="key">←</span>${t('○ 合ってる')}</button>
            <button class="opt" id="no"><span class="key">→</span>${t('× ちがう')}</button>
          </div>
        </div>
        <p class="flash" id="flash" aria-live="polite"></p>
      </section>`;
    quitGuard(document.getElementById('quit'), () => { clearInterval(timer); home(); });
    document.getElementById('yes').onclick = () => rushAnswer(true);
    document.getElementById('no').onclick = () => rushAnswer(false);
    rushNext();
    timer = setInterval(rushTick, 100);
  }
  function rushNext() {
    let c; for (let k = 0; k < 5; k++) { c = rushCard(); if (c.bottom) break; }
    if (c.fix) c.truth = c.top === c.it.w;
    R.cur = c;
    document.getElementById('rw').textContent = c.top;
    document.getElementById('rm').textContent = c.bottom;
  }
  function rushAnswer(said) {
    if (!R || R.mode !== 'rush') return;
    const ok = said === R.cur.truth, fl = document.getElementById('flash');
    if (ok) { R.score++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo); sfx.good(R.combo); fl.textContent = '○'; fl.className = 'flash ok'; }
    else { R.combo = 0; R.miss++; R.end -= 3000; sfx.bad(); buzz(40); fl.textContent = '× ' + R.cur.show; fl.className = 'flash ng'; record(R.cur.it, false); }
    document.getElementById('rscore').textContent = R.score;
    rushNext();
  }
  function rushTick() {
    const left = Math.max(0, R.end - Date.now());
    const b = document.getElementById('clockbar'); if (b) b.style.width = (left / (RUSH_SEC * 1000) * 100) + '%';
    if (left <= 0) rushEnd();
  }
  function rushEnd() {
    logAdd('kf');
    clearInterval(timer);
    const best = S.rush[S.lang] || 0, isBest = R.score > best;
    if (isBest) S.rush[S.lang] = R.score;
    const xp = R.score * 3; addXp(xp); addTime(RUSH_SEC); quest().rush++; quest().combo = Math.max(quest().combo, R.maxCombo);
    const bonus = questBonus(); save();
    const lv = level(lxpOf(S.lang)), up = lv > R.lv0; if (up) sfx.up();
    app.innerHTML = `
      <section class="result">
        ${up && SHOW_LV ? `<p class="levelup">${t('レベルアップ！ Lv {0}「{1}」', lv, title(lv))}</p>` : ''}
        <h2>${t('60秒ラッシュ')}</h2>
        <p class="bignum">${R.score}<small>${t(' 点')}</small></p>
        <p class="note">${isBest ? t('自己ベスト更新！') : t('ベスト {0} 点', best)}</p>
        <dl class="nums">
          ${SHOW_LV ? `<div><dt>XP</dt><dd>+${xp}${bonus ? ` <small>${t('＋宝箱 {0}', bonus)}</small>` : ''}</dd></div>
          <div><dt>${t('最長連鎖')}</dt><dd>${R.maxCombo}</dd></div>` : ''}
          <div><dt>${t('ミス')}</dt><dd>${R.miss}</dd></div>
        </dl>
        <div class="row"><button class="go ghost" id="home">${t('ホームへ')}</button><button class="go" id="again">${t('もう一回')}</button></div>
      </section>`;
    document.getElementById('home').onclick = home;
    document.getElementById('again').onclick = startRush;
    R = null;
  }

  /* ---------- ホーム ---------- */
  // いま進める段階：前に開いていた段階 → パックのおすすめ（英語は B2）→ 単位が残っている最初の段階
  const lvName = l => nm(l) + (l.cefr && langDept(pack()) ? ' · ' + l.cefr : l.track ? ' · ' + t(l.track) : '');   // 言語でない学科は「1年 秋学期」だけ
  const soonLine = sjs => sjs.length ? `<p class="soon">${t('準備中：')}${sjs.map(sj => esc(nm(sj)) + (sj.credits ? `（${sj.credits}）` : '')).join(t('・'))}</p>` : '';
  function curLevel(p) {
    const lv = curriculum(p), want = (S.openLv || {})[p.id] || p.start;
    return lv.find(l => l.id === want) || lv.find(l => l.subjects.some(sj => sj.units && !subjectDone(p, sj))) || lv[0];
  }
  /* ミニテストの結果で、学んだことをもう一度（2026-12-06 ひびき「シンプルでありながら、勉強した内容をまた見せることはどうだろう」→「そうしよ」）：
     この講のポイント（LA_FMT のまとめ、3行まで）・問題ごとの ✓✗（押すと 正解 と 本文のその文）・次の講の番号と名前・ミスがあれば「復習に入れました」1行 */
  /* 講の目標（2026-12-07 学習体験の改善）：この講がどの学習目標のためのものか。授業の最初に1行で見せる（目標が先に分かると、読むときに何をつかめばいいかが分かる） */
  const unitGoal = u => { const [sj] = unitSj(u); if (!sj || !sj.goals) return null; const gi = sj.goals.findIndex(([, us]) => us.includes(u.id)); return gi < 0 ? null : { gi, g: sj.goals[gi][0] }; };
  const goalTag = u => { const x = u && unitGoal(u); return x ? `<p class="ugoal"><span aria-hidden="true">🎯</span> <b>${t('目標{0}', x.gi + 1)}</b> ${esc(gTxt(x.g))}</p>` : ''; };
  const unitSj = u => { for (const l of (pack().levels || [])) for (const sj of l.subjects) { const i = (sj.units || []).indexOf(u); if (i >= 0) return [sj, i + 1]; } return [null, 0]; };
  const unitPts = u => { const F = (window.LA_FMT || {})[u.id] || {}, sm = (jaU(u.id) ? F.sj : F.s) || []; const rk = u.kit || (u.rule && !Array.isArray(u.rule) && u.rule.ex ? u.rule : null); return sm.length ? sm.slice(0, 3) : rk ? [ruleN(rk)].concat(rk.ex.slice(0, 2).map(([a, b]) => a + ' → ' + b)) : []; };
  function unitEvid(it, q, a) {   // 本文の中で、問いと答えにいちばん近い1文
    const J = jaU(it.unit), f = unitById(it.unit), u = f && f.u; if (!u) return '';
    const ja = !!J, txt = ja ? J.x : (u.text || (u.lines || []).map(l => l[1]).join('\n')); if (!txt) return '';
    const toks = x => { x = String(x).toLowerCase(); if (ja) { const o = new Set(); for (let i = 0; i < x.length - 1; i++) { const b = x.slice(i, i + 2); if (!/[\s、。「」？！・（）]/.test(b)) o.add(b); } return o; } return new Set(x.match(/[a-z0-9]{4,}/g) || []); };
    const A = toks(a), Q = toks(q); let best = '', bs = 0;
    String(txt).split('\n').forEach(par => sents(par, ja).forEach(x => { const T = toks(x); let sc = 0; A.forEach(w => { if (T.has(w)) sc += 2; }); Q.forEach(w => { if (T.has(w)) sc += 1; }); if (sc > bs) { bs = sc; best = x.trim(); } }));
    return bs >= 2 ? best : '';
  }
  /* 2026-12-06 ひびき「結果のところをポイントだけ残そう」：講のミニテストの結果は 合格・％・この講のポイント・次へ だけ。
     問題ごとの ✓✗、ヒント、復習に入れたものの一覧は出さない（まちがえた問いは裏で復習に入る）。resQsHtml はいまは使わない */
  function resQsHtml() {
    return `<ul class="resq">${R.qs.map((q, i) => { const m = R.marks[i], ok = m === 'lit', it = q.it, mk = `<span class="rqm ${ok ? 'ok' : 'ng'}" aria-label="${ok ? t('正解') : t('まちがい')}">${ok ? '✓' : '✗'}</span>`;
      if (it.kind !== 'c' || it.ord) return `<li class="rqp">${mk}<span>${esc(missText(q))}</span></li>`;
      const j = jaC(it), qq = j ? j[0] : it.q, a = j ? j[1] : it.a, ev = unitEvid(it, qq, a);
      return `<li><details><summary>${mk}<span>${esc(qq)}</span></summary><p><b>${t('答え')}</b>　${esc(a)}</p>${ev ? `<p class="rqev"><b>${t('本文より')}</b>　${esc(ev)}</p>` : ''}</details></li>`; }).join('')}</ul>`;
  }
  function nextUnit(p) {
    if (isUni(p)) {   // 今学期に申請した科目から
      const r = regOf(p), list = r.closed[r.term] ? [] : (r.terms[r.term] || []);
      for (const id of list) for (const u of infoOf(p, id).sj.units) if (unitOpen(u) && !passed(p.id, u)) return u;
    }
    const lv = curLevel(p);
    for (const sj of lv.subjects) for (const u of sj.units || []) if (unitOpen(u) && !passed(p.id, u)) return u;
    for (const g of groups(p)) for (const u of g.list) if (unitOpen(u) && (S.units[p.id + '|' + u.id] || 0) < 3) return u;
    return groups(p)[0].list[0];
  }
  /* つづきから（2026-12-23）：今学期の科目（単位外も）のうち、最後に開いた科目の次の講。記録がなければ、最後に学んだ日が新しい科目 → 科目の並び順。
     S.cont = { u: 講の id, d: 日 } は startUnit が書く。ほかの端末でそのあと学んだ時は、日の新しいほうを使う */
  function contUnit(p) {
    if (!isUni(p)) return nextUnit(p);
    const r = regOf(p), ids = r.closed[r.term] ? [] : liveIds(p, (r.terms[r.term] || []).concat((r.audit || {})[r.term] || [])), day = u => (S.lp || {})[p.id + '|' + u.id] || (S.passOn || {})[p.id + '|' + u.id] || '';
    const wt = weekTodo(p, r).by, c = [...new Set(ids)].map(id => infoOf(p, id)).filter(Boolean).map(({ sj }) => {
      const us = sj.units || [], n = us.find(u => unitOpen(u) && !passed(p.id, u)), here = S.cont && us.some(u => u.id === S.cont.u);
      return { n, on: ((wt[sj.id] || {}).left || 0) > 0 || !!(n && fixOf(n)), d: us.reduce((a, u) => day(u) > a ? day(u) : a, here ? S.cont.d + '+' : '') };   // 同じ日なら、最後に開いた科目を先に
    }).filter(x => x.n), wk = c.filter(x => x.on);   // 今週の分がのこっている科目（とまちがい直しの途中）を先に（2026-12-30）
    return c.length ? (wk.length ? wk : c).reduce((a, b) => b.d > a.d ? b : a).n : null;
  }
  const credits = (p, l) => l.subjects.reduce((a, sj) => [a[0] + ((isUni(p) ? crCnt(p, sj) : subjectDone(p, sj)) ? sj.credits : 0), a[1] + sj.credits], [0, 0]);
  const LOGO = `<img class="logo seal" src="seal.svg" alt="" width="40" height="40">`, SEAL = `<img class="logo seal" src="seal.svg" alt="" width="40" height="40">`;   // 正式な書類（合格通知など）は円の印
  // 学位の進み（分野ごと）
  function degreeHtml(p, d, e, r) {
    const got = r.deg && r.deg[d.id];
    const row = (label, have, need) => `<tr class="${have >= need ? 'got' : ''}"><th>${label}</th><td>${Math.min(have, need)} / ${need}</td><td><span class="meter"><i style="width:${Math.min(100, Math.round(have / need * 100))}%"></i></span></td></tr>`;
    return `<div class="degree ${got ? 'got' : ''}"><p><b>${got ? '🎓 ' : ''}${esc(nm(d))}</b> <small>${got ? t('{0} 取得', got) : t('{0} 単位', d.total)}</small></p>
      <table class="tr">${coreOf(p, d).length ? row(t('コア科目'), coreOf(p, d).filter(x => hasCr(p, x.sj)).length, coreOf(p, d).length) : ''}${areasOf(p, d).length ? row(t('教養の分野'), areasOf(p, d).filter(a => areaDone(p, a)).length, areasOf(p, d).length) : ''}${row(t('専攻必須'), e.req, d.req)}${row(t('専攻選択'), e.maj, d.maj)}${row(t('教養'), e.gen, d.gen)}${p.id === UNI && d.total >= 120 && sevenOf(p).length ? row(t('教養必修'), sevenGot(p), sevenOf(p).length) : ''}${d.min ? row(t('副専攻'), e.min, d.min) : ''}${row(t('合計'), e.total, d.total)}${termsNeed(r, d) ? row(t('登録して終えた学期'), termsDone(r), termsNeed(r, d)) : ''}</table></div>`;
  }
  // わたしの学び方（成績表の中）：答えの記録だけから。データが少ない間は「まだ」と出す
  const TYPES = { steps: '手順のならべかえ', pic: '絵 → 語', hearpic: '聞いて絵', listen: '聞きとり', def: '説明 → 語', wdef: '語 → 説明', order: 'ならべかえ', fill: '穴うめ', spell: 'つづり', tiles: 'つづりを組み立てる', find: 'まちがい探し', gpick: '正しい文', gfill: '文法の穴うめ', gfix: 'まちがいを直す', mhear: '聞き分け', mpic: '音とつづり', read: '読む', speak: '話す', grev: '語の部品', gmean: '語の部品', guess: '分けて当てる' };
  const SLOTS = [['朝', [5, 11]], ['昼', [12, 17]], ['夜', [18, 22]], ['深夜', [23, 4]]];
  function profileHtml() {
    const rows = {}; Object.entries(S.qt || {}).forEach(([k, a]) => { const n = TYPES[k] || k; const o = rows[n] = rows[n] || [0, 0]; o[0] += a[0]; o[1] += a[1]; });
    const ty = Object.entries(rows).filter(([, a]) => a[1] >= 6).map(([k, a]) => [k, a[0] / a[1], a[1]]).sort((x, y) => y[1] - x[1]);
    const inSlot = (h, [a, b]) => a <= b ? h >= a && h <= b : h >= a || h <= b;
    const sl = SLOTS.map(([n, r]) => { const o = [0, 0]; Object.entries(S.hr || {}).forEach(([h, a]) => { if (inSlot(+h, r)) { o[0] += a[0]; o[1] += a[1]; } }); return [n, o[1] ? o[0] / o[1] : 0, o[1]]; }).filter(x => x[2] >= 10);
    const days = Object.keys(S.time || {}).length, avg = days ? Math.round(Object.values(S.time).reduce((a, x) => a + x, 0) / days / 60) : 0;
    if (!ty.length && !sl.length) return `<h2 class="group">${t('わたしの学び方')}</h2><p class="can">${t('もう少し学ぶと、あなたに合う学び方がここに出ます。')}</p>`;
    const bar = r => `<span class="meter"><i style="width:${Math.round(r * 100)}%"></i></span>`;
    const best = sl.slice().sort((x, y) => y[1] - x[1])[0], weak = ty[ty.length - 1];
    return `<h2 class="group">${t('わたしの学び方')}</h2>
      <table class="tr prof">${ty.map(([k, r, n]) => `<tr><th>${t(k)}</th><td>${Math.round(r * 100)}%</td><td>${bar(r)}</td><td class="small">${n}</td></tr>`).join('')}</table>
      ${sl.length ? `<table class="tr prof">${sl.map(([k, r, n]) => `<tr class="${best && k === best[0] ? 'got' : ''}"><th>${t(k)}</th><td>${Math.round(r * 100)}%</td><td>${bar(r)}</td><td class="small">${n}</td></tr>`).join('')}</table>` : ''}
      <ul class="tips">
        ${best && sl.length > 1 ? `<li>${t('いちばん正解が多い時間：{0}', t(best[0]))}</li>` : ''}
        ${weak && ty.length > 1 && weak[1] < 0.85 ? `<li>${t('「{0}」は少し多めに出しています。', t(weak[0]))}</li>` : ''}
        ${S.ret && S.ret[1] >= 5 ? `<li>${t('7日以上たっても覚えていた語：{0}%', Math.round(S.ret[0] / S.ret[1] * 100))}</li>` : ''}
        ${avg ? `<li>${t('学んだ日の平均：{0} 分', avg)}</li>` : ''}
      </ul>`;
  }
  /* 自己分析（2026-12-11 ひびき「学習結果またはデータに基づいて自分のことを知れるようになってほしい。これは高められることもあるけれど、基本自分の現状を把握するもの。良い悪いよりは偏向」
     「成績の読み込み、印刷の右に自己分析と提案する」）：成績のメニューの右のボタン → #transcript/me。
     記録だけから、かたより（傾向）を両はしのものさしで出す。良い・悪いとは言わない。データが少ない軸は「まだ」。提案は下に少しだけ（高めたい時に）。
     使う記録：S.hr（時間帯ごとの答え）・S.qt（問いの形）・S.time（日ごとの学習時間）・S.log（復習／授業の回数、60日）・S.days（学んだ日）・S.units と S.first（講と最初の点）・S.ret（7日以上あとに覚えていたか） */
  const inSlotH = (h, [a, b]) => a <= b ? h >= a && h <= b : h >= a || h <= b;
  function selfData() {
    const o = { ax: [], n: 0 };
    // 時間帯：朝・昼 ↔ 夜・深夜（答えた数で）
    const sl = SLOTS.map(([n, r]) => { const a = [0, 0]; Object.entries(S.hr || {}).forEach(([h, x]) => { if (inSlotH(+h, r)) { a[0] += x[0]; a[1] += x[1]; } }); return { n, ok: a[0], all: a[1] }; });
    const ans = sl.reduce((a, x) => a + x.all, 0); o.n = ans; o.sl = sl;
    o.ax.push({ id: 'time', L: '朝・昼', R: '夜・深夜', tL: '朝・昼型', tR: '夜型', need: 30, have: ans, pos: ans ? (sl[2].all + sl[3].all) / ans : 0,
      why: ans ? t('答えた {0} 問のうち、夜・深夜 {1}%', ans, Math.round((sl[2].all + sl[3].all) / ans * 100)) : '' });
    // 学ぶ日の形：こまめ ↔ まとめて（30分以上の日に学んだ時間の割合）
    const tm = Object.values(S.time || {}).filter(x => x > 0), tot = tm.reduce((a, x) => a + x, 0), big = tm.filter(x => x >= 1800).reduce((a, x) => a + x, 0);
    o.avg = tm.length ? Math.round(tot / tm.length / 60) : 0; o.days = (S.days || []).length;
    o.ax.push({ id: 'chunk', L: 'こまめ', R: 'まとめて', need: 5, have: tm.length, pos: tot ? big / tot : 0,
      why: tm.length ? t('学んだ日の平均 {0} 分 · 30分以上の日の時間が {1}%', o.avg, Math.round(big / (tot || 1) * 100)) : '' });
    // 進む ↔ 復習（最近60日の回数）
    let rv = 0, fw = 0; Object.values(S.log || {}).forEach(x => { rv += x.r || 0; fw += (x.u || 0) + (x.s || 0); });
    o.ax.push({ id: 'rev', L: '先へ進む', R: '復習する', need: 10, have: rv + fw, pos: rv + fw ? rv / (rv + fw) : 0,
      why: rv + fw ? t('最近の {0} 回のうち、復習 {1} 回', rv + fw, rv) : '' });
    // 広く ↔ 深く（講をした分野）
    const fk = {}, fu = {}; Object.values(PACKS).forEach(pk => { if (!pk || !pk.levels || !Object.keys(S.units || {}).some(k => k.startsWith(pk.id + '|'))) return;
      try { sjInfo(pk).forEach(x => (x.sj.units || []).forEach((u, i) => { fk[pk.id + '|' + u.id] = String(x.code).split(' ')[0]; fu[pk.id + '|' + u.id] = { code: x.code, u, no: i + 1, pid: pk.id }; })); } catch (e) { /* なし */ } });
    const fl = {}; Object.entries(S.units || {}).forEach(([k, v]) => { const f = fk[k]; if (!f || !v) return; const a = fl[f] = fl[f] || { n: 0, fs: [] }; a.n++; const s = (S.first || {})[k]; if (s != null) a.fs.push(s); });
    const lec = Object.values(fl).reduce((a, x) => a + x.n, 0); o.lec = lec;
    o.fl = Object.entries(fl).map(([f, x]) => ({ f, n: x.n, sh: x.n / (lec || 1), fs: x.fs.length ? x.fs.reduce((a, v) => a + v, 0) / x.fs.length : null })).sort((a, b) => b.n - a.n);
    const top = o.fl[0];
    o.ax.push({ id: 'wide', L: '広く', R: '深く', need: 6, have: lec, pos: top ? top.sh : 0,
      why: top ? t('講の {0}% が {1} · {2} 分野', Math.round(top.sh * 100), t(fldName(top.f)), o.fl.length) : '' });
    // 一発 ↔ くり返し（講の最初の1回が 80% に届いたか）
    const fs = Object.entries(S.first || {}).filter(([k]) => fk[k]).map(([, v]) => v), re = fs.filter(v => v < 80).length;
    o.ax.push({ id: 'try', L: '1回で通る', R: 'くり返して通る', need: 5, have: fs.length, pos: fs.length ? re / fs.length : 0,
      why: fs.length ? t('{0} 講のうち、1回で通った講 {1}%', fs.length, Math.round((fs.length - re) / fs.length * 100)) : '' });
    // 平日 ↔ 週末（学んだ日の曜日。ふつうに散らばると土日は 29%）
    const ds = (S.days || []).slice(-120), we = ds.filter(d => { const [y, m, x] = d.split('-').map(Number), w = new Date(y, m - 1, x).getDay(); return w === 0 || w === 6; }).length;
    o.ax.push({ id: 'week', L: '平日', R: '週末', need: 7, have: ds.length, mid: 2 / 7, pos: ds.length ? we / ds.length : 0,
      why: ds.length ? t('学んだ {0} 日のうち、土日 {1}%（散らばると 29%）', ds.length, Math.round(we / ds.length * 100)) : '' });
    // 問いの形（正解の多い順）
    const rows = {}; Object.entries(S.qt || {}).forEach(([k, a]) => { const n = TYPES[k] || k, x = rows[n] = rows[n] || [0, 0]; x[0] += a[0]; x[1] += a[1]; });
    o.ty = Object.entries(rows).filter(([, a]) => a[1] >= 6).map(([k, a]) => ({ k, r: a[0] / a[1], n: a[1] })).sort((a, b) => b.r - a.r);
    o.ret = S.ret && S.ret[1] >= 5 ? S.ret[0] / S.ret[1] : null;
    // 学習データ（2026-12-12 講ごとの免除と同じ物差し）：合格した講の、いま覚えている度合いと7日後の度合い
    const now = today(), in7 = shiftDay(now, 7); o.kn = [];
    Object.entries(S.units || {}).forEach(([k, v]) => { if (v < 2 || !fu[k]) return; const [pid, uid] = k.split('|'), x = knowU(pid, uid, now); if (x.r == null) return;
      o.kn.push(Object.assign(x, fu[k], { f: fk[k], r7: knowU(pid, uid, in7).r })); });
    return o;
  }
  // 自己分析の「覚えている度合い」：全体・分野ごと・もうすぐうすれる講
  // 模擬テスト（試験前のまとめ review/<科目>/）の記録（2026-12-13 ひびき「もうちょっと強化させたい」）：回数・最近の点・弱い講。成績には入らない
  function mockHtml() {
    let ks = []; try { ks = Object.keys(localStorage).filter(k => k.startsWith('towana-lang-mock-')); } catch (e) { /* なし */ }
    const rows = ks.map(k => { let m = null; try { m = JSON.parse(localStorage.getItem(k)); } catch (e) { /* なし */ }
      const log = (m && m.log) || []; if (!log.length) return '';
      const id = k.slice(17), code = id.replace(/^([a-z]+)(\d+)$/, (_, a, n) => a.toUpperCase() + ' ' + n), by = {};
      log.forEach(x => Object.entries(x.by || {}).forEach(([n, [o, c]]) => { const b = by[n] = by[n] || [0, 0]; b[0] += o; b[1] += c; }));
      const weak = Object.entries(by).filter(([, [o, c]]) => c >= 2 && o / c < 0.7).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 5);
      const pc = x => Math.round(x.ok / x.n * 100);
      return `<tr><th><a href="review/${esc(id)}/#test">${esc(code)}</a></th><td>${t('{0} 回', log.length)}</td><td class="small">${log.slice(-5).map(pc).join(' → ')}%${weak.length ? ' · ' + t('弱い講：{0}', weak.map(([n, [o, c]]) => t('第{0}講', n) + ' ' + Math.round(o / c * 100) + '%').join('、')) : ''}</td></tr>`; }).join('');
    return rows ? `<h2 class="group">${t('模擬テスト')}</h2><table class="tr prof">${rows}</table><p class="small">${t('試験前のまとめの模擬テストの記録です（最近5回の正解率と、70% に届かない講）。成績には入りません。')}</p>` : '';
  }
  function knHtml(d, fade, kept) {
    const pc = x => Math.round(x * 100) + '%', n = d.kn.length, by = {};
    d.kn.forEach(x => { const a = by[x.f] = by[x.f] || { f: x.f, n: 0, k: 0, s: 0 }; a.n++; a.s += x.r; if (x.r >= KEEP) a.k++; });
    const rows = Object.values(by).sort((a, b) => b.n - a.n).slice(0, 8), cur = pack(), canRev = fade.some(x => cur && x.pid === cur.id);
    return `<h2 class="group">${t('覚えている度合い')}</h2>
      <p class="selfkn">${t('できた講 {0} のうち、いま覚えている（80%以上）講は {1}（{2}）', n, kept, pc(kept / n))}</p>
      <table class="tr prof">${rows.map(a => `<tr><th>${FLD[a.f] ? FLD[a.f][0] + ' ' : ''}${esc(t(fldName(a.f)))}</th><td>${pc(a.s / a.n)}</td><td><span class="meter"><i style="width:${pc(a.s / a.n)}"></i></span></td><td class="small">${t('{0} / {1} 講', a.k, a.n)}</td></tr>`).join('')}</table>
      ${fade.length ? `<h3 class="growh">${t('もうすぐうすれる講（7日以内に 80% を下まわる）')}</h3>
        <ul class="fadel">${fade.slice(0, 5).map(x => `<li><b>${esc(x.code)} ${t('第{0}講', x.no)}</b> ${esc(nm(x.u))} <small>${pc(x.r)} → ${pc(x.r7)}</small></li>`).join('')}</ul>
        ${canRev ? `<button class="go ghost" id="slFade">${t('うすれそうな講を復習')}</button>` : ''}` : ''}
      <p class="small">${t('講の問いに最後に答えた日と、続けて正解した復習の回数から出しています（次の復習の日に 90%、日がたつほど下がる）。80% 以上の講は、科目や版が変わっても受講を免除できます。')}</p>`;
  }
  function fadeReview(fade) {
    const p = pack(), us = new Set(fade.filter(x => x.pid === p.id).map(x => x.u.id));
    const pool = itemsOf(p).filter(it => us.has(it.unit) && it.kind !== 'e' && !it.fx && S.items[it.k]);
    const qs = weightedPick(pool, ROUND).map(it => it.kind === 'c' ? readQ(p, it) : makeQ(it));
    if (qs.length) begin({ mode: 'review', qs }); else selfPage();
  }
  function selfPage(from) {
    view = 'home'; focus(false); setHash('transcript/me');
    const d = selfData(), pc = x => Math.round(x * 100) + '%';
    const lean = a => { const m = a.mid != null ? a.mid : 0.5, v = a.pos - m, w = a.mid != null ? 0.12 : 0.1; return v >= w ? 'R' : v <= -w ? 'L' : ''; };
    const ok = d.ax.filter(a => a.have >= a.need);
    const tags = ok.filter(a => lean(a)).sort((a, b) => Math.abs(b.pos - (b.mid != null ? b.mid : 0.5)) - Math.abs(a.pos - (a.mid != null ? a.mid : 0.5))).slice(0, 3).map(a => t(lean(a) === 'R' ? a.tR || a.R : a.tL || a.L));
    const spec = a => { const has = a.have >= a.need, l = has ? lean(a) : '';
      return `<li class="spec${has ? '' : ' none'}"><p class="spl"><span class="${l === 'L' ? 'on' : ''}">${t(a.L)}</span><b>${has ? (l ? t(l === 'R' ? a.R : a.L) + ' ' + pc(l === 'R' ? a.pos : 1 - a.pos) : t('まんなか')) : t('まだ')}</b><span class="${l === 'R' ? 'on' : ''}">${t(a.R)}</span></p>
        <div class="spbar">${a.mid != null ? `<s style="left:${pc(a.mid)}"></s>` : '<s style="left:50%"></s>'}${has ? `<i style="left:${pc(Math.min(1, Math.max(0, a.pos)))}"></i>` : ''}</div>
        <p class="small">${has ? esc(a.why) : t('あと {0}（{1}）', a.need - a.have, t({ time: '問', chunk: '日', rev: '回', wide: '講', try: '講', week: '日' }[a.id]))}</p></li>`; };
    // 提案（高めたい時だけ。根拠のある方法から、いまのかたよりに合う3つまで）
    const A = id => d.ax.find(a => a.id === id), on = id => A(id).have >= A(id).need;
    const best = d.sl.filter(x => x.all >= 10).map(x => Object.assign({ r: x.ok / x.all }, x)).sort((a, b) => b.r - a.r), tips = [];
    if (on('rev') && A('rev').pos < 0.2) tips.push(t('復習が少なめです。数日あけて思い出す練習を1回はさむと、長く覚えていやすくなります（Dunlosky ほか 2013）。'));
    if (on('chunk') && A('chunk').pos > 0.6) tips.push(t('まとめて学ぶ日が多めです。同じ時間なら、何日かに分けたほうが残りやすいことが分かっています（分散学習）。'));
    if (best.length > 1 && best[0].r - best[best.length - 1].r >= 0.1) tips.push(t('正解がいちばん多いのは「{0}」（{1}）。新しい講はこの時間にすると、最初の1回で通りやすいかもしれません。', t(best[0].n), pc(best[0].r)));
    if (on('wide') && A('wide').pos > 0.7) tips.push(t('1つの分野が中心です。ときどきほかの分野の講をまぜると、考え方のちがいが見えやすくなります。'));
    const fade = d.kn.filter(x => x.r >= KEEP && x.r7 < KEEP).sort((a, b) => a.r7 - b.r7), kept = d.kn.filter(x => x.r >= KEEP).length;
    if (fade.length >= 3) tips.push(t('もうすぐうすれる講が {0} あります。いま1回思い出しておくと、覚えている期間がのびて、科目が変わっても免除のまま使えます（間隔反復）。', fade.length));
    if (on('try') && A('try').pos > 0.5) tips.push(t('くり返して通る講が多めです。本文のあとに自分のことばで1行まとめてから問いに進むと、1回で通りやすくなります（自己説明）。'));
    const fRow = x => `<tr><th>${FLD[x.f] ? FLD[x.f][0] + ' ' : ''}${esc(t(fldName(x.f)))}</th><td>${pc(x.sh)}</td><td><span class="meter"><i style="width:${pc(x.sh)}"></i></span></td></tr>`;
    app.innerHTML = `
      <section class="home transcript gr2 self">
        <div class="where"><button class="back" id="slBack">← <span class="ql">${t(from === 'reg' ? '科目選択' : '成績')}</span></button><b class="tt">${t('自己分析')}</b></div>
        <p class="selfnow">${ok.length ? (tags.length ? t('いまのわたし：{0}', tags.join('／')) : t('いまのわたし：どの軸もまんなか')) : t('もう少し学ぶと、ここにあなたのかたよりが出ます。')}</p>
        <p class="small">${t('良い・悪いではなく、かたより（傾向）です。答え {0} 問 · 学んだ日 {1} 日 · 講 {2} の記録から。', d.n, d.days, d.lec)}</p>
        <ul class="specs">${d.ax.map(spec).join('')}</ul>
        ${d.fl.length ? `<h2 class="group">${t('分野のかたより')}</h2><table class="tr prof">${d.fl.slice(0, 8).map(fRow).join('')}</table>` : ''}
        ${d.kn.length ? knHtml(d, fade, kept) : ''}
        <div id="slMiss"></div>
        ${mockHtml()}
        ${d.n >= 10 ? `<h2 class="group">${t('時間帯')}</h2><table class="tr prof">${d.sl.map(x => `<tr><th>${t(x.n)}</th><td>${pc(x.all / d.n)}</td><td><span class="meter"><i style="width:${pc(x.all / d.n)}"></i></span></td><td class="small">${x.all >= 10 ? t('正解 {0}', pc(x.ok / x.all)) : ''}</td></tr>`).join('')}</table><p class="small">${t('％は答えた数の割合。右は、その時間帯の正解の割合です。')}</p>` : ''}
        ${d.ty.length ? `<h2 class="group">${t('問いの形')}</h2><table class="tr prof">${d.ty.slice(0, 8).map(x => `<tr><th>${esc(t(x.k))}</th><td>${pc(x.r)}</td><td><span class="meter"><i style="width:${pc(x.r)}"></i></span></td><td class="small">${x.n}</td></tr>`).join('')}</table><p class="small">${t('正解の割合の多い順。右は答えた数です。')}${d.ret != null ? ' ' + t('7日以上たっても覚えていた：{0}', pc(d.ret)) : ''}</p>` : ''}
        ${tips.length ? `<h2 class="group">${t('提案')}</h2><ul class="tips">${tips.slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        <p class="small">${t('あなたの記録（この端末と、ログインしていればあなたのクラウド）だけから出しています。ほかの人には見えず、成績にも入りません。')}</p>
      </section>`;
    document.getElementById('slBack').onclick = () => from === 'reg' ? regScreen() : transcript();
    const fb = document.getElementById('slFade'); if (fb) fb.onclick = () => fadeReview(fade);
    if (window.TW_MS) window.TW_MS.mount(twApi(), document.getElementById('slMiss'));   // まちがい方（js/miss.js）
    window.scrollTo(0, 0);
  }
  /* わたしの伸ばしどころ（2026-12-05 ひびき「学生ごとに、すぐ学べること・学びづらいこと・苦手なことを探して伸ばす。学生に合った教育を」）
     目標ごと（目標がない科目は科目ごと）に、講の最初の1回の点と、合格までの回数から3つに分ける：
     よく身についている（最初の点 90%〜 で、ほぼ1回で合格）・ふつう・あと少し（最初の点 80% 未満か、合格まで平均2回以上）。講を2つ以上した目標だけ。
     伸ばし方は、効果の根拠がはっきりしているマスタリー学習（Bloom：まず「あと少し」を短い復習と別の説明で身につけてから先へ。よく身についた目標は深める問いで先へ）。
     思い出す練習（復習）・自分のことばで説明する（深める問い）も研究で効果がある。学習スタイル（視覚型など）で分けることはしない（根拠が弱い：Pashler ほか 2008）。
     ことばは責めない：「苦手」とは言わず「あと少し」 */
  function growData(p) {
    const out = [], F = window.LA_FMT || {};
    sjInfo(p).forEach(x => {
      const sj = x.sj; if (sj.soon || !(sj.units || []).length) return;
      const items = sj.goals ? sj.goals.map(([g, us], gi) => ({ g: gTxt(g), gi, us })) : [{ g: nm(sj), gi: -1, us: sj.units.map(u => u.id) }];
      items.forEach(it => {
        const uo = sj.units.filter(u => it.us.includes(u.id) && (S.first || {})[p.id + '|' + u.id] != null); if (uo.length < 2) return;
        const fs = uo.map(u => S.first[p.id + '|' + u.id]), acc = fs.reduce((a, v) => a + v, 0) / fs.length;
        const tr = uo.map(u => { const k = p.id + '|' + u.id, n = (S.ntry || {})[k], ok = passed(p.id, u); return n != null ? (ok ? n : n + 1) : (S.first[k] >= 80 ? 1 : 2); });
        const tries = tr.reduce((a, v) => a + v, 0) / tr.length;
        const st = acc >= 90 && tries <= 1.25 ? 'up' : acc < 80 || tries >= 2 ? 'grow' : 'ok';
        const low = uo.slice().sort((a, b) => S.first[p.id + '|' + a.id] - S.first[p.id + '|' + b.id]);
        const next = sj.units.find(u => !passed(p.id, u));
        out.push(Object.assign(it, { sj, code: x.code, acc, tries, st, alt: low.find(u => F[u.id]), deep: uo.filter(u => F[u.id] && u.hook).sort(() => Math.random() - 0.5)[0], next, rev: uo.map(u => u.id) }));
      });
    });
    return out;
  }
  function nobiHtml(p) {
    const d = growData(p);
    if (!d.length) return `<h2 class="group">${t('わたしの伸ばしどころ')}</h2><p class="can">${t('講を2つ以上すると、身につきやすい目標と、あと少しの目標がここに出ます。')}</p>`;
    const grow = d.filter(x => x.st === 'grow').sort((a, b) => a.acc - b.acc).slice(0, 3), up = d.filter(x => x.st === 'up').sort((a, b) => b.acc - a.acc).slice(0, 3), ok = d.filter(x => x.st === 'ok').length;
    const meta = x => t('全部できるまで平均 {0} 回', x.tries.toFixed(1));
    const row = (x, btns) => `<li><p><b>${esc(x.g)}</b> <small>${esc(x.code)}</small></p><p class="small">${meta(x)}</p><p class="growb">${btns}</p></li>`;
    return `<h2 class="group">${t('わたしの伸ばしどころ')}</h2>
      <p class="small">${t('講のクイズの結果から、目標ごとに見ています。')}</p>
      ${grow.length ? `<h3 class="growh">🌱 ${t('あと少し（もう一度で伸びる）')}</h3><ul class="growl">${grow.map(x => row(x, `<button class="fchip" data-grw="${esc(x.sj.id)}|${x.gi}">↺ ${t('短い復習')}</button>${x.alt ? `<button class="fchip" data-galt="${esc(x.alt.id)}">📄 ${t('まとめで見直す')}</button>` : ''}`)).join('')}</ul>` : ''}
      ${up.length ? `<h3 class="growh">⭐ ${t('よく身についている')}</h3><ul class="growl">${up.map(x => row(x, `${x.deep ? `<button class="fchip" data-gdeep="${esc(x.deep.id)}">💡 ${t('深める問い')}</button>` : ''}${x.next ? `<button class="fchip" data-gnext="${esc(x.next.id)}">▶ ${t('次の講へ')}</button>` : ''}`)).join('')}</ul>` : ''}
      ${ok ? `<p class="small">${t('ふつう：{0} つの目標', ok)}</p>` : ''}
      <div id="growPane" aria-live="polite"></div>
      <details class="more"><summary>${t('この伸ばし方について')}</summary>
        <p class="small">${t('まず「あと少し」の目標を短く復習して身につけてから、先へ進みます（マスタリー学習。効果が大きいと分かっている方法です）。よく身についた目標は、自分のことばで説明する「深める問い」でさらに伸ばします。')}</p>
        <p class="small">${t('「目で見る型」「耳で聞く型」のような学習スタイルで分けることはしません。合わせても成績が上がるという根拠が弱いためです。')}</p>
        <p class="small">${t('点は成績には入りません。あなたの端末の記録だけから出しています。')}</p></details>`;
  }
  function growBind(p) {
    const pane = document.getElementById('growPane'); if (!pane) return;
    const F = window.LA_FMT || {};
    app.querySelectorAll('[data-grw]').forEach(b => b.onclick = () => {
      const [id, gi] = b.dataset.grw.split('|'), x = growData(p).find(y => y.sj.id === id && String(y.gi) === gi); if (!x) return;
      const us = new Set(x.rev), pool = itemsOf(p).filter(it => us.has(it.unit) && it.kind !== 'e');
      const qs = weightedPick(pool, ROUND).map(it => it.kind === 'c' ? readQ(p, it) : makeQ(it));
      if (qs.length) begin({ mode: 'review', qs });
    });
    const unitBox = (id, deep) => {
      const o = unitById(id); if (!o) return; const u = o.u, J = jaU(u.id), f = F[u.id] || {}, ja = !!J;
      const b = ja ? f.bj : f.b, sm = (ja ? f.sj : f.s) || [], ks = (ja ? f.kj : f.k) || [];
      const ans = `<section class="bluf"><h3>${t('この講の答え')}</h3><p>${esc(b || '')}</p></section>${sm.length ? `<ul>${sm.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}${ks.length ? `<p class="small">${t('大事な語')}：${ks.map(esc).join(' · ')}</p>` : ''}`;
      pane.innerHTML = `<div class="growp"><p><b>${esc(nm(u))}</b></p>${deep ? `<p>${esc(ja ? J.h : u.hook)}</p>
        <label class="fld"><span>${t('自分のことばで、1〜2文で説明してみよう（保存しません）')}</span><textarea id="gdTxt" rows="3"></textarea></label>
        <button class="go" id="gdShow">${t('答えと見くらべる')}</button><div id="gdAns" hidden>${ans}</div>` : ans}
        <p><button class="back" id="gpClose">${t('とじる')}</button></p></div>`;
      const sh = document.getElementById('gdShow'); if (sh) sh.onclick = () => { document.getElementById('gdAns').hidden = false; sh.hidden = true; };
      document.getElementById('gpClose').onclick = () => { pane.innerHTML = ''; };
      pane.scrollIntoView({ block: 'nearest' });
    };
    app.querySelectorAll('[data-galt]').forEach(b => b.onclick = () => unitBox(b.dataset.galt, false));
    app.querySelectorAll('[data-gdeep]').forEach(b => b.onclick = () => unitBox(b.dataset.gdeep, true));
    app.querySelectorAll('[data-gnext]').forEach(b => b.onclick = () => startUnit(b.dataset.gnext));
  }
  // 技能ごとの英語レベル（成績表）：その技能の科目で単位（C・T）がある、いちばん上のレベル。GPA といっしょに「何ができるか」を示す
  const SKILL_N = [['vocab', '語彙'], ['read', '読む'], ['listen', '聞く'], ['sent', '文法と書く']];
  function skillLvHtml(p) {
    const lv = k => { let top = ''; sjInfo(p).forEach(x => { if (!x.sj.soon && x.sj.units && !x.sj.tts && skillOfSj(x.sj) === k && hasCr(p, x.sj) && LVS.indexOf(x.lv) > LVS.indexOf(top)) top = x.lv; }); return top; };
    const rows = SKILL_N.map(([k, n]) => [n, lv(k)]);
    if (!rows.some(r => r[1])) return '';
    return `<h2 class="group">${t('技能ごとの英語レベル')}</h2><table class="tr skills">${rows.map(([n, v]) => `<tr><th>${t(n)}</th><td>${v ? `<span class="tag cefr">${esc(v)}</span>` : '—'}</td></tr>`).join('')}</table>
      <p class="small">${t('その技能の科目で単位をとった、いちばん上のレベル（CEFR）。')}</p>`;
  }
  // 成績のタブの上：今週（学んだ日）・今週できるようになったこと・わたしの目標（2026-12-05 今日のタブから移した）
  function progHtml(p) {
    const r = regOf(p); if (!isUni(p) || !r.term || !(r.terms[r.term] || []).length || r.closed[r.term]) return '';
    const wk = weekLog(), plan = (r.plan && r.plan.days.length) || 3, d = Math.min(wk.days, plan);
    return `<div class="week progw"><p class="wh"><b>${t('今週')}</b><span class="small">${r.plan ? esc(planText(r.plan)) : ''}</span></p>
      <p class="small">${d >= plan ? '✓ ' : ''}${t('授業の日')} ${t('{0} / {1} 日', d, plan)}</p>
      ${weekWin(p)}${attWhy()}</div>${goalHtml(p)}`;
  }
  /* 成績（2026-12-06 ひびき「せいせきは、年度と学期を選択して見れるように。ほかはいらん」）：
     年度と学期を選ぶと、その学期の科目と成績だけ。下にその学期の単位と GPA。年度はアメリカ式（秋に始まる：2026年度＝2026年秋〜2027年夏） */
  const ayOf = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return m >= 9 ? y : y - 1; };
  function transcript(pick) {
    view = 'home'; focus(false); paintHead(); setHash('transcript');
    const p = pack(), r = regOf(p);
    edSync(p);
    const T = Object.keys(r.terms).sort((a, b) => a - b).map(k => { const d = (r.dates || {})[k]; return { k, ay: d ? ayOf(d.s) : null, name: d ? termSpan(d.s).n : tlName(p, k === '0' ? '0' : r.tl[k] || 'S' + k) }; });
    if (!T.length) {
      app.innerHTML = `<section class="home transcript gr2">${recNav('transcript')}<p class="can">${t('まだ成績はありません。科目を選んで学び始めると、ここに学期ごとの成績が出ます。')}</p></section>`;
      return;
    }
    const cur = T.find(x => x.k === String(pick)) || T.find(x => +x.k === r.term) || T[T.length - 1];
    const ays = [...new Set(T.map(x => x.ay))];
    const ayName = a => a == null ? t('以前の記録') : t('{0}年度', a);
    const inAy = T.filter(x => x.ay === cur.ay);
    const k = cur.k, ids = r.terms[k] || [];
    const rows = ids.map(id => { const x = infoOf(p, id); if (!x) return null; const st = (r.fails[k] || []).includes(id) ? 'F' : sjState(p, x.sj); return { x, st, L: letterOf(p, x.sj), rep: st !== 'F' && Object.keys(r.fails).some(j => +j < +k && r.fails[j].includes(id)) }; }).filter(Boolean);
    const gp = rows.filter(z => (z.st === 'C' && z.L) || z.st === 'F'), cr = gp.reduce((n, z) => n + z.x.sj.credits, 0);
    const gpa = cr ? gp.reduce((n, z) => n + (z.st === 'F' ? 0 : z.L[2]) * z.x.sj.credits, 0) / cr : null;
    const isC = z => z.st === 'C' || z.st === 'T', held = rows.filter(z => isC(z) && crHeld(p, z.x.sj)).reduce((n, z) => n + z.x.sj.credits, 0), got = rows.filter(isC).reduce((n, z) => n + z.x.sj.credits, 0) - held;
    const tSc = sj => { const v = (r.xcr || {})[sj.id]; return v ? v.school : cbeOk(p, sj.id) ? t('現来書院（試験）') : prevSchool(p); };
    const gr = z => z.st === 'T' ? 'T' + (tSc(z.x.sj) ? `<small class="tsc">${esc(tSc(z.x.sj))}</small>` : '') : z.st === 'IP' ? t('期末のあと') : z.st === 'F' ? (integ(p).xf[z.x.sj.id] ? 'XF' : 'F') : z.st === 'I' ? 'I' : z.L ? z.L[1] + (z.rep ? ' R' : '') : '—';
    app.innerHTML = `
      <section class="home transcript gr2">
        ${recNav('transcript')}
        <div class="trmenu" role="group" aria-label="${esc(t('成績のメニュー'))}"><button class="back" id="trImp">⬆ ${t('成績を読み込む')}</button><button class="back" id="trPrint">🖨 ${t('成績証明書を印刷')}</button><button class="back" id="trSelf">🧭 ${t('自己分析')}</button></div>
        <div class="trsel">
          <label><span>${t('年度')}</span><select id="trAy">${ays.map(a => `<option value="${a == null ? '' : a}"${a === cur.ay ? ' selected' : ''}>${ayName(a)}</option>`).join('')}</select></label>
          <label><span>${t('学期')}</span><select id="trTerm">${inAy.map(x => `<option value="${x.k}"${x.k === k ? ' selected' : ''}>${esc(x.name)}${+x.k === r.term && !r.closed[x.k] ? ' · ' + t('いま') : ''}</option>`).join('')}</select></label>
        </div>
        <table class="tr grades"><tr class="th"><td>${t('番号')}</td><th>${t('科目')}</th><td>${t('単位')}</td><td>${t('成績')}</td></tr>
          ${rows.map(z => `<tr class="${z.st === 'C' || z.st === 'T' ? 'got' : ''}"><td class="code">${esc(z.x.code)}</td><th><button class="linkb trc" data-crs="${esc(z.x.sj.id)}">${esc(nm(z.x.sj))}</button>${closedTag(z.x.sj)}</th><td>${isC(z) && crHeld(p, z.x.sj) ? `<small>${t('準備中')}</small>` : z.x.sj.credits}</td><td class="gr">${gr(z)}</td></tr>`).join('') || `<tr><td colspan="4" class="can">${t('この学期の科目はありません')}</td></tr>`}
        </table>
        <dl class="nums trsum"><div><dt>${t('この学期の単位')}</dt><dd>${got}${held ? ` <small>${t('準備中 {0}', held)}</small>` : ''}</dd></div><div><dt>${t('この学期の GPA')}</dt><dd>${gpa != null ? gpa.toFixed(2) : '—'}</dd></div></dl>
        ${held ? heldNote() : ''}
        ${earned(p).G ? `<h2 class="group">${t('編入の認定')}</h2><table class="tr grades"><tr class="got"><td class="code">—</td><th>${t('前の学年の科目')}<br><small>${prevSchool(p) ? esc(prevSchool(p)) : t('前の大学（学籍で名前を書けます）')}</small></th><td>${earned(p).G}</td><td class="gr">T</td></tr></table>` : ''}
        ${Object.keys(r.xcr || {}).length + Object.keys(r.xext || {}).length ? `<h2 class="group">${t('ほかの大学の成績の認定')}</h2><table class="tr grades">${Object.entries(r.xcr || {}).map(([id, v]) => { const x = infoOf(p, id); return x ? `<tr class="got"><td class="code">${esc(x.code)}</td><th>${esc(nm(x.sj))}<br><small>${esc(v.school)} · ${esc(v.name)}</small></th><td>${x.sj.credits}</td><td class="gr">T (${esc(v.grade)})<small class="tsc">${esc(v.school)}</small></td></tr>` : ''; }).join('')}${Object.values(r.xext || {}).map(v => `<tr class="got"><td class="code">—</td><th>${esc(v.name)}<br><small>${esc(v.school)} · ${t('総単位に数える')}</small></th><td>${v.cr}</td><td class="gr">T (${esc(v.grade)})<small class="tsc">${esc(v.school)}</small></td></tr>`).join('')}</table>` : ''}
        <p class="small">${t('成績証明書には、期末のあとに決まった成績と、認定（T）の科目が載ります。PDF にも保存できます。')}</p>
      </section>`;
    document.getElementById('trPrint').onclick = printTranscript;
    document.getElementById('trImp').onclick = () => importPage();
    document.getElementById('trSelf').onclick = () => selfPage();
    app.querySelectorAll('.trc[data-crs]').forEach(b => b.onclick = () => courseScreen(b.dataset.crs));   // 前の学期の科目も、科目のページ（記録・シラバス）へ。閉講した科目も
    document.getElementById('trTerm').onchange = e => transcript(e.target.value);
    document.getElementById('trAy').onchange = e => { const a = e.target.value === '' ? null : +e.target.value, x = T.filter(y => y.ay === a); transcript(x.length ? x[x.length - 1].k : undefined); };
    window.scrollTo(0, 0);
  }
  /* 学籍（2026-12-06 ひびき「除籍について」「再入学について」「入籍とか」「学籍タブを作って」「学籍履歴とかみれるように」「２年生編入と３年生編入がある」）。
     決まり：入学（新入生・2年編入 30単位認定・3年編入 60単位認定）→ 在学 → 2学期続けて科目を登録しないと「休み中」→ 4学期続けて登録しないと「除籍」。
     学費がないので、未納による除籍はない。再入学はいつでも申し込めて、取った単位はすべて残り、試験はなく、その時の版で続ける。
     不正による退学（誠実さの規定）だけは、退学から180日たってから新入生として出願（READMIT_DAYS、integrity/ と同じ）。1学期＝約半年（termSpan と同じ）として数える */
  const TERM_DAYS = 182;
  function enrollInfo(p) {
    const r = regOf(p), g = integ(p), ev = [], hist = r.hist || [];
    const ent = r.yr || 1, entName = ent >= 3 ? t('3年編入（60単位認定）') : ent === 2 ? t('2年編入（30単位認定）') : t('新入生（1年）');
    const start = r.enrolled || (r.student && r.student.date) || '';
    if (start) ev.push([start, t('入学'), entName + (ent >= 2 && prevSchool(p) ? ' · ' + prevSchool(p) : '')]);
    const ks = Object.keys(r.terms || {}).filter(k => +k > 0 && (r.dates || {})[k] && (r.terms[k] || []).length).sort((a, b) => (r.dates[a].s < r.dates[b].s ? -1 : 1));
    let last = start, quit = false, leave = null;
    const gap = (from, to) => { if (!from || !to || quit) return; const n = Math.floor(dayDiff(from, to) / TERM_DAYS);
      if (n >= 4) { ev.push([shiftDay(from, TERM_DAYS * 2), t('休み中'), t('2学期続けて未登録')]); ev.push([shiftDay(from, TERM_DAYS * 4), t('除籍'), t('4学期続けて未登録')]); }
      else if (n >= 2) ev.push([shiftDay(from, TERM_DAYS * 2), t('休み中'), t('2学期続けて未登録')]); };
    /* できごとを日付の順に歩く：学期（在学）・休学（その間は除籍の数が進まない）・復学・退学の届け出・再入学（r.hist） */
    const steps = ks.map(k => ({ d: r.dates[k].s, k: 'term', id: k })).concat(hist.map((h, i) => Object.assign({ i }, h))).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : (a.i || 0) - (b.i || 0)));
    const endLeave = to => { if (!leave) return; const e = [leave.until, to].sort()[0]; if (e > last) last = e; leave = null; };
    steps.forEach(h => {
      if (h.k === 'term') { const d = r.dates[h.id]; if (leave && d.s >= leave.until) endLeave(leave.until); if (!leave) gap(last, d.s); const n = (r.terms[h.id] || []).length;
        ev.push([d.s, t('在学'), t('{0}年度 {1}', ayOf(d.s), termSpan(d.s).n) + ' · ' + t('{0} 科目', n)]); const e = r.closed[h.id] ? d.e : (d.e < today() ? d.e : today()); if (e > last) last = e; return; }
      if (leave && h.d >= leave.until) endLeave(leave.until);
      if (h.k === 'leave') { if (!leave) gap(last, h.d); if (h.d > last) last = h.d; leave = h; ev.push([h.d, t('休学'), t('{0}学期 · {1} まで', h.n, dLong(h.until)) + (h.why ? ' · ' + h.why : '')]); }
      else if (h.k === 'back') { endLeave(h.d); if (h.d > last) last = h.d; ev.push([h.d, t('復学'), '']); }
      else if (h.k === 'quit') { endLeave(h.d); gap(last, h.d); quit = true; ev.push([h.d, t('退学（届け出）'), t('単位はすべて残る') + (h.name ? ' · ' + t('署名') + '：' + h.name : '')]); }
      else if (h.k === 'readmit') { if (!quit) gap(last, h.d); quit = false; leave = null; if (h.d > last) last = h.d; ev.push([h.d, t('再入学'), t('単位はすべて残る')]); }
    });
    if (leave && today() >= leave.until) endLeave(leave.until);
    const onLeave = !!leave;
    if (Object.keys(r.terms || {}).some(k => +k > 0 && (r.terms[k] || []).length && !(r.dates || {})[k])) last = today();   // 日付のない古い記録は、休み中・除籍に数えない
    if (!onLeave && !(r.terms[r.term] && r.terms[r.term].length && !r.closed[r.term])) gap(last, today());   // いまも未登録なら、休み中・除籍のできごとも履歴に
    if (r.deg) Object.entries(r.deg).forEach(([id, d]) => { const dg = degOf(p, id); if (dg && d) ev.push([d, t('学位授与'), dg.total >= 120 ? t(degNm(p, dg)[0]) : nm(dg)]); });
    if (r.xsign) ev.push([r.xsign.d, t('正直さの約束に署名'), t('成績の読み込み') + ' · ' + r.xsign.name]);
    Object.entries(r.xcr || {}).forEach(([id, v]) => { const x = infoOf(p, id); if (x) ev.push([v.d, t('単位の認定'), x.code + ' · ' + v.school + (v.file ? ' · 📎 ' + v.file.n : '')]); });
    Object.values(r.xext || {}).forEach(v => ev.push([v.d, t('単位の認定'), v.name + '（' + t('総単位に数える') + '）· ' + v.school + (v.file ? ' · 📎 ' + v.file.n : '')]));
    (r.planLog || []).forEach(x => ev.push([x.d, t('専攻の届け出'), [t('主専攻') + '：' + (x.major ? t(fldName(x.major)) : t('なし'))].concat(x.major2 ? [t('第二専攻') + '：' + t(fldName(x.major2))] : []).concat([ t('副専攻') + '：' + (x.minor ? t(fldName(x.minor)) + (x.minor2 ? '・' + t(fldName(x.minor2)) : '') : t('なし'))]).join(' · ')]));
    (r.xlog || []).forEach(x => ev.push([x.d, t(x.k === 'fix' ? '訂正' : '読み込みの取り下げ'), x.what]));   // うっかりの間違いを自分で直した記録（処分ではない）
    (r.xask || []).forEach(x => ev.push([x.d, t('学校からの確認のお願い'), t('成績の読み込み') + ' · ' + t('{0} までに直す', dLong(shiftDay(x.d, XFIX_DAYS))) + (x.done ? ' · ✓ ' + t('直しました') : '')]));
    (r.sanc || []).forEach(x => ev.push([x.d, t({ adm: '入学の取り消し', xfer: '編入の認定の取り消し', xcr: '認定単位の取り消し', deg: '学位の取り消し', dis: '退学' }[x.k] || '処分'), x.why || t('学業上の誠実さの規定')]));   // 改ざんなどの処分の記録（r.sanc = [{ d, k, why }]。運営が書く）
    if (g.susp) ev.push([shiftDay(g.susp, -SUSP_DAYS), t('謹慎'), t('学業上の誠実さの規定')]);
    if (g.dis) ev.push([g.dis, t('退学'), t('学業上の誠実さの規定')]);
    ev.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    const cur = r.terms[r.term] && r.terms[r.term].length && !r.closed[r.term];
    const lapse = cur || onLeave || quit ? 0 : Math.floor(dayDiff(last || today(), today()) / TERM_DAYS);
    const st = dismissed(p) ? 'dis' : r.deg && r.deg.ba ? 'grad' : quit ? 'quit' : onLeave ? 'leave' : cur ? 'in' : lapse >= 4 ? 'out' : lapse >= 2 ? 'rest' : 'in';
    return { r, ev, st, ent, entName, start, lapse, leave };
  }
  const ST_NAME = { in: '在学', rest: '休み中', leave: '休学中', out: '除籍', quit: '退学', grad: '卒業', dis: '退学' };
  const enrollOut = p => isUni(p) && regOf(p).term && ['out', 'quit'].includes(enrollInfo(p).st);
  const histAdd = (p, h) => { const r = regOf(p); (r.hist = r.hist || []).push(Object.assign({ d: today() }, h)); save(); };
  function readmit(p) { const r = regOf(p); r.hist = r.hist || []; r.hist.push({ d: today(), k: 'readmit' }); save(); }
  /* 学費（2026-12-06 ひびき「登録金支払いページを作る。登録金は今のクオリティの授業提供費用を、仮に計算しておく。
     ただ今別にそんなに高く売れるものじゃないし、割引または支援金で実際には0ドルを払うことになってる」）。
     2026-12-07 ひびき「登録金の各用語を改善する。自然に」「科目別に費用が発生するわけではない」：
     用語を日本の大学のふつうの言い方に（登録金→授業料、現来支援金→免除、お支払い→お支払い額、ページ名→学費。項目はひびき「出願料、入学金、授業料…この３つでシンプルに」）。
     授業料は学期ごとの定額 FEE_TERM（取る科目・単位の数に関係なく同じ）。全額を免除するので、お支払い額は 0 ドル。カードの入力や本当の支払いは作らない。
     「履修登録を確定する」で r.fees[学期] = { d, cr, total, aid, pay } を残す（学期に1回） */
  const FEE_TERM = 300;
  /* 入学時のみ（2026-12-06 ひびき「願書受付費用と登録金、授業料…入学金…それらを計算して、結果的には0にする」
     「願書受付費用は入学したら払い戻せる」）。どれも、ひとりにかかる手間の見積もり（定価や割引ではない） */
  const FEE_ONCE = [['出願料', 15, '出願書・入学試験・合格通知の処理（人の確認 約20分＋システム）', 'refund'], ['入学金', 25, '学籍・学生証・入学の署名の記録・はじめの案内', 'aid']];
  // 1学期の授業を1人に出す費用の見積もり（ドル）。標準の5科目（15単位）ぶん。合わせて FEE_TERM
  const FEE_WHY = [['授業づくりと見直し', 105, '各14講の文・問題・音声をつくり、毎月の版で直す'], ['学びのサポート', 75, '問題の報告・質問への答え・成績の確認'], ['試験と記録', 25, '問題の入れかえ・不正対策・成績証明書'], ['サーバーと記録の保存', 10, 'サイト・ログイン・学びの記録'], ['大学の運営', 85, '規則・認定の準備・大学のサイト']];
  const feeOf = p => {
    const r = regOf(p), ids = (r.terms || {})[r.term] || [];
    const rows = ids.map(id => infoOf(p, id)).filter(Boolean).map(x => ({ code: x.code, name: nm(x.sj), cr: x.sj.credits || 0 }));
    const cr = rows.reduce((a, x) => a + x.cr, 0), total = ids.length ? FEE_TERM : 0, paid = (r.fees || {})[r.term];
    // 出願料・入学金は入学した最初の学期だけ（ひびき「これは新入生だから…次の学期のためには登録金だけ」）
    const ks = Object.keys(r.terms || {}).map(Number).filter(k => !isNaN(k)), first = !ks.length || r.term <= Math.min(...ks);
    return { rows, cr, total, aid: total, pay: 0, paid, first, due: !!ids.length && !paid };
  };
  const usd = n => '$' + n.toLocaleString('en-US');
  function feePage() {
    view = 'home'; focus(false); setHash('status/fee');
    const p = pack(), r = regOf(p), f = feeOf(p);
    app.innerHTML = `
      <section class="home transcript gr2 status fee">
        <div class="where"><button class="back" id="feeBack">← <span class="ql">${t('学籍')}</span></button><b class="tt">${t('学費')}</b></div>
        ${f.first ? `<h2 class="group">${t('入学時（1回のみ）')}</h2>
        <div class="tscroll"><table class="tr feet"><tbody>
          ${FEE_ONCE.map(([k, v, d]) => `<tr><td>${t(k)}<span class="small fdesc">${t(d)}</span></td><td></td><td>${usd(v)}</td></tr>`).join('')}
          <tr class="faid"><th>${t('出願料の返還（入学のため）')}</th><td></td><td>−${usd(FEE_ONCE[0][1])}</td></tr>
          <tr class="faid"><th>${t('入学金の免除（全額）')}</th><td></td><td>−${usd(FEE_ONCE[1][1])}</td></tr>
          <tr class="fpay"><th>${t('お支払い額')}</th><td></td><td><b>${usd(0)}</b></td></tr></tbody></table></div>` : ''}
        <h2 class="group">${t('授業料（学期ごと）')} <span class="small">· ${esc(termName(p))}</span></h2>
        ${f.rows.length ? `<div class="tscroll"><table class="tr feet"><tbody>
          <tr><td>${t('授業料（定額）')}<span class="small fdesc">${t('取る科目の数にかかわらず同じ額です（いまは {0} 科目・{1} 単位）', f.rows.length, f.cr)}</span></td><td></td><td>${usd(f.total)}</td></tr>
          <tr class="faid"><th>${t('授業料の免除（全額）')}</th><td></td><td>−${usd(f.aid)}</td></tr>
          <tr class="fpay"><th>${t('お支払い額')}</th><td></td><td><b>${usd(f.pay)}</b></td></tr></tbody></table></div>
          ${f.due ? `<p><button class="go" id="feeGo">${t('履修登録を確定する（お支払い額 {0}）', usd(0))}</button></p><p class="small">${t('カードの入力や支払いはありません。授業料は全額免除です。')}</p>`
            : `<p class="pass ok">✓ ${t('履修登録を確定しました')} <span class="small">· ${esc(dLong(f.paid.d))} · ${t('お支払い額 {0}', usd(f.paid.pay))}</span></p>`}`
        : `<p class="can">${t('今学期の科目がまだ確定していません。科目選択で科目を確定すると、授業料が表示されます。')}</p><p><button class="go" id="feeReg">${t('科目選択へ')}</button></p>`}
        <details class="strule"><summary>${t('授業料の決め方（仮）')}</summary>
          <p>${t('いまの質の授業を1人に1学期出すのにかかる費用を、標準の5科目（15単位）ぶんで見積もりました。合わせて {0} です。科目を多く取っても少なく取っても、授業料は同じです。', usd(FEE_TERM))}</p>
          <table class="tr ureq"><tbody>${FEE_WHY.map(([k, v, d]) => `<tr><th>${t(k)}</th><td><b>${usd(v)}</b> <span class="small">${t(d)}</span></td></tr>`).join('')}</tbody></table>
          <p class="small">${t('見積もりのもと：1科目をつくり直すのに約30時間＋AIの費用、3年間使い、1年に約30人が受ける場合。学ぶ人が増えれば、1人あたりは下がります。')}</p>
          <p class="small">${t('入学時のみ：出願料 {0}（入学したら返還）・入学金 {1}。', usd(FEE_ONCE[0][1]), usd(FEE_ONCE[1][1]))}</p>
          <p class="small">${t('くらべると：University of the People は授業料なしで、1科目ごとに試験料 $160〜180（学士）。WGU は半年 約 $4,000 の定額です。')}</p></details>
        <details class="strule"><summary>${t('学費の免除について')}</summary>
          <p>${t('現来書院は開学前で、まだ育てている途中です。そのため、入学金と授業料の全額を、現来書院の負担で学生全員に免除しています。実際のお支払い額は 0 ドルです。')}</p>
          <p>${t('授業料や免除を変えるときは、前もってお知らせします。とった単位や成績が、お金で変わることはありません。')}</p></details>
      </section>`;
    const bk = document.getElementById('feeBack'); if (bk) bk.onclick = () => statusPage();
    const rg = document.getElementById('feeReg'); if (rg) rg.onclick = () => regScreen();
    const go = document.getElementById('feeGo');
    if (go) go.onclick = () => { r.fees = r.fees || {}; r.fees[r.term] = { d: today(), cr: f.cr, total: f.total, aid: f.aid, pay: 0 }; save(); feePage(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0);
  }
  function statusPage() {
    view = 'home'; focus(false); paintHead(); setHash('status');
    const p = pack(), x = enrollInfo(p), r = x.r, e = earned(p), yr = Math.min(4, Math.ceil(curSem(p) / 2));
    const fact = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
    app.innerHTML = `
      <section class="home transcript gr2 status">
        ${recNav('status')}
        <p class="stnow st-${x.st}"><span class="small">${t('いまの学籍')}</span><b>${t(ST_NAME[x.st])}</b>${x.st === 'rest' ? `<span class="small">${t('{0}学期 科目を登録していません。あと {1}学期で除籍になります。科目を選べば、すぐ在学にもどります。', x.lapse, 4 - x.lapse)}</span>` : x.st === 'out' ? `<span class="small">${t('4学期続けて科目を登録しなかったので除籍になりました。再入学はいつでもでき、取った単位はすべて残ります。')}</span>` : x.st === 'quit' ? `<span class="small">${t('退学を届け出ました。取った単位と成績はすべて残ります。再入学はいつでもでき、試験はありません。')}</span>` : x.st === 'leave' ? `<span class="small">${t('{0} まで休学中です。休学のあいだは、除籍までの数は進みません。いつでも復学できます。', dLong(x.leave.until))}</span>` : ''}</p>
        ${['out', 'quit'].includes(x.st) ? `<p><button class="go" id="reAdmit">${t('再入学する')}</button></p>` : x.st === 'leave' ? `<p><button class="go" id="goBack">${t('復学する')}</button></p>` : ''}
        <dl class="nums stfacts">${fact(t('学籍番号'), esc(r.student ? r.student.id : t('署名のあとに出ます')))}${(() => { const f = feeOf(p); return f.rows.length ? `<div class="stfee"><dt>${t('学費')}</dt><dd><button class="stmjb" id="toFee">${f.due ? t('確定する（{0}）', usd(f.pay)) : t('確定済み（{0}）', usd(f.paid.pay))} ›</button></dd></div>` : ''; })()}${p.id === UNI ? `<div class="stmj"><dt>${t('専攻')}</dt><dd><button class="stmjb" id="toPlan">${esc(majorNow(p))}${planOf(p).major || planOf(p).minor ? `<span class="small">${[planOf(p).major && t('主専攻') + '：' + t(fldName(planOf(p).major)), planOf(p).major2 && t('第二専攻') + '：' + t(fldName(planOf(p).major2)), planOf(p).minor && t('副専攻') + '：' + t(fldName(planOf(p).minor)) + (planOf(p).minor2 ? '・' + t(fldName(planOf(p).minor2)) : '')].filter(Boolean).join(' · ')}</span>` : `<span class="small">${t('専攻を届け出る')}</span>`} ›</button></dd></div>` : fact(t('学科'), esc(nm(p, 'dept')))}${fact(t('学年'), x.st === 'grad' ? t('卒業') : t('{0}年', yr))}${fact(t('入学'), esc(x.start ? dLong(x.start) : '—'))}${fact(t('入学の形'), esc(x.entName))}${e.G ? `<div class="stxs"><dt>${t('編入の認定単位')}</dt><dd>${e.G}<span class="small">${prevSchool(p) ? esc(prevSchool(p)) + ' · ' : ''}<button class="link" id="stSc">${prevSchool(p) ? t('直す') : t('前の大学の名前を書く')}</button></span></dd></div>` : ''}</dl>
        <div class="ximpf" id="stScF" hidden><label class="fld"><span>${t('前の大学の名前（編入で認定した単位に書かれます）')}</span><input id="stScI" maxlength="60" autocomplete="organization" value="${esc(prevSchool(p))}"></label><button class="go" id="stScS">${t('保存する')}</button></div>
        <h2 class="group">${t('学籍の履歴')}</h2>
        <ol class="sthist">${x.ev.map(([d, k, v]) => `<li><span class="sd">${esc(dLong(d))}</span><b>${esc(k)}</b><span class="small">${esc(v || '')}</span></li>`).join('') || `<li class="can">${t('まだありません')}</li>`}</ol>
        ${['in', 'rest', 'leave'].includes(x.st) ? `<h2 class="group">${t('届け出')}</h2><ul class="gcore stapply">
          ${x.st !== 'leave' ? `<li><button class="stapb" id="toLeave"><b>${t('休学を届け出る')}</b><span class="small">${t('1〜2学期お休みする。そのあいだ除籍までの数は進まない')}</span> ›</button></li>` : ''}
          <li><button class="stapb" id="toQuit"><b>${t('退学を届け出る')}</b><span class="small">${t('現来をやめる。単位は残り、いつでも再入学できる')}</span> ›</button></li></ul>` : ''}
        <details class="strule"><summary>${t('学籍の決まり')}</summary>${STATUS_RULES()}</details>
      </section>`;
    const b = document.getElementById('reAdmit'); if (b) b.onclick = () => { readmit(p); statusPage(); };
    const tf = document.getElementById('toFee'); if (tf) tf.onclick = () => feePage();
    const gb = document.getElementById('goBack'); if (gb) gb.onclick = () => { histAdd(p, { k: 'back' }); statusPage(); };
    const sc = document.getElementById('stSc'); if (sc) sc.onclick = () => { const f = document.getElementById('stScF'); f.hidden = false; document.getElementById('stScI').focus(); };
    const scs = document.getElementById('stScS'); if (scs) scs.onclick = () => { const v = document.getElementById('stScI').value.trim(); r.prevSchool = v; save(); statusPage(); };
    const lv = document.getElementById('toLeave'); if (lv) lv.onclick = () => leavePage();
    const qt = document.getElementById('toQuit'); if (qt) qt.onclick = () => quitPage();
    const pl = document.getElementById('toPlan'); if (pl) pl.onclick = () => planPage();
    window.scrollTo(0, 0);
  }
  /* 休学と退学の届け出（2026-12-06 ひびき「休学や退学申請はどこに？」）：学籍タブの「届け出」から。
     休学：1か2学期をえらぶ（理由は書かなくてよい）→ r.hist {k:'leave', n, until, why}。休学のあいだは休み中・除籍の数が進まない（enrollInfo）。いつでも「復学する」→ {k:'back'}。終わる日が来れば自動で終わる。
     退学：わかったことを確かめて名前で署名 → {k:'quit', name}。学籍は「退学」、取った単位・成績・学位はすべて残る。再入学はいつでも（試験なし、その時の版）。科目を選ぶ画面は学籍へ（enrollOut）。
     不正による退学（誠実さの規定）とは別のもの（あちらは180日まで出願できない） */
  function leavePage() {
    view = 'home'; focus(false); setHash('status/leave');
    const p = pack();
    app.innerHTML = `
      <section class="home transcript gr2 status plan">
        <div class="where"><button class="back" id="lvBack">← <span class="ql">${t('学籍')}</span></button><b class="tt">${t('休学を届け出る')}</b></div>
        <ul class="strl small">
          <li>${t('休学のあいだは、科目を登録しなくても「休み中」や「除籍」にはなりません。')}</li>
          <li>${t('取った単位・成績・今学期の科目はそのまま残ります。復習はいつでもできます。')}</li>
          <li>${t('いつでも「復学する」でもどれます。期間が終わると、自動で休学が終わります。')}</li>
          <li>${t('もっと休むときは、復学のあと、もう一度届け出てください。')}</li>
        </ul>
        <div class="ximpf">
          <fieldset class="fld lvn"><span>${t('休む期間')}</span>
            <label><input type="radio" name="lvN" value="1" checked> ${t('1学期（約半年）')}</label>
            <label><input type="radio" name="lvN" value="2"> ${t('2学期（約1年）')}</label></fieldset>
          <label class="fld"><span>${t('理由（書かなくてもよい）')}</span><select id="lvWhy"><option value="">${t('書かない')}</option>${['仕事', '体と心の休み', '家族', 'お金', 'ほかの勉強', 'そのほか'].map(w => `<option>${t(w)}</option>`).join('')}</select></label>
          <p class="small" id="lvTo"></p>
          <button class="go big" id="lvGo">${t('休学を届け出る')}</button>
        </div>
      </section>`;
    const $$ = x => document.getElementById(x), n = () => +(app.querySelector('input[name=lvN]:checked') || {}).value || 1;
    const show = () => { $$('lvTo').textContent = t('{0} まで休学します。', dLong(shiftDay(today(), TERM_DAYS * n()))); };
    app.querySelectorAll('input[name=lvN]').forEach(i => i.onchange = show); show();
    $$('lvGo').onclick = () => { histAdd(p, { k: 'leave', n: n(), until: shiftDay(today(), TERM_DAYS * n()), why: $$('lvWhy').value }); statusPage(); };
    $$('lvBack').onclick = () => statusPage(); window.scrollTo(0, 0);
  }
  function quitPage() {
    view = 'home'; focus(false); setHash('status/quit');
    const p = pack(), e = earned(p);
    app.innerHTML = `
      <section class="home transcript gr2 status plan">
        <div class="where"><button class="back" id="qtBack">← <span class="ql">${t('学籍')}</span></button><b class="tt">${t('退学を届け出る')}</b></div>
        <p>${t('少し休みたいだけなら、<b>休学</b>もえらべます。休学なら、学籍はそのままです。')} <button class="link" id="qtLeave">${t('休学を届け出る')} ›</button></p>
        <h2 class="group">${t('退学すると')}</h2>
        <ul class="strl">
          <li>${t('学籍は「退学」になり、科目の登録や期末試験はできなくなります。')}</li>
          <li>${t('取った単位（いま {0} 単位）・成績・学位は、すべて残ります。成績証明書もそのまま出せます。', e.total)}</li>
          <li>${t('再入学は、いつでもできます。試験はなく、取った単位はそのまま使えます（その時の科目の版で続けます）。')}</li>
        </ul>
        <div class="ximpf">
          <label class="fld chk"><input type="checkbox" id="qtOk"> ${t('上のことを読んで、わかりました')}</label>
          <label class="fld"><span>${t('署名（あなたの名前）')}</span><input id="qtSig" maxlength="30" autocomplete="name" value="${esc(myName() || '')}"></label>
          <button class="go big danger" id="qtGo" disabled>${t('退学を届け出る')}</button>
          <p class="small" id="qtMsg" aria-live="polite"></p>
        </div>
      </section>`;
    const $$ = x => document.getElementById(x);
    const ok = () => { $$('qtGo').disabled = !$$('qtOk').checked || !$$('qtSig').value.trim(); };
    $$('qtOk').onchange = ok; $$('qtSig').oninput = ok; ok();
    $$('qtGo').onclick = () => { const b = $$('qtGo'); if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('本当に退学する'); $$('qtMsg').textContent = t('もう一度押すと、届け出ます。'); return; }
      histAdd(p, { k: 'quit', name: $$('qtSig').value.trim() }); statusPage(); };
    $$('qtLeave').onclick = () => leavePage(); $$('qtBack').onclick = () => statusPage(); window.scrollTo(0, 0);
  }
  function planPage() {
    view = 'home'; focus(false); setHash('status/major');
    const p = pack(), r = regOf(p), pl = planOf(p), ms = majorsOf(p);
    const ms2 = ms.filter(o => !NOT_DEPT.includes(o.f)).sort((a, b) => (a.f === 'LAS') - (b.f === 'LAS')).concat(Object.keys(FLD).filter(f => !NOT_DEPT.includes(f) && !ms.some(o => o.f === f)).map(f => ({ f, avail: 0, upAvail: 0, open: false })));   // 科目がまだない学科も非アクティブで出す
    const opt = (sel, kind) => `<option value="">${t('選択しない')}</option>` + ms2.filter(o => kind !== 'minor' || o.f !== 'LAS').map(o => { const ok = kind === 'minor' ? (o.avail >= MINOR_CR && o.upAvail >= MINOR_UP) : o.open; return `<option value="${o.f}"${sel === o.f ? ' selected' : ok ? '' : ' disabled'}>${FLD[o.f][0]} ${esc(t(fldName(o.f)))}${ok ? '' : '（' + t('準備中') + '）'}</option>`; }).join('');
    app.innerHTML = `
      <section class="home transcript gr2 status plan">
        <div class="where"><button class="back" id="plBack">← <span class="ql">${t('学籍')}</span></button><b class="tt">${t('専攻の届け出')}</b></div>
        <p>${pl.major ? `${t('届け出た主専攻')}：<b>${esc(t(deptNm(pl.major)))}</b>${pl.major2 ? ` · ${t('第二専攻')}：<b>${esc(t(deptNm(pl.major2)))}</b>` : ''}${pl.minor ? ` · ${t('副専攻')}：<b>${esc(t(deptNm(pl.minor)))}</b>` : ''}` : `${t('いまの専攻')}：<b>${esc(majorNow(p))}</b>`}</p>
        ${r.mplanNext ? `<p class="preopen small">${t('次の学期から：主専攻 {0}', esc(r.mplanNext.major ? t(deptNm(r.mplanNext.major)) : t('なし')))}${r.mplanNext.major2 ? ' · ' + t('第二専攻 {0}', esc(t(deptNm(r.mplanNext.major2)))) : ''}${r.mplanNext.minor ? ' · ' + t('副専攻 {0}', esc(t(deptNm(r.mplanNext.minor)))) : ''} <button class="link" id="plUndo">${t('取り消す')}</button></p>` : ''}
        <ul class="strl small">
          <li>${t('<b>専攻の組み合わせ</b>は4つです：主専攻のみ／二重専攻（主専攻＋第二専攻）／主専攻＋副専攻／主専攻＋副専攻2つ。第二専攻と副専攻は同時に取れません。')}</li>
          <li>${t('届け出は、めざす学科の宣言です。どの学科の科目も履修できます。')}</li>
          <li>${t('<b>変更は学期の区切りで</b>：科目を確定した学期の途中に届け出ると、次の学期から変わります。2年の終わりまでに主専攻を決めるのが目安です。')}</li>
          <li>${t('<b>主専攻・第二専攻</b>：それぞれ1つの学科で、学部ごとに決まった単位をとります（人文学部・社会科学部 {0}、理学部 {1}、工学部 {2}。どれも300番台以上の単位をふくむ）。両方の学科に入る科目は主専攻に数え、第二専攻には重ねて数えません。', FAC_REQ.hum[0], FAC_REQ.nat[0], FAC_REQ.eng[0])}</li>
          <li class="small">${t(FAC_WHY)}</li>
          <li>${t('<b>教養学科</b>（分野をまたぐ専攻）：{0} 単位（うち300番台以上 {1}）を、{2} つ以上の学部からそれぞれ {3} 単位以上とって組み合わせます。自由七科の7科目（21単位）は専攻必修です。卒業要件の<b>教養</b>（すべての学生がとる30単位）とは別です。教養に数えた科目と、ほかに届け出た専攻・副専攻の学科の科目は数えません。', FAC_REQ.gen[0], FAC_REQ.gen[1], LAS_SPREAD, LAS_FAC)}</li>
          <li>${t('<b>副専攻</b>：1つにつき、主専攻とは別の学科で {0} 単位（{2}科目、うち300番台以上 {1} 単位）。2つ取るときは、それぞれが {0} 単位を満たす必要があります（2つ合わせて {3} 単位、ではありません）。', MINOR_CR, MINOR_UP, MINOR_CR / 3, MINOR_CR * 2)}</li>
          <li>${t('学位は1つで、名前は<b>主専攻の学部</b>で決まります（人文学部なら 学士（人文学）、教養学部なら 学士（教養））。主専攻（二重専攻なら第二専攻も）の名前は別の行に書かれます。副専攻は学位ではなく、成績証明書と卒業証明書に記載されます。')}</li>
          <li>${t('届け出ていない学科でも、主専攻の要件を満たせば専攻として認められます。')}</li>
          <li>${t('編入や成績の読み込みで認定した単位も、内容が合えば専攻・副専攻に数えます。ただし、それぞれの専攻・副専攻の半分以上は、現来書院で修得します。編入で認定するのは最大60単位（3年編入）です。成績の読み込みと合わせても、学位の単位のうち最低30単位は現来書院で修得します。')}</li>
          <li>${t('（準備中）の学科は、開講している科目がまだ足りず、いまは要件を満たせません。届け出ておくことはできます。')}</li>
        </ul>
        <div class="ximpf">
          <p class="small"><b>${t('専攻の組み合わせ')}</b></p><div class="chipsrow" id="plPat">${MPAT.map(([k, l]) => `<button class="fchip" data-pat="${k}">${t(l)}</button>`).join('')}</div>
          <label class="fld"><span>${t('主専攻')}</span><select id="plMaj">${opt(pl.major, 'major')}</select></label>
          <label class="fld" id="plMaj2W"><span>${t('第二専攻')}</span><select id="plMaj2">${opt(pl.major2, 'major')}</select></label>
          <label class="fld" id="plMinW"><span id="plMinL">${t('副専攻')}</span><select id="plMin">${opt(pl.minor, 'minor')}</select></label>
          <label class="fld" id="plMin2W"><span>${t('副専攻2')}</span><select id="plMin2">${opt(pl.minor2, 'minor')}</select></label>
          <button class="go big" id="plSave" disabled>${t('届け出る')}</button>
          <p class="small" id="plMsg" aria-live="polite"></p>
        </div>
        <p><button class="link" id="plGrad">${t('卒業で修得状況を見る')} ›</button></p>
      </section>`;
    const $$ = x => document.getElementById(x);
    let pat = patOf(pl);
    const val = (id, on) => on ? $$(id).value : '';
    const ok = () => {
      app.querySelectorAll('[data-pat]').forEach(b => { const on = b.dataset.pat === pat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      $$('plMaj2W').hidden = pat !== 'dbl'; $$('plMinL').textContent = pat === 'min2' ? t('副専攻1') : t('副専攻'); $$('plMinW').hidden = !['min1', 'min2'].includes(pat); $$('plMin2W').hidden = pat !== 'min2';
      const a = $$('plMaj').value, a2 = val('plMaj2', pat === 'dbl'), b = val('plMin', pat === 'min1' || pat === 'min2'), b2 = val('plMin2', pat === 'min2'), vs = [a, a2, b, b2].filter(Boolean), same = new Set(vs).size < vs.length,
        no1 = (a2 || b) && !a, miss = (pat === 'dbl' && !a2) || ((pat === 'min1' || pat === 'min2') && !b) || (pat === 'min2' && !b2);
      cur = { major: a, major2: a2, minor: b, minor2: b2 };
      $$('plMsg').textContent = same ? t('主専攻・第二専攻・副専攻には、それぞれ別の学科を選んでください。') : a && miss ? t('選んだ形に必要な学科を、すべて選んでください。') : '';
      if (!same && no1) $$('plMsg').textContent = t('先に主専攻を選んでください。');
      $$('plSave').disabled = same || no1 || (a && miss) || (a === (pl.major || '') && a2 === (pl.major2 || '') && b === (pl.minor || '') && b2 === (pl.minor2 || '')); };
    let cur = {};
    app.querySelectorAll('[data-pat]').forEach(b => b.onclick = () => { pat = b.dataset.pat; ok(); });
    ['plMaj', 'plMaj2', 'plMin', 'plMin2'].forEach(id => $$(id).onchange = ok); ok();
    $$('plSave').onclick = () => {
      const mid = !!(r.terms && r.terms[r.term] && r.terms[r.term].length) && !(r.closed && r.closed[r.term]) && !!(pl.major || pl.major2 || pl.minor || pl.minor2);
      const np = Object.assign({}, cur, { d: today() });
      if (mid) { r.mplanNext = np; (r.planLog = r.planLog || []).push(Object.assign({ next: true }, np)); }   // 学期の途中：次の学期から（closeTerm で入れかえる）
      else { r.mplan = np; delete r.mplanNext; (r.planLog = r.planLog || []).push(Object.assign({}, np)); }
      regTouch(r); save(); statusPage(); };
    $$('plBack').onclick = () => statusPage(); $$('plGrad').onclick = () => gradPage();
    if ($$('plUndo')) $$('plUndo').onclick = () => { delete r.mplanNext; save(); planPage(); };
    window.scrollTo(0, 0);
  }
  /* 学籍の決まりは1つのデータ（STATUS_ITEMS）から、学籍タブ（STATUS_RULES：箇条書き）と、在学生の方へ › 学籍（statusSections：見出しごと）の両方に出す */
  const STATUS_ITEMS = [
    ['enter', '入学', '新入生（1年から）、2年編入（30単位を認定・のこり6学期が目安）、3年編入（60単位を認定・のこり4学期が目安）。4年編入はありません（ほかの大学で4年の人も3年編入）。学位の単位のうち最低30単位は、現来書院で修得します。'],
    ['stay', '在学', 'その学期に科目を登録していれば在学です。'],
    ['stay', '休み中', '2学期続けて科目を登録しないと「休み中」。届け出はいりません。科目を選べば、すぐ在学にもどります。'],
    ['leave', '休学', '学籍の「休学を届け出る」から、1か2学期を選んで休めます（理由は書かなくてもよい）。休学のあいだは、休み中・除籍までの数は進みません。いつでも「復学する」でもどれ、期間が終われば自動で終わります。'],
    ['out', '除籍', '4学期続けて科目を登録しないと除籍。学費がないので、未納による除籍はありません。'],
    ['quit', '退学（届け出）', '学籍の「退学を届け出る」から、確かめて署名すると退学になります。取った単位・成績・学位はすべて残り、再入学はいつでもできます（試験なし）。'],
    ['out', '再入学', 'いつでも申し込めます。取った単位と成績はすべて残り、試験はありません。その時の科目の版で続けます。'],
    ['disc', '退学（処分）', '学業上の誠実さの規定の違反が3回で退学。退学から180日（約半年）たてば、新入生としてもう一度出願できます。'],
    ['disc', '試験と記録の改ざん', '入学試験・編入試験での不正は、結果を取り消し、入学後に分かれば入学（編入の学年と認定単位）を取り消し。読み込んだ成績の偽造・書きかえや、記録を手で書きかえることは、読み込んだ単位をすべて取り消して、1回で退学（1年たてば新入生として出願できる）。卒業後に分かれば、学位を取り消します。うっかりの間違い（ちがう証明書を添えたなど）は、自分で気づいたらいつでも「直す」か「取り消す」でなおせ、処分はありません（履歴に「訂正」と残ります）。学校が気づいたときは知らせるので、14日のうちに直せば処分はありません。処分になるのは、わざと偽ったときと、知らせても直さないときだけです。'],
    ['grad', '卒業', '学位に必要な単位・コア科目・学期の数がそろうと卒業。学位の単位の1/4は、現来で取ります（在学要件）。F が少しあっても、ほかの科目で総単位と区分（専攻・教養・副専攻）の単位がそろえば卒業できます。卒業に最低の GPA はありません（コア科目の F だけは、取り直して合格が必要です）。']
  ];
  const STATUS_GROUPS = [['enter', '入学'], ['stay', '在学と休み中'], ['leave', '休学'], ['quit', '退学'], ['out', '除籍と再入学'], ['disc', '処分と改ざん'], ['grad', '卒業']];
  const STATUS_RULES = () => `<ul class="strl">${STATUS_ITEMS.map(([, t0, x]) => `<li><b>${t0}</b>：${x}</li>`).join('')}</ul>`;
  const statusSections = (gs = STATUS_GROUPS.map(x => x[0]), flow = true) => STATUS_GROUPS.filter(x => gs.includes(x[0])).map(([g, gl]) => `${gs.length > 1 ? `<h2 class="group">${gl}</h2>` : ''}<ul class="strl">${STATUS_ITEMS.filter(x => x[0] === g).map(([, t0, x]) => `<li><b>${t0}</b>：${x}</li>`).join('')}</ul>`).join('')
    + (flow ? `<h2 class="group">届け出の流れ</h2><ol class="strl"><li>学習ページの<b>学籍</b>タブを開きます。</li><li>「休学を届け出る」か「退学を届け出る」を押します。</li><li>休学は学期の数（1か2）を選び、退学は内容を確かめて署名します。</li><li>届け出たことは、学籍の履歴に日付つきで残ります。復学・再入学も同じタブからできます。</li></ol>` : '');
  /* 証明書の印刷（2026-12-06 ひびき「成績証明書をプリントするボタンあればいいな」「卒業もまた同じく。（卒業したら）」）。
     ブラウザの印刷（PDF に保存も）で出す。印刷の時だけ #printdoc を見せる（style.css の @media print）。校章・校名・学生名・学籍番号・発行日・「未認定」の注記。
     成績証明書は、期末のあとに決まった成績だけ（単位 C・認定 T・F）。申請中（期末前）の科目は載せない。卒業証明書は、学位をとった人だけ */
  const CERT_NOTE = '現来書院は、まだ公的な認定（アクレディテーション）を受けていません。この証明書の単位・成績・学位は、現来書院の正直な学びの記録で、公的な学位の証明にはなりません。 / Genrai Academy is not accredited yet. The credits, grades and degrees shown here are its own honest records of learning, not an official degree.';
  function printDoc(title, body) {
    let d = document.getElementById('printdoc'); if (!d) { d = document.createElement('div'); d.id = 'printdoc'; document.body.appendChild(d); }
    d.innerHTML = `<div class="pd"><header class="pdh"><img src="${BASE}seal.svg" alt="" width="64" height="64"><div><p class="pdu">現来書院 <span>Genrai Academy</span></p><h1>${title}</h1></div></header>${body}<p class="pdn">${esc(CERT_NOTE)}</p><p class="pdi">${esc('発行日 / Issued: ' + today())}</p></div>`;
    document.body.classList.add('printing');
    const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => { try { window.print(); } catch (e) { done(); } }, 60);
  }
  const certWho = (p, r) => `<dl class="pdw"><div><dt>氏名 / Name</dt><dd>${esc(myName() || '—')}</dd></div><div><dt>学籍番号 / Student ID</dt><dd>${esc(r.student ? r.student.id : '—')}</dd></div><div><dt>学科 / Department</dt><dd>${esc(p.dept || '')}${p.deptT ? ' / ' + esc(p.deptT) : ''}</dd></div><div><dt>入学日 / Enrolled</dt><dd>${esc(r.enrolled || (r.student && r.student.date) || '—')}</dd></div></dl>`;
  /* 成績の読み込み（2026-12-06 ひびき「成績読み込みは必要だろうか」「いま大学生でとわなだいがくもやっている。１ねｎとか２ねんとか成績あるなら、その受講した科目は再受講しないかぎりやる必要はない」「成績タブでメニューを作る。そこで成績読み込みと印刷」
     「成績の読み込みは不正または事実と異なることをしないことを同意する署名をして、添付をアップできるように」「読み込んだら、その科目の成績と単位を認定する」）：
     ①はじめに正直さの約束を書き写して名前で署名（r.xsign）→ ②ほかの大学の科目を、同じ中身の現来の科目に結びつけ、証明書などのファイルを添えて読み込む → その場で認定。
     r.xcr[科目] = { d, school, name, grade, cr, file:{n,s,t} }。現来に同じ科目がない時も認定（ひびき「もし、その科目がなくなっても認定」）：r.xext[id] に入れ、総単位にだけ数える。
     多くの学生が同じ科目を持ちこむなら「現来で開くべき科目」の合図（ひびき）。いまは記録が端末だけなので、学校側で数えるにはサーバーでの合計が要る（志願の数と同じ仕組みで）。sjState は T（認定）。成績は証明書と成績のページに（ほかの大学の成績）として出すが、GPA には入れない（アメリカの大学の編入単位と同じ）。
     添付ファイルはこの端末の IndexedDB（towana-files）にだけ置き、送らない（privacy/ に書いた）。認定した単位は「現来で取る単位（学位の1/4）」に数えない（ownCr） */
  const XGR = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'P'];
  const XOATH = 'ほかの大学の成績を、事実のとおりに正直に読み込みます。成績・科目・証明書の偽造や書きかえはしません。うっかりの間違いは、気づいたらすぐに直します。わざと偽ったとき、または間違いを知らされても14日のうちに直さないときは、読み込んだ単位がすべて取り消され、退学になることに同意します。';
  const FDB = () => new Promise((ok, ng) => { const q = indexedDB.open('towana-files', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => ok(q.result); q.onerror = () => ng(q.error); });
  const fPut = (k, v) => FDB().then(db => new Promise((ok, ng) => { const tx = db.transaction('f', 'readwrite'); tx.objectStore('f').put(v, k); tx.oncomplete = () => ok(); tx.onerror = () => ng(tx.error); }));
  const fGet = k => FDB().then(db => new Promise((ok, ng) => { const q = db.transaction('f').objectStore('f').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => ng(q.error); }));
  const fDel = k => FDB().then(db => new Promise(ok => { const tx = db.transaction('f', 'readwrite'); tx.objectStore('f').delete(k); tx.oncomplete = () => ok(); tx.onerror = () => ok(); }));
  /* うっかりの間違い（2026-12-06 ひびき「例えば間違ってほかの成績証明を添付したらどうする」→ 決まりに「いいね」）：
     自分で気づいたら、いつでも「直す」（差し替え）か「取り消す」（取り下げ）。処分なし。学籍の履歴に r.xlog = [{ d, k:'fix'|'drop', what }] として残す。
     学校が気づいたら r.xask = [{ d, id, why }]（運営が書く）で知らせ、14日（XFIX_DAYS）の訂正期間。期間内に直すか取り下げれば処分なし。
     処分（r.sanc）は、わざと偽ったときと、知らせても直さないときだけ */
  const XFIX_DAYS = 14;
  const xItem = (r, id) => (r.xcr || {})[id] || (r.xext || {})[id];
  const xWhat = (p, id, v) => { const x = infoOf(p, id); return (x ? x.code : v.name) + ' · ' + v.school; };
  const xAsks = r => (r.xask || []).filter(a => !a.done && xItem(r, a.id));
  const xLog = (r, k, what) => { (r.xlog = r.xlog || []).push({ d: today(), k, what }); (r.xask || []).forEach(a => { if (!a.done && xItem(r, a.id) === undefined) a.done = today(); }); };
  function importPage(edit) {
    view = 'home'; focus(false); setHash('transcript/import');
    const p = pack(), r = regOf(p), xs = r.xcr || {}, xe = r.xext || {}, ev = edit && xItem(r, edit), asks = xAsks(r), dgx = p.degrees[p.degrees.length - 1];
    const cand = sjInfo(p).filter(x => x.sj.goals && !notReady(x.sj) && !endedNow(x.sj) && !xs[x.sj.id] && !['C', 'T', 'IP'].includes(sjState(p, x.sj)));
    const head = `<div class="where"><button class="back" id="impBack">← <span class="ql">${t('成績')}</span></button><b class="tt">${t('成績を読み込む')}</b></div>
        <p>${t('ほかの大学でとった科目の成績を持ってくると、同じ中身の現来の科目は受け直さなくてよくなります。読み込んだ科目は、その場で単位と成績を認定します。')}</p>
        <ul class="strl small"><li>${t('認定した科目は T（認定）と書かれ、ほかの大学の成績もいっしょに載ります。GPA には入りません。')}</li><li>${t('証明書などのファイルを添えます。ファイルはこの端末にだけ置き、送りません。')}</li><li>${t('学位の単位のうち最低 {0} 単位は、現来書院で修得します（認定した単位はふくみません）。編入の認定と合わせて、それをこえる分は読み込めません。', resNeed(dgx))}</li><li>${t('まちがえて読み込んだら（ちがう証明書を添えたなど）、いつでも「直す」か「取り消す」でなおせます。自分で直した間違いは違反になりません。')}</li></ul>`;
    if (!r.xsign) {
      app.innerHTML = `<section class="home transcript gr2 trimp">${head}
        <div class="pledgebox"><p><b>✋ ${t('正直さの約束')}</b></p><p class="ptext">${esc(XOATH)}</p>
          <label class="fld"><span>${t('上の文を、そのまま書き写してください')}</span><textarea id="xVow" rows="3" autocomplete="off" spellcheck="false"></textarea></label>
          <p class="small pmatch" id="xMatch" aria-live="polite"></p>
          <label class="fld"><span>${t('署名（あなたの名前）')}</span><input id="xSig" maxlength="30" autocomplete="name" value="${esc(myName() || '')}"></label>
          <button class="go big" id="xSign" disabled>${t('同意して署名する')}</button></div>
        <p class="small"><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p></section>`;
      const $$ = x => document.getElementById(x); let same = false;
      const ok = () => { $$('xSign').disabled = !same || !$$('xSig').value.trim(); };
      copyCheck($$('xVow'), $$('xMatch'), XOATH, v => { same = v; ok(); }); $$('xSig').oninput = ok;
      $$('xSign').onclick = () => { r.xsign = { d: today(), name: $$('xSig').value.trim() }; save(); importPage(); };
      $$('impBack').onclick = () => transcript(); window.scrollTo(0, 0); return;
    }
    app.innerHTML = `
      <section class="home transcript gr2 trimp">${head}
        <p class="small">✓ ${t('{0} に「{1}」の名前で正直さの約束に署名しました。', esc(dLong(r.xsign.d)), esc(r.xsign.name))}</p>
        ${asks.map(a => { const v = xItem(r, a.id), due = shiftDay(a.d, XFIX_DAYS); return `<div class="xask"><b>${t('学校からの確認のお願い')}</b><p>${t('「{0}」の読み込みに、事実と合わないところがあるかもしれません。', esc(xWhat(p, a.id, v)))}${a.why ? '（' + esc(a.why) + '）' : ''}</p><p>${t('{0} までに「直す」か「取り消す」をしてください。期限までに直せば、処分はありません。', esc(dLong(due)))}</p></div>`; }).join('')}
        ${Object.keys(xs).length + Object.keys(xe).length ? `<h2 class="group">${t('認定した科目')}</h2><ul class="gcore ximp">${Object.entries(xs).concat(Object.entries(xe)).map(([id, v]) => { const x = infoOf(p, id); return `<li class="got"><div><b>${x ? `<span class="code">${esc(x.code)}</span> ${esc(nm(x.sj))}` : `${esc(v.name)} <span class="small">（${t('総単位に数える')}）</span>`} · T</b><span class="small">${esc(v.school)} · ${esc(v.name)} · ${esc(v.grade)} · ${t('{0} 単位', v.cr)} · ${esc(dLong(v.d))}</span>${v.file ? `<span class="small">📎 <button class="link" data-xf="${esc(id)}">${esc(v.file.n)}</button>（${t('この端末だけ')}）</span>` : ''}</div><span class="xbtns"><button class="link" data-xed="${esc(id)}">${t('直す')}</button><button class="link" data-xdel="${esc(id)}">${t('取り消す')}</button></span></li>`; }).join('')}</ul>` : ''}
        <h2 class="group" id="xFormH">${ev ? t('読み込みを直す') : t('科目を読み込む')}</h2>
        <div class="ximpf">
          ${ev ? `<p class="small">${t('「{0}」を直します。ちがうファイルを添えていたら、正しいファイルを選んでください（選ばなければ今のファイルのまま）。直したことは学籍の履歴に「訂正」として残ります。', esc(xWhat(p, edit, ev)))}</p>` : `<label class="fld"><span>${t('現来の科目（同じ中身のもの）')}</span><select id="xSj">${cand.map(x => `<option value="${esc(x.sj.id)}">${esc(x.code)} ${esc(nm(x.sj))}</option>`).join('')}<option value="">${t('現来に同じ科目がない（総単位にだけ数える）')}</option></select></label>`}
          <label class="fld"><span>${t('大学の名前')}</span><input id="xSc" maxlength="60" autocomplete="organization" value="${ev ? esc(ev.school) : ''}"></label>
          <label class="fld"><span>${t('その大学での科目の名前')}</span><input id="xNm" maxlength="80" value="${ev ? esc(ev.name) : ''}"></label>
          <div class="xrow"><label class="fld"><span>${t('成績')}</span><select id="xGr">${XGR.map(g => `<option${ev && ev.grade === g ? ' selected' : ''}>${g}</option>`).join('')}</select></label>
          <label class="fld"><span>${t('単位')}</span><input id="xCr" type="number" min="1" max="6" value="${ev ? ev.cr : 3}" inputmode="numeric"></label></div>
          <label class="fld"><span>${ev ? t('正しいファイル（PDF か画像、10MB まで）') : t('証明書などのファイル（PDF か画像、10MB まで）')}</span><input id="xFile" type="file" accept="application/pdf,image/*"></label>
          <button class="go big" id="xAdd" disabled>${ev ? t('直して保存する') : t('読み込んで認定する')}</button>
          ${ev ? `<button class="link" id="xCancel">${t('やめる')}</button>` : ''}
          <p class="small" id="xMsg" aria-live="polite">${t('C- 以上（または P）の科目だけ読み込めます。')}</p></div>
      </section>`;
    const $$ = x => document.getElementById(x);
    $$('impBack').onclick = () => transcript();
    app.querySelectorAll('[data-xdel]').forEach(b => b.onclick = () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('本当に取り消す？'); return; } const id = b.dataset.xdel, v = xItem(r, id); if (v) { const w = xWhat(p, id, v); if (r.xcr) delete r.xcr[id]; if (r.xext) delete r.xext[id]; xLog(r, 'drop', w); } save(); fDel('xcr|' + id).finally(() => importPage()); });
    app.querySelectorAll('[data-xed]').forEach(b => b.onclick = () => { importPage(b.dataset.xed); const h = document.getElementById('xFormH'); if (h) h.scrollIntoView(); });
    app.querySelectorAll('[data-xf]').forEach(b => b.onclick = () => fGet('xcr|' + b.dataset.xf).then(f => { if (f) window.open(URL.createObjectURL(f), '_blank', 'noopener'); else b.textContent += ' ' + t('（この端末にはありません）'); }).catch(() => {}));
    if ($$('xAdd')) {
      const ok = () => { const f = $$('xFile').files[0]; $$('xAdd').disabled = !$$('xSc').value.trim() || !$$('xNm').value.trim() || (!f && !ev) || (f && f.size > 10e6); if (f && f.size > 10e6) $$('xMsg').textContent = t('ファイルが大きすぎます（10MB まで）。'); };
      $$('xSc').oninput = ok; $$('xNm').oninput = ok; $$('xFile').onchange = ok; $$('xGr').onchange = ok; $$('xCr').oninput = ok; ok();
      if ($$('xCancel')) $$('xCancel').onclick = () => importPage();
      if (ev) $$('xAdd').onclick = async () => {
        const f = $$('xFile').files[0]; $$('xAdd').disabled = true;
        if (f) { try { await fPut('xcr|' + edit, f); } catch (e) { $$('xMsg').textContent = t('ファイルを保存できませんでした。もう一度ためしてください。'); $$('xAdd').disabled = false; return; } }
        const nv = { school: $$('xSc').value.trim(), name: $$('xNm').value.trim(), grade: $$('xGr').value, cr: (r.xcr || {})[edit] ? ev.cr : Math.max(1, Math.min(6, +$$('xCr').value || 3)) };
        const ch = [nv.school !== ev.school && t('大学'), nv.name !== ev.name && t('科目の名前'), nv.grade !== ev.grade && t('成績') + ' ' + ev.grade + '→' + nv.grade, nv.cr !== ev.cr && t('単位'), f && t('ファイル')].filter(Boolean);
        Object.assign(ev, nv, { fix: today() }, f ? { file: { n: f.name.slice(0, 80), s: f.size, t: f.type } } : {});
        (r.xask || []).forEach(a => { if (!a.done && a.id === edit) a.done = today(); });
        if (ch.length) xLog(r, 'fix', xWhat(p, edit, ev) + ' · ' + ch.join('・'));
        save(); importPage();
      };
      else $$('xAdd').onclick = async () => {
        const sid = $$('xSj').value, id = sid || 'x' + Date.now().toString(36), f = $$('xFile').files[0], e0 = earned(p), addCr = sid ? ((infoOf(p, sid) || {}).sj || {}).credits || 3 : Math.max(1, Math.min(6, +$$('xCr').value || 3));
        if (e0.G + e0.X + addCr > xferMax(dgx)) { $$('xMsg').textContent = t('これ以上は読み込めません。学位の単位のうち最低 {0} 単位は、現来書院で修得します（いま認定 {1} 単位）。', resNeed(dgx), e0.G + e0.X); return; }
        $$('xAdd').disabled = true;
        try { await fPut('xcr|' + id, f); } catch (e) { $$('xMsg').textContent = t('ファイルを保存できませんでした。もう一度ためしてください。'); $$('xAdd').disabled = false; return; }
        const box = sid ? (r.xcr = r.xcr || {}) : (r.xext = r.xext || {}); box[id] = { d: today(), school: $$('xSc').value.trim(), name: $$('xNm').value.trim(), grade: $$('xGr').value, cr: Math.max(1, Math.min(6, +$$('xCr').value || 3)), file: { n: f.name.slice(0, 80), s: f.size, t: f.type } };
        save(); importPage();
      };
    }
    window.scrollTo(0, 0);
  }
  function printTranscript() {
    const p = pack(), r = regOf(p), e = earned(p);
    const ks = Object.keys(r.terms).sort((a, b) => a - b);
    const terms = ks.map(k => {
      const d = (r.dates || {})[k], name = d ? ayOf(d.s) + '年度 ' + termSpan(d.s).n : tlName(p, k === '0' ? '0' : r.tl[k] || 'S' + k);
      const rows = (r.terms[k] || []).map(id => { const x = infoOf(p, id); if (!x) return null; const st = (r.fails[k] || []).includes(id) ? 'F' : sjState(p, x.sj), L = letterOf(p, x.sj);
        const c = crHeld(p, x.sj) ? 0 : x.sj.credits; if (st === 'C' && L) return [x, L[1], c, L[2]]; if (st === 'T') return [x, 'T', c, null]; if (st === 'F') return [x, integ(p).xf[id] ? 'XF' : 'F', 0, 0]; return null; }).filter(Boolean);
      if (!rows.length) return '';
      const g = rows.filter(z => z[3] != null), gcr = g.reduce((a, z) => a + z[0].sj.credits, 0), gpa = gcr ? g.reduce((a, z) => a + z[3] * z[0].sj.credits, 0) / gcr : null;
      return `<h2>${esc(name)}</h2><table><tr><th>番号 Code</th><th>科目 Course</th><th>単位 Cr</th><th>成績 Grade</th></tr>${rows.map(([x, gr, c]) => `<tr><td>${esc(x.code)}</td><td>${esc(x.sj.title)}${x.sj.titleT ? `<br><small>${esc(x.sj.titleT)}</small>` : ''}</td><td>${crHeld(p, x.sj) ? '準備中 On hold' : c}</td><td>${esc(gr)}</td></tr>`).join('')}</table>
        <p class="pds">この学期の単位 ${rows.reduce((a, z) => a + z[2], 0)} · GPA ${gpa != null ? gpa.toFixed(2) : '—'}</p>`;
    }).join('');
    const inTerm = new Set(Object.values(r.terms).flat()), tx = sjInfo(p).filter(x => !inTerm.has(x.sj.id) && (cbeOk(p, x.sj.id) || (r.xcr || {})[x.sj.id]));
    const xe = Object.values(r.xext || {});
    const trs = tx.length || xe.length ? `<h2>認定 Credit by transfer / exam</h2><table><tr><th>番号 Code</th><th>科目 Course</th><th>単位 Cr</th><th>成績 Grade</th></tr>${tx.map(x => { const v = (r.xcr || {})[x.sj.id]; return `<tr><td>${esc(x.code)}</td><td>${esc(x.sj.title)}${v ? `<br><small>${esc(v.school)} · ${esc(v.name)}（${esc(v.grade)}）</small>` : '<br><small>現来書院（試験で認定）/ Genrai Academy, credit by exam</small>'}</td><td>${x.sj.credits}</td><td>T${v ? ` (${esc(v.grade)})` : ''}</td></tr>`; }).join('')}${xe.map(v => `<tr><td>—</td><td>${esc(v.name)}<br><small>${esc(v.school)} · 総単位に数える / Counts toward total credits</small></td><td>${v.cr}</td><td>T (${esc(v.grade)})</td></tr>`).join('')}</table><p class="pds">T＝認定。かっこの中はほかの大学の成績で、GPA には入りません / T = transfer; the grade in brackets is from the other university and is not in the GPA</p>` : '';
    printDoc('成績証明書 <span>Official Transcript</span>', certWho(p, r) + ((terms + trs) || '<p>まだ確定した成績はありません。/ No final grades yet.</p>')
      + `<p class="pdt">合計単位 Total credits <b>${e.total}</b>${e.H ? `（準備中 ${e.H} は、ふくまない / ${e.H} on hold, not included）` : ''}${e.G ? `（編入の認定 ${e.G}${prevSchool(p) ? '・' + esc(prevSchool(p)) : ''} をふくむ / incl. ${e.G} transfer${prevSchool(p) ? ' from ' + esc(prevSchool(p)) : ''}）` : ''}${e.X ? `（ほかの大学の成績の認定 ${e.X} をふくむ / incl. ${e.X} from other universities）` : ''} · 通算 GPA Cumulative GPA <b>${e.gpa != null ? e.gpa.toFixed(2) : '—'}</b></p>
        <p class="small">T＝認定 / transfer credit · 成績は期末試験のあとに確定 / Grades are final only after the final exam.</p>`);
  }
  function printDiploma(id) {
    const p = pack(), r = regOf(p), d = degOf(p, id), on = r.deg && r.deg[id]; if (!d || !on) return;
    const [dj, de] = degNm(p, d);
    printDoc('卒業証明書 <span>Certificate of Graduation</span>', certWho(p, r)
      + `<div class="pdd"><p>上記の者は、本学所定の課程を修め、<b>${esc(dj)}</b> の学位を授与されたことを証明します。</p>
        <p><i>This is to certify that the above student has completed the required program and was awarded the degree of <b>${esc(de)}</b>.</i></p>
        ${p.id === UNI && d.total >= 120 ? (() => { const { m1, m2 } = dipMajors(p);
          return m1 ? `<p>主専攻 / Major: <b>${esc(t(fldName(m1)))}</b></p>${m2 ? `<p>第二専攻 / Major: <b>${esc(t(fldName(m2)))}</b></p>` : ''}` : `<p>専攻 / Major: <b>${esc(majorNow(p))}</b></p>`; })() + (minorNow(p) ? `<p>副専攻 / Minor: <b>${esc(minorNow(p))}</b></p>` : '') : ''}
        <p>学位授与日 / Date conferred: <b>${esc(on)}</b></p></div>`);
  }
  /* 卒業まで（2026-12-06 ひびき「卒業ページを追加する。卒業するために必要な単位とかがみれる」）：#grad。成績の上と、マイページの学籍から入る。
     （2026-12-06 夕、総単位＋専攻・教養・副専攻だけに）学位ごとに：あと何単位か・区分ごとの単位（取った / 必要）・コア科目（✓／まだ／準備中）・登録して終えた学期。数は earned・coreOf・termsDone と同じ（卒業の判定 degreeMet と同じもの） */
  function gradPage() {
    view = 'home'; focus(false); paintHead(); setHash('grad');
    const p = pack(), r = regOf(p), e = earned(p);
    const one = d => {
      const got = r.deg && r.deg[d.id], left = Math.max(0, d.total - e.total, resNeed(d) - ownCr(e));
      /* 卒業タブは総単位と3つの区分だけ（ひびき「卒業で総単位と区分単位だけあればいい」「卒業には専攻と教養、あれば副専攻のみをだいじにみればいい」）：
         専攻＝専攻必須＋専攻選択、教養、副専攻（学籍でえらんだ時か、学位に副専攻がある時だけ）。専攻ごとの必要単位の表は卒業要件のページだけ（2026-12-07 ひびき「卒業に専攻ごとの必要単位 これは要らない。卒業要件にあるから」）。どの区分にも入らない単位は総単位にだけ数える（2026-12-06 ひびき「自由選択は消して」）。卒業の判定（degreeMet）は変えない */
      const pl = p.id === UNI && d.total >= 120 ? planOf(p) : {}, pm = pl.major && (majorsOf(p).find(o => o.f === pl.major) || { f: pl.major, cr: 0, met: false }), pm2 = pl.major2 && (majorsOf(p).find(o => o.f === pl.major2) || { f: pl.major2, cr: 0, met: false }), pns = pl.major ? minorsOf(p) : (pl.minor ? minorsOf(p) : []);
      const rows = (uniBA(p, d) ? [] : [[t('専攻'), e.req + e.maj, d.req + d.maj]]).concat(pm ? [[t('主専攻') + `<span class="small">${esc(t(fldName(pm.f)))} · ${t('300番台以上 {0} / {1}', pm.up || 0, majReqOf(pm.f)[1])}${pm.f === 'LAS' ? ' · ' + t('{0}つ以上の学部 {1} / {0}', LAS_SPREAD, pm.spread || 0) + (pm.libN ? ' · ' + t('自由七科 {0} / {1}', pm.lib || 0, pm.libN) : '') : ''} · ${t('現来書院で {0} / {1} 以上', pm.own || 0, ownNeed(majReqOf(pm.f)[0]))}</span>`, pm.cr, majReqOf(pm.f)[0], pm.met]] : [], pm2 ? [[t('第二専攻') + `<span class="small">${esc(t(fldName(pm2.f)))} · ${t('300番台以上 {0} / {1}', pm2.up || 0, majReqOf(pm2.f)[1])}${pm2.f === 'LAS' ? ' · ' + t('{0}つ以上の学部 {1} / {0}', LAS_SPREAD, pm2.spread || 0) + (pm2.libN ? ' · ' + t('自由七科 {0} / {1}', pm2.lib || 0, pm2.libN) : '') : ''} · ${t('現来書院で {0} / {1} 以上', pm2.own || 0, ownNeed(majReqOf(pm2.f)[0]))}</span>`, pm2.cr, majReqOf(pm2.f)[0], pm2.met]] : [], [[t('教養'), e.gen, d.gen]])
        .concat(pns.length ? pns.map((pn, i) => [t(pns.length > 1 ? '副専攻{0}' : '副専攻', i + 1) + `<span class="small">${esc(t(fldName(pn.f)))} · ${t('現来書院で {0} / {1} 以上', pn.own || 0, ownNeed(MINOR_CR))}</span>`, pn.cr, MINOR_CR, pn.met]) : d.min ? [[t('副専攻'), e.min, d.min]] : []);
      const row = ([l, h, n, ok]) => { ok = ok === undefined ? h >= n : ok; return `<tr class="${ok ? 'got' : ''}"><th>${l}</th><td><b>${h}</b> / ${n}</td><td>${ok ? '✓' : t('あと {0}', Math.max(0, n - h)) + `<span class="small">${t('{0}科目', Math.ceil(Math.max(0, n - h) / 3))}</span>`}</td></tr>`; };   // 科目は3単位が基本（ひびき「科目は３単位を基本とするので、それにあわせる」）：要件の数はすべて3の倍数、残りは何科目分かも出す
      return `<section class="gradd ${got ? 'got' : ''}">
        <p class="gbig">${t('総単位')} <b>${e.total} / ${d.total}</b><span class="small"> · ${e.H ? t('準備中の単位 {0}', e.H) + ' · ' : ''}${got ? t('{0} に卒業', esc(got)) : left ? t('あと {0} 単位（{1}科目）', left, Math.ceil(left / 3)) : t('単位はそろいました')}</span></p>
        <table class="tr grades gcat"><tr class="gch"><th></th><td>${t('取得 / 必要')}</td><td>${t('残り')}</td></tr>${rows.map(row).join('')}</table>
        ${got ? `<p><button class="go ghost" data-diploma="${esc(d.id)}">🖨 ${t('卒業証明書を印刷')}</button></p>` : ''}
      </section>`;
    };
    app.innerHTML = `
      <section class="home transcript gr2 grad">
        ${recNav('grad')}
        ${one(p.degrees[p.degrees.length - 1])}
        ${heldNote()}
        <p><button class="addcrs" id="toSim">🧮 ${t('卒業要件のシミュレーション')}</button></p>
        <p class="small">${t('専攻の組み合わせ（二重専攻・副専攻）や学部を変えたときに、必要な単位がどう変わるかを確認できます。')}</p>
        <p><button class="addcrs" id="toRules">📘 ${t('卒業要件')}</button></p>
        <p class="small">${t('卒業に必要な単位・専攻ごとの単位・編入の単位などの決まりです。')}</p>
      </section>`;   // 卒業（いちばん上の学位）だけ。学位の名前の見出しは出さない（ひびき「学士とか表現いらない」）。証明書には学位の名前を残す
    app.querySelectorAll('[data-diploma]').forEach(b => b.onclick = () => printDiploma(b.dataset.diploma));
    document.getElementById('toSim').onclick = () => simPage();
    document.getElementById('toRules').onclick = () => gradRulesPage();
    window.scrollTo(0, 0);
  }
  function gradRulesPage() {
    view = 'home'; focus(false); setHash('grad/rules');
    app.innerHTML = `<section class="home transcript gr2 grad">
        <div class="where"><button class="back" id="ruleBack">← <span class="ql">${t('卒業')}</span></button><b class="tt">${t('卒業要件')}</b></div>
        ${gradRulesHtml()}
        <p><button class="addcrs" id="toSim2">🧮 ${t('卒業要件のシミュレーション')}</button></p></section>`;
    document.getElementById('ruleBack').onclick = () => gradPage();
    document.getElementById('toSim2').onclick = () => simPage();
    window.scrollTo(0, 0);
  }
  /* 卒業要件のシミュレーション（2026-12-06 ひびき「編入別また副専攻や複数専攻なども見れるようにシミュページを下に置く。全面には普通に自分の場合の卒業要件で良い」）：#grad/sim。
     → 入学の形では分けない（ひびき「編入生による違いはないかも」）。専攻の形 × 学部 → 卒業に必要な単位（だれでも同じ）と、現来書院で修得する最低。認定の単位はその中を埋めるだけ */
  function simPage(o) {
    view = 'home'; focus(false); setHash('grad/sim');
    const p = pack(), d = p.degrees[p.degrees.length - 1], uni = p.id === UNI;
    const pl0 = planOf(p), S0 = Object.assign({ pt: uni ? patOf(pl0) : 'one', fa: pl0.major ? keiOf(pl0.major) : 'hum', fb: pl0.major2 ? keiOf(pl0.major2) : 'hum' }, o || {});
    const FACS = KEI.filter(k => k[0] !== 'gen').map(k => [k[0], k[1]]);
    const PN = { one: [1, 0], dbl: [2, 0], min1: [1, 1], min2: [1, 2] };
    /* 入学の形で分けない（2026-12-06 ひびき「編入生も専攻と教養を持ってこれるから、編入生による違いはないかも」）：卒業要件はだれでも同じ。
       編入・成績の読み込みで認定した単位は、その中を埋めるだけ（教養 → 内容が合えば専攻・副専攻）。現来書院で修得する最低（学位の1/4・専攻と副専攻の半分）は列で出す */
    const calc = (n, m, fa = S0.fa, fb = S0.fb) => { const majN = uni ? n : 0, [mc, mu] = FAC_REQ[fa], [mc2, mu2] = FAC_REQ[fb];
      const majC = uni ? mc + (majN > 1 ? mc2 : 0) : d.req + d.maj, minC = uni ? m * MINOR_CR : d.min || 0, fixed = d.gen + majC + minC, total = Math.max(d.total, fixed);
      return { majN, mc, mu, mc2, mu2, majC, minC, total, free: total - fixed }; };
    const { majN, mc, mu, mc2, mu2, majC, minC, total, free } = calc(...PN[S0.pt]), extra = total - d.total, resid = Math.ceil(d.total / 4 / 3) * 3;
    const chip = (key, v, lab) => `<button class="fchip ${S0[key] === v ? 'on' : ''}" data-sk="${key}" data-sv="${v}" aria-pressed="${S0[key] === v}">${lab}</button>`;
    const row = (l, n, own, note) => `<tr><th>${l}${note ? `<span class="small">${note}</span>` : ''}</th><td><b>${n}</b><span class="small">${n ? t('{0}科目', n / 3) : '—'}</span></td><td>${own || '—'}</td></tr>`;
    app.innerHTML = `
      <section class="home transcript gr2 grad sim">
        <div class="where"><button class="back" id="simBack">← <span class="ql">${t('卒業')}</span></button><b class="tt">${t('卒業要件のシミュレーション')}</b></div>
        ${uni ? `<p class="small"><b>${t('専攻の組み合わせ')}</b></p><div class="chipsrow">${MPAT.map(([k, l]) => chip('pt', k, t(l))).join('')}</div>
        <p class="small"><b>${t('主専攻の学部')}</b></p><div class="chipsrow">${FACS.map(([k, l]) => chip('fa', k, t(l))).join('')}</div>
        ${S0.pt === 'dbl' ? `<p class="small"><b>${t('第二専攻の学部')}</b></p><div class="chipsrow">${FACS.map(([k, l]) => chip('fb', k, t(l))).join('')}</div>` : ''}` : ''}
        <p class="gbig">${t('卒業に必要な単位')} <b>${total}</b><span class="small"> · ${t('{0}科目', total / 3)}${extra > 0 ? ' · ' + t('原則の {0} 単位より {1} 単位多い', d.total, extra) : ''}</span></p>
        <table class="tr grades gcat simtab"><tr class="gch"><th></th><td>${t('必要')}</td><td>${t('現来書院で最低')}</td></tr>
          ${row(t('総単位'), total, resid, t('学位の1/4は現来書院で'))}
          ${row(t('教養'), d.gen, 0)}
          ${uni ? row(t('主専攻'), mc, ownNeed(mc), t('1つの学科で。うち300番台以上 {0}', mu)) + (majN > 1 ? row(t('第二専攻'), mc2, ownNeed(mc2), t('主専攻とは別の学科で。うち300番台以上 {0}', mu2)) : '') : row(t('専攻'), majC, 0)}
          ${uni ? Array.from({ length: minC / MINOR_CR }, (_, i) => row(t(minC > MINOR_CR ? '副専攻{0}' : '副専攻', i + 1), MINOR_CR, ownNeed(MINOR_CR), t('主専攻とは別の学科で。うち300番台以上 {0}', MINOR_UP))).join('') : minC ? row(t('副専攻'), minC, 0) : ''}
        </table>
        <p class="small">${t('卒業要件は、新入生も編入生も同じです。編入やほかの大学の成績の読み込みで認定された単位は、この中を埋めます（先に教養、残りは内容が合えば専攻・副専攻）。編入で認定するのは最大60単位（3年編入）で、読み込みと合わせても最低30単位は現来書院で修得します。「現来書院で最低」は、現来書院で修得しなければならない単位です（学位の1/4、専攻・副専攻はそれぞれ半分）。')}</p>
        ${uni ? `<h2 class="group">${t('専攻の組み合わせと必要な単位')}<span class="small"> · ${t('主専攻：{0}', t(FACS.find(f => f[0] === S0.fa)[1]))}${S0.pt === 'dbl' ? ' · ' + t('第二専攻：{0}', t(FACS.find(f => f[0] === S0.fb)[1])) : ''}</span></h2><div class="tscroll"><table class="tr grades simtab pattab">${(() => {
          const P = MPAT.map(([k]) => ({ k, l: { one: '主専攻のみ', dbl: '二重専攻', min1: '主専攻＋副専攻', min2: '主専攻＋副専攻2つ' }[k], ...calc(...PN[k]) }));
          const line = (l, f, cls) => `<tr${cls ? ` class="${cls}"` : ''}><th>${l}</th>${P.map(x => `<td class="${x.k === S0.pt ? 'on' : ''}">${f(x)}</td>`).join('')}</tr>`;
          return `<tr class="gch"><th></th>${P.map(x => `<td class="${x.k === S0.pt ? 'on' : ''}">${esc(t(x.l)).replace(/^(主専攻|二重)/, '$1<br>')}</td>`).join('')}</tr>`
            + line(t('教養'), () => d.gen) + line(t('主専攻'), x => x.mc) + line(t('第二専攻'), x => x.majN > 1 ? x.mc2 : '—') + line(t('副専攻1'), x => x.minC ? MINOR_CR : '—') + line(t('副専攻2'), x => x.minC > MINOR_CR ? MINOR_CR : '—')
            + line(t('総単位'), x => `<b>${x.total}</b>${x.total > d.total ? `<span class="small">+${x.total - d.total}</span>` : ''}`, 'own'); })()}</table></div>
        <p class="small">${t('主専攻と第二専攻は、それぞれが専攻の要件をすべて満たす必要があります（アメリカの大学と同じ）。両方の学科に入る科目は主専攻に数え、第二専攻・副専攻には重ねて数えません。副専攻1・副専攻2も、それぞれが {0} 単位を満たす必要があります。+ は、教養・専攻・副専攻を合わせると原則の {1} 単位をこえるため、多く必要になる単位です。教養・専攻・副専攻に入らない科目の単位も、総単位に数えます。', MINOR_CR, d.total)}</p>
        <h2 class="group">${t('学部ごとの専攻の単位')}</h2><table class="tr grades simtab"><tr class="gch"><th>${t('学部')}</th><td>${t('専攻')}</td><td>${t('うち300番台以上')}</td></tr>${FACS.map(([k, l]) => `<tr class="${k === S0.fa ? 'on' : ''}"><th>${t(l)}<span class="small">${KEI.find(x => x[0] === k)[2].filter(f => FLD[f]).map(f => t(fldName(f))).join('・')}</span></th><td><b>${FAC_REQ[k][0]}</b><span class="small">${t('{0}科目', FAC_REQ[k][0] / 3)}</span></td><td>${FAC_REQ[k][1]}</td></tr>`).join('')}</table>
        <p class="small">${t(FAC_WHY)} ${t('副専攻は、どの学部でも {0} 単位（うち300番台以上 {1}）です。', MINOR_CR, MINOR_UP)}</p>` : ''}
        <p class="small">${t('数字は単位数です（3単位＝1科目）。')}</p>
        ${uni ? `<ul class="strl small"><li>${t('<b>二重専攻</b>（主専攻＋第二専攻）：学位は1つで、主専攻と第二専攻の名前が書かれます（例：主専攻 心理学・第二専攻 経済学）。')}</li><li>${t('<b>副専攻</b>：学位ではなく、成績証明書と卒業証明書に記載されます。')}</li></ul>` : ''}
      </section>`;
    app.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { const k = b.dataset.sk, v = b.dataset.sv; simPage(Object.assign({}, S0, { [k]: v })); });
    document.getElementById('simBack').onclick = () => gradPage();
    if (!o) window.scrollTo(0, 0);
  }
  // 科目の見出し：番号・分野・Honors・CEFR・状態
  function sjHead(p, x, full) {
    const st = sjState(p, x.sj), L = letterOf(p, x.sj);
    const stTag = { T: t('認定'), C: t(crHeld(p, x.sj) ? '単位は準備中' : '単位') + (L ? ' ' + L[1] : ''), IP: t('申請中'), A: t('単位外') + (L ? ' ' + L[1] : ''), F: 'F' }[st] || '';
    if (!full) return `<h3 class="subj"><span class="code">${esc(x.code)}</span> ${esc(nm(x.sj))}${stTag && st !== 'IP' ? `<span class="tags"><span class="cr st-${st}">${stTag}</span></span>` : ''}</h3>`;
    return `<h3 class="subj"><span class="code">${esc(x.code)}</span> ${esc(nm(x.sj))}<span class="tags">${x.sj.core ? '<span class="tag hon">Core</span>' : ''}${x.sj.xl ? `<span class="tag">${esc((PACKS[x.sj.xl] || {}).self || t('Liberal Arts'))}</span>` : catTag(x.sj)}${x.sj.hard ? '<span class="tag hon">Honors</span>' : ''}<span class="tag cefr">${esc(x.sj.xl ? x.lv : lvLab(p, x))}</span><span class="cr st-${st || 'no'}">${t('{0} 単位', x.sj.credits)}${stTag ? ' · ' + stTag : ''}</span></span></h3>`;
  }
  function uniSide(p) {
    const r = regOf(p), e = earned(p), aa = degOf(p, 'aa'), ba = degOf(p, 'ba');
    const target = r.deg && r.deg.aa || (r.xfer && r.xfer.entry) ? ba : aa;
    return `<div class="campus">${LOGO}<div class="cinfo">
        <p class="uni">${t('現来書院')} · <i>Lux et Nexus</i></p>
        <p class="term"><b>${esc(termName(p))}</b>${r.deg && r.deg.aa ? `<span class="tag deg">🎓 ${esc(nm(aa))}</span>` : ''}</p>
        <p class="small">${t('{0} / {1} 単位', e.total, target.total)}${e.H ? ' · ' + t('準備中 {0}', e.H) : ''}${e.gpa != null ? ` · GPA <b>${e.gpa.toFixed(2)}</b>` : ''}</p>
        <p class="small">⏱ ${t('今日 {0} 分', minToday())} · ${t('合計 {0} 時間', hoursAll().toFixed(1))}</p>
        <div class="xpbar"><span style="width:${Math.min(100, Math.round(e.total / target.total * 100))}%"></span></div></div></div>`;
  }
  // 期末の見出し・一言・受けられるか（科目のページの上のボタンと、講の一覧のいちばん下の行で同じもの）
  function finInfo(p, sj) {
    if (!sj.goals) return null;
    const f = finOf(p, sj), ok = finalOk(p, sj), open = finOpen(p, sj), left = finLeft(p, sj), pct = coursePct(p, sj), r = regOf(p), inc = (r.inc || {})[sj.id];
    return { ok, open, can: !!(open && left && !ok),
      head: `${t('期末試験')}${f && f.best != null ? ` · ${f.best}` : ''}${pct != null && f && f.best != null ? ` · ${t('成績 {0}', pct)}` : ''}`,
      sub: ok ? t('合格') : !open ? t('講の80%ができたら受けられます') : left === FIN_TRIES ? (gradingOf(sj).quiz ? t(crHold(sj) ? 'この科目で学んだことから出題。クイズ {0}% ＋ 期末 {1}% で 80 なら合格' : 'この科目で学んだことから出題。クイズ {0}% ＋ 期末 {1}% で 80 なら単位', gradingOf(sj).quiz, gradingOf(sj).final) : t(crHold(sj) ? 'この科目で学んだことから出題。80 以上で合格' : 'この科目で学んだことから出題。80 以上で単位')) : left ? t('再試験はあと1回（最高 B-）') : t('今学期の期末は終わり。後の学期に取り直せます'),
      inc: !ok && open && !inc && left < FIN_TRIES ? `<span class="incl" data-inc="${esc(sj.id)}">${t('特別な事情がある時は「I（未完了）」に')}</span>` : inc ? `<span class="incl">I · ${t('次の学期の終わりまでに')}</span>` : '' };
  }
  function finalBtn(p, sj) {   // 講が終わって期末を受ける時（finTop）に、次の講のボタンの場所に出す
    const x = finInfo(p, sj); if (!x) return '';
    return `<button class="mode testb final ${x.ok ? 'done' : ''}" data-final="${esc(sj.id)}" ${x.can ? '' : 'disabled'}><b>${x.ok ? '✓ ' : '📝 '}${x.head}</b>
      <span>${x.sub}</span>${x.inc}</button>`;
  }
  /* 科目は1行にたたみ、押すと科目のページへ（2026-12-05 ひびき「科目は閉めて、クリックしたらページ移動にして」） */
  function crsRow(p, x, nu, tag, small) {
    const us = x.sj.units || [], got = us.filter(u => passed(p.id, u)).length, st = small ? sjState(p, x.sj) : '', L = small ? letterOf(p, x.sj) : null;
    const done = got === us.length && us.length, here = nu && us.includes(nu);
    const right = small ? (st === 'C' ? (L ? L[1] : '✓') : st === 'T' ? t('認定') : st === 'IP' ? t('申請中') : `${got} / ${us.length}`) : done ? '✓' : `${got} / ${us.length}`;
    return `<button class="crsrow ${here ? 'cur' : ''} ${small ? 'sm' : ''}" data-crs="${esc(x.sj.id)}">
      <span class="cmain"><span class="ctop"><span class="code">${esc(x.code)}</span>${tag ? `<span class="tag">${esc(tag)}</span>` : ''}${closedTag(x.sj)}${here ? `<span class="tag now">${t('いまの科目')}</span>` : ''}</span>
        <b>${esc(nm(x.sj))}</b>${small ? '' : `<span class="cbar"><i style="width:${us.length ? Math.round(got / us.length * 100) : 0}%"></i></span>`}</span>
      <span class="cnum">${right}</span><span class="gr" aria-hidden="true">›</span></button>`;
  }
  /* 科目のページの学習目標（2026-12-07 学習体験の改善。名門大学のオンライン講座のように、目標ごとのランプをいつも見せる）：
     目標ごとに ランプ（○まだ・✗復習しよう・△もう少し・✓できている）・目標の文・その目標の講の番号・準備度（goalReady と同じ数え方。80 が目安） */
  function cGoals(p, sj) {
    if (!sj.goals || !sj.goals.length) return '';
    const us = sj.units || [], rd = goalReady(p, sj), ST = { ok: ['✓', t('できている')], mid: ['△', t('もう少し')], low: ['✗', t('復習しよう')], new: ['○', t('まだ学んでいない')] };
    // 目標の講がまだ途中なら「学習中 n/m」だけ（点は出さない。まだ学んでいない講で低く見えて、できていないように見えるため）。目標の講をすべて合格したら、準備度の点とランプ
    const cnt = { low: 0, mid0: 0, mid: 0, ok: 0, new: 0 };
    const ol = `<ol class="cgoals">${rd.map(r => { const gu = us.filter(u => sj.goals[r.gi][1].includes(u.id)), nos = gu.map(u => us.indexOf(u) + 1), got = gu.filter(u => passed(p.id, u)).length;
        const st = r.st !== 'new' && got < gu.length ? 'mid0' : r.st, lb = st === 'mid0' ? ['◐', t('学習中')] : ST[st];
        cnt[st]++;
        return `<li class="st-${st}"><span class="gl" role="img" aria-label="${esc(lb[1])}">${lb[0]}</span><span class="gt">${esc(gTxt(r.g))}${nos.length ? `<small>${t('第{0}講', nos.join('・'))}${st === 'mid0' ? ' · ' + t('学習中 {0}/{1}', got, gu.length) : ''}</small>` : ''}</span>${st === 'new' || st === 'mid0' ? '' : `<b>${r.v}</b>`}</li>`; }).join('')}</ol>`;
    const sum = Object.keys(cnt).filter(k => cnt[k]).map(k => `${k === 'mid0' ? t('学習中') : ST[k][1]} ${cnt[k]}`).join('・');
    return `<h2 class="group">${t('学習目標')}</h2>
      <details class="cl cgd"><summary class="cl-r"><span class="n" aria-hidden="true">🎯</span><span class="x">${t('学習目標 {0}つ', rd.length)}<small>${sum}</small></span><span class="v" aria-hidden="true">›</span></summary>
      ${ol}<p class="small cgnote">${t('目標の講がすべてできると点が出ます（クイズと練習テストから。80 が目安）。')}</p></details>`;
  }
  /* 科目のページの「前に学んだ講」（講ごとの免除）：免除になった講の数、うすれた講の確認テスト、全部免除なら期末だけ */
  function exBox(p, sj, ls) {
    const n = ls.length, ex = ls.filter(x => x && x.st === 'ex').length, ck = ls.filter(x => x && x.st === 'chk').length;
    if (!ex && !ck) return '';
    const m = Math.min(ck, CHK_MAX), all = ex === n;
    return `<section class="prebox exbox"><h3>🧭 ${t('前に学んだ講')}</h3>
      ${ex ? `<p>${all ? t(crHold(sj) ? '{0} 講すべて、いまも覚えているので免除です。期末試験だけで合格できます。' : '{0} 講すべて、いまも覚えているので免除です。期末試験だけで単位になります。', n) : t('いまも覚えている {0} 講は免除です（受けなくてよい講）。', ex)}</p>` : ''}
      ${ck ? `<p>${t('前に学んだけれど、うすれてきた講が {0} あります。確認テストで 80% なら免除、とどかなければその講を受けます。', ck)}</p>
        <button class="go ghost" id="cChk">${t('確認テスト（{0} 講・約{1}分）', m, Math.max(3, Math.round(m * CHK_Q * 0.5)))}</button>` : ''}
      <p class="small">${t('覚えている度合いは、問いに最後に答えた日と復習の回数から出しています。期末試験はいつも受けます。')}</p></section>`;
  }
  function courseScreen(id) {
    const p = pack(), x = p && isUni(p) && infoOf(p, id); if (!x) return home();
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('course/' + id);
    edSync(p);   // 版と免除を先にそろえる（合格した講の数が、はじめの1回だけ古く出ないように）
    const sj = x.sj, us = sj.units || [], got = us.filter(u => passed(p.id, u)).length, r = regOf(p), ls = us.map(u => lecSt(p, sj, u));
    const nx = us.find(u => !passed(p.id, u) && unitOpen(u)), aud = ((r.audit || {})[r.term] || []).includes(id);
    const gone = goneFor(p, sj) && !hasCr(p, sj), finTop = !nx && !gone && needFinal(p, sj);   // finTop：講が終わって期末を受ける時は、期末のボタンを上（次の講のボタンの場所）に（2026-12-21）。閉講して、もう単位をとれない：講は見返せるが、次の講・はじめの力チェック・期末は出さない
    const inCur = ((r.terms || {})[r.term] || []).includes(id), canAu = (inCur || aud) && !(r.closed || {})[r.term] && !subjectDone(p, sj);   // 単位／単位外はこのページで（2026-12-06 ひびき「科目選択ページでは選択に集中」）
    const tk = edTook(p, id) || edFor(sj, today().slice(0, 7)), nwEd = edNewest(id), isPre = !!(r.pre || {})[id];   // 新しい版を先に学ぶ（edPreSet、2026-12-19）
    /* 1ページにまとめた形（2026-12-23 ひびき「科目をタップしたら出る詳細ページのUIを改善する案がほしい。新しい版は下に置くとか」→ カード「1ページにまとめる」）：
       上から 次の講 → 講（1行ずつ、最後の行が期末）→ 学習目標（たたむ）→ この科目について（新しい版・単位／単位外・試験で単位・シラバス） */
    const row = (o) => `<li><button class="cl-r ${o.c || ''}" ${o.at || ''}><span class="n" aria-hidden="true">${o.n}</span><span class="x"><span class="rt">${o.x}</span>${o.s ? `<small>${o.s}</small>` : ''}${o.more || ''}</span>${o.v || ''}</button></li>`;
    const go = s => `<span class="v">${s ? s + ' ' : ''}›</span>`;
    const edRow = gone || subjectDone(p, sj) || !(inCur || aud) ? '' : isPre ? row({ n: '✨', x: t('新しい版（{0}）で学んでいます', esc(edName(tk))), s: t('前の版（{0}）にもどす', esc(edName(r.pre[id]))), at: 'id="edBack"', v: go(t('もどす')) })
      : nwEd && nwEd > tk ? row({ n: '✨', x: t('新しい版で学ぶ'), s: `${esc(edName(nwEd))}${uiLang() === 'ja' ? '・' : ' · '}${t('できた講と記録はそのまま。いつでももどせます')}`, at: 'id="edPre"', v: go(t('切りかえ')) }) : '';
    const crRow = canAu ? row({ n: '🎓', x: aud ? t('単位外で受けています') : t('単位の科目として受けています'), s: aud ? t('単位の科目に変えられます') : t(crHold(sj) ? '単位外に変えられます · 単位は準備中' : '単位外に変えられます'), at: `data-crm="${aud ? 'cr' : 'au'}"`, v: go(t('変える')) }) : '';
    const fi = gone || finTop ? null : finInfo(p, sj);
    const preOpen = !gone && preChkOpen(p, sj), preN = preOpen ? finPer(sj) * sj.goals.length : 0;
    app.innerHTML = `<section class="home course">
      <div class="where"><button class="back" id="back">← <span class="ql">${t('もどる')}</span></button><span class="cmeta"><span class="code">${esc(x.code)}</span> · ${t('{0} 単位', sj.credits)}${aud ? ' · ' + t('単位外') : crHold(sj) ? t('（単位は準備中）') : ''}</span></div>
      <h1 class="syt">${esc(nm(sj))}</h1>
      ${endedBox(p, sj)}
      <div class="cprog2"><span class="cseg ${us.length > 20 ? 'many' : ''}" aria-hidden="true">${us.map(u => `<i class="${passed(p.id, u) ? 'on' : ''}"></i>`).join('')}</span><span class="small">${t('できた講 {0} / {1}', got, us.length)}</span></div>
      ${((o) => lateF(p, id) && !subjectDone(p, sj) ? `<p class="small runl">${t('期限を過ぎたので F になりました。次の学期に取り直せます。')}</p>` : !o || !(inCur || aud) || subjectDone(p, sj) || (r.closed || {})[r.term] ? '' : `<p class="small runl"><b>${t('{0}週目', o.w)}</b> / ${o.n} · ${t('15週目は {0} まで', esc(dShort(o.due)))}${aud ? '' : ' · ' + t('期限 {0}', esc(dShort(o.end)))}</p>`)(runOf(r, id))}
      ${nx && !gone ? `<button class="go big" id="cNext">▶ ${t('次の講：{0}', esc(nm(nx)))}</button>` : finTop ? finalBtn(p, sj) : ''}
      ${sj.cram ? `<a class="go ghost cram" href="${esc(sj.cram)}">📝 ${uiLang() === 'ja' ? '試験前のまとめ・模擬テスト' : 'Exam review and practice test (Japanese)'}</a>` : ''}
      ${preOpen ? `<ul class="cl one">${row({ n: '🧭', x: t('はじめの力チェック'), s: t('学ぶ前に {0} 問・約{1}分・成績に入りません', preN, Math.max(3, Math.round(preN / 2))), at: 'id="cPre"', v: go(t('はじめる')) })}</ul>`
        : gainOf(p, sj) ? gainHtml(gainOf(p, sj)) : preOf(p, sj) ? `<p class="small gainl">${t('はじめの力 {0} 点（{1}）。期末のあと、伸びを見せます。', preOf(p, sj).sc, dLong(preOf(p, sj).d))}</p>` : ''}
      ${exBox(p, sj, ls)}
      <h2 class="group">${t('講')}</h2>
      <ul class="cl lecs">${us.map((u, i) => { const open = unitOpen(u), g = S.units[S.lang + '|' + u.id] || 0, L = ls[i], ex = L && L.st === 'ex', ck = L && L.st === 'chk', fx = fixOf(u), ok = (g >= 2 && !ck) || ex, isN = u === nx && !gone;
        const tag = ex ? `<span class="uex">${t('免除')}</span>` : ck ? `<span class="uex ufade">${t('確認で免除')}</span>` : fx ? `<span class="uex ufade">🔁 ${t('あと {0} 問', fx.ks.length)}</span>` : isN ? `<span class="v nxt">${t('次')}</span>` : '';
        return `<li><button class="cl-r ${ok ? 'ok' : ''} ${isN ? 'nx' : ''}" data-u="${u.id}" ${open ? '' : 'disabled'} ${isN ? 'aria-current="step"' : ''}>
          <span class="n" aria-hidden="true">${!open ? '🔒' : ok ? '✓' : i + 1}</span><span class="x"><span class="sr">${t('第 {0} 講', i + 1)}${ok && !ex ? ' ' + t('できた！') : ''} </span>${esc(nm(u))}</span>${tag}</button></li>`; }).join('')}
        ${fi ? row({ n: fi.ok ? '✓' : '📝', x: fi.head, s: fi.sub, more: fi.inc, c: 'fin ' + (fi.ok ? 'ok' : fi.can ? 'can' : ''), at: `data-final="${esc(id)}" ${fi.can ? '' : 'disabled'}`, v: fi.can ? go('') : '' }) : ''}</ul>
      ${fi && !fi.ok && !fi.open && pracOpen(p, sj) ? `<button class="cbeb" data-prep="${esc(id)}">📝 ${t('練習テストと準備チェック（成績に入らない）')}</button>` : ''}
      ${cGoals(p, sj)}
      <h2 class="group">${t('この科目について')}</h2>
      <ul class="cl">${edRow}${crRow}${fi && !fi.open && canCbe(p, sj) ? row({ n: '⏩', x: t('もう知っている？ 試験で単位をとる（1回だけ）'), at: `data-cbe="${esc(id)}"`, v: go('') }) : ''}${row({ n: '📄', x: t('シラバス'), at: `data-syl="${esc(id)}"`, v: go('') })}</ul>
      <p class="small crmsg" id="crMsg" role="status" hidden></p>
    </section>`;
    const $ = k => document.getElementById(k);
    $('back').onclick = home;
    if ($('cNext')) $('cNext').onclick = () => startUnit(nx.id);
    if ($('edPre')) $('edPre').onclick = () => edPreSet(p, id, true);
    if ($('edBack')) $('edBack').onclick = () => edPreSet(p, id, false);
    if ($('cPre')) $('cPre').onclick = () => startPre(id);
    if ($('cChk')) $('cChk').onclick = () => startChk(id);
    app.querySelectorAll('.lecs [data-u]').forEach(b => b.onclick = () => startUnit(b.dataset.u));
    app.querySelectorAll('[data-final]').forEach(b => b.onclick = () => prepScreen(b.dataset.final));
    app.querySelectorAll('[data-prep]').forEach(b => b.onclick = () => prepScreen(b.dataset.prep));
    app.querySelectorAll('[data-syl]').forEach(b => b.onclick = () => syllabus(b.dataset.syl));
    app.querySelectorAll('[data-cbe]').forEach(b => b.onclick = () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); (b.querySelector('.rt') || b).textContent = t('はじめる？ 1回だけ。80 で単位、とどかなければ授業で'); return; } startCbe(b.dataset.cbe); });
    app.querySelectorAll('[data-inc]').forEach(b => b.onclick = e => { e.stopPropagation(); r.inc = r.inc || {}; r.inc[b.dataset.inc] = r.term; regTouch(r); save(); courseScreen(id); });
    app.querySelectorAll('[data-crm]').forEach(b => b.onclick = () => {
      const to = b.dataset.crm; if ((to === 'au') === aud) return;
      const cur = r.terms[r.term] = r.terms[r.term] || [], au = (r.audit = r.audit || {})[r.term] = r.audit[r.term] || [];
      if (to === 'cr') {
        const have = liveIds(p, cur).reduce((n, k) => n + ((infoOf(p, k) || {}).sj || {}).credits || 0, 0);
        if (have + sj.credits > maxCr(p)) { const m = $('crMsg'); m.hidden = false; m.textContent = t('単位は {0} まで。いまは {1} 単位なので、ほかの科目を単位外にしてから。', maxCr(p), have); return; }
        au.splice(au.indexOf(id), 1); cur.push(id);
      } else { cur.splice(cur.indexOf(id), 1); au.push(id); }
      regTouch(r); save(); courseScreen(id);
    });
    if (window.TW_WK) { try { window.TW_WK.course(twApi(), sj, app.querySelector('section.course')); } catch (e) { /* なし */ } }   // 週・章・節（2026-12-23、js/week.js）
    if (window.TW_KNOW) { try { window.TW_KNOW.preBox(twApi(), sj, app.querySelector('section.course')); } catch (e) { /* なし */ } }   // 前提知識（計画 19）
    window.scrollTo(0, 0);
  }
  function uniHome(p, unitCard, nu) {
    const r = regOf(p), ph = phase(p), e = earned(p), aa = degOf(p, 'aa'), ba = degOf(p, 'ba');
    const target = r.deg && r.deg.aa || (r.xfer && r.xfer.entry) ? ba : aa, cur = r.closed[r.term] ? [] : (r.terms[r.term] || []);
    let h = '';
    if (SHOW_MORE && p.promise && e.total === 0) h += `<p class="promise">${esc(nm(p, 'promise'))}</p>`;
    if (ph === 'ext') h += `<p class="can">${t('準学士まで、あと少し。足りない分野の科目を申請しましょう。')}</p>`;
    if (ph === 'xfer') {
      const x = r.xfer || {};
      h += `<div class="enroll xfer"><p><b>${t('🎓 準学士を取得しました。')}</b>${t('3年（学士の課程）へは、編入学テストに合格すると進めます。')}</p>
        ${x.skills ? `<p class="small">${t('前回の結果')}</p>${skillTable(x.skills)}` : ''}
        ${xferReady(p) ? `<button class="mode testb" id="xferB"><b>${t('編入学テスト（約6分）')}</b><span>${t('B1〜B2 から18問。全体 80% と、語彙・文・読む・聞くがそれぞれ 60% 以上で合格')}</span></button>`
          : `<p class="can">${t('次に受けられるのは {0} から。それまでは「復習」に入った弱いところを練習しましょう。', shiftDay(x.last, XFER_WAIT))}</p>`}
        <p class="small">${t('落ちても準学士はそのまま。科目は単位外で受けられます。')}</p></div>`;
    }
    const aud = r.closed[r.term] ? [] : ((r.audit || {})[r.term] || []).filter(id => !subjectDone(p, infoOf(p, id).sj));
    const incs = Object.keys(r.inc || {}).filter(id => r.inc[id] < r.term && !subjectDone(p, infoOf(p, id).sj));
    if (incs.length) h += `<h2 class="group">${t('未完了（I）の科目')}</h2>` + incs.map(id => crsRow(p, infoOf(p, id), nu, 'I')).join('');
    if (cur.length) {
      h += `<h2 class="group">${t('今学期の科目')} <span class="cr">${t('{0} 単位', cur.reduce((a, id) => a + infoOf(p, id).sj.credits, 0))}</span></h2>`
        + cur.map(id => crsRow(p, infoOf(p, id), nu)).join('')
        + aud.map(id => crsRow(p, infoOf(p, id), nu, t('単位外'))).join('')
        + `<button class="addcrs" id="toReg2">＋ ${t('科目を追加・変更')}</button>`;
    }
    const cs = curSem(p);
    h += `<details class="catalog" ${cur.length ? '' : 'open'}><summary><b>${t('すべての科目')}</b></summary>
      ${(langDept(p) ? LVS.map(v => [v, x => x.lv === v, '', v === ((curriculum(p).find(l => semNo(l) === cs) || {}).cefr || 'C1')]) : [1, 2, 3, 4].map(y => [y, x => yearOf(x.l) === y, '', y === Math.ceil(cs / 2)])).map(([v, inG, , here]) => { const xs = sjInfo(p).filter(x => inG(x) && !hideSj(p, x.sj)); if (!xs.length) return ''; const ls = [...new Set(xs.map(x => x.l))], l0 = ls.find(l => l.life || l.can) || ls[0], lang = langDept(p), head = lang ? yrsOf(xs) + ' · ' + t('レベル {0}', esc(v)) : t('{0}年の科目', v);
        const tot = xs.filter(x => !x.sj.soon).reduce((a, x) => a + x.sj.credits, 0), got = xs.filter(x => !x.sj.soon && crCnt(p, x.sj)).reduce((a, x) => a + x.sj.credits, 0);
        return `<details class="level ${here ? 'rec' : ''}" data-lv="${esc(String(v))}" ${here && !cur.length ? 'open' : ''}>
        <summary><b>${head}</b>${here ? `<span class="goal">${t(lang ? 'いまのレベル' : 'いまの学年')}</span>` : ''}${tot ? `<span class="cr">${t('{0}/{1} 単位', got, tot)}</span>` : ''}</summary>
        ${l0.life ? `<p class="life">${t('🎓 修了すると：')}<b>${esc(nm(l0, 'life'))}</b></p>` : ''}
        ${l0.can ? `<p class="can">${t('できること：')}${esc(nm(l0, 'can'))}</p>` : ''}
        ${lang ? candoHtml(p, v, t('{0} でできること', esc(v))) : ''}
        ${xs.filter(x => !x.sj.soon).map(x => crsRow(p, x, nu, '', true)).join('')}
        ${soonLine(xs.filter(x => x.sj.soon).map(x => x.sj))}
      </details>`; }).join('')}</details>` + fieldMap(p);
    return h;
  }
  /* 学問の地図（2026-12-04 ひびき「学問に種類をつけて…段階をレベル分けして見やすく最初から勉強できるように」「応用は扱わない。最初から中級まで」）。
     種類ごとに 入門 → 基礎 → 中級（英語の科目だけ「その先」＝C1）。押すとシラバス。単位のない最初の科目に「ここから」 */
  const STAGES = ['入門', '基礎', '中級', 'その先'];
  const stageOf = x => x.sj.stage || ({ A1: 1, A2: 1, B1: 2, B2: 3 }[x.lv] || 4);
  function fieldMap(p) {
    if (!p.fields) return '';
    return `<details class="catalog fields"><summary><b>${t('学問の地図')}</b><small>${t('種類ごとに 入門 → 基礎 → 中級。上から順に進めば、最初から学べます')}</small></summary>` + p.fields.map(f => {
      const xs = f.ids.map(id => infoOf(p, id)).filter(x => x && !hideSj(p, x.sj)).sort((a, b) => stageOf(a) - stageOf(b) || f.ids.indexOf(a.sj.id) - f.ids.indexOf(b.sj.id));
      const live = xs.filter(x => !x.sj.soon), got = live.filter(x => hasCr(p, x.sj)).length, here = live.find(x => !hasCr(p, x.sj));
      const rows = [1, 2, 3, 4].map(k => { const ys = xs.filter(x => stageOf(x) === k); if (!ys.length) return '';
        return `<li class="stg s${k}"><span class="stn">${k} · ${t(STAGES[k - 1])}</span>${ys.map(x => { const st = sjState(p, x.sj), done = hasCr(p, x.sj);
          const tag = done ? '✓' : st === 'IP' ? t('申請中') : x === here ? t('ここから') : x.sj.soon ? t('準備中') : '';
          return `<button class="fc${done ? ' done' : ''}${x.sj.soon ? ' soon' : ''}${x === here ? ' here' : ''}" ${x.sj.soon ? 'disabled' : `data-syl="${esc(x.sj.id)}"`}><span class="code">${esc(x.code)}</span><span class="fn">${esc(nm(x.sj))}</span>${tag ? `<i>${tag}</i>` : ''}</button>`; }).join('')}</li>`; }).join('');
      return `<details class="field"><summary><span class="fi">${esc(f.icon)}</span><b>${esc(nm(f))}</b><span class="cr">${got} / ${live.length}</span></summary><ol class="path">${rows}</ol></details>`;
    }).join('') + `</details>`;
  }
  function bindUni(p) {
    const $ = id => document.getElementById(id);
    if ($('toReg')) $('toReg').onclick = regScreen;
    if ($('toReg2')) $('toReg2').onclick = regScreen;
    if ($('xferB')) $('xferB').onclick = startXfer;
  }
  /* ---------- My Campus（大学のホーム）：毎週同じ形。大きなボタンは1つ（次の授業）。2026-12-02 企画書どおり ----------
     上から：学生証の帯 → 次の授業 → 今週の3つ（復習・授業の日・ストーリー）→ ストーリーの続き。右（PC）に今学期の科目。
     数日休んだら「おかえり」の軽いモード（今週は復習だけ、1日1回でOK）。責める言葉は出さない。 */
  const WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const wdName = d => (uiLang() === 'ja' ? WD : WD_EN)[d];
  const CUES = ['朝起きたら', '電車に乗ったら', '昼休みに', '夜ごはんのあと', '寝る前に'];
  const planText = pl => pl ? (pl.cue ? t(pl.cue) + ' · ' : '') + (pl.fixed && pl.time ? pl.time + ' · ' : '') + t('{0} 分', pl.min) : '';
  // 時間割：申請した科目を、学ぶ曜日に順にわりあてる（時間はなし。その日のうちならいつでも）
  function timetable(p, r) {
    const ds = [1, 2, 3, 4, 5, 6, 0].filter(d => r.plan && r.plan.days.includes(d)), cur = r.closed[r.term] ? [] : (r.terms[r.term] || []), o = {};
    if (!ds.length) return o;
    cur.forEach((id, i) => { const d = ds[i % ds.length]; (o[d] = o[d] || []).push(id); });
    return o;
  }
  // カレンダーに入れる（.ics）：学期の初日と最終日。時間を決めた人は、学ぶ曜日の授業も毎週の予定として
  function icsFile(p, r) {
    const d = (r.dates || {})[r.term]; if (!d) return '';
    const ymd = x => x.replace(/-/g, ''), now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', uid = (r.student ? r.student.id : 'tu') + '-' + r.term;
    const ev = [];
    const day = (dt, title, k) => ev.push(['BEGIN:VEVENT', `UID:${uid}-${k}@towana`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${ymd(dt)}`, `DTEND;VALUE=DATE:${ymd(shiftDay(dt, 1))}`, `SUMMARY:${title}`, 'END:VEVENT'].join('\r\n'));
    const live = (r.terms[r.term] || []).filter(id => liveNow(p, id)).map(id => ({ c: infoOf(p, id).code, id, o: runOf(r, id) })).filter(x => x.o), last = live.reduce((a, x) => x.o.due > a ? x.o.due : a, '') || d.e;
    day(d.s, 'Genrai Academy: term starts', 's'); live.forEach(x => { day(x.o.due, `Genrai Academy: ${x.c} week 15 ends`, 'w15-' + x.id); day(x.o.end, `Genrai Academy: ${x.c} deadline`, 'due-' + x.id); });   // 期限は科目ごと（2026-12-30）
    const pl = r.plan, tt = timetable(p, r);
    if (pl && pl.fixed && pl.time) pl.days.forEach(wd => {
      let first = d.s; for (let k = 0; k < 7; k++) { const [y, m, x] = first.split('-').map(Number); if (new Date(y, m - 1, x).getDay() === wd) break; first = shiftDay(first, 1); }
      const hm = pl.time.replace(':', ''), codes = (tt[wd] || []).map(id => infoOf(p, id).code).join(', ');
      ev.push(['BEGIN:VEVENT', `UID:${uid}-w${wd}@towana`, `DTSTAMP:${now}`, `DTSTART:${ymd(first)}T${hm}00`, `DURATION:PT${pl.min}M`, `RRULE:FREQ=WEEKLY;UNTIL=${ymd(last)}T235959`, `SUMMARY:English class${codes ? ': ' + codes : ''}`, 'URL:https://towananika.github.io/lang/', 'END:VEVENT'].join('\r\n'));
    });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Genrai Academy//Lang//EN', 'CALSCALE:GREGORIAN'].concat(ev, ['END:VCALENDAR']).join('\r\n');
  }
  function saveIcs(p, r) {
    const s2 = icsFile(p, r); if (!s2) return;
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s2], { type: 'text/calendar' })); a.download = 'towana-term.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); } catch (e) { /* なし */ }
  }
  /* 出席（2026-12-03 ひびき「勉強は毎日、少しずつ積み重ねる」）：連続記録ではなく、アメリカの授業のように週ごとの出席。
     週（月〜日）に学んだ日数を、週の予定の日数まで数える。終わった週だけ。学期に2週は「やむを得ない欠席」として、低い週から外す。
     成績（GPA）には入れない（GPA は英語の力だけを表す）。根拠：分散学習（Cepeda ほか 2006）、習慣は1日休んでもこわれない（Lally ほか 2010） */
  const EXCUSED = 2;
  function attendance(p, n, upto) {
    const r = regOf(p), d = (r.dates || {})[n]; if (!d) return null;
    const plan = (r.plan && r.plan.days.length) || 3, set = new Set(S.days || []), end = upto || today(), weeks = [];
    for (let s = weekStart(d.s); s <= d.e && shiftDay(s, 6) < end; s = shiftDay(s, 7)) { let c = 0; for (let k = 0; k < 7; k++) if (set.has(shiftDay(s, k))) c++; weeks.push(Math.min(c, plan)); }
    if (!weeks.length) return null;
    const low = weeks.slice().sort((a, b) => a - b), ex = Math.min(EXCUSED, low.filter(x => x < plan).length), kept = low.slice(ex);
    return { pct: kept.length ? Math.round(kept.reduce((a, b) => a + b, 0) / (kept.length * plan) * 100) : 100, weeks: weeks.length, ex, plan };
  }
  const attWhy = () => `<details class="attwhy"><summary>${t('なぜ毎日少しずつ？')}</summary><p class="small">${t('同じ時間なら、まとめて1回より、間をあけて何回かに分けたほうが長く覚えています（Cepeda ほか 2006）。習慣は毎日のくり返しでできますが、1日休んでもこわれません（Lally ほか 2010）。だから連続記録ではなく、週ごとの出席にしています。')}</p><p class="small">${t('出席：週の予定の日数まで、学んだ日を数えます（どの曜日でも）。学期に2週は、やむを得ない欠席として数えません。出席は成績表に出ますが、GPA には入りません。')}</p></details>`;
  // おかえりモード：前に学んだ日から3日以上あいたら。3日学ぶか、7日たつと終わる
  function lightOn(p) {
    const r = regOf(p), ds = S.days || [], prev = ds.filter(d => d < today()).sort().pop();
    if (prev && !ds.includes(today()) && dayDiff(prev, today()) >= 3 && !(r.light && r.light.from === today())) r.light = { from: today() };
    if (!r.light) return false;
    if (ds.filter(d => d >= r.light.from).length >= 3 || dayDiff(r.light.from, today()) >= 7) { delete r.light; return false; }
    return true;
  }
  // ストーリー：最後に見た話の「続きが気になる1行」と、次の話まであと何回か。今学期の科目の話を先に
  function storyInfo(p) {
    const r = regOf(p), mine = new Set((r.terms[r.term] || []).flatMap(id => infoOf(p, id).sj.units.map(u => u.id)));
    const st = allUnits(p).filter(u => u.kind === 'story');
    if (!st.length) return null;
    const last = st.filter(u => (S.units[p.id + '|' + u.id] || 0) > 0).pop() || null;
    const todo = st.filter(u => !passed(p.id, u)), nx = todo.find(u => mine.has(u.id)) || todo[0] || null;
    let left = 0;
    if (nx) { const sj = subjectOf(p, nx); left = sj.units.slice(0, sj.units.indexOf(nx)).filter(u => !passed(p.id, u)).length; }
    return { last, nx, left, open: nx && unitOpen(nx) };
  }
  /* 今週やること（2026-12-30）：週の数字は科目ごとにちがうので、ホームでは今週の分を1つに合わせて出す。
     want＝その科目の今週の日曜までの講、left＝のこり、late＝先週までの分ののこり（遅れても受けられる）。余裕の週は、のこりを期限までの週で等分、did＝今週合格した講。15週目からは期末も1つと数える */
  function weekTodo(p, r) {
    const n = r.term, ws = weekStart(today()), o = { left: 0, late: 0, did: 0, fin: 0, by: {} };
    if ((r.closed || {})[n]) return o;
    [...new Set(((r.terms || {})[n] || []).concat((r.audit || {})[n] || []))].forEach(id => {
      const w = runOf(r, id), x = infoOf(p, id); if (!w || !x || finished(p, id)) return;
      const us = x.sj.units || [], got = us.filter(u => passed(p.id, u)).length, did = us.filter(u => passed(p.id, u) && ((S.passOn || {})[p.id + '|' + u.id] || '') >= ws).length,
        wl = Math.max(1, Math.ceil((dayDiff(ws, w.end) + 1) / 7)), left = w.spare ? Math.max(0, Math.ceil((us.length - got + did) / wl) - did) : Math.max(0, runTo(us.length, w.w) - got), fin = w.w >= RUN_W && needFinal(p, x.sj) ? 1 : 0;
      o.by[id] = { w, left, fin }; o.left += left; o.fin += fin; o.did += did; if (!w.spare) o.late += Math.max(0, runTo(us.length, w.w - 1) - got);
    });
    return o;
  }
  // 次の授業の「つかみ」：好奇心があると覚えやすい（Gruber et al. 2014）。授業の hook、なければ本文の最初の問いかけ
  const WHENS = ['Morning', 'Lunch', 'Evening', 'Night'];
  /* 授業の時間の目安：読む量（学ぶ読み方で 日本語 300字/分・英語 150語/分）＋ 問い1つ約1分。5分きざみ
     読む量は本文と、この講の答え・まとめ・予想・ためす（LA_FMT）。1講の量の基準（2026-12-10、約10分）と同じ数え方 */
  const fmtLen = (u, ja) => { const f = (window.LA_FMT || {})[u.id]; if (!f) return 0; const v = ja ? [f.bj, f.sj, f.prej, f.trj, f.nowj] : [f.b, f.s, f.pre, f.tr, f.now];
    const txt = v.flat(3).filter(x => typeof x === 'string').join(' '); return ja ? txt.replace(/\s/g, '').length : txt.split(/\s+/).filter(Boolean).length; };
  const uMin = u => { if (!u || u.kind !== 'read' || u.lines) return 5; const J = jaU(u.id), mo = (J ? J.m : u.more) || [];
    const len = (J ? String(J.x || '').length + mo.reduce((a, x) => a + x[1].length, 0) : String(u.text || '').split(/\s+/).length + mo.reduce((a, x) => a + x[1].split(/\s+/).length, 0)) + fmtLen(u, !!J);
    return Math.max(5, Math.round((len / (J ? 300 : 150) + (u.qs || []).length + (window.TW_CH ? window.TW_CH.min(u, !!J) : 0)) / 5) * 5); };
  const hookOf = u => { const jx = u && jaU(u.id); if (jx) { if (jx.h) return jx.h; const m = String(jx.x || '').match(/^[^。！？]{4,80}？/); return m ? m[0] : ''; } if (!u || uiLang() === 'ja') return ''; if (u.hook) return u.hook; const m = typeof u.text === 'string' && u.text.match(/^[^.!?]{8,140}\?/); return m ? m[0] : ''; };
  /* ホームの改善（2026-12-05 ひびき「学生のホーム画面を改善したい。提案を3つ」→「いいね」で3つとも採用）
     1. 次の1つだけを大きなボタンで（約5分・その日の話のつかみ）。今日の復習がある日は、大きなボタンはいつも次の授業。
     2. 今日の復習：忘れかけたもの（復習の日が来たもの）から3問を、ホームでそのまま。まちがえたら「なぜ」を一言（語の意味・ルール・本文のその文）。
        記録は授業の復習と同じ（record）。教養などの学科は本文の問いから出す。点や XP はつけない。
     3. 成果は連続日数ではなく「今週できるようになったこと」を1行（科目の目標で、今週そろったもの。なければ今週合格した講）。
        ランダム勉強で「伸ばす（Grow it）」に入った分野があれば、おすすめ科目を1つ（いまの学科の開いている科目を先に、なければほかの学科） */
  const TRV_N = 3;
  const trvItems = p => { const h = window.TW_RT ? window.TW_RT.held(twApi()) : new Set(), r = itemsOf(p).filter(it => isDue(it) && !h.has(it.k) && (it.kind !== 'c' || !langDept(p)))
    .sort((a, b) => b.star - a.star || stat(a).box - stat(b).box || stat(b).w - stat(a).w); if (window.TW_RT) window.TW_RT.pre(twApi(), r); return r; };   // 解き直しを待っている問いは出さない（js/retry.js）
  function trvQ(it) {
    const v = window.TW_RT && stat(it).box % 2 ? window.TW_RT.variant(twApi(), it) : null;   // 同じ中身の別の問いがあれば、もとの問いと交互に（2026-12-17）
    for (let i = 0; i < 4; i++) {
      let q = null; try { q = makeQ(v || it); } catch (e) { q = null; }
      if (q && q.opts && q.opts.length >= 2 && !q.chips && !q.auto && q.type !== 'speak' && q.prompt !== '🔊') return q;
    }
    return null;
  }
  function trvInit(p) {
    const k0 = p.id + '|' + today();
    if (S.trv && S.trv.d === k0) return S.trv;
    const ks = []; for (const it of trvItems(p).slice(0, 20)) { if (ks.length >= TRV_N) break; if (trvQ(it)) ks.push(it.k); }
    S.trv = { d: k0, ks, i: 0, ok: 0 }; return S.trv;
  }
  // 本文の問いの「なぜ」：答えにいちばん近い本文の1文
  function evidence(it, ans) {
    const jx = jaU(it.unit), u = (unitById(it.unit) || {}).u || {}, mo = (jx ? jx.m : u.more) || [], txt = (jx ? jx.x : String(u.text || '')) + mo.map(x => (jx ? '' : ' ') + x[1]).join('');
    const ss = txt.split(jx ? /(?<=[。！？])/ : /(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean);
    const words = x => new Set(String(x).toLowerCase().match(jx ? /[\p{L}\p{N}]{2}/gu : /[a-z0-9]{3,}/g) || []);
    const aw = words(ans); let best = '', bs = 0;
    ss.forEach(x => { const w = words(x); let n = 0; aw.forEach(a => { if (w.has(a)) n++; }); if (n > bs) { bs = n; best = x; } });
    return bs ? best : '';
  }
  // 今日の復習の答え合わせ：授業の問題と同じ形（2026-12-05 ひびき「UIがちょっと違う」）。帯は画面に重ねず、カードの中に出す
  function trvWhy(q) {
    const it = q.it;
    if (it.kind === 'c') { const ev = evidence(it, q.answer); return `<b>${esc(q.answer)}</b>${ev ? `<br>${t('本文：')}“${esc(ev)}”` : ''}`; }
    return detailOf(q);
  }
  function trvHtml(p) {
    const v = trvInit(p); if (!v.ks.length) return '';
    if (v.i >= v.ks.length) return `<div class="trv done" id="trv"><p class="k">🔁 ${t('今日の復習')}</p><p>✓ ${t('{0} / {1} 問 正解。また明日。', v.ok, v.ks.length)}</p></div>`;
    const it = itemsOf(p).find(x => x.k === v.ks[v.i]), q = it && trvQ(it);
    if (!q) { v.i++; save(); return trvHtml(p); }
    trvHtml.q = q;
    return `<div class="trv" id="trv"><p class="k">🔁 ${t('今日の復習')} · ${v.i + 1} / ${v.ks.length}</p>
      <p class="small">${esc(q.label || '')}</p><p class="tq">${esc(q.prompt)}</p>${q.sub ? `<p class="small">${esc(q.sub)}</p>` : ''}
      <div class="opts one">${q.opts.map((o, i) => `<button class="opt" data-ti="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div><div id="trvFb"></div></div>`;
  }
  function bindTrv(p) {
    const box = document.getElementById('trv'); if (!box) return;
    box.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => {
      const q = trvHtml.q, v = S.trv, ok = q.opts[+b.dataset.ti] === q.answer;
      try { ok ? sfx.good(1) : sfx.bad(); } catch (e) { /* なし */ }
      record(q.it, ok); missNote(q, ok, b); gtAdd(q, ok ? 'c' : 'w'); if (ok) v.ok++; v.i++; save();
      box.querySelectorAll('[data-ti]').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.ti] === q.answer) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      const fb = document.getElementById('trvFb'); fb.className = 'tfb ' + (ok ? 'ok' : 'ng');
      fb.innerHTML = `<p class="verdict">${ok ? t(pick(['正解！', 'いいね！'])) : t('おしい。正しくは')}</p>
        ${ok && q.it.kind === 'c' ? '' : `<p class="detail">${trvWhy(q)}</p>`}<button class="go" id="trvNx">${v.i < v.ks.length ? t('つぎへ') : t('おわり')}</button>`;
      const nx = document.getElementById('trvNx'), go = () => { box.outerHTML = trvHtml(p); bindTrv(p); }; nx.focus({ preventScroll: true });
      nx.onclick = go;
    });
  }
  /* 今日の復習は別のページ（2026-12-05 ひびき「学習ページで今日の復習は他のページにして」）：learn/#review。
     今日のタブには出さない。プロフィールのメニュー「今日の復習」から開く。3問のあと、まだ復習がある時は「もっと復習する」 */
  /* 学習ページの「今日の復習」の1行（2026-12-21 ひびき「学習ページの構成やUIを改善してほしい。健康かつ学習効率で研究で立証されたものをてきよう」）：
     思い出す練習と間をあけた復習は、学び方の中でいちばん効果が確かめられている（Dunlosky ほか 2013 の10の学び方で「効果が高い」はこの2つだけ）。
     復習は今までどおり別のページ（#review）。科目の棚の上に、復習があるときだけ1行の入口を出す（ないときは何も出さない）。
     夜（23時〜4時）は、新しい講より眠ることをすすめる1行を同じ場所に（眠りが記憶を整理する：Diekelmann & Born 2010）。マイページの「夜は寝ることをすすめる」でオフ */
  // マイ学習のいちばん上：次にすることを1つだけ（2026-12-23）。まちがい直しが残っている講は、残りの問いから
  function contCard(p) {
    const u = contUnit(p); if (!u) return '';
    const x = (S.units[p.id + '|' + u.id] || 0) === 1 ? fixOf(u) : null;
    return `<button class="contc" data-tu="${esc(u.id)}"><span class="cct"><span class="small">${t('つづきから')} · ${esc(unitWhere(u))}</span><b>${esc(nm(u))}</b></span><span class="ccgo">${x ? '↻ ' + t('あと {0} 問', x.ks.length) : '▶ ' + t('はじめる')}</span></button>`;
  }
  function revLine(p) {
    const h = new Date().getHours(), night = helpOn('night') && (h >= 23 || h < 4);
    const n = (v => v.ks.length - Math.min(v.i, v.ks.length))(trvInit(p)) || Math.min(reviewList().length, ROUND);
    return `${night ? `<p class="nightl">🌙 ${t('もう遅い時間です。新しい講は明日にして、眠りましょう。眠っている間に、今日学んだことが記憶に整理されます。')}</p>` : ''}
      ${n ? `<button class="revl" id="toRev"><span class="revk">🔁 ${t('今日の復習')}</span><b>${t('{0} 問', n)}</b><span class="small">${t('忘れかけたものから · 点はつかない')}</span><span class="revgo" aria-hidden="true">›</span></button>` : ''}`;
  }
  function reviewPage() {
    clearInterval(timer); R = null; view = 'home'; focus(false); setHash('review'); paintHead();
    const p = pack(), rv = reviewList(), v = trvInit(p);
    app.innerHTML = `<section class="home revpage"><p class="small">${t('忘れかけたものから3問。点数はつきません。')}</p>
      ${v.ks.length ? trvHtml(p) : `<div class="trv done"><p>✓ ${t('今日の復習はありません。また明日。')}</p></div>`}
      ${rv.length ? `<p><button class="go ghost" id="rvMore">${t('もっと復習する（{0}問）', Math.min(rv.length, ROUND))}</button></p>` : ''}
      <p><button class="link" id="rvHome">← ${t('今日')}</button></p></section>`;
    bindTrv(p);
    const m = document.getElementById('rvMore'); if (m) m.onclick = startReview;
    document.getElementById('rvHome').onclick = home;
  }
  /* 知識マップ（2026-12-06 ひびき「自分の勉強した知識をマインドマップのように広げられるページがあるといいかも。これはテストとして」）：お試し。
     まん中に1つ、まわりにその子。押すとそれがまん中になって広がる。わたし → 科目（合格した講がある科目）→ 合格した講 → その講の大事な語（LA_FMT の k / kj）→ 同じ語が出てくるほかの講（科目をこえてつながる）。
     言葉は名前だけ。講がまん中の時だけ「授業を開く」。場所は #map/<種類>:<id> */
  function mapData(p) {
    const ja = uiLang() === 'ja', F = window.LA_FMT || {}, crs = [], terms = new Map();
    sjInfo(p).forEach(x => {
      const us = (x.sj.units || []).map((u, i) => ({ u, i })).filter(o => passed(p.id, o.u)); if (!us.length) return;
      const c = { id: x.sj.id, code: x.code, name: nm(x.sj), n: (x.sj.units || []).length, us: [] };
      us.forEach(({ u, i }) => {
        const f = F[u.id] || {}, ks = ((ja && jaU(u.id) ? f.kj : f.k) || []).slice(0, 4);
        const J = ja && jaU(u.id), tx = (J ? [J.x].concat((J.m || []).map(m => m[1])) : [u.text || ''].concat((u.more || []).map(m => m[1]))).join(' ').toLowerCase();
        const L = { id: u.id, no: i + 1, name: nm(u), c, ks, tx };
        ks.forEach(k => { const key = k.toLowerCase(); if (!terms.has(key)) terms.set(key, { k, ls: [] }); terms.get(key).ls.push(L); });
        c.us.push(L);
      });
      crs.push(c);
    });
    // 語が出てくる講：大事な語にしている講と、本文にその語がある講（科目をこえてつながる）
    const all = crs.flatMap(c => c.us), where = k => { const key = k.toLowerCase(); return all.filter(L => L.ks.some(x => x.toLowerCase() === key) || L.tx.includes(key)); };
    return { crs, terms, where };
  }
  // 入口は外した（2026-12-06 ひびき「知識マップを非表示」）。コードと #map の道は残す
  function mapPage(at) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), D = mapData(p), FL = c => (FLD[String(c.code).split(' ')[0]] || ['📘'])[0];
    const node = a => {
      const a0 = String(a || ''), ix = a0.indexOf(':'), ty = a0.slice(0, ix), id = a0.slice(ix + 1);
      const c = ty === 'c' && D.crs.find(x => x.id === id);
      if (c) return { k: 'c:' + c.id, ic: FL(c), t: c.code, s: c.name, up: '', kids: c.us.map(L => ({ k: 'l:' + L.id, ic: L.no, t: t('第{0}講', L.no), s: L.name })) };
      const L = ty === 'l' && D.crs.flatMap(x => x.us).find(x => x.id === id);
      if (L) return { k: 'l:' + L.id, ic: L.no, t: L.c.code + ' ' + t('第{0}講', L.no), s: L.name, up: 'c:' + L.c.id, open: L.id, kids: L.ks.map(k => { const n2 = D.where(k).length; return { k: 't:' + k, ic: n2 > 1 ? '🔗' : '•', t: k, s: n2 > 1 ? t('{0} 講に出てくる', n2) : '' }; }) };
      const tm = ty === 't' && D.terms.get(String(id).toLowerCase());
      if (tm) return { k: 't:' + tm.k, ic: '💡', t: tm.k, s: '', up: 'l:' + tm.ls[0].id, kids: D.where(tm.k).slice(0, 12).map(L => ({ k: 'l:' + L.id, ic: FL(L.c), t: L.c.code, t2: t('第{0}講', L.no), s: L.name })) };
      return { k: '', ic: '🌱', t: t('わたし'), s: t('{0} 科目 · {1} 講', D.crs.length, D.crs.reduce((a, c) => a + c.us.length, 0)), up: null, kids: D.crs.map(c => ({ k: 'c:' + c.id, ic: FL(c), t: c.code, s: c.us.length + ' / ' + c.n })) };
    };
    const trail = [];   // たどってきた道（もどるで1つ前へ）
    const draw = (a, back) => {
      const n = node(a), W = 420, H = 380, cx = W / 2, cy = H / 2, m = n.kids.length, r = m <= 4 ? 112 : m <= 8 ? 124 : 136;
      setHash('map' + (n.k ? '/' + n.k : '')); paintName();
      const pos = n.kids.map((k, i) => { const th = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, m); return [cx + r * Math.cos(th), cy + r * Math.sin(th)]; });
      const lab = s => { const x = String(s), lim = /[\u3000-\u9fff]/.test(x) ? 9 : 16; return esc(x.length > lim ? x.slice(0, lim - 1) + '…' : x); };
      app.innerHTML = `<section class="home mappage">
        ${n.up != null || trail.length ? `<p class="mapup"><button class="link" id="mapUp">← ${t('もどる')}</button></p>` : ''}
        ${D.crs.length ? `<div class="mapbox"><svg viewBox="0 0 ${W} ${H}" class="mapsvg" role="img" aria-label="${esc(t('知識マップ'))}">
          ${pos.map(([x, y]) => `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`).join('')}
          <g class="mn c0"><circle cx="${cx}" cy="${cy}" r="34"/><text x="${cx}" y="${cy + 6}" class="ic">${esc(n.ic)}</text></g>
          ${n.kids.map((k, i) => { const [x, y] = pos[i]; return `<g class="mn" data-mk="${esc(k.k)}" tabindex="0" role="button" aria-label="${esc(k.t + ' ' + k.s)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20"/><text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" class="ic">${esc(k.ic)}</text><text x="${x.toFixed(1)}" y="${(y + 36).toFixed(1)}" class="lb">${lab(k.t)}</text>${k.t2 ? `<text x="${x.toFixed(1)}" y="${(y + 51).toFixed(1)}" class="lb">${lab(k.t2)}</text>` : ''}</g>`; }).join('')}
        </svg></div>
        <div class="mapme"><b>${esc(n.t)}</b>${n.s ? `<span>${esc(n.s)}</span>` : ''}</div>
        ${n.open ? `<p class="mapgo"><button class="go" id="mapOpen">▶ ${t('授業を開く')}</button></p>` : ''}`
        : `<div class="trv done"><p>${t('講ができると、ここに知識が広がります。')}</p></div>`}
      </section>`;
      const go = k => { trail.push(n.k); draw(k); };
      app.querySelectorAll('[data-mk]').forEach(g => { g.onclick = () => go(g.dataset.mk); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(g.dataset.mk); } }; });
      const up = document.getElementById('mapUp'); if (up) up.onclick = () => draw(trail.length ? trail.pop() : n.up, true);
      const op = document.getElementById('mapOpen'); if (op) op.onclick = () => startUnit(n.open);
      window.scrollTo(0, 0);
    };
    draw(at && at !== 'undefined' ? decodeURIComponent(curHash().split('/').slice(1).join('/')) : '');
  }
  // 今週できるようになったこと（1行）
  function weekWin(p) {
    const ws = weekStart(today()), po = S.passOn || {}, wk = id => (po[p.id + '|' + id] || '') >= ws, ok = id => (S.units[p.id + '|' + id] || 0) >= 2;
    const goals = [], units = [];
    sjInfo(p).forEach(x => {
      (x.sj.goals || []).forEach(g => { const ids = g[1] || []; if (ids.length && ids.every(ok) && ids.some(wk)) goals.push(gTxt(g[0])); });
      (x.sj.units || []).forEach(u => { if (wk(u.id)) units.push(nm(u)); });
    });
    const list = goals.length ? goals : units; if (!list.length) return '';
    return `<p class="win">🌟 <b>${goals.length ? t('今週できるようになったこと：') : t('今週できた講：')}</b> ${list.slice(0, 2).map(esc).join(t('・'))}${list.length > 2 ? ' ' + t('ほか {0}', list.length - 2) : ''}</p>`;
  }
  // 伸ばす分野のおすすめ科目（ランダム勉強から）
  const REC_F = { love: ['psy101', 'hum130', 'lvus', 'b2d'], family: ['hum130', 'psy101', 'lvus'], friends: ['psy101', 'hum130', 'b2d'], pets: ['sci', 'sci101', 'his101'],
    sports: ['hlt', 'psy', 'lhl'], talk: ['b2d', 'c1d', 'brc', 'psy101', 'lin110'], modern: ['b2n', 'hum120', 'eco101', 'lvus'], travel: ['lvus', 'a2r', 'usu', 'his101'],
    science: ['sci', 'sci101', 'his101'], mind: ['psy', 'psy101', 'eco120', 'lhl'], money: ['b2v', 'eco101', 'eco120', 'eco130', 'eco210', 'eco220', 'eco310', 'b2n'], arts: ['art', 'ftv', 'stb', 'lin110'], food: ['a2life', 'hlt', 'sci101'] };
  const likeMap = () => { const m = new Map(); if (RND) randProfile().xs.filter(x => x.box === 'grow' || x.box === 'nurture').sort((a, b) => b.int - a.int).forEach(x => (REC_F[x.f] || []).forEach(id => { if (!m.has(id)) m.set(id, rfName(x.f).replace(/^\S+\s/, '')); })); return m; };   // 科目 → 「面白い」と答えた分野
  function growRec(p) {
    if (!RND) return null;
    const grow = randProfile().xs.filter(x => x.box === 'grow').sort((a, b) => b.int - a.int);
    const openIn = (pk, id) => { const pp = PACKS[pk]; if (!pp || !isUni(pp)) return null; const x = sjInfo(pp).find(y => y.sj.id === id && !notReady(y.sj) && !y.sj.xl && !endedNow(y.sj)); return x && !subjectDone(pp, x.sj) ? x : null; };
    for (const g of grow) for (const id of REC_F[g.f] || []) { const x = openIn(p.id, id); if (x) return { f: g.f, x, pk: p.id }; }
    for (const g of grow) for (const id of REC_F[g.f] || []) for (const pk of ['en'].concat(CDEPTS)) { const x = openIn(pk, id); if (x) return { f: g.f, x, pk }; }
    return null;
  }
  function growHtml(p) {
    const r = growRec(p); if (!r) return '';
    const here = r.pk === p.id, nmx = esc(r.x.code + ' ' + nm(r.x.sj));
    return `<p class="grow">🌳 ${t('{0}：好きで、よくできる分野です。', esc(rfName(r.f)))} ${t('おすすめ：')}${here ? `<button class="link" data-gsyl="${esc(r.x.sj.id)}">${nmx}</button>` : `<a href="#dept/${esc(r.pk)}">${nmx}</a> <span class="small">(${esc(PACKS[r.pk].deptT || PACKS[r.pk].dept)})</span>`}</p>`;
  }
  function campusHome(p, unitCard, nu, rv) {
    const r0 = regOf(p), tt0 = timetable(p, r0), todayIds = tt0[new Date().getDay()] || [];
    for (const id of todayIds) { const u = infoOf(p, id).sj.units.find(u => unitOpen(u) && !passed(p.id, u)); if (u) { nu = u; break; } }   // 今日の科目を先に
    const sw = strandWeek(), want = sw.i <= sw.l ? 'i' : 'l';   // 今週少ない柱（聞く読む／語と文法）の島を先に
    const th = themeNow(p), open = th ? th.left.filter(u => unitOpen(u)) : [], thU = open.find(u => strandOf(u) === want) || open[0]; if (thU) nu = thU;   // いまのテーマの島をいちばん先に
    const r = r0, ph = phase(p), e = earned(p), light = lightOn(p), wk = weekLog(), sto = storyInfo(p);
    const reg = !!(r.terms[r.term] && !r.closed[r.term]);
    if (reg) { r.dates = r.dates || {}; if (!r.dates[r.term]) { const sp = termSpan(today()); r.dates[r.term] = { s: sp.s, e: sp.e }; } }
    if (reg && runSync(p, r)) save();
    const wt = reg ? weekTodo(p, r) : null, att = reg ? attendance(p, r.term) : null;
    const aa = degOf(p, 'aa'), ba = degOf(p, 'ba'), target = r.deg && r.deg.aa || (r.xfer && r.xfer.entry) ? ba : aa;
    const cur = reg ? r.terms[r.term] : [], crReg = cur.reduce((a, id) => a + infoOf(p, id).sj.credits, 0), crGot = cur.filter(id => subjectDone(p, infoOf(p, id).sj)).reduce((a, id) => a + infoOf(p, id).sj.credits, 0);
    const needReg = (ph === 'study' || ph === 'ext') && !r.terms[r.term];
    const canX = ph === 'xfer' && xferReady(p);
    const trvOn = !light && trvInit(p).ks.length > 0;   // 今日の復習（ホームで3問）がある日は、大きなボタンは次の授業
    const doRv = rv.length && (light || (!trvOn && (rv.length >= 5 || !((S.log || {})[today()] || {}).r)));   // その日の最初は復習から
    const finSj = cur.concat(Object.keys(r.inc || {}).filter(id => r.inc[id] < r.term)).map(id => infoOf(p, id).sj).find(sj => needFinal(p, sj)) || null;
    const act = needReg ? ['reg', t('科目選択'), t('この学期の科目を選ぶ')] : canX ? ['xfer', t('編入学テスト'), t('3年へ進むテスト')]
      : finSj ? ['final', t('期末試験：{0}', nm(finSj)), infoOf(p, finSj.id).code]
      : doRv ? ['rv', t('復習 {0}問', Math.min(rv.length, ROUND)), light ? t('1日1回でOK') : t('忘れかけた語から')]
      : ['unit', nm(nu), (subjectOf(p, nu) ? (infoOf(p, subjectOf(p, nu).id) || {}).code + ' ' + nm(subjectOf(p, nu)) : '')];
    const name = myName(), yr = Math.min(4, Math.ceil(curSem(p) / 2));
    const planDays = (r.plan && r.plan.days.length) || 3, todayPlan = r.plan && r.plan.days.includes(new Date().getDay());
    const studied = (S.log || {})[today()], pc = wt;
    const homeLine = studied && (studied.u || studied.r || studied.s) ? ['rest', t('Nice work today. See you tomorrow!')]
      : act[0] === 'reg' ? ['hi', t('A new term! Pick your courses with me.')]
      : act[0] === 'final' ? ['try', t('Final exam time. You have practiced for this.')]
      : pc && pc.left && pc.late ? ['hi', t('A few lessons are waiting. Late is OK. One at a time.')]
      : act[0] === 'rv' ? ['hi', t('A few words want to see you again.')]
      : todayPlan ? ['hi', t("It's a class day. Just one short class?")]
      : ['hi', dayPick([t('Small steps, every day.'), t("Let's learn one thing today."), t('Ready when you are.')])];
    // 「いつやるか」を先に決める（実行意図。決めた人は実行しやすい：Gollwitzer & Sheeran 2006）。決まった時刻の予定がある人には出さない
    const when = S.when && S.when.d === today() ? S.when.w : '';
    const whenHtml = studied || light || ['reg', 'xfer', 'final'].includes(act[0]) || (r.plan && r.plan.fixed && r.plan.time) ? ''
      : when ? `<p class="whenl small">📌 ${t('Today, {0}: one class.', t(when))} <button class="link" id="whenX">${t('change')}</button></p>`
      : `<div class="whenq"><span class="small">${t('When will you study today?')}</span>${WHENS.map(w => `<button class="whenb" data-when="${w}">${t(w)}</button>`).join('')}</div>`;
    const items = light ? [
      ['rv', t('復習を1回'), studied && (studied.r || studied.u) ? '✓ ' + t('今日') : rv.length ? t('{0}問', Math.min(rv.length, ROUND)) : t('なし'), !!(studied && (studied.r || studied.u)), !rv.length && !nu]
    ] : [
      ...(pc && !needReg ? [['unit', t('Lessons'), pc.left ? (pc.late ? t('{0} to catch up · late is OK', pc.left) : t('{0} left · by Sunday', pc.left)) : '✓ ' + t('on pace'), !pc.left, !nu]] : []),
      ['rv', t('復習'), wk.r ? '✓' : rv.length ? t('{0}問', rv.length) : t('なし'), !!wk.r || !rv.length, !rv.length],
      ['unit', t('授業の日'), t('{0} / {1} 日', Math.min(wk.days, planDays), planDays), wk.days >= planDays, needReg],
      ...(sto ? [['story', t('ストーリー'), wk.s ? '✓' : sto && sto.open ? nm(sto.nx) : sto && sto.nx ? t('あと {0} 回', sto.left) : t('なし'), !!wk.s, !(sto && (sto.open || sto.last))]] : [])
    ];
    /* 学習ページ＝科目の棚（2026-12-05 ひびき「全く新しい学習ページを企画して。受講科目だけ並べる」→「シンプルな形で。本質に充実したい」→ A 科目の棚）：
       受講中の科目だけをカードで並べ、各カードに進み具合と「次の講」のボタン1つ。申請・編入学テストなど、しないと進めないことだけ上に1つ。
       今日の復習は別のページ（#review）、今週・目標は成績のタブ */
    const incIds = Object.keys(r.inc || {}).filter(id => r.inc[id] < r.term && !subjectDone(p, infoOf(p, id).sj));
    const audIds = reg ? ((r.audit || {})[r.term] || []).filter(id => !cur.includes(id)) : [];
    /* 分野の色（2026-12-21 ひびき「マイ学習ページで、色デザインと形の改善」→ カード B）：科目番号の頭の字で分野を決め、行の左に細い色の帯。
       押すボタンは紺・できた＝緑・今週の分＝黄のまま（色の役割は変えない）。色は style.css の .srow.f-* */
    const FIELD = { LA: 'la', LAS: 'la', GEN: 'la', ENG: 'lang', SPA: 'lang', FRE: 'lang', LIN: 'lang', HUM: 'hum', PHI: 'hum', LIT: 'hum', REL: 'hum', ART: 'hum', HIS: 'hum', ECO: 'soc', PSY: 'soc', SOC: 'soc', POL: 'soc', ANT: 'soc', SCI: 'sci', PHY: 'sci', BIO: 'sci', ENV: 'sci', STA: 'sci', DAT: 'sci', AI: 'sci', KOR: 'ea', JPN: 'ea', CHN: 'ea' };
    const fieldOf = code => FIELD[String(code || '').split(' ')[0]] || 'la';
    const rowIds = cur.concat(incIds.filter(id => !cur.includes(id)), audIds), rowOf = id => {
      const x = infoOf(p, id), us = x.sj.units || [], got = us.filter(u => passed(p.id, u)).length, ni = us.findIndex(u => !passed(p.id, u) && unitOpen(u)), nx = us[ni];
      const tw = runOf(r, id), lost = lateF(p, id);   // 週は科目ごと（2026-12-30）
      const pc0 = n => us.length ? Math.round(n / us.length * 100) : 0;
      const fin = needFinal(p, x.sj), done = subjectDone(p, x.sj), tag = lateF(p, id) && !done ? 'F' : incIds.includes(id) ? 'I' : audIds.includes(id) ? t('単位外') : '';
      // 1科目1行（2026-12-06 ひびき「科目がひと目で見えない」）：名前・進み具合、右に「次の講」のボタン。科目番号・「6/14」・％は出さず週のブロックだけ、単位外の科目にだけ名前の右に小さな印（2026-12-06 ひびき）
      const btn = done ? `<span class="sdone">✓ ${t('履修済み')}</span>`
        : lost ? `<span class="slost">${t('次の学期に取り直せます')}</span>`
        : fin ? `<button class="sgo tocrs" data-crs="${esc(id)}">${t('期末')} ›</button>`   // 期末は科目のページで受ける（2026-12-21 ひびき「期末は、科目詳細ページでやるようにしよ。」）：ここは科目のページへ行くだけ
        : nx ? ((tr, x) => `<button class="sgo${tr ? ' retry' : ''}" data-tu="${esc(nx.id)}" title="${esc(nm(nx))}">${tr ? '↻' : '▶'} ${t('第{0}講', ni + 1)}${x ? ` <small>${t('あと {0} 問', x.ks.length)}</small>` : ''}</button>`)((S.units[p.id + '|' + nx.id] || 0) === 1, fixOf(nx)) : '';   // まちがい直しが残っている講は「↻ 第N講 あと 2 問」。点は出さない（2026-12-23。前は「↻ 第N講 67%」：2026-12-06 ひびき「1講勉強したのに、1講のままになっている」）
      // 進み具合は科目ごと（2026-12-06 ひびき「学習進捗は科目ごとに持つべき」）。今週の目標は文ではなくグラフで（「テキストではなく、グラフに」）：
      // 学期の週＝ブロック。合格した講でブロックが左から緑に埋まり、今週のブロックは枠で示す。最後のブロックは期末
      const tb = tw && reg && !lost ? runTo(us.length, tw.w) : null;   // ブロックは単位外の科目にも
      const lbl = tb == null || done ? '' : tw.spare ? t('期限 {0}', dShort(tw.end)) : tb > got ? t('今週 第{0}講まで（あと {1}）', tb, tb - got) : t('今週の分はおわり');
      const bar = tb == null && !done ? `<span class="cbar"><i style="width:${pc0(got)}%"></i></span>`
        : `<span class="wblk"${lbl ? ` role="img" aria-label="${esc(lbl)}" title="${esc(lbl)}"` : ''}>${Array.from({ length: RUN_W }, (_, k) => {
            const w = k + 1, lo = runTo(us.length, w - 1), hi = runTo(us.length, w), last = tw && w === tw.n;
            const f = done ? 1 : last ? 0 : hi > lo ? Math.max(0, Math.min(1, (got - lo) / (hi - lo))) : got >= hi ? 1 : 0;
            return `<i class="${tw && w === tw.w && !done ? 'now' : ''} ${tw && w <= tw.w && f < 1 && !done ? 'due' : ''} ${last ? 'fx' : ''}" style="--f:${Math.round(f * 100)}%"></i>`; }).join('')}</span>`;
      return `<li class="srow f-${fieldOf(x.code)}${done ? ' done' : ''}"><div class="srow1"><button class="shead" data-crs="${esc(id)}" title="${esc(x.code)}"><span class="sname"><b>${esc(nm(x.sj))}</b>${done || !us.length ? '' : `<span class="scnt">${tb == null ? '' : `<b>${t('{0}週目', tw.w)}</b> · `}${got} / ${us.length}</span>`}${tag ? `<span class="stag">${esc(tag)}</span>` : ''}</span></button>${btn}</div>
        ${bar}${tb != null && !done && tw.spare && !audIds.includes(id) ? `<p class="sdue">${t('期限 {0}', esc(dShort(tw.end)))}</p>` : ''}</li>`;
    };
    /* 履修中を上に、履修済みは下に分けて、かくす・出すを自分で選べる（2026-12-23 ひびき「しゅうりょうした科目は非表示にできる」「しゅうりょうよりりしゅうがいいのでは」）。
       S.hideDone：かくすのは見た目だけ。成績・単位・復習はそのまま。数え方は liveIds */
    const doneIds = rowIds.filter(id => subjectDone(p, infoOf(p, id).sj)), rowsOn = rowIds.filter(id => !doneIds.includes(id)).map(rowOf).join(''), rowsDone = doneIds.map(rowOf).join(''), shelf = rowsOn || rowsDone;
    const doneHtml = !doneIds.length ? '' : `<div class="shelfh doneh"><h2 class="group">${t('履修済み')} <small>${t('{0} 科目', doneIds.length)}</small></h2><button class="addl" id="doneTg" aria-expanded="${S.hideDone ? 'false' : 'true'}" aria-controls="doneShelf">${S.hideDone ? t('表示する') : t('非表示にする')}</button></div>
        <ul class="shelf" id="doneShelf"${S.hideDone ? ' hidden' : ''}>${rowsDone}</ul>`;
    const must = needReg ? ['reg', t('科目選択'), t('この学期の科目を選ぶ')] : canX ? ['xfer', t('編入学テスト'), t('3年へ進むテスト')] : null;
    app.innerHTML = `
      <section class="home shelf-home">
        ${reg && !shelf ? `<p class="small sterm">${esc(termName(p))}</p>` : ''}
        ${S.liveNote ? `<div class="inote soft"><p>${t('前のテストは、終わる前にページが閉じられたので、1回受けたと数えました（答えていない問いはまちがい）。')}</p></div>` : ''}
        ${suspended(p) ? `<div class="inote"><p><b>${t('謹慎中')}</b></p></div>` : ''}
        ${must ? `<button class="nextc" id="go"><span class="k">${t('次にやること')}</span><span class="nt">▶ ${esc(must[1])}</span><span class="small">${esc(must[2])}</span></button>` : ''}
        ${reg && shelf ? weekCard(p, wt, must ? '' : contCard(p)) : shelf && !must ? contCard(p) : ''}
        ${shelf ? revLine(p) : ''}
        ${shelf ? `<div class="shelfh"><h2 class="group">${t('履修中の科目')}</h2><button class="addl" id="toReg2">＋ ${t('追加・変更')}</button></div>${rowsOn ? `<ul class="shelf">${rowsOn}</ul>` : `<p class="small">${t('今学期の科目はすべて履修済みです。「＋ 追加・変更」から次の科目を足せます。')}</p>`}${doneHtml}` : ''}
        ${ph === 'xfer' || ph === 'ext' ? uniHome(p, unitCard, null) : ''}
        ${shelf ? '' : `<button class="addcrs" id="toReg2">＋ ${t('科目を追加・変更')}</button>`}
      </section>`;   // 教養学ツリー・ダッシュボード・ライブラリなどへの丸いボタンは、下のメニューの「ライブラリ」「記録」へ移した（2026-12-23）
    delete S.liveNote;   // 一度見せたら消す
    // 今日のタブは科目だけ（2026-12-05 ひびき「学習ページで科目以外は削除していいのでは？」）：次の授業・今日の復習・科目。今週・目標・単位は成績のタブ（progHtml）へ
    const $ = id => document.getElementById(id);
    const run = k => k === 'reg' || k === 'fewer' ? regScreen() : k === 'xfer' ? startXfer() : k === 'rv' ? (rv.length ? startReview() : startUnit(nu.id))
      : k === 'final' ? prepScreen(finSj.id) : k === 'unit' ? startUnit(nu.id) : k === 'story' ? (sto && sto.open ? startUnit(sto.nx.id) : sto && sto.last ? startUnit(sto.last.id) : null) : null;
    if ($('go')) $('go').onclick = () => run(must ? must[0] : act[0]);
    app.querySelectorAll('[data-fin]').forEach(b => b.onclick = () => prepScreen(b.dataset.fin));
    if ($('toReg2')) $('toReg2').onclick = regScreen;
    if ($('toRev')) $('toRev').onclick = reviewPage;
    if ($('doneTg')) $('doneTg').onclick = () => { S.hideDone = !S.hideDone; save(); const y = window.scrollY; home(); window.scrollTo(0, y); const b = document.getElementById('doneTg'); if (b) b.focus({ preventScroll: true }); };
    if ($('toMap')) $('toMap').onclick = () => mapPage();
    if ($('rndGo')) $('rndGo').onclick = randomScreen;
    bindTrv(p);
    app.querySelectorAll('[data-gsyl]').forEach(b => b.onclick = () => syllabus(b.dataset.gsyl));
    app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => run(b.dataset.w));
    app.querySelectorAll('[data-tu]').forEach(b => b.onclick = () => startUnit(b.dataset.tu));
    if ($('setPlan')) $('setPlan').onclick = () => myPage('week');
    bindGoal(p);
    app.querySelectorAll('[data-when]').forEach(b => b.onclick = () => { S.when = { d: today(), w: b.dataset.when }; save(); home(); });
    if ($('whenX')) $('whenX').onclick = () => { S.when = null; save(); home(); };
    if ($('toSign')) $('toSign').onclick = letterScreen;
    if ($('toPlace')) $('toPlace').onclick = startPlace;
    app.querySelectorAll('.unit').forEach(b => b.onclick = () => startUnit(b.dataset.u));
    bindUni(p);
    app.querySelectorAll('[data-crs]').forEach(b => b.onclick = () => courseScreen(b.dataset.crs));
    app.querySelectorAll('[data-test]').forEach(b => b.onclick = () => startTest(b.dataset.test));
    app.querySelectorAll('[data-final]').forEach(b => b.onclick = () => prepScreen(b.dataset.final));
    app.querySelectorAll('[data-prep]').forEach(b => b.onclick = () => prepScreen(b.dataset.prep));
    app.querySelectorAll('[data-syl]').forEach(b => b.onclick = () => syllabus(b.dataset.syl));
    app.querySelectorAll('[data-cbe]').forEach(b => b.onclick = () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('はじめる？ 1回だけ。80 で単位、とどかなければ授業で'); return; } startCbe(b.dataset.cbe); });
    app.querySelectorAll('[data-inc]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = regOf(pack()); r.inc = r.inc || {}; r.inc[b.dataset.inc] = r.term; regTouch(r); save(); home(); });
    app.querySelectorAll('details.level').forEach(d => d.addEventListener('toggle', () => { if (d.open && /^S/.test(d.dataset.lv)) { S.openLv = S.openLv || {}; S.openLv[p.id] = d.dataset.lv; save(); } }));
    save();
  }
  // 入学許可書：名前と、自分の言葉の約束に署名 → 学生証 → ログインのおすすめ → 科目選択（Cialdini のコミットメント・WOOP）
  const VOWKEY = 'towana-lang-vow';
  const PLEDGE0 = 'I will study English a little every day. Here, I will use only English. I will not give up.';
  const pledgeOf = p => (p && uiLang() === 'ja' && p.pledgeJ) || (p && p.pledge) || PLEDGE0;   // 学科ごとの約束（2026-12-04 ひびき「教養学科なのに誓いの内容が英語学科になってる」）   // 書き写す約束（自分で書くより簡単。2026-12-03 ひびき）
  const myVow = () => { try { return JSON.parse(localStorage.getItem(VOWKEY)) || {}; } catch (e) { return {}; } };
  // 入学許可書：編入試験のあとに渡す手紙。結果（学年・レベル）つき。→ 科目選択 → 誓約の署名 → 学生証（2026-12-03 ひびき）
  /* 2タップで最初の授業へ（2026-12-04 ひびき「UIをよりシンプルに、スタートしやすく」→「2タップで最初の授業へ」）：
     学科を選ぶ → Start で、1年生に入学・おすすめ6科目を申請・週の予定は標準（月水金）にして、すぐ1回目の授業。
     名前・学ぶ約束（学生証）・編入試験は、最初の授業のあとにホームで案内する（任意。あとからでも） */
  function quickStart(p) {
    enroll(p, 1);
    const r = regOf(p);
    r.terms[r.term] = recommend(p); edSync(p); r.audit = r.audit || {}; r.audit[r.term] = []; r.tl[r.term] = tlCode(p);
    r.plan = r.plan || { days: [1, 3, 5], cue: '夜ごはんのあと', time: '', min: 15 };
    r.dates = r.dates || {}; if (!r.dates[r.term]) { const sp = termSpan(today()); r.dates[r.term] = { s: sp.s, e: sp.e }; }
    r.quick = today(); save();
    const nu = nextUnit(p);
    if (nu) startUnit(nu.id); else home();
  }
  // 最初の授業のあと：入学を「正式に」する案内（学ぶ約束と学生証）と、英語は編入試験（上の学年へ進める）。どちらも任意
  const welcomeCard = (p, r) => !r.pledge || (!p.noPlace && !r.place && retestState(p) === 'ok') ? `<div class="inote soft welc">
      ${!r.pledge ? `<p><b>🎓 ${t('入学の署名')}</b> · ${t('理念を読み、約束を書き写して署名すると、2回目からの授業に進めます。約2分。')}</p><p><button class="link" id="toSign">${t('署名へ進む')}</button></p>` : ''}
      ${!p.noPlace && !r.place && retestState(p) === 'ok' ? `<p><b>📊 ${t('Know some English?')}</b> · ${t('A 5-minute placement test can move you up a year.')}</p><p><button class="link" id="toPlace">${t('Take the test')}</button></p>` : ''}
    </div>` : '';
  /* 出願（2026-12-05 ひびき「大学に志願するページとかちゃんとつくればやる気出るかも」）：
     名門大学の出願のように ①学科を選ぶ → ②出願書（名前・学びたいこと・目標）→ ③編入試験 → ④審査中 → ⑤合格通知書 → ⑥入学の署名 → 科目選択。
     「2タップで最初の授業」は別の入り口として残す。出願書の文はこの端末（towana-lang-apply。ログイン中は LANG_SIDE でクラウドにも）。表示は選んだ言語 */
  const APLKEY = 'towana-lang-apply';
  const myApl = () => { try { return JSON.parse(localStorage.getItem(APLKEY)) || {}; } catch (e) { return {}; } };
  /* 編入試験（2026-12-06 ひびき「編入生は編入試験が必要。新入生は不要」）：
     英語学科は、いままでの適応型のテスト（startPlace。B1 まで合格で2年、B2 まで合格で3年）。
     教養（自由専攻）は、入る学年より前の学年の科目（14講そろった科目だけ）の期末の問題から ADM_N 問。80 で合格 → その学年へ。届かなければ1年から。
     問題のもとが ADM_MIN 講に足りない学年への編入は「準備中」 */
  const ADM_N = 20, ADM_MIN = 10;
  const admSubs = (p, yr) => curriculum(p).filter(l => yearOf(l) < yr).flatMap(l => l.subjects).filter(sj => sj.goals && !notReady(sj));
  function admQs(p, yr) {
    const sjs = admSubs(p, yr), all = itemsOf(p), per = Math.max(2, Math.ceil(ADM_N / Math.max(1, sjs.length))), qs = [];
    sjs.forEach(sj => { const us = new Set((sj.units || []).map(u => u.id));
      weightedPick(all.filter(it => us.has(it.unit) && it.kind !== 'e'), per).forEach(it => { let q = it.kind === 'c' ? readQ(p, it) : makeQ(it, Math.random() < 0.5); if (q.type === 'speak') q = makeQ(it, true); delete q.hint; qs.push(q); }); });
    return shuffle(qs).slice(0, ADM_N);
  }
  const admOpen = (p, yr) => !p.noPlace || admSubs(p, yr).reduce((n, sj) => n + (sj.units || []).length, 0) >= ADM_MIN;
  function startAdm(yr) { const p = pack(), qs = admQs(p, yr); if (qs.length < ADM_MIN) return applyScreen(p.id); begin({ mode: 'adm', qs, yr }); }
  /* 合格（定員内）と合格（定員外）（2026-12-06 ひびき「合格（定員内）と合格（定員外）をつくる。定員内は普通の合格。これを設けるのは、志願する学生がどれだけあるかによって、学校の学科への工数を配分できるから」）：
     学科ごと・入学の形ごとに定員（INTAKE）を置く。定員までの合格は「定員内」、こえた分は「定員外」。だれも落とさない（学びはだれでも）。
     学生には見せない（ひびき「入学したときに、定員内外のことは学生はわかるようにすべきなのか？」→「そうだけ」）：合格通知・学籍タブは「合格」だけ。マイページの「あなたのデータ」にだけ記録として出す。
     定員外でも学び・単位・学位・扱いは同じ（ひびき「おなじ」。違うのは表示と集計だけ）。区分は下のカットスコアで決まる。
     r.quota = { d, kind:'new'|'xfer', in:true|false } を合格通知の時に1回だけ記録する */
  const INTAKE = { en: { new: 500, xfer: 100 }, la: { new: 500, xfer: 100 } };
  /* カットスコア（ひびき「ただ、カットスコアより低いのは自分がわかるので」）：定員内・定員外は試験の点で分かれる。
     カットスコア＝その募集期の志願者の点を高い順に並べ、定員の人数めの点。点と比べれば自分でわかるので、合格通知に自分の点とカットスコアを正直に出す（「定員外」という言葉は出さない）。
     志願の点を集める仕組みができるまでは、カットスコア＝合格ライン（編入試験 80）。試験のない入り方（プレオープン中の新入生・英語学科の段階判定）は区分なし＝定員内 */
  const CUT = { la: { xfer: 80 } };
  /* 新入生の入学試験（＝付属高校の卒業試験。開学から・問題はまだない）の合格基準（ひびき「入学試験には４～５のカテゴリ？にわけられ、平均６０点以上、一つの科目でも４０点以上とか」）：
     5つのカテゴリ（お金と仕事・心・体と暮らし・関係・社会、各5問。ひびき「カテゴリは君がもっときめてよい」→ 付属高校の企画で決定）。平均 60 点以上、かつどのカテゴリも 40 点以上で合格。満たさなければ付属高校の内容で学んで再受験。
     結果は r.entry = { d, cats: { money: 点, … } }。合格通知にカテゴリごとの点を出す */
  const ENTRY_CATS = [['money', 'お金と仕事'], ['mind', '心'], ['life', '体と暮らし'], ['rel', '関係'], ['soc', '社会']];   // 各5問・計25問。出題の軸＝「これを知っておけば、幸せで、満足して、独立した個人として生きられる」（ひびき）。読む力は各問の中で確かめる
  const ENTRY_AVG = 60, ENTRY_MIN = 40;
  const entryPass = cats => { const v = ENTRY_CATS.map(([k]) => +(cats || {})[k] || 0); return v.reduce((a, b) => a + b, 0) / v.length >= ENTRY_AVG && v.every(x => x >= ENTRY_MIN); };
  const cutOf = (p, kind) => ((CUT[p.id] || {})[kind]);
  function setQuota(p) {
    const r = regOf(p); if (r.quota) return r.quota;
    const kind = (r.yr || 1) > 1 ? 'xfer' : 'new', cut = cutOf(p, kind), sc = r.adm ? r.adm.sc : null;
    r.quota = { d: today(), kind, in: cut == null || sc == null || sc >= cut, sc, cut: cut == null ? null : cut }; return r.quota;
  }
  // 出願はいつも入学のページの下（/univ/admissions/apply/#<学科>）で。ほかのページからは、そこを開く
  function goApply(id) {
    if (PAGE === 'admissions' && SUB === 'apply') return applyScreen(id);
    location.assign(urlOf('admissions/apply') + (id && PACKS[id] ? '#' + id : ''));
  }
  // 入学のページの中の出願・合格通知・署名は、大学のサイトの枠（上のメニューと下のリンク集）に入れる。中の要素は動かすだけ（押した時の動きは残る）
  function apFrame() {
    if (PAGE !== 'admissions') return;
    document.body.classList.add('uweb');
    const kids = [...app.childNodes];
    app.innerHTML = `<div class="usite">${usNav('admissions')}<div class="uw-in apcrumb"><p class="uwcrumb"><a href="${urlOf('univ')}">トップ</a> › <a href="${urlOf('admissions')}">入学</a> › 出願</p></div><div class="apbody"></div>${usFoot()}</div>`;
    app.querySelector('.apbody').append(...kids);
    app.querySelectorAll('[data-top]').forEach(a => a.onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
  function applyScreen(id, step) {
    id = toUni(id);
    clearInterval(timer); R = null; view = 'home'; focus(true); paintHead();
    if (!S.clang) { S.clang = 'ja'; save(); }   // 出願の表示言語＝ My Page の Language（はじめての人は、入口のページと同じ日本語）
    const ja = S.clang === 'ja', L = (a, b) => ja ? a : b, A = myApl();
    const deps = OPEN_D.filter(d => PACKS[d] && isUni(PACKS[d])), dn = d => ja ? PACKS[d].dept : (PACKS[d].deptT || PACKS[d].dept);
    let kind = ['new', 'x2', 'x3'].includes(A.kind) ? A.kind : 'new';   // 入学の形：新入生（試験なし）・2年編入・3年編入（編入試験）
    const steps = () => kind === 'new' ? [L('出願書', 'Application'), L('合格通知', 'Letter')] : [L('出願書', 'Application'), L('編入試験', 'Transfer exam'), L('合格通知', 'Letter')];
    const bar = k => `<ol class="aplsteps" aria-label="${L('出願の流れ', 'Application steps')}">${steps().map((s, i) => `<li class="${i < k ? 'done' : i === k ? 'now' : ''}"${i === k ? ' aria-current="step"' : ''}><i>${i < k ? '✓' : i + 1}</i><span>${s}</span></li>`).join('')}</ol>`;
    const shell = (k, body) => { app.innerHTML = `<section class="admit letter admletter apply"${ja ? ' lang="ja"' : ''}><div class="paper">
        <div class="lhead">${SEAL}<div><p class="uni">TOWANA UNIVERSITY</p><p class="small">${L('入学課 · 出願', 'Office of Admissions · Apply')}</p></div></div>
        <div class="aplbar">${bar(k)}</div>${body}</div></section>`; apFrame(); window.scrollTo(0, 0); };
    if (!step || step === 'form') {
      let dep = id && PACKS[id] ? id : (A.dept && PACKS[A.dept] ? A.dept : '');
      /* 希望する学科を1つ（2026-12-06 ひびき「自由専攻に募集じゃない…希望する学科を一つ選んで」）：英語学科、または現来の学科（経済学科・心理学科…）。
         現来の学科をえらんだら、その学科を主専攻（希望）として届け出た形で入学する。第二専攻は入学のときはえらばない（未定）
         2026-12-07 ひびき「志願学科を入れられる。第２志願学科は自由専攻にする」：第1志望＝えらぶ学科、第2志望＝自由専攻（固定の表示。S.apl.second='open'）。学部ごとの入学にはしない */
      const FDS = KEI.filter(k => k[0] !== 'gen').flatMap(k => k[2]).filter(f => FLD[f] && f !== 'ENG').concat(['LAS']);
      let maj = dep === UNI ? (A.major || (S.apl && S.apl.major) || '') : '';
      const KINDS = [['new', L('新入生', 'First-year'), preOpen() ? L('1年から · 試験なし（プレオープン中）', 'Year 1 · no exam (pre-opening)') : L('1年から', 'Year 1')], ['x2', L('2年編入', 'Transfer, year 2'), L('30単位を認定 · 編入試験', '30 credits · transfer exam')], ['x3', L('3年編入', 'Transfer, year 3'), L('60単位を認定 · 編入試験', '60 credits · transfer exam')]];
      const kOk = k => k === 'new' || !dep || admOpen(PACKS[dep], k === 'x2' ? 2 : 3);
      shell(0, `<h1>${L('出願書', 'Application')}</h1>
        <p class="lead">${L('新入生は試験なしで、書くだけで合格通知まで進みます。編入生は、そのあと編入試験があります。', 'First-years need no exam: fill in the form and get your letter. Transfer students then take a transfer exam.')}</p>
        <p class="small"><b>1. ${L('学科', 'Department')}</b></p>
        <label class="fld"><span><b>${L('第1志望', 'First choice')}</b></span>
          <select id="aDep"><option value="">${L('えらぶ', 'Choose')}</option>${deps.filter(d => d !== UNI).map(d => `<option value="d:${d}"${d === dep ? ' selected' : ''}>${DICON(d)} ${esc(dn(d))}</option>`).join('')}
          ${deps.includes(UNI) ? KEI.filter(k => k[0] !== 'gen').concat([['gen', '教養学部', ['LAS']]]).map(([, kn, fs]) => `<optgroup label="${esc(kn)}">${fs.filter(f => FDS.includes(f)).map(f => `<option value="f:${f}"${dep === UNI && maj === f ? ' selected' : ''}>${FLD[f][0]} ${esc(deptNm(f))}</option>`).join('')}</optgroup>`).join('') : ''}</select><p class="apln">${L('希望する学科を1つ。主専攻になり、学期の区切りに変えられます。', 'One department you want. It becomes your major; you can change it between terms.')}</p></label>
        <div class="fld apl2nd"><span><b>${L('第2志望', 'Second choice')}</b></span><div class="apl2v">${L('自由専攻', 'Open major')}</div><p class="apln">${L('第1志望の学科の科目がまだそろっていないときや、学科をやめたときは、自由専攻で学びます。自由専攻でも、どの学部の科目もとれます。', 'If your first-choice department is not ready yet, or you leave it, you study as an open major. Open majors can take courses in any school.')}</p></div>
        <p class="small"><b>2. ${L('入学の形', 'How you enter')}</b></p>
        <div class="aplkinds">${KINDS.map(([k, a, b]) => `<button class="aplk ${k === kind ? 'on' : ''}" data-ak="${k}" aria-pressed="${k === kind}"><b>${a}</b><span>${b}</span></button>`).join('')}</div>
        <p class="small" id="aKnote"></p>
        <label class="fld" id="aScW" hidden><span>${L('前の大学の名前（編入で認定する単位に書かれます）', 'Your previous university (shown with your transfer credits)')}</span><input id="aSc" maxlength="60" autocomplete="organization" value="${esc((S.apl && S.apl.school) || '')}"></label>
        <label class="fld"><span><b>3. ${L('あなたの名前', 'Your name')}</b></span><input id="aNm" maxlength="30" autocomplete="name" value="${esc(myName() || A.name || '')}"></label>
        <label class="fld"><span>${L('学びたいこと（任意・ひとこと。合格通知に書かれます）', 'What you want to learn (optional, one line; quoted in your letter)')}</span><input id="aWhy" maxlength="120" value="${esc(A.why || '')}" placeholder="${L('例：人の心のしくみを知りたい', 'e.g. how people think')}"></label>
        <button class="go big" id="aNext" disabled></button>
        <p class="small">${L('出願書はこの端末にだけ残ります。書いた内容で落とすことはありません。', 'Your form stays only on this device. Nobody is turned down for what they write.')}
          · <button class="link" data-al="${ja ? 'en' : 'ja'}"${ja ? '' : ' lang="ja"'}>${ja ? 'English' : '日本語'}</button> · <button class="link" id="aplBack">${L('やめる', 'Cancel')}</button></p>`);
      const $$ = x => document.getElementById(x), ok = () => {
        if (!kOk(kind)) kind = 'new';
        app.querySelectorAll('[data-ak]').forEach(x => { const on = x.dataset.ak === kind; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.disabled = !kOk(x.dataset.ak); });
        app.querySelector('.aplbar').innerHTML = bar(0);
        const eng = dep && !PACKS[dep].noPlace, yrs = kind === 'x2' ? L('1年', 'year-1') : L('1〜2年', 'year 1–2');
        $$('aKnote').textContent = (kind === 'new' ? L('試験はありません。1年の科目から始めます。', 'No exam. You start with year-1 courses.')
          : eng ? L('編入試験：英語の力を約5分で判定します。B1 まで合格で2年、B2 まで合格で3年から。届かなければ1年から入学します。', 'Transfer exam: about 5 minutes on your English. B1 means year 2, B2 means year 3. Otherwise you start in year 1.')
          : L(`編入試験：${yrs}の科目から${ADM_N}問。80 点で合格です。届かなければ1年から入学します。`, `Transfer exam: ${ADM_N} questions from ${yrs} courses. Pass at 80. Otherwise you start in year 1.`))
          + (dep && (!kOk('x2') || !kOk('x3')) ? ' ' + L('（科目がまだそろっていない学年への編入は、準備中です）', '(Transfer into some years opens once their courses are ready.)') : '');
        $$('aNext').textContent = kind === 'new' ? L('出願して、合格通知へ', 'Apply and get my letter') : L('編入試験へ', 'Go to the transfer exam');
        $$('aScW').hidden = kind === 'new';
        $$('aNext').disabled = !dep || (dep === UNI && !maj) || !$$('aNm').value.trim() || (kind !== 'new' && !$$('aSc').value.trim()); };
      app.querySelectorAll('[data-ad]').forEach(b => b.onclick = () => { dep = b.dataset.ad; app.querySelectorAll('[data-ad]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); ok(); });
      app.querySelectorAll('[data-ak]').forEach(b => b.onclick = () => { kind = b.dataset.ak; ok(); });
      app.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { S.clang = b.dataset.al; save(); applyScreen(dep); });
      $$('aDep').onchange = () => { const v = $$('aDep').value; dep = v.startsWith('d:') ? v.slice(2) : v ? UNI : ''; maj = v.startsWith('f:') ? v.slice(2) : ''; ok(); };
      $$('aNm').oninput = ok; $$('aSc').oninput = ok; ok();
      $$('aplBack').onclick = () => location.assign(urlOf('admissions'));
      $$('aNext').onclick = () => {
        const rec = { dept: dep, major: maj, second: 'open', kind, name: $$('aNm').value.trim(), why: $$('aWhy').value.trim(), date: today(), school: kind === 'new' ? '' : $$('aSc').value.trim() };
        try { localStorage.setItem(APLKEY, JSON.stringify(rec)); } catch (e) { /* なし */ }
        setName(rec.name); S.apl = { dept: dep, major: maj, second: 'open', d: today(), kind, school: rec.school }; S.lang = dep; save();
        if (kind === 'new') return applyScreen(dep, 'review');   // 新入生：試験なし
        if (!pack().noPlace) return startPlace();   // 英語学科の編入試験（終わると「合格通知を開く」）
        startAdm(kind === 'x2' ? 2 : 3);
      };
      return;
    }
    if (step === 'review') {
      const p = PACKS[id]; S.lang = id;
      if (!(S.reg && S.reg[id] && S.reg[id].term)) enroll(p, 1);
      { const r0 = regOf(p); if (id === UNI && S.apl && S.apl.major && !(r0.mplan && r0.mplan.major)) { r0.mplan = { major: S.apl.major, d: today(), from: 'apply' }; (r0.planLog = r0.planLog || []).push(Object.assign({}, r0.mplan)); } }
      setQuota(p);
      S.apl = Object.assign(S.apl || {}, { ok: today() }); save();
      tone([523, 659, 784], 0.1);
      return admitLetter();
    }
  }
  function admitLetter() {
    clearInterval(timer); R = null; view = 'home'; focus(true); paintHead();
    { const p0 = pack(), r0 = regOf(p0); if (p0.id === UNI && S.apl && S.apl.dept === UNI && S.apl.major && !(r0.mplan && r0.mplan.major)) { r0.mplan = { major: S.apl.major, d: today(), from: 'apply' }; (r0.planLog = r0.planLog || []).push(Object.assign({}, r0.mplan)); save(); } }
    const p = pack(), r = regOf(p), yr = yrOf(r), lvs = langDept(p) ? [...new Set(curriculum(p).filter(l => yearOf(l) === yr && l.cefr).map(l => l.cefr))] : [];
    const apl = !!(S.apl && S.apl.dept === p.id && S.apl.ok), A = apl ? myApl() : {};
    app.innerHTML = `
      <section class="admit letter admletter">
        <div class="paper">
          <div class="lhead">${SEAL}<div><p class="uni">TOWANA UNIVERSITY</p><p class="small">${t('入学課')}</p></div></div>
          <h1>${t('入学許可書')}</h1>
          <p>${t('おめでとうございます。')}</p>
          <p class="lead">${t('あなたを{0}の{1}年生として、入学を許可します。', esc(p.id === UNI && planOf(p).major ? t(deptNm(planOf(p).major)) : nm(p, 'dept')), yr)}</p>
          <dl class="lfacts">
            <div><dt>${t('入学の形')}</dt><dd>${esc(enrollInfo(p).entName)}</dd></div>
            ${r.top ? `<div><dt>${t('編入試験')}</dt><dd>${t('{0} まで合格', esc(r.top))}</dd></div>` : r.adm ? `<div><dt>${t('編入試験')}</dt><dd>${t('{0} 点', r.adm.sc)}${r.adm.ok ? '' : ' · ' + t('{0}年編入の基準に届かず', r.adm.want)}</dd></div>` : ''}
            ${r.entry && r.entry.cats ? `<div><dt>${t('入学試験')}</dt><dd>${ENTRY_CATS.map(([k, n]) => esc(t(n)) + ' ' + (r.entry.cats[k] ?? '—')).join(' · ')} · ${t('平均 {0}', Math.round(ENTRY_CATS.reduce((a, [k]) => a + (+r.entry.cats[k] || 0), 0) / ENTRY_CATS.length))}</dd></div>` : ''}
            ${r.quota && r.quota.sc != null && r.quota.cut != null ? `<div><dt>${t('カットスコア')}</dt><dd>${t('{0} 点', r.quota.cut)}</dd></div>` : ''}
            <div><dt>${t('学年')}</dt><dd>${t('{0}年生', yr)}${lvs.length ? ' · ' + esc([...new Set(lvs)].join(' → ')) : ''}</dd></div>
            ${yr > 1 ? `<div><dt>${t('認定した単位')}</dt><dd>${t('{0} 単位ぶん', earned(p).T)}</dd></div>` : ''}
            <div><dt>${t('入学日')}</dt><dd>${esc(dLong(r.enrolled || today()))}</dd></div>
            <div><dt>${t('卒業予定日')}</dt><dd class="blank" aria-label="${t('空欄')}"></dd></div>
          </dl>
          <p class="small">${t('学期は自分のペースで進むので、卒業予定日は空けておきます。')}</p>
          ${apl && A.why ? `<p class="aplwhy"><b>${t('あなたが出願書に書いたこと')}</b><br>“${esc(A.why)}”</p>` : ''}
          <p class="sig"><i>Lux et Nexus</i><br>${t('現来書院 入学課')}</p>
        </div>
        <p class="small">${apl && !r.pledge ? t('次は、入学の署名です。そのあと科目選択へ進みます。') : t('次は、科目選択と、学ぶ約束の署名です。')}</p>
        <button class="go big" id="accept">${apl && !r.pledge ? t('合格を受けて、入学の署名へ') : t('入学して、科目選択へ')}</button>
      </section>`;
    tone([523, 659, 784], 0.12);
    document.getElementById('accept').onclick = apl && !signedOk(p) ? () => signScreen(regScreen) : regScreen;
    apFrame(); window.scrollTo(0, 0);
  }
  /* 入学の署名（2026-12-05 ひびき「入学署名みたいなものをちゃんとさせよう」「言語は表示言語に」）
     名門大学の入学式で名簿に署名するように：①学校の理念と誠実さの約束を読む → ②約束の文を書き写す → ③名前を書き、指やマウスで署名。
     日付と学籍番号の入った「署名済み」の記録を残し、学生証からいつでも見られる。文はすべて表示言語（My Page の Language）。
     最初の授業は署名なしで受けられる（2タップのまま）。2回目からの授業と期末試験は、署名のあとで */
  // 署名したか：学科の記録の pledge。記録が端末どうしで入れかわって消えていても、署名の記録（towana-lang-vow）があれば署名ずみとして戻す（2026-12-11）
  const signedOk = p => { const r = p && isUni(p) && regOf(p); if (r && !r.pledge) { const v = myVow(); if (v.date && v.sig !== undefined) { r.pledge = v.date; save(); } } return !r || !!r.pledge; };
  const needSign = p => !!p && isUni(p) && phase(p) !== 'new' && !signedOk(p) && Object.keys(S.units || {}).some(k => k.startsWith(p.id + '|'));
  function sigPad(cv, onInk) {
    const ctx = cv.getContext('2d'); let len = 0, last = null;
    const size = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = getComputedStyle(cv).color; len = 0; onInk(0); };
    const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* なし */ } last = pt(e); ctx.beginPath(); ctx.arc(last[0], last[1], 1.2, 0, 7); ctx.fill(); };
    cv.onpointermove = e => { if (!last) return; const q = pt(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); len += Math.hypot(q[0] - last[0], q[1] - last[1]); last = q; onInk(len); };
    cv.onpointerup = cv.onpointercancel = () => { last = null; };
    size(); return { clear: size };
  }
  function signScreen(after) {
    clearInterval(timer); R = null; view = 'home'; focus(true); paintHead();
    const p = pack(), r = regOf(p), yr = Math.min(4, Math.ceil((r.term || 1) / 2)), ab = p.about;
    if (!r.student) r.student = { id: 'TU-' + today().slice(0, 4) + '-' + String(1000 + Math.floor(Math.random() * 9000)), date: today() };
    save();
    const vow = pledgeOf(p);
    app.innerHTML = `
      <section class="admit letter signing">
        <div class="paper">
          <div class="lhead">${SEAL}<div><p class="uni">TOWANA UNIVERSITY</p><p class="small">${esc(nm(p, 'dept'))}</p></div></div>
          <h1>${t('入学の署名')}</h1>
          ${after ? `<p class="inote soft">${t('2回目からの授業と期末試験は、入学の署名をしてから受けられます。約2分です。')}</p>` : ''}
          <p class="lead">${t('{0}年生として、学生名簿に署名します。署名の前に、次の3つをしてください。', yr)}</p>
          <ol class="sgsteps">
            <li><h2>${t('学校の理念を読む')}</h2>
              ${ab ? `<p class="motto"><i>${esc(ab.motto)}</i> · ${esc(nm(ab, 'mottoJ'))}</p>
              <p><b>${t('ビジョン')}</b><br>${esc(nm(ab, 'vision'))}</p>
              <p><b>${t('ミッション')}</b><br>${esc(nm(ab, 'mission'))}</p>` : ''}
              <p><b>${t('誠実さの約束')}</b></p>
              <ul class="orules">
                <li>${t('課題とテストは、自分の力で取り組みます。人やAIに代わりに解いてもらいません。')}</li>
                <li>${t('まちがいも、正直な記録として受け入れます。')}</li>
                <li>${t('約束を破ったときは、規定どおり謹慎や退学になることがあります。')}</li>
              </ul>
              <p class="small"><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a></p>
              <label class="ckrow"><input type="checkbox" id="readOk"> <span>${t('理念と誠実さの約束を読みました')}</span></label></li>
            <li><h2>${t('約束を書き写す')}</h2>
              <div class="pledgebox"><p class="ptext" id="ptext">${esc(vow)}</p>
                <label class="fld"><span>${t('上の約束を、そのまま書き写してください')}</span><textarea id="vow" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea></label>
                <p class="small pmatch" id="pmatch" aria-live="polite"></p></div></li>
            <li><h2>${t('名前を書いて署名する')}</h2>
              <label class="fld"><span>${t('あなたの名前')}</span><input id="nm" maxlength="30" autocomplete="name" value="${esc(myName())}"></label>
              <div class="sigbox"><canvas id="pad" aria-label="${t('署名欄：指やマウスで名前を書きます')}"></canvas><span class="sigx" aria-hidden="true">✕</span></div>
              <div class="sigrow"><span class="small">${t('指やマウスで、署名欄に名前を書きます')}</span><button class="back" id="padClr" type="button">${t('書き直す')}</button></div></li>
          </ol>
          <dl class="lfacts"><div><dt>${t('日付')}</dt><dd>${esc(dLong(today()))}</dd></div><div><dt>${t('学籍番号')}</dt><dd>${esc(r.student.id)}</dd></div></dl>
          <p class="small">${t('名前と署名はこの端末にだけ残ります。')}</p>
        </div>
        <p class="small sgleft" id="sgleft" aria-live="polite"></p>
        <button class="go big" id="sign" disabled>✍ ${t('署名して入学する')}</button>
        <button class="link" id="later">${t('あとで署名する')}</button>
      </section>`;
    const $$ = id => document.getElementById(id), sg = $$('sign');
    let same = false, ink = 0;
    const ok = () => {
      const left = [!$$('readOk').checked && t('理念を読む'), !same && t('約束を書き写す'), !$$('nm').value.trim() && t('名前'), ink < 40 && t('署名')].filter(Boolean);
      sg.disabled = left.length > 0; $$('sgleft').textContent = left.length ? t('あと：{0}', left.join(' · ')) : '✓ ' + t('署名できます');
    };
    copyCheck($$('vow'), $$('pmatch'), vow, v => { same = v; ok(); });
    $$('nm').oninput = ok; $$('readOk').onchange = ok;
    const pad = sigPad($$('pad'), n => { ink = n; ok(); });
    $$('padClr').onclick = () => pad.clear();
    $$('later').onclick = home;
    sg.onclick = () => {
      const name = $$('nm').value.trim(); setName(name);
      let img = ''; try { img = $$('pad').toDataURL('image/png'); } catch (e) { /* なし */ }
      const rec = { vow, woop: '', name, sig: img, date: today(), at: new Date().toISOString(), id: r.student.id, lang: uiLang() };
      try { localStorage.setItem(VOWKEY, JSON.stringify(rec)); } catch (e) { try { rec.sig = ''; localStorage.setItem(VOWKEY, JSON.stringify(rec)); } catch (e2) { /* なし */ } }
      r.pledge = today(); save(); tone([523, 659, 784], 0.12);
      letterScreen(after, true);
    };
    ok(); apFrame(); window.scrollTo(0, 0);
  }
  function letterScreen(after, fresh) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), r = regOf(p), yr = Math.min(4, Math.ceil((r.term || 1) / 2)), go = typeof after === 'function' ? after : null;
    if (!signedOk(p)) return signScreen(go);
    if (!r.student) { r.student = { id: 'TU-' + today().slice(0, 4) + '-' + String(1000 + Math.floor(Math.random() * 9000)), date: today() }; save(); }
    const v = myVow(), inSync = window.langSync && window.langSync.state.user;
    app.innerHTML = `
      <section class="admit letter">
        ${fresh ? `<p class="lead">🎓 ${t('署名しました。ようこそ、現来書院へ。')}</p>` : ''}
        <div class="idcard">${LOGO}<div>
          <p class="uni">TOWANA UNIVERSITY</p>
          <p class="nm">${esc(myName() || t('学生'))}</p>
          <p class="small">${esc(r.student.id)} · ${esc(nm(p, 'dept'))} · ${t('{0}年生', yr)}</p>
          <p class="small">${t('入学')} ${esc(dShort(r.student.date))}</p></div></div>
        <div class="paper sigrec">
          <p class="stamp">✓ ${t('署名済み')}</p>
          <h2>${t('入学の署名の記録')}</h2>
          <dl class="lfacts">
            <div><dt>${t('署名した日')}</dt><dd>${esc(dLong(v.date || r.pledge))}</dd></div>
            <div><dt>${t('学籍番号')}</dt><dd>${esc(v.id || r.student.id)}</dd></div>
            <div><dt>${t('学科')}</dt><dd>${esc(nm(p, 'dept'))}</dd></div>
          </dl>
          ${v.vow ? `<p class="vow">“${esc(v.vow)}”</p>` : ''}
          ${v.sig && /^data:image\/png;base64,/.test(v.sig) ? `<img class="sigimg" src="${v.sig}" alt="${t('署名')}">` : ''}
          <p class="signm">${esc(v.name || myName() || '')}</p>
          <p class="small">${t('この記録はこの端末にだけ残ります。')}</p>
        </div>
        ${inSync ? '' : `<h2 class="group">${t('記録を守る（ログイン）')}</h2>${acctHtml()}`}
        <button class="go big" id="toReg">${go ? t('授業へ進む') : (r.terms || {})[r.term] ? t('My Campus へ') : t('科目選択へ')}</button>
      </section>`;
    bindAcct();
    document.getElementById('toReg').onclick = go || ((r.terms || {})[r.term] ? home : regScreen);
    window.scrollTo(0, 0);
  }
  /* ページごとの URL（2026-12-03 ひびき「各ページにURLを指定、移動しやすく。ただ、不正防止機能はいれる」）
     #home #register #transcript #mypage #entrance-report #syllabus/<科目>。課とテストには URL を作らない（途中から入れない）。
     どの URL も、入学しているか・謹慎中でないかなど、ふだんの画面と同じ確かめを通る。課やテストのあいだの「もどる」は止める */
  /* 3つのページを別の URL に（2026-12-05 ひびき「大学ページと学習ページ、学科ページを別に置く」「学習ページは univ/learn に」）
     大学 /univ/（#univ）・学科 /univ/dept/#<学科>・学習 /univ/learn/#home など。学科と学習のページは boot.js が index.html を読みこむ（window.TW_PAGE）。
     ちがうページの画面に移る時は、そのページの URL を開く。古い URL（/univ/#home・/univ/#dept/la）は新しい URL へ転送 */
  // 大学のサイト（2026-12-06 ひびき「大学ページは本当に大学ページのように」→ 5つの別ページ）：トップ /univ/ と、大学案内・学部と学科・入学・学生生活・お知らせ
  const UPG = ['about', 'academics', 'admissions', 'students', 'news'];   // 学生生活 → 在学生の方へ（2026-12-06 ひびき「おすすめで」「ここに結構多くをいれたらいいかも」。URL は /univ/students/、古い /univ/life/ は転送）
  // 大学案内の下位ページ（2026-12-06 ひびき「理念とか使命とか別ページとして独立」）：/univ/about/<id>/（window.TW_PAGE = 'about/<id>'）
  const FOUNDER = 'とわなにか';   // 創立者のことばの署名（2026-12-07 ひびき：ひらがなだけ。とわ＝と＋和（和音の和）、なにか＝ひらがな。カードで「とわなにか」）
  const ABOUT_SUB = [['founder', '創立者のことば', 'なぜ、現来書院をつくるのか'], ['philosophy', '理念', 'Wonder（気づき）― なぜ？とありがとう'], ['mission', '使命', 'この大学がすることと、学び方'], ['values', '価値', '大切にする4つのこと'], ['promises', '3つの約束', '授業・成績・誠実さ'], ['identity', '校章と色', '双葉の校章と、海と空の色'], ['organization', '大学の組織', '9つの大学と、学部・学科']];   // 大学の組織（2026-12-07 ひびき「これは大学ページでもあった方がいい」）   // 学年暦は 在学生の方へ に移した（2026-12-06）
  /* 大学のサイトの基本の形（2026-12-06 ひびき「学部と学科も大学案内みたいに下位ページをつかい、それを基本サイト構成とする」）：
     上のメニューのページ＝目次、中身は1つずつ別のページ（/univ/<ページ>/<id>/）。左の案内はその下位ページへのリンク。
     例外：入学は1ページ（新入生と編入生をまとめる、2026-12-06 ひびき）、お知らせは一覧。下位ページを足す時はフォルダ（index.html）も作る */
  const PSUB = {
    about: ABOUT_SUB,
    academics: [['gen', '教養学部', ''], ['hum', '人文学部', ''], ['soc', '社会科学部', ''], ['nat', '理学部', ''], ['eng', '工学部', ''], ['bus', '経営学部', ''], ['law', '法学部', ''], ['edu', '教育学部', ''], ['art', '芸術学部', '']],   // 並びは Arts & Sciences → Professional Schools（2026-12-07）   // 学位のページはなくした（2026-12-06 ひびき「学部と学科に学位もなくして」）。degrees/ は卒業要件へ転送
    admissions: [['freshman', '新入生', '1年から・入学までの流れ'], ['transfer', '編入生', '2年編入・3年編入・認定する単位'], ['requirements', '募集要項', '募集する課程・出願資格・定員・日程'], ['exam', '入学試験', '入学試験・編入試験・合格の基準'], ['fees', '学費', '入学金・授業料・試験料'], ['faq', 'よくある質問', '出願・試験・単位・お金']],   // 6つに（2026-12-06 ひびき「メニューが１０こくらいあるみたいだけど、数をへらして」）：出願の流れは新入生・編入生へ、日程は募集要項へ
    students: [['portal', '学生のページ', 'マイ学習・成績・学籍・卒業・マイページ'], ['courses', '履修と成績', '科目の登録・成績・単位認定・学年暦'], ['status', '学籍と卒業', '在学・休学・退学・卒業要件・証明書'], ['support', '学びのサポート', '学び方・道具・使いやすさ・ログイン・相談'], ['rules', '規則とよくある質問', '学則と誠実さ・よくある質問']]
  };
  /* 3つめの段（2026-12-06 ひびき「メニューが１０こくらいあるみたいだけど、数をへらして」「在学生の方への下メニューからまた下メニューもべつページで区分して」）：
     在学生の方へは5つにまとめ、その下の項目は別のページ /univ/students/<まとめ>/<項目>/（TW_PAGE も3段）。左の案内では、いまのまとめの下に項目を出す */
  const KIDS = { students: {
    courses: [['registration', '履修', '科目の登録・単位の上限・取り消し'], ['grades', '成績・GPA・再試験', '成績のつけ方・GPA・期末の再試験・取り直し'], ['credit', '単位認定', '編入・ほかの大学の成績・試験で単位'], ['calendar', '学年暦', '年4回の学期と、その期間']],
    status: [['basics', '在学と休み中', '入学・在学・休み中'], ['leave', '休学', '1〜2学期休む届け出・復学'], ['quit', '退学と再入学', '退学の届け出・除籍・再入学'], ['disc', '処分と改ざん', '誠実さの違反・試験と記録の改ざん'], ['requirements', '卒業要件', '必要な単位・専攻ごとの単位・編入の単位'], ['certificates', '証明書', '成績証明書・卒業証明書の印刷']],
    support: [['learning', '学び方のサポート', '時間の使い方・試験の準備・書くこと'], ['tools', '学びの道具', '今日の復習・物語・適性ラボ'], ['access', '使いやすさ', '文字の大きさ・暗い画面・音と読み上げ'], ['account', 'ログインと記録', 'ログイン・パスワード・端末を変えるとき'], ['help', '相談', '困ったとき・休けい・学び方の工夫']],
    rules: [['code', '学則と誠実さ', '学業上の誠実さ・改ざんの決まり・利用規約'], ['faq', 'よくある質問', '費用・学位・時間など']] } };
  const [TW0, TW1, TW2] = String(window.TW_PAGE || '').split('/');
  const PAGE = ['learn', 'dept'].concat(UPG).includes(TW0) ? TW0 : 'univ';
  const SUB = (PSUB[PAGE] && PSUB[PAGE].some(x => x[0] === TW1)) || (PAGE === 'admissions' && TW1 === 'apply') ? TW1 : '';   // 出願は入学の下 /univ/admissions/apply/（2026-12-06 ひびき「入学ページと学習ページを区分する」）
  const SUB2 = SUB && KIDS[PAGE] && KIDS[PAGE][SUB] && KIDS[PAGE][SUB].some(x => x[0] === TW2) ? TW2 : '';
  const BASE = new URL(PAGE === 'univ' ? './' : SUB2 ? '../../../' : SUB ? '../../' : '../', location.href).pathname.replace(/index\.html$/, '');
  const LEARN_K = ['home', 'dash', 'know', 'lab', 'music', 'review', 'map', 'register', 'transcript', 'status', 'grad', 'mypage', 'syllabus', 'course', 'entrance-report', 'aptitude', 'tree'];
  const pageOf = h => { const k = String(h || '').split('/')[0]; return LEARN_K.includes(k) ? 'learn' : k === 'dept' ? 'dept' : UPG.includes(k) ? k : 'univ'; };
  const hashIn = h => pageOf(h) === 'dept' ? String(h).split('/')[1] || '' : UPG.includes(pageOf(h)) ? '' : h || '';
  const urlOf = h => { const pg = pageOf(h), x = hashIn(h), sb = UPG.includes(pg) ? String(h).split('/').slice(1, 3).filter(Boolean).join('/') : ''; return BASE + (pg === 'univ' ? '' : pg + '/') + (sb ? sb + '/' : '') + (x ? '#' + x : ''); };
  const curHash = () => { if (UPG.includes(PAGE)) return PAGE + (SUB ? '/' + SUB : '') + (SUB2 ? '/' + SUB2 : ''); const x = decodeURIComponent(location.hash.slice(1)); return PAGE === 'dept' && x && !x.startsWith('dept/') ? 'dept/' + x : x; };
  let routing = false;
  function setHash(h) {
    queueMicrotask(paintTabs);
    if (pageOf(h) !== PAGE) { try { (routing ? location.replace : location.assign).call(location, urlOf(h)); } catch (e) { /* なし */ } return; }
    if (routing) return;
    const want = hashIn(h) ? '#' + hashIn(h) : '';
    if (location.hash === want) return;
    try { history.pushState(null, '', location.pathname + location.search + want); } catch (e) { /* なし */ }   // <base> があるので、いつも完全なパスで
  }
  function route() {
    const [k, arg] = curHash().split('/'), p = pack(), ok = !!p && isUni(p) && phase(p) !== 'new';
    // 古い URL の転送：大学のページの #home や #dept/la は、学習・学科のページへ
    if (PAGE === 'univ' && k && pageOf(k) !== 'univ') return location.replace(urlOf(curHash()));
    if (PAGE === 'univ' && !k && ok) return location.replace(urlOf('home'));   // 入学している人が /univ/ を開くと学習ページへ
    // 学習ページは入学した学生だけ。まだの人は入学のページへ（2026-12-06 ひびき「入学ページと学習ページを区分する」）
    if (PAGE === 'learn' && !ok && !['mypage', 'aptitude'].includes(k)) return location.replace(urlOf('admissions'));
    try { document.documentElement.lang = PAGE === 'learn' && !UPG.includes(k) ? uiLang() : 'ja'; } catch (er) { /* なし */ }   // 2026-12-16 総レビュー：大学のサイトは日本語、学習ページは画面の言語（ja/en）を html の lang に。読み上げ・検索のため
    routing = true;
    if (ok) { try { exmSync(p); } catch (e) { /* なし */ } }   // 講ごとの免除（覚えている講）を、ページを出す前に
    try {
      if (k === 'admissions' && arg === 'apply') { const d = decodeURIComponent(location.hash.slice(1)); return applyScreen(PACKS[d] ? d : undefined); }
      if (k === 'home' && p) return home();
      if (k === 'univ') return chart();
      if (UPG.includes(k)) return uniSite(k, arg);
      if (!k && ok && PAGE === 'learn') return home();
      if (k === 'dept' && PACKS[arg] && isUni(PACKS[arg])) return deptPage(arg);
      if (k === 'review' && ok) return reviewPage();
      if (k === 'dash' && ok) return dashPage();
      if (k === 'know' && ok) return knowPage(arg || 'find');
      if (k === 'lab' && ok) return labPage(arg || 'sim');
      if (k === 'music' && ok) return musicPage(arg || 'sing');
      if (k === 'map' && ok) return mapPage(arg);
      if (k === 'register' && ok) return regScreen();
      if (k === 'transcript' && ok) return arg === 'import' ? importPage() : arg === 'me' ? selfPage() : transcript();
      if (k === 'tree' && ok && p.id === UNI) return treePage();
      if (k === 'grad' && ok) return arg === 'sim' ? simPage() : arg === 'rules' ? gradRulesPage() : gradPage();
      if (k === 'status' && ok) { const s0 = enrollInfo(pack()).st; return arg === 'fee' ? feePage() : arg === 'major' && p && p.id === UNI ? planPage() : arg === 'leave' && ['in', 'rest'].includes(s0) ? leavePage() : arg === 'quit' && ['in', 'rest', 'leave'].includes(s0) ? quitPage() : statusPage(); }
      if (k === 'mypage') return myPage(arg);
      if (k === 'aptitude' && p && isUni(p)) return S.apt ? aptProfile(home) : aptLab();
      if (k === 'entrance-report' && ok && regOf(p).place) return placeReport();
      if (k === 'syllabus' && ok && arg && infoOf(p, arg)) return syllabus(arg);
      if (k === 'course' && ok && arg && infoOf(p, arg)) return courseScreen(arg);
      return chart();
    } finally { routing = false; }
  }
  window.addEventListener('popstate', () => {
    if (R) { try { history.pushState(null, '', location.href); } catch (e) { /* なし */ } return; }   // 課・テストの途中は、もどるで抜けない
    route();
  });
  /* 期限は科目ごと（2026-12-30）：期限（runOf の end）を過ぎた科目だけ F。学期は成績表の区切り：
     学年暦の最終日（次のクォーターの終わり）を過ぎ、終えた科目か F が1つでもあれば区切り、途中の科目は次の学期へ続く。1つも終わっていなければ、終わるまで区切らない（空の学期を作らない） */
  function autoEnd(p) {
    if (!isUni(p)) return null; const r = regOf(p), n = r.term, d = (r.dates || {})[n], list = (r.terms || {})[n];
    if (!list || !list.length || r.closed[n]) return null;
    let ch = runSync(p, r); const late = list.filter(id => liveNow(p, id) && (runOf(r, id) || {}).over);
    if (late.length) { r.fails[n] = (r.fails[n] || []).concat(late); ch = true; }
    const c = late.length && termReady(p) ? closeTerm(p) : d && d.e < today() && list.some(id => !liveNow(p, id)) ? closeTerm(p, true) : null;
    if (c || ch) save(); return c;
  }
  /* 学習ダッシュボード（2026-12-13 生涯学習基盤の計画 08・09・11〜15）：中身は js/dash.js（新しい機能は別のファイルに。計画 02）。
     ここは画面の枠と、dash.js に渡す小さな窓口（twApi）だけ */
  const dlText = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: (type || 'text/plain') + ';charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
  const twApi = () => ({ S, p: pack(), t, esc, nm, today, shiftDay, regOf, infoOf, sjInfo, subjectDone, earned, knowU, passed, reviewList, nextUnit: contUnit, startUnit, startReview, save, GAP, KEEP, courseScreen, urlOf, home, passage: u => passageHtml(u, true), download: dlText, exportJson: exportRec, items: () => itemsOf(pack()), itemR, jaC, shuffle, isUni, makeQ, readQ, unitById, jaU, dLong, focus, app, uMin, bodyHtml, addTime });
  // ライブラリ（2026-12-13 計画 16〜20）：中身は js/know.js。#know/find（横断検索）・dict（知識図鑑）・map（つながり）・note（ノート）
  // 研究・実践（2026-12-13 計画 25〜32）：中身は js/lab.js。#lab/sim・rs・refs・pr・pf・out
  function labPage(tab, arg) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('lab/' + tab);
    const A = twApi();
    app.innerHTML = `<section class="home transcript gr2 lab"><div class="where"><button class="back" id="lbBack">← <span class="ql">${t('ライブラリ')}</span></button><b class="tt">${t('研究・実践')}</b></div>${window.TW_LAB ? window.TW_LAB.html(A, tab, arg) : ''}</section>`;
    document.getElementById('lbBack').onclick = () => knowPage('find'); if (window.TW_LAB) window.TW_LAB.bind(A, labPage, tab, arg);
    paintTabs(); window.scrollTo(0, 0);
  }
  // ミュージック（2026-12-22）：声でクラシックを歌う練習スタジオ。中身は js/music.js。#music/sing・vocal・pitch・log
  function musicPage(tab) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('music/' + tab);
    const A = twApi();
    app.innerHTML = `<section class="home transcript gr2 music"><div class="where"><button class="back" id="muBack">← <span class="ql">${t('ライブラリ')}</span></button><b class="tt">${t('ミュージック')}</b></div>${window.TW_MUSIC ? window.TW_MUSIC.html(A, tab) : ''}</section>`;
    document.getElementById('muBack').onclick = () => knowPage('find'); if (window.TW_MUSIC) window.TW_MUSIC.bind(A, musicPage, tab);
    paintTabs(); window.scrollTo(0, 0);
  }
  function knowPage(tab, q) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('know/' + tab);
    const A = twApi();
    app.innerHTML = `<section class="home transcript gr2 know">${libNav('know/' + tab)}${window.TW_KNOW ? window.TW_KNOW.html(A, tab, q) : ''}</section>`;
    if (window.TW_KNOW) window.TW_KNOW.bind(A, knowPage, tab, q);
    paintTabs(); if (!q) window.scrollTo(0, 0);
  }
  // 計画 24：学習の主な場所へ1回で（つづき・復習・ダッシュボード・ライブラリ・検索）。ダッシュボードとライブラリの上に
  // 「記録」の4つと「ライブラリ」の中の行き先。どちらも上に1組だけ出す（前の twNav は8つの横すべりで、スマホでは3つしか見えなかった）
  const subNav = (label, list, cur) => `<nav class="subnav" aria-label="${label}">${list.map(([h, l, href]) => `<a href="${href || urlOf(h)}"${h === cur ? ' class="on" aria-current="page"' : ''}${/^know\//.test(h) ? ` data-ktab="${h.slice(5)}"` : ''}>${l}</a>`).join('')}</nav>`;
  const recNav = cur => isUni(pack()) ? subNav(t('記録'), [['dash', t('学習')], ['transcript', grName()], ['status', t('学籍')], ['grad', t('卒業')]], cur) : '';
  const libNav = cur => subNav(t('ライブラリ'), [['know/find', t('検索')], ['know/dict', t('知識図鑑')], ['know/map', t('つながり')], ['know/note', t('ノート')]].concat(pack().id === UNI ? [['tree', t('教養学ツリー')]] : [], window.TW_LAB ? [['lab', t('研究・実践')]] : [], [['music', t('ミュージック'), BASE + 'music/']]), cur);
  function dashPage() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead(); setHash('dash');
    const A = twApi();
    app.innerHTML = `<section class="home transcript gr2 dash">${recNav('dash')}${window.TW_DASH ? window.TW_DASH.html(A) : ''}</section>`;
    if (window.TW_DASH) window.TW_DASH.bind(A, dashPage);
    paintTabs(); window.scrollTo(0, 0);
  }
  function home() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    { const p0 = pack(), c0 = p0 && autoEnd(p0); if (c0) autoEnd.last = { c: c0, at: Date.now() }; const L = autoEnd.last; if (L && Date.now() - L.at < 1200) return termEndScreen(L.c); }   // 開いた直後に home が2回呼ばれても、終わった学期の画面を出す
    setHash('home');
    const p = pack(), xp = lxpOf(p.id), lv = level(xp), isle = isleOf(p), a = lvStart(lv), b = lvStart(lv + 1), q = quest();
    const rv = reviewList(), rv3 = rv.filter(it => it.star === 3).length;
    const qv = { xp: q.xp, combo: q.combo, rush: q.rush };
    const qdone = QUESTS.filter(x => qv[x.id] >= x.goal).length;
    if (isUni(p) && dismissed(p)) return integBlock(p);
    if (isUni(p) && phase(p) === 'new') return goApply(p.id);   // 入学していない人は、入学のページの出願へ（学習ページには入らない）
    const uni = isUni(p), nu = nextUnit(p), cl = curLevel(p), g = 0;
    let n = 0;
    // 下の大きいボタン：申請がまだ → 科目選択、編入学テストを受けられる → テスト、復習がたまった → 復習、ほかは続き
    const r0 = uni ? regOf(p) : null, ph = uni ? phase(p) : '';
    const needReg = uni && (ph === 'study' || ph === 'ext') && !r0.terms[r0.term];
    const canX = uni && ph === 'xfer' && xferReady(p);
    const goLabel = needReg ? t('科目選択') : canX ? t('編入学テスト') : rv.length >= 5 ? t('復習 {0}問', Math.min(rv.length, ROUND)) : t('つづき：') + esc(nm(nu));
    const goAct = () => needReg ? regScreen() : canX ? startXfer() : rv.length >= 5 ? startReview() : startUnit(nu.id);
    const unitCard = (u, list) => {
      n++;
      const open = unitOpen(u), got = S.units[S.lang + '|' + u.id] || 0;
      return `<li><button class="unit ${got ? 'done' : ''} ${u === nu ? 'next' : ''}" data-u="${u.id}" ${open ? '' : 'disabled'}>
        <span class="uicon ${/^[\w\-À-ɏ]+$/.test(u.icon) ? 'txt' + (u.icon.length > 3 ? ' long' : '') : ''}" aria-hidden="true">${open ? esc(u.icon) : '🔒'}</span>
        <span class="utext"><span class="uno">${t('島 {0}', n)}</span><span class="uname">${esc(nm(u))}</span></span>
        ${got >= 2 && uni ? `<span class="uex">✓ ${t('できた！')}</span>` : uni ? '' : `<span class="ustars" aria-label="${t('星 {0}', got)}">${stars(got)}</span>`}</button></li>`;
    };
    if (uni) return campusHome(p, unitCard, nu, rv);
    app.innerHTML = `
      <section class="home split">
        <div class="side">
        <div class="where">
          <button class="back" id="toChart" aria-label="${t('海図へもどる')}">⚓</button>
          <span class="imark sm" style="--h:${isle.hue}" aria-hidden="true">${esc(isle.mark)}</span>
          <div class="wlv">
            <p><b>${esc(pname(p))}</b>${p.unofficial ? `<small class="unoff">${t('非公式')}</small>` : ''}${SHOW_LV ? ` <small>Lv ${lv} ${title(lv)}</small>` : ''}</p>
            ${SHOW_LV ? `<div class="xpbar"><span style="width:${Math.round((xp - a) / (b - a) * 100)}%"></span></div>` : ''}
          </div>
          ${p.levels ? `<button class="back tr-b" id="toTr">${grName()}</button>` : ''}
          ${uni && window.TW_DASH ? `<a class="back tr-b" href="${urlOf('dash')}">📊 ${t('ダッシュボード')}</a>` : ''}
          ${uni && window.TW_KNOW ? `<a class="back tr-b" href="${urlOf('know')}">📚 ${t('ライブラリ')}</a>` : ''}
          ${uni && window.TW_LAB ? `<a class="back tr-b" href="${urlOf('lab')}">🧪 ${t('研究・実践')}</a>` : ''}
          <a class="back tr-b" href="${BASE}music/">🎵 ${t('ミュージック')}</a>
        </div>
        ${uni ? uniSide(p) : ''}
        <div class="modes">
          <button class="mode ${rv.length ? 'due' : ''}" id="review" ${rv.length ? '' : 'disabled'}><b>${t('復習')}</b><span>${rv.length ? `${t('今日 {0}問', rv.length)}${rv3 ? ` · ★★★ ${rv3}` : ''}` : t('今日の分はなし')}</span></button>
          <button class="mode" id="rush"><b>${t('60秒ラッシュ')}</b><span>${t('ベスト {0} 点', S.rush[S.lang] || 0)}</span></button>
        </div>
        ${SHOW_LV ? '' : '<!--'}<details class="quests"><summary>${t('今日のクエスト')} <span class="qdots">${QUESTS.map(x => qv[x.id] >= x.goal ? '●' : '○').join('')}</span> <span class="tag">${q.bonus ? t('宝箱 受けとり済み') : `${qdone}/3 · ${t('宝箱 +30')}`}</span></summary>
          <ul>${QUESTS.map(x => { const v = Math.min(x.goal, qv[x.id]); return `<li class="${v >= x.goal ? 'ok' : ''}"><span class="chk">${v >= x.goal ? '✓' : ''}</span>${t(x.text)}<span class="cnt">${v}/${x.goal}</span></li>`; }).join('')}</ul>
        </details>${SHOW_LV ? '' : '-->'}
        ${p.unofficial ? `<p class="unoff-note">${t('このコースは非公式です。自分たちで作った「規則的な英語のつづり」の実験で、実際の英語のつづりではありません。')}</p>` : ''}
        ${p.reform ? `<details class="rules"><summary>${t('{0}の決まり（同じ音はいつも同じつづり）', esc(pname(p)))}</summary><p>${esc(nm(p, 'about'))}</p>
          <table>${p.rules.map(([l, d]) => `<tr><th>${esc(l)}</th><td>${esc(d)}</td></tr>`).join('')}</table></details>` : ''}
        </div>
        <div class="mainc">
        ${uni ? uniHome(p, unitCard) : curriculum(p).map(l => { const c = credits(p, l); const open = l === cl; return `<details class="level" data-lv="${esc(l.id)}" ${open ? 'open' : ''}>
          <summary><b>${esc(lvName(l))}</b>${c[1] ? `<span class="cr">${t('{0}/{1} 単位', c[0], c[1])}</span>` : ''}</summary>
          ${l.subjects.filter(sj => !sj.soon).map(sj => `<ul class="units">${sj.units.map(u => unitCard(u)).join('')}</ul>`).join('')}
        </details>`; }).join('')}
        ${uni ? '' : `<p class="foot">${t('1ラウンド10問・約3分。最後の1問は XP 2倍。正解した語も、1日・2日・4日…と間をあけて復習に戻ってきます。')}</p>`}
        </div>
        <div class="cta"><button class="go big" id="go">▶ ${goLabel}</button></div>
      </section>`;
    app.querySelectorAll('.unit').forEach(b => b.onclick = () => startUnit(b.dataset.u));
    document.getElementById('toChart').onclick = chart;
    const tb = document.getElementById('toTr'); if (tb) tb.onclick = transcript;
    if (uni) bindUni(p);
    app.querySelectorAll('[data-crs]').forEach(b => b.onclick = () => courseScreen(b.dataset.crs));
    app.querySelectorAll('[data-test]').forEach(b => b.onclick = () => startTest(b.dataset.test));
    app.querySelectorAll('[data-final]').forEach(b => b.onclick = () => prepScreen(b.dataset.final));
    app.querySelectorAll('[data-prep]').forEach(b => b.onclick = () => prepScreen(b.dataset.prep));
    app.querySelectorAll('[data-syl]').forEach(b => b.onclick = () => syllabus(b.dataset.syl));
    app.querySelectorAll('[data-cbe]').forEach(b => b.onclick = () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('はじめる？ 1回だけ。80 で単位、とどかなければ授業で'); return; } startCbe(b.dataset.cbe); });
    app.querySelectorAll('[data-inc]').forEach(b => b.onclick = e => { e.stopPropagation(); const r = regOf(pack()); r.inc = r.inc || {}; r.inc[b.dataset.inc] = r.term; regTouch(r); save(); home(); });
    app.querySelectorAll('details.level').forEach(d => d.addEventListener('toggle', () => { if (d.open && /^S/.test(d.dataset.lv)) { S.openLv = S.openLv || {}; S.openLv[p.id] = d.dataset.lv; save(); } }));
    document.getElementById('review').onclick = startReview;
    document.getElementById('rush').onclick = startRush;
    document.getElementById('go').onclick = goAct;
    save();
  }


  /* ---------- 海図（言語えらび） ---------- */
  const ISLES = {
    zh: { title: '紅灯の島', mark: '中', x: 28, y: 34, hue: '#c8553d' },
    en: { title: '霧笛の島', mark: 'A', x: 68, y: 64, hue: '#3d7cc8' },
    nen: { title: 'まぼろしの島', mark: '新', x: 72, y: 18, hue: '#8a7bd1' }
  };
  function isleOf(p) {
    const i = Object.keys(PACKS).indexOf(p.id);
    return ISLES[p.id] || { title: p.name + 'の島', mark: p.name[0], x: 22 + (i * 31) % 56, y: 28 + (i * 29) % 46, hue: '#4f8a6b' };
  }
  function packStats(p) {
    const list = groups(p).flatMap(g => g.list);
    const got = list.reduce((a, u) => a + (S.units[p.id + '|' + u.id] || 0), 0);
    const learned = itemsOf(p).filter(it => (S.items[it.k] || {}).box >= 2).length;
    return { got, max: list.length * 3, learned, total: itemsOf(p).length };
  }
  /* ---------- ログイン（sync.js）：だれでも。ログインしなくても遊べる ---------- */
  // サーバーに保存できたか（2026-12-11 ひびき「学習データは常にサーバーとかに乗せるほうが良い」）：最後に保存できた時刻を見せる。できない時は自動でもう一度送る
  const hm = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const cloudLine = st => st.status === 'loading' ? t('記録を読み込み中…')
    : st.status === 'error' ? t('サーバーに保存できていません。自動でもう一度送ります（この端末には残っています）')
    : st.saved ? t('サーバーに保存ずみ（{0}）。別の端末でも続きから', hm(st.saved)) : t('記録はクラウドにも保存中。別の端末でも続きから');
  function acctHtml() {
    const ls = window.langSync, st = ls ? ls.state : { status: 'off' };
    if (!ls) return `<div class="acct"><p class="small">${t('ログインは読み込み中か、使えません。記録はこの端末に残ります。')}</p></div>`;
    if (st.user) return `<div class="acct in"><p><b>${esc(st.user.name || t('ログイン中'))}</b> · ${cloudLine(st)}</p>
      <button class="back" id="logout">${t('ログアウト')}</button></div>`;
    return `<div class="acct"><p>${t('<b>ログイン</b>すると、記録をクラウドにも保存して、別の端末でも続きから遊べます。しなくても遊べます。')}</p>
      <button class="go" id="gLogin">${t('Google でログイン')}</button>
      <details class="mail"><summary>${t('メールでログイン・登録')}</summary>
        <input id="mMail" type="email" autocomplete="email" placeholder="${t('メールアドレス')}">
        <input id="mPass" type="password" autocomplete="current-password" placeholder="${t('パスワード（6文字以上）')}">
        <div class="row"><button class="go ghost" id="mIn">${t('ログイン')}</button><button class="go ghost" id="mUp">${t('新しく登録')}</button></div>
        <button class="back" id="mReset">${t('パスワードを忘れた')}</button>
      </details>
      <p class="small" id="acctMsg" aria-live="polite"></p>
      <p class="small">${t('クラウドに置くのは学習の記録と、マイページで選んだ項目だけです。名前やメールアドレスは保存しません。')}</p></div>`;
  }
  function bindAcct() {
    const ls = window.langSync; if (!ls) return;
    const $ = id => document.getElementById(id), msg = s => { const m = $('acctMsg'); if (m) m.textContent = s; };
    const ERR = { 'auth/invalid-email': 'メールアドレスの形を確かめてください。', 'auth/missing-password': 'パスワードを入れてください。', 'auth/weak-password': 'パスワードは6文字以上にしてください。', 'auth/email-already-in-use': 'このメールはもう登録されています。「ログイン」を押してください。', 'auth/invalid-credential': 'メールかパスワードがちがいます。', 'auth/too-many-requests': 'しばらく待ってからもう一度どうぞ。', 'auth/unauthorized-domain': 'このページはまだログインに登録されていません。' };
    const run = f => async () => { msg(''); try { await f(); } catch (e) { msg(t(ERR[e && e.code] || 'ログインできませんでした。もう一度お試しください。')); } };
    const mail = () => ($('mMail').value || '').trim(), pass = () => $('mPass').value || '';
    if ($('logout')) $('logout').onclick = run(() => ls.logout());
    if ($('gLogin')) $('gLogin').onclick = run(() => ls.google());
    if ($('mIn')) $('mIn').onclick = run(() => ls.mailLogin(mail(), pass()));
    if ($('mUp')) $('mUp').onclick = run(() => ls.mailSignup(mail(), pass()));
    if ($('mReset')) $('mReset').onclick = run(async () => { await ls.mailReset(mail()); msg(t('パスワードを決め直すメールを送りました。')); });
  }
  document.addEventListener('lang-user', () => { paintWho(); if (!R) { const a = app.querySelector('.acct'); if (a) { a.outerHTML = acctHtml(); bindAcct(); } } });
  /* 言語えらび：シンプルに、大きなタイルで1タップ（2026-12-02 ひびき「Duolingo みたいに」）。いま開いているのは英語学科だけ。
     ほかは準備中で「学びたい」を押せる（ログインした人の記録に入り、次に開く学科を決める参考に。名前なしの数だけ） */
  // 言語は「地域の言葉」が基準（2026-12-02 ひびき：アメリカ英語、中国語なら北京・広東・上海…）。[id, ランドマーク, 日本語名, 英語名, 地域, 地域（英語）, 群]
  // アメリカ英語はこれ以上分けない（アメリカの地方の英語は教養の科目で）
  const LANGS = [
    ['en', '🗽', 'アメリカ英語', 'American English', 'アメリカ', 'USA', 'en'], ['en-gb', '💂', 'イギリス英語', 'British English', 'ロンドン', 'London', 'en'], ['en-au', '🦘', 'オーストラリア英語', 'Australian English', 'シドニー', 'Sydney', 'en'],
    ['zh', '🏮', '標準中国語', 'Mandarin', '北京', 'Beijing', 'zh'], ['yue', '🌃', '広東語', 'Cantonese', '香港・広州', 'Hong Kong', 'zh'], ['wuu', '🌆', '上海語', 'Shanghainese', '上海', 'Shanghai', 'zh'], ['zh-tw', '🧋', '台湾華語', 'Taiwan Mandarin', '台北', 'Taipei', 'zh'],
    ['ja', '🗼', '日本語', 'Japanese', '東京', 'Tokyo', 'ea'], ['ja-ks', '🏯', '関西弁', 'Kansai Japanese', '大阪', 'Osaka', 'ea'], ['ko', '🌉', '韓国語', 'Korean', 'ソウル', 'Seoul', 'ea'], ['ko-bs', '🌊', '釜山の言葉', 'Busan Korean', '釜山', 'Busan', 'ea'],
    ['es', '💃', 'スペイン語', 'Spanish', 'マドリード', 'Madrid', 'eu'], ['es-mx', '🌮', 'メキシコのスペイン語', 'Mexican Spanish', 'メキシコシティ', 'Mexico City', 'eu'], ['fr', '🥐', 'フランス語', 'French', 'パリ', 'Paris', 'eu'], ['fr-qc', '🍁', 'ケベックのフランス語', 'Quebec French', 'モントリオール', 'Montreal', 'eu'],
    ['de', '🥨', 'ドイツ語', 'German', 'ベルリン', 'Berlin', 'eu'], ['it', '🏛️', 'イタリア語', 'Italian', 'ローマ', 'Rome', 'eu'], ['pt', '🎭', 'ブラジルのポルトガル語', 'Brazilian Portuguese', 'サンパウロ・リオ', 'São Paulo', 'eu'], ['ru', '🪆', 'ロシア語', 'Russian', 'モスクワ', 'Moscow', 'eu'],
    ['vi', '🛵', 'ベトナム語', 'Vietnamese', 'ハノイ', 'Hanoi', 'as'], ['th', '🛕', 'タイ語', 'Thai', 'バンコク', 'Bangkok', 'as'], ['id', '🌴', 'インドネシア語', 'Indonesian', 'ジャカルタ', 'Jakarta', 'as'], ['ar', '🐪', 'エジプトのアラビア語', 'Egyptian Arabic', 'カイロ', 'Cairo', 'as']
  ];
  const LGROUP = [['en', '英語'], ['zh', '中国の言葉'], ['ea', '日本語・韓国語'], ['eu', 'ヨーロッパ・アメリカ大陸'], ['as', 'アジア・中東']];
  const lname = id => { const x = LANGS.find(l => l[0] === id); return x ? (uiLang() === 'ja' ? x[2] : x[3]) : id; };
  const me = () => (S.me = S.me || {});
  const $id = id => document.getElementById(id);
  /* ---------- 適性ラボ（Aptitude Lab）：任意・約8分。作った小さな言語「Lumi」で、音・記憶・パターンの3つを見る（MLAT の考え方）。
     だれにでも合う学び方と目標（話す／読む・聞く、どちらも正式な道）を選ぶため。成績には入らない。2026-12-04 ひびき「適性を開発させる」 ---------- */
  const LUMI = [['mira', '💧', 'water'], ['tolo', '🌳', 'tree'], ['sena', '☀️', 'sun'], ['kubi', '🐟', 'fish'], ['pawa', '🏠', 'house'], ['riko', '🍎', 'apple'], ['neta', '⭐', 'star'], ['dumo', '🐦', 'bird']];
  const LAB_SOUND = [['bano', 'pano', 'bamo'], ['sekiru', 'shekiru', 'sekilu'], ['lomida', 'romida', 'lomita'], ['fenuka', 'henuka', 'fenuga'], ['tsurabi', 'surabi', 'churabi']];
  const LAB_PAT = [
    { ex: [['kubi', '🐟'], ['kubin', '🐟🐟🐟'], ['tolo', '🌳']], q: '🌳🌳🌳', a: 'tolon', bad: ['tolos', 'ntolo'] },
    { ex: [['pawa', '🏠'], ['pawali', 'a small 🏠'], ['dumo', '🐦']], q: 'a small 🐦', a: 'dumoli', bad: ['lidumo', 'dumon'] },
    { ex: [['Ta riko kam.', 'I eat an 🍎.'], ['Ta kubi kam.', 'I eat a 🐟.'], ['vel', 'see']], q: 'I see a 🐦.', a: 'Ta dumo vel.', bad: ['Ta vel dumo.', 'Vel ta dumo.'] },
    { ex: [['Ta kam.', 'I eat.'], ['Ta kamka.', 'I ate.'], ['Ta vel.', 'I see.']], q: 'I saw.', a: 'Ta velka.', bad: ['Ta kavel.', 'Taka vel.'] },
    { ex: [['Ta kam.', 'I eat.'], ['Ta zu kam.', "I don't eat."], ['Ta riko vel.', 'I see an 🍎.']], q: "I don't see an 🍎.", a: 'Ta riko zu vel.', bad: ['Zu ta riko vel.', 'Ta zu riko vel.'] }
  ];
  const LAB_WANT = [['talk', '🗣', 'Talk with people'], ['media', '🎬', 'Shows, music, books'], ['work', '💼', 'Work'], ['travel', '✈️', 'Travel'], ['exam', '📝', 'Tests and school']];
  const labSound = () => hasSynth && !quiet() && !!voiceFor(curLang());
  function aptLab(from) {
    clearInterval(timer); R = null; view = 'home'; focus(true); paintHead(); setHash('aptitude');
    const back = from === 'admit' ? admission : from === 'mypage' ? myPage : home;
    const L = { sc: { sound: 0, mem: 0, pat: 0 }, n: { sound: 0, mem: 0, pat: 0 }, want: [] };
    const shell = (step, body) => {
      app.innerHTML = `<section class="lab"><div class="where"><button class="back" id="labX" aria-label="${t('Close')}">✕</button><b class="tt">${t('Aptitude Lab')}</b>${step ? `<span class="small">${step}</span>` : ''}</div>${body}</section>`;
      $id('labX').onclick = () => { speechSynthesis && hasSynth && speechSynthesis.cancel(); focus(false); back(); };
      window.scrollTo(0, 0);
    };
    const ask = (step, top, opts, right, part, next, extra) => {
      const os = shuffle(opts);
      shell(step, `${top}<div class="opts one">${os.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div>`);
      if (extra) extra();
      app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const ok = os[+b.dataset.i] === right; L.n[part]++; if (ok) L.sc[part]++;
        app.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
        b.classList.add('picked'); setTimeout(next, 280);   // 正誤は見せない（テストではなく、見立てなので）
      });
    };
    // 0. はじめに
    shell('', `${buddy('hi', t("Everyone has a different gift for languages. Let's find yours."))}
      <div class="labi"><p>${t('About 8 minutes. No grades, and no wrong people.')}</p>
      <ol><li>${labSound() ? t('Sound: hear a new word, pick its spelling') : t('Sound: skipped (no audio here)')}</li><li>${t('Memory: learn 8 words, then find them')}</li><li>${t('Patterns: find the rule of a small new language')}</li><li>${t('Your goal')}</li></ol>
      <p class="small">${t('The words come from Lumi, a tiny language we made, so nobody starts ahead.')}</p></div>
      <button class="go big" id="labGo">${t('Start')}</button>`);
    $id('labGo').onclick = () => labSound() ? sound(0) : memStudy();
    // 1. 音（phonetic coding）
    function sound(i) {
      if (i >= LAB_SOUND.length) return memStudy();
      const it = LAB_SOUND[i], w = it[0];
      ask(t('Sound {0} / {1}', i + 1, LAB_SOUND.length), `<p class="labq">${t('Listen. Which spelling did you hear?')}</p><p><button class="go ghost" id="labPlay">🔈 ${t('Play again')}</button></p>`, it, w, 'sound', () => sound(i + 1),
        () => { const play = () => speak(w); play(); $id('labPlay').onclick = play; });
    }
    // 2. 記憶（rote memory）
    function memStudy() {
      shell(t('Memory'), `<p class="labq">${t('Learn these 8 Lumi words. Take your time.')}</p>
        <div class="lumi">${LUMI.map(([w, e]) => `<div><span class="le">${e}</span><b>${w}</b></div>`).join('')}</div>
        <button class="go big" id="labGo">${t('I am ready')}</button>`);
      $id('labGo').onclick = () => mem(0, shuffle(LUMI).slice(0, 6));
    }
    function mem(i, qs) {
      if (i >= qs.length) return pat(0);
      const [w, e] = qs[i], bad = shuffle(LUMI.filter(x => x[0] !== w)).slice(0, 3).map(x => x[0]);
      ask(t('Memory {0} / {1}', i + 1, qs.length), `<p class="labq">${t('Which word means this?')}</p><p class="lumibig">${e}</p>`, [w].concat(bad), w, 'mem', () => mem(i + 1, qs));
    }
    // 3. パターン（文法への感覚・帰納的な学習）
    function pat(i) {
      if (i >= LAB_PAT.length) return want();
      const it = LAB_PAT[i];
      ask(t('Patterns {0} / {1}', i + 1, LAB_PAT.length), `<p class="labq">${t('Look at the examples. Then pick the Lumi for the last one.')}</p>
        <table class="labex"><tbody>${it.ex.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join('')}<tr class="labq2"><td>?</td><td>${esc(it.q)}</td></tr></tbody></table>`,
        [it.a].concat(it.bad), it.a, 'pat', () => pat(i + 1));
    }
    // 4. 使いたい場面と目標
    function want() {
      shell(t('Your goal'), `<p class="labq">${t('What do you want English for? Pick any.')}</p>
        <div class="chipsrow">${LAB_WANT.map(([k, e, l]) => `<button class="fchip" data-k="${k}">${e} ${t(l)}</button>`).join('')}</div>
        <button class="go big" id="labGo">${t('See my profile')}</button>`);
      app.querySelectorAll('.fchip').forEach(b => b.onclick = () => { const k = b.dataset.k; L.want = L.want.includes(k) ? L.want.filter(x => x !== k) : L.want.concat(k); b.classList.toggle('on'); });
      $id('labGo').onclick = result;
    }
    function result() {
      const pc = k => L.n[k] ? Math.round(L.sc[k] / L.n[k] * 100) : null;
      const a = { d: today(), sound: pc('sound'), mem: pc('mem'), pat: pc('pat'), want: L.want };
      a.style = a.sound != null && a.sound >= Math.max(a.mem, a.pat) - 10 ? 'ear' : 'eye';
      const talky = L.want.includes('talk') || L.want.includes('travel'), ready = L.want.includes('media') || L.want.includes('exam');
      a.sug = talky && !ready ? 'speak' : ready && !talky ? 'read' : a.style === 'ear' ? 'speak' : 'read';
      a.goal = (S.apt && S.apt.goal) || a.sug;
      S.apt = a; save(); profile(true);
    }
    function profile(fresh) { focus(false); aptProfile(back, fresh); }
  }
  // 適性のプロフィール：3つの力・合う学び方・目標（話す／読む・聞く）。目標はいつでも変えられる
  function aptProfile(back, fresh) {
    const a = S.apt; if (!a) return aptLab();
    setHash('aptitude');
    const rows = [['sound', '👂', 'Sound ear'], ['mem', '🧠', 'Word memory'], ['pat', '🧩', 'Pattern sense']];
    const top = rows.filter(r => a[r[0]] != null).sort((x, y) => a[y[0]] - a[x[0]])[0];
    const TIP = { sound: 'You catch sounds well. Listen first, shadow, and talk early.', mem: 'You keep words well. Grow your word bank fast, a little every day.', pat: 'You see rules fast. Look at patterns and build your own sentences.' };
    const STY = { ear: ['🎧 Listen first', 'Hear it, say it, then read it. Shadowing and stories fit you.'], eye: ['👀 See first', 'Read it, notice the pattern, then hear and say it. Notes and examples fit you.'] };
    const GOAL = { speak: ['🗣', 'Speak', 'Talk with people. Classes put listening and speaking first.'], read: ['📚', 'Read & listen', 'Understand books, shows and work English. Classes put reading and listening first.'] };
    app.innerHTML = `<section class="lab">
      <div class="where"><button class="back" id="labX" >← <span class="ql">${t('もどる')}</span></button><b class="tt">${t('Your language gift')}</b></div>
      ${buddy(fresh ? 'joy' : 'hi', fresh ? t('Thank you! Here is what I saw.') : t('Here is your profile.'))}
      <div class="aptc"><table class="aptb"><tbody>${rows.map(([k, e, l]) => `<tr><td>${e} ${t(l)}</td><td>${a[k] == null ? `<span class="small">${t('not measured')}</span>` : `<span class="bar"><i style="width:${Math.max(6, a[k])}%"></i></span>`}</td></tr>`).join('')}</tbody></table>
      ${top ? `<p><b>${t('Your strength')}</b> · ${t(TIP[top[0]])}</p>` : ''}
      <p><b>${t(STY[a.style][0])}</b> · ${t(STY[a.style][1])}</p>
      <p class="small">${t('Every part grows with practice. This is a starting point, not a limit.')}</p></div>
      <h2 class="group">${t('Your path')}</h2>
      <p class="small">${t('Both paths are full, official paths with the same credits and degrees. You can change any time.')}</p>
      <div class="paths">${['speak', 'read'].map(k => `<button class="pathc ${a.goal === k ? 'on' : ''}" data-g="${k}"><span class="pe">${GOAL[k][0]}</span><b>${t(GOAL[k][1])}</b>${a.sug === k ? ` <span class="tag">${t('Suggested')}</span>` : ''}<span class="small">${t(GOAL[k][2])}</span></button>`).join('')}</div>
      <div class="row"><button class="go ghost" id="labAgain">${t('Take it again')}</button><button class="go" id="labDone">${t('Done')}</button></div>
    </section>`;
    window.scrollTo(0, 0);
    app.querySelectorAll('.pathc').forEach(b => b.onclick = () => { S.apt.goal = b.dataset.g; save(); app.querySelectorAll('.pathc').forEach(x => x.classList.toggle('on', x === b)); });
    $id('labX').onclick = back; $id('labDone').onclick = back; $id('labAgain').onclick = () => aptLab(back === admission ? 'admit' : back === myPage ? 'mypage' : '');
  }
  /* 学科紹介・教育課程（2026-12-05 ひびき「学科紹介とか教育課程紹介とかあればいいな」）。#dept/学科
     何を学ぶか・どこまで行くか・どう学ぶか・4年の道すじ（学期ごとの科目）・学位。
     言語の学科は学ぶ言語（英語）で、教養・心理・哲学・AI は選んだ表示言語（日本語か英語）で出す */
  /* 知識ツリー（2026-12-05 ひびき「学科ページ…学ぶことや教育課程、知識ツリーが見えて、自分の適性とつなぐように」）
     分野ごとに 入門 → 基礎 → 中級 の段。上の段を学ぶと下の段へ進める。済み ✓・学習中 ●・ここから ▶・まだ ○・準備中 …
     英語学科は p.fields、教養などは科目番号の頭（PSY・ECO…）で分野を分け、番号の百の位で段を決める（100 入門・200 基礎・300/400 中級） */
  const PFX = { LA: ['🎓', '教養の基礎', 'Liberal Arts core'], HUM: ['🧍', '人間科学', 'Human Sciences'], PSY: ['🧠', '心理学', 'Psychology'], ECO: ['💰', '経済学', 'Economics'],
    SCI: ['🔬', '科学', 'Science'], HIS: ['🏛️', '歴史学', 'History'], LIN: ['🔤', '言語学', 'Linguistics'], STA: ['📊', '統計学', 'Statistics'], PHI: ['🤔', '哲学', 'Philosophy'],
    LIT: ['📖', '文学', 'Literature'], BIO: ['🧬', '生物学', 'Biology'], SOC: ['👥', '社会学', 'Sociology'], ANT: ['🌏', '人類学', 'Anthropology'], ART: ['🎨', '芸術', 'Arts'],
    ENV: ['🌿', '環境学', 'Environment'], PHY: ['⚛️', '物理学', 'Physics'], REL: ['🕊️', '宗教学', 'Religious Studies'], DAT: ['💻', 'データ', 'Data'], POL: ['⚖️', '政治学', 'Political Science'], AI: ['🤖', '人工知能', 'Artificial Intelligence'],
    KOR: ['🇰🇷', '韓国学', 'Korean Studies'], JPN: ['🗾', '日本学', 'Japanese Studies'], CHN: ['🏮', '中国語圏研究', 'Chinese Studies'] };
  const KST = [['入門', 'Intro'], ['基礎', 'Basic'], ['中級', 'Intermediate'], ['その先', 'Beyond']];
  const KAREA = [[['PSY', 'HUM'], 'mind', '🧠', '心と人間', 'Mind and people'], [['ECO', 'SOC', 'POL', 'ANT'], 'soc', '💰', '社会とお金', 'Society and money'],
    [['SCI', 'PHY', 'BIO', 'ENV'], 'nat', '🔬', '自然と科学', 'Nature and science'], [['HIS', 'REL', 'ART', 'LIT', 'KOR', 'JPN', 'CHN'], 'cul', '🏛️', '歴史と文化', 'History and culture'],
    [['LA', 'LIN', 'PHI'], 'think', '🔤', 'ことばと考え方', 'Language and thinking'], [['STA', 'DAT', 'AI'], 'data', '📊', 'データとAI', 'Data and AI']];
  /* 教養学の学問ツリー（2026-12-12 ひびき「それらを科目にして」）：根（考える道具＝自由七科）→ 幹（哲学）→ 4つの枝。下ほど基礎、上の枝ほど応用。
     各枝に、現来書院の科目を並べる。'?名前' は まだ科目がない枝（科目を作るかは本人に確かめる）。準備中の枠（0講）は うすく 準備中。
     学び中の人は、開いている科目からシラバスへ行ける */
  const LA_TREE = [
    ['🌱', '根：考える道具（自由七科）', 'どの学問にも使う、ことば（文法・修辞・論理）とかず（数論・幾何・音と数・天文）の道具。おすすめの順は、ことばとかずを並行で、論理学は早めに、天文学は幾何と音と数を使うので最後に。仕上げに「七科で今を読む」で7つを組み合わせ、今の場面に使う。', [['1学期：文法・論理学・数論', ['las170', 'las160', 'las180'], 1], ['2学期：修辞学・幾何学', ['las140', 'las190'], 1], ['3学期：音と数・天文学', ['las290', 'las210'], 1], ['4学期：仕上げ（七科で今を読む）', ['las295'], 1]]],
    ['🌳', '幹：哲学（問いを立てる）', '道具を使って、よい問いを立てる。', [['哲学の入口', ['phi101', 'las115']], ['倫理学', ['eth201', 'las320', 'phi115']], ['認識論', ['phi205', 'phi240', 'sci101']], ['美学', ['phi230', 'las270']]]],
    ['📜', '枝1：人文（人間の意味）', '人が残したことばと記憶から、人間を知る。', [['歴史', ['his101', 'las280', 'las340']], ['文学・言語学', ['lit110', 'lin110']], ['宗教学', ['rel210']]]],
    ['👥', '枝2：社会科学（人どうし）', '人と人、人と社会のしくみを知る。', [['心理学', ['psy101', 'psy105', 'psy115', 'psy130', 'hum110', 'hum120', 'hum130', 'hum140', 'hum230', 'las125']], ['経済学', ['eco101', '?ゲーム理論']], ['法学・政治学', ['?法学', 'pol210', 'las360']], ['地理・都市学', ['las130', 'las230']]]],
    ['🔬', '枝3：自然科学（世界のしくみ）', '世界がどう動くかを、ためして確かめる。', [['物理', ['phy210', 'las210', 'las350']], ['化学 → 生物', ['las120', 'bio110']], ['地球・気候変動', ['env201', 'las310']]]],
    ['🔗', '枝4：つなぐ学び（分野をまたぐ）', 'いくつもの分野をつないで、今の問題を考える。', [['情報学・メディア論', ['las220', 'las150']], ['科学技術社会論', ['las260']], ['リスクと不確実性', ['las330']], ['人間学（哲学・進化・文化・社会・心）', ['phi125', 'ant120', 'ant110', 'soc110', 'phi350'], 1]]]];
  /* 進み方の地図（2026-12-12 ひびき「学習が速いとか、個人によっては学期かかわらず、進められることができる。その方向をわかりやすくするためにツリーにしてほしい」
     「土台がしっかりしていればいいけど、形、フレームを作ってたら進むこともいいかもって提案」）：学期の順は目安で、止めない。
     前に学ぶ科目（LA_PRE と → の1つ前）ごとに 土台OK＝単位（hasCr）か修了・形はOK＝講の半分以上に合格。
     前の科目がすべて土台OK → 進める ▶、すべて形はOK以上 → 進んでもよい（おすすめ）◇、足りない → まだ ○（先に〜） */
  const LA_PRE = { las140: ['las170', 'las160'], las190: ['las180'], las290: ['las180', 'las190'], las210: ['las190', 'las290'], las295: ['las140', 'las210'] };   // las295 七科で今を読む（2026-12-16 カード「両方やる」）：七科の仕上げ
  /* 公開と自分の進み方を分ける（2026-12-12 ひびき「学部と学科には、一般に公開されるものを表示すべき。ログインした学生の学習データはまいがくしゅうで」）：
     prog なし＝学部と学科のページ（だれが見ても同じ：木・科目・順番の線だけ）、prog あり＝マイ学習の #tree（自分の 土台OK・形はOK・次の一歩） */
  /* wh：'all'＝学部と学科のトップ「学問の木」（2026-12-12 ひびき カード「学問全体の木にする」：学問全体の地図として置く）、'gen'＝教養学部のページ（根と幹を強調、枝はうすく）、なし＝マイ学習 #tree */
  const laTreeHtml = (prog, wh) => {
    const c = uniCount(), mine = enrolled();
    const P = PACKS[UNI], all = P ? sjInfo(P) : [], open = new Set(c.la.map(x => x.sj.id)), syl = !!(prog && mine && mine.id === UNI);
    const xOf = id => all.find(y => y.sj.id === id), cd = id => { const x = xOf(id); return x ? x.code : id; };
    const pre = {}; LA_TREE.forEach(t => t[3].forEach(([, xs, par]) => { const ys = xs.filter(id => id[0] !== '?' && xOf(id)); ys.forEach((id, i) => { pre[id] = (pre[id] || []).concat(LA_PRE[id] || [], !par && i ? [ys[i - 1]] : []); }); }));
    const lv = id => { const x = xOf(id); if (!x || !syl || !open.has(id)) return 0; const n = (x.sj.units || []).length, k = passedUs(P, x.sj).length;
      return hasCr(P, x.sj) || subjectDone(P, x.sj) ? 3 : n && k >= Math.ceil(n / 2) ? 2 : k || sjState(P, x.sj) === 'IP' ? 1 : 0; };   // 3 土台OK・2 形はOK・1 学習中・0 まだ
    const stOf = id => { const l = lv(id); if (l === 3) return 'done'; if (l === 2) return 'frame'; if (l === 1) return 'ip';
      const ps = [...new Set(pre[id] || [])].filter(q => open.has(q)); if (!ps.length || ps.every(q => lv(q) === 3)) return 'go'; return ps.every(q => lv(q) >= 2) ? 'ok' : 'todo'; };
    const lab = { done: '土台OK', frame: '形はOK', ip: '学習中', go: '進める', ok: '進んでもよい（おすすめ）', todo: 'まだ' }, mk = { done: '✓', frame: '◐', ip: '●', go: '▶', ok: '◇', todo: '○' };
    const chip = (id, par) => { if (id[0] === '?') return `<span class="kc k-soon k-gap"><i aria-hidden="true">＋</i><span class="kn">${esc(id.slice(1))}</span><small>科目はまだ</small></span>`;
      const x = xOf(id); if (!x) return '';
      const on = open.has(id), s = on ? (syl ? stOf(id) : 'todo') : 'soon', tag = on && syl ? `a href="${urlOf('syllabus/' + id)}"` : 'span';
      const ps = [...new Set(pre[id] || [])].filter(q => open.has(q)), need = ps.filter(q => lv(q) < 3);
      const sm = !on ? '準備中' : syl && s !== 'todo' ? lab[s] : par && ps.length && (!syl || need.length) ? '先に ' + (syl ? need : ps).map(cd).join('・') : '';
      return `<${tag} class="kc k-${s === 'soon' ? 'soon' : s === 'done' ? 'done' : s === 'ip' || s === 'frame' ? 'ip' : s === 'go' || s === 'ok' ? 'next' : 'todo'}${s === 'ok' ? ' k-ok' : ''}"><i aria-hidden="true">${on ? (syl ? mk[s] : '○') : '…'}</i><span class="code">${esc(x.code)}</span><span class="kn">${esc(x.sj.title)}</span>${sm ? `<small>${esc(sm)}</small>` : ''}</${tag.split(' ')[0]}>`; };
    const ids = [...new Set(LA_TREE.flatMap(t => t[3].flatMap(b => b[1])))], nOpen = ids.filter(id => open.has(id)).length, nGap = ids.filter(id => id[0] === '?').length, nSoon = ids.length - nOpen - nGap;
    const live = ids.filter(id => open.has(id)), cnt = s => live.filter(id => stOf(id) === s).length;
    const rk = id => stOf(id) === 'ok' ? 1 : (pre[id] || []).some(q => open.has(q)) ? 0 : 2;   // 次の一歩：前の科目を終えて進める → 形で進んでもよい → 前の科目のない入口
    const nxt = syl ? live.filter(id => ['ok', 'go'].includes(stOf(id))).sort((a, b) => rk(a) - rk(b) || ids.indexOf(a) - ids.indexOf(b)) : [];
    const legend = syl ? ['done', 'frame', 'ip', 'go', 'ok', 'todo'].map(s => `<span class="kc k-${s === 'done' ? 'done' : s === 'ip' || s === 'frame' ? 'ip' : s === 'go' || s === 'ok' ? 'next' : 'todo'}${s === 'ok' ? ' k-ok' : ''} sm"><i aria-hidden="true">${mk[s]}</i>${lab[s]}</span>`).join('') : '<span class="kc k-todo sm"><i aria-hidden="true">○</i>開いている科目</span>';
    /* D 地球から育つ木（2026-12-12 ひびき「AもBもいいな」→ 案D「ではDから改善してみよ」「順番の線があればわかりやすいかな」）：
       地面の下＝地球の層（深いほど先に学ぶ。1学期の層がいちばん深い）に自由七科、地面から幹（哲学）、上に4本の枝（分野）。
       矢印は「先に学ぶ → 次」（根は LA_PRE、ほかは → の順）。前の科目が形はOK以上なら線を濃く。次の一歩は光の輪、学習中の科目に「あなたはここ」 */
    const svgTree = () => {
      const GAP = 44, RG = 14, TR = 66, colX = [50, 147, 243, 340], brs = LA_TREE.slice(2), trows = LA_TREE[1][3];
      // 枝は大きな分野4つだけ（2026-12-12 ひびき「学問ツリーを全部表示しなくて良い」「集中すべき部分のみでよい」→「哲学上の人文などは詳細なくて、人文、社会科学など大きなカテゴリにひょうじしてもいいかも」）
      const trunkTop = 150, G = trunkTop + trows.length * TR + 46, H = G + 262;
      const nm = id => { const x = xOf(id); const t = (id[0] === '?' ? id.slice(1) : x ? x.sj.title : id).replace(/入門$/, ''); const h = Math.ceil(t.length / 2); return t.length > 6 ? [t.slice(0, h), t.slice(h)] : [t]; };
      const stN = id => id[0] === '?' ? 'gap' : !open.has(id) ? 'soon' : syl ? stOf(id) : 'todo';
      const hot = new Set(nxt.slice(0, 3));
      let here = null; if (syl) for (const t of LA_TREE.slice(0, 2)) for (const r of t[3]) for (const id of r[1]) if (!here && open.has(id) && ['ip', 'frame'].includes(stOf(id))) here = id;
      const nodes = [], edges = [];
      const node = (id, x, y, no) => {
        const s = stN(id), x0 = xOf(id), ls = nm(id), b = ['go', 'ok', 'frame', 'ip', 'done'].includes(s);
        let g = hot.has(id) ? `<circle cx="${x}" cy="${y}" r="18" class="lt-hot"/>` : '';
        g += s === 'frame' ? `<circle cx="${x}" cy="${y}" r="11" class="lt-n n-frame"/><path d="M${x} ${y - 11}A11 11 0 0 0 ${x} ${y + 11}Z" class="lt-half"/>` : `<circle cx="${x}" cy="${y}" r="11" class="lt-n n-${s}"/>`;
        if (s === 'done') g += `<path d="M${x - 5} ${y}l3.5 4 6.5-8" class="lt-chk"/>`;
        if (s === 'go') g += `<path d="M${x - 3} ${y - 5}l7 5-7 5z" class="lt-tri"/>`;
        if (s === 'gap') g += `<text x="${x}" y="${y + 4}" class="lt-plus">＋</text>`;
        g += ls.map((t, i) => `<text x="${x}" y="${y + 24 + i * 12}" class="lt-t${b ? ' b' : ''}">${!i && no ? `<tspan class="lt-no">${no}</tspan> ` : ''}${esc(t)}</text>`).join('');
        if (here === id) g += `<g class="lt-here"><rect x="${x + 14}" y="${y - 27}" width="72" height="17" rx="8.5"/><text x="${x + 50}" y="${y - 15}">あなたはここ</text></g>`;
        const ttl = `<title>${esc(x0 ? x0.code + ' ' + x0.sj.title : id.slice(1))}・${esc({ done: '土台OK', frame: '形はOK', ip: '学習中', go: '進める', ok: '進んでもよい（おすすめ）', todo: syl ? 'まだ' : '開いている科目', soon: '準備中', gap: '科目はまだ' }[s])}</title>`;
        nodes.push(open.has(id) && syl ? `<a href="${urlOf('syllabus/' + id)}">${ttl}${g}</a>` : `<g>${ttl}${g}</g>`);
        return [x, y];
      };
      const arrow = (a, b, q) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, k = 14 / d;
        const on = syl && q && q[0] !== '?' && lv(q) >= 2, xy = `x1="${(a[0] + dx * k).toFixed(1)}" y1="${(a[1] + dy * k).toFixed(1)}" x2="${(b[0] - dx * k * 1.25).toFixed(1)}" y2="${(b[1] - dy * k * 1.25).toFixed(1)}"`;
        // 2026-12-12 ひびき「矢印は見えやすく」：白いふち＋太い実線＋大きい矢じり
        edges.push(`<line ${xy} class="lt-eh"/><line ${xy} class="lt-e${on ? ' on' : ''}" marker-end="url(#${on ? 'ltB' : 'ltA'})"/>`); };
      /* 枝＝大きな分野（人文・社会科学・自然科学・つなぐ学び）の丸1つずつ。数は開いている科目、学び中の人は 土台OK / 開いている科目。科目は「科目の一覧で見る」に */
      const catN = (ic, bn, xs, x, y) => {
        const ids = [...new Set(xs)].filter(id => id[0] !== '?' && open.has(id)), ss = syl ? ids.map(stOf) : [];
        const s = !ids.length ? 'soon' : !syl ? 'todo' : ss.every(z => z === 'done') ? 'done' : ss.some(z => ['ip', 'frame', 'done'].includes(z)) ? 'ip' : 'todo';
        const n = ids.length ? (syl ? `${ss.filter(z => z === 'done').length}/${ids.length}` : `${ids.length}`) : '…';
        const g = `<circle cx="${x}" cy="${y}" r="21" class="lt-n lt-lf lt-cat n-${s}"/><text x="${x}" y="${y + 5}" class="lt-cnt lt-cn${s === 'done' ? ' w' : ''}">${n}</text><text x="${x}" y="${y - 29}" class="lt-bl">${ic} ${esc(bn)}</text>`;
        brN.push(`<g><title>${esc(bn)}・${ids.length ? `開いている科目 ${ids.length}` : '準備中'}</title>${g}</g>`);
      };
      const brN = [], CY = [trunkTop - 44, trunkTop - 86, trunkTop - 86, trunkTop - 44];
      let wood = '', leaf = `<ellipse cx="195" cy="${trunkTop - 66}" rx="196" ry="82" class="lt-leaf"/>`, bl = '';
      brs.forEach(([ic, bn, , rows], i) => {
        const x = colX[i], y = CY[i];
        wood += `<path d="M195 ${trunkTop + 6}C195 ${trunkTop - 14} ${x} ${y + 40} ${x} ${y}" class="lt-wood"/>`;
        catN(ic, bn.replace(/^枝\d：/, '').replace(/（.*$/, ''), rows.flatMap(r => r[1]), x, y);
      });
      // 幹：哲学の4つの行。下の行（入口）から上へ、行の中は左 → 右
      trows.forEach(([rn, xs, par], r) => { const y = G - 44 - r * TR; let prev = null;
        xs.forEach((id, k) => { const p = node(id, 195 + (k - (xs.length - 1) / 2) * 96, y); if (prev && !par) arrow(prev, p, xs[k - 1]); prev = p; });
        bl += `<text x="6" y="${y - 22}" class="lt-rn">${esc(rn)}</text>`; });
      // 根：地球の層。1学期の層がいちばん深い
      // 2026-12-12 ひびき「自由七科にも順番があれば見やすく」：①〜⑦ の順（層＝学期、左がことば・右がかず）。矢印は1つ前だけ（数論→音と数 のような飛ばしは描かない）
      const RP = { las170: [60, 215], las160: [150, 215], las180: [262, 215], las140: [105, 135], las190: [262, 135], las290: [205, 55], las210: [318, 55] }, rp = {};   // las295（七科で今を読む、七科の仕上げ）は図に置かず、下の一覧の「4学期」に出す（2026-12-16。図では矢印が音と数を横切るため）
      let roots = '';
      Object.keys(RP).forEach((id, i) => { if (!xOf(id)) return; const [x, dy] = RP[id]; rp[id] = node(id, x, G + dy, '①②③④⑤⑥⑦'[i]); roots += `<path d="M195 ${G - 4}C195 ${G + 30} ${x} ${G + dy - 50} ${x} ${G + dy}" class="lt-root"/>`; });
      Object.keys(LA_PRE).forEach(id => { const ps = LA_PRE[id] || []; ps.forEach(q => { if (rp[q] && rp[id] && !ps.some(o => (LA_PRE[o] || []).includes(q))) arrow(rp[q], rp[id], q); }); });
      roots += `<text x="105" y="${G + 256}" class="lt-ly lt-st">ことば（①②④）</text><text x="262" y="${G + 256}" class="lt-ly lt-st">かず（③⑤⑥⑦）</text>`;
      const R = 520, ecx = 195, ecy = G + R - 6;
      const earth = `<circle cx="${ecx}" cy="${ecy}" r="${R}" class="lt-soil"/><circle cx="${ecx}" cy="${ecy}" r="${R - 95}" class="lt-l2"/><circle cx="${ecx}" cy="${ecy}" r="${R - 175}" class="lt-l1"/>
        <text x="384" y="${G + 26}" class="lt-ly">3学期の層</text><text x="384" y="${G + 106}" class="lt-ly">2学期の層</text><text x="384" y="${G + 186}" class="lt-ly">1学期の層（核）</text>`;
      const trunk = `<path d="M176 ${G + 4}C182 ${G - 120} 182 ${trunkTop + 60} 178 ${trunkTop}L212 ${trunkTop}C208 ${trunkTop + 60} 208 ${G - 120} 214 ${G + 4}Z" class="lt-trunk"/>`;
      return `<svg class="lt-svg${wh === 'gen' ? ' lt-dimbr' : ''}" viewBox="0 0 390 ${H}" role="img" aria-label="学問の木：地面の下に自由七科、幹に哲学、4本の枝に大きな分野">
        <defs><marker id="ltA" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="lt-ah"/></marker><marker id="ltB" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="lt-ah on"/></marker></defs>
        ${leaf}${earth}<rect x="0" y="${G - 6}" width="390" height="6" class="lt-ground"/>${roots}${trunk}${wood}
        <text x="6" y="${G + 18}" class="lt-sec">🌍 地面の下：自由七科</text><text x="6" y="${trunkTop + 30}" class="lt-sec">🌳 幹：哲学</text>
        ${bl}${edges.join('')}${nodes.join('')}<g class="lt-brs">${brN.join('')}</g>${wh === 'gen' ? `<text x="384" y="${trunkTop + 30}" class="lt-ly lt-core">▼ 教養学の中心：幹と根</text>` : ''}</svg>`;
    };
    const PUBLEG = `<p class="klegend">${legend}<span class="kc k-soon sm"><i aria-hidden="true">…</i>準備中</span><span class="kc k-soon k-gap sm"><i aria-hidden="true">＋</i>科目はまだ</span></p>`;
    if (wh === 'all') return `<h2 class="group" id="tree">学問の木</h2>
    <p>すべての学問を1本の木にしました。<b>地面の下</b>（考える道具＝自由七科）→ <b>幹</b>（哲学）→ <b>4本の枝</b>（人文・社会科学・自然科学・つなぐ学び）。自然科学も経済学も心理学も、もとは哲学から分かれました。下ほど基礎で、上の枝ほど専門です。</p>
    ${PUBLEG}<div class="lt-wrap">${svgTree()}</div>
    <p class="small">矢印は「先に学ぶ → 次」のおすすめの順です。枝の丸の数字は、開いている科目の数です。<b>教養学部</b>は根と幹を中心に学び、枝は各学部で深めます。</p>
    <p><a class="go ghost" href="${urlOf('academics/gen')}#latree">教養学部で、根と幹の科目を見る →</a></p>`;
    return `${prog ? '' : `<h2 class="group" id="latree">学問の木で見る教養学</h2>`}
    <p>${wh === 'gen' ? `教養学（リベラル・アーツ）は、<a href="${urlOf('academics')}#tree">学問の木</a>の<b>根</b>（考える道具＝自由七科）と<b>幹</b>（哲学）が中心です。うすい<b>枝</b>（人文・社会科学・自然科学・つなぐ学び）は、そこから広がる専門です` : `学問を1本の木にしました。<b>地面の下</b>（考える道具＝自由七科）→ <b>幹</b>（哲学）→ <b>4本の枝</b>（人文・社会科学・自然科学・つなぐ学び）。下ほど基礎で、上の枝ほど専門です。教養学の中心は根と幹です`}（開いている科目 ${nOpen}・準備中 ${nSoon}・科目がまだない枝 ${nGap}）。</p>
    <div class="ufacintro latree-how"><p><b>学期の順は目安で、決まりではありません。</b>速く進める人は、学期を待たずに次へ進めます。前に学ぶ科目に合格していれば <b>土台OK</b>。講の半分以上ができていれば <b>形はOK</b> で、次へ <b>進んでもよい（おすすめ）</b> です。止めることはしません。</p>
    ${prog ? '' : `<p class="small">自分の進み方（土台OK・形はOK・次の一歩）は、入学すると<b>マイ学習</b>の「教養学ツリー」で見られます。</p>`}</div>
    ${syl ? `<p class="klegend">${legend}<span class="kc k-soon sm"><i aria-hidden="true">…</i>準備中</span><span class="kc k-soon k-gap sm"><i aria-hidden="true">＋</i>科目はまだ</span></p>
    <p class="kwhere"><b>いまの位置</b> · 土台OK ${cnt('done')} · 形はOK ${cnt('frame')} · 学習中 ${cnt('ip')} · 進める・進んでもよい ${cnt('go') + cnt('ok')}${nxt.length ? `<br><b>次の一歩</b> · ${nxt.slice(0, 3).map(id => `<a href="${urlOf('syllabus/' + id)}">${esc(cd(id))} ${esc(xOf(id).sj.title)}</a>`).join('・')}` : ''}</p>` : `<p class="klegend">${legend}<span class="kc k-soon sm"><i aria-hidden="true">…</i>準備中</span><span class="kc k-soon k-gap sm"><i aria-hidden="true">＋</i>科目はまだ</span></p>`}
    <div class="lt-wrap">${svgTree()}</div>
    <p class="small">${syl ? '矢印は「先に学ぶ → 次」。前の科目が形はOK以上になると、矢印が濃くなります。光の輪は次の一歩です。科目をおすと、今学期にとる・外す・シラバスの札が下に出ます。枝の丸は大きな分野で、数字は 土台OK / 開いている科目。' : '矢印は「先に学ぶ → 次」のおすすめの順です。枝の丸は大きな分野で、数字は開いている科目の数です。'}枝の科目は、下の「科目の一覧で見る」にあります。</p>
    <details class="latree-list"><summary>科目の一覧で見る</summary>
    ${LA_TREE.map(([ic, nm, d, bs], i) => `<details class="ktree latree"${i < 2 ? ' open' : ''}><summary><span class="fi" aria-hidden="true">${ic}</span><b>${esc(nm)}</b><span class="cr">${syl ? `${bs.flatMap(b => b[1]).filter(id => open.has(id) && lv(id) === 3).length} / ` : ''}${new Set(bs.flatMap(b => b[1]).filter(id => open.has(id))).size} 科目</span></summary>
      <p class="small">${esc(d)}</p><ol class="kt">${bs.map(([bn, xs, par]) => `<li class="kst"><span class="kstn">${esc(bn)}</span><div class="kcs">${xs.map(id => chip(id, par)).filter(Boolean).join(par ? '' : '<span class="karr" aria-hidden="true">→</span>')}</div></li>`).join('')}</ol></details>`).join('')}
    <p class="small">→ は「こちらを先に学ぶと、次がよくわかる」順です。根の科目は「先に」に書いた科目が前に学ぶ科目です。</p></details>`;
  };
  /* マイ学習の教養学ツリー（#tree、2026-12-12 ひびき「ログインした学生の学習データはまいがくしゅうで」）：同じ木に自分の進み方をのせる。マイ学習の上から入る */
  function treePage(pick, done) {
    view = 'home'; focus(false); setHash('tree');
    const y = pick ? window.scrollY : 0;
    app.innerHTML = `<section class="home transcript grad latreep"><div class="where"><button class="back" id="trBack">← <span class="ql">${t('ライブラリ')}</span></button><b class="tt">${t('教養学ツリー')}</b></div>${laTreeHtml(true)}<div class="trtake" id="trTake" role="region" aria-label="科目をとる" hidden></div></section>`;
    document.getElementById('trBack').onclick = () => knowPage('find');
    // 木の科目をおすと、シラバスへ行くかわりに下に札を出す（札からシラバスへも行ける）
    app.querySelectorAll('.lt-svg a, .latree-list a.kc, .kwhere a').forEach(a => a.addEventListener('click', e => {
      const m = /syllabus\/([^/?#]+)/.exec(a.getAttribute('href') || ''); if (!m) return; e.preventDefault(); treeTake(decodeURIComponent(m[1]));
    }));
    if (pick) treeTake(pick, done);
    window.scrollTo(0, y);
  }
  /* ツリーから受講選択（2026-12-12 ひびき「まいがくしゅうで、そのツリーで受講選択できるようにしよ」）：科目をおすと下に札が出て、今学期にとる・外す・シラバス。
     きまりは科目選択と同じ：同時に MAX_COURSES 科目まで（単位外もふくむ。履修済みは数えない）・単位の上限 maxCr（18、成績優秀 21）をこえる分は単位外・選べない科目（準備中・閉講・単位ずみなど）は regChoices にないのでとれない。
     今学期をまだ確定していない時は、その科目を入れた科目選択へ（確定・入学の署名・学費の流れはそちらで） */
  function treeTake(id, done) {
    const p = pack(), box = document.getElementById('trTake'), x = p && infoOf(p, id); if (!box || !x) return;
    const r = regOf(p), cur = r.terms[r.term] || [], au = (r.audit || {})[r.term] || [], ok = regChoices(p).some(y => y.sj.id === id);
    const crOf = q => { const y = infoOf(p, q); return y ? y.sj.credits || 0 : 0; }, n = liveIds(p, cur).length + liveIds(p, au).length, crNow = liveIds(p, cur).reduce((a, q) => a + crOf(q), 0), c = x.sj.credits, mx = maxCr(p);
    const reg = !!r.terms[r.term], inC = cur.includes(id), inA = au.includes(id), fits = crNow + c <= mx;
    let msg = '', btn = '';
    if (inC && lateF(p, id)) msg = '期限を過ぎた科目です（F）。次の学期に取り直せます。';
    else if ((inC || inA) && finished(p, id)) msg = '履修済みの科目です。';
    else if (inC || inA) { msg = done ? 'とりました。' : ''; msg += inA ? '今学期に単位外でとっています。' : '今学期にとっています。'; btn = `<button class="go ghost" id="trDrop">外す</button>`; }
    else if (!ok) msg = (done ? '外しました。' : '') + (hasCr(p, x.sj) ? '単位をとった科目です。' : '今学期は選べない科目です（準備中・閉講など）。');
    else if (n >= MAX_COURSES) msg = `同時に学べるのは ${MAX_COURSES} 科目までです（単位外もふくむ。履修済みは数えません）。1つ終えるか、<a href="${urlOf('register')}">科目選択</a>で外してから足してください。`;
    else { msg = (done ? '外しました。' : '') + (fits ? '' : `単位の上限（${mx} 単位）をこえるので、単位外でとります。`) + (reg ? '' : '今学期の科目をまだ確定していないので、科目選択で確定します。');
      btn = `<button class="go" id="trAdd">＋ 今学期にとる</button>`; }
    box.innerHTML = `<p class="trt"><span class="code">${esc(x.code)}</span> <b>${esc(nm(x.sj))}</b> <span class="cr">${t('{0} 単位', c)}</span><button class="trx" id="trX" aria-label="${esc(t('閉じる'))}">×</button></p>
      <p class="small">${msg} いま ${n} / ${MAX_COURSES} 科目・${crNow} / ${mx} 単位。</p>
      <p class="trb">${btn}<a class="go ghost" href="${urlOf('syllabus/' + id)}">シラバス</a></p>`;
    box.hidden = false;
    document.getElementById('trX').onclick = () => { box.hidden = true; };
    const add = document.getElementById('trAdd');
    if (add) add.onclick = () => {
      if (!reg) {   // 未確定の学期：おすすめにこの科目を入れて科目選択へ
        const ids = [id].concat(recommend(p).filter(q => q !== id)).slice(0, MAX_COURSES); let sum = 0;
        regScreen.draft = { k: p.id + '|' + r.term, sel: ids.map(q => { const v = sum + crOf(q) <= mx ? 'cr' : 'au'; if (v === 'cr') sum += crOf(q); return [q, v]; }) };
        return regScreen();
      }
      if (fits) r.terms[r.term] = cur.concat(id); else { r.audit = r.audit || {}; r.audit[r.term] = au.concat(id); }
      edSync(p); r.tl[r.term] = tlCode(p); regTouch(r); save(); treePage(id, true);
    };
    const drop = document.getElementById('trDrop');
    if (drop) drop.onclick = () => {   // 外しても、それまでの点は消えない（科目選択と同じ）
      r.terms[r.term] = cur.filter(q => q !== id); if (r.audit) r.audit[r.term] = au.filter(q => q !== id);
      if (r.eds && r.eds[id] && !doneRec(p, x.sj)) delete r.eds[id];
      edSync(p); regTouch(r); save(); treePage(id, true);
    };
  }
  function ktreeHtml(d, L, ja) {
    const xs = sjInfo(d).filter(x => !x.sj.xl && !hideSj(d, x.sj)), enr = !!(S.reg && S.reg[d.id] && S.reg[d.id].term), mine = enr && S.lang === d.id;
    const st = x => x.sj.soon || (notReady(x.sj) && !(enr && (hasCr(d, x.sj) || sjState(d, x.sj) === 'IP'))) ? 'soon' : !enr ? 'todo' : hasCr(d, x.sj) ? 'done' : sjState(d, x.sj) === 'IP' ? 'ip' : 'todo';
    const stg = x => d.fields ? stageOf(x) : Math.min(3, Math.max(1, Math.floor((parseInt(String(x.code).replace(/\D+/g, ''), 10) || 100) / 100)));
    let groups;
    if (d.fields) groups = d.fields.map(f => ({ ic: f.icon, nm: ja ? f.title : (f.titleT || f.title), xs: f.ids.map(id => xs.find(x => x.sj.id === id)).filter(Boolean) }));
    else {
      // 分野は6つの大きな領域にまとめる（多すぎると迷う）。心理・哲学・AI学科は、自分の学問を先頭に1本で
      const own = Object.keys(PFX_D).find(k => PFX_D[k] === d.id), by = new Map();   // 学科の学問（PFX_D：心理・哲学・AI・韓国学など）
      xs.forEach(x => { const k = String(x.code).split(/\s/)[0] || 'LA', a = k === own ? 'own' : (KAREA.find(z => z[0].includes(k)) || KAREA[4])[1]; if (!by.has(a)) by.set(a, []); by.get(a).push(x); });
      groups = [['own'].concat(KAREA.map(z => z[1]))].flat().filter(a => by.has(a)).map(a => { if (a === 'own') { const f = PFX[own]; return { ic: f[0], nm: ja ? f[1] : f[2], xs: by.get(a) }; } const z = KAREA.find(y => y[1] === a); return { ic: z[2], nm: ja ? z[3] : z[4], xs: by.get(a) }; });
    }
    groups = groups.filter(g => g.xs.length);
    const all = groups.flatMap(g => g.xs), n = s => all.filter(x => st(x) === s).length;
    const lab = { done: L('済み', 'Done'), ip: L('学習中', 'Studying'), next: L('ここから', 'Start here'), todo: L('まだ', 'Not yet'), soon: L('準備中', 'Coming soon') };
    const mark = { done: '✓', ip: '●', next: '▶', todo: '○', soon: '…' };
    const body = groups.map((g, gi) => {
      const next = g.xs.filter(x => st(x) === 'todo').sort((a, b) => stg(a) - stg(b))[0];
      const got = g.xs.filter(x => st(x) === 'done').length, live = g.xs.filter(x => st(x) !== 'soon').length;
      const rows = [1, 2, 3, 4].map(k => { const ys = g.xs.filter(x => stg(x) === k); if (!ys.length) return '';
        return `<li class="kst"><span class="kstn">${k} · ${L(KST[k - 1][0], KST[k - 1][1])}</span><div class="kcs">${ys.map(x => { const s = x === next && enr ? 'next' : st(x);
          return `<${mine && !x.sj.soon ? `button data-syl="${esc(x.sj.id)}"` : 'span'} class="kc k-${s}"><i aria-hidden="true">${mark[s]}</i><span class="code">${esc(x.code)}</span><span class="kn">${esc(ja ? x.sj.title : (x.sj.titleT || x.sj.title))}</span><span class="vh">${lab[s]}</span></${mine && !x.sj.soon ? 'button' : 'span'}>`; }).join('')}</div></li>`; }).join('');
      return `<details class="ktree"${gi < 2 ? ' open' : ''}><summary><span class="fi" aria-hidden="true">${g.ic}</span><b>${esc(g.nm)}</b><span class="cr">${got} / ${live}</span></summary><ol class="kt">${rows}</ol></details>`;
    }).join('');
    return `<h2 class="group" id="ktree">${L('知識ツリー', 'Knowledge tree')}</h2>
      <p class="small">${L('分野ごとに、上の段（入門）から下の段（中級）へ進みます。上の段を学ぶと、下の段の科目がよくわかります。', 'Each field goes from the top step (Intro) down to Intermediate. The upper step prepares you for the next.')}</p>
      <p class="klegend">${['done', 'ip', 'next', 'todo', 'soon'].map(s => `<span class="kc k-${s} sm"><i aria-hidden="true">${mark[s]}</i>${lab[s]}</span>`).join('')}</p>
      ${enr ? `<p class="kwhere"><b>${L('いまの位置', 'Where you are')}</b> · ${L('済み', 'Done')} ${n('done')} · ${L('学習中', 'Studying')} ${n('ip')} · ${L('まだ', 'Not yet')} ${n('todo')}</p>` : `<p class="small">${L('この学科で学びはじめると、済み・学習中がここに出ます。', 'Start in this department to see your progress here.')}</p>`}
      ${body}`;
  }
  /* あなたに合いそうな学科・科目：ランダム勉強の4つの箱・適性ラボ・英語の技能・授業の最初の点から。手がかりの重みを足して％に（決めつけない目安） */
  const RMAP = { mind: [{ psy: 1, phi: .3 }, ['psy101', 'eco120']], science: [{ la: .7, ai: .5 }, ['sci101', 'bio110']], money: [{ la: 1 }, ['eco101', 'eco130']],
    arts: [{ la: .8, phi: .3 }, ['lit110', 'hum140']], talk: [{ psy: .6, en: .4 }, ['psy101', 'soc110']], friends: [{ psy: .7 }, ['psy101', 'soc110']],
    love: [{ psy: .8 }, ['psy101', 'hum130']], family: [{ psy: .5, la: .4 }, ['soc110', 'ant110']], travel: [{ en: .7, la: .4, kor: .5, jps: .5, chs: .5 }, ['ant110', 'his101', 'kor101', 'jpn101', 'chn101']],
    food: [{ la: .6, kor: .4, jps: .4, chs: .4 }, ['ant110', 'bio110', 'kor101', 'jpn101', 'chn101']], modern: [{ ai: .8, la: .3 }, ['ai101', 'hum120', 'eco130']], sports: [{ la: .5 }, ['bio110', 'hum110']], pets: [{ la: .4, psy: .3 }, ['bio110']] };
  const PFX_D = { PSY: 'psy', PHI: 'phi', AI: 'ai', KOR: 'kor', JPN: 'jps', CHN: 'chs' };
  function fitOf(ja) {
    const L = (a, b) => ja ? a : b, deps = ['en'].concat(CDEPTS).filter(id => PACKS[id] && isUni(PACKS[id]));
    const sc = {}, why = {}, cw = {}; deps.forEach(id => { sc[id] = 0; why[id] = []; });
    let clues = 0;
    const add = (d, w, r, cs) => { if (!(d in sc) || w <= 0) return; sc[d] += w; why[d].push([w, r]); (cs || []).forEach(c => { cw[c] = (cw[c] || 0) + w; }); };
    if (RND) {
      const BW = { grow: 1, hidden: .8, nurture: .7, try: .15 }, BN = { grow: ['伸ばす', 'Grow it'], hidden: ['隠れた才能', 'Hidden talent'], nurture: ['育てる', 'Nurture it'], try: ['ときどき試す', 'Try sometimes'] };
      randProfile().xs.forEach(x => { const m = RMAP[x.f]; if (!m || x.box === 'try') return; clues++; m[1].forEach(c => { cw[c] = (cw[c] || 0) + BW[x.box]; }); Object.entries(m[0]).forEach(([d, k]) => add(d, BW[x.box] * k, L(`ランダム勉強で「${rfName(x.f)}」が「${BN[x.box][0]}」`, `Random study: “${rfName(x.f)}” is in ${BN[x.box][1]}`))); });
    }
    const a = S.apt;
    if (a) {
      clues++;
      if (a.pat >= 70) { add('phi', .6, L(`適性ラボのパターン ${a.pat}%：きまりを見つける力`, `Aptitude Lab patterns ${a.pat}%: finding rules`), ['phi101', 'lin110']); add('ai', .6, L(`適性ラボのパターン ${a.pat}%`, `Aptitude Lab patterns ${a.pat}%`), ['ai101', 'sta110']); add('la', .3, L(`適性ラボのパターン ${a.pat}%`, `Aptitude Lab patterns ${a.pat}%`), ['lin110']); }
      if (a.mem >= 70) add('en', .6, L(`適性ラボの記憶 ${a.mem}%：ことばを覚える力`, `Aptitude Lab memory ${a.mem}%: remembering words`));
      if (a.sound >= 70) add('en', .5, L(`適性ラボの音 ${a.sound}%：音を聞き分ける力`, `Aptitude Lab sound ${a.sound}%: hearing sounds`));
      if ((a.want || []).some(k => k === 'talk' || k === 'travel')) add('en', .5, L('使いたい場面：話す・旅行', 'You want English to talk and travel'));
    }
    const en = PACKS.en;
    if (en && S.reg && S.reg.en && S.reg.en.term) {
      let top = ''; sjInfo(en).forEach(x => { if (!x.sj.soon && x.sj.units && skillOfSj(x.sj) === 'read' && hasCr(en, x.sj) && LVS.indexOf(x.lv) > LVS.indexOf(top)) top = x.lv; });
      if (top) { clues++; if (LVS.indexOf(top) >= 2) ['la', 'psy', 'phi', 'ai'].forEach(d => add(d, .3, L(`英語の「読む」が ${top}：英語で教養の授業を受けられる`, `English reading at ${top}: ready for classes in English`))); else add('en', .3, L(`英語の「読む」は ${top}：英語をもう少し`, `English reading at ${top}: a bit more English first`)); }
    }
    // 授業の最初の点：自分の平均より高い分野
    const fx = {}; Object.entries(S.first || {}).forEach(([k, v]) => { const [pid, uid] = k.split('|'), p = PACKS[pid]; if (!p || !p.content) return; const x = sjInfo(p).find(y => (y.sj.units || []).some(u => u.id === uid)); if (!x) return; const f = String(x.code).split(/\s/)[0]; (fx[f] = fx[f] || []).push(v); });
    const fl = Object.entries(fx).filter(([, vs]) => vs.length >= 2).map(([f, vs]) => [f, vs.reduce((s, v) => s + v, 0) / vs.length]);
    if (fl.length >= 2) { const avg = fl.reduce((s, [, v]) => s + v, 0) / fl.length; fl.forEach(([f, v]) => { if (v > avg + 3) { clues++; add(PFX_D[f] || 'la', Math.min(1, (v - avg) / 20), L(`授業：${(PFX[f] || [, f])[1]} がよく身についている`, `Classes: ${(PFX[f] || [, , f])[2]} is sinking in well`)); } }); }
    const tot = deps.reduce((s, d) => s + sc[d] + .25, 0);
    const rows = deps.map(d => ({ d, pct: Math.round((sc[d] + .25) / tot * 100), why: why[d].sort((x, y) => y[0] - x[0]).map(x => x[1]).filter((r, i, arr) => arr.indexOf(r) === i).slice(0, 2) })).sort((x, y) => y.pct - x.pct);
    const cs = Object.entries(cw).sort((x, y) => y[1] - x[1]).map(([id]) => id);
    return { clues, rows, cs };
  }
  function fitHtml(cur, ja) {
    const L = (a, b) => ja ? a : b, f = fitOf(ja), dn = id => { const p = PACKS[id]; return ja ? p.dept : (p.deptT || p.dept); };
    if (!f.clues) return `<div class="fitc"><h2 class="group">${L('あなたに合いそうな学科・科目', 'Departments and courses that may suit you')}</h2>
      <p class="small">${L('まだ手がかりがありません。授業を受けたり、英語学科のランダム勉強や適性ラボをためしたりすると、ここに％と理由が出ます。', 'No clues yet. Take some classes, or try Random study and the Aptitude Lab in the Department of English. Then a % and the reasons show here.')}</p></div>`;
    const findC = id => { for (const d of ['la'].concat(CDEPTS)) { const p = PACKS[d]; const x = p && sjInfo(p).find(y => y.sj.id === id); if (x) return x; } return null; };
    const doneC = x => Object.keys(S.reg || {}).some(pid => PACKS[pid] && PACKS[pid].content && S.reg[pid].term && infoOf(PACKS[pid], x.sj.id) && hasCr(PACKS[pid], x.sj));
    const cs = f.cs.map(findC).filter(x => x && !notReady(x.sj) && !doneC(x)).slice(0, 3);
    return `<div class="fitc"><h2 class="group">${L('あなたに合いそうな学科・科目', 'Departments and courses that may suit you')}</h2>
      <p class="small">${L(`手がかり ${f.clues} 個からの目安です。決めつけではありません。`, `An estimate from ${f.clues} clue(s). Not a verdict.`)}</p>
      <ul class="fitl">${f.rows.map(r => `<li class="${r.d === cur ? 'cur' : ''}"><span class="fn">${DICON(r.d)} ${esc(dn(r.d))}${r.d === cur ? ` <small>${L('この学科', 'this one')}</small>` : ''}</span><span class="fb" aria-hidden="true"><i style="width:${r.pct}%"></i></span><b>${r.pct}%</b>${r.why.length ? `<span class="fw">${r.why.map(esc).join(' · ')}</span>` : ''}</li>`).join('')}</ul>
      ${cs.length ? `<p class="small"><b>${L('おすすめの科目', 'Suggested courses')}</b> · ${cs.map(x => `${esc(x.code)} ${esc(ja ? x.sj.title : (x.sj.titleT || x.sj.title))}`).join(' · ')}</p>` : ''}</div>`;
  }
  function deptPage(id) {
    clearInterval(timer); R = null; view = 'dept'; focus(false); paintHead(); setHash('dept/' + id);
    const d = PACKS[id], I = (window.DEPT_INTRO || {})[id] || {}, ja = !langDept(d) && (S.clang || 'ja') === 'ja' && !!I.ja, L = (a, b) => ja ? a : b;
    const X = (ja ? I.ja : I.en) || I.en || I.ja || {}, how = (window.DEPT_HOW || {})[ja ? 'ja' : 'en'] || [];
    const lvs = d.levels || [], yrs = [0, 1, 2, 3].map(y => lvs.slice(y * 2, y * 2 + 2));
    const sName = sj => { const v = edNm(sj) || {}; return ja ? (v.title || sj.title) : (v.titleT || sj.titleT || v.title || sj.title); };
    const lvName = l => ja ? l.title : (l.titleT || l.title);
    const cmap = new Map(sjInfo(d).map(x => [x.sj.id, x.code])), code = (l, sj) => cmap.get(sj.id) || sj.code || '';
    const crs = l => `<ul class="dcl">${l.subjects.filter(sj => !sj.xl && !endedNow(sj)).map(sj => `<li class="${notReady(sj) ? 'soon' : ''}"><span class="code">${esc(code(l, sj))}</span> ${esc(sName(sj))}${notReady(sj) ? ` <small>${L('準備中', 'coming soon')}</small>` : ''}${sj.tp ? `<small class="dtp">${esc(ja ? sj.tp[0] : sj.tp[1])}</small>` : ''}</li>`).join('')}</ul>`;
    const others = OPEN_D.filter(o => o !== id && PACKS[o] && isUni(PACKS[o]));
    const mineD = S.lang === id && phase(d) !== 'new';
    app.innerHTML = `
      <section class="home dept"${ja ? ' lang="ja"' : ' lang="en"'}>
        <div class="where"><button class="back" id="back" aria-label="${L('もどる', 'Back')}">←</button><nav class="crumbs" aria-label="${L('いまの場所', 'You are here')}"><a href="${urlOf('univ')}">${L('現来書院', 'Genrai Academy')}</a> › <b>${L('学科', 'Department')}</b></nav></div>
        <p class="dico" aria-hidden="true">${I.icon || '📚'}</p>
        <h1 class="syt">${esc(ja ? d.dept : (d.deptT || d.dept))}</h1>
        <p class="sydesc">${esc(ja ? (d.promise || '') : (d.promiseT || d.promise || ''))}</p>
        ${mineD ? `<button class="go ghost" id="dHome">▶ ${L('学習ページへ', 'Go to my classes')}</button>` : `<div class="dacts"><button class="go" id="dGo0">▶ ${L('ためしに学ぶ', 'Try a class')}</button>${S.reg && S.reg[id] && S.reg[id].term ? '' : `<button class="go ghost" id="dApply0">🎓 ${L('出願する', 'Apply')}</button>`}</div>`}
        <h2 class="group">${L('何を学ぶか', 'What you learn')}</h2><p>${esc(X.learn || '')}</p>
        <h2 class="group">${L('どこまで行くか', 'How far you go')}</h2><p>${esc(X.reach || '')}</p>
        <h2 class="group">${L('どう学ぶか', 'How you learn')}</h2><ul class="syl-l">${how.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
        <h2 class="group">${L('4年の道すじ', 'The four years')}</h2>
        ${yrs.map((ls, y) => ls.length ? `<details class="dyear"${y === 0 ? ' open' : ''}><summary><b>${L((y + 1) + '年', ['Year 1', 'Year 2', 'Year 3', 'Year 4'][y])}</b> <span class="small">${esc((X.years || [])[y] || '')}</span></summary>
          ${ls.map(l => `<p class="dsem">${esc(lvName(l))}${langDept(d) && l.cefr ? ' · ' + esc(l.cefr) : ''}</p>${crs(l)}`).join('')}</details>` : '').join('')}
        ${ktreeHtml(d, L, ja)}
        ${fitHtml(id, ja)}
        <h2 class="group">${L('学位', 'Degrees')}</h2>
        <ul class="syl-l">${(d.degrees || []).filter(g => g.id !== 'aa').map(g => `<li><b>${esc(ja ? g.title : g.titleT)}</b> · ${L(`${g.total} 単位（ふつうは ${g.after / 2} 年）`, `${g.total} credits (usually ${g.after / 2} years)`)}</li>`).join('')}</ul>
        ${mineD ? '' : `<button class="go big" id="dGo">${L('この学科で学ぶ', 'Study in this department')}</button>`}
        ${S.reg && S.reg[id] && S.reg[id].term ? '' : `<button class="go ghost" id="dApply">🎓 ${L('この学科に出願する', 'Apply to this department')}</button>`}
        ${others.length ? `<h2 class="group">${L('ほかの学科', 'Other departments')}</h2><p class="small dlinks">${others.map(o => `<a href="${urlOf('dept/' + o)}">${DICON(o)} ${esc(ja ? (PACKS[o].dept || PACKS[o].name) : (PACKS[o].deptT || PACKS[o].dept))}</a>`).join(' · ')}</p>` : ''}
      </section>`;
    document.getElementById('back').onclick = () => (S.lang === id && pack() ? home() : chart());
    ['dGo', 'dGo0'].forEach(k => { const b = document.getElementById(k); if (b) b.onclick = () => { if (!S.clang) S.clang = ja ? 'ja' : 'en'; sail(id); }; });
    ['dApply', 'dApply0'].forEach(k => { const b = document.getElementById(k); if (b) b.onclick = () => goApply(id); });
    if (document.getElementById('dHome')) document.getElementById('dHome').onclick = home;
    app.querySelectorAll('.ktree [data-syl]').forEach(b => b.onclick = () => syllabus(b.dataset.syl));
    window.scrollTo(0, 0);
  }
  /* 大学のページ（2026-12-05 ひびき「大学、学科、学習ページを別にする」）：3つの層
     ① 大学（ここ。/univ/ の入口、#univ）：理念・学科の一覧・出願 ② 学科（#dept/<id>）：教育課程・知識ツリー・合うか ③ 学習（#home などの4つのタブ）。
     入学している人が /univ/ を開くと学習ページへ。大学のページへは「わたし」から */
  /* 大学のサイト（2026-12-06 ひびき「大学ページは本当に大学ページのようにしたい」「大学に関するページ構成を考える」→ 5つの別ページ）
     トップ（/univ/）：校名・標語・出願と在学生の入口・5つの入口・数字・お知らせ。各ページの上に同じ案内（usnav）、下に規則。
     中身は日本語だけ（view = 'chart'）。お知らせは NEWS（重要なものだけ、新しいものを上に） */
  const USITE = { about: ['🏛️', '大学案内', '理念・使命・価値・校章'], academics: ['📚', '学部と学科', '学部と学科・科目カタログ'], admissions: ['🎓', '入学', '新入生・編入生・始められる日'], students: ['🌱', '在学生の方へ', '履修・成績・単位認定・学籍・学年暦・証明書・相談'], news: ['📰', 'お知らせ', '新しいこと'] };
  /* お知らせは、学生が知るべき重要なことだけ（2026-12-06 ひびき「学生に通知すべきではないものは作成しなくても良い」「いまは開発してるのだから、重要なもののみ」）。
     開発中の細かい変更（文字・色・名前の調整・新しいタブなど）は載せない。変更のたびに足さない。足すのは開学・入学・学期・規則など学生の学びや学籍に関わるものだけ */
  const NEWS = [
    ['2026-12-23', '名前が「現来書院」に変わりました', '「現来大学」から「現来書院」（英語 Genrai Academy）に変わりました。まだ正式な大学ではないので、名前もそれに合わせました。将来、認可を受けた「現来大学」を設立することをめざしています。ページの場所、学習の記録、とった単位はそのままです。'],
    ['2026-12-06', '現来書院は2027年3月に開学します', 'いまはプレオープン（試行）中です。だれでも出願して学べ、とった単位と学籍は開学のあとも続きます。入学のページに2027年度の学生募集（募集要項と日程）を載せました。'],
    ['2026-12-06', '新入生と編入生で、入学の流れを分けました', '新入生は、プレオープン中は試験なしで入学できます。2027年3月の開学からは、新入生にも入学試験（生活の基本の知識が中心、20〜25問）を設けます。2年編入・3年編入は編入試験に合格すると、30単位・60単位を認定します。'],
  ];
  // ウェブの形（2026-12-06 ひびき「大学ページでもっと現実っぽく、ウェブってかんじに。いまはモバイル用にみえる」）：
  // 上に校名とメニューの帯（スマホはメニューが横に流れる）、PC は横いっぱいの帯と段組み、下に紺のリンク集
  /* 校名は1つの言語だけ（2026-12-06 ひびき「ロゴは１つの言語のみ。言語べつに用意…まずは日本語、英語、東アジア言語。言語設定を追加」）。
     S.ulang：大学のページの言語（ヘッダーの言語の切りかえと、マイページの設定）。いまは校名だけが変わり、本文は日本語のまま。中国語名は音をあてた仮の名 */
  const UNAME = { ja: '現来書院', en: 'Genrai Academy', ko: '현래서원', zh: '現來書院' };
  const ULANGS = [['ja', '日本語'], ['en', 'English'], ['ko', '한국어'], ['zh', '中文']];
  const ulang = () => UNAME[S.ulang] ? S.ulang : 'ja';
  const uLangAttr = () => ulang() === 'zh' ? 'zh-Hant' : ulang();
  const uName = () => UNAME[ulang()];
  const uLangSel = cls => `<select class="${cls}" aria-label="言語 · Language">${ULANGS.map(([v, n]) => `<option value="${v}" lang="${v === 'zh' ? 'zh-Hant' : v}"${v === ulang() ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  function setULang(v) { if (!UNAME[v]) return; S.ulang = v; save(); paintBrand(); if (view === 'chart') { const y = window.scrollY; route(); window.scrollTo(0, y); } }
  function paintBrand() { const b = document.querySelector('.top .brand'); if (b) b.innerHTML = `<img src="seal.svg" alt=""><span lang="${uLangAttr()}">${esc(uName())}</span>`; paintName(); }
  document.addEventListener('change', e => { if (e.target && e.target.matches && e.target.matches('.uwlsel, .mylsel')) setULang(e.target.value); });
  const UW_LOGO = `<img class="uwlogo" src="seal.svg" alt="" width="52" height="52">`;   // 紋章の右に大学名（2026-12-06 ひびき）
  /* 開学（2026-12-06 ひびき「とわな大学は２０２７年３月に創立することにしよ。今は、仮オープンにすればいいだろうか」→「おおね」）：
     開学＝2027年3月、開学後の最初の学期は 3/30 からの春〜夏学期。それまではプレオープン（試行）。プレオープン中の単位と学籍はそのまま続く */
  const OPEN_DAY = '2027-03-30', preOpen = () => today() < OPEN_DAY;
  const PREOPEN = () => preOpen() ? `<p class="preopen"><b>2027年3月開学</b><span>ただいまプレオープン中です。いまから学べて、とった単位と学籍は開学のあとも続きます。</span></p>` : '';
  const usNav = cur => { const mine = enrolled(); return `<header class="uwhead"><div class="uwbar"><div class="uw-in"><span>${preOpen() ? '2027年3月開学 · ただいまプレオープン中' : 'オンラインの書院 · Online academy'}</span><span class="uwutil">${mine ? `<a href="${urlOf('home')}">マイ学習</a>` : `<a href="${urlOf('students')}">在学生の方</a>`}<a href="${urlOf('mypage')}">${mine ? 'マイページ' : 'ログイン'}</a><a href="catalog/">科目カタログ</a>${uLangSel('uwlsel')}</span></div></div>
    <div class="uw-in uwmain"><a class="uwbrand" href="${urlOf('univ')}">${UW_LOGO}<span><b lang="${uLangAttr()}" class="ul-${ulang()}">${esc(uName())}</b></span></a>
    <nav class="uwnav" aria-label="大学のページ">${UPG.map(k => `<a href="${urlOf(k)}" class="${cur === k ? 'on' : ''}"${cur === k ? ' aria-current="page"' : ''}>${USITE[k][1]}</a>`).join('')}</nav>
    </div></header>`; };   // 出願するボタンはなし。出願は入学のページで（2026-12-06 ひびき「出願するは不要。入学でやるから」）
  /* 下のリンク集（2026-12-06 ひびき「フッダー改善して。いまでも結構良い」）：名門大学のフッターの形。
     上に「学ぶ」への入口1行、まん中に校章と4つの列（関わりのある別ページもここ）、いちばん下に権利の行と上へ戻る */
  const usFoot = () => { const mine = enrolled(); return `<footer class="uwfoot"><div class="uw-in">
    <div class="uwfcta"><p><b>現来書院で学ぶ</b><span>いつでも始められます。入学金と授業料は全額免除なので、お支払い額は0ドルです。</span></p>
      <div>${mine ? `<a class="uwbtn" href="${urlOf('home')}">マイ学習へ</a>` : `<a class="uwbtn" href="${urlOf('admissions')}">入学について</a>`}<a class="uwmore" href="catalog/">科目カタログを見る →</a></div></div>
    <div class="uwfcols">
    <!-- 校章と校名の列はなし（上のヘッダーにあるので。2026-12-06 ひびき「とわなロゴのところはいらない」） -->
    <div><h4>大学について</h4><a href="${urlOf('about')}">大学案内</a><a href="${urlOf('students/courses/calendar')}">学年暦</a><a href="${urlOf('news')}">お知らせ</a></div>
    <div><h4>学び</h4><a href="${urlOf('academics')}">学部と学科</a><a href="catalog/">科目カタログ</a><a href="${urlOf('dept/en')}">英語学科</a></div>
    <div><h4>入学</h4><a href="${urlOf('admissions')}">入学案内</a><a href="${urlOf('admissions/freshman')}">新入生</a><a href="${urlOf('admissions/transfer')}">編入生</a><a href="${urlOf('admissions/requirements')}">募集要項</a><a href="${urlOf('admissions/faq')}">よくある質問</a></div>
    <div><h4>在学生</h4><a href="${urlOf('home')}">マイ学習</a><a href="${urlOf('students')}">在学生の方へ</a><a href="${urlOf('students/courses/registration')}">履修</a><a href="${urlOf('students/status/requirements')}">卒業要件</a><a href="integrity/">学業上の誠実さの規定</a></div></div>
    <div class="uwcopy"><p>© 2026 Genrai Academy · 正式な大学ではなく、公的な認定もまだ受けていません。学位・単位・GPA は、学びの正直な記録です。</p>
      <p class="uwlegal"><a href="terms/">利用規約</a><a href="privacy/">プライバシーポリシー</a><a href="#" data-top>ページの上へ ↑</a></p></div></div></footer>`; };
  // 広い帯の絵：夜明けの空・太陽・緑の丘・青い水（校章の3色）
  const uniCount = () => {
    const open = d => d && d.levels ? sjInfo(d).filter(x => !notReady(x.sj) && !x.sj.xl && !endedNow(x.sj)) : [];
    const la = open(PACKS[UNI]), en = open(PACKS.en), f = new Set(la.map(x => String(x.code).split(' ')[0]));
    return { la, en, fields: f, n: new Set(la.concat(en).map(x => x.sj.id)).size };
  };
  const enrolled = () => { const p = pack(); return p && isUni(p) && phase(p) !== 'new' ? p : null; };
  function chart() {
    clearInterval(timer); R = null; view = 'chart'; focus(false); paintHead();
    const ab = (PACKS.en && PACKS.en.about) || {}, mine = enrolled(), c = uniCount();
    setHash(mine ? 'univ' : '');
    const qs = qtrsAround(today()), qi = qs.findIndex(q => q.e >= today()), yr = qs.slice(qi, qi + 4);
    /* ホームを華やかに（2026-12-06 ひびき「大学ホーム画面がちょっとじみかな」→ 見本 B「数字の帯と学部カード」、「学部の数は別に知らせるべきものではない」）：
       上は空色のグラデーション＋右に大きな校章（PC だけ）、その下に 開学・授業料・開講中の科目 の数字の帯、学部は白いカード（開講中／準備中） */
    app.innerHTML = `
      <div class="usite uweb-top">
        ${usNav('top')}
        <section class="uwhero"><div class="uw-in"><div class="uwhero-t">
          <p class="uwkick">${esc((ab.motto || 'Lux et Nexus').toUpperCase())}</p>
          ${preOpen() ? `<p class="uwopen">2027年3月開学 · プレオープン中</p>` : ''}
          <h1>物語で学ぶ、<br>オンラインの書院。</h1>
          <p class="uwlead">世界のトップ大学の学びの体験を、だれでも、いちばん効率よく。どの授業も実話から始まる物語です。仕事に生かす学びも、自分を育てる学びも、ここから始められます。</p>
          <div class="uwcta">${mine ? `<a class="uwbtn" href="${urlOf('home')}">▶ マイ学習へ</a><span class="uwnow">${esc(termName(mine))}</span>` : `<a class="uwbtn" href="${urlOf('admissions')}">入学について</a><a class="uwmore" href="${urlOf('academics')}">学部と学科を見る →</a>`}</div></div>
          <div class="uwseal" aria-hidden="true"><img src="${BASE}seal.svg" alt=""></div></div></section>
        <section class="uwnum"><div class="uw-in"><p><b>2027<small>.3</small></b><span>開学</span></p><p><b><small>$</small>0</b><span>お支払い</span></p><p><b>${c.n}</b><span>開講中の科目</span></p></div></section>
        <!-- 学部のカードはなし（2026-12-06 ひびき「大学ホームで学部はなくていい」。上の「学部と学科を見る」から） -->
        <section class="uwsec alt"><div class="uw-in uwcols">
          <div class="uwnewsbox"><div class="uwsech"><h2>お知らせ</h2><a href="${urlOf('news')}">一覧 →</a></div>${newsList(5)}</div>
          <aside class="uwcal"><div class="uwsech"><h2>学年暦</h2><a href="${urlOf('students/courses/calendar')}">くわしく →</a></div><ul>${yr.map(q => `<li class="${q.s <= today() && today() <= q.e ? 'now' : ''}"><b>${esc(q.n)}学期</b><span>${esc(dShort(q.s))} 〜 ${esc(dShort(q.e))}</span></li>`).join('')}</ul></aside></div></section>
        <section class="uwsec"><div class="uw-in uwjoin"><div><h2>いつでも、ここから始められます。</h2><p>新入生は試験なし。出願書を書けば、その日から学べます。ログインしなくても出願できます。</p></div>${mine ? `<a class="uwbtn" href="${urlOf('home')}">マイ学習へ</a>` : `<a class="uwbtn" href="${urlOf('admissions')}">入学について</a>`}</div></section>
        ${usFoot()}
      </div>`;
    app.querySelectorAll('[data-apply]').forEach(b => b.onclick = () => goApply());
    app.querySelectorAll('[data-top]').forEach(a => a.onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    save(); window.scrollTo(0, 0);
  }
  /* お知らせはボード形式（2026-12-06 ひびき「お知らせをボード形式にして」）：1行 = 日付・区分・見出し。新しい順。
     お知らせのページでは行を押すと本文が開く（details）。ホームは5行で、押すとお知らせのページのその行（#n<番号>）へ */
  const newsCat = h => /入学|編入|新入生|出願|募集|開学/.test(h) ? '入学' : /学期|学籍|科目|専攻|学科|授業|知識マップ|卒業/.test(h) ? '学び' : /校章|名前|色|理念|使命|価値|文字|デザイン|土台/.test(h) ? '大学' : 'お知らせ';
  const newsRow = (d, h) => `<time datetime="${d}">${esc(d.replace(/-/g, '.'))}</time><span class="ntag t-${{ 入学: 'adm', 学び: 'lrn', 大学: 'uni' }[newsCat(h)] || 'etc'}">${newsCat(h)}</span><b>${esc(h)}</b>`;
  const newsList = (n, open) => n < NEWS.length
    ? `<ul class="unews board">${NEWS.slice(0, n).map(([d, h], i) => `<li><a href="${urlOf('news')}#n${i}">${newsRow(d, h)}</a></li>`).join('')}</ul>`
    : `<ul class="unews board">${NEWS.map(([d, h, bd], i) => `<li><details id="n${i}"${open === 'n' + i ? ' open' : ''}><summary>${newsRow(d, h)}</summary><p>${esc(bd)}</p></details></li>`).join('')}</ul>`;
  function uniSite(k, sub) {
    const anc = decodeURIComponent(location.hash.slice(1));   // #fresh などのページ内の場所
    if (k === 'about' && !SUB && anc === 'cal') return location.replace(urlOf('students/courses/calendar'));
    const ADOLD = { fresh: 'freshman', xfer: 'transfer', boshu: 'requirements', plan: 'requirements' };
    if (k === 'admissions' && !SUB && ADOLD[anc]) return location.replace(urlOf('admissions/' + ADOLD[anc]));   // 入学は1ページだった（〜2026-12-06）：古い #fresh などは下位ページへ
    if (k === 'academics' && TW1 === 'hea') return location.replace(location.pathname.replace(/hea\/(index\.html)?$/, 'nat/'));   // 医療保健学部はなくし、健康科学科は理学部へ戻した（2026-12-07 ひびき「理学部に入れよう」）
    if (k === 'academics' && TW1 === 'pro') return location.replace(location.pathname.replace(/pro\/(index\.html)?$/, 'bus/'));   // 専門職学部は3学部に分けた（2026-12-07）
    if (k === 'academics' && TW1 === 'soon') return location.replace(location.pathname.replace(/soon\/(index\.html)?$/, 'hum/'));   // 準備中の学科のページはなくした（各学部に非アクティブで）   // 古い URL（about/#cal）は学年暦のページへ
    sub = PSUB[k] && k === PAGE && sub === SUB ? SUB : '';
    clearInterval(timer); R = null; view = 'chart'; focus(false); paintHead(); setHash(k);
    const ab = (PACKS.en && PACKS.en.about) || {}, mine = enrolled(), c = uniCount(), SB = sub && PSUB[k].find(x => x[0] === sub), sub2 = sub && sub === SUB ? SUB2 : '', KB = sub2 && KIDS[k][sub].find(x => x[0] === sub2), KG = sub && KIDS[k] && KIDS[k][sub];
    const fl = KEI.map(([kk, kn, fs]) => [kn, fs.filter(f => c.fields.has(f)), kk]).filter(([, fs]) => fs.length);
    const dn = f => { const x = FLD[f] ? FLD[f][1] : f; if (NOT_DEPT.includes(f)) return x; return /科$|基礎/.test(x) ? x : /学$/.test(x) ? x + '科' : x + '学科'; };
    const subDesc = (kk, d) => FAC_INTRO[kk] ? FAC_INTRO[kk][0] : d;   // 学部の説明＝ひとことの紹介
    const T = KB ? ['', KB[1], KB[2]] : SB ? ['', SB[1], subDesc(SB[0], SB[2])] : USITE[k];
    const kidIdx = (k2, g) => `<ul class="uwidx">${KIDS[k2][g].map(([id, nmx, d]) => `<li><a href="${urlOf(k2 + '/' + g + '/' + id)}"><b>${nmx}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>`;   // まとめのページ＝その下の項目の一覧
    const idx = (k2, lead) => `${lead}<ul class="uwidx">${PSUB[k2].map(([id, nmx, d]) => `<li><a href="${urlOf(k2 + '/' + id)}"><b>${nmx}</b><span>${esc(subDesc(id, d))}</span></a></li>`).join('')}</ul>`;   // 目次
    let h = '';
    if (k === 'about') {
      const qs = qtrsAround(today()), i = qs.findIndex(q => q.e >= today()), yr = qs.slice(i, i + 4);
      // 土台は一般の大学と同じ3段：理念（Wonder：なぜ？とありがとう）→ 使命 → 価値。その下に学び方。原点（universitas）は価値の「協力」の中へ（2026-12-06 ひびき「一般にする。うにうぇるしたすは後で使えるかも。または価値とか」）
      // 1つずつ別のページ（2026-12-06 ひびき「理念とか使命とか別ページとして独立」）。大学案内のトップは、下位ページの目次
      const AB = {
        founder: `        <p>たくさんの学生が、毎日とても頑張っています。けれど、なぜ学ぶのかがわからないまま授業は進み、一度つまずくと、その差は広がっていきます。周りを見る余裕もなく、ただ耐えて、受験が終わったとき「あれは何だったのだろう」という虚しさが残る。その痛みは、頑張った人が受け取るべきものではありません。</p>
        <p class="umission">わたしは、それを変えたいと思っています。</p>
        <p>現来書院は、学ぶ意味が見える場所でありたい。今わからない20%は、捨てたものではなく、先へ進むなかでつながる可能性です。まちがえても、休んでも、また戻ってこられる。比べるのは誰かではなく、昨日の自分です。</p>
        <p>同じ思いを持つ人が集まり、ともに学ぶ場所。頑張った人が、終わったときに虚しさではなく、自分に残ったものを感じられる大学を、ここから作っていきます。</p>
        <p class="usign">現来書院 創立者${FOUNDER ? '　' + esc(FOUNDER) : ''}</p>`,   // 創立者のことば（2026-12-07 ひびき「私はそれを変えたい…私のようなことを思う人たちを集めて、とわな大学でこの思いを告げたい」。文はひびきの言葉から）
        philosophy: `        <p class="umission">Wonder（気づき）― 当たり前だと思わないこと。</p>
        <p class="small">1つの根から、2つの枝が伸びます。英語の wonder には、どちらの意味もあります（I wonder why… ＝なぜだろう／wonderful ＝ありがたい、すばらしい）。</p>
        <div class="ucols3 two">
          <div><b>なぜ？</b><small>世界を知る · Lux（光）</small><p>学びは「なぜ？」という驚きから始まります（哲学は驚きから始まる、とプラトンとアリストテレス）。わからないことは、はずかしくありません。</p></div>
          <div><b>ありがとう</b><small>世界とつながる · Nexus（つながり）</small><p>「有り難し」＝あるのが当たり前ではない、が語源です。英語の thank も think と同じ根で「心にとめる」。教えてくれた人、ともに学ぶ人に。</p></div>
        </div>
        <p class="umotto big"><i>${esc(ab.motto || 'Lux et Nexus')}</i><br><span>${esc(ab.mottoJ || '光と、つながり')}</span></p>
        <p><b>ビジョン</b>　${esc(ab.vision || '')}</p>
        <p>世界のトップ大学の学びの体験を、だれでも、いちばん効率よく。</p>`,
        mission: `        <p class="umission">やさしく、ともに学び、まちがえても戻ってこられる場所で、一人ひとりを良い方向へ導く。</p>
        <h2 class="group">学び方</h2>
        <p class="umission">本質から学び、自分の足で立ち、世界を正しく見る。</p>`,
        values: `        <div class="ucols3 four">
          <div><b>やさしさ</b><small>Kindness</small><p>だれにでもやさしく。まちがえた人にも。</p></div>
          <div><b>協力</b><small>Together</small><p>ひとりで勝つより、ともに伸びる。教えあい、助けあう。大学（university）の語源 universitas も、教える人と学ぶ人の集まりのことです。</p></div>
          <div><b>立ち戻る勇気</b><small>Return</small><p>まちがった道に気づいたら、はずかしがらずに戻る。失敗を責めず、やり直せる場所。</p></div>
          <div><b>よりよくする</b><small>Improve</small><p>きのうより少しよく。学びも、この大学そのものも。</p></div>
        </div>`,
        promises: `        <div class="ucols3">
          <div><b>授業</b><p>どの授業も実話から始まる物語。単位は、かけた時間ではなく、学習目標を身につけたかで決まります。</p></div>
          <div><b>成績</b><p>かんたんにはしません。期末試験は目標ごとに出題し、成績は正直につけます。</p></div>
          <div><b>誠実さ</b><p>自分の力で学びます。<a href="integrity/">学業上の誠実さの規定</a>があります。</p></div>
        </div>`,
        identity: `        <div class="ucrest">${SEAL}<ul class="ucolors"><li><i style="background:#215187"></i>外洋の海 · ありがとう（Nexus）の葉</li><li><i style="background:#8EB4FF"></i>晴れた空 · なぜ？（Lux）の葉</li></ul></div>
        <p class="small">校章は、二重の輪と点の輪の中に、月桂樹の葉の輪と「双葉」をおいた円の印です。まん中の双葉は、下の丸い種が理念の Wonder（当たり前だと思わない）で、そこから「なぜ？」と「ありがとう」の2枚の葉が開きます。芽は、学びが始まったばかりで、だれでも伸びることのしるしです。サイト・学習ページ・書類のどこでも、この校章を使います（ブラウザのタブの小さな絵だけは、小さすぎるので双葉だけ）。文字は入れず、形だけで「現来」とわかるようにしています。色は本物の海と空からとりました（海の色の国際的な物さし Forel-Ule の FU2 と、晴れた日の空）。</p>`,
        organization: (() => {   // 大学の組織（2026-12-07 ひびき「9つの大学…学問の学びと職業の学びは公式的なグループではなくて、ただ見やすくするだけ」）。中身は CLG・KEI から
          const row = c => c[3].map(kk => { const K = KEI.find(x => x[0] === kk); if (!K) return ''; const ds = K[2].filter(f => FLD[f] && !NOT_DEPT.includes(f)).map(f => esc(dn(f))).join('・');
            return `<tr><td><b>${esc(c[1])}</b><br><small>${esc(c[2])}</small></td><td><a href="${urlOf('academics/' + kk)}">${esc(K[1])}</a></td><td>${ds}</td></tr>`; }).join('');
          const tb = g => `<table class="tr uorg"><tr><th>大学</th><th>学部</th><th>学科</th></tr>${CLG.filter(c => c[4] === g).map(row).join('')}</table>`;
          return `        <p>現来書院（Genrai Academy）の中には <b>${CLG.length}つの大学</b>（College・School）があり、それぞれの大学に学部、学部の中に学科があります。</p>
        <p class="umission">現来書院 › 大学 › 学部 › 学科</p>
        <p>学部は学位を決める土台、学科はそこから選ぶ専攻です。入学したら、だれでも自由専攻で、どの大学の科目もとれます。</p>
        <p class="small">下の「学問の学び」と「職業の学び」は、正式な段ではありません。大学を見やすく2つに分けて並べているだけです。</p>
        <h2 class="group">学問の学び <span class="small">Arts &amp; Sciences</span></h2>
        <p class="small">知ること・考えることそのものを学ぶ大学。大学院では PhD へ。</p>
        ${tb('as')}
        <h2 class="group">職業の学び <span class="small">Professional Schools</span></h2>
        <p class="small">学んだことを仕事に使う大学。大学院では MBA・JD・EdD・MFA など職業ごとの学位へ。</p>
        ${tb('pro')}
        <p><a class="go ghost" href="${urlOf('academics')}">学部と学科をくわしく見る →</a></p>`; })(),
        calendar: `        <table class="tr ucal"><tr><th>学期</th><th>期間</th></tr>${yr.map(q => `<tr${q.s <= today() && today() <= q.e ? ' class="now"' : ''}><td>${esc(q.n)}学期</td><td>${esc(dShort(q.s))} 〜 ${esc(dShort(q.e))}</td></tr>`).join('')}</table>
        <p class="small">年4回（クォーター制）。学期のあいだは休みです。学期は申請した日の学期1つ（秋学期など）。学期は成績表の区切りで、週と期限は科目ごとです。科目を足した週が1週目で、15週（14講と期末）で終わるのが目安、期限はそのあと${RUN_SPARE}週です。学期が変わっても、途中の科目は続きから学べます。</p>`
      };
      if (sub) {
        h = AB[sub];   // 前へ・次へ はなし（2026-12-06 ひびき「次へ使命　これ要らない」）
      } else {
        h = `<p>現来書院は、物語で学ぶオンラインの学びの場です。仕事に生かす学びも、自分を育てる学びも、同じ場所で続けられます。土台は、<b>理念 → 使命 → 価値</b> の3つ。その考えと、校章と色をここにまとめています。</p>
        <p>書院は、むかし、学びたい人たちが自分たちで作った学びの場の名前です。現来書院は正式な大学ではありません。将来、認可を受けた「現来大学」を設立することをめざしています。</p>
        <p class="umotto big"><i>${esc(ab.motto || 'Lux et Nexus')}</i><br><span>${esc(ab.mottoJ || '光と、つながり')}</span></p>
        ${idx('about', '')}`;
      }
    } else if (k === 'academics') {
      const want = me().want || [], soon = LANGS.filter(l => l[6] !== 'en');   // 英語の仲間（イギリス・オーストラリア）は英語学科の中
      /* 学部のページ（2026-12-06 ひびき「準備中の学科は削除。各学科のところに非アクティブとしていれておいて」「学部紹介では専攻非表示」）：
         その学部の学科をすべて出し、開いている科目がない学科は 非アクティブ（うすく・準備中）。専攻・コースはここには出さない（学籍と卒業要件で）。
         言語の学科（英語以外）は人文学部に非アクティブで並べ、「学びたい」を押すと次に開く学科の参考にする（前の 準備中の学科 ページの代わり） */
      /* 学部と学科の紹介（2026-12-06 ひびき「学部ページから学部に関する紹介をして、各学科の紹介があるのがいいかも」）：
         学部は 何を学ぶか＋どんな人を育てるか、学科は1文。専攻の単位や理由はここには書かない（卒業要件のページだけ。ひびき「これは不要」） */
      const nOf = x => new Set(c.la.concat(c.en).filter(y => String(y.code).startsWith(x + ' ')).map(y => y.sj.id)).size;
      const fac = kk => { const K = KEI.find(x => x[0] === kk); if (!K) return '';
        const fi = FAC_INTRO[kk] || ['', ''];
        const lasO = (() => { const P = PACKS[UNI]; return P ? majorsOf(P).find(o => o.f === 'LAS') : null; })();
        const fs = K[2].filter(f => FLD[f] && !NOT_DEPT.includes(f)).sort((x, y) => (nOf(y) > 0) - (nOf(x) > 0));
        const card = x => { const n = x === 'LAS' ? (lasO && lasO.open ? 1 : 0) : nOf(x); if (x === 'LAS') return `<div class="udcard${n ? '' : ' off'}"${n ? '' : ' aria-disabled="true"'}><b><span aria-hidden="true">${FLD[x][0]}</span> ${esc(dn(x))}</b><p>${esc(DEPT_INTRO[x] || '')}</p><small>${n ? '分野をまたぐ専攻' : '準備中'}</small></div>`; return `<div class="udcard${n ? '' : ' off'}"${n ? '' : ' aria-disabled="true"'}><b><span aria-hidden="true">${FLD[x][0]}</span> ${esc(dn(x))}</b><p>${esc(DEPT_INTRO[x] || '')}</p><small>${n ? n + ' 科目' : '準備中'}</small></div>`; };
        const lang = kk === 'hum' ? soon.map(([id, f, ja]) => `<button class="udcard off lang${want.includes(id) ? ' on' : ''}" data-want="${id}" aria-pressed="${want.includes(id) ? 'true' : 'false'}"><b><span aria-hidden="true">${f}</span> ${esc(ja)}</b><p>${esc(ja)}を、ことば・暮らし・文化から学ぶ学科です。</p><small>準備中 · ${want.includes(id) ? '✓ 学びたい' : '学びたい'}</small></button>`).join('') : '';
        const C = clgOf(kk);
        return `${C ? `<p class="small">${esc(C[1])}（${esc(C[2])}） › ${esc(K[1])}</p>` : ''}<div class="ufacintro"><p>${fi[1]}</p></div>
        <h2 class="group">学科</h2>
        <div class="udgrid">${fs.map(card).join('')}${lang}</div>
        <p class="small">うすい学科は準備中です。${kk === 'hum' ? '言語の学科は「学びたい」を押すと、次に開く学科を決める参考にします。' : ''}${kk === 'gen' ? `教養学科は、300番台以上の科目と、3つめの学部（理学部・工学部）の科目がそろうと開きます（要件は<a href="${urlOf('students/status/requirements')}">卒業要件</a>）。` : ''}</p>
        ${kk === 'gen' ? laTreeHtml(false, 'gen') : ''}
        ${kk === 'gen' ? `<h2 class="group">教養科目（すべての学生）</h2>
        <p><b>教養</b>は学科ではなく、どの専攻の学生もとる卒業要件の1つです（30単位）。区分が「教養」の科目がこれに入り、いろいろな学部にあります。教養に数えた科目は、教養学科の専攻には数えません。</p>
        <div class="udgrid">${NOT_DEPT.filter(f => nOf(f)).map(x => `<div class="udcard"><b><span aria-hidden="true">${FLD[x][0]}</span> ${esc(dn(x))}</b><p>${esc(DEPT_INTRO[x] || '')}</p><small>${nOf(x)} 科目</small></div>`).join('')}</div>` : ''}
        ${kk === 'hum' && (PACKS.zh || PACKS.nen) ? `<p class="small tries">${PACKS.zh ? `<button class="link" data-l="zh">標準中国語をためす（作りかけ）</button>` : ''}${PACKS.nen ? ` · <button class="link" data-l="nen">新英語（非公式の実験）</button>` : ''}</p>` : ''}`; };
      const facOpen = kk => { const K = KEI.find(x => x[0] === kk); return !!K && (kk === 'gen' || K[2].some(f => FLD[f] && !NOT_DEPT.includes(f) && nOf(f) > 0)); };   // 開いている科目のある学科がある学部
      const AC = PSUB.academics, li = ([id, nmx, d]) => `<li><a href="${urlOf('academics/' + id)}"><b>${nmx}</b><span>${esc(subDesc(id, d))}</span></a></li>`, later = AC.filter(x => !facOpen(x[0]));
      /* 学部と学科の一覧（2026-12-07 ひびき「学問の学びは一般大学…職業の学びは各学部ごとに大学をつけよう。例えば工学部は工科大学の下に工学部」）：
         現来書院 › 〇〇大学 › 学部 › 学科 の4段（韓国の総合大学の 공과대학・경영대학 と同じ形）。〇〇大学の名前は CLG だけで変えられる。
         学問の学び（その上が PhD）＝教養・人文・社会科学・理の4大学（はじめは文理大学1つだったが分けた）。職業の学び（MD・JD・EdD・MBA・MFA など職業の学位がある）＝学部ごとに大学。
         工学は PhD も多いが Engineering School として分かれ、仕事の資格に直結するので職業の側。芸術は作り手の最終学位が MFA・DMA なので職業の側。学位・卒業要件は変えない。開いていない学部はうすく */
      const PRO_NEXT = { eng: 'MEng・PhD', bus: 'MBA・DBA', law: 'JD・LLM', edu: 'MEd・EdD', art: 'MFA・DMA' };
      const liC = x => { const C = clgOf(x[0]), one = !!C; let o = li(x); if (one) o = o.replace(`<b>${x[1]}</b>`, `<b>${esc(C[1])} › ${x[1]}</b>`); return PRO_NEXT[x[0]] ? o.replace('</span></a></li>', `<br><small>${one ? esc(C[2]) + ' · ' : ''}この先の学位：${PRO_NEXT[x[0]]}</small></span></a></li>`) : o; };
      const ulOf = ids => { const xs = ids.map(id => AC.find(x => x[0] === id)).filter(Boolean), on = xs.filter(x => facOpen(x[0])), off = xs.filter(x => !facOpen(x[0]));
        return `${on.length ? `<ul class="uwidx">${on.map(liC).join('')}</ul>` : ''}${off.length ? `<ul class="uwidx off">${off.map(liC).join('')}</ul>` : ''}`; };
      const AS = CLG.filter(c => c[4] === 'as'), PRO = CLG.filter(c => c[4] === 'pro');
      h = sub ? fac(sub) : `<p>現来書院の中には${CLG.length}つの<b>大学</b>があり、それぞれの大学に学部、学部の中に学科があります（現来書院 › 〇〇大学 › 学部 › 学科）。学部は学位を決める土台、学科はそこから分かれる専攻です。入学したら、だれでも<b>自由専攻</b>で、どの大学・学部の科目もとれます。</p>
        ${laTreeHtml(false, 'all')}
        <h2 class="group">学問の学び <span class="small">Arts &amp; Sciences</span></h2>
        <p>知ること・考えることそのものを学ぶ大学です。大学院まで進むと、その上は <b>PhD</b>（Doctor of Philosophy）です。PhD の Philosophy は「哲学」ではなく、昔の大学で神学・法学・医学以外の学問をまとめて呼んだ名前の名残です。</p>
        ${ulOf(AS.flatMap(c => c[3]))}
        <h2 class="group">職業の学び <span class="small">Professional Schools</span></h2>
        <p>学んだことを仕事に使う大学です。大学院では、医学の MD・法学の JD・教育の EdD・経営の MBA と DBA・芸術の MFA のように、職業ごとの学位があります（工学は PhD も多い）。現来では、学問の学びと同じ<b>学士</b>で、入門〜中級までです（資格や免許への道はありません）。</p>
        ${ulOf(PRO.flatMap(c => c[3]))}
        ${later.length ? `<p class="small">うすい学部は、学科と科目を準備中です。科目ができると濃くなります。</p>` : ''}` + `<p><a class="go ghost" href="catalog/">科目カタログ（すべての科目） →</a></p>`;
    } else if (k === 'admissions') {
      const OT = termSpan(OPEN_DAY), go = `<p><button class="go big" data-apply="1">出願する</button></p><p class="small">ログインしなくても出願できます。</p>`, L = id => urlOf('admissions/' + id);
      /* 入学を下位ページに（2026-12-06 ひびき「入学のメニューを他のウェブをみてそれらしきにつくって」「入学ページに毎学習は違う」）：
         ほかの大学の入学のページ（WGU：入学の要件・学費・編入の単位・入学の手順、放送大学：入学資格・学費・出願、日本と韓国の大学：募集要項・入試・学費・日程・よくある質問）にならう。
         入学は出願する人のためだけ：マイ学習への入口は出さない（在学生の方へ › 学生のページ にある）。出願の画面は今までどおり admissions/apply/ */
      const AD = {
        freshman: `<p>はじめて大学で学ぶ人は、<b>1年</b>から入学します。年齢・学歴の条件はありません。</p>
        <h2 class="group">入学までの流れ</h2>
        <ol class="usteps"><li><b>出願書</b><span>学科と名前、学びたいこと（ひとこと）</span></li><li><b>合格通知</b><span>プレオープン中は試験なし。開学（2027年3月）からは<a href="${L('exam')}">入学試験</a>（25問）のあとに</span></li><li><b>入学の署名</b><span>学ぶ約束に署名して入学。その日から学べます</span></li></ol>
        <p class="small">出願から入学まで、すべてこのサイトの中でできます。書類を送る必要はありません。出願はいつでもできます。</p>
        <h2 class="group">学科と専攻</h2>
        <div class="ucols3 two"><div><b>英語学科</b><p>ゼロからでも始められます。1年の A1 から。</p></div><div><b>自由専攻</b><p>入学すると、だれでも自由専攻から。どの学部の科目も自由にとれます。専攻は、要件を満たすととれます（<a href="${urlOf('students/status/requirements')}">卒業要件</a>）。</p></div></div>
        ${go}`,
        transfer: `<p>ほかの大学で学んだ人は、<b>2年編入</b>か<b>3年編入</b>で入学できます。入学のときに、前の大学の単位を認定します。</p>
        <h2 class="group">入学までの流れ</h2>
        <ol class="usteps"><li><b>出願書</b><span>新入生と同じ出願書で「2年編入」か「3年編入」を選び、前の大学の名前を書きます</span></li><li><b>編入試験</b><span>英語学科は英語の力を約5分で（B1 で2年・B2 で3年）。自由専攻は、それより前の学年の科目から20問で、80点で合格</span></li><li><b>認定と合格通知</b><span>2年編入は30単位、3年編入は60単位を入学のときに認定。届かなければ1年から入学します</span></li></ol>
        <h2 class="group">認定する単位</h2>
        <table class="tr ureq"><tbody><tr><th>2年編入</th><td>30単位</td></tr><tr><th>3年編入</th><td>60単位（いちばん多い場合）</td></tr><tr><th>4年編入</th><td>ありません。ほかの大学で4年だった人も3年編入です</td></tr></tbody></table>
        <ul class="strl"><li>卒業に必要なのは、新入生と同じ学士の基準（120単位）です。認定した単位は、その中を埋めます。</li><li>最低30単位（学位の1/4）と、専攻・副専攻のそれぞれ半分以上は、現来書院で修得します。</li><li>1〜2年の内容で抜けているところは、橋わたしの科目（ブリッジ）で補えます。</li><li>入学のあとも、ほかの大学の成績を読み込んで認定できます（<a href="${urlOf('students/courses/credit')}">単位認定</a>）。</li></ul>
        ${go}`,
        requirements: `<p>2027年度の学生募集の要項です。数字はいまの目安で、変わることがあります。</p>
        <h2 class="group">募集の内容</h2>
        <table class="tr ureq"><tbody>
          <tr><th>募集する課程</th><td>${(PACKS[UNI].degrees || []).concat(PACKS.en ? (PACKS.en.degrees || []) : []).filter(g => g.id !== 'aa').length ? '学士（120単位）。学位の名前は主専攻の学部ごと：' + KEI.flatMap(k => facDegs(k[0]).map(g => g[0])).join('・') : '学士（120単位）'}</td></tr>
          <tr><th>学科</th><td>英語学科・自由専攻（教養学部ほか、すべての学部の科目をとれます）</td></tr>
          <tr><th>出願資格</th><td>年齢・学歴の条件はありません。自分で学びを進められる人。編入生は、編入試験に合格すること。</td></tr>
          <tr><th>選考</th><td>新入生：入学試験（2027年3月の開学から。プレオープン中は試験なし）。編入生：編入試験。くわしくは<a href="${L('exam')}">入学試験</a>。</td></tr>
          <tr><th>出願期間</th><td>随時（いつでも）。開学後の最初の学期から学ぶ人は、${esc(dLong(OT.s))}の前日までに。</td></tr>
          <tr><th>入学の時期</th><td>随時。開学後の最初の学期は ${esc(OT.n)}（${esc(dLong(OT.s))} 〜 ${esc(dLong(OT.e))}）。</td></tr>
          <tr><th>費用</th><td>出願料 $15（入学したら返還）・入学金 $25・授業料 1学期 $300（どれも仮）。入学金と授業料は全額免除なので、お支払い額は0ドルです（<a href="${L('fees')}">学費</a>）。</td></tr>
          <tr><th>必要なもの</th><td>スマホかパソコン。記録はこの端末に残ります。ログインすると、別の端末でも続きから学べます。</td></tr>
        </tbody></table>
        <h2 class="group">定員（目安）</h2>
        <table class="tr ureq uquota"><tr><th>学科</th><th>新入生</th><th>編入生</th></tr>${Object.entries(INTAKE).filter(([d]) => PACKS[d]).map(([d, q]) => `<tr><td>${esc(PACKS[d].dept)}</td><td>${q.new.toLocaleString()} 人</td><td>${q.xfer.toLocaleString()} 人</td></tr>`).join('')}</table>
        <p>学科ごとに定員の目安があります。定員をこえても、同じ条件で入学できます（学び・単位・学位・扱いは同じです）。定員は、学科ごとにどれだけ志願があるかを見て、先生と教材づくりの手間を学科に配分するためのものです。</p>
        <h2 class="group">日程</h2>
        <table class="tr ureq"><tbody>
          <tr><th>2026年12月</th><td>プレオープン（試行）はじまり・出願の受け付けはじまり</td></tr>
          <tr><th>2027年1月</th><td>科目の1月版（改善した内容）</td></tr>
          <tr><th>2027年3月</th><td>現来書院 開学（創立）。新入生の入学試験はじまり</td></tr>
          <tr><th>${esc(dLong(OT.s))}</th><td>開学後の最初の学期（${esc(OT.n)}）はじまり</td></tr>
        </tbody></table>
        <p class="small">プレオープン中にとった単位と学籍は、開学のあともそのまま続きます。学期の日付は<a href="${urlOf('students/courses/calendar')}">学年暦</a>にあります。</p>`,
        exam: `<h2 class="group">新入生の入学試験</h2>
        <p>2027年3月の開学から、新入生は入学試験を受けます。プレオープン中は試験なしで入学できます。</p>
        <ul class="strl"><li>入学試験は、現来付属高校の<b>卒業試験と同じ試験</b>です。付属高校で3年学んだ人は、その成績で入学できます。高校を学ばずに大学だけで学びたい人が、この試験を受けます。</li>
          <li>問うのは「これを知っておけば、幸せで、満足して、独立した個人として生きられる」ことです。専門知識より、生活に必要な基本の知識が中心で、常識で解ける問いもあります。</li>
          <li>25問を5つのカテゴリ（お金と仕事・心・体と暮らし・関係・社会、各5問）に分けます。</li></ul>
        <table class="tr ureq"><tbody><tr><th>合格</th><td><b>平均60点以上、かつどのカテゴリも40点以上</b></td></tr><tr><th>合格通知</th><td>カテゴリごとの点と、自分の点・カットスコアが出ます</td></tr><tr><th>届かなかったら</th><td>付属高校の内容で学んでから、もう一度受けられます</td></tr></tbody></table>
        <p class="small">問題は、付属高校の内容が決まってから作ります。</p>
        <h2 class="group">編入試験</h2>
        <table class="tr ureq"><tbody><tr><th>英語学科</th><td>英語の力を約5分で確かめます。B1 で2年編入、B2 で3年編入</td></tr><tr><th>自由専攻</th><td>入る学年より前の学年の科目から20問。80点で合格</td></tr><tr><th>届かなかったら</th><td>1年から入学します</td></tr></tbody></table>
        <h2 class="group">カットスコア</h2>
        <p>試験の点を高い順に並べて、定員の人数めの点です。合格した人はだれでも入学でき、カットスコアより上でも下でも同じ条件です。プレオープン中は、カットスコア＝合格ライン（編入試験 80点）です。</p>
        <h2 class="group">試験の正直さ</h2>
        <p>試験は自分の力だけで受けます。はじめに正直さの約束に署名します。カメラや画面の録画で見張ることはしません。学びは自分のためのものだからです。不正がわかったときは、結果と入学を取り消し、180日たつまで出願できません（<a href="integrity/">学業上の誠実さの規定</a>）。</p>`,
        steps: `<p>出願から入学まで、すべてこのサイトの中でできます。書類を送る必要はありません。</p>
        <h2 class="group">4つのステップ</h2>
        <ol class="usteps"><li><b>出願書</b><span>学科・入学の形（新入生／2年編入／3年編入）・名前・学びたいこと。約2分</span></li><li><b>試験</b><span>編入生は編入試験。新入生は開学（2027年3月）から入学試験。プレオープン中の新入生はなし</span></li><li><b>合格通知</b><span>その場で出ます。合格の日付が学籍に残ります</span></li><li><b>入学の署名</b><span>学ぶ約束を書き写して署名すると入学。その日から科目を選んで学べます</span></li></ol>
        <h2 class="group">出願の前に</h2>
        <ul class="strl"><li>出願はいつでもできます（随時）。</li><li>ログインしなくても出願できます。記録はこの端末に残り、ログインすると別の端末でも続きから学べます。</li><li>編入生は、前の大学の名前が要ります。</li></ul>
        ${go}`,
        fees: `<p>現来書院の学費は、出願料 $15・入学金 $25・授業料 1学期 <b>$300</b> です（どれも仮の額）。授業料は学期ごとの定額で、取る科目の数にかかわらず同じです。出願料は入学すると返還し、入学金と授業料は<b>全額免除</b>なので、実際のお支払い額は <b>0ドル</b>です。</p>
        <p class="small">額は「定価」ではなく、いまの質の授業と手続きを1人に出すのにかかる費用の見積もりです。ただの無料ではなく、これだけかかるものを現来書院が負担して免除している、という意味で出しています。</p>
        <h2 class="group">かかるお金</h2>
        <table class="tr ureq"><tbody><tr><th>出願料</th><td>$15（入学したら返還）</td></tr><tr><th>入学金</th><td>$25（入学時のみ）</td></tr><tr><th>授業料</th><td>1学期 $300（定額。科目の数にかかわらず同じ）</td></tr><tr><th>学費の免除</th><td>入学金と授業料の全額</td></tr><tr><th>お支払い額</th><td><b>0ドル</b></td></tr><tr><th>教材</th><td><b>0ドル</b>（すべてサイトの中にあります）</td></tr></tbody></table>
        <p class="small">授業料は、いまの質の授業を1人に1学期出す費用を、標準の5科目（15単位）ぶんで見積もった仮の額です（$300 ＝ 授業づくり $105・学びのサポート $75・試験と記録 $25・サーバー $10・大学の運営 $85）。科目を確定すると、マイ学習の 学籍 › 学費 で明細を見て、履修登録を確定できます（お支払い額 0ドル）。カードの入力はありません。</p>
        <p class="small">ほかにかかるのは、スマホかパソコンと、インターネットの通信だけです。</p>`,
        schedule: `<h2 class="group">日程</h2>
        <table class="tr ureq"><tbody>
          <tr><th>2026年12月</th><td>プレオープン（試行）はじまり・出願の受け付けはじまり</td></tr>
          <tr><th>2027年1月</th><td>科目の1月版（改善した内容）</td></tr>
          <tr><th>2027年3月</th><td>現来書院 開学（創立）。新入生の入学試験はじまり</td></tr>
          <tr><th>${esc(dLong(OT.s))}</th><td>開学後の最初の学期（${esc(OT.n)}）はじまり</td></tr>
        </tbody></table>
        <p class="small">プレオープン中にとった単位と学籍は、開学のあともそのまま続きます。学期の日付は<a href="${urlOf('students/courses/calendar')}">学年暦</a>にあります。</p>`,
        faq: `<dl class="ufaq">
        <dt>ログインしないと出願できませんか？</dt><dd>ログインしなくても出願できます。記録はこの端末に残ります。ログインすると、別の端末でも続きから学べます。</dd>
        <dt>書類を送る必要はありますか？</dt><dd>ありません。出願から入学の署名まで、すべてこのサイトの中でできます。編入生は、前の大学の名前を出願書に書きます。</dd>
        <dt>年齢や学歴の条件はありますか？</dt><dd>ありません。自分で学びを進められる人なら、だれでも出願できます。</dd>
        <dt>英語がまったくできなくても入れますか？</dt><dd>入れます。英語学科は1年の A1（いちばんやさしい段階）から始まります。</dd>
        <dt>お金はかかりますか？</dt><dd>実際のお支払い額は0ドルです。授業料は1学期 $300（仮・定額）ですが、全額免除です。入学金・教材もかかりません（<a href="${L('fees')}">学費</a>）。</dd>
        <dt>入学試験に落ちたら？</dt><dd>付属高校の内容で学んでから、もう一度受けられます。編入試験に届かなかった人は、1年から入学できます。</dd>
        <dt>定員をこえたら入れませんか？</dt><dd>入れます。定員をこえても、同じ条件で入学できます。</dd>
        <dt>プレオープン中にとった単位はどうなりますか？</dt><dd>開学のあともそのまま続きます。学籍も同じです。</dd>
        <dt>ほかの大学の単位は使えますか？</dt><dd>編入なら入学のときに最大60単位を認定します。入学のあとも、成績を読み込んで認定できます（<a href="${urlOf('students/courses/credit')}">単位認定</a>）。</dd>
        <dt>途中で休んだり、やめたりできますか？</dt><dd>できます。休学・退学の届け出があり、再入学はいつでもできます（<a href="${urlOf('students/status')}">学籍</a>）。</dd>
        <dt>学位は公的に認められますか？</dt><dd>まだです。現来書院は公的な認定（アクレディテーション）を受けていません。単位・成績・学位は、現来書院の正直な学びの記録です。</dd></dl>`
      };
      h = sub ? AD[sub] : idx('admissions', `${PREOPEN()}
        <p>現来書院への入学は2つ。はじめて大学で学ぶ<b>新入生</b>と、途中の学年から入る<b>編入生</b>（2年編入・3年編入）です。どちらも同じ出願書から始まります。</p>
        <div class="upaths uadm"><a href="${L('freshman')}"><b>新入生</b><span>1年から。プレオープン中は試験なし。2027年3月の開学からは入学試験があります。</span><em>くわしく →</em></a>
        <a href="${L('transfer')}"><b>編入生</b><span>2年編入（30単位を認定）・3年編入（60単位を認定）。編入試験があります。</span><em>くわしく →</em></a></div>
        ${go}`);
    } else if (k === 'students') {
      const qs = qtrsAround(today()), i = qs.findIndex(q => q.e >= today()), yr = qs.slice(i, i + 4);
      const L4 = [['home', '🏠', 'マイ学習', '今学期の科目・科目の追加と変更'], ['transcript', '📄', '成績', '単位・GPA・成績表'], ['status', '🪪', '学籍', '在学の状態・履歴・決まり'], ['grad', '🎓', '卒業', '必要な単位と残り'], ['mypage', '👤', 'マイページ', '名前・ログイン・設定']];
      const LF = {
        portal: `${mine ? '' : `<p class="small">入学すると使えます。<a href="${urlOf('admissions')}">入学について ›</a></p>`}
        <div class="ucards four">${L4.map(([kk, ic, nmx, d]) => `<a class="ucard ${mine || kk === 'mypage' ? '' : 'off'}" href="${urlOf(kk)}"><span class="ui" aria-hidden="true">${ic}</span><b>${nmx}</b><small>${d}</small></a>`).join('')}</div>
        ${mine ? '' : acctHtml()}`,
        registration: `<h2 class="group">科目の登録</h2><ul class="strl"><li>マイ学習の「＋ 科目を追加・変更」から、学期ごとに登録します。</li><li>同時に学べるのは <b>${MAX_COURSES} 科目まで</b>です（単位外の科目もふくみます。マイ学習の1画面にそろって見える数です）。<b>履修済みの科目は数えない</b>ので、1つ終えたら学期の途中でも1つ足せます。</li><li>単位は、履修中の科目を合わせて <b>${MAX_CR} 単位まで</b>です。目安は ${CR_GUIDE[0]}〜${CR_GUIDE[1]} 単位です。こえる分は「単位外」（単位にならない受講）でとれます。</li><li><b>成績優秀</b>：前の学期に ${HONOR_MIN} 単位以上の成績がつき、GPA が ${HONOR_GPA} 以上（4.0 満点）で F がなければ、次の学期は <b>${HONOR_CR} 単位まで</b>とれます。入学して最初の学期は対象外です。</li><li>科目の単位は 2・3・4・6 のどれかで、ふつうは 3 単位です。<b>1単位は毎週1時間</b>の学習が目安です（時間は目安で、単位は学習目標を身につけたかで決まります）。</li><li>登録できるのは、14講とテストがそろった科目です。<b>単位になるのは14講以上の科目だけ</b>で、14講に足りない科目は終えても単位外です。</li></ul>
        <h2 class="group">変更と取り消し</h2><ul class="strl"><li>学期の途中でも、科目を足したり外したりできます。外しても、それまでの点は消えません。</li><li>週は科目ごとに、足した週を1週目として数えます。外している間は止まり、また足すと続きの週から始まります。</li><li>期限も科目ごとです。15週とそのあとの${RUN_SPARE}週で終わらない科目は F になります。</li></ul>
        <h2 class="group">関係するページ</h2><p><a href="${urlOf('students/courses/calendar')}">学年暦</a> · <a href="${urlOf('students/status/requirements')}">卒業要件</a> · <a href="catalog/">科目カタログ</a></p>`,
        grades: `<h2 class="group">成績のつけ方</h2><p>期末試験は学習目標ごとに出題し、点で成績をつけます。80 点から合格です。</p>
        <table class="tr grades"><tr class="gch"><th>成績</th><td>点</td><td>GPA の点</td></tr>${LETTERS.map((L, i) => `<tr><th>${L[1]}</th><td>${L[0]}〜${i ? LETTERS[i - 1][0] - 1 : 100}</td><td>${L[2].toFixed(1)}</td></tr>`).join('')}<tr><th>F</th><td>〜79</td><td>0.0（単位なし）</td></tr></table>
        <h2 class="group">GPA</h2><ul class="strl"><li>GPA は、成績の点を単位数で重みをつけて平均したものです。認定（T）の単位は GPA に入りません。</li><li>成績は期末試験のあとに出ます。「記録」の成績で、年度と学期を選んで見られます。</li></ul>
        <h2 class="group">再試験と取り直し</h2><ul class="strl"><li>期末試験は ${FIN_TRIES} 回まで受けられます。</li><li>F の科目は、${RETAKES} 回まで取り直せます。F が少しあっても、ほかの科目で単位がそろえば卒業できます（コア科目は合格が必要）。</li><li>クイズは、まちがえた問いだけを、できるまでくり返します。点は成績に入りません。</li></ul>`,
        credit: `<h2 class="group">編入の認定</h2><ul class="strl"><li>2年編入は30単位、3年編入は60単位を、入学のときに認定します。4年編入はありません。</li></ul>
        <h2 class="group">ほかの大学の成績の読み込み</h2><ul class="strl"><li>「記録」の成績のメニュー「成績を読み込む」から、正直さの約束に署名して、科目・成績・単位と証明書のファイルを入れます。その場で認定（T）します。</li><li>現来に同じ科目がないときも認定し、総単位に数えます（教養・専攻には入りません）。ファイルはこの端末にだけ置き、送りません。</li><li>まちがえたら、いつでも「直す」か「取り消す」でなおせます。</li></ul>
        <h2 class="group">試験で単位</h2><ul class="strl"><li>授業を受けずに期末と同じ試験を受け、80 点で単位（T）にできます。1科目1回、ぜんぶで ${CBE_MAX} 単位までです。</li></ul>
        <h2 class="group">認定の上限</h2><ul class="strl"><li>学位の単位のうち最低30単位と、それぞれの専攻・副専攻の半分以上は、現来書院で修得します。くわしくは<a href="${urlOf('students/status/requirements')}">卒業要件</a>へ。</li></ul>`,
        basics: statusSections(['enter', 'stay'], false), leave: statusSections(['leave']), quit: statusSections(['quit', 'out']), disc: statusSections(['disc'], false),
        requirements: `<ul class="strl">${STATUS_ITEMS.filter(x => x[0] === 'grad').map(([, t0, x]) => `<li><b>${t0}</b>：${x}</li>`).join('')}</ul>` + gradRulesHtml(),   // 卒業要件は 学籍 の下（2026-12-06 ひびき「学籍に卒業要件をいれたい」）。古い academics/requirements/ は転送
        calendar: `${mine && (regOf(mine).dates || {})[regOf(mine).term] && (regOf(mine).terms[regOf(mine).term] || []).length ? `<p><button class="go ghost" data-ics="1">📅 今学期をカレンダーに入れる</button></p><p class="small">学期の初日と、科目ごとの15週目の終わりと期限（学ぶ曜日と時間を決めた人は、毎週の予定も）を、スマホやパソコンのカレンダーに入れるファイルです。</p>` : ''}<table class="tr ucal"><tr><th>学期</th><th>期間</th></tr>${yr.map(q => `<tr${q.s <= today() && today() <= q.e ? ' class="now"' : ''}><td>${esc(q.n)}学期</td><td>${esc(dShort(q.s))} 〜 ${esc(dShort(q.e))}</td></tr>`).join('')}</table>
        <p class="small">年4回（クォーター制）。学期のあいだは休みです。学期は申請した日の学期1つ（秋学期など）。学期は成績表の区切りで、週と期限は科目ごとです。科目を足した週が1週目で、15週（14講と期末）で終わるのが目安、期限はそのあと${RUN_SPARE}週です。学期が変わっても、途中の科目は続きから学べます。</p>`,
        certificates: `<ul class="strl"><li><b>成績証明書</b>：「記録」の成績のメニュー「印刷」から。PDF にも保存できます。</li><li><b>卒業証明書</b>：卒業すると、「記録」の卒業に印刷のボタンが出ます。</li><li>証明書には、現来書院がまだ公的な認定を受けていないことを書いています。単位・成績・学位は、現来書院の正直な学びの記録です。</li></ul>`,
        learning: `<h2 class="group">時間の使い方</h2><ul class="strl"><li>マイページの「わたしの週」で、学ぶ曜日を決めておくと続けやすくなります。授業は週ごとに分かれていて、遅れても受けられます。</li><li>長く1回より、短く何回も。1回20〜30分で区切ると、覚えたことが残りやすくなります。</li></ul>
        <h2 class="group">覚えて、思い出す</h2><ul class="strl"><li>読み返すより、思い出すほうが記憶に残ります（テスト効果）。講のおわりのクイズと「今日の復習」を使ってください。</li><li>まちがえた問題は、数日あけてもう一度。間をあけるほど長く残ります。</li></ul>
        <h2 class="group">期末試験の準備</h2><ul class="strl"><li>期末は学習目標ごとに出ます。シラバスの目標を1つずつ「自分の言葉で説明できるか」で確かめます。</li><li>練習テストで80点に届いてから受けると安心です。</li></ul>
        <h2 class="group">書くこと</h2><ul class="strl"><li>言いたいことを先に1文で書き、そのあとに理由と例を書きます。教養の「学術的文章作法」でくわしく学べます。</li></ul>`,
        access: `<ul class="strl"><li><b>目にやさしい色</b>：背景は紙のようなあたたかい白です。端末を暗い画面（ダークモード）にすると、現来書院のページも自動で暗くなります。</li><li><b>文字の大きさ</b>：ブラウザの拡大（スマホは2本の指で広げる、PC は Ctrl と ＋）で大きくできます。ページはくずれません。</li><li><b>音と読み上げ</b>：英語の音は、マイページの「言語と音」で声と速さを選べます。音を出したくないときは消せます。</li><li><b>時間</b>：テストに制限時間はありません。自分のペースで受けられます。</li></ul>
        <p class="small">ほかに使いにくいところがあれば、直していきます。</p>`,
        account: `<h2 class="group">ログイン</h2><ul class="strl"><li>ログインは、Google かメールとパスワードで。とわなにかの全部のサイトで同じアカウントです。</li><li>パスワードを忘れたら、ログインのページの「パスワードを忘れた」から、メールで作り直せます。</li></ul>
        <h2 class="group">記録</h2><ul class="strl"><li>学びの記録は、まずこの端末に残ります。ログインしていると、クラウドにも写しが残り、別の端末でも同じ記録で学べます。</li><li>ログインしなくても、マイページの「あなたのデータ」から記録をファイルに書き出して、別の端末で読み込めます。</li><li>ブラウザの記録を消すと、端末の記録も消えます。ログインしておくか、書き出しておくと安心です。</li></ul>
        <p><a href="${urlOf('mypage')}">マイページへ</a> · <a href="privacy/">プライバシーポリシー</a></p>`,
        faq: `<dl class="ufaq">
        <dt>お金はかかりますか？</dt><dd>実際のお支払い額は0ドルです。授業料は1学期 $300（仮・定額）ですが、全額免除です。科目を確定したあと 学籍 › 学費 で明細を見て、履修登録を確定します。</dd>
        <dt>学位は公的に認められますか？</dt><dd>まだです。現来書院は公的な認定（アクレディテーション）を受けていません。単位・成績・学位は、現来書院の正直な学びの記録です。</dd>
        <dt>1週間にどのくらい学びますか？</dt><dd>決まった時間はありません。かけた時間より、学習目標に届くかを大切にしています。授業は週ごとに分かれていて、遅れても受けられます。</dd>
        <dt>途中でやめても大丈夫ですか？</dt><dd>大丈夫です。休学も退学もでき、いつでも再入学できます。取った単位は残ります。</dd>
        <dt>専攻はいつ決めますか？</dt><dd>入学したらだれでも自由専攻です。決めたくなったら、「記録」の学籍から届け出ます。くわしくは<a href="${urlOf('students/status/requirements')}">卒業要件</a>へ。</dd>
        <dt>スマホだけで学べますか？</dt><dd>学べます。PC でも同じです。ホーム画面に追加すると、アプリのように開けます。</dd></dl>`,
        help: `<ul class="strl"><li><b>つかれたとき</b>：マイページの「休けいと学び方の工夫」で、休けいの取り方と学び方を選べます。</li><li><b>学びがとまったとき</b>：科目を外しても点は消えません。休学もできます。何度でも戻ってこられます。</li></ul><p><a href="${urlOf('mypage')}">マイページへ</a></p>`,
        tools: `<div class="ucols3"><div><b>今日の復習</b><p>まちがえた問題と、忘れかけたことを短く。</p></div><div><b>物語</b><p>どの授業も実話から始まる物語。続きが気になる1行で、次の授業へ。</p></div><div><b>適性ラボ</b><p>答え方から、自分に合う学び方と分野を見つける。</p></div></div>`,
        code: `<h2 class="group">学業上の誠実さ</h2><ul class="strl"><li>学びは自分のためのものです。現来書院は、まず学生を信頼します。カメラや画面の録画で見張ることはしません。</li><li>テストの不正は結果と合格を取り消し、180日たつと出願し直せます。成績の読み込みのごまかしや記録の書きかえは、認定の取り消しと除籍です。</li><li>うっかりの間違いは不正ではありません。自分で直せば罰はありません。</li></ul>
        <p><a href="integrity/">学業上の誠実さの規定（全文）</a> · <a href="terms/">利用規約</a> · <a href="privacy/">プライバシーポリシー</a></p>`
      };
      h = sub ? (sub2 ? LF[sub2] : KG ? kidIdx(k, sub) : LF[sub]) : idx('students', `<p>在学生に必要なことを、ここにまとめています。卒業に必要な単位は<a href="${urlOf('students/status/requirements')}">卒業要件</a>にあります。</p>`);
    } else if (k === 'news') {
      /* 1ページに10件（2026-12-06 ひびき「お知らせは１ページに見られる数を制限しよ」）：#p<ページ>。#n<番号> で来たときは、そのお知らせのページを開く */
      const NPP = 10, pages = Math.ceil(NEWS.length / NPP), m = /^n(\d+)$/.exec(anc) ? Math.floor(+anc.slice(1) / NPP) + 1 : /^p(\d+)$/.test(anc) ? +anc.slice(1) : 1, pg = Math.min(pages, Math.max(1, m));
      const rows = NEWS.map((x, i) => [x, i]).slice((pg - 1) * NPP, pg * NPP);
      h = `<ul class="unews board">${rows.map(([[d, hd, bd], i]) => `<li><details id="n${i}"${anc === 'n' + i ? ' open' : ''}><summary>${newsRow(d, hd)}</summary><p>${esc(bd)}</p></details></li>`).join('')}</ul>
        ${pages > 1 ? `<nav class="upager" aria-label="お知らせのページ">${pg > 1 ? `<a href="#p${pg - 1}" data-np="${pg - 1}">← 前へ</a>` : '<span></span>'}<span class="pnums">${Array.from({ length: pages }, (_, j) => j + 1).map(j => j === pg ? `<b aria-current="page">${j}</b>` : `<a href="#p${j}" data-np="${j}">${j}</a>`).join('')}</span>${pg < pages ? `<a href="#p${pg + 1}" data-np="${pg + 1}">次へ →</a>` : '<span></span>'}</nav>` : ''}`;
    }
    app.innerHTML = `<div class="usite">${usNav(k)}
      <section class="uwpage-h"><div class="uw-in"><p class="uwcrumb"><a href="${urlOf('univ')}">トップ</a> › ${sub ? `<a href="${urlOf(k)}">${USITE[k][1]}</a> › ` : ''}${sub2 ? `<a href="${urlOf(k + '/' + sub)}">${SB[1]}</a> › ` : ''}${T[1]}</p><h1>${T[1]}</h1><p>${T[2]}</p></div></section>
      <div class="uw-in uwbody"><nav class="uwside" aria-label="${USITE[k][1]}"></nav><div class="uwcontent">${h}</div></div>
      ${usFoot()}</div>`;
    app.querySelectorAll('[data-apply]').forEach(b => b.onclick = () => goApply());
    app.querySelectorAll('[data-ics]').forEach(b => b.onclick = () => saveIcs(mine, regOf(mine)));   // カレンダーに入れる：科目選択の下から学年暦へ移した（2026-12-06）
    app.querySelectorAll('[data-l]').forEach(el => el.onclick = () => sail(el.dataset.l));
    app.querySelectorAll('[data-np]').forEach(a => a.onclick = e => { e.preventDefault(); const u = location.pathname + '#p' + a.dataset.np; history.replaceState(null, '', u); uniSite(k, sub); history.replaceState(null, '', u); window.scrollTo(0, 0); });
    app.querySelectorAll('[data-want]').forEach(el => el.onclick = () => { const w = me().want = me().want || [], id = el.dataset.want; me().want = w.includes(id) ? w.filter(x => x !== id) : w.concat(id); save(); const y = window.scrollY; uniSite(k, sub); window.scrollTo(0, y); });
    if (k === 'students' && sub === 'portal' && !mine) bindAcct();
    app.querySelectorAll('.ucard.off').forEach(a => a.onclick = e => e.preventDefault());
    /* 左の案内＝このページの下位ページ（2026-12-06 ひびき「大学案内をクリックしたら、左には大学案内の下位ページを表示してほしい」）：
       ページの見出し（h2.group）を順に並べ、押すとそこへ。関わりのある別ページは下のリンク集。スクロールに合わせて今いる見出しに印 */
    // 大学案内は、下位ページが別のページなので、左はそのページへのリンク（2026-12-06 ひびき「理念とか使命とか別ページとして独立」）
    /* 下位ページの中の見出しも、左の案内で開ける（2026-12-06 ひびき「学籍またはそこからさらに下位メニューを開けると良い」）：
       いまのページの項目の下に、そのページの見出し（h2.group）を入れ子で出し、押すとそこへ。スマホは左の案内がないので、本文の上に同じ見出しの目次 */
    if (PSUB[k]) { const side = app.querySelector('.uwside'), hs = sub ? [...app.querySelectorAll('.uwcontent h2.group')] : [];
      hs.forEach((h2, i) => { if (!h2.id) h2.id = 'sec' + (i + 1); });
      const nest = KG ? `<div class="uwsub kids">${KG.map(([id, nmx]) => `<a href="${urlOf(k + '/' + sub + '/' + id)}" class="${id === sub2 ? 'here' : ''}"${id === sub2 ? ' aria-current="page"' : ''}>${nmx}</a>`).join('')}</div>`   // 下の項目は別ページ：そのページへのリンク
        : hs.length > 1 ? `<div class="uwsub">${hs.map(h2 => `<a href="#${h2.id}" data-jump="${h2.id}">${esc(h2.textContent.trim())}</a>`).join('')}</div>` : '';
      side.innerHTML = `<p class="uwside-h"><a href="${urlOf(k)}">${USITE[k][1]}</a></p>` + PSUB[k].map(([id, nmx, , par]) => `<a href="${urlOf(k + '/' + id)}" class="${id === sub ? 'on' : ''}${id === sub && nest ? ' open' : ''}${par ? ' kid' : ''}"${id === sub && !sub2 ? ' aria-current="page"' : ''}>${nmx}</a>${id === sub ? nest : ''}`).join('');
      if (nest && !KG) { app.querySelector('.uwcontent').insertAdjacentHTML('afterbegin', `<nav class="uwtoc" aria-label="このページの中">${hs.map(h2 => `<a href="#${h2.id}" data-jump="${h2.id}">${esc(h2.textContent.trim())}</a>`).join('')}</nav>`);
        const links = [...side.querySelectorAll('.uwsub [data-jump]')];
        if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('here', a.dataset.jump === e.target.id)); }); }, { rootMargin: '-140px 0px -65% 0px' }); hs.forEach(h2 => io.observe(h2)); }
        links[0].classList.add('here'); } }
    else { const side = app.querySelector('.uwside'), hs = [...app.querySelectorAll('.uwcontent h2.group')];
      hs.forEach((h2, i) => { if (!h2.id) h2.id = 'sec' + (i + 1); });
      side.innerHTML = `<p class="uwside-h"><a href="${urlOf(k)}">${T[1]}</a></p>` + hs.map(h2 => `<a href="#${h2.id}" data-jump="${h2.id}">${esc(h2.textContent.trim())}</a>`).join('')
;   // 関わりのある別ページは下のリンク集（フッター）へ（2026-12-06 ひびき「関連ページの内容はフッダーにいれて」）
      const links = [...side.querySelectorAll('[data-jump]')];
      if (links.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.jump === e.target.id)); }); }, { rootMargin: '-140px 0px -65% 0px' });
        hs.forEach(h2 => io.observe(h2)); links[0].classList.add('on');
      } }
    app.querySelectorAll('[data-top]').forEach(a => a.onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    app.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); });   // ページ内の場所へ（# は道すじに使っているので、動かすだけ）
    const nv = app.querySelector('.uwnav'), on = nv && nv.querySelector('.on'); if (on) nv.scrollLeft = Math.max(0, on.offsetLeft - nv.offsetLeft - 40);   // スマホでも、いまのページの名前が見えるように
    save(); window.scrollTo(0, 0);
    const ae = anc && document.getElementById(anc); if (ae) setTimeout(() => ae.scrollIntoView(), 30);
  }
  function sail(id) { id = toUni(id); S.lang = id; save(); tone([392, 523, 659], 0.1); home(); window.scrollTo(0, 0); }
  /* マイページ（Home のメニューから）：名前・学生番号・ログイン・第1〜3学習言語。
     くわしい情報は「もっとくわしく（任意）」の中だけ。入れなくても何も変わらない。統計は名前なしの数だけ。いつでも消せる */
  const OPT = [
    ['age', ['年代', 'Age'], [['u18', '〜17', 'Under 18'], ['18', '18〜24', '18–24'], ['25', '25〜34', '25–34'], ['35', '35〜44', '35–44'], ['45', '45〜54', '45–54'], ['55', '55〜', '55+']]],
    ['region', ['住んでいる地域', 'Where you live'], [['jp', '日本', 'Japan'], ['kr', '韓国', 'Korea'], ['cn', '中国', 'China'], ['tw', '台湾', 'Taiwan'], ['sea', '東南アジア', 'Southeast Asia'], ['asia', 'ほかのアジア', 'Other Asia'], ['am', 'アメリカ大陸', 'Americas'], ['eu', 'ヨーロッパ', 'Europe'], ['me', '中東', 'Middle East'], ['oc', 'オセアニア', 'Oceania'], ['af', 'アフリカ', 'Africa'], ['oth', 'そのほか', 'Other']]],
    ['native', ['母語', 'First language'], 'LANGS'],
    ['job', ['いまの仕事', 'Work'], [['st', '学生', 'Student'], ['of', '会社員', 'Office worker'], ['se', '自営業', 'Self-employed'], ['ho', '家事', 'Homemaker'], ['js', '仕事を探している', 'Looking for work'], ['re', '退職', 'Retired'], ['oth', 'そのほか', 'Other']]],
    ['hours', ['1週間に学べる時間', 'Study time a week'], [['h1', '1時間未満', 'Under 1 h'], ['h2', '1〜2時間', '1–2 h'], ['h3', '3〜5時間', '3–5 h'], ['h5', '5時間以上', '5 h+']]],
    ['before', ['これまでの勉強', 'Before this'], [['no', 'ほとんどなし', 'Almost none'], ['sc', '学校だけ', 'Only at school'], ['self', '自分でも少し', 'Some on my own'], ['ab', '海外に住んだ', 'Lived abroad']]]
  ];
  const MULTI = [
    ['why', ['学ぶ目的', 'Why you learn'], [['work', '仕事', 'Work'], ['travel', '旅行', 'Travel'], ['exam', '試験', 'Exams'], ['study', '留学', 'Study abroad'], ['move', '移住', 'Moving abroad'], ['fun', '趣味', 'For fun'], ['people', '友だち・家族', 'Friends & family']]],
    ['likes', ['好きな教材', 'What you like to read'], [['story', '物語・マンガ', 'Stories & manga'], ['news', 'ニュース', 'News'], ['biz', 'ビジネス', 'Business'], ['trip', '旅行の会話', 'Travel talk'], ['film', '映画・ドラマ', 'Movies & TV'], ['sci', '科学', 'Science']]]
  ];
  const L2 = x => uiLang() === 'ja' ? x[0] : x[1];
  const L3 = x => uiLang() === 'ja' ? x[1] : x[2];
  // 規約へのリンク（利用規約・プライバシーポリシー・学業上の誠実さ）
  const polLinks = noCat => `<p class="small pol"><a href="terms/" target="_blank" rel="noopener">${t('利用規約')}</a><a href="privacy/" target="_blank" rel="noopener">${t('プライバシーポリシー')}</a><a href="integrity/" target="_blank" rel="noopener">${t('学業上の誠実さの規定')}</a>${noCat ? '' : `<a href="catalog/" target="_blank" rel="noopener">${t('科目案内')}</a>`}</p>`;
  /* 記録を消す（プライバシーポリシー 6、2026-12-03 ひびき「規約を実際に守る」）。2回押して確定。ブラウザの確認ダイアログは使わない
     この端末の towana-lang-* をすべて消し、ログイン中ならクラウドの langProgress/{uid} も消す。アカウント（他の towananika のページと共通）は別ボタン */
  /* 別の端末へ移す（2026-12-03 ひびき「Firebase なしでは？」）：サーバーを使わず、この端末の towana-lang-* をファイルにして渡す。
     AI のキー（hb-gemini-key）は入れない。読み込む時は、この端末の記録をファイルの中身で置きかえる（2回押して確定） */
  const REC_APP = 'towana-lang-record';
  function exportRec() {
    const keys = {}; try { Object.keys(localStorage).filter(k => k.startsWith('towana-lang') && !k.startsWith(BK)).forEach(k => { keys[k] = localStorage.getItem(k); }); } catch (e) { /* なし */ }
    const blob = new Blob([JSON.stringify({ app: REC_APP, v: 1, at: new Date().toISOString(), keys })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'towana-record-' + today() + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  const bkName = k => { const x = k.slice(BK.length); if (x.startsWith('pre-')) { const d = new Date(+x.slice(4)); return t('入れかえる前') + ' ' + fmt(d).slice(5) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); } return x.slice(5); };
  function bindMove() {
    const $ = id => document.getElementById(id), msg = s => { const e = $('impMsg'); if (e) e.textContent = s; };
    if (!$('expRec')) return;
    // 自動バックアップにもどす（2026-12-13 計画 04）：読み込みと同じく2回押して確定。今の記録は pre- に残す。ログイン中は、このあとクラウドの記録と合わせる
    document.querySelectorAll('[data-bk]').forEach(btn => { btn.onclick = () => {
      let raw = null; try { raw = localStorage.getItem(btn.dataset.bk); JSON.parse(raw); } catch (e) { raw = null; }
      if (!raw) { $('impGo').hidden = true; return msg(t('このバックアップは読めませんでした。')); }
      msg(t('{0} のバックアップです。', bkName(btn.dataset.bk)) + (window.langSync && window.langSync.state && window.langSync.state.user ? ' ' + t('ログイン中なので、もどしたあとクラウドの記録と合わせます（多いほうが残ります）。') : ''));
      const b = $('impGo'); b.hidden = false; b.classList.remove('sure'); b.textContent = t('この端末の記録を、このバックアップにもどす');
      b.onclick = () => {
        if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('本当にもどしますか？ もう一度押すと、今の記録はバックアップに移り、この時点の記録になります。'); return; }
        frozen = true; clearTimeout(timer);
        try { bkPut('pre-' + Date.now(), localStorage.getItem(KEY)); localStorage.setItem(KEY, raw); } catch (er) { frozen = false; return msg(t('もどせませんでした。')); }
        location.replace(urlOf('home')); if (PAGE === 'learn') location.reload();
      };
    }; });
    $('expRec').onclick = exportRec;
    $('impFile').onchange = async e => {
      const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
      let d = null; try { d = JSON.parse(await f.text()); } catch (er) { /* なし */ }
      const keys = d && d.app === REC_APP && d.keys && typeof d.keys === 'object' ? Object.keys(d.keys).filter(k => k.startsWith('towana-lang') && typeof d.keys[k] === 'string') : [];
      if (!keys.includes(KEY)) { $('impGo').hidden = true; return msg(t('現来の記録のファイルではないようです。')); }
      msg(t('{0} に書き出した記録です。', String(d.at || '').slice(0, 10)));
      const b = $('impGo'); b.hidden = false; b.classList.remove('sure'); b.textContent = t('この端末の記録を、このファイルで置きかえる');
      b.onclick = () => {
        if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('本当に置きかえますか？ もう一度押すと、この端末の今の記録は消えます。'); return; }
        frozen = true; clearTimeout(timer);
        try { bkPut('pre-' + Date.now(), localStorage.getItem(KEY)); } catch (er) { /* なし */ }
        try { Object.keys(localStorage).filter(k => k.startsWith('towana-lang') && !k.startsWith(BK)).forEach(k => localStorage.removeItem(k)); keys.forEach(k => localStorage.setItem(k, d.keys[k])); } catch (er) { frozen = false; return msg(t('読み込めませんでした。')); }
        location.replace(urlOf('home')); if (PAGE === 'learn') location.reload();
      };
    };
  }
  function bindData() {
    bindMove();
    const $ = id => document.getElementById(id), msg = s => { const e = $('delMsg'); if (e) e.textContent = s; };
    const twice = (b, sure, f) => { if (!b) return; b.onclick = async () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = sure; return; } b.disabled = true; msg(''); try { await f(); } catch (e) { b.disabled = false; msg(t(e && e.code === 'auth/requires-recent-login' ? '安全のため、いったんログアウトして、もう一度ログインしてから押してください。' : '消せませんでした。通信を確かめて、もう一度お試しください。')); } }; };
    twice($('delRec'), t('本当に消しますか？ もう一度押すと、すべての科目・単位・成績が消えます。元にはもどせません。'), async () => {
      if (window.langSync && window.langSync.state.user) await window.langSync.wipe();
      frozen = true;
      try { Object.keys(localStorage).filter(k => k.startsWith('towana-lang')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* なし */ }
      try { indexedDB.deleteDatabase('towana-files'); } catch (e) { /* なし */ }   // 成績の読み込みの添付ファイル
      location.replace(BASE);
    });
    twice($('delAcct'), t('本当に消しますか？ もう一度押すと、クラウドの記録とログインのアカウントが消えます。とわなにかの他のページのログインも消えます。'), async () => {
      await window.langSync.deleteAccount();
      msg(t('アカウントを消しました。この端末の記録は残っています。'));
    });
  }
  // わたしの週（設定）：学ぶ曜日・時間・きっかけ・1回の長さ。変えるとすぐ保存（実行意図：Gollwitzer & Sheeran 2006）
  const DEF_PLAN = { days: [1, 3, 5], cue: '夜ごはんのあと', time: '', min: 15 };
  /* わたしの目標（2026-12-05 ひびき「勉強するときに目標をきめ、締切日まで追跡及び学習状況をグラフで表示すれば、目標日に勉強完了できそうってことがわかるかも」）
     何を（今学期の全科目か1科目）× いつまでに（締切日）を決めると、合格した講の数を日ごとに数え、
     予定の線（はじめ → 締切にゴール）・実績の線・このペースの予想の線を1つのグラフに出し、「締切に間に合いそうか」を1行で言う。
     根拠：具体的な目標と締切（Locke & Latham 2002）、進み具合を見て記録すると目標に届きやすい（Harkin ほか 2016、138の研究のメタ分析）。
     数えるのは合格した講（S.passOn の日付）。期末試験は数えない。r.goal = { sc: 'all' | 科目id, from, due } */
  // 学習ページの上：学期の名前と「今週やること」1つ（2026-12-30）。のこりの講・日曜まで・今週の棒・つづきから。科目ごとの週は、下の科目の行に
  function weekCard(p, o, cont) {
    const all = o.did + o.left + o.fin, rest = o.left + o.fin, any = Object.keys(o.by).length;
    const txt = [o.left ? t('あと {0} 講', o.left) : '', o.fin ? t('期末 {0} 科目', o.fin) : ''].filter(Boolean).join(' · ');
    return `<p class="gline1"><b>${esc(termName(p))}</b></p>${any ? `<section class="wkc" aria-labelledby="wkcH"><div class="wkh"><h2 id="wkcH">${t('今週やること')}</h2><p>${rest ? `<b>${txt}</b> <span>${t('日曜まで')}</span>` : `<b class="ok">✓ ${t('今週の分はおわり')}</b>`}</p></div>
      <span class="cbar" aria-hidden="true"><i style="width:${all ? Math.round(o.did / all * 100) : 100}%"></i></span>
      ${o.late ? `<p class="small">${t('うち {0} 講は先週までの分。遅れても受けられます。', o.late)}</p>` : ''}${cont}</section>` : cont}`;
  }
  const goalIds = (p, g) => { const r = regOf(p), ids = (r.terms || {})[r.term] || []; return g.sc === 'all' ? ids : ids.includes(g.sc) ? [g.sc] : []; };
  function goalData(p, g) {
    const us = []; goalIds(p, g).forEach(id => { const x = infoOf(p, id); if (x) (x.sj.units || []).forEach(u => us.push(u)); });
    const po = S.passOn || {}, on = u => passed(p.id, u) ? (po[p.id + '|' + u.id] || g.from) : null;   // 日付のない古い合格は、はじめの日に
    const dates = us.map(on), tot = us.length, now = today();
    const at = d => dates.filter(x => x && x <= d).length;
    const n0 = dates.filter(x => x && x < g.from).length, done = at(now);
    const el = Math.max(1, dayDiff(g.from, now) + 1), gained = done - n0, rate = gained / el;   // 1日あたりの講（はじめの日から）
    const left = tot - done, dleft = dayDiff(now, g.due);
    const fc = left <= 0 ? now : rate > 0 ? shiftDay(now, Math.ceil(left / rate)) : null;
    return { tot, done, n0, at, rate, left, dleft, fc, need: dleft > 0 ? left / dleft : left };
  }
  function goalChart(p, g, d) {
    const W = 320, H = 150, L = 30, R = 10, T = 12, B = 24, now = today();
    const end = goalEnd(g, d);
    const span = Math.max(1, dayDiff(g.from, end)), X = dt => L + (W - L - R) * Math.min(1, Math.max(0, dayDiff(g.from, dt) / span)), Y = n => T + (H - T - B) * (1 - n / Math.max(1, d.tot));
    const days = []; for (let i = 0, k = Math.min(dayDiff(g.from, now), span); i <= k; i++) days.push(shiftDay(g.from, i));
    const act = days.map(dt => `${X(dt).toFixed(1)},${Y(d.at(dt)).toFixed(1)}`).join(' ');
    const plan = `${X(g.from)},${Y(d.n0)} ${X(g.due)},${Y(d.tot)}`;
    const fcl = d.fc && d.left > 0 && now <= end ? `<line class="gfc" x1="${X(now)}" y1="${Y(d.done)}" x2="${X(d.fc <= end ? d.fc : end)}" y2="${Y(d.fc <= end ? d.tot : d.done + d.rate * dayDiff(now, end))}"/>` : '';
    const tick = (dt, a) => `<text x="${X(dt)}" y="${H - 6}" text-anchor="${a}">${esc(dShort(dt))}</text>`;
    return `<div class="gchart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('目標のグラフ：実績 {0} / {1} 講、締切 {2}', d.done, d.tot, dShort(g.due)))}">
      <line class="gax" x1="${L}" y1="${Y(0)}" x2="${W - R}" y2="${Y(0)}"/><line class="ggrid" x1="${L}" y1="${Y(d.tot)}" x2="${W - R}" y2="${Y(d.tot)}"/>
      <text x="${L - 6}" y="${Y(d.tot) + 4}" text-anchor="end">${d.tot}</text><text x="${L - 6}" y="${Y(0) + 4}" text-anchor="end">0</text>
      <line class="gdue" x1="${X(g.due)}" y1="${T - 4}" x2="${X(g.due)}" y2="${Y(0)}"/>
      <polyline class="gplan" points="${plan}"/>${fcl}<polyline class="gact" points="${act}"/>
      <circle class="gnow" cx="${X(now)}" cy="${Y(d.done)}" r="4.5"/>
      ${tick(g.from, 'start')}<text x="${X(g.due)}" y="${H - 6}" text-anchor="${end === g.due ? 'end' : 'middle'}">${t('締切')} ${esc(dShort(g.due))}</text>${end !== g.due && X(end) - X(g.due) > 80 ? tick(end, 'end') : ''}
      <line class="ghx" x1="0" y1="${T}" x2="0" y2="${Y(0)}" hidden/></svg><div class="gtip" hidden></div></div>
      <p class="glg"><span><i class="la"></i>${t('実績')}</span><span><i class="lp"></i>${t('予定')}</span>${fcl ? `<span><i class="lf"></i>${t('このペースの予想')}</span>` : ''}</p>`;
  }
  function goalHtml(p, edit) {
    const r = regOf(p); if (!r || !r.term) return '';
    const ids = (r.terms || {})[r.term] || []; if (!ids.length) return '';
    const g = r.goal;
    if (edit || !g) {
      if (!edit) return `<button class="rndc goalc0" id="goalSet"><span class="ri" aria-hidden="true">🎯</span><span><b>${t('目標と締切日を決める')}</b><span class="small">${t('進み具合をグラフで追って、締切に間に合いそうかがわかります')}</span></span></button>`;
      const pe = ids.map(id => runOf(r, id)).filter(o => o && o.due > today()).map(o => o.due).sort().pop() || null, sc = (g && g.sc) || 'all', due = (g && g.due) || pe || shiftDay(today(), 30);
      const quick = [[t('2週間後'), shiftDay(today(), 14)], [t('1か月後'), shiftDay(today(), 30)]].concat(pe ? [[t('15週目の終わり'), pe]] : []);
      return `<div class="goalc" id="goalBox"><p class="k">🎯 ${t('わたしの目標')}</p>
        <p class="small">${t('何を')}</p><div class="chipsrow">${['all'].concat(ids).map(id => { const x = id === 'all' ? null : infoOf(p, id); return `<button class="fchip ${sc === id ? 'on' : ''}" data-gsc="${esc(id)}">${id === 'all' ? t('今学期の全科目') : esc(x ? x.code : id)}</button>`; }).join('')}</div>
        <p class="small">${t('いつまでに')}</p><div class="chipsrow">${quick.map(([l, v]) => `<button class="fchip ${due === v ? 'on' : ''}" data-gdue="${v}">${l}</button>`).join('')}
          <label class="fld in"><span>${t('日付')}</span><input type="date" id="gDue" min="${shiftDay(today(), 1)}" value="${esc(due)}"></label></div>
        <div class="row"><button class="go" id="gSave">${t('この目標にする')}</button>${g ? `<button class="go ghost" id="gCancel">${t('もどる')}</button>` : ''}</div></div>`;
    }
    const ids2 = goalIds(p, g); if (!ids2.length) return '';
    const d = goalData(p, g), x = g.sc === 'all' ? null : infoOf(p, g.sc);
    const what = x ? `${esc(x.code)} ${esc(nm(x.sj))}` : t('今学期の全科目');
    const perW = n => Math.max(1, Math.ceil(n * 7));
    const over = d.dleft < 0 && d.left > 0;
    const st = d.left <= 0 ? ['ok', '✓', t('達成！ {0} 講すべてできました。', d.tot)]
      : over ? ['ng', '!', t('締切を過ぎました。あと {0} 講。新しい締切を決めましょう。', d.left)]
      : !d.fc ? ['', '•', d.done - d.n0 > 0 ? '' : t('1講できると、このペースの予想が出ます。締切までに、週 {0} 講が目安です。', perW(d.need))]
      : d.fc < g.due ? ['ok', '✓', t('このペースなら {0} に終わります（締切の {1} 日前）。', dShort(d.fc), dayDiff(d.fc, g.due))]
      : d.fc === g.due ? ['ok', '✓', t('このペースなら、ちょうど締切の日に終わります。')]
      : ['late', '!', t('このペースだと {0} になります（締切の {1} 日あと）。間に合わせるには、週 {2} 講。', dShort(d.fc), dayDiff(g.due, d.fc), perW(d.need))];
    return `<div class="goalc" id="goalBox"><p class="k">🎯 ${t('わたしの目標')} <button class="link" id="goalEdit">${t('変える')}</button></p>
      <p class="gwhat"><b>${what}</b> · ${t('{0} まで', esc(dShort(g.due)))}${d.dleft > 0 && d.left > 0 ? ` · ${t('あと {0} 日', d.dleft)}` : ''}</p>
      <p class="gnum"><b>${d.done}</b> / ${d.tot} ${t('講')}</p>
      ${goalChart(p, g, d)}
      ${st[2] ? `<p class="gst ${st[0]}"><span aria-hidden="true">${st[1]}</span> ${st[2]}</p>` : ''}
      <p class="small">${t('できた講の数で見ています（期末試験は入りません）。予想は、目標を決めた日からの平均のペースです。')}</p></div>`;
  }
  function bindGoal(p, edit) {
    const box = document.getElementById('goalBox') || document.getElementById('goalSet'); if (!box) return;
    const r = regOf(p), redraw = e => { box.outerHTML = goalHtml(p, e); bindGoal(p, e); }, $ = id => document.getElementById(id);
    if ($('goalSet')) { $('goalSet').onclick = () => redraw(true); return; }
    if ($('goalEdit')) $('goalEdit').onclick = () => redraw(true);
    if (!edit) { goalHover(); return; }
    let sc = (r.goal && r.goal.sc) || 'all';
    box.querySelectorAll('[data-gsc]').forEach(b => b.onclick = () => { sc = b.dataset.gsc; box.querySelectorAll('[data-gsc]').forEach(x => x.classList.toggle('on', x === b)); });
    box.querySelectorAll('[data-gdue]').forEach(b => b.onclick = () => { $('gDue').value = b.dataset.gdue; box.querySelectorAll('[data-gdue]').forEach(x => x.classList.toggle('on', x === b)); });
    $('gDue').oninput = () => box.querySelectorAll('[data-gdue]').forEach(x => x.classList.toggle('on', x.dataset.gdue === $('gDue').value));
    $('gSave').onclick = () => {
      const due = $('gDue').value; if (!/^\d{4}-\d\d-\d\d$/.test(due) || due <= today()) { $('gDue').focus(); return; }
      const same = r.goal && r.goal.sc === sc;   // 同じ範囲で締切だけ変える時は、はじめの日を残す（線が続く）
      r.goal = { sc, from: same ? r.goal.from : today(), due }; regTouch(r); save(); redraw(false);
    };
    if ($('gCancel')) $('gCancel').onclick = () => redraw(false);
  }
  // グラフに指・マウスをのせると、その日の実績と予定を出す
  function goalHover() {
    const box = document.querySelector('#goalBox .gchart'); if (!box) return;
    const p = pack(), g = regOf(p).goal, d = goalData(p, g), svg = box.querySelector('svg'), tip = box.querySelector('.gtip'), hx = box.querySelector('.ghx');
    const W = 320, L = 30, R = 10, now = today();
    const show = e => {
      const rc = svg.getBoundingClientRect(), vx = (e.clientX - rc.left) / rc.width * W; if (vx < L || vx > W - R) { tip.hidden = true; hx.setAttribute('hidden', ''); return; }
      const total = Math.max(1, dayDiff(g.from, goalEnd(g, d))), dt = shiftDay(g.from, Math.round((vx - L) / (W - L - R) * total));
      const planN = Math.min(d.tot, Math.round(d.n0 + (d.tot - d.n0) * Math.min(1, dayDiff(g.from, dt) / Math.max(1, dayDiff(g.from, g.due)))));
      tip.innerHTML = `<b>${esc(dShort(dt))}</b><br>${dt <= now ? t('実績') + ' ' + d.at(dt) + ' · ' : ''}${t('予定')} ${planN}`;
      tip.hidden = false; const px = (vx / W) * rc.width; tip.style.left = Math.min(rc.width - 110, Math.max(0, px - 55)) + 'px';
      hx.setAttribute('x1', vx); hx.setAttribute('x2', vx); hx.removeAttribute('hidden');
    };
    svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show);
    svg.addEventListener('pointerleave', () => { tip.hidden = true; hx.setAttribute('hidden', ''); });
  }
  const goalEnd = (g, d) => d.fc && d.fc > g.due ? (dayDiff(g.from, d.fc) <= dayDiff(g.from, g.due) * 1.6 ? d.fc : shiftDay(g.from, Math.round(dayDiff(g.from, g.due) * 1.6))) : g.due;
  function weekBox(p, open) {
    const r = regOf(p), plan = Object.assign({}, DEF_PLAN, r.plan || { days: [] }), dates = (r.dates || {})[r.term];
    return `<details class="more weekb" id="weekBox" ${open ? 'open' : ''}><summary>${t('わたしの週')} · ${plan.days.length ? plan.days.slice().sort((a, b) => (a || 7) - (b || 7)).map(wdName).join(' ') + ' · ' + t('{0} 分', plan.min) : t('いつでも')}</summary>
      <div class="plan">
        <p class="small">${t('学ぶ曜日')}</p>
        <div class="chipsrow">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button class="fchip ${plan.days.includes(d) ? 'on' : ''}" data-wd="${d}">${wdName(d)}</button>`).join('')}</div>
        <p class="small">${t('時間')}</p>
        <div class="chipsrow"><button class="fchip ${plan.fixed ? '' : 'on'}" data-wfix="0">${t('いつでも')}</button><button class="fchip ${plan.fixed ? 'on' : ''}" data-wfix="1">${t('時間を決める')}</button>
          ${plan.fixed ? `<label class="fld in"><span>${t('時刻')}</span><input type="time" id="wtime" value="${esc(plan.time || '21:00')}"></label>` : ''}</div>
        <p class="small">${t('きっかけ（任意）')}</p>
        <div class="chipsrow">${CUES.map(c => `<button class="fchip ${plan.cue === c ? 'on' : ''}" data-wcue="${esc(c)}">${t(c)}</button>`).join('')}</div>
        <p class="small">${t('1回')}</p>
        <div class="chipsrow">${[10, 15, 20, 30, 45, 60].map(m => `<button class="fchip ${plan.min === m ? 'on' : ''}" data-wmin="${m}">${t('{0} 分', m)}</button>`).join('')}</div>
        ${dates ? `<p class="small">${esc(runNote())}</p>` : ''}
        ${plan.days.length ? `<p class="small">${t('この予定で、アプリで週 約{0}分。のこりは読む・聞くなどの自習で。', plan.days.length * plan.min)}</p>` : ''}
      </div></details>`;
  }
  function bindWeek(p) {
    const box = document.getElementById('weekBox'); if (!box) return;
    const r = regOf(p), upd = f => { const plan = Object.assign({}, DEF_PLAN, r.plan || { days: [] }); f(plan); if (!plan.fixed) plan.time = ''; r.plan = plan; regTouch(r); save(); box.outerHTML = weekBox(p, true); bindWeek(p); };
    box.querySelectorAll('[data-wd]').forEach(b => b.onclick = () => upd(pl => { const d = +b.dataset.wd; pl.days = pl.days.includes(d) ? pl.days.filter(x => x !== d) : pl.days.concat(d); }));
    box.querySelectorAll('[data-wfix]').forEach(b => b.onclick = () => upd(pl => { pl.fixed = b.dataset.wfix === '1'; if (pl.fixed && !pl.time) pl.time = '21:00'; }));
    box.querySelectorAll('[data-wcue]').forEach(b => b.onclick = () => upd(pl => { pl.cue = pl.cue === b.dataset.wcue ? '' : b.dataset.wcue; }));
    box.querySelectorAll('[data-wmin]').forEach(b => b.onclick = () => upd(pl => { pl.min = +b.dataset.wmin; }));
    const tm = document.getElementById('wtime'); if (tm) tm.onchange = () => upd(pl => { pl.time = tm.value; });
  }
  function goAct(m, b) {
    const p = pack();
    if (m === 'rush') return startRush();
    if (m === 'ics') return saveIcs(p, regOf(p));
    if (m === 'b2') return startXfer();
    if (m === 'univ') return chart();
    if (m === 'grad') return gradPage();
    if (m === 'status') return statusPage();
    if (m === 'trn') return transcript();
    if (m === 'retake' || m === 'end') {
      if (b && !b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = m === 'end' ? t('本当に終える？ まだの科目は F') : t('受け直す？ 1回だけ。上がれば上の学年へ、下がっても今のまま'); return; }
      if (m === 'retake') return startPlace();
      const c = closeTerm(p); save(); return termEndScreen(c);
    }
    if (m === 'dept') return deptPage(p.id);
    if (m === 'ptest') return placeReport();
    if (m === 'chart') return chart();
    if (m === 'id') return letterScreen();
    if (m === 'quiet') { S.quiet = quiet() ? null : today(); save(); return myPage('set'); }
    if (m === 'slow') { S.slow = !S.slow; save(); return myPage('set'); }
    if (m === 'install') { const ev = installEvt; installEvt = null; if (ev) ev.prompt(); return myPage('set'); }
  }
  app.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !R && !b.disabled) { e.preventDefault(); goAct(b.dataset.go, b); } });
  /* マイページ（2026-12-06 ひびき「マイページ改善が欲しい」→ 案A 学生ポータル型）：
     上に学生証、その下に「学籍・学び・設定・アカウント」の4つのまとまり。1行押すと、その項目だけの画面（#mypage/<項目>）へ */
  const MYSEC = { name: '名前', week: 'わたしの週', langs: '学びたい言語', nobi: 'わたしの伸ばしどころ', set: '言語と音', help: '休けいと学び方の工夫', acct: 'ログイン', more: 'もっとくわしく（任意）', data: 'あなたのデータ' };
  function myPage(open) {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), uni = isUni(p || {}), r = uni ? regOf(p) : {}, m = me(), langs = m.langs || [], o = m.opt || {};
    const signedIn = !!(window.langSync && window.langSync.state.user), ls = window.langSync && window.langSync.state;
    const term = uni && !!r.term;
    const sec = MYSEC[open] && !((open === 'week' || open === 'nobi') && !term) ? open : '';
    setHash(sec ? 'mypage/' + sec : 'mypage');
    const sel = (id, list, v) => `<select id="${id}"><option value="">—</option>${list.map(([k, a, b]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${esc(uiLang() === 'ja' ? a : b)}</option>`).join('')}</select>`;
    const langList = LANGS.map(([id, , ja, en]) => [id, ja, en]);
    const $ = id => document.getElementById(id);
    if (!sec) {
      const plan = term ? Object.assign({}, DEF_PLAN, r.plan || { days: [] }) : null;
      const wk = plan ? (plan.days.length ? plan.days.slice().sort((x, y) => (x || 7) - (y || 7)).map(wdName).join('') + ' · ' + t('{0} 分', plan.min) : t('いつでも')) : '';
      const l1 = LANGS.find(x => x[0] === (langs[0] || 'en'));
      const row = (attr, lab, val) => `<button class="myrow" ${attr}><span>${lab}</span>${val ? `<i>${val}</i>` : ''}<span class="gr" aria-hidden="true">›</span></button>`;
      const my = k => `data-my="${k}"`;
      const grp = (h, rows) => rows.filter(Boolean).length ? `<p class="mygh">${h}</p><div class="mylst">${rows.filter(Boolean).join('')}</div>` : '';
      app.innerHTML = `
      <section class="home acctp mypage">
        <div class="campus idc myid">${LOGO}<div class="cinfo"><p class="uni">${esc(uName())}</p>
          <p class="term"><b>${esc(myName() || t('学生'))}</b></p>
          ${uni ? `<p class="small">${r.student ? `<span class="sid">${esc(r.student.id)}</span> · ` : ''}${esc(termName(p))}</p>` : ''}</div></div>
        ${grp(t('学籍'), [   // マイページは自分の学びのことだけ。学科紹介・教育課程と科目案内は学科のページ・大学のページに（2026-12-11 ひびき「マイページに学科紹介などはいらないのでは」）
          row(my('name'), t('名前'), esc(myName() || t('まだ'))),
          uni && row('data-go="id"', t('学生証と署名'), signedOk(p) ? '' : t('署名がまだ')),
          uni && row('data-go="status"', t('学籍の状態と履歴'), t(ST_NAME[enrollInfo(p).st])),   // くわしくは学籍タブ（重ねて出さない）
          uni && r.place && row('data-go="ptest"', t('編入試験の結果'), '')])}
        ${grp(t('学び'), [
          term && row(my('week'), t('わたしの週'), esc(wk)),
          row(my('langs'), t('学びたい言語'), l1 ? esc(uiLang() === 'ja' ? l1[2] : l1[3]) : ''),
          uni && !p.noPlace && row('id="toLab"', t('自分に合う学び方'), S.apt ? '' : t('8分・任意')),
          term && row(my('nobi'), t('わたしの伸ばしどころ'), '')])}
        ${grp(t('設定'), [
          row(my('set'), t('言語と音'), esc((ULANGS.find(x => x[0] === ulang()) || ['', ''])[1]) + (quiet() ? ' · ' + t('音なし') : '')),
          row(my('help'), t('休けいと学び方の工夫'), '')])}
        ${grp(t('アカウント'), [
          row(my('acct'), t('ログイン'), signedIn ? esc(ls.user.name || t('ログイン中')) : t('していません')),
          row(my('more'), t('もっとくわしく（任意）'), ''),
          row(my('data'), t('あなたのデータ'), '')])}
        ${giveHtml()}
        ${polLinks(true)}
      </section>`;
      app.querySelectorAll('[data-my]').forEach(b => b.onclick = () => myPage(b.dataset.my));
      if ($('toLab')) $('toLab').onclick = () => S.apt ? aptProfile(myPage) : aptLab('mypage');
      window.scrollTo(0, 0);
      return;
    }
    const body = {
      name: () => `<label class="fld"><span>${t('名前（この端末だけ）')}</span><input id="myName" maxlength="30" value="${esc(myName())}"></label>
        <p class="small">${t('学生証と書類に出ます。名前はこの端末にだけ置き、クラウドには送りません。')}</p>`,
      week: () => weekBox(p, true),
      langs: () => `<div class="langsel">${[0, 1, 2].map(i => `<label class="fld"><span>${t(['第1', '第2', '第3'][i])}</span>${sel('lang' + i, langList, langs[i] || (i === 0 ? 'en' : ''))}</label>`).join('')}</div>
        <p class="small">${t('学びたい順に3つまで。次に開く学科を決める参考にします。')}</p>`,
      nobi: () => nobiHtml(p).replace(/<h2 class="group">[^<]*<\/h2>/, ''),   // 見出しは上の行と同じなので外す
      set: () => `<label class="fld mylang"><span>${t('大学の言語')} · Language</span>${uLangSel('mylsel')}</label>
        ${window.LA_JA && PACKS.la ? `<div class="clangb"><p><b>${t('教養の授業の言語')}</b></p>
          <div class="chipsrow"><button class="fchip ${S.clang === 'ja' ? '' : 'on'}" data-clang="en">English</button><button class="fchip ${S.clang === 'ja' ? 'on' : ''}" data-clang="ja" lang="ja">日本語</button></div>
          <p class="small">${t('言語の学科の授業は、学ぶ言語のままです。')}</p></div>` : ''}
        ${window.TW_UX ? window.TW_UX.setHtml(t) : ''}
        <div class="chipsrow setrow">
          <button class="fchip ${quiet() ? 'on' : ''}" data-go="quiet" aria-pressed="${quiet() ? 'true' : 'false'}">🔇 ${t('今日は音なし')}</button>
          <button class="fchip ${S.slow ? 'on' : ''}" data-go="slow" aria-pressed="${S.slow ? 'true' : 'false'}">🐢 ${t('ゆっくり読む')}</button>
          ${installEvt ? `<button class="fchip" data-go="install">📲 ${t('ホーム画面に追加')}</button>` : ''}
        </div>
        ${hasSynth && !canSpeakNow() ? `<p class="small">🔈 ${t('この端末には{0}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。', t(((pack() || {}).tts || '').startsWith('zh') ? '中国語' : '英語'))}</p>` : ''}`,
      help: () => brkBox() + helpBox(),
      acct: () => acctHtml(),
      more: () => `<p class="small">${t('入れなくても学習は何も変わりません。ログインしている時だけ記録といっしょに保存し、名前なしの数として、新しい学科や教材を決めるのに使います。')}</p>
          <div class="optgrid">${OPT.map(([k, lab, list]) => `<label class="fld"><span>${esc(L2(lab))}</span>${sel('o_' + k, list === 'LANGS' ? langList : list, o[k])}</label>`).join('')}
            <label class="fld"><span>${t('いつまでに')}</span><input type="month" id="o_goal" value="${esc(o.goal || '')}"></label></div>
          ${MULTI.map(([k, lab, list]) => `<p class="small"><b>${esc(L2(lab))}</b></p><div class="chipsrow">${list.map(x => `<button class="fchip ${(o[k] || []).includes(x[0]) ? 'on' : ''}" data-mk="${k}" data-mv="${x[0]}">${esc(L3(x))}</button>`).join('')}</div>`).join('')}
          <p><button class="back" id="delOpt">${t('くわしい情報を消す')}</button></p>`,
      data: () => `<p class="small">${t('記録はこの端末にあります。ログインしている時は、クラウドにも写しがあります。')}</p>
          ${isUni(pack()) && regOf(pack()).quota ? `<p class="small"><b>${t('入学の記録')}</b> · ${t('定員の区分')}：${regOf(pack()).quota.in ? t('定員内') : t('定員外')}（${t('学科ごとの志願の数を数えるための区分です。学び・単位・学位・扱いは同じです。')}）</p>` : ''}
          <p class="small"><b>${t('別の端末へ移す')}</b> · ${t('ログインしなくても、記録をファイルに書き出して、別の端末で読み込めます。ファイルはあなたの手元にだけあります。')}</p>
          <p class="mvrow"><button class="back" id="expRec">⬇ ${t('記録を書き出す')}</button><label class="back" for="impFile">⬆ ${t('記録を読み込む')}</label><input type="file" id="impFile" accept=".json,application/json" hidden></p>
          ${load.bad ? `<p class="small warn">${t('この端末の記録が壊れていて読めませんでした。壊れたままの記録はこの端末に残しています。ログインすると、クラウドの写しから戻ります。')}</p>` : ''}
          ${bkKeys().filter(k => !k.startsWith(BK + 'bad-')).length ? `<p class="small"><b>${t('この端末の自動バックアップ')}</b> · ${t('開いた日ごとに、その日の最初の記録をこの端末にだけ残します（3日分）。もどすと、今の記録もバックアップに残ります。')}</p>
          <p class="mvrow">${bkKeys().filter(k => !k.startsWith(BK + 'bad-')).reverse().map(k => `<button class="back" data-bk="${esc(k)}">↩ ${esc(bkName(k))}</button>`).join('')}</p>` : ''}
          <p class="small" id="impMsg" aria-live="polite"></p>
          <p><button class="back danger" id="impGo" hidden></button></p>
          <p><button class="back danger" id="delRec">${t('記録を消す')}</button></p>
          ${signedIn ? `<p><button class="back danger" id="delAcct">${t('ログインのアカウントを消す')}</button></p>` : `<p class="small">${t('クラウドの写しも消すには、先にログインしてください。')}</p>`}
          <p class="small" id="delMsg" aria-live="polite"></p>`
    };
    app.innerHTML = `
      <section class="home acctp mypage mysub">
        <div class="where"><button class="back" id="back">← <span class="ql">${t('マイページ')}</span></button><b class="tt">${t(MYSEC[sec])}</b></div>
        <div class="mybody">${body[sec]()}</div>
      </section>`;
    $('back').onclick = () => myPage();
    if (sec === 'name') $('myName').onchange = e => { setName(e.target.value.trim()); };
    if (sec === 'week') bindWeek(p);
    if (sec === 'nobi') growBind(p);
    if (sec === 'help') { bindBrkBox(); bindHelpBox(); }
    if (sec === 'set') app.querySelectorAll('[data-clang]').forEach(b => b.onclick = () => { S.clang = b.dataset.clang === 'ja' ? 'ja' : 'en'; save(); app.querySelectorAll('[data-clang]').forEach(x => x.classList.toggle('on', x === b)); });
    if (sec === 'langs') [0, 1, 2].forEach(i => { $('lang' + i).onchange = () => { m.langs = [0, 1, 2].map(k => $('lang' + k).value).filter(Boolean); save(); }; });
    if (sec === 'more') {
      const setO = (k, v) => { m.opt = m.opt || {}; if (v === '' || (Array.isArray(v) && !v.length)) delete m.opt[k]; else m.opt[k] = v; save(); };
      OPT.forEach(([k]) => { $('o_' + k).onchange = e => setO(k, e.target.value); });
      $('o_goal').onchange = e => setO('goal', e.target.value);
      app.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { const k = b.dataset.mk, v = b.dataset.mv, cur = (m.opt && m.opt[k]) || []; setO(k, cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v)); b.classList.toggle('on'); });
      $('delOpt').onclick = () => { delete m.opt; save(); myPage('more'); };
    }
    if (sec === 'data') bindData();
    if (sec === 'acct') bindAcct();
    window.scrollTo(0, 0);
  }


  /* ---------- キーボード ---------- */
  /* 数字キーで選ぶ（2026-12-21 ひびき「選択肢は数字で表示する。キーボードのナンバーキーで入力もできるように」）：
     授業の問題のほか、前の講を思い出す・まず考えよう・今日の復習・ランダム勉強・誠実さ講座・適性ラボでも 1〜9 で選べる。
     選ぶのは、まだ答えていない選択肢の組のうち、画面に見えているいちばん上の組（見えていなければ、いちばん上の組） */
  const KEY_GROUPS = '.opts, .warmo, .preo';
  function keyPick(k) {
    const gs = [...app.querySelectorAll(KEY_GROUPS)].map(g => [...g.querySelectorAll('button')].filter(b => !b.closest('.opts.tf'))).filter(bs => bs.length && bs.every(b => !b.disabled));
    if (!gs.length) return null;
    const seen = g => { const r = g[0].getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const g = gs.find(seen) || gs[0];
    return g[k - 1] || null;
  }
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(TEXTAREA|INPUT|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable)) return;   // 報告の欄に書いている時は、数字で答えない
    if (um && !um.hidden) return;
    const k = /^[1-9]$/.test(e.key) ? +e.key : 0;
    if (R && R.mode === 'rush') { if (e.key === 'ArrowLeft' || e.key === 'o') rushAnswer(true); if (e.key === 'ArrowRight' || e.key === 'x') rushAnswer(false); return; }
    if (R && R.done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); next(); return; }
    if (!k || (R && R.done)) return;
    const b = (R && app.querySelector(`.opt[data-i="${k - 1}"]:not(:disabled)`)) || keyPick(k);
    if (b) { e.preventDefault(); b.click(); }
  });

  /* 右上のログイン（2026-12-03 ひびき「ログイン機能いれて」）：ログインはマイページにあったが見つけにくかった。
     ログインしていない時は「Log in」、している時は名前の頭文字。押すとマイページのログインへ。どの画面でも（入学前も） */
  /* 右上のプロフィール（2026-12-05 ひびき「プロフィールをクリックしたらメニューのドロップダウンが開けるように。もっとも学生が予想できる一般なデザインで」）
     ふつうのサイトと同じ形：右上の丸いアイコン（名前の頭文字、名前がなければ人の形）→ 押すと下にメニュー。
     上から：名前とログインの状態 → ページ（学習・マイページ・成績表）→ おすすめ（今日の復習・ランダム勉強）→ 設定（効果音・表示の言語・ホーム画面に追加）→ 大学のページ → ログアウト。
     メニューの外を押す・Esc で閉じる。課・テストの途中は開かない（上の帯ごと隠れる） */
  const PERSON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="currentColor"/></svg>';
  const whoName = () => { const ls = window.langSync, u = ls && ls.state.user; return (u && u.name) || myName() || ''; };
  const whoAv = () => { const n = whoName().trim(); return n ? esc(n[0].toUpperCase()) : PERSON; };
  function paintWho() {
    const w = document.getElementById('who'); if (!w) return;
    const ls = window.langSync, u = ls && ls.state.user;
    w.hidden = false;
    w.classList.toggle('in', !!u);
    w.classList.toggle('unsaved', !!u && ls.state.status === 'error');   // サーバーに保存できていない時は小さな印
    w.innerHTML = `<span class="av">${whoAv()}</span>`;
    w.title = t('アカウントと設定');
    w.setAttribute('aria-label', w.title + (u ? ' · ' + t('ログイン中') : ''));
  }
  const um = document.getElementById('umenu'), whoB = document.getElementById('who');
  function umClose(back) { if (!um || um.hidden) return; um.hidden = true; whoB.setAttribute('aria-expanded', 'false'); if (back) whoB.focus(); }
  function umHtml() {
    const ls = window.langSync, u = ls && ls.state.user, p = pack(), uni = !!(p && isUni(p)), r = uni ? regOf(p) : {}, inLearn = PAGE === 'learn' && uni && r.term;
    const rv = inLearn ? reviewList().length : 0, trvN = inLearn ? (v => v.ks.length - Math.min(v.i, v.ks.length))(trvInit(p)) : 0;
    const mi = (go, ic, label, end) => `<button class="mi" role="menuitem" data-um="${go}"><span class="mic" aria-hidden="true">${ic}</span><span class="ml">${label}</span>${end || ''}</button>`;
    const showLang = !!(window.LA_JA && PACKS.la && !(p && langDept(p)));
    return `<div class="umh"><span class="av big ${u ? 'in' : ''}">${whoAv()}</span><div><b>${esc(whoName() || t('ゲスト'))}</b>
        <span class="small">${u ? t('ログイン中') + ' · ' + cloudLine(ls.state) : t('ログインしていません') + ' · ' + t('記録はこの端末だけ')}</span></div></div>
      ${!u ? `<div class="umlogin">${mi('login', '🔑', t('ログイン・登録'))}</div>` : ''}
      <div class="umg">${uni && r.term ? mi('home', '🏠', t('マイ学習')) : ''}${mi('mypage', '👤', t('マイページ'))}${uni && r.term ? mi('transcript', '📄', grName()) : ''}</div>
      ${uni && r.term && window.TW_DASH ? `<div class="umg">${mi('dash', '📊', t('記録'))}${window.TW_KNOW ? mi('know', '📚', t('ライブラリ')) : ''}${window.TW_LAB ? mi('lab', '🧪', t('研究・実践')) : ''}${window.TW_MUSIC ? mi('music', '🎵', t('ミュージック')) : ''}</div>` : ''}
      ${rv || trvN || (inLearn && hasRand(p)) ? `<div class="umg">${rv || trvN ? mi('review', '🔁', t('今日の復習'), `<span class="mb">${trvN || rv}</span>`) : ''}${inLearn && hasRand(p) ? mi('random', '🎲', t('ランダム勉強')) : ''}</div>` : ''}
      <div class="umg"><p class="umt">${t('設定')}</p>
        <button class="mi" role="menuitemcheckbox" aria-checked="${S.sound ? 'true' : 'false'}" data-um="sound"><span class="mic" aria-hidden="true">${S.sound ? '🔔' : '🔕'}</span><span class="ml">${t('効果音')}</span><span class="sw ${S.sound ? 'on' : ''}" aria-hidden="true"><i></i></span></button>
        ${showLang ? `<div class="mi mrow"><span class="mic" aria-hidden="true">🌐</span><span class="ml">${t('授業の言語')}</span><span class="seg" role="group"><button role="menuitemradio" aria-checked="${S.clang === 'ja'}" data-um="ja" lang="ja" class="${S.clang === 'ja' ? 'on' : ''}">日本語</button><button role="menuitemradio" aria-checked="${S.clang !== 'ja'}" data-um="en" lang="en" class="${S.clang === 'ja' ? '' : 'on'}">English</button></span></div>` : ''}
        ${installEvt ? mi('install', '📲', t('ホーム画面に追加')) : ''}
        ${mi('settings', '⚙️', t('すべての設定'))}</div>
      <div class="umg">${mi('univ', '🏛️', t('大学のページ'))}${u ? mi('logout', '↪️', t('ログアウト')) : ''}</div>
      <p class="umf"><a href="terms/" target="_blank" rel="noopener">${t('利用規約')}</a><a href="privacy/" target="_blank" rel="noopener">${t('プライバシーポリシー')}</a></p>`;
  }
  function umOpen() {
    um.innerHTML = umHtml(); um.hidden = false; whoB.setAttribute('aria-expanded', 'true');
    const f = um.querySelector('.mi:not(.mrow), .seg button'); if (f) f.focus({ preventScroll: true });
  }
  whoB.onclick = e => { e.preventDefault(); e.stopPropagation(); if (R) return; um.hidden ? umOpen() : umClose(); };
  document.addEventListener('click', e => { const path = e.composedPath(); if (!um.hidden && !path.includes(um) && !path.includes(whoB)) umClose(); });   // 中身を描き直しても、メニューの中の押しは閉じない
  document.addEventListener('keydown', e => {
    if (um.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); umClose(true); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const xs = [...um.querySelectorAll('button')], i = xs.indexOf(document.activeElement);
      e.preventDefault(); xs[(i + (e.key === 'ArrowDown' ? 1 : xs.length - 1)) % xs.length].focus();
    }
  });
  um.addEventListener('click', e => {
    const b = e.target.closest('[data-um]'); if (!b) return;
    const k = b.dataset.um;
    if (k === 'sound') { S.sound = !S.sound; save(); if (S.sound) sfx.good(1); um.innerHTML = umHtml(); const x = um.querySelector('[data-um="sound"]'); if (x) x.focus(); return; }   // 押したらその場で切りかえ（閉じない）
    if (k === 'ja' || k === 'en') { if ((S.clang === 'ja') !== (k === 'ja')) { S.clang = k; save(); umClose(); route(); } return; }
    umClose();
    if (k === 'login') { if (PACKS.en && !(pack() && isUni(pack()))) S.lang = 'en'; myPage('acct'); }
    else if (k === 'mypage') myPage();
    else if (k === 'settings') myPage('set');
    else if (k === 'home') home();
    else if (k === 'transcript') transcript();
    else if (k === 'review') { if (PAGE === 'learn') reviewPage(); else location.assign(urlOf('review')); }
    else if (k === 'music') { location.assign(BASE + 'music/'); }
    else if (k === 'dash' || k === 'know' || k === 'lab') { if (PAGE === 'learn') (k === 'dash' ? dashPage() : k === 'know' ? knowPage('find') : labPage('sim')); else location.assign(urlOf(k)); }
    else if (k === 'map') { if (PAGE === 'learn') mapPage(); else location.assign(urlOf('map')); }
    else if (k === 'random') randomScreen();
    else if (k === 'install') { const ev = installEvt; installEvt = null; if (ev) ev.prompt(); }
    else if (k === 'univ') chart();
    else if (k === 'logout') { try { window.langSync.logout(); } catch (er) { /* なし */ } }
  });
  /* ページ名（2026-12-05 ひびき「各ページでページ名をつけてわかりやすくして」）：上の帯の校名のとなりと、ブラウザのタブ名に出す */
  const grName = () => uiLang() === 'ja' ? '成績' : 'Grades';   // 成績表 → 成績（2026-12-06 ひびき）。表の見出しの「成績」(Grade) とは英語を分ける
  function pageName(short) {
    if (R) { const w = R.unit ? unitWhere(R.unit) : ''; return short && w ? w : modeName() + (w ? ' · ' + w : ''); }   // 上の帯は科目名＋第N講だけ、タブ名は「授業 · 科目名 第N講」
    const [k, a] = curHash().split('/'), p = pack(), x = p && a && isUni(p) ? infoOf(p, a) : null;
    const M = { home: 'マイ学習', review: '今日の復習', map: '知識マップ', register: '科目選択', transcript: '成績', grad: '卒業', status: '学籍', dash: '学習の記録', know: 'ライブラリ', lab: '研究・実践', tree: '教養学ツリー', mypage: 'マイページ', 'entrance-report': '編入試験の結果', aptitude: '適性ラボ', music: 'ミュージック' };
    if (M[k] && PAGE === 'learn') return k === 'transcript' ? grName() : t(M[k]);
    if (k === 'syllabus') return t('シラバス') + (x ? ' · ' + nm(x.sj) : '');   // 上の帯に科目コードは出さない（2026-12-12 ひびき）
    if (k === 'course') return x ? (short ? nm(x.sj) : x.code + ' ' + nm(x.sj)) : t('科目のページ');
    if (k === 'dept' || PAGE === 'dept') { const d = PACKS[a] || PACKS[(curHash().split('/')[1]) || '']; return d && d.dept ? nm(d, 'dept') : t('学科'); }
    if (UPG.includes(PAGE)) return SUB === 'apply' ? '出願' : SUB2 ? KIDS[PAGE][SUB].find(x => x[0] === SUB2)[1] : SUB ? PSUB[PAGE].find(x => x[0] === SUB)[1] : USITE[PAGE][1];
    if (PAGE === 'univ' || view === 'chart') return t('現来書院');
    return t('マイ学習');
  }
  /* 授業・ミニテスト・結果の画面（上の帯がない画面）でも、いまどこかを1行で（2026-12-06 ひびき「学習ページとかミニテストとか、そのページの名前を見えやすいところに」） */
  const MODE_NAME = { unit: 'クイズ', review: '今日の復習', final: '期末試験', prac: '練習テスト', test: '認定テスト', place: '編入試験', adm: '編入試験', xfer: 'B2 チェック（任意）', cbe: '試験で単位', rush: '60秒ラッシュ' };
  function modeName(mode) { if (!mode && R && R.mode === 'unit' && !R.readDone && R.passage) return t('授業'); return t(MODE_NAME[mode || (R && R.mode)] || 'テスト'); }
  /* 授業中の上の帯（2026-12-12 ひびき「授業を聞くとき、科目をヘッダーに表示してほしい」「科目コードは要らない」）：科目名＋第N講。コードは出さない */
  function unitWhere(u) {
    const p = pack(), x = p && isUni(p) ? sjInfo(p).find(y => (y.sj.units || []).some(z => z.id === u.id)) : null;
    if (!x) return nm(u);
    return nm(x.sj) + ' ' + t('第{0}講', x.sj.units.findIndex(z => z.id === u.id) + 1);
  }
  const whereBar = (mode, u, suffix) => `<p class="pgname"><b>${esc(modeName(mode))}${suffix ? esc(suffix) : ''}</b></p>`;   // 科目名・第N講は上の帯に出す
  function paintName() {
    const here = document.querySelector('.top .here'), n = pageName(true);
    if (here) here.textContent = n;
    try { const pn = pageName(); document.title = pn === t('現来書院') ? uName() : pn + ' · ' + uName(); } catch (e) { /* なし */ }
  }
  function paintHead() {
    paintWho(); umClose(); paintName();
    document.body.classList.toggle('uweb', view === 'chart');   // 大学のサイトはウェブの形（アプリの上の帯・タブは出さない）
    const L = uiLang(); document.documentElement.lang = L === 'zh' ? 'zh-CN' : L;
  }
  // 上の校名：ホームへ。課・テストの途中は押しても抜けない（不正防止）
  const brand = document.querySelector('.top .brand');
  paintBrand();
  if (brand) brand.onclick = e => { e.preventDefault(); if (R) return; if (pack() && PAGE !== 'univ' && !UPG.includes(PAGE)) home(); else chart(); };
  // ホーム画面に追加（PWA）：sw.js がこのサイトのファイルだけを端末に置き、電波がない時も開ける。テストの自動操作中は入れない
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
  // learn/・dept/ は boot.js があとから app.js を読むので、load がもう済んでいることがある。その時はすぐ登録（前は登録されず、学習ページだけ開く人はオフラインで開けなかった。2026-12-13 計画 06）
  if ('serviceWorker' in navigator && !navigator.webdriver) { const reg = () => navigator.serviceWorker.register(BASE + 'sw.js').catch(() => {}); if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg); }
  // 途中で閉じた課・テストを先に片づけてから、URL のページへ（入学していない時などは海図へ）
  edHideFuture();   // まだ出ていない版は見せない
  Object.keys(S.reg || {}).forEach(id => { if (PACKS[id]) edApply(PACKS[id]); });   // 申請した月の版で学ぶ
  edPreMark();   // 新しい版を先に選んだ科目（ほかの端末で選んだ時は読みなおす）
  c1ToB2();
  unifyDepts();
  liveRecover();
  /* 用語のふりがな（js/yomi.js）：いまの画面がどの科目か。解いている時は、いまの問いの科目（復習は科目がまざるため）。日本語で受けている時だけ */
  if (window.TW_YOMI) window.TW_YOMI.cur = () => {
    if (uiLang() !== 'ja') return ''; const q = R && R.qs && R.qs[R.i], u = R ? (q && q.it && q.it.unit) || (R.passage && R.passage.id) || R.unit && R.unit.id : '';
    return R ? String(u || '').replace(/u\d+$/, '') : (location.hash.match(/^#(?:course|syllabus)\/([a-z0-9]+)/) || [])[1] || '';
  };
  route();
})();
