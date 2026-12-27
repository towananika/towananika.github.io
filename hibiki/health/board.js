// 健康ボード：1日1つの記録（hibiki-health-v1、日付ごと）。
// 昔の5つの習慣（sleep/walk/water/veg/enough の true/false）はそのまま残し、ボタンの答えから作る。
// 健康トップ（index）・くわしい記録（record）・14日の流れ（trend）の3ページで共通。無い部品は描かない。
// 機器が来たら、同じ日の記録に steps などの値を足せばボードと流れに出る。
var KEY = "hibiki-health-v1";
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
function ymd(dt) { return dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2); }
var data = load(), now = new Date(), today = ymd(now), sel = today, SHORT = document.body.dataset.short; // 健康トップは毎日使う3つだけ
(function () { var m = /[?&]d=(\d{4}-\d{2}-\d{2})(&|$)/.exec(location.search); if (m && m[1] <= today && !isNaN(new Date(m[1] + "T00:00"))) sel = m[1]; })();
function el(id) { return document.getElementById(id); }
var WD = "日月火水木金土";
if (el("date")) document.getElementById("date").textContent = (now.getMonth() + 1) + "月" + now.getDate() + "日";

var Q = [
  { k: "energy", t: "元気", eq: 1, o: [[1, "😫"], [2, "😕"], [3, "😐"], [4, "🙂"], [5, "😄"]] },
  { k: "sh", t: "寝た時間", eq: 4, o: [[5, "5時間以下"], [6, "6時間"], [7, "7時間"], [8, "8時間以上"]] },
  { k: "sq", t: "眠りの深さ", o: [["deep", "ぐっすり"], ["ok", "ふつう"], ["light", "浅い・何度も起きた"]] },
  { k: "dream", t: "夢", tog: 1, o: [[1, "夢を覚えている"]] },
  { k: "cups", t: "水（1杯＝200mL）", cups: 1 },
  { k: "st", t: "歩いた", eq: 4, o: [[3, "〜3千歩"], [5, "5千歩"], [7, "7千歩"], [10, "1万歩〜"]] },
  { k: "sym", t: "からだのサイン（いくつでも）", multi: 1, o: [["finger", "指先の痛み"], ["static", "静電気"], ["skin", "肌の乾燥"], ["eye", "目・のどの乾き"], ["head", "頭痛"], ["neck", "肩こり・目の疲れ"], ["tired", "だるい"], ["nose", "鼻・せき"], ["none", "とくになし"]] },
  { k: "hum", t: "職場・部屋の湿度", o: [[20, "〜20%"], [30, "30%前後"], [40, "40%以上"]] },
  { k: "food", t: "食事", tog: 1, o: [["veg", "野菜を食べた"], ["enough", "腹八分で止めた"]] }
];
var SYM = {}; Q[6].o.forEach(function (x) { SYM[x[0]] = x[1]; });
var DRY = ["finger", "static", "skin", "eye"];

// 睡眠メモ（sleep/）に寝た・起きた時刻があれば、寝た時間の答えがない日に使う
function sleepMemoH(k) {
  try {
    var r = ((JSON.parse(localStorage.getItem("hibiki-sleep-v1")) || {}).days || {})[k];
    if (!r || !r.bed || !r.wake) return null;
    var b = r.bed.split(":"), w = r.wake.split(":");
    var m = (+w[0] * 60 + +w[1]) - (+b[0] * 60 + +b[1]); if (m <= 0) m += 1440;
    return Math.round(m / 6) / 10;
  } catch (e) { return null; }
}
function day(k) {
  var d = Object.assign({}, data[k] || {});
  if (d.sh == null) { var h = sleepMemoH(k); if (h != null) { d.sh = h < 5.5 ? 5 : h < 6.5 ? 6 : h < 7.5 ? 7 : 8; d.shMemo = h; } }
  return d;
}
function syms(d) { return (d.sym || []).filter(function (s) { return s !== "none"; }); }
function score(d) {
  var w = 0, v = 0;
  function add(wt, x) { w += wt; v += wt * x; }
  if (d.energy) add(30, (d.energy - 1) / 4);
  if (d.sh || d.sq) {
    var a = d.sh ? { 5: .3, 6: .6, 7: .9, 8: 1 }[d.sh] : 1, b = d.sq ? { deep: 1, ok: .85, light: .6 }[d.sq] : 1;
    add(25, d.sh ? a * b : b);
  }
  if (d.cups != null) add(15, Math.min(d.cups / 8, 1));
  if (d.st) add(15, { 3: .3, 5: .6, 7: .9, 10: 1 }[d.st]);
  if (d.sym) add(15, Math.max(0, 1 - .25 * syms(d).length));
  return w ? Math.round(v / w * 100) : null;
}
function habits(k) { var t = data[k] || {}; return ["sleep", "walk", "water", "veg", "enough"].filter(function (h) { return t[h]; }).length; }
function lbl(k) { if (k === today) return "今日"; var d = new Date(k + "T00:00"); return (d.getMonth() + 1) + "/" + d.getDate() + "（" + WD[d.getDay()] + "）"; }

