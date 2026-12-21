// ---- 規格（mm）。head = あご〜頭のてっぺん（髪をふくむ）。top = 上のふちから頭のてっぺんまで。
const SPECS = [
  { id:"kr_passport", w:35, h:45, head:[32,36], top:4, bg:"#ffffff",
    n:{ ko:"대한민국 여권·주민등록증·운전면허 (3.5×4.5cm)", ja:"韓国のパスポート・住民登録証・運転免許 (3.5×4.5cm)", en:"Korea passport / ID / driver's license (3.5×4.5 cm)" } },
  { id:"kr_half", w:30, h:40, head:[25,30], top:4, bg:"#ffffff",
    n:{ ko:"반명함판 이력서 사진 (3×4cm)", ja:"韓国の履歴書（반명함 3×4cm）", en:"Korea resume photo (3×4 cm)" } },
  { id:"jp_passport", w:35, h:45, head:[32,36], top:4, bg:"#ffffff",
    n:{ ko:"일본 여권·마이넘버 카드 (3.5×4.5cm)", ja:"日本のパスポート・マイナンバーカード (35×45mm)", en:"Japan passport / My Number card (35×45 mm)" } },
  { id:"jp_resume", w:30, h:40, head:[25,30], top:4, bg:"#ffffff",
    n:{ ko:"일본 이력서 (3×4cm)", ja:"履歴書・エントリーシート (30×40mm)", en:"Japan resume (30×40 mm)" } },
  { id:"jp_license", w:24, h:30, head:[19,23], top:3, bg:"#dde8f3",
    n:{ ko:"일본 운전면허 신청 (2.4×3cm)", ja:"運転免許の申請 (24×30mm)", en:"Japan driver's license application (24×30 mm)" } },
  { id:"us_passport", w:51, h:51, head:[25,35], top:7, bg:"#ffffff",
    n:{ ko:"미국 여권·비자 (2×2인치)", ja:"アメリカのパスポート・ビザ (2×2インチ)", en:"US passport / visa (2×2 in)" } },
  { id:"cn_visa", w:33, h:48, head:[28,33], top:4, bg:"#ffffff",
    n:{ ko:"중국 비자·여권 (33×48mm)", ja:"中国のビザ・パスポート (33×48mm)", en:"China visa / passport (33×48 mm)" } },
  { id:"schengen", w:35, h:45, head:[32,36], top:4, bg:"#ececec",
    n:{ ko:"유럽 셍겐 비자 (35×45mm)", ja:"ヨーロッパ（シェンゲン）ビザ (35×45mm)", en:"Schengen visa (35×45 mm)" } },
  { id:"uk", w:35, h:45, head:[29,34], top:5, bg:"#ececec",
    n:{ ko:"영국 여권·비자 (35×45mm)", ja:"イギリスのパスポート・ビザ (35×45mm)", en:"UK passport / visa (35×45 mm)" } },
  { id:"ca", w:50, h:70, head:[31,36], top:14, bg:"#ffffff",
    n:{ ko:"캐나다 여권 (50×70mm)", ja:"カナダのパスポート (50×70mm)", en:"Canada passport (50×70 mm)" } },
  { id:"au", w:35, h:45, head:[32,36], top:4, bg:"#ffffff",
    n:{ ko:"호주 여권 (35×45mm)", ja:"オーストラリアのパスポート (35×45mm)", en:"Australia passport (35×45 mm)" } },
  { id:"in", w:51, h:51, head:[25,35], top:7, bg:"#ffffff",
    n:{ ko:"인도 비자 (2×2인치)", ja:"インドのビザ (2×2インチ)", en:"India visa (2×2 in)" } },
];
const DPI = 300, PPM = DPI / 25.4;
const SHEETS = { L:{ w:89, h:127, n:"L" }, R4:{ w:102, h:152, n:"4x6in" } };

