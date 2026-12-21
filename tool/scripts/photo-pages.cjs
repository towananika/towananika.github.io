#!/usr/bin/env node
// 証明写真メーカーのページを作る：photo/index.html（3か国語の切り替え）と、用途ごとのページ photo/<lang>/<slug>/index.html。
// 規格（SPECS）は photo/app.js から読む。実行：tool/ で `node scripts/photo-pages.cjs`（app.js や下の文を変えたら実行し直す）。
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "photo");
const SITE = "https://towananika.github.io/tool/photo/";
const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const SPECS = eval(app.match(/const SPECS = (\[[\s\S]*?\n\]);/)[1]);
const S = Object.fromEntries(SPECS.map((s) => [s.id, s]));
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---- 用途ごとのページ
const PAGES = [
  { lang:"ko", slug:"passport", kind:"kr_passport", name:"여권사진", h1:"여권사진 만들기 (3.5×4.5cm)",
    lead:"휴대폰으로 찍은 사진 한 장으로 대한민국 여권사진을. 머리 크기 3.2~3.6cm에 자동으로 맞추고 배경을 흰색으로 바꿉니다." },
  { lang:"ko", slug:"id-card", kind:"kr_passport", name:"주민등록증·운전면허 사진", h1:"주민등록증·운전면허 사진 만들기",
    lead:"주민등록증 재발급, 운전면허 갱신에 쓰는 3.5×4.5cm 증명사진을 집에서. 정부24·도로교통공단 온라인 신청용 파일도 저장할 수 있습니다." },
  { lang:"ko", slug:"resume", kind:"kr_half", name:"이력서 반명함 사진", h1:"이력서 반명함 사진 만들기 (3×4cm)",
    lead:"이력서·입사지원서·자격증 원서에 붙이는 3×4cm 반명함 사진. 용량 제한이 있는 온라인 원서용 파일도 바로 만듭니다." },
  { lang:"ja", slug:"passport", kind:"jp_passport", name:"パスポート写真", h1:"パスポート写真をスマホで作る（35×45mm）",
    lead:"スマホの写真1枚から、日本のパスポートの写真を。顔の大きさ（あご〜頭のてっぺん32〜36mm）に自動で合わせ、背景を白くします。" },
  { lang:"ja", slug:"mynumber", kind:"jp_passport", name:"マイナンバーカードの写真", h1:"マイナンバーカードの写真を作る（縦4.5×横3.5cm）",
    lead:"マイナンバーカードの申請・更新に使う写真を家で。スマホ申請用の1枚も、コンビニで印刷するL判シートも作れます。" },
  { lang:"ja", slug:"resume", kind:"jp_resume", name:"履歴書の写真", h1:"履歴書の写真をスマホで作る（30×40mm）",
    lead:"履歴書・エントリーシートの縦40×横30mmの写真を。コンビニのL判プリントで、1枚の用紙から何枚も切り出せます。" },
  { lang:"ja", slug:"license", kind:"jp_license", name:"運転免許の申請写真", h1:"運転免許の申請写真を作る（24×30mm）",
    lead:"運転免許の更新・申請に使う縦30×横24mmの写真を。背景はうすい青が初期値です（無地の白や灰色も選べます）。" },
  { lang:"en", slug:"us-passport", kind:"us_passport", name:"US passport photo", h1:"US passport photo maker (2×2 inches)",
    lead:"Make a 2×2 inch US passport or visa photo from one phone picture. Your head is sized to 1–1⅜ inches automatically and the background turned white." },
  { lang:"en", slug:"uk-passport", kind:"uk", name:"UK passport photo", h1:"UK passport photo maker (35×45 mm)",
    lead:"Make a 35×45 mm UK passport or visa photo at home, with the head sized to 29–34 mm and a plain light grey background." },
  { lang:"en", slug:"schengen-visa", kind:"schengen", name:"Schengen visa photo", h1:"Schengen visa photo maker (35×45 mm)",
    lead:"Make a 35×45 mm Schengen visa photo, with the head sized to 32–36 mm (70–80% of the photo) and a light background." },
  { lang:"en", slug:"canada-passport", kind:"ca", name:"Canadian passport photo", h1:"Canadian passport photo maker (50×70 mm)",
    lead:"Make a 50×70 mm Canadian passport photo with the head sized to 31–36 mm. Print the 4×6 sheet at any photo counter." },
  { lang:"en", slug:"australia-passport", kind:"au", name:"Australian passport photo", h1:"Australian passport photo maker (35×45 mm)",
    lead:"Make a 35×45 mm Australian passport photo with the head sized to 32–36 mm and a plain white background." },
  { lang:"en", slug:"india-visa", kind:"in", name:"India visa photo", h1:"India visa photo maker (2×2 inches)",
    lead:"Make a 2×2 inch (51×51 mm) photo for an Indian e-Visa or visa application, with a file size limit option for the online form." },
  { lang:"en", slug:"china-visa", kind:"cn_visa", name:"China visa photo", h1:"China visa photo maker (33×48 mm)",
    lead:"Make a 33×48 mm China visa photo with the head sized to 28–33 mm and a white background." },
];