var air = null;
function tips(d) {
  var out = [], s = syms(d), dry = s.filter(function (x) { return DRY.indexOf(x) >= 0; });
  // 同じサインが7日のうち5日以上 → 受診の目安
  var last7 = [];
  for (var i = 0; i < 7; i++) { var x = new Date(sel + "T00:00"); x.setDate(x.getDate() - i); last7.push(syms(data[ymd(x)] || {})); }
  Object.keys(SYM).forEach(function (k) {
    var n = last7.filter(function (a) { return a.indexOf(k) >= 0; }).length;
    if (n >= 5 && k !== "none" && !out.length) out.push(["alert", SYM[k] + "が7日のうち" + n + "日", k === "finger" ? "割れて血が出る・赤くはれる・ズキズキするなら皮膚科へ。" : "続くときは病院で相談を。"]);
  });
  if (dry.length || d.hum === 20 || (air && air.h < 35))
    out.push(["", "乾燥対策", (dry.indexOf("finger") >= 0 ? "指先は寝る前にワセリンかハンドクリームを厚めに。" : "") + "机にぬれタオルか水を入れたコップ。" + (dry.indexOf("static") >= 0 ? "ドアノブの前に壁や木に手をつけると静電気がやわらぐ。" : "")]);
  if (d.sq === "light" || d.dream) out.push(["", "眠りが浅め", "寝室の湿度を40〜60%に、寝る1時間前は画面を暗く。夕方からはカフェインを控える。"]);
  if (d.cups != null && d.cups < 6) out.push(["", "水", "あと" + (8 - d.cups) + "杯（1杯200mL）。乾燥する日は少し多めに。"]);
  if (d.energy && d.energy <= 2) out.push(["", "元気が低い日", "今日は早く寝ることをいちばんに。"]);
  if (d.st === 3) out.push(["", "歩く", "昼休みに10分歩くだけでもちがう。"]);
  return out.slice(0, 3);
}

function renderBoard() {
  if (!el("bdArc")) return;
  var d = day(sel), sc = score(d), C = 2 * Math.PI * 38;
  var arc = document.getElementById("bdArc");
  arc.setAttribute("stroke-dasharray", C); arc.setAttribute("stroke-dashoffset", sc == null ? C : C * (1 - sc / 100));
  arc.setAttribute("stroke", sc != null && sc < 40 ? "var(--red)" : "var(--sage)");
  document.getElementById("bdScore").textContent = sc == null ? "—" : sc;
  document.getElementById("bdDay").textContent = lbl(sel) + "の調子";
  document.getElementById("bdWord").textContent = sc == null ? "まだ記録なし" : sc >= 80 ? "いい調子" : sc >= 60 ? "ふつう" : sc >= 40 ? "少しお疲れ" : "休もう";
  var s = syms(d);
  var T = [
    ["元気", d.energy ? Q[0].o[d.energy - 1][1] : "—"],
    ["睡眠", d.shMemo ? d.shMemo + "h" : d.sh ? (d.sh === 8 ? "8h+" : d.sh === 5 ? "≤5h" : d.sh + "h") : "—", d.sh && d.sh < 7],
    ["水", d.cups != null ? d.cups + "杯" : "—", d.cups != null && d.cups < 6],
    ["歩く", d.st ? (d.st === 10 ? "1万+" : d.st + "千") : "—", d.st === 3],
    ["サイン", d.sym ? (s.length ? s.length + "つ" : "なし") : "—", s.length > 0]
  ];
  if (el("bdTiles")) document.getElementById("bdTiles").innerHTML = T.map(function (t) { return '<div class="bd-t' + (t[2] ? " warn" : "") + '"><small>' + t[0] + '</small><b>' + t[1] + '</b></div>'; }).join("");
  var tp = tips(d); if (SHORT) tp = tp.slice(0, 1);
  document.getElementById("bdTips").innerHTML = sc == null ? '<li>下のボタンを押すと、ここに「いまの体」と気をつけることが出ます。</li>' :
    tp.map(function (t) { return '<li class="' + t[0] + '"><b>' + t[1] + '</b>' + t[2] + '</li>'; }).join("");
}