const T = {
  ja:{ kb:"容量の上限（ネット申請用）", kbNone:"なし", rewardQ:"印刷用シートは、短い広告を見たあとで保存できます。1枚の保存はいつでも広告なしです。", rewardYes:"広告を見て保存", rewardNo:"やめる", rewardSkip:"広告を閉じたので、シートは保存しませんでした。1枚の保存は広告なしでできます。", uses:"用途ごとのページ", home:"← 間合い", title:"証明写真メーカー", lead:"スマホの写真1枚から、パスポート・ビザ・履歴書の写真を。顔の大きさは規格に自動で合わせます。",
    safe:"🔒 写真はどこにも送りません。顔さがしも背景の白ぬりも、この端末のブラウザの中だけで行います。登録なし・無料。",
    kind:"何の写真？", drop:"ここに写真を置くか、タップして選ぶ（正面・明るい場所・肩まで写った写真）",
    spec:"大きさ {w}×{h}mm ・ 頭の高さ {a}〜{b}mm", loading:"顔をさがす部品を読みこみ中…（最初の1回だけ）", finding:"顔をさがしています…",
    found:"できました。点線の間に頭とあごが入っているか見てください。", noface:"顔が見つかりませんでした。正面を向いた、明るい写真でもう一度ためしてください。",
    many:"顔が{n}つ見つかりました。いちばん大きい顔を使っています。", badfile:"この写真は読めませんでした。", libfail:"部品を読みこめませんでした。通信を確かめて、ページを開き直してください。",
    head:"頭の高さ（あご〜頭のてっぺん）", zoom:"大きさ", tilt:"かたむき", bg:"背景", bgWhite:"白", bgGrey:"うすいグレー", bgBlue:"うすい青", bgOrig:"元のまま",
    drag:"写真をドラッグすると位置を動かせます。点線の間に頭とあごが入れば規格どおりです。", reset:"自動の位置にもどす",
    inRange:"{v}mm ✓ 規格内（{a}〜{b}mm）", outRange:"{v}mm ✗ 規格は {a}〜{b}mm",
    dl1:"写真1枚を保存（JPG）", dlL:"L判の印刷用シート", dl4:"4×6インチの印刷用シート",
    sheetNote:"印刷は「原寸（100%）」で。用紙に合わせて拡大・縮小すると大きさが変わります。コンビニのL判プリントにそのまま使えます。",
    saved:"保存しました（{n}）", ad:"広告",
    tipsH:"通りやすい写真のコツ", tip1:"明るい窓に向かって立つ（顔に影を作らない）。", tip2:"カメラは目の高さ・1.5mほど離れて。自撮りより人に撮ってもらうほうが顔がゆがまない。",
    tip3:"口を閉じて正面。前髪で眉や目をかくさない。メガネは反射に注意（国によっては外す）。", tip4:"背景は無地の壁がいちばんきれい。白ぬりは髪のまわりが少しぼやけることがあります。",
    disclaimer:"大きさは各国の公表されている規格をもとにした目安です。申請の前に、出す先の最新の案内で確かめてください。",
    foot:"しくみ：顔と人物の切り分けは MediaPipe（Apache-2.0）。部品は最初に一度だけ読みこみ、写真そのものは送りません。", toImg:"HEIC→JPG・圧縮はこちら" },
  ko:{ kb:"용량 제한 (온라인 신청용)", kbNone:"없음", rewardQ:"인화용 시트는 짧은 광고를 본 뒤 저장할 수 있습니다. 1장 저장은 언제나 광고 없이 됩니다.", rewardYes:"광고 보고 저장", rewardNo:"그만두기", rewardSkip:"광고를 닫아서 시트는 저장하지 않았습니다. 1장 저장은 광고 없이 됩니다.", uses:"용도별 페이지", home:"← 마아이", title:"증명사진 만들기", lead:"휴대폰 사진 한 장으로 여권·비자·이력서 사진을. 얼굴 크기는 규격에 자동으로 맞춥니다.",
    safe:"🔒 사진을 어디에도 보내지 않습니다. 얼굴 찾기와 배경 바꾸기 모두 이 기기의 브라우저 안에서만 합니다. 가입 없음 · 무료.",
    kind:"어떤 사진?", drop:"여기에 사진을 놓거나 눌러서 선택 (정면 · 밝은 곳 · 어깨까지 나온 사진)",
    spec:"크기 {w}×{h}mm · 머리 높이 {a}~{b}mm", loading:"얼굴 인식 부품을 불러오는 중… (처음 한 번만)", finding:"얼굴을 찾는 중…",
    found:"완성했습니다. 점선 사이에 머리와 턱이 들어가는지 확인하세요.", noface:"얼굴을 찾지 못했습니다. 정면을 본 밝은 사진으로 다시 해 보세요.",
    many:"얼굴이 {n}개 보입니다. 가장 큰 얼굴을 씁니다.", badfile:"이 사진을 읽을 수 없습니다.", libfail:"부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 페이지를 다시 여세요.",
    head:"머리 높이 (턱~정수리)", zoom:"크기", tilt:"기울기", bg:"배경", bgWhite:"흰색", bgGrey:"연한 회색", bgBlue:"연한 파랑", bgOrig:"원본 그대로",
    drag:"사진을 끌어서 위치를 옮길 수 있습니다. 점선 사이에 머리와 턱이 들어가면 규격에 맞습니다.", reset:"자동 위치로 되돌리기",
    inRange:"{v}mm ✓ 규격 안 ({a}~{b}mm)", outRange:"{v}mm ✗ 규격은 {a}~{b}mm",
    dl1:"사진 1장 저장 (JPG)", dlL:"L판 인화용 시트", dl4:"4×6인치 인화용 시트 (4×6 = 10×15cm)",
    sheetNote:"인쇄는 '실제 크기 (100%)'로. 용지에 맞춰 확대·축소하면 크기가 달라집니다. 사진관·인화 앱의 4×6(4R) 인화에 그대로 쓸 수 있습니다.",
    saved:"저장했습니다 ({n})", ad:"광고",
    tipsH:"통과하기 쉬운 사진 요령", tip1:"밝은 창을 마주 보고 서세요 (얼굴에 그림자가 지지 않게).", tip2:"카메라는 눈높이, 1.5m쯤 떨어져서. 셀카보다 남이 찍어 주는 편이 얼굴이 덜 왜곡됩니다.",
    tip3:"입을 다물고 정면. 앞머리로 눈썹과 눈을 가리지 않기. 안경은 반사에 주의 (나라에 따라 벗어야 함).", tip4:"무늬 없는 벽 앞이 가장 깔끔합니다. 배경 바꾸기는 머리카락 주변이 조금 흐려질 수 있습니다.",
    disclaimer:"크기는 각 나라가 공개한 규격을 바탕으로 한 기준입니다. 신청 전에 제출처의 최신 안내를 꼭 확인하세요.",
    foot:"구조: 얼굴·인물 분리는 MediaPipe (Apache-2.0). 부품은 처음 한 번만 불러오고, 사진 자체는 보내지 않습니다.", toImg:"HEIC→JPG · 압축은 여기" },
  en:{ kb:"File size limit (for online forms)", kbNone:"None", rewardQ:"The print sheet saves after a short ad. Saving a single photo is always ad-free.", rewardYes:"Watch ad and save", rewardNo:"Cancel", rewardSkip:"The ad was closed, so the sheet was not saved. A single photo saves without ads.", uses:"Pages by use", home:"← Maai", title:"Passport & ID photo maker", lead:"Turn one phone photo into a passport, visa or resume photo. The head size is fitted to the rules automatically.",
    safe:"🔒 Your photo is never uploaded. Face finding and background whitening run inside this browser on your device. No sign-up, free.",
    kind:"Which photo?", drop:"Drop a photo here or tap to choose (facing the camera, good light, shoulders visible)",
    spec:"Size {w}×{h} mm · head {a}–{b} mm", loading:"Loading the face finder… (first time only)", finding:"Finding your face…",
    found:"Done. Check that your head top and chin sit between the dotted lines.", noface:"No face found. Try a brighter photo facing the camera.",
    many:"{n} faces found. Using the largest one.", badfile:"Could not read this photo.", libfail:"Could not load the face finder. Check your connection and reload the page.",
    head:"Head height (chin to top of head)", zoom:"Size", tilt:"Tilt", bg:"Background", bgWhite:"White", bgGrey:"Light grey", bgBlue:"Light blue", bgOrig:"Keep original",
    drag:"Drag the photo to move it. If your head top and chin sit between the dotted lines, it meets the rule.", reset:"Back to automatic position",
    inRange:"{v} mm ✓ within rule ({a}–{b} mm)", outRange:"{v} mm ✗ rule is {a}–{b} mm",
    dl1:"Save single photo (JPG)", dlL:"Print sheet 3.5×5 in (L)", dl4:"Print sheet 4×6 in",
    sheetNote:"Print at actual size (100%). \"Fit to page\" changes the size. The 4×6 sheet works with any drugstore or online photo print.",
    saved:"Saved ({n})", ad:"Ad",
    tipsH:"Tips for a photo that passes", tip1:"Face a bright window so there are no shadows on your face.", tip2:"Camera at eye level, about 1.5 m away. Having someone else take it distorts the face less than a selfie.",
    tip3:"Mouth closed, look straight ahead. Keep hair off your eyebrows and eyes. Watch for glare on glasses (some countries ban them).", tip4:"A plain wall gives the cleanest result. Whitening can blur the edge of the hair a little.",
    disclaimer:"Sizes are guides based on each country's published rules. Check the latest official instructions before you apply.",
    foot:"How: face and person detection by MediaPipe (Apache-2.0). Its parts load once; your photo itself is never sent.", toImg:"HEIC→JPG & compress" }
};

