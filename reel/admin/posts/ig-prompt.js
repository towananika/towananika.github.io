// IG 投稿の英文から、画像生成用のプロンプトを作る（画像そのものは作らない）。
// 見た目は 12月IGプロンプト（IGプロンプト_2612.md）と同じ：4:5、青のモノクロ、左上に白い太字の見出し、右下に REEL ロゴ。
// 描く物（concept）はリミテクハブの reel-visuals.json（"日付|IG"）から渡す。無ければ文から比喩の物を1つ、と指示する。
//
// IG でウケる画像にするための決まり（2026-12-01 調べ）
// - 4:5 縦（1080x1350）が IG 推奨。プロフィールの一覧は 3:4 で表示され左右が切れるので、文字とロゴは中央 3:4 の内側に置く（Buffer）
// - いま IG が重く見るのは「送る（DM でシェア）」と「保存」。いいねは減っている（Metricool 2026、Mosseri 発言）
//   → ひと目で意味が分かる1つの絵と、スマホの小さな表示でも読める短い見出し。友だちに送りたくなる「あるある」の一場面
// - オリジナルが優遇される → 素材っぽい 3D クリップアートを避け、写真のような質感の一点もの
// - 質問のキャプションはコメントが増える（Metricool）→ 質問はキャプション・コメント側に。画像の文字は見出しとサブだけ
// 2026-12-01 追加（核心だけを伝える）
// - 1枚で言うことは1つ。見出しは投稿文の核心の一文だけ（ig-core.json で日ごとに選ぶ）。サブの行は入れない
// - 見出しは 3〜12語ほど、画面の上 1/3 に大きく。スマホの一覧（約1/4の大きさ）でも読める太さとコントラスト
// - 描く物は、その一文をそのまま絵にした物1つ。文の他の話題（質問・前置き）は絵にしない
// - 「わかる」と思って友だちに送りたくなる、あるあるの一言 ＋ それを指す物1つ、が送られる・保存される形（Buffer / Sprout Social 2026）
// ロゴは必ず入れる。生成ツールは名前だけでは描けないので、形を言葉で指定し、ロゴ画像（/reel/img/reel-logo-white.png）を添付してもらう。
export const LOGO = 'REQUIRED: include the official REEL logo, small, in white thin lines only (no fill, no glow, no gradient): a stacked logo with a line-drawn "R" mark on top — a vertical stem, a right-pointing play-button triangle as the bowl, and a separate diagonal leg — and below it the word "REEL" drawn in the same thin white lines. The attached REEL logo image is the official logo: place it exactly as is inside this same image (not as a separate step), do not redraw or restyle it. If no logo image is attached, draw it as described.';
// 画像生成ツールが「背景だけ作って、あとで文字とロゴを合成」に分けないよう、冒頭で完成画像1枚を求める（2026-12-01 remitech指定）
export const ONE_SHOT = 'OUTPUT: ONE single finished, ready-to-post image in a single generation, with the exact headline (caption) text and the REEL logo already rendered inside the image. Do NOT make a background-only or text-free base image, do NOT leave empty space for text to be added later, and do NOT plan to composite text or the logo in a later step. Spell the quoted text exactly, letter for letter.';
const PALETTE = 'Background deep navy #071326 fading to near-black #02040A, mid tones #0B1F3D / #0E2A50, single accent REEL Blue #1F6BFF, soft glow #5FA8FF used sparingly, brightest points icy #DCEBFF.';

function paragraphs(text) {
  return String(text || '').replace(/\r\n?/g, '\n').split(/\n\s*\n/).map((p) => p.split('\n').map((l) => l.trim()).filter(Boolean)).filter((p) => p.length);
}

