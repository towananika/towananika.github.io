// ひとりだけ、うそ（2026-12-02）
// 事件の形（真相シート）は sample.js と同じ。AIで作る時は、まず真相シートを丸ごと作らせてから遊ぶので、話がぶれにくい。
// 用意された質問は答えが決まっていてAIを使わない。AIを使うのは「事件づくり1回」と「自分で打った質問」だけ。
// つきつけの当たり外れは、AIではなく真相シートの contra / herring で決める（ずるくならない）。
// APIキーはこの端末の localStorage（hb-gemini-key、響の読み取りページと同じ）。記録は uso-v1。
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "hb-gemini-key", REC = "uso-v1", MODEL = "gemini-flash-latest";
  var API = "https://generativelanguage.googleapis.com";
  var MAXQ = 8;
  var G = null; // いまの事件

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function show(id) { ["top", "making", "play", "end"].forEach(function (s) { $(s).hidden = s !== id; }); $("dock").hidden = id !== "play"; window.scrollTo(0, 0); }

  // ── 記録
  function rec() { try { return JSON.parse(ls(REC)) || {}; } catch (e) { return {}; } }
  function drawRec() {
    var r = rec(), p = r.played || 0, w = r.won || 0;
    $("rec").innerHTML = "<div><b>" + p + "</b>遊んだ</div><div><b>" + (p ? Math.round(w / p * 100) : 0) + "%</b>正解率</div><div><b>" + (r.streak || 0) + "</b>連続正解</div>";
  }

  // ── キー
  function hasKey() { return !!ls(KEY); }
  function keyUI() { $("key-state").textContent = hasKey() ? "この端末にキーがあります。" : "まだキーがありません。AIで遊ぶには、下の手順でキーを入れてください。"; }
  $("key-save").onclick = function () {
    var v = $("key").value.trim();
    if (!/^[\w-]{20,}$/.test(v)) { $("key").focus(); return; }
    ls(KEY, v); $("key").value = ""; keyUI(); $("top-err").textContent = "";
  };
  $("key-del").onclick = function () { ls(KEY, null); keyUI(); };

  // ── 真相シートのチェック（AIが作ったものもここを通す）
  function check(c) {
    var bad = function (m) { throw new Error(m); };
    if (!c || typeof c !== "object") bad("形がちがう");
    ["title", "intro", "crack", "confess", "solution"].forEach(function (k) { if (typeof c[k] !== "string" || !c[k].trim()) bad(k + " がない"); });
    if (!Array.isArray(c.suspects) || c.suspects.length !== 3) bad("容疑者が3人でない");
    var ids = c.suspects.map(function (s) { return s && s.id; });
    if (ids.join() !== "A,B,C") bad("容疑者のID");
    c.suspects.forEach(function (s) { if (!s.name || !s.emoji) bad("容疑者の名前"); s.role = s.role || ""; });
    if (ids.indexOf(c.culprit) < 0) bad("犯人のID");
    var cl = {};
    (c.scene || []).forEach(function (s) { if (s && s.id && s.text) cl[s.id] = { id: s.id, who: "S", text: s.text }; });
    (c.clues || []).forEach(function (k) { if (k && k.id && k.text && ids.indexOf(k.who) >= 0 && !cl[k.id]) cl[k.id] = k; });
    var got = {}; Object.keys(cl).forEach(function (id) { if (cl[id].who === "S") got[id] = 1; });
    if (!c.questions) bad("質問がない");
    ids.forEach(function (id) {
      var qs = c.questions[id];
      if (!Array.isArray(qs) || qs.length < 3) bad(id + " の質問が足りない");
      qs.forEach(function (q) {
        if (!q || !q.q || !q.a) bad("質問の形");
        if (q.clue && (!cl[q.clue] || cl[q.clue].who !== id)) q.clue = null;
        if (q.clue) got[q.clue] = 1;
      });
    });
    c.contra = (c.contra || []).filter(function (p) {
      return Array.isArray(p) && p.length === 2 && cl[p[0]] && cl[p[1]] && p[0] !== p[1] && (cl[p[0]].who === c.culprit || cl[p[1]].who === c.culprit);
    });
    if (!c.contra.some(function (p) { return got[p[0]] && got[p[1]]; })) bad("見つけられる矛盾がない");
    c.herring = (c.herring || []).filter(function (h) {
      return h && h.who !== c.culprit && ids.indexOf(h.who) >= 0 && Array.isArray(h.pair) && h.pair.length === 2 && cl[h.pair[0]] && cl[h.pair[1]] && h.reply;
    }).map(function (h) { if (h.clue && !cl[h.clue]) h.clue = null; return h; });
    c.cl = cl;
    c.emoji = c.emoji || "🕯️";
    return c;
  }
  function pairKey(a, b) { return [a, b].sort().join("+"); }

  // ── Gemini
  function gemini(prompt, temp) {
    var key = ls(KEY);
    if (!key) return Promise.reject(new Error("キーがありません"));
    return fetch(API + "/v1beta/models/" + MODEL + ":generateContent", {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: temp } })
    }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok) throw new Error((d && d.error && d.error.message) || ("HTTP " + r.status));
        var parts = (((d.candidates || [])[0] || {}).content || {}).parts || [];
        var t = parts.map(function (p) { return p.text || ""; }).join("").replace(/^```(?:json)?\s*|\s*```$/g, "");
        return JSON.parse(t);
      });
    });
  }

  var PLACES = ["ソウルのシェアハウス", "大学の写真サークルの部室", "駅前の小さなパン屋", "釜山の海が見えるカフェ", "会社の給湯室", "町の図書館", "夜の屋台通り", "美容室", "24時間ジム", "マンションの管理室", "地方のゲストハウス", "テレビ局の控え室", "小学校の職員室", "フリーマーケット会場", "結婚式場の控え室", "コンビニの夜勤"];
  var SEEDS = ["大事な物が消えた", "物がすり替わっていた", "予約がいつの間にか消された", "こっそり落書きされた", "差し入れがなくなった", "大切な手紙が開けられていた", "鍵がかかっていなかった", "写真が1枚だけ消されていた", "植木が枯らされた", "お店の売上が少し合わない"];

  function makePrompt() {
    var culprit = pick(["A", "B", "C"]);
    var herr = pick(["A", "B", "C"].filter(function (x) { return x !== culprit; }));
    var ex = JSON.parse(JSON.stringify(window.USO_SAMPLE));
    return [
      "あなたは推理ゲーム「ひとりだけ、うそ」の事件作家です。下の【例】とまったく同じJSONの形で、新しい事件を1つ作ってください。例の中身（プリン・事務所・人物）は使わないこと。",
      "条件:",
      "- 舞台：" + pick(PLACES) + "。事件の種：" + pick(SEEDS) + "。人が死んだり大けがしたりしない、今の韓国か日本の日常の小さな事件。少しユーモアがあるとよい。",
      "- 容疑者は3人（id は A, B, C）。名前は韓国と日本の今どきの名前を混ぜる。年齢・仕事・性格・話し方をはっきり分ける。",
      "- 犯人は " + culprit + " だけ。犯人は questions の答えの中で2〜3個のうそをつく。そのうそは、ほかの人の証言か現場（scene）の手がかりと、はっきり食いちがう。",
      "- " + herr + " には犯人ではないが小さな隠しごとを1つ持たせる（herring）。つきつけられると白状し、事件を解く助けになる新しい手がかり（herring.clue、clues にも入れる）をくれる。",
      "- questions は1人4つ。質問は短く、答えは1〜2文でその人の話し方で。答えに大事なことが含まれるときだけ clue にIDを入れる（なければ null）。clue のIDは容疑者ID＋番号（A1, B2…）、現場は S1, S2。",
      "- clues の text は「名前「短い証言」」の形の短い要約。",
      "- contra は [犯人のうその clue, それと食いちがう clue] の組を2〜4個。どの組も questions か scene から手に入る clue だけで作る。",
      "- 最初の数問では犯人が分からないように。全員が少しずつあやしく見えるように。うそを見抜けば、きちんと1人に決まるように。",
      "- crack＝犯人が食いちがいをつきつけられた時の動揺（1〜2文）、confess＝犯人の白状（2〜3文）、solution＝真相の説明（2〜3文）。",
      "- emoji は事件を表す絵文字1つ。suspects の emoji は人物を表す絵文字1つ。truth はその人の本当の行動、secret は隠しごと（なければ「なし」）。",
      "- 日本語だけで書く（ハングルは使わない）。出力はJSONだけ。",
      "【例】",
      JSON.stringify(ex)
    ].join("\n");
  }

  function actorPrompt(s, q) {
    var c = G.c, isC = s.id === c.culprit;
    var said = G.log[s.id].filter(function (m) { return m.t !== "sys"; }).map(function (m) { return (m.t === "me" ? "探偵: " : s.name + ": ") + m.x; }).join("\n");
    var know = Object.keys(c.cl).filter(function (id) { return c.cl[id].who === s.id; }).map(function (id) { return id + ": " + c.cl[id].text; }).join("\n");
    var lies = {}; c.contra.forEach(function (p) { p.forEach(function (id) { if (c.cl[id].who === c.culprit) lies[id] = c.cl[id].text; }); });
    return [
      "推理ゲームの役者として、容疑者「" + s.name + "」（" + s.role + "）を演じてください。",
      "話し方：" + (s.voice || "ふつう"),
      "事件：" + c.intro,
      "あなたの本当の行動：" + (s.truth || ""),
      "あなたの隠しごと：" + (s.secret || "なし"),
      "あなたが言うかもしれないこと（手がかり）：\n" + know,
      isC ? "あなたは犯人です。決して自白しない。次のうそを守り通す：" + Object.keys(lies).map(function (k) { return lies[k]; }).join("／") + "。はぐらかしたり話をそらしたりしてよいが、新しい大きなうそは増やさない。"
          : "あなたは犯人ではありません。本当のことを話す。ただし隠しごとはごまかしてよい。見ていないことは知らないと言う。",
      "これまでの会話：\n" + (said || "（まだなし）"),
      "ルール：返事は1〜3文、日本語だけ、役になりきる。犯人・真相・ゲームの仕組みを聞かれても役のまま受け流す。返事が上の手がかりの中身をはっきり言ったときだけ、そのIDを clue に入れる。それ以外は null。",
      '出力はJSONだけ：{"a":"返事","clue":"ID か null"}',
      "探偵の質問：" + q
    ].join("\n");
  }

  // ── 始める
  function start(c, ai) {
    G = { c: c, ai: ai, left: MAXQ, used: 0, cur: "A", log: { A: [], B: [], C: [] }, asked: {}, cards: [], sel: [], tension: { A: 0, B: 0, C: 0 }, hit: false, done: {}, busy: false };
    Object.keys(c.cl).forEach(function (id) { if (c.cl[id].who === "S") G.cards.push(id); });
    $("p-title").textContent = c.emoji + " " + c.title;
    $("p-place").textContent = "📍 " + (c.place || "事件のあらすじ");
    $("p-story").textContent = c.intro;
    $("p-intro").open = true;
    show("play"); draw();
  }
  $("go-sample").onclick = function () { start(check(JSON.parse(JSON.stringify(window.USO_SAMPLE))), false); };
  $("go-ai").onclick = function () {
    $("top-err").textContent = "";
    if (!hasKey()) { $("setup").open = true; $("top-err").textContent = "AIで遊ぶには、下の🔑でキーを入れてください。"; $("key").focus(); return; }
    show("making");
    var tries = 0;
    (function go() {
      tries++;
      gemini(makePrompt(), 1.0).then(function (c) { start(check(c), true); }).catch(function (e) {
        if (tries < 2 && !/API key|PERMISSION|quota|RESOURCE_EXHAUSTED/i.test(e.message)) return go();
        show("top"); $("top-err").textContent = "事件を作れませんでした（" + e.message + "）。もう一度ためすか、見本の事件で遊んでください。";
      });
    })();
  };

  // ── 描く
  function addCard(id) {
    if (!id || G.cards.indexOf(id) >= 0) return;
    G.cards.push(id);
    G.log[G.cur].push({ t: "sys", x: "🃏 カードを手に入れた：" + G.c.cl[id].text });
  }
  function draw() {
    var c = G.c, s = c.suspects.filter(function (x) { return x.id === G.cur; })[0];
    var d = ""; for (var i = 0; i < MAXQ; i++) d += "<i" + (i < G.left ? "" : ' class="off"') + "></i>";
    $("dots").innerHTML = "質問 " + G.left + " " + d;
    $("who").innerHTML = c.suspects.map(function (x) {
      return '<button type="button" data-id="' + x.id + '" aria-pressed="' + (x.id === G.cur) + '"><span class="face">' + esc(x.emoji) + '</span><span class="nm">' + esc(x.name) + '</span><span class="rl">' + esc(x.role) + '</span><div class="meter" title="あせり"><em style="width:' + G.tension[x.id] + '%"></em></div></button>';
    }).join("");
    var log = G.log[G.cur];
    $("log").innerHTML = (log.length ? "" : '<p class="note">' + esc(s.name) + "に何を聞く？</p>") + log.map(function (m) {
      return '<div class="msg ' + (m.t === "me" ? "me" : m.t === "sys" ? "sys" : "") + (m.shake ? " shake" : "") + '">' + esc(m.x) + "</div>";
    }).join("") + (G.busy ? '<p class="typing">' + esc(s.name) + "が考えている…</p>" : "");
    log.forEach(function (m) { m.shake = false; });
    var qs = c.questions[G.cur], h = "";
    qs.forEach(function (q, i) {
      if (G.asked[G.cur + i]) return;
      h += '<button type="button" class="q" data-i="' + i + '"' + (G.left <= 0 || G.busy ? " disabled" : "") + ">💬 " + esc(q.q) + "</button>";
    });
    if (hasKey()) h += '<form class="free" id="free"><input id="free-q" maxlength="80" placeholder="自分で聞く（AIが答える）" aria-label="自分で質問する"' + (G.left <= 0 || G.busy ? " disabled" : "") + '><button type="submit"' + (G.left <= 0 || G.busy ? " disabled" : "") + ">聞く</button></form>";
    else h += '<p class="note">🔑 AIのキーを入れると、自分で考えた質問もできます。</p>';
    if (G.left <= 0) h = '<p class="note">質問はもう残っていません。🫵 指名しましょう。</p>' + h;
    $("ask").innerHTML = h;
    $("n-cards").textContent = G.cards.length;
    if (G.scroll) { G.scroll = false; var ms = $("log").querySelectorAll(".msg"); if (ms.length) ms[ms.length - 1].scrollIntoView({ block: "center", behavior: "smooth" }); }
    var f = $("free"); if (f) f.onsubmit = function (e) { e.preventDefault(); freeAsk($("free-q").value.trim()); };
  }
  function use() { G.left--; G.used++; G.scroll = true; $("p-intro").open = false; }
  function bump(id, n) { G.tension[id] = Math.min(100, G.tension[id] + n); }

  $("who").onclick = function (e) { var b = e.target.closest("button"); if (!b || G.busy) return; G.cur = b.dataset.id; draw(); };
  $("ask").onclick = function (e) {
    var b = e.target.closest("button.q"); if (!b || G.left <= 0 || G.busy) return;
    var id = G.cur, q = G.c.questions[id][+b.dataset.i];
    G.asked[id + b.dataset.i] = 1; use();
    G.log[id].push({ t: "me", x: q.q });
    G.busy = true; draw();
    setTimeout(function () {
      G.busy = false;
      G.log[id].push({ t: "them", x: q.a });
      bump(id, id === G.c.culprit ? 12 : 5);
      addCard(q.clue); G.scroll = true; draw();
    }, 450);
  };
  function freeAsk(q) {
    if (!q || G.left <= 0 || G.busy) return;
    var id = G.cur, s = G.c.suspects.filter(function (x) { return x.id === id; })[0];
    use(); G.log[id].push({ t: "me", x: q }); G.busy = true; draw();
    gemini(actorPrompt(s, q), 0.8).then(function (r) {
      G.busy = false;
      G.log[id].push({ t: "them", x: String(r.a || "……").slice(0, 300) });
      bump(id, id === G.c.culprit ? 12 : 5);
      if (r.clue && G.c.cl[r.clue] && G.c.cl[r.clue].who === id) addCard(r.clue);
      G.scroll = true; draw();
    }).catch(function (e) {
      G.busy = false; G.left++; G.used--;
      G.log[id].push({ t: "sys", x: "AIが答えられませんでした（質問は減っていません）：" + e.message });
      draw();
    });
  }

  // ── カードとつきつけ
  function drawCards() {
    $("cards").innerHTML = G.cards.map(function (id) {
      var k = G.c.cl[id], s = G.c.suspects.filter(function (x) { return x.id === k.who; })[0];
      return '<button type="button" data-id="' + id + '" aria-pressed="' + (G.sel.indexOf(id) >= 0) + '"><span class="ic">' + (s ? esc(s.emoji) : "🔎") + "</span><span>" + esc(k.text) + "</span>" + (G.done[id] ? '<span class="ok">使用済み</span>' : "") + "</button>";
    }).join("") || '<p class="note">まだカードがありません。</p>';
    $("press").disabled = G.sel.length !== 2 || G.left <= 0;
    $("press").textContent = G.left <= 0 ? "質問が残っていないので、つきつけられない" : "この2枚をつきつける";
  }
  $("open-cards").onclick = function () { G.sel = []; drawCards(); $("cards-sheet").hidden = false; };
  $("cards-close").onclick = function () { $("cards-sheet").hidden = true; };
  $("cards").onclick = function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var id = b.dataset.id, i = G.sel.indexOf(id);
    if (i >= 0) G.sel.splice(i, 1); else { if (G.sel.length >= 2) G.sel.shift(); G.sel.push(id); }
    drawCards();
  };
  $("press").onclick = function () {
    if (G.sel.length !== 2 || G.left <= 0) return;
    var c = G.c, a = G.sel[0], b = G.sel[1], k = pairKey(a, b);
    use();
    var line = "「" + c.cl[a].text + "」と「" + c.cl[b].text + "」、合いませんよね？";
    var hit = c.contra.some(function (p) { return pairKey(p[0], p[1]) === k; });
    var her = c.herring.filter(function (h) { return pairKey(h.pair[0], h.pair[1]) === k; })[0];
    var who;
    if (hit) {
      who = c.culprit; G.cur = who;
      G.log[who].push({ t: "me", x: line });
      G.log[who].push({ t: "them", x: G.hit ? pick(["……っ。", "それは……その……", "……少し、考えさせてください。"]) : c.crack, shake: true });
      G.log[who].push({ t: "sys", x: "⚡ 決定的なくいちがいを見つけた！" });
      G.hit = true; G.tension[who] = 100;
    } else if (her && !G.done[k]) {
      who = her.who; G.cur = who; G.done[k] = 1;
      G.log[who].push({ t: "me", x: line });
      G.log[who].push({ t: "them", x: her.reply, shake: true });
      bump(who, 40); addCard(her.clue);
      G.log[who].push({ t: "sys", x: "隠しごとはあったが、うそつきとは限らない…" });
    } else {
      who = [a, b].map(function (id) { return c.cl[id].who; }).filter(function (w) { return w !== "S"; })[0] || G.cur;
      G.cur = who;
      G.log[who].push({ t: "me", x: line });
      G.log[who].push({ t: "them", x: pick(["それのどこがおかしいんですか？", "……別に、矛盾してませんけど。", "えっと、どちらも本当のことですよ？", "考えすぎじゃないですか？"]) });
      G.log[who].push({ t: "sys", x: "空ぶり。この2枚はくいちがっていない。" });
    }
    if (hit || her) [a, b].forEach(function (id) { G.done[id] = 1; });
    G.sel = []; $("cards-sheet").hidden = true; draw();
  };

  // ── 指名と結果
  $("open-accuse").onclick = function () {
    $("pick").innerHTML = G.c.suspects.map(function (x) { return '<button type="button" data-id="' + x.id + '"><span class="face">' + esc(x.emoji) + "</span>" + esc(x.name) + "</button>"; }).join("");
    $("accuse-sheet").hidden = false;
  };
  $("accuse-close").onclick = function () { $("accuse-sheet").hidden = true; };
  $("pick").onclick = function (e) { var b = e.target.closest("button"); if (b) { $("accuse-sheet").hidden = true; finish(b.dataset.id); } };
  function finish(id) {
    var c = G.c, win = id === c.culprit;
    var cul = c.suspects.filter(function (x) { return x.id === c.culprit; })[0];
    var r = rec();
    r.played = (r.played || 0) + 1; r.won = (r.won || 0) + (win ? 1 : 0); r.streak = win ? (r.streak || 0) + 1 : 0;
    ls(REC, JSON.stringify(r));
    $("e-big").textContent = win ? "⭕" : "❌";
    $("e-head").textContent = win ? "見抜いた！" : "見抜けなかった…";
    $("e-sub").textContent = "うそつきは " + cul.emoji + " " + cul.name + "（" + cul.role + "）";
    var st = [[win, "うそつきを当てた"], [G.hit, "決定的なくいちがいをつきつけた"], [G.used <= 6, "6回以内で解いた（" + G.used + "回）"]];
    $("e-stars").innerHTML = st.map(function (s) { return '<li class="' + (s[0] ? "" : "no") + '">' + (s[0] ? "⭐ " : "☆ ") + esc(s[1]) + "</li>"; }).join("");
    $("e-confess-box").hidden = !win;
    $("e-confess").textContent = cul.name + "「" + c.confess + "」";
    $("e-solution").textContent = c.solution;
    $("e-contra").innerHTML = c.contra.map(function (p) { return "<li>" + esc(c.cl[p[0]].text) + " ↔ " + esc(c.cl[p[1]].text) + "</li>"; }).join("");
    $("again").textContent = G.ai ? "AIで次の事件" : "AIで新しい事件";
    show("end");
  }
  $("again").onclick = function () { show("top"); drawRec(); $("go-ai").click(); };
  $("home").onclick = function () { show("top"); drawRec(); };
  $("quit").onclick = function () { show("top"); drawRec(); };

  keyUI(); drawRec(); show("top");
})();
