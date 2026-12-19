// Claude に全部渡す（2026-12-19 ひびき「このaiではどの非公開でもアクセスできるようにしたい」「モバイルでもアクセスできるべき」）
// ログインした端末（スマホでも）で押すと、①暗号の記録 private/*.json を開いた中身 ②この端末の hibiki- の記録 をまとめて1つの JSON にする。
// 「ファイルで保存」→ Claude のプロジェクトのチャットに添付すると、Claude が非公開の共有フォルダ hibiki/private/ に写す。
// 中身はこの端末の中だけで作る。どこにも送らない。カギ（hibiki-keywrap など）は入れない。
// 暗号の記録を足したら NAMES にも足す（名前だけ。公開してよい）。
(function () {
  var NAMES = ["about", "academic-record", "allergy", "balance", "budget-additions", "dream-life", "dreams", "feelings", "home",
    "housing-loan-20261028", "housing", "intimacy", "money", "notes-20261124", "parking-tickets-20261027", "personal-notes",
    "plan", "priority", "reflection-20261128", "salary", "timeline", "vehicle", "wishlist-20261027"];
  var SKIP = /key|token|secret|pass|wrap/i;
  var last = null;

  function $(id) { return document.getElementById(id); }
  function say(t, err) { var m = $("ex-msg"); m.textContent = t; m.className = "msg" + (err ? " err" : ""); }
  function day() { var d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 10); }

  function local() {
    var out = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!k || k.indexOf("hibiki-") !== 0 || SKIP.test(k)) continue;
      var v = localStorage.getItem(k);
      try { out[k] = JSON.parse(v); } catch (e) { out[k] = v; }
    }
    return out;
  }

  function build() {
    var S = window.HibikiSync;
    var opens = NAMES.map(function (n) {
      return (S && S.open ? Promise.resolve(S.open(n)).catch(function () { return null; }) : Promise.resolve(null)).then(function (v) { return [n, v]; });
    });
    return Promise.all(opens).then(function (pairs) {
      var sealed = {}, locked = [];
      pairs.forEach(function (p) { if (p[1] == null) locked.push(p[0]); else sealed[p[0]] = p[1]; });
      var loc = local();
      return {
        kind: "hibiki-all", v: 1, at: new Date().toISOString(),
        readme: "ひびきの非公開の記録をまとめたもの。Claude はこれを /mnt/project-files/hibiki/private/all-<日付>.json に置き、公開リポジトリには書かない。sealed＝暗号の記録を開いた中身、local＝この端末の hibiki- の記録、locked＝この端末では開けなかった暗号の記録。",
        sealed: sealed, locked: locked, local: loc
      };
    });
  }

  function copyText(t) {
    var done = function () { say("コピーしました（" + t.length.toLocaleString() + "文字）。Claude のチャットに貼ってください"); };
    var fail = function () { say("コピーできませんでした。「ファイルで保存」を使ってください", true); };
    var fb = function () { try { var a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); var r = document.execCommand("copy"); a.remove(); r ? done() : fail(); } catch (e) { fail(); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb();
  }

  function init() {
    if (!$("ex-make")) return;
    $("ex-make").onclick = function () {
      say("まとめています…");
      build().then(function (b) {
        last = JSON.stringify(b, null, 1);
        var n = Object.keys(b.sealed).length, m = Object.keys(b.local).length;
        $("ex-sum").textContent = "暗号の記録 " + n + " / " + NAMES.length + " 件・この端末の記録 " + m + " 件" + (b.locked.length ? "（開けなかった暗号の記録 " + b.locked.length + " 件：ログインを確かめてください）" : "");
        $("ex-out").hidden = false;
        say(n ? "できました。下のボタンで渡してください" : "暗号の記録が開けませんでした。合言葉でログインした端末で押してください", !n);
      }, function () { say("まとめられませんでした", true); });
    };
    $("ex-file").onclick = function () {
      if (!last) return;
      try {
        var url = URL.createObjectURL(new Blob([last], { type: "application/json" })), a = document.createElement("a");
        a.href = url; a.download = "hibiki-all-" + day() + ".json"; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
        say("保存しました。Claude のチャットにこのファイルを添付してください");
      } catch (e) { say("保存できませんでした。「コピー」を使ってください", true); }
    };
    $("ex-copy").onclick = function () { if (last) copyText(last); };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
