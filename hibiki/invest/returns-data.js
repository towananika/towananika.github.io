// 実質の年収益率でくらべる（AI用のデータ。人は invest/ の「実質の年収益率でくらべる」と realestate.html の「お金として見ると」で見る）2026-12-11
// 本人の希望（2026-12-11）：「すべての投資は年収益率を表示して比較する」「名目でなく実質収益率」「はっきりできない所は目安として表示、わたしの情報をもとに判断すればいい」
//   「不動産を2つ持つと税金が変わる」「自分の所有する不動産は0とする（いまはチョンセ）」「生涯初も」
// 実質 ＝ 名目 − 税 − 手数料・費用 − 物価（RET_ASSUME.infl）。10年持つ前提の1年あたり。為替は0と置く（ドルの物は、ウォンで見るとさらに上下する）。
// 本人の前提：韓国に住む・持ち家0軒（チョンセ）・生涯初の購入にあたる・海外株の利益は年250万ウォンまで税0（こえた分22%）・コインの税は2029年から。
// 金額（持ち物・保証金・給料）はここに書かない（公開リポジトリ）。
// 数字を変えたら RET_UPDATED を直し、invest/index.html の ANS の「実質」も合わせる。
window.RET_UPDATED = "2026-12-11";
window.RET_ASSUME = {
  infl: 2.5,
  inflWhy: "韓国の物価 いま2.7%（2026年11月、国家データ処）・韓国銀行の目標2%の間",
  rate: 3.25, rateWhy: "韓国銀行の基準金利（2026-11-26に0.25上げて3.25%。今年3回目）",
  loan: 4.5, loanWhy: "住宅ローン金利の目安（基準金利3.25%＋上乗せ。わたしの見立て）"
};
// 1行：id, name, link, real（実質の真ん中。null＝式で出せない）, lo/hi（ありうる幅）, nom（名目）, cuts（[何, 年%]。引くもの）,
//       past（長い過去）, worst（最悪の年）, sell（すぐ売れるか）, mix（trust.js の情報源 [[id, 大きさ]]）, note, kind（"fin"=金融 / "home"=不動産）
window.RET = [
  { id: "deposit", kind: "fin", name: "預金・定期", link: "../money/choices.html#order",
    nom: 3.0, cuts: [["利子の税 15.4%", 0.5]], real: 0.0, lo: -0.5, hi: 0.5,
    past: "税と物価を引くと、長い目で 0〜1%", worst: "0%（元本は守られる）", sell: "すぐ",
    mix: [["price", 2], ["stat", 1]],
    note: "増やすためでなく守るための箱。3年以内のお金と生活費6か月。未来積立は国の上乗せと非課税で、これより上（満期まで続ける）。" },
  { id: "bond", kind: "fin", name: "債券ETF（BND）", link: "#portfolio",
    nom: 4.3, cuts: [["分配金の税 約15%", 0.6], ["ETFの経費", 0.03]], real: 1.2, lo: 0.0, hi: 2.5,
    past: "長期国債 実質 年約2.5%（16か国 1870〜2015、税の前）", worst: "−13%（2022年）", sell: "すぐ（ドル）",
    mix: [["price", 2], ["research", 1]],
    note: "名目はいまの利回り。株が下がる年に下がりにくいのが役目。" },
  { id: "sp500", kind: "fin", name: "S&P500（VOO）", link: "investors.html",
    nom: 5.0, cuts: [["配当の税（配当1.2%×15%）", 0.2], ["ETFの経費", 0.03], ["両替", 0.02], ["売る利益の税（年250万ウォンまで0）", 0]], real: 2.3, lo: 0.0, hi: 5.0,
    past: "米国株 1926年〜 実質 年約6.5%（税の前）", worst: "−37%（2008年）", sell: "すぐ（ドル）",
    mix: [["research", 2], ["price", 1], ["calc", 1]],
    note: "名目は「いまの株価の高さ（CAPE 約40）から出す10年の真ん中」。過去の平均より低いのは、いま値段が高いから。売る利益の税は、毎年12月に250万ウォンの枠を使い切れば、いまの額ならほぼ0。" },
  { id: "stocks", kind: "fin", name: "米国株 上位3社", link: "stocks.html",
    nom: 5.0, cuts: [["S&P500と同じ税・費用", 0.25]], real: 2.3, lo: -3.0, hi: 8.0,
    past: "1社ずつだと、S&P500より負ける株のほうが多い（真ん中は負け）", worst: "−50〜−70%（1社）", sell: "すぐ（ドル）",
    mix: [["calc", 1], ["consensus", 1]],
    note: "上回る根拠はないので、真ん中はS&P500と同じに置いた。幅だけ広い。" },
  { id: "btc", kind: "fin", name: "ビットコイン", link: "bitcoin.html",
    nom: null, cuts: [["取引の手数料（往復）", 0.1], ["税：2029年から、年250万ウォンをこえた利益に22%", null]], real: null, lo: null, hi: null,
    past: "10年で大きく上がったが、くり返す根拠がない", worst: "−77%（2022年）", sell: "すぐ（24時間）",
    mix: [["guess", 3], ["price", 1]],
    note: "会社の利益や家賃のような「中から生まれるお金」がないので、年率を式で出せない。確率（10年で上 65%）で見る。全体の5%まで。" },
  { id: "lev", kind: "fin", name: "レバレッジETF", link: "leverage.html",
    nom: null, cuts: [["経費 約0.9%", 0.9]], real: null, lo: null, hi: null, below: "sp500",
    past: "10年持った真ん中の人は、1倍より少ない", worst: "−90%前後", sell: "すぐ（ドル）",
    mix: [["research", 2], ["price", 1]],
    note: "持たない決まり。年率は1倍（S&P500）より低いと置く。" },

  // ── 不動産（首都圏のアパート）。本人はいま0軒・チョンセ。名目 ＝ 値上がり 3.5% ＋ 家賃が浮く・入る分 2.5% ─────────
  { id: "home1", kind: "home", name: "1軒目に住む（生涯初）", link: "realestate.html#money",
    nom: 6.0, cuts: [["保有税（財産税。1軒の特例）", 0.25], ["修理・長期修繕", 0.4], ["買う・売る費用（取得税1〜3%・仲介を10年でならす。生涯初は取得税が200万ウォンまで減る）", 0.3], ["譲渡税（1軒・2年住む・12億まで0）", 0]],
    real: 2.5, lo: 0.5, hi: 4.0,
    past: "ソウルのアパートの値段だけで 実質 年約2.5%（KB 1987〜2025 年6.17% − 物価 約3.6%）。研究では家は家賃こみで株と同じ 実質 年約7%、ブレは半分（16か国 1870〜2015）", worst: "−15〜−20%（1998年・2022年）", sell: "数か月",
    mix: [["stat", 2], ["calc", 2], ["forecast", 1], ["guess", 1]],
    note: "家賃が浮く分＝チョンセの値段÷家の値段（ソウル約5割・京畿約6〜7割）× 전월세전환율（ソウル4.7%）。値上がり3.5%は物価＋1%（新築不足で上、金利上げ・高齢化で下）。生涯初の取得税の減免は年0.03%ほどで小さい。大きいのはローンの枠（下の行）。" },
  { id: "home1loan", kind: "home", name: "1軒目に住む・半分ローン", link: "realestate.html#money",
    nom: 5.6, cuts: [["（自分のお金あたり）家の 5.05% − ローン 4.5%×半分、を自分の半分で割る", null]],
    real: 3.1, lo: -3.0, hi: 8.0,
    past: "2022年は値段−約2割 → 自分のお金は−約4割", worst: "−30〜−40%", sell: "数か月",
    mix: [["stat", 1], ["calc", 2], ["guess", 1]],
    note: "家の収益（費用を引いて名目 約5%）とローン金利（約4.5%）がほぼ同じなので、借りても増える分は小さく、ブレだけ2倍。生涯初は規制地域でもLTV 70%（ローンの上限6億ウォン）まで借りられる。金利が上がる年はマイナス側へ。" },
  { id: "rent1", kind: "home", name: "0軒から買って貸す（自分はチョンセ）", link: "realestate.html#money",
    nom: 6.0, cuts: [["空き・仲介・修理", 0.8], ["家賃の税", 0.2], ["保有税", 0.25], ["買う・売る費用", 0.3], ["譲渡税（住まないので0にならない。長く持つ控除は10年で20%）", 1.0]],
    real: 0.9, lo: -1.0, hi: 2.5,
    past: "—", worst: "−15〜−20%", sell: "数か月（借りている人がいる）",
    mix: [["stat", 1], ["calc", 2], ["guess", 1]],
    note: "1軒だけなので重課はないが、自分で住まないと譲渡税の非課税（12億まで）が使えない。ソウル全域は2025-10-15から規制地域で、買うと2年住む決まり・チョンセを入れて買う（ギャップ投資）は難しい。" },
  { id: "home2", kind: "home", name: "2軒目（規制地域）", link: "realestate.html#money",
    nom: 6.0, cuts: [["空き・仲介・修理", 0.8], ["家賃の税", 0.2], ["保有税（総合不動産税の控除が12億→9億、2軒の合計）", 0.5], ["取得税 8%＋仲介を10年でならす", 0.9], ["譲渡税の重課（基本＋20%p・長く持つ控除なし。2026-05-09に猶予が終了）", 1.8]],
    real: -0.7, lo: -2.5, hi: 0.5,
    past: "—", worst: "−15〜−20%", sell: "数か月",
    mix: [["stat", 2], ["calc", 2], ["guess", 1]],
    note: "同じ家でも、2軒目になるだけで税が年 約2.7%ぶん重くなり、実質はマイナス側。3軒目は取得税12%・譲渡税＋30%pで 実質 約−2%。引っ越しのための一時的な2軒（3年以内に前の家を売る）は例外。2027〜28年に重課をゆるめる案の報道があるが未確定。" }
];
// 根拠 [表示名, URL]
window.RET_SRC = [
  ["Jordà ほか 2019「すべての物の収益率 1870〜2015」（家 実質7.05%・株6.89%・国債2.5%・短期1.0%）", "https://www.nber.org/papers/w24112"],
  ["KB：ソウルのアパート 1987〜2025 年6.17%（韓国経済 2026-02）", "https://www.hankyung.com/article/2026021337946"],
  ["物価 2.7%（2026年11月）", "https://news.nate.com/view/20261202n13118"],
  ["韓国銀行 基準金利 3.25%（2026-11-26）", "https://www.fnnews.com/news/202611260931178752"],
  ["전월세전환율 ソウル4.7%（国土交通部の実取引、2026年5月）", "https://v.daum.net/v/20260725070654275"],
  ["多住宅の譲渡税の重課 猶予終了 2026-05-09", "https://www.tossbank.com/articles/transfertax-surcharge"],
  ["多住宅の取得税 8%・12%（2026年）", "https://propinfo.kr/chwideukse-yul-2026/"],
  ["生涯初の取得税の減免 200万ウォン・2028年末まで", "https://www.asiae.co.kr/article/2026010111292517317"]
];
// ── 表示（invest/index.html と realestate.html で共有）。drawRet(el, kind) … kind なし＝全部、"home"＝不動産だけ ──────────
(function () {
  var MIN = -3, MAX = 8;
  function pos(x) { return (Math.max(MIN, Math.min(MAX, x)) - MIN) / (MAX - MIN) * 100; }
  function f1(x) { return (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(1) + "%"; }
  function css() {
    if (document.getElementById("rt-css")) return;
    var s = document.createElement("style"); s.id = "rt-css";
    s.textContent =
      ".rt details{border-top:1px solid var(--border)} .rt details:first-child{border-top:0}" +
      ".rt summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:7.6em 1fr 3.6em;gap:8px;align-items:center;padding:8px 0}" +
      ".rt summary::-webkit-details-marker{display:none}" +
      ".rt summary b{font-size:13px;line-height:1.35} .rt summary em{font-style:normal;font-weight:800;font-size:14px;text-align:right;font-variant-numeric:tabular-nums}" +
      ".rt .tk{position:relative;height:22px;background:var(--bg);border-radius:6px}" +
      ".rt .tk .z{position:absolute;top:2px;bottom:2px;width:1px;background:var(--muted);opacity:.6}" +
      ".rt .tk .w{position:absolute;top:9px;height:4px;border-radius:2px;background:var(--border)}" +
      ".rt .tk .v{position:absolute;top:5px;height:12px;border-radius:4px}" +
      ".rt .tk .v.p{background:var(--sage)} .rt .tk .v.n{background:var(--red)}" +
      ".rt .tk .na{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--muted)}" +
      ".rt .ax{display:grid;grid-template-columns:7.6em 1fr 3.6em;gap:8px;font-size:11px;color:var(--muted)} .rt .ax span{position:relative;height:14px}" +
      ".rt .ax i{position:absolute;transform:translateX(-50%);font-style:normal}" +
      ".rt .in{font-size:13px;padding:0 0 10px;color:var(--muted)} .rt .in p{margin:4px 0}" +
      ".rt .eq{display:flex;flex-wrap:wrap;gap:4px 6px;color:var(--text)} .rt .eq span{background:var(--bg);border-radius:8px;padding:2px 8px}" +
      ".rt .in a{color:var(--wood);font-weight:700;text-decoration:none}";
    document.head.appendChild(s);
  }
  window.drawRet = function (el, kind) {
    css();
    var A = window.RET_ASSUME, L = window.RET.filter(function (r) { return !kind || r.kind === kind; });
    L = L.slice().sort(function (a, b) { return (b.real === null ? -99 : b.real) - (a.real === null ? -99 : a.real); });
    var ticks = [-2, 0, 2, 4, 6, 8].map(function (t) { return '<i style="left:' + pos(t) + '%">' + (t > 0 ? "+" : "") + t + '</i>'; }).join("");
    el.className = (el.className + " rt").trim();
    el.innerHTML = '<div class="ax"><span></span><span>' + ticks + '</span><span></span></div>' + L.map(function (r) {
      var tk;
      if (r.real === null) tk = '<div class="na">' + (r.below ? "1倍より低い" : "式で出せない") + '</div>';
      else {
        var z = pos(0), v = pos(r.real), a = Math.min(z, v), w = Math.max(Math.abs(v - z), 1.2);
        tk = '<div class="w" style="left:' + pos(r.lo) + '%;width:' + (pos(r.hi) - pos(r.lo)) + '%"></div><div class="v ' + (r.real >= 0 ? "p" : "n") + '" style="left:' + a + '%;width:' + w + '%"></div>';
      }
      var eq = r.nom === null ? '<span>名目は式で出せない</span>' :
        '<span>名目 ' + r.nom.toFixed(1) + '%</span>' + r.cuts.filter(function (c) { return c[1]; }).map(function (c) { return '<span>− ' + c[0] + ' ' + c[1] + '%</span>'; }).join("") +
        '<span>− 物価 ' + A.infl.toFixed(1) + '%</span>' + (r.real !== null ? '<span><b>＝ 実質 ' + f1(r.real) + '</b></span>' : "");
      var zero = r.cuts.filter(function (c) { return c[1] === 0 || c[1] === null; }).map(function (c) { return c[0]; });
      var t = window.trustOf ? window.trustOf(r.mix) : null;
      return '<details><summary><b>' + r.name + '</b><div class="tk">' + (r.real === null ? "" : '<div class="z" style="left:' + pos(0) + '%"></div>') + tk + '</div><em>' + (r.real === null ? "—" : f1(r.real)) + '</em></summary>' +
        '<div class="in"><div class="eq">' + eq + '</div>' + (zero.length ? '<p>' + zero.join("。") + '</p>' : "") +
        (r.real !== null ? '<p>ありうる幅：' + f1(r.lo) + ' 〜 ' + f1(r.hi) + '（10年の1年あたり）</p>' : "") +
        '<p>長い過去：' + r.past + '</p><p>最悪の年：' + r.worst + '・売るまで：' + r.sell + (t !== null && window.trustTag ? '　' + window.trustTag(t) : "") + '</p>' +
        '<p>' + r.note + '</p>' + (r.link && location.pathname.indexOf(r.link.split("#")[0]) < 0 ? '<p><a href="' + r.link + '">くわしく ›</a></p>' : "") + '</div></details>';
    }).join("");
  };
})();