// 文に分ける（改行の位置に左右されない）。ハッシュタグの行は除く
export const sentences = (t) => (String(t || '').split('\n').filter((l) => !/^\s*#/.test(l)).join(' ').replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+["”]?(?=\s|$)|[^.!?]+$/g) || []).map((s) => s.trim()).filter(Boolean);

// core: ig-core.json の1日分 { sentence: [番号, ...] }。あれば、その文だけを見出しにする（核心だけ）
export function igText(en, core) {
  const ps = paragraphs(en).filter((p) => !/^#/.test(p[0]));
  if (core?.sentence?.length) {
    const all = sentences(en), headline = core.sentence.map((i) => all[i]).filter(Boolean).map((l) => (core.style ? l : l.toUpperCase()));
    if (headline.length) return { headline, sub: '', core: true };
  }
  // 核心が無い日：最初の段落の、最初の文が終わる行まで。サブ：2段落目が短ければ。質問やハッシュタグは画像に入れない。
  if (!ps.length) return { headline: [], sub: '' };
  // 最初の段落を、文が終わる行まで（最大3行）。文の途中で切らない。
  const first = ps[0], lines = [];
  // 「December.」のような短すぎる1行は、同じ段落の次の行もつなぐ。
  for (const l of first) { lines.push(l); if ((/[.!?。！？"”]$/.test(l) && lines.join(' ').length > 14) || lines.length === 3) break; }
  const headline = lines.map((l) => l.toUpperCase());
  const second = ps[1] ? ps[1].join(' ') : '';
  const sub = second && second.length <= 90 && !/[?？]$/.test(second) && ps.length > 2 ? second : '';
  return { headline, sub };
}

export function igPrompt(en, concept = '', core = null) {
  if (core?.style === 'film') return filmPrompt(en, core);
  if (STYLES[core?.style]) return STYLES[core.style](en, core, false);
  const { headline, sub: sub0, core: hasCore } = igText(en, core);
  const sub = hasCore ? '' : sub0;
  if (core?.visual) concept = core.visual;
  const hero = concept
    ? `Vertical cinematic still life: ${concept}, standing on a matte dark navy surface, thin #1F6BFF glow around its edges, faint reflection on the floor, floating dust particles in the dark.`
    : 'Vertical cinematic still life: ONE glass-and-light object that works as a quiet visual metaphor for the headline, standing on a matte dark navy surface, thin #1F6BFF glow around its edges, faint reflection on the floor.';
  const head = headline.length ? ` Headline text at top-left, exactly: "${headline.join(' / ')}"${headline.length > 1 ? ' (line breaks where marked with /)' : ''}, large bold white condensed uppercase sans-serif, filling about the top third of the frame, clearly readable at a glance.` : '';
  const subline = sub ? ` Smaller sub line under it, regular weight, exactly: "${sub}".` : '';
  const one = headline.length ? ` ONE MESSAGE ONLY: the whole image says just the headline below, nothing else. The object is a direct, literal visual of that one sentence ("${headline.join(' ')}"); do not illustrate any other idea, question or detail.` : '';
  return `${ONE_SHOT} Instagram feed post, 4:5 vertical, 1080x1350. Goal: a scroll-stopping, share-worthy image that people want to send to a friend and save — one relatable idea understood in half a second, readable even as a small phone thumbnail.${one} REEL brand look: dark cinematic, monochrome blue only. ${PALETTE} Light film grain, gentle vignette, shallow depth of field. ${hero} Make the object large and clearly lit (about 35–45% of the frame, right of center or lower center), with strong contrast between the glowing blue light and the deep navy dark so it reads at a glance; keep the rest calm with generous negative space, especially behind the headline. It should look like an original editorial photograph of a real crafted object, not stock 3D clip art. No people, no screens, no UI, no clutter.${head}${subline} Keep the ${sub ? 'headline, sub line and logo' : 'headline and logo'} inside the centered 3:4 safe area (at least 8% margin from the left and right edges) so the profile grid crop never cuts them; high legibility, no thin fonts, no text over the bright object. Bottom-right corner (inside the safe area), on a calm dark area: ${LOGO} Apart from the logo, the ${sub ? 'headline and sub line are' : 'headline is'} the only text; no hashtags, no warm colors, no orange, no red, no green, no purple, no neon cyan, no extra text, no watermarks. --ar 4:5`;
}

// ストーリーズ用（9:16、1080x1920）。フィードと同じ物・同じ色で、縦に広く。
// - 上下約250pxは IG の表示（プロフィール・返信欄）に隠れるので、文字とロゴを置かない（Buffer）
// - 文字は見出しの1行目だけを大きく。下の中央は、リンクや質問のスタンプを貼る空き場所として暗く残す
// - 最初の1秒で分かる、明るい物1つと暗い余白。フィードと並べて同じ日の投稿だと分かる見た目
export function storyPrompt(en, concept = '', core = null) {
  if (core?.style === 'film') return filmStoryPrompt(en, core);
  if (STYLES[core?.style]) return STYLES[core.style](en, core, true);
  const { headline, core: hasCore } = igText(en, core);
  if (core?.visual) concept = core.visual;
  const line = (hasCore ? headline : headline.slice(0, 2)).join(' / ');
  const hero = concept
    ? `the same hero object as the feed post: ${concept}, floating slightly above a matte dark navy surface in the upper-middle of the frame, thin #1F6BFF rim glow, faint reflection below`
    : 'ONE glass-and-light object that works as a quiet visual metaphor for the headline, in the upper-middle of the frame, thin #1F6BFF rim glow';
  return `${ONE_SHOT} Instagram Story image, 9:16 vertical, 1080x1920. Goal: understood within one second while tapping through Stories, and matching that day's REEL feed post. ONE MESSAGE ONLY: the image says just the headline, and the object is a direct visual of that one sentence. REEL brand look: dark cinematic, monochrome blue only. ${PALETTE} Light film grain, soft vignette. Show ${hero}; large, bright and clearly lit against deep navy darkness. No people, no screens, no UI, no clutter, original editorial-photo feel, not stock 3D clip art.${line ? ` Headline text in the upper third (below the top 250px), left-aligned with at least 8% side margins, exactly: "${line}"${line.includes('/') ? ' (line break where marked with /)' : ''}, large bold white condensed uppercase sans-serif, high legibility.` : ''} Keep the top 250px and bottom 250px free of any text or logo (Instagram UI covers them). Leave the lower-middle area (roughly 55–80% of the height) calm, dark and empty, reserved for a link or question sticker added later. Bottom-right, just above the bottom 250px, on a calm dark area: ${LOGO} Apart from the logo, the headline is the only text; no hashtags, no warm colors, no orange, no red, no green, no purple, no neon cyan, no extra text, no watermarks. --ar 9:16`;
}

// 12/7〜：「映画のワンシーン」の見た目（ig-core.json の style: "film"、2026-12-01 remitech指定「7日からは雰囲気を変えたい」）
// IG で雰囲気がいいと言われる投稿の傾向（2026 調べ：ContentStudio / Later / Adobe Express / Mosseri 発言）
// - 作りこんだ CG や完璧なプロ写真より、本物の暮らしの一場面。フィルムの粒子、少しのブレやにじみ、手ざわり
// - 夜・窓・画面の光など、その場にある光だけの静かなムード。人は手や後ろ姿だけ（顔なし）で「自分のこと」に見える
// - 文字は控えめ。映画の字幕のような一文
// REEL と組み合わせる：REEL（フィルムのリール）＝映画の一コマ。色は青が主役（夜・ブルーアワー・画面の光）、
// あたたかい光は小さな点1つまで。字幕のように白い一文、右下に REEL ロゴ。
const FILM_LOOK = 'Look: a candid still from an indie film, shot on 35mm film (Kodak Portra 800 pushed, or CineStill 800T), natural film grain, soft halation around lights, slight imperfection, real lived-in place, available light only. Color: cool blue dominates — night, blue hour, moonlight or the glow of a screen — deep navy shadows (#071326 to #0B1F3D), REEL Blue #1F6BFF in the light, icy highlights #DCEBFF. At most one small warm practical light (a lamp, a candle, a string light) under 5% of the frame for coziness. Quiet, intimate, nostalgic, a little melancholic but warm at heart. No 3D render, no CGI, no glass objects, no stock-photo look, no faces (hands, silhouettes or people seen from behind only), no readable screen UI, no brand logos other than REEL.';

export function filmPrompt(en, core) {
  const { headline } = igText(en, core), line = headline.join(' ');
  return `${ONE_SHOT} Instagram feed post, 4:5 vertical, 1080x1350. Goal: an atmospheric image people save and send to a friend because it feels like their own night — one feeling, understood at a glance. ONE MESSAGE ONLY: the scene shows just this one sentence ("${line}") and nothing else. Scene: ${core.visual}. ${FILM_LOOK} Composition: one clear subject, generous dark negative space in the lower part for the caption, horizon or subject in the upper two thirds. Caption text, exactly: "${line}" — set like a film subtitle: white, clean medium-weight sans-serif, sentence case exactly as written (not all caps), centered, in the lower part of the image at about 72–80% of the height, large enough to read on a phone (each line about 4.5% of the image height), soft shadow for legibility, at most 3 lines, inside the centered 3:4 safe area. Bottom-right corner, below and away from the caption, small: ${LOGO} Apart from the logo, the caption is the only text; no hashtags, no extra text, no watermarks, no neon, no orange or red color cast. --ar 4:5`;
}

export function filmStoryPrompt(en, core) {
  const { headline } = igText(en, core), line = headline.join(' ');
  return `${ONE_SHOT} Instagram Story image, 9:16 vertical, 1080x1920. Goal: understood within one second while tapping through Stories, and matching that day's REEL feed post (same scene, same film look). ONE MESSAGE ONLY: the scene shows just this one sentence. Scene: ${core.visual}, framed vertically with more sky, wall or darkness above. ${FILM_LOOK} Caption text, exactly: "${line}" — like a film subtitle: white, clean medium-weight sans-serif, sentence case exactly as written, centered, at about 35–45% of the height, large enough to read on a phone, soft shadow, at least 8% side margins. Keep the top 250px and bottom 250px free of any text or logo (Instagram UI covers them). Leave the area at roughly 55–80% of the height calm and dark, reserved for a link or question sticker added later. Bottom-right, just above the bottom 250px: ${LOGO} Apart from the logo, the caption is the only text; no hashtags, no extra text, no watermarks. --ar 9:16`;
}

// 12/7〜13：3案を日替わりで（2026-12-01 remitech「3案を毎日一つずつ使っても良いかも」）。ig-core.json の style で選ぶ
// A hud   ：ゲーム画面みたいな現実。フィルム写真に、ゲームの表示（通知・目印・会話ウィンドウ）を青い線で重ねる。hud に短い表示の言葉
// B mini  ：小さな世界。手作り模型を接写したミニチュアのジオラマ
// C panel ：2コマ。上のコマ（top の文と topScene）→ 下のコマ（核心の文と visual）。あるある漫画の形
const BRAND = 'REEL colors: deep navy #071326 to near-black #02040A, REEL Blue #1F6BFF, soft glow #5FA8FF, icy white #DCEBFF; blue dominates, at most one tiny warm light. No faces (silhouettes, hands or tiny figures seen from behind only), no readable screen UI except the HUD text given, no other brand logos, no real game franchises or characters.';
const head = (story) => story
  ? `${ONE_SHOT} Instagram Story image, 9:16 vertical, 1080x1920, matching that day's REEL feed post (same idea and style, framed vertically).`
  : `${ONE_SHOT} Instagram feed post, 4:5 vertical, 1080x1350.`;
const tail = (story) => story
  ? `Keep the top 250px and bottom 250px free of any text or logo (Instagram UI covers them); keep text at least 8% from the sides. Bottom-right, just above the bottom 250px, small: ${LOGO} No hashtags, no extra text, no watermarks. --ar 9:16`
  : `Keep all text and the logo inside the centered 3:4 safe area (at least 8% side margins). Bottom-right corner, small: ${LOGO} No hashtags, no extra text, no watermarks. --ar 4:5`;
const STYLES = {
  hud(en, core, story) {
    const line = igText(en, core).headline.join(' ');
    return `${head(story)} Concept: real life that looks like a game screen — a relatable gamer in-joke people send to friends. A candid 35mm film photo of a real, cozy night scene: ${core.visual}. Natural film grain, available light, real place, no 3D render. Over the photo, a minimal clean game HUD drawn in thin REEL Blue and white lines: ${core.hudPlace || 'a small notification toast near the top'} reading exactly "${core.hud}". ${story ? 'At about 30–45% of the height' : 'At the bottom'}, a simple semi-transparent navy RPG dialogue box with a thin blue border containing exactly: "${line}" in white clean sans-serif, sentence case as written, readable on a phone. ${BRAND} The HUD text and the dialogue text are the only text apart from the logo. ${tail(story)}`;
  },
  mini(en, core, story) {
    const line = igText(en, core).headline.join(' ');
    return `${head(story)} Concept: a tiny world people want to keep — save-worthy, playful, cozy. An isometric miniature diorama photographed with tilt-shift macro, like a handmade model of paper, wood and clay: ${core.visual}. Highly detailed, toy-like, soft tilt-shift blur at the edges, dark quiet night around it. ${BRAND} Headline ${story ? 'in the upper third (below the top 250px)' : 'at the top'}, on the dark sky area, exactly: "${line}" — white bold rounded sans-serif, sentence case as written, large and readable on a phone. Apart from the logo, the headline is the only text. ${tail(story)}`;
  },
  panel(en, core, story) {
    const all = sentences(en), top = (core.top || []).map((i) => all[i]).filter(Boolean).join(' '), line = igText(en, core).headline.join(' ');
    return `${head(story)} Concept: a two-panel story in a relatable meme-like format people send to friends. Two ${story ? '' : 'horizontal '}panels stacked top and bottom, separated by a thin navy gutter, in a cinematic anime-style background illustration (painterly, night, no specific artist or franchise). Top panel: ${core.topScene}; caption in the panel's top-left, exactly: "${top}". Bottom panel: ${core.visual}; caption in the panel's top-left, exactly: "${line}". The bottom panel feels a little warmer and brighter in blue light than the top. Captions in white clean sans-serif, sentence case as written, readable on a phone. ${BRAND} Apart from the logo, the two captions are the only text. ${tail(story)}`;
  },
};
