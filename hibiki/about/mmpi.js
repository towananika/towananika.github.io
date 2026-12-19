// 心理検査（MMPI）の結果を入れて、AIに渡す説明書（全文・番号）に自動で入れる（2026-12-19 ひびき「aiで使えるようにアクセス通路をつくりたい」）
// 保存: localStorage "hibiki-mmpi-v1"（sync.js でログインした端末どうしにそろう）。結果の数字はリポジトリに書かない。
// 説明書への入れ方: window.hbMmpiMd() が "## 🔒 心理検査（MMPI）…" の節を返し、index.html の show() が MD の最後に足す。
// open=true のときだけ見出しに 🔒 を付けない（＝「🔒を除く」版・番号の「🔒を除く」にも入る）。
(function () {
  var KEY = "hibiki-mmpi-v1";
  var VERS = ["MMPI-2", "MMPI-2-RF", "MMPI-3", "MMPI-A", "わからない"];
  // [記号, 番号, 日本語名]
  var VALID = [["L", "", "虚偽（よく見せる）"], ["F", "", "頻度（めずらしい答え）"], ["K", "", "修正（防衛）"]];
  var CLIN = [["Hs", "1", "心気症"], ["D", "2", "抑うつ"], ["Hy", "3", "ヒステリー"], ["Pd", "4", "反社会性"], ["Mf", "5", "男性性・女性性"],
    ["Pa", "6", "パラノイア"], ["Pt", "7", "精神衰弱（不安）"], ["Sc", "8", "統合失調"], ["Ma", "9", "軽躁"], ["Si", "0", "社会的内向"]];
  var ALL = VALID.concat(CLIN);
  var editing = false;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function load() { try { var d = JSON.parse(localStorage.getItem(KEY) || "null"); return d && typeof d === "object" ? d : null; } catch (e) { return null; } }
  function num(v) { var n = Number(String(v == null ? "" : v).trim()); return String(v == null ? "" : v).trim() !== "" && isFinite(n) && n >= 0 && n <= 150 ? Math.round(n) : null; }
  function has(d) { return !!d && (ALL.some(function (s) { return d.t && num(d.t[s[0]]) != null; }) || !!(d.other || "").trim() || !!(d.note || "").trim()); }
  function name(s) { return s[0] + (s[1] ? "（" + s[1] + "）" : "") + " " + s[2]; }

  // AIに渡す節（マークダウン）。データがなければ空
  function md(d) {
    d = d || load();
    if (!has(d)) return "";
    var L = ["## " + (d.open ? "" : "🔒 ") + "心理検査（MMPI）", ""];
    L.push("- 版: " + (d.ver || "わからない") + (d.date ? "／受けた日: " + d.date : "") + (d.where ? "／どこで: " + d.where : ""));
    L.push("- 入れた日: " + String(d.at || "").slice(0, 10) + "（本人が結果の紙・画面から写した T得点）");
    var v = VALID.filter(function (s) { return num(d.t && d.t[s[0]]) != null; });
    var c = CLIN.filter(function (s) { return num(d.t && d.t[s[0]]) != null; });
    if (v.length) { L.push("", "妥当性尺度（T得点）"); v.forEach(function (s) { L.push("- " + name(s) + ": " + num(d.t[s[0]])); }); }
    if (c.length) {
      L.push("", "臨床尺度（T得点）"); c.forEach(function (s) { var t = num(d.t[s[0]]); L.push("- " + name(s) + ": " + t + (t >= 65 ? "（高め）" : t <= 40 ? "（低め）" : "")); });
      var top = c.slice().sort(function (a, b) { return num(d.t[b[0]]) - num(d.t[a[0]]); }).filter(function (s) { return num(d.t[s[0]]) >= 65; }).slice(0, 3);
      if (top.length) L.push("- 65以上（高い順）: " + top.map(function (s) { return s[1] || s[0]; }).join("-"));
    }
    if ((d.other || "").trim()) L.push("", "ほかの尺度・結果の文（本人が貼ったまま）", d.other.trim());
    if ((d.note || "").trim()) L.push("", "本人のメモ", d.note.trim());
    L.push("", "AIへの読み方：T得点は平均50・ばらつき（標準偏差）10。65以上は高め（MMPI-2・2-RF・3 で臨床的に意味のある上昇の目安）、40以下は低め。" +
      "診断ではなく、そのときの傾向として読む。妥当性尺度（L・F・K など）が高い・低いときは、全体の読み方に注意する。" +
      "受けた日から時間がたつと変わることがある。決めつけず、気になる点は本人に確かめる。ほかに保存しない。");
    return L.join("\n") + "\n";
  }
  window.hbMmpiMd = function () { return md(); };

  // 50 を真ん中、30〜100 の横棒。65 に線
  function bars(d, list) {
    return '<div class="mm-bars">' + list.map(function (s) {
      var t = num(d.t && d.t[s[0]]); if (t == null) return "";
      var w = Math.max(0, Math.min(100, (t - 30) / 70 * 100)), hi = t >= 65;
      return '<span class="mm-n">' + esc(s[0]) + (s[1] ? '<small>' + esc(s[1]) + '</small>' : '') + '</span>' +
        '<span class="mm-m" title="' + esc(s[2]) + '"><i style="width:' + w.toFixed(1) + '%;background:var(' + (hi ? "--red" : "--sage") + ')"></i></span>' +
        '<b class="mm-t' + (hi ? " hi" : "") + '">' + t + '</b>';
    }).join("") + '</div>';
  }

  function form(d) {
    d = d || {}; var t = d.t || {};
    function inp(s) { return '<label>' + esc(name(s)) + '<input type="text" inputmode="numeric" maxlength="3" data-s="' + s[0] + '" value="' + esc(t[s[0]] == null ? "" : t[s[0]]) + '" placeholder="T得点"></label>'; }
    return '<div class="edform mm-form">' +
      '<div class="mm-row"><label>版<select id="mm-ver">' + VERS.map(function (v) { return '<option' + ((d.ver || "MMPI-2") === v ? " selected" : "") + '>' + esc(v) + '</option>'; }).join("") + '</select></label>' +
      '<label>受けた日<input type="text" id="mm-date" maxlength="20" placeholder="例：2025-03" value="' + esc(d.date || "") + '"></label>' +
      '<label>どこで<input type="text" id="mm-where" maxlength="40" placeholder="例：大学の相談室" value="' + esc(d.where || "") + '"></label></div>' +
      '<p class="sub">妥当性尺度</p><div class="mm-grid">' + VALID.map(inp).join("") + '</div>' +
      '<p class="sub">臨床尺度（MMPI-2 の10尺度。分かるものだけ）</p><div class="mm-grid">' + CLIN.map(inp).join("") + '</div>' +
      '<label>ほかの尺度・結果の文（RC尺度・内容尺度・相談の先生のことばなど。そのまま貼ってOK）<textarea id="mm-other" maxlength="6000">' + esc(d.other || "") + '</textarea></label>' +
      '<label>自分のメモ（当たっていると思う・違うと思うところ）<textarea id="mm-note" maxlength="2000">' + esc(d.note || "") + '</textarea></label>' +
      '<label class="chk"><input type="checkbox" id="mm-open"' + (d.open ? " checked" : "") + '> 「🔒を除く」版にも入れる（ふだんは全文だけ）</label>' +
      '<div class="row"><button type="button" class="main" id="mm-save">保存</button><button type="button" class="subbtn" id="mm-cancel">やめる</button>' +
      (has(d) ? '<button type="button" class="subbtn" id="mm-del">消す</button>' : '') + '</div></div>';
  }

  function draw() {
    var el = document.getElementById("mmpi"); if (!el) return;
    var d = load(), ok = has(d);
    var h = '<div class="bhead"><p class="btitle">🔒 心理検査（MMPI）<span class="bsub">' +
      (ok ? esc((d.ver || "") + (d.date ? "・" + d.date : "")) + '・AIに渡す説明書の' + (d.open ? "全文と🔒を除く版" : "全文") + 'に自動で入る' : '結果を入れると、AIに渡す説明書（全文・番号）に自動で入る') + '</span></p></div>';
    if (editing) h += form(d);
    else if (ok) {
      h += bars(d, CLIN) + '<p class="lock" style="font-size:12px;margin:2px 0 8px">棒は T得点 30〜100。<b style="color:var(--red)">赤</b>は65以上（高め）。</p>';
      if (VALID.some(function (s) { return num(d.t && d.t[s[0]]) != null; })) h += '<p class="sub" style="margin-top:4px">妥当性</p>' + bars(d, VALID);
      h += '<div class="row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button type="button" class="main" id="mm-copy">MMPIだけコピー</button><button type="button" class="subbtn" id="mm-edit">直す</button></div>';
    } else {
      h += '<p class="lock" style="margin:0 0 10px">結果の紙や画面の T得点を写すだけ。分かる尺度だけでOK。写真やPDFを Claude に送ってもらえれば、こちらで写します。</p>' +
        '<button type="button" class="main" id="mm-edit">結果を入れる</button>';
    }
    h += '<div class="msg" id="mm-msg" role="status"></div>';
    el.innerHTML = h;
    bind();
  }

  function refreshMd() { if (typeof window.hbAboutRefresh === "function") window.hbAboutRefresh(); }

  function copy(t, m) {
    var done = function () { m.textContent = "MMPIの節をコピーしました（" + t.length.toLocaleString() + "文字）。AIとの会話に貼ってください"; };
    var fail = function () { m.textContent = "コピーできませんでした。もう一度押してください"; };
    var fb = function () { try { var a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); var r = document.execCommand("copy"); a.remove(); r ? done() : fail(); } catch (e) { fail(); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb();
  }

  function bind() {
    var $ = function (id) { return document.getElementById(id); }, m = $("mm-msg");
    if ($("mm-edit")) $("mm-edit").onclick = function () { editing = true; draw(); };
    if ($("mm-copy")) $("mm-copy").onclick = function () { copy(md(), m); };
    if ($("mm-cancel")) $("mm-cancel").onclick = function () { editing = false; draw(); };
    if ($("mm-del")) $("mm-del").onclick = function () {
      var b = $("mm-del"); if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "本当に消す"; return; }
      try { localStorage.removeItem(KEY); } catch (e) {}
      editing = false; draw(); refreshMd();
    };
    if ($("mm-save")) $("mm-save").onclick = function () {
      var t = {}, bad = [];
      document.querySelectorAll(".mm-form input[data-s]").forEach(function (i) {
        var v = i.value.trim(); if (!v) return;
        if (num(v) == null) bad.push(i.dataset.s); else t[i.dataset.s] = num(v);
      });
      if (bad.length) { m.textContent = "数字（0〜150）でないところがあります: " + bad.join("・"); return; }
      var d = { v: 1, ver: $("mm-ver").value, date: $("mm-date").value.trim(), where: $("mm-where").value.trim(), t: t,
        other: $("mm-other").value.trim(), note: $("mm-note").value.trim(), open: $("mm-open").checked, at: new Date().toISOString() };
      if (!has(d)) { m.textContent = "数字かメモを1つ以上入れてください"; return; }
      try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { m.textContent = "保存できませんでした"; return; }
      editing = false; draw(); refreshMd();
      var mm = $("mm-msg"); if (mm) mm.textContent = "保存しました。AIに渡す説明書に入りました";
    };
  }

  var css = document.createElement("style");
  css.textContent = ".mm-bars{display:grid;grid-template-columns:auto 1fr 2.4em;gap:6px 10px;align-items:center;font-size:13px}" +
    ".mm-n{white-space:nowrap;font-weight:600}.mm-n small{color:var(--muted);font-weight:400;margin-left:3px}" +
    ".mm-m{position:relative;height:10px;background:var(--border);border-radius:999px;overflow:hidden}.mm-m i{display:block;height:100%;border-radius:999px}" +
    ".mm-m::before,.mm-m::after{content:'';position:absolute;top:0;bottom:0;width:1px;background:var(--muted);opacity:.55}.mm-m::before{left:28.57%}.mm-m::after{left:50%;background:var(--red);opacity:.8}" +
    ".mm-t{text-align:right;font-variant-numeric:tabular-nums}.mm-t.hi{color:var(--red)}" +
    ".mm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.mm-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}" +
    ".mm-form .row{display:flex;flex-wrap:wrap;gap:8px}";
  document.head.appendChild(css);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
  window.addEventListener("storage", function (e) { if (e.key === KEY && !editing) { draw(); refreshMd(); } });
})();