// ---- 広告：AdSense の番号が入るまで枠は出さない（ADS.client が空なら何もしない）
// reward: true にすると、印刷用シートの保存を「短い広告を見たら保存」にする（AdSense の広告配置 API。使えるときだけ）
const ADS = { client:"", slot:"", reward:false };
const PAGE = window.PHOTO_PAGE || {};   // 用途ページ: { lang, kind }

const KEY = "pace-lang";
let lang = PAGE.lang || localStorage.getItem(KEY);
if (!T[lang]) {
  lang = "en";
  for (const l of (navigator.languages || [navigator.language || ""])) { const c = (l || "").slice(0, 2).toLowerCase(); if (T[c]) { lang = c; break; } }
}
const t = (k, v) => { let s = T[lang][k] ?? T.ja[k] ?? k; for (const p in v) s = s.replace("{" + p + "}", v[p]); return s; };
const $ = (id) => document.getElementById(id);
const kindSel = $("kind"), msg = $("msg");
let spec = null;

function say(k, v, err) { msg.textContent = k ? t(k, v) : ""; msg.className = "msg" + (err ? " err" : ""); }
function fillKinds() {
  const cur = kindSel.value || PAGE.kind || localStorage.getItem("photo-kind") || ({ ko:"kr_passport", ja:"jp_passport", en:"us_passport" })[lang];
  kindSel.innerHTML = "";
  for (const s of SPECS) { const o = document.createElement("option"); o.value = s.id; o.textContent = s.n[lang]; kindSel.appendChild(o); }
  kindSel.value = SPECS.some((s) => s.id === cur) ? cur : SPECS[0].id;
  setSpec();
}
function setSpec() {
  spec = SPECS.find((s) => s.id === kindSel.value);
  if (!PAGE.kind) localStorage.setItem("photo-kind", spec.id);
  $("specText").textContent = t("spec", { w:spec.w, h:spec.h, a:spec.head[0], b:spec.head[1] });
  $("bg").value = spec.bg;
  if (work) autoFit();
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.getAttribute("data-t")); });
  document.querySelectorAll(".langs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
  fillKinds();
  if (work) draw();
}
document.querySelectorAll(".langs button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.l; localStorage.setItem(KEY, lang); applyLang(); }));
kindSel.addEventListener("change", setSpec);

// ---- MediaPipe（はじめて写真を選んだときだけ読みこむ）
const MP = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21";
const MODELS = "https://storage.googleapis.com/mediapipe-models/";
let mpReady = null;
function loadMP() {
  if (!mpReady) mpReady = (async () => {
    const v = await import(MP + "/vision_bundle.mjs");
    const files = await v.FilesetResolver.forVisionTasks(MP + "/wasm");
    const mk = async (cls, opts) => {
      try { return await cls.createFromOptions(files, { ...opts, baseOptions: { ...opts.baseOptions, delegate: "GPU" } }); }
      catch (e) { return await cls.createFromOptions(files, { ...opts, baseOptions: { ...opts.baseOptions, delegate: "CPU" } }); }
    };
    const lm = await mk(v.FaceLandmarker, { baseOptions: { modelAssetPath: MODELS + "face_landmarker/face_landmarker/float16/1/face_landmarker.task" }, runningMode: "IMAGE", numFaces: 4 });
    const seg = await mk(v.ImageSegmenter, { baseOptions: { modelAssetPath: MODELS + "image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite" }, runningMode: "IMAGE", outputConfidenceMasks: true, outputCategoryMask: false });
    return { lm, seg };
  })().catch((e) => { mpReady = null; throw e; });
  return mpReady;
}

// ---- 写真の読みこみ
let work = null;     // 作業用の canvas（長い辺 2000px まで）
let cut = null;      // 人物だけを残した canvas（背景は透明）
let face = null;     // { fc:[x,y], a:角度, headPx, mid:[x,y] }
let st = null;       // { rot, s, cx, cy }  出力の中心に来る元画像の点と倍率
let base = null;     // 自動で決めた st

async function readFile(f) {
  let blob = f;
  if (/\.hei[cf]$/i.test(f.name) || /hei[cf]/i.test(f.type)) {
    if (!window.heic2any) await new Promise((ok, ng) => { const s = document.createElement("script"); s.src = new URL("../lib/heic2any.min.js", import.meta.url).href; s.onload = ok; s.onerror = ng; document.head.appendChild(s); });
    blob = await window.heic2any({ blob: f, toType: "image/jpeg", quality: 0.95 });
    if (Array.isArray(blob)) blob = blob[0];
  }
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = url; });
    const k = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally { URL.revokeObjectURL(url); }
}

