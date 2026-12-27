// お金の3つの表（会計の形）：貸借対照表・損益計算書・お金の流れ（キャッシュフロー）。
// 3つのページの h1 の下に置く：<script src="fs.js" data-k="bs|pl|cf"></script>
(function () {
  var s = document.currentScript, k = s.getAttribute("data-k"), base = s.src.replace(/fs\.js.*$/, "");
  var L = [["bs", "① 貸借対照表", "いま持っているもの", base + "assets.html"],
           ["pl", "② 損益計算書", "1か月の所得と費用", base + "budget.html"],
           ["cf", "③ お金の流れ", "利益を積立・投資へ", base + "../invest/salary.html"]];
  var st = document.createElement("style");
  st.textContent = ".fsn{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:4px 0 6px}" +
    ".fsn a{display:block;text-decoration:none;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:8px 6px;text-align:center;line-height:1.35}" +
    ".fsn a b{display:block;font-size:13px}.fsn a small{display:block;font-size:13px;color:var(--muted)}" +
    ".fsn a.on{background:var(--sage);border-color:var(--sage);color:var(--surface,#fff)}.fsn a.on small{color:var(--surface,#fff);opacity:.9}" +
    ".fsr{font-size:13px;color:var(--muted);margin:0 0 14px}";
  document.head.appendChild(st);
  var nav = document.createElement("nav"); nav.className = "fsn"; nav.setAttribute("aria-label", "お金の3つの表");
  nav.innerHTML = L.map(function (x) { return '<a href="' + x[3] + '"' + (x[0] === k ? ' class="on" aria-current="page"' : "") + "><b>" + x[1] + "</b><small>" + x[2] + "</small></a>"; }).join("");
  var p = document.createElement("p"); p.className = "fsr";
  p.textContent = "②の利益（所得−費用）を③で積立・投資にまわすと、①の純資産（資本）が増える。";
  s.parentNode.insertBefore(nav, s); s.parentNode.insertBefore(p, s);
})();
