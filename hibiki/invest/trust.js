// 情報源の信頼度（AI用のデータ。人は invest/ の「いまの答え」の下の「信頼度のものさし」で見る）2026-12-11
// 投資のおすすめ・分析は、この信頼度で重みをつける（本人の希望 2026-12-11「分析の重みをそれにする」）。
// 信頼度（0.0〜10.0、0.1刻み＝101段階）＝ 3つの平均：
//   ①確かめられる（届け出・取引所の値段など、うそがつけない一次の記録 10／一次をまとめたもの 5／意見・予想 0）
//   ②当たった記録（研究で、その種類の情報がどれだけ当たる・正しいか 0〜10。記録がないものは 5）
//   ③話して得をしない（その話で売る物がない 10／宣伝・評判・関係先への気づかい 5／手数料・取引・購読でもうかる 0）
// 中の3つは 0〜10 の整数で決める（人の判断はそれより細かくできないため）。表示は小数第1位まで（investors-data.js の人の重みと同じ 10点満点）。
// 有名さは入れない。数字・出典を変えたら SRC_UPDATED を直す。
window.SRC_UPDATED = "2026-12-11";
window.SRC = [
  { id: "price", name: "市場の値段", ex: "取引所の株価・為替・金利・VIX・銀行の預金金利", parts: [10, 10, 10],
    why: "いまの値段は事実。だれかの意見ではない" },
  { id: "stat", name: "国の統計・中央銀行", ex: "韓国銀行・FRED・統計庁・不動産院・KB の相場", parts: [10, 9, 9],
    why: "公式の数字。あとで直されることがある" },
  { id: "filing", name: "公式の届け出・決算", ex: "DART・SEC（13F・決算）・会社のIR", parts: [10, 9, 8],
    why: "うそをつくと罰がある一次情報。IRの説明の部分は会社に都合よく書かれやすい" },
  { id: "own", name: "自分の記録と決まり", ex: "響資産・家計・お金の流れ・わたしのルール", parts: [10, 8, 10],
    why: "自分のことなので確かめられる。入れ忘れ・古い数字はありうる" },
  { id: "research", name: "長い研究", ex: "何十年のデータの論文（CAPE と10年の利回り・上がった年の割合など）", parts: [8, 7, 9],
    why: "くり返し確かめられているが、平均の話で、1年先は当てない" },
  { id: "industry", name: "業界の値段の調査", ex: "TrendForce（DRAMeXchange）のメモリ価格", parts: [8, 8, 8],
    why: "メモリ会社のもうけをいちばん左右する数字。取引所ではなく聞き取りの調査で、レポートは有料" },
  { id: "calc", name: "決まった式の計算", ex: "このサイトの計算（公開データ＋研究の式。予報円・点数など）", parts: [7, 5, 8],
    why: "式と数字は見られる。でも式そのものが当たるかは、まだ自分の記録が少ない（だから 5）" },
  { id: "consensus", name: "アナリストの来年の予想の平均", ex: "FnGuide・Finviz のコンセンサス（来年の利益）", parts: [5, 5, 4],
    why: "1社より平均のほうがまし。でも利益の予想は高めに出やすく、証券会社には会社との関係がある" },
  { id: "forecast", name: "国・研究所の予想", ex: "IMF・韓国銀行の見通し・研究院の住宅価格予想", parts: [4, 2, 7],
    why: "売る物はないが、景気の変わり目はほとんど当てない（IMF：153回の景気後退のうち5回）" },
  { id: "guess", name: "AI・自分の確率の見立て", ex: "「10年で上 65%」のような、式のない確率", parts: [2, 5, 5],
    why: "式がなく、確かめにくい。記録がまだないので 5。AIは相手に合わせやすい" },
  { id: "ltg", name: "アナリストの5年の成長予想", ex: "これから5年の利益の伸び（PEG の分母）", parts: [3, 1, 4],
    why: "平均で約2倍高すぎ（McKinsey：予想 年10〜12% → 実際 6%）。いちばん高い予想の株ほど、あとで負けやすい" },
  { id: "target", name: "1社の目標株価・投資判断", ex: "証券会社のレポートの目標株価・「買い」", parts: [3, 3, 2],
    why: "1年後に届いたのは38%、外れは平均45%。韓国の証券会社は「売り」が約0.1%しかない" },
  { id: "article", name: "予想をまとめた記事", ex: "CFD・FXの会社の「今後の見通し」（Mitrade など）", parts: [3, 3, 0],
    why: "中身は証券会社の数字の寄せ集め。書く会社は取引が増えるともうかる" },
  { id: "sns", name: "SNS・動画の予想", ex: "投資のインフルエンサー・掲示板", parts: [1, 1, 0],
    why: "約56%は、まねすると損する側。しかもフォロワーが多い（investors.html の研究）" }
];
// 根拠の研究 [表示名, URL]
window.SRC_STUDIES = [
  ["Bradshaw ほか 2013（目標株価 38%・外れ45%）", "https://ideas.repec.org/a/spr/reaccs/v18y2013i4d10.1007_s11142-012-9216-5.html"],
  ["McKinsey 2010（利益の予想は高すぎ）", "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/equity-analysts-still-too-bullish"],
  ["Bordalo ほか 2019（高い成長予想の株は負けやすい）", "https://www.nber.org/papers/w23863"],
  ["George & Hwang 2004（高値に近い株のほうが上がりやすい）", "https://typeset.io/pdf/the-52-week-high-and-momentum-investing-4u9j16d52p.pdf"],
  ["韓国の証券会社の「売り」0.1%（2025年上半期）", "https://www.dailian.co.kr/news/view/1527946/"],
  ["IMF 2018（景気後退の予想）", "https://www.imf.org/en/publications/wp/issues/2018/03/05/how-well-do-economists-forecast-recessions-45672"]
];
(function () {
  var by = {}; window.SRC.forEach(function (s) { by[s.id] = s; });
  function r1(x) { return Math.round(x * 10) / 10; }
  // 1つの情報源の信頼度
  window.srcW = function (id) { var p = by[id].parts; return r1((p[0] + p[1] + p[2]) / 3); };
  window.srcById = function (id) { return by[id]; };
  // いくつかの情報源の組み合わせ：[[id, 役割の大きさ], …] の重みつき平均
  window.trustOf = function (mix) {
    var t = 0, n = 0; (mix || []).forEach(function (m) { t += window.srcW(m[0]) * m[1]; n += m[1]; });
    return n ? r1(t / n) : null;
  };
  // 段階（investors.html と同じ：高 7.0〜・中 3.0〜6.9・低 〜2.9）
  window.trustLv = function (t) { return t >= 7 ? "hi" : t >= 3 ? "mid" : "lo"; };
  window.trustTag = function (t, label) {
    if (t === null || t === undefined) return "";
    return '<span class="tr tr-' + window.trustLv(t) + '">' + (label || "信頼") + " " + Number(t).toFixed(1) + "</span>";
  };
  // ものさしの表（HTML）。el に入れる
  window.drawSrcLadder = function (el) {
    var L = window.SRC.slice().sort(function (a, b) { return window.srcW(b.id) - window.srcW(a.id); });
    el.innerHTML = L.map(function (s) {
      var w = window.srcW(s.id), lv = window.trustLv(w);
      return '<details class="tl"><summary><b>' + s.name + '</b><span class="tb"><i class="tr-' + lv + '" style="width:' + w * 10 + '%"></i></span>' +
        '<em class="tr-t-' + lv + '">' + w.toFixed(1) + '</em></summary><small>' + s.ex + '</small><p>' + s.why +
        '<br><span class="tp">確かめられる ' + s.parts[0] + '・当たった記録 ' + s.parts[1] + '・話して得をしない ' + s.parts[2] + '</span></p></details>';
    }).join("");
  };
})();