async function handle(f) {
  if (!f) return;
  let c;
  try { c = await readFile(f); } catch (e) { say("badfile", null, true); return; }
  say("loading");
  let mp;
  try { mp = await loadMP(); } catch (e) { console.error(e); say("libfail", null, true); return; }
  say("finding");
  await new Promise((r) => setTimeout(r, 30));
  work = c; cut = null; face = null;
  const res = mp.lm.detect(c);
  const faces = res.faceLandmarks || [];
  // 人物の切り分け（confidence mask）
  let mask = null, mw = 0, mh = 0;
  mp.seg.segment(c, (r) => {
    const ms = r.confidenceMasks || [];
    if (ms.length) { const m = ms[ms.length - 1]; mw = m.width; mh = m.height; mask = m.getAsFloat32Array().slice(); }
  });
  if (!faces.length) {
    face = null; buildCut(mask, mw, mh, null); manualFit(); show(); say("noface", null, true); return;
  }
  const W = c.width, H = c.height;
  const P = (f, i) => [f[i].x * W, f[i].y * H];
  let best = faces[0], bw = 0;
  for (const f of faces) { const w = Math.abs(f[454].x - f[234].x); if (w > bw) { bw = w; best = f; } }
  const L = P(best, 234), R = P(best, 454), chin = P(best, 152), brow = P(best, 10);
  const eL = P(best, 33), eR = P(best, 263);
  const a = Math.atan2(eR[1] - eL[1], eR[0] - eL[0]);
  const down = [-Math.sin(a), Math.cos(a)], across = [Math.cos(a), Math.sin(a)];
  const fc = [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2];
  const dot = (p, d) => (p[0] - fc[0]) * d[0] + (p[1] - fc[1]) * d[1];
  const uC = dot(chin, down), uB = dot(brow, down);
  const faceW = Math.hypot(R[0] - L[0], R[1] - L[1]);
  // 人物マスクの person 側をそろえる（顔の中心が低ければ反転）
  if (mask) {
    const at = (x, y) => mask[Math.min(mh - 1, Math.max(0, Math.round(y * mh / H))) * mw + Math.min(mw - 1, Math.max(0, Math.round(x * mw / W)))];
    if (at(fc[0], fc[1]) < 0.5) for (let i = 0; i < mask.length; i++) mask[i] = 1 - mask[i];
  }
  // 頭のてっぺん：顔の中心から上へ、人物マスクがとぎれるところ
  const fallbackTop = uC - (uC - uB) / 0.78;
  let uT = fallbackTop;
  if (mask) {
    const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : mask[Math.floor(y * mh / H) * mw + Math.floor(x * mw / W)];
    let last = 0;
    const gap = (uC - uB) * 0.12;
    for (let tt = 0; tt < H; tt += 1) {
      let hit = false;
      for (let k = -4; k <= 4 && !hit; k++) {
        const o = k / 4 * faceW * 0.3;
        const x = fc[0] - down[0] * tt + across[0] * o, y = fc[1] - down[1] * tt + across[1] * o;
        if (at(x, y) > 0.5) hit = true;
      }
      if (hit) last = tt; else if (tt - last > gap) break;
    }
    const uSeg = -last;
    const hSeg = uC - uSeg, hFace = uC - uB;
    if (hSeg > hFace * 1.12 && hSeg < hFace * 1.75) uT = uSeg;
  }
  face = { fc, a, down, across, headPx: uC - uT, mid: [fc[0] + down[0] * (uT + uC) / 2, fc[1] + down[1] * (uT + uC) / 2] };
  buildCut(mask, mw, mh, face);
  autoFit();
  show();
  say(faces.length > 1 ? "many" : "found", { n: faces.length });
}