function renderInputs() {
  if (!el("inputs")) return;
  var d = data[sel] || {}, auto = day(sel);
  document.getElementById("inDay").textContent = lbl(sel) + "の記録（ボタンで）" + (sel !== today ? "　" : "");
  document.getElementById("count").innerHTML = "習慣 " + habits(sel) + " / 5" + (habits(sel) >= 3 ? "　合格" : "") + (sel !== today ? ' <a href="#" id="toToday" style="color:var(--sage)">今日へ</a>' : "");
  document.getElementById("inputs").innerHTML = Q.filter(function (q) { return !SHORT || ["energy", "sh", "cups"].indexOf(q.k) >= 0; }).map(function (q) {
    var body;
    if (q.cups) {
      var c = d.cups || 0, cv = "";
      for (var i = 0; i < 8; i++) cv += '<i class="' + (i < c ? "f" : "") + '"></i>';
      body = '<div class="cups"><button data-cup="-1" aria-label="1杯へらす">−</button><span class="cv">' + cv + '</span><b>' + c + '杯 ' + (c * 0.2).toFixed(1) + 'L</b><button data-cup="1" aria-label="1杯ふやす">＋</button></div>';
    } else {
      body = '<div class="ch' + (q.eq ? " eq" + (q.eq === 4 ? " eq4" : "") : "") + '">' + q.o.map(function (o) {
        var on = q.multi ? (d.sym || []).indexOf(o[0]) >= 0 : q.k === "food" ? !!d[o[0]] : q.tog ? !!d[q.k] : d[q.k] === o[0];
        return '<button data-k="' + q.k + '" data-v="' + o[0] + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '>' + o[1] + '</button>';
      }).join("") + '</div>';
      if (q.k === "sh" && d.sh == null && auto.shMemo) body += '<p class="hint">睡眠メモから ' + auto.shMemo + '時間 を使っています</p>';
    }
    return '<div class="q"><span>' + q.t + '</span>' + body + '</div>';
  }).join("");
}

function trendRows() {
  if (!el("trend")) return;
  var days = [];
  for (var i = 13; i >= 0; i--) { var x = new Date(now); x.setDate(now.getDate() - i); days.push(ymd(x)); }
  var R = [
    ["調子", "", function (d) { return score(d); }, 100],
    ["元気", "", function (d) { return d.energy; }, 5],
    ["睡眠", "", function (d) { return d.shMemo || d.sh; }, 9],
    ["水", "wat", function (d) { return d.cups; }, 8],
    ["歩く", "", function (d) { return d.st; }, 10],
    ["サイン", "sym", function (d) { return d.sym ? syms(d).length : null; }, 4]
  ];
  var html = R.map(function (r) {
    return '<div class="tr-r ' + r[1] + '"><span>' + r[0] + '</span>' + days.map(function (k) {
      var v = r[2](day(k)), no = v == null;
      return '<div class="tr-c' + (no ? " no" : "") + (k === sel ? " sel" : "") + '" data-day="' + k + '" title="' + lbl(k) + " " + r[0] + "：" + (no ? "記録なし" : v) + '"><u style="height:' + (no ? 2 : Math.max(3, Math.min(1, v / r[3]) * 28)) + 'px"></u></div>';
    }).join("") + '</div>';
  }).join("");
  html += '<div class="tr-r ax"><span></span>' + days.map(function (k) { var x = new Date(k + "T00:00"); return '<span class="' + (k === sel ? "sel" : "") + '" data-day="' + k + '">' + (k === today ? "今" : x.getDate()) + '</span>'; }).join("") + '</div>';
  document.getElementById("trend").innerHTML = html;
  var d = day(sel), sc = score(d), s = syms(d);
  document.getElementById("trDay").textContent = lbl(sel) + "：" + (sc == null ? "記録なし" : "調子 " + sc + (d.energy ? "・元気 " + d.energy + "/5" : "") + (s.length ? "・" + s.map(function (x) { return SYM[x]; }).join("、") : ""));

  el("trEdit").href = "record.html" + (sel === today ? "" : "?d=" + sel); el("trEdit").firstChild.textContent = lbl(sel) + "の記録を直す";

  // つながり（全部の記録から）
  var all = Object.keys(data).map(day), ins = [];
  function avg(a) { return a.reduce(function (p, c) { return p + c; }, 0) / a.length; }
  var e7 = all.filter(function (d) { return d.energy && d.sh >= 7; }).map(function (d) { return d.energy; }),
      e6 = all.filter(function (d) { return d.energy && d.sh && d.sh < 7; }).map(function (d) { return d.energy; });
  if (e7.length >= 3 && e6.length >= 3) { var df = avg(e7) - avg(e6); ins.push("7時間以上寝た日の元気は、短い日より平均 " + (df >= 0 ? "+" : "") + df.toFixed(1) + "（" + (e7.length + e6.length) + "日分）"); }
  var dl = all.filter(function (d) { return d.sym && d.hum === 20; }).map(function (d) { return syms(d).length; }),
      dh = all.filter(function (d) { return d.sym && d.hum >= 30; }).map(function (d) { return syms(d).length; });
  if (dl.length >= 3 && dh.length >= 3) ins.push("湿度20%以下の日のサインは平均 " + avg(dl).toFixed(1) + "つ、30%以上の日は " + avg(dh).toFixed(1) + "つ");
  document.getElementById("insight").textContent = ins.length ? ins.join("。") + "。" : "記録が1〜2週間たまると、睡眠と元気、湿度とからだのサインのつながりがここに出ます。";
}