const BG = { "#ffffff":{ ja:"白", ko:"흰색", en:"white" }, "#ececec":{ ja:"うすいグレー", ko:"연한 회색", en:"light grey" }, "#dde8f3":{ ja:"うすい青", ko:"연한 파랑", en:"light blue" } };
const L = {
  ja:{ home:"← 証明写真メーカー", title:(p) => p.name + "を作る（無料・写真を送らない） | 間合い", specH:"規格", faqH:"よくある質問", otherH:"ほかの用途",
    rows:["写真の大きさ", "頭の高さ（あご〜頭のてっぺん）", "背景", "保存される画素数（300dpi）"],
    faq:(p, s) => [
      ["写真はどこかに送られますか？", "いいえ。顔さがしも背景の白ぬりも、あなたの端末のブラウザの中だけで行います。顔を見つける部品を最初に一度読みこむだけで、写真そのものはどこにも送りません。"],
      [p.name + "の大きさは？", `縦${s.h}mm×横${s.w}mmで、あごから頭のてっぺん（髪をふくむ）までが${s.head[0]}〜${s.head[1]}mmです。このページは自動でこの範囲の真ん中に合わせ、範囲に入っているかを ✓ で表示します。`],
      ["コンビニで印刷するには？", "「L判の印刷用シート」を保存し、コンビニのマルチコピー機の写真プリント（L判）で、拡大・縮小せずに印刷します。1枚の用紙から同じ写真が何枚も切り出せます。"],
      ["ネット申請で容量の上限があるときは？", "保存の前に「容量の上限」を選ぶと、画質を自動で下げて、その大きさ以下のJPGで保存します。"],
      ["通らないことはありますか？", "大きさは公表されている規格に合わせますが、影・表情・メガネの反射・前髪などで受け付けられないことがあります。申請の前に、出す先の最新の案内で確かめてください。"]] },
  ko:{ home:"← 증명사진 만들기", title:(p) => p.name + " 만들기 (무료 · 사진 전송 없음) | 마아이", specH:"규격", faqH:"자주 묻는 질문", otherH:"다른 용도",
    rows:["사진 크기", "머리 높이 (턱~정수리)", "배경", "저장되는 픽셀 수 (300dpi)"],
    faq:(p, s) => [
      ["사진이 어딘가로 전송되나요?", "아니요. 얼굴 찾기와 배경 바꾸기는 모두 이 기기의 브라우저 안에서만 합니다. 얼굴 인식 부품을 처음 한 번 불러올 뿐, 사진 자체는 어디에도 보내지 않습니다."],
      [p.name + " 규격은?", `세로 ${s.h}mm × 가로 ${s.w}mm이고, 턱부터 정수리(머리카락 포함)까지 ${s.head[0]}~${s.head[1]}mm입니다. 이 페이지는 자동으로 이 범위의 가운데에 맞추고, 범위 안인지 ✓로 보여 줍니다.`],
      ["인화는 어떻게 하나요?", "'4×6인치 인화용 시트'를 저장해서 사진 인화 앱이나 사진관에서 4×6(10×15cm)으로, 확대·축소 없이 인화하세요. 한 장에서 같은 사진 여러 장을 잘라 쓸 수 있습니다."],
      ["온라인 신청에 용량 제한이 있으면?", "저장하기 전에 '용량 제한'을 고르면 화질을 자동으로 낮춰 그 크기 이하의 JPG로 저장합니다."],
      ["반려될 수도 있나요?", "크기는 공개된 규격에 맞추지만, 그림자·표정·안경 반사·앞머리 등으로 반려될 수 있습니다. 신청 전에 제출처의 최신 안내를 꼭 확인하세요."]] },
  en:{ home:"← ID photo maker", title:(p) => p.name + " maker — free, never uploaded | Maai", specH:"Requirements", faqH:"Questions", otherH:"Other photos",
    rows:["Photo size", "Head height (chin to top of head)", "Background", "Saved pixels (300 dpi)"],
    faq:(p, s) => [
      ["Is my photo uploaded anywhere?", "No. Face finding and background whitening run inside your browser on your device. Only the face-finding parts load once; the photo itself is never sent."],
      ["What size is a " + p.name + "?", `${s.w}×${s.h} mm, with ${s.head[0]}–${s.head[1]} mm from chin to the top of the head (hair included). This page centres your head in that range and shows a ✓ when it fits.`],
      ["How do I print it?", "Save the 4×6 inch print sheet and print it at actual size (no \"fit to page\") at a drugstore photo counter or online print service. Cut the copies apart."],
      ["The online form has a file size limit.", "Pick a size limit before saving and the JPG quality is lowered automatically to fit under it."],
      ["Can it still be rejected?", "The size follows the published rules, but shadows, expression, glare on glasses or hair over the eyes can still get a photo rejected. Check the latest official instructions before you apply."]] },
};