function buildCut(mask, mw, mh) {
  if (!mask) { cut = null; return; }
  const W = work.width, H = work.height;
  const m = document.createElement("canvas"); m.width = mw; m.height = mh;
  const mc = m.getContext("2d"), id = mc.createImageData(mw, mh);
  for (let i = 0; i < mask.length; i++) {
    const v = Math.min(1, Math.max(0, (mask[i] - 0.35) / 0.3));
    id.data[i * 4 + 3] = Math.round(v * 255);
  }
  mc.putImageData(id, 0, 0);
  cut = document.createElement("canvas"); cut.width = W; cut.height = H;
  const cc = cut.getContext("2d");
  cc.drawImage(work, 0, 0);
  cc.globalCompositeOperation = "destination-in";
  cc.filter = "blur(" + Math.max(1, W / 1000).toFixed(1) + "px)";
  cc.imageSmoothingQuality = "high";
  cc.drawImage(m, 0, 0, W, H);
  cc.filter = "none"; cc.globalCompositeOperation = "source-over";
}

// ---- 位置合わせ
function outSize() { return [Math.round(spec.w * PPM), Math.round(spec.h * PPM)]; }
function autoFit() {
  if (!face) return manualFit();
  const [OW, OH] = outSize();
  const headMm = (spec.head[0] + spec.head[1]) / 2;
  const s = headMm * PPM / face.headPx;
  const ymid = (spec.top + headMm / 2) * PPM;
  const d = (ymid - OH / 2) / s;
  // 出力の中心に来る元画像の点 = mid - down * d
  base = { rot: -face.a, s, cx: face.mid[0] - face.down[0] * d, cy: face.mid[1] - face.down[1] * d };
  st = { ...base };
  $("zoom").value = 0; $("tilt").value = 0;
  draw();
}
function manualFit() {
  const [OW, OH] = outSize();
  const s = Math.max(OW / work.width, OH / work.height);
  base = { rot: 0, s, cx: work.width / 2, cy: work.height / 2 };
  st = { ...base };
  $("zoom").value = 0; $("tilt").value = 0;
  draw();
}
function render(ctx, OW, OH, x0 = 0, y0 = 0) {
  const bg = $("bg").value;
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, OW, OH); ctx.clip();
  ctx.fillStyle = bg || "#ffffff"; ctx.fillRect(x0, y0, OW, OH);
  ctx.translate(x0 + OW / 2, y0 + OH / 2);
  ctx.rotate(st.rot); ctx.scale(st.s, st.s); ctx.translate(-st.cx, -st.cy);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bg && cut ? cut : work, 0, 0);
  ctx.restore();
}
function headMmNow() { return face ? face.headPx * st.s / PPM : null; }
function draw() {
  if (!work || !st) return;
  const [OW, OH] = outSize();
  const out = $("out"), ov = $("ov");
  out.width = OW; out.height = OH; ov.width = OW; ov.height = OH;
  render(out.getContext("2d"), OW, OH);
  // 目安の線（保存には入らない）
  const g = ov.getContext("2d");
  g.clearRect(0, 0, OW, OH);
  g.setLineDash([8, 6]); g.lineWidth = 2; g.strokeStyle = "rgba(91,125,138,.9)";
  const yTop = spec.top * PPM, [a, b] = spec.head;
  const line = (y) => { g.beginPath(); g.moveTo(0, y); g.lineTo(OW, y); g.stroke(); };
  line(yTop); line(yTop + a * PPM); line(yTop + b * PPM);
  g.strokeStyle = "rgba(91,125,138,.45)"; g.beginPath(); g.moveTo(OW / 2, 0); g.lineTo(OW / 2, OH); g.stroke();
  const m = $("meter"), v = headMmNow();
  if (v == null) { m.textContent = "—"; m.className = "meter"; }
  else {
    const ok = v >= a - 0.05 && v <= b + 0.05;
    m.textContent = t(ok ? "inRange" : "outRange", { v: v.toFixed(1), a, b });
    m.className = "meter " + (ok ? "ok" : "ng");
  }
}
function show() { $("edit").hidden = false; showAd(); }

