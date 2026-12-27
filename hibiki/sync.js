// とわなにか — 端末どうしで記録をそろえる（2026-10-09）
// 各ページの <head> で読む。合言葉は保存せず、SHA-256 にした id だけを端末に置く。
// hibiki- で始まる localStorage が変わったら、鍵ごとの時刻をつけてサーバーへ送る。
// ページを開いたとき・戻ってきたときに読み、サーバーのほうが新しければ入れて画面を読み直す。
(function () {
  // ── 全ページ共通の見え方（2026-10-11 ひびき：日本語をデフォルトに・PCでは大きく）
  var de = document.documentElement;
  de.lang = "ja"; de.setAttribute("translate", "no"); de.classList.add("notranslate");
  var gm = document.createElement("meta"); gm.name = "google"; gm.content = "notranslate"; document.head.appendChild(gm);
  var zs = document.createElement("style");
  // 2026-12-02 ひびき：スマホでも全体をひと回り大きく（文字・すき間・アイコンをまとめて1.12倍）
  zs.textContent = "@media (max-width:699px){body{zoom:1.12}}@media (min-width:700px){body{zoom:1.3}}@media (min-width:1200px){body{zoom:1.5}}";
  // スケルトン（読み込み中の灰色の骨組み、2026-12-11 ひびき「スケルトンスクリーン、適用してみ」）：どのページでも
  // <div class="hb-sk" role="status" aria-label="読み込み中"><i></i><i class="w8"></i><i class="k"></i></div> と書けば、読み込み中の形が出る。
  // i＝1行、.k＝カード、.w8 .w6 .w4＝幅80/60/40%。中身ができたら、その箱ごと置きかえる。動きを減らす設定なら光らせない
  zs.textContent += ".hb-sk{display:grid;gap:10px}.hb-sk i,#hb-load i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(128,120,104,.13) 30%,rgba(128,120,104,.24) 50%,rgba(128,120,104,.13) 70%);background-size:300% 100%;animation:hbsk 1.4s ease-in-out infinite}" +
    ".hb-sk .k{height:88px;border-radius:12px}.hb-sk .w8{width:80%}.hb-sk .w6{width:60%}.hb-sk .w4{width:40%}" +
    "@keyframes hbsk{from{background-position:100% 0}to{background-position:0 0}}@media (prefers-reduced-motion:reduce){.hb-sk i,#hb-load i{animation:none}}";
  // 2026-12-27 ひびき「人の健康にいいデザ、色」：動きを減らす設定の端末では動きを止め、画面の上のふちはページの地の色に合わせる（夜の暗い表示で上だけ明るく残さない）
  zs.textContent += "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}" +
    ":where(a:link,a:visited){color:var(--blue,#2a4a66)}@media (prefers-color-scheme:dark){:where(a:link,a:visited){color:var(--blue,#a3c3dc)}}"; // 色を決めていないリンクは、ブラウザの濃い青だと暗い表示で読めない
  document.head.appendChild(zs);
  function edge() { var t = document.querySelector('meta[name="theme-color"]'), bg = getComputedStyle(de).getPropertyValue("--bg").trim(); if (t && bg) t.content = bg; }
  document.addEventListener("DOMContentLoaded", edge);
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", edge); } catch (e) {}
  // ── マージ直後に、古い版と新しい版がまざって壊れて見えないように（2026-12-02 ひびき）
  // GitHub Pages はどのファイルもブラウザに10分キャッシュさせる（max-age=600）。そのため公開から10分ほどは、
  // 新しいページに古い sync.js（またはその逆）がまざることがある。公開のたびに全ファイルの Last-Modified が公開時刻になるので、
  // サーバーの時刻（キャッシュを通さずに聞く）と手元のファイルの時刻をくらべ、古いファイルは取り直す。
  // 中身が変わっていたときだけ「新しい版に更新しています」を出して読み直す。中身が同じなら何も出さない。
  (function () {
    if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.Promise) return;
    var page = location.href.split("#")[0], last = 0;
    function lm(r) { var v = r && r.ok && r.headers.get("last-modified"); return v ? Date.parse(v) || 0 : 0; }
    function files() {
      var a = [page], o = location.origin + "/";
      try {
        performance.getEntriesByType("resource").forEach(function (e) {
          var u = e.name;
          if (u.indexOf(o) === 0 && a.indexOf(u) < 0 && u.indexOf("hbv=") < 0 && /\.(js|css|json|md)(\?|$)/.test(u)) a.push(u);
        });
      } catch (e) {}
      return a.slice(0, 25);
    }
    // 手元のファイルが公開より古ければ取り直す（キャッシュも新しくなる）。中身が変わっていたら true
    function stale(u, L) {
      return fetch(u, { cache: "only-if-cached", mode: "same-origin" }).catch(function () { return null; }).then(function (r) {
        var have = r && r.ok;
        var t = have ? lm(r) : (u === page ? Date.parse(document.lastModified) || 0 : 0);
        if (!t || t + 1500 >= L) return false;
        return Promise.all([
          have ? r.text() : null,
          fetch(u, { cache: "reload" }).then(function (x) { return x.ok ? x.text() : null; })
        ]).then(function (x) { return x[1] != null && x[0] !== x[1]; });
      }).catch(function () { return false; });
    }
    function show(auto) {
      if (document.getElementById("hb-upd")) return;
      var d = document.createElement("div"); d.id = "hb-upd"; d.setAttribute("role", "status");
      var font = "font-family:-apple-system,BlinkMacSystemFont,'Hiragino Sans','Noto Sans JP',sans-serif;";
      d.style.cssText = auto
        ? "position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;text-align:center;background:var(--bg,#f6f3ec);color:var(--text,#24302a);" + font
        : "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483647;padding:12px 14px;border-radius:14px;text-align:center;background:var(--surface,#f9fbf7);color:var(--text,#24302a);border:1px solid var(--border,#d0dbce);box-shadow:0 4px 16px rgba(0,0,0,.18);font-size:14px;" + font;
      d.innerHTML = auto
        ? '<div><i style="display:inline-block;width:30px;height:30px;border-radius:50%;border:3px solid rgba(39,81,56,.25);border-top-color:#275138;animation:hbspin .9s linear infinite"></i>' +
          '<b style="display:block;margin-top:14px;font-size:17px">新しい版に更新しています</b><span style="display:block;margin-top:6px;font-size:14px;opacity:.75">数秒お待ちください</span></div>' +
          "<style>@keyframes hbspin{to{transform:rotate(360deg)}}</style>"
        : '新しい版がまだ届ききっていません。<button type="button" style="margin-left:6px;padding:6px 12px;border:0;border-radius:10px;background:#275138;color:#fff;font:inherit;cursor:pointer">再読み込み</button>';
      document.documentElement.appendChild(d);   // body の中だとログイン前は隠れるので html に直接つける
      var b = d.querySelector("button"); if (b) b.onclick = function () { location.reload(); };
    }
    function check() {
      last = Date.now();
      fetch(location.pathname + "?hbv=" + last, { method: "HEAD", cache: "no-store" }).then(lm).catch(function () { return 0; }).then(function (L) {
        if (!L) return;
        return Promise.all(files().map(function (u) { return stale(u, L); })).then(function (x) {
          if (x.indexOf(true) < 0) return;
          var k = "hb-upd" + location.pathname, done = null;
          try { done = sessionStorage.getItem(k); sessionStorage.setItem(k, String(L)); } catch (e) {}
          if (done === String(L)) return show(false);   // 1回読み直してもまだ古い → ボタンだけ出す（くり返さない）
          show(true); setTimeout(function () { location.reload(); }, 400);
        });
      });
    }
    function soon() { setTimeout(check, 300); }
    if (document.readyState === "complete") soon(); else window.addEventListener("load", soon);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && Date.now() - last > 60000) check();
    });
  })();
  var URL_ ="https://hibiki-sync.jaykim-can.workers.dev";
  var PREFIX = "hibiki-", IDK = "hb-sync-id", TK = "hb-sync-t", EXK = "hb-sync-exp", PK = "hb-key", PUBK = "hb-key-pub", WRAP = "hibiki-keywrap";
  var BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "");
  // ── 「一番上へ」「ホーム」ボタン（2026-10-11 ひびき：下まで読んだあとに戻れるように）
  // 300px以上スクロールしたら右下に出る。入口ページでは「一番上へ」だけ。ログインしていない人には、ゲートの設定で見えない
  (function () {
    function mk() {
      var hub = location.pathname.replace(/index\.html$/, "") === BASE.replace(/^https?:\/\/[^/]+/, "");
      var css = document.createElement("style");
      css.textContent = "#hb-nav{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:8;display:flex;flex-direction:column;gap:8px;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .2s,transform .2s}" +
        "#hb-nav.on{opacity:1;transform:none;pointer-events:auto}" +
        "#hb-nav a,#hb-nav button{all:unset;box-sizing:border-box;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:var(--surface,#f9fbf7);color:var(--sage,#275138);border:1px solid var(--border,#d0dbce);box-shadow:0 2px 10px rgba(0,0,0,.15)}" +
        "#hb-nav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}";
      document.head.appendChild(css);
      var nav = document.createElement("div"); nav.id = "hb-nav";
      nav.innerHTML = (hub ? "" : '<a href="' + BASE + '" aria-label="ホームへ"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/></svg></a>') +
        '<button type="button" aria-label="一番上へ"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>';
      document.body.appendChild(nav);
      nav.querySelector("button").onclick = function () {
        var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      };
      function upd() { nav.className = (window.pageYOffset || document.documentElement.scrollTop) > 300 ? "on" : ""; }
      window.addEventListener("scroll", upd, { passive: true }); upd();
    }
    if (document.body) mk(); else document.addEventListener("DOMContentLoaded", mk);
  })();
  var DAYS = 7, DAY = 864e5;   // ログインは7日。開くたびに7日へ延びる（2026-10-09 ひびき）
  var ls; try { ls = window.localStorage; ls.getItem(IDK); } catch (e) { return; }
  var rawSet = ls.setItem.bind(ls);
  // 期限切れならログアウト。期限内なら今日から7日に延ばす
  if (ls.getItem(IDK)) {
    var exp = +ls.getItem(EXK) || 0;
    if (exp && exp < Date.now()) { ls.removeItem(IDK); ls.removeItem(EXK); ls.removeItem(PK); ls.removeItem(PUBK); }
    else rawSet(EXK, String(Date.now() + DAYS * DAY));
  }
  // ── ログインしていない人には中身を見せない（2026-10-09 ひびき：まずは全部非表示、出していいものは後で少しずつ）
  // ページで window.HB_PUBLIC = true にすると、そのページは誰でも見られる
  var googleAccess = null;
  // 読み込み中は、ページの形の灰色の骨組み（スケルトン）を出す（2026-12-11 ひびき「スケルトンスクリーン、適用してみ」）。
  // 0.3秒より長いときだけ出す（すぐ開くときはチラつかせない）。言葉は出さない。動きを減らす設定なら光らせない
  var HB_LOAD_CSS = "#hb-load{position:fixed;inset:0;display:none;pointer-events:none;overflow:hidden}html.hb-auth-slow:not(.hb-auth-done):not(.hb-google-owner):not(.hb-owner) #hb-load{display:block!important}" +
    "#hb-load .sk{max-width:480px;margin:0 auto;padding:24px 16px;display:grid;gap:12px}#hb-load .r{display:flex;gap:14px;align-items:center;margin-bottom:10px}#hb-load .c{flex:1;display:grid;gap:8px}" +
    "#hb-load .a{width:56px;height:56px;border-radius:14px;flex:none}#hb-load .h{height:26px;width:55%}#hb-load .s{width:80%}#hb-load .k{height:96px;border-radius:14px}#hb-load .t{width:35%;height:18px;margin-top:14px}html.hb-auth-slow #hb-load{visibility:visible!important}html.tw-snap #hb-load{display:none!important}";
  window.hbLoading = function () {
    if (document.getElementById("hb-load")) return;
    var css = document.createElement("style"); css.textContent = HB_LOAD_CSS; document.head.appendChild(css);
    var add = function () { var d = document.createElement("div"); d.id = "hb-load"; d.setAttribute("aria-hidden", "true"); d.innerHTML = '<div class="sk"><div class="r"><i class="a"></i><div class="c"><i class="h"></i><i class="s"></i></div></div><i class="k"></i><i class="k"></i><i class="t"></i><i class="k"></i><i class="k"></i></div>'; document.body.appendChild(d); };
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
    setTimeout(function () { document.documentElement.classList.add("hb-auth-slow"); }, 300);
    // 読み込み中は、このページの本物の形・色の骨組みを出す（/skeleton.js。2026-12-11 remitech「ロードするUIにあわせて」「UIをできる限りにせて」）。
    // 前に開いたときに覚えた形（データで作る部分まで）があればそれを、なければ、いま隠しているページの中身からその場で作る。
    // 写真は灰色の箱にする（ログイン前の人に見せない）。覚えるのは本人のページが見えているときだけ（ログインの入口の画面は覚えない）
    var de2 = document.documentElement, has = function (c) { return de2.classList.contains(c); }, mine = function () { return has("hb-google-owner") || has("hb-owner"); };
    var sk = document.createElement("script"); sk.src = "/skeleton.js?v=2";
    sk.onload = function () { window.TwSkel && TwSkel.auto({ key: location.pathname + location.search, imgs: false, ready: function () { return mine() || has("hb-auth-done"); }, canRecord: mine, live: function () { return !mine(); } }); };
    document.head.appendChild(sk);
    // 確認中は「ログインを確認しています」などの言葉を出さない。5秒たっても答えがなければログインの入口を出す
    setTimeout(function () { document.documentElement.classList.add("hb-auth-done"); }, 5000);
  };
  if (!window.HB_PUBLIC) {
    window.hbLoading();
    var st = document.createElement("style");
    // 中身は「見えない」だけにして形は残す（読み込み中の骨組みを本物の形で作るため。2026-12-11）。ログインの入口は、確かめ終わってから上にかぶせる
    st.textContent = "html:not(.hb-google-owner) body>*{visibility:hidden!important}html:not(.hb-google-owner) body{overflow:hidden!important}html:not(.hb-google-owner) body>#hb-gate{display:none!important}" +
      "html.hb-auth-done:not(.hb-google-owner) body>#hb-gate{display:grid!important;visibility:visible!important;position:fixed;inset:0;z-index:2147483001;background:#eef3ec;overflow:auto}html.hb-google-owner body>#hb-gate{display:none!important}" +
      "#hb-gate{min-height:100vh;place-items:center;padding:24px 16px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Hiragino Sans','Noto Sans JP',sans-serif;color:#3f4b44}" +
      "#hb-gate b{display:block;font-size:22px;color:#24302a;margin-bottom:6px}#hb-gate a{display:inline-block;margin-top:18px;padding:12px 28px;border-radius:14px;background:#275138;color:#fff;text-decoration:none;font-weight:600}" +
      "@media (prefers-color-scheme: dark){#hb-gate b{color:#dfe7e0}html.hb-auth-done:not(.hb-google-owner) body>#hb-gate{background:#161c19}}";
    document.head.appendChild(st);
    document.addEventListener("DOMContentLoaded", function () {
      var g = document.createElement("div"); g.id = "hb-gate";
      g.innerHTML = '<div><b>とわなにか</b><span id="hb-gate-status">本人のGoogleアカウントでログインしてください。</span><br><a href="' + BASE + 'sync/google.html">Googleでログイン</a></div>';
      document.body.appendChild(g);
    });
    googleAccess = new Promise(function (resolve) {
      window.hbRegisterGoogleAccess = resolve;
      var script = document.createElement("script");
      script.type = "module"; script.src = BASE + "security/unified-access.mjs";
      script.onerror = function () { resolve(null); document.documentElement.classList.add("hb-auth-done"); var status = document.getElementById("hb-gate-status"); if (status) status.textContent = "ログインを確認できませんでした。再読み込みしてください。"; };
      document.head.appendChild(script);
    });
  }

  function getT() { try { return JSON.parse(ls.getItem(TK)) || {}; } catch (e) { return {}; } }
  function setT(t) { try { rawSet(TK, JSON.stringify(t)); } catch (e) {} }
  function id() { return ls.getItem(IDK); }
  function mine() { var a = []; for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k && k.indexOf(PREFIX) === 0) a.push(k); } return a; }

  // ページの save() はそのまま。書いた時刻だけ横で覚えて、少しまとめて送る
  var timer = null;
  try {
    Storage.prototype.setItem = (function (orig) {
      return function (k, v) {
        orig.call(this, k, v);
        if (this === ls && String(k).indexOf(PREFIX) === 0) { var t = getT(); t[k] = Date.now(); setT(t); later(); }
      };
    })(Storage.prototype.setItem);
  } catch (e) {}
  function later() { if (!id()) return; clearTimeout(timer); timer = setTimeout(push, 800); }

  function push() {
    if (!id()) return Promise.resolve(null);
    var t = getT(), keys = {};
    mine().forEach(function (k) { keys[k] = { v: ls.getItem(k), t: t[k] || 0 }; });
    return fetch(URL_ + "/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: id(), keys: keys }) })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  // サーバーの新しいほうを入れる。変わったら true
  function take(remote) {
    var t = getT(), changed = false;
    Object.keys(remote || {}).forEach(function (k) {
      if (k.indexOf(PREFIX) !== 0) return;
      var e = remote[k];
      if (!t[k] || e.t > t[k]) { if (ls.getItem(k) !== e.v) { rawSet(k, e.v); changed = true; } t[k] = e.t; }
    });
    setT(t); return changed;
  }
  function pull() {
    if (!id()) return Promise.resolve(null);
    return fetch(URL_ + "/pull?id=" + id()).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function sync(reload) {
    return pull().then(function (d) {
      if (!d) return { ok: false };
      var changed = take(d.keys);
      return push().then(function () {
        if (changed && reload) location.reload();
        return { ok: true, changed: changed };
      });
    });
  }
  function hash(s) {
    var b = new TextEncoder().encode("hibiki-sync:" + s);
    return crypto.subtle.digest("SHA-256", b).then(function (h) {
      return Array.prototype.map.call(new Uint8Array(h), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    });
  }

  // ── 個人ページの鍵（2026-10-09）
  // ログインした端末だけが持つ秘密鍵で、private/*.json（公開鍵で暗号にしたもの）を読む。
  // 秘密鍵は合言葉から作った鍵で包んで記録といっしょに同期し、どの端末でも同じ鍵になる。
  var S = crypto.subtle, enc = new TextEncoder(), dec = new TextDecoder();
  function b64(buf) { var s = "", a = new Uint8Array(buf); for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
  function unb64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function wrapKey(phrase) {
    return S.importKey("raw", enc.encode(phrase), "PBKDF2", false, ["deriveKey"]).then(function (k) {
      return S.deriveKey({ name: "PBKDF2", salt: enc.encode("hibiki-key-v1"), iterations: 200000, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    });
  }
  function setupKey(phrase, h) {
    return wrapKey(phrase).then(function (wk) {
      var w = ls.getItem(WRAP);
      if (w) {
        var o = JSON.parse(w);
        return S.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, wk, unb64(o.ct)).then(function (pt) {
          var jwk = JSON.parse(dec.decode(pt)); rawSet(PK, JSON.stringify(jwk));
          return publish(h, jwk);
        });
      }
      return S.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]).then(function (kp) {
        return S.exportKey("jwk", kp.privateKey);
      }).then(function (jwk) {
        var iv = crypto.getRandomValues(new Uint8Array(12));
        return S.encrypt({ name: "AES-GCM", iv: iv }, wk, enc.encode(JSON.stringify(jwk))).then(function (ct) {
          ls.setItem(WRAP, JSON.stringify({ iv: b64(iv), ct: b64(ct) }));   // 包んだ鍵は同期される
          rawSet(PK, JSON.stringify(jwk));
          return publish(h, jwk);
        });
      });
    }).catch(function () { return null; });
  }
  function publish(h, jwk) {
    return fetch(URL_ + "/owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: h, pub: { x: jwk.x, y: jwk.y } }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { var ok = !!(d && d.pub); if (ok) rawSet(PUBK, "1"); return ok; })
      .catch(function () { return false; });
  }
  function openBox(name) {
    var jwk; try { jwk = JSON.parse(ls.getItem(PK)); } catch (e) {}
    if (!id() || !jwk) return Promise.resolve(null);
    return fetch(BASE + "private/" + name + ".json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (box) {
      if (!box) return null;
      return Promise.all([
        S.importKey("jwk", jwk, { name: "ECDH", namedCurve: "P-256" }, false, ["deriveKey"]),
        S.importKey("jwk", box.epk, { name: "ECDH", namedCurve: "P-256" }, false, [])
      ]).then(function (k) {
        return S.deriveKey({ name: "ECDH", public: k[1] }, k[0], { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      }).then(function (ak) {
        return S.decrypt({ name: "AES-GCM", iv: unb64(box.iv) }, ak, unb64(box.ct));
      }).then(function (pt) { return JSON.parse(dec.decode(pt)); });
    }).catch(function () { return null; });
  }

  window.HibikiSync = {
    on: function () { return !!id(); },
    // 合言葉でログイン。クラウドに記録があればそれを入れ、なければこの端末の記録を上げる
    connect: function (phrase) {
      return hash(phrase).then(function (h) {
        return fetch(URL_ + "/pull?id=" + h).then(function (r) { return r.status === 429 ? { blocked: true } : r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (d) {
          if (!d) return { ok: false };
          if (d.blocked) return { ok: false, blocked: true };
          rawSet(IDK, h); rawSet(EXK, String(Date.now() + DAYS * DAY));
          var has = d.keys && Object.keys(d.keys).length;
          var from = has ? "cloud" : "here";
          if (has) { setT({}); take(d.keys); }
          else { var t = {}, now = Date.now(); mine().forEach(function (k) { t[k] = now; }); setT(t); }
          return setupKey(phrase, h).then(push).then(function () { return { ok: true, from: from }; });
        });
      });
    },
    disconnect: function () { try { ls.removeItem(IDK); ls.removeItem(EXK); ls.removeItem(PK); ls.removeItem(PUBK); } catch (e) {} },
    open: function (name) {
      if (!googleAccess) return openBox(name);
      return googleAccess.then(function (access) {
        return access ? access.open(name, openBox) : null;
      });
    },
    hasKey: function () { return !!ls.getItem(PK); },
    until: function () { return +ls.getItem(EXK) || 0; },
    sync: sync,
    ping: function () { return fetch(URL_ + "/").then(function (r) { return r.ok; }).catch(function () { return false; }); }
  };

  if (id()) {
    // 公開鍵がまだサーバーに届いていなければ、開いたときに届け直す
    try { var kj = JSON.parse(ls.getItem(PK)); if (kj && !ls.getItem(PUBK)) publish(id(), kj); } catch (e) {}
    sync(true);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") sync(true); });
  }
})();