const [TOOL, FOOT] = fs.readFileSync(path.join(__dirname, "photo-tool.html"), "utf8").split("  <footer>");
function toolBlock() { return TOOL; }
const foot = () => "  <footer>" + FOOT;
function head({ lang, title, desc, url, alt }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${alt || ""}<meta property="og:site_name" content="間合い / Maai">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="/tool/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/tool/photo/app.css">
</head>
<body>
<main>
`;
}
const tail = (cfg) => `</main>
${cfg ? `<script>window.PHOTO_PAGE = ${JSON.stringify(cfg)};</script>\n` : ""}<script type="module" src="/tool/photo/app.js"></script>
</body>
</html>
`;

function useLinks(lang, except) {
  return PAGES.filter((p) => p.lang === lang && p !== except).map((p) => `<li><a href="/tool/photo/${p.lang}/${p.slug}/">${esc(p.h1)}</a></li>`).join("\n      ");
}

// 用途ページ
for (const p of PAGES) {
  const s = S[p.kind], t = L[p.lang];
  const url = SITE + p.lang + "/" + p.slug + "/";
  const px = Math.round(s.w / 25.4 * 300) + "×" + Math.round(s.h / 25.4 * 300) + " px";
  const faq = t.faq(p, s);
  const ld = { "@context":"https://schema.org", "@type":"FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } })) };
  let html = head({ lang:p.lang, title:t.title(p), desc:p.lead, url });
  html += `  <header><a href="/tool/photo/">${t.home}</a></header>
  <h1>${esc(p.h1)}</h1>
  <p class="lead">${esc(p.lead)}</p>
` + toolBlock().replace(/ data-t="(title|lead)"/g, "") + `
  <section class="card">
    <h2>${t.specH}：${esc(p.name)}</h2>
    <table class="spec-t">
      <tr><th>${t.rows[0]}</th><td>${s.w} × ${s.h} mm</td></tr>
      <tr><th>${t.rows[1]}</th><td>${s.head[0]}–${s.head[1]} mm</td></tr>
      <tr><th>${t.rows[2]}</th><td>${BG[s.bg][p.lang]}</td></tr>
      <tr><th>${t.rows[3]}</th><td>${px}</td></tr>
    </table>
  </section>

  <section class="card">
    <h2>${t.faqH}</h2>
    ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n    ")}
  </section>

  <section class="card">
    <h2>${t.otherH}</h2>
    <ul class="uses">
      ${useLinks(p.lang, p)}
    </ul>
  </section>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
`;
  html += foot() + tail({ lang:p.lang, kind:p.kind });
  const dir = path.join(ROOT, p.lang, p.slug);
  fs.mkdirSync(dir, { recursive:true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// メインページ（言語の切り替えあり）
{
  let html = head({ lang:"ja", title:"証明写真メーカー（パスポート・履歴書）— 写真を送らない・無料 | 間合い",
    desc:"スマホの写真から、パスポート・ビザ・マイナンバー・履歴書の証明写真を無料で。顔の大きさを規格に自動で合わせ、背景を白く、コンビニ印刷用のL判シートも。写真はどこにも送らず、ブラウザの中だけで処理します。",
    url:SITE });
  html += `  <header>
    <a href="../" data-t="home">← 間合い</a>
    <div class="langs"><button data-l="ko">한국어</button> <button data-l="ja">日本語</button> <button data-l="en">EN</button></div>
  </header>
  <h1 data-t="title">証明写真メーカー</h1>
  <p class="lead" data-t="lead">スマホの写真1枚から、パスポート・ビザ・履歴書の写真を。顔の大きさは規格に自動で合わせます。</p>
` + toolBlock() + `
  <section class="card">
    <h2 data-t="uses">用途ごとのページ</h2>
    <ul class="uses">
      ${["ja", "ko", "en"].map((l) => useLinks(l)).join("\n      ")}
    </ul>
  </section>
`;
  html += foot() + tail(null);
  fs.writeFileSync(path.join(ROOT, "index.html"), html);
}
console.log("pages:", PAGES.length + 1, PAGES.map((p) => SITE + p.lang + "/" + p.slug + "/").join("\n"));