$("zoom").addEventListener("input", (e) => { st.s = base.s * Math.pow(2, e.target.value / 50); draw(); });
$("tilt").addEventListener("input", (e) => { st.rot = base.rot + e.target.value * Math.PI / 180; draw(); });
$("bg").addEventListener("change", draw);
$("reset").addEventListener("click", () => (face ? autoFit() : manualFit()));

// ドラッグで位置を動かす
(() => {
  const pv = $("pv"); let p = null;
  pv.addEventListener("pointerdown", (e) => { if (!st) return; p = [e.clientX, e.clientY]; pv.setPointerCapture(e.pointerId); pv.style.cursor = "grabbing"; });
  pv.addEventListener("pointermove", (e) => {
    if (!p) return;
    const k = $("out").width / pv.getBoundingClientRect().width;
    const dx = (e.clientX - p[0]) * k, dy = (e.clientY - p[1]) * k; p = [e.clientX, e.clientY];
    const c = Math.cos(-st.rot), s = Math.sin(-st.rot);
    st.cx -= (dx * c - dy * s) / st.s; st.cy -= (dx * s + dy * c) / st.s;
    draw();
  });
  const end = () => { p = null; pv.style.cursor = ""; };
  pv.addEventListener("pointerup", end); pv.addEventListener("pointercancel", end);
})();