// 健康トップの一覧：項目ごとに、いまの1つだけ
function renderList() {
  if (!el("health-pages")) return;
  var d = data[today] || {}, m = 0, i, x, dd, n14 = 0, sum = 0, v;
  Q.forEach(function (q) { if (["energy", "sh", "cups"].indexOf(q.k) < 0 && (q.k === "food" ? d.veg || d.enough : q.multi ? (d.sym || []).length : d[q.k])) m++; });
  el("fRecord").textContent = "ほかも記録する" + (m ? "（" + m + "つ記録ずみ）" : "");
  for (i = 0; i < 14; i++) { x = new Date(now); x.setDate(x.getDate() - i); v = score(day(ymd(x))); if (v != null) { n14++; sum += v; } }
  el("fTrend").textContent = n14 ? "平均の調子 " + Math.round(sum / n14) + "（" + n14 + "日）" : "まだ記録なし";
  var W = {}; try { W = JSON.parse(localStorage.getItem("hibiki-workout-v1")) || {}; } catch (e) {}
  var mon = new Date(now); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
  el("fEx").textContent = "筋トレ 今週" + (W.log || []).filter(function (e) { return e.date >= ymd(mon); }).length + "回";
  el("fFood").textContent = d.veg || d.enough ? "今日 " + [d.veg && "野菜", d.enough && "腹八分"].filter(Boolean).join("・") : "野菜と腹八分";
  dd = day(today); el("fSleep").textContent = dd.sh ? "昨夜 " + (dd.shMemo ? dd.shMemo + "時間" : dd.sh === 8 ? "8時間以上" : dd.sh === 5 ? "5時間以下" : dd.sh + "時間") : "目安は7〜9時間";
}
function render() { renderBoard(); renderInputs(); trendRows(); renderList(); }
// 別のページで記録して「戻る」で帰った時に、古い写しで上書きしない
window.addEventListener("pageshow", function (e) { if (e.persisted) { data = load(); render(); } });

if (el("inputs")) document.getElementById("inputs").addEventListener("click", function (e) {
  var b = e.target.closest("button"); if (!b) return;
  var t = data[sel] || (data[sel] = {});
  if (b.dataset.cup) t.cups = Math.max(0, Math.min(12, (t.cups || 0) + +b.dataset.cup));
  else {
    var k = b.dataset.k, v = b.dataset.v, num = /^\d+$/.test(v) ? +v : v;
    if (k === "sym") {
      var s = t.sym || [];
      if (v === "none") s = s.indexOf("none") >= 0 ? [] : ["none"];
      else { s = s.filter(function (x) { return x !== "none"; }); s = s.indexOf(v) >= 0 ? s.filter(function (x) { return x !== v; }) : s.concat(v); }
      t.sym = s;
    } else if (k === "food") t[v] = !t[v];
    else if (k === "dream") t.dream = !t.dream;
    else t[k] = t[k] === num ? undefined : num;
  }
  var dd = day(sel);
  t.sleep = !!(dd.sh >= 7); t.walk = !!(t.st >= 7); t.water = !!(t.cups >= 7);
  save(data); render();
});
document.addEventListener("click", function (e) {
  var c = e.target.closest("[data-day]"), a = e.target.closest("#toToday");
  if (a) { e.preventDefault(); sel = today; render(); return; }
  if (c) { sel = c.dataset.day; render(); }
});

// 外の空気。上の天気（weather.js）が読んだ値を使う。場所の名前は公開のコードに書かない
document.addEventListener("hibiki-weather", function (e) {
  var w = e.detail; if (typeof w.t !== "number" || typeof w.h !== "number") return;
  air = { h: Math.round(w.h), t: Math.round(w.t) };
  if (el("bdAir")) document.getElementById("bdAir").textContent = "外 " + air.t + "℃・湿度 " + air.h + "%（" + w.name + "・いま）" + (air.h < 35 ? "　乾燥" : "");
  renderBoard();
});
render();