// ---- 保存（JPG に 300dpi を書きこむ）
async function jpg300(canvas, maxKB) {
  const enc = (q) => new Promise((r) => canvas.toBlob(r, "image/jpeg", q));
  let blob = await enc(0.95);
  if (maxKB && blob.size > maxKB * 1024) {
    let lo = 0.3, hi = 0.95, best = await enc(lo);
    for (let i = 0; i < 7; i++) { const q = (lo + hi) / 2, b = await enc(q); if (b.size <= maxKB * 1024) { best = b; lo = q; } else hi = q; }
    blob = best;
  }
  const u = new Uint8Array(await blob.arrayBuffer());
  if (u[2] === 0xFF && u[3] === 0xE0 && u[6] === 0x4A && u[7] === 0x46) { u[13] = 1; u[14] = DPI >> 8; u[15] = DPI & 255; u[16] = DPI >> 8; u[17] = DPI & 255; }
  return new Blob([u], { type: "image/jpeg" });
}
function save(blob, name) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  say("saved", { n: name + " · " + Math.max(1, Math.round(blob.size / 1024)) + " KB" });
}
$("dl1").addEventListener("click", async () => {
  const [OW, OH] = outSize();
  const c = document.createElement("canvas"); c.width = OW; c.height = OH;
  render(c.getContext("2d"), OW, OH);
  save(await jpg300(c, +$("kb").value), "photo_" + spec.id + "_" + spec.w + "x" + spec.h + "mm.jpg");
});
async function sheet(key) {
  const sh = SHEETS[key], m = 3, g = 2;
  const fit = (W, H) => { const c = Math.floor((W - 2 * m + g) / (spec.w + g)), r = Math.floor((H - 2 * m + g) / (spec.h + g)); return { c, r, n: c * r, W, H }; };
  const p = fit(sh.w, sh.h), l = fit(sh.h, sh.w), f = l.n > p.n ? l : p;
  const SW = Math.round(f.W * PPM), SH = Math.round(f.H * PPM);
  const c = document.createElement("canvas"); c.width = SW; c.height = SH;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, SW, SH);
  const [OW, OH] = outSize();
  const gw = f.c * spec.w + (f.c - 1) * g, gh = f.r * spec.h + (f.r - 1) * g;
  const ox = (f.W - gw) / 2, oy = (f.H - gh) / 2;
  for (let i = 0; i < f.c; i++) for (let j = 0; j < f.r; j++) {
    const x = Math.round((ox + i * (spec.w + g)) * PPM), y = Math.round((oy + j * (spec.h + g)) * PPM);
    render(ctx, OW, OH, x, y);
    ctx.strokeStyle = "#c8c8c8"; ctx.lineWidth = 1; ctx.strokeRect(x - 0.5, y - 0.5, OW + 1, OH + 1);
  }
  save(await jpg300(c), "photo_" + spec.id + "_sheet_" + sh.n + ".jpg");
}
$("dlL").addEventListener("click", () => withReward(() => sheet("L")));
$("dl4").addEventListener("click", () => withReward(() => sheet("R4")));

// ---- 見たら得する広告（ADS.reward のときだけ）。広告が用意できないときは、そのまま保存する
function withReward(fn) {
  if (!ADS.client || !ADS.reward || !window.adBreak) return fn();
  let done = false;
  const go = () => { if (!done) { done = true; fn(); } };
  window.adBreak({
    type: "reward", name: "photo-sheet",
    beforeReward: (showAdFn) => {
      const box = $("reward"); box.hidden = false;
      $("rewardYes").onclick = () => { box.hidden = true; showAdFn(); };
      $("rewardNo").onclick = () => { box.hidden = true; done = true; };
    },
    adViewed: go,
    adDismissed: () => { done = true; say("rewardSkip"); },
    adBreakDone: (info) => { if (info.breakStatus !== "viewed" && info.breakStatus !== "dismissed") go(); }
  });
}

// ---- 広告枠（ADS.client が入ったときだけ。写真ができたあと、作業のじゃまにならない場所に1つ）
let adOn = false;
function showAd() {
  if (adOn || !ADS.client) return;
  adOn = true;
  const s = document.createElement("script");
  s.async = true; s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS.client;
  document.head.appendChild(s);
  const ins = document.createElement("ins");
  ins.className = "adsbygoogle"; ins.style.display = "block";
  ins.setAttribute("data-ad-client", ADS.client); ins.setAttribute("data-ad-slot", ADS.slot); ins.setAttribute("data-ad-format", "auto"); ins.setAttribute("data-full-width-responsive", "true");
  $("adSlot").appendChild(ins);
  $("sponsor").hidden = false;
  (window.adsbygoogle = window.adsbygoogle || []).push({});
  if (ADS.reward) { window.adBreak = window.adConfig = (o) => window.adsbygoogle.push(o); window.adConfig({ preloadAdBreaks: "on" }); }
}

// ---- ファイルの受け取り
const input = $("file"), drop = $("drop");
input.addEventListener("change", () => { handle(input.files[0]); input.value = ""; });
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", (e) => handle(e.dataTransfer.files[0]));

applyLang();
