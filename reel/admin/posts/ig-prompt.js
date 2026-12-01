// IG 投稿の英文から、画像生成用のプロンプトを作る（画像そのものは作らない）。
// 見た目は 12月IGプロンプト（IGプロンプト_2612.md）と同じ：4:5 1122x1402、青のモノクロ、左上に白い太字の見出し、右下に REEL ロゴ。
// 描く物（concept）はリミテクハブの reel-visuals.json（"日付|IG"）から渡す。無ければ文から比喩の物を1つ、と指示する。
const PALETTE = 'Background deep navy #071326 fading to near-black #02040A, mid tones #0B1F3D / #0E2A50, single accent REEL Blue #1F6BFF, soft glow #5FA8FF used sparingly, brightest points icy #DCEBFF.';

function paragraphs(text) {
  return String(text || '').replace(/\r\n?/g, '\n').split(/\n\s*\n/).map((p) => p.split('\n').map((l) => l.trim()).filter(Boolean)).filter((p) => p.length);
}

// 見出し：最初の段落の、最初の文が終わる行まで。サブ：2段落目が短ければ。質問やハッシュタグは画像に入れない。
export function igText(en) {
  const ps = paragraphs(en).filter((p) => !/^#/.test(p[0]));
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

export function igPrompt(en, concept = '') {
  const { headline, sub } = igText(en);
  const hero = concept
    ? `Vertical cinematic still life: ${concept}, standing on a matte dark navy surface, thin #1F6BFF glow around its edges, faint reflection on the floor, floating dust particles in the dark.`
    : 'Vertical cinematic still life: ONE glass-and-light object that works as a quiet visual metaphor for the headline, standing on a matte dark navy surface, thin #1F6BFF glow around its edges, faint reflection on the floor.';
  const head = headline.length ? ` Headline text at top-left, exactly: "${headline.join(' / ')}"${headline.length > 1 ? ' (line breaks where marked with /)' : ''}, large bold white condensed uppercase sans-serif.` : '';
  const subline = sub ? ` Smaller sub line under it, regular weight, exactly: "${sub}".` : '';
  return `Instagram feed post, 4:5 vertical, 1122x1402. REEL brand look: dark cinematic, monochrome blue only. ${PALETTE} Light film grain, gentle vignette, shallow depth of field, faint floating particles. ${hero} No people, no screens, no UI.${head}${subline} Bottom-right corner: small white REEL logo (angular R mark + "REEL" wordmark), clean and minimal; if a logo image is attached, use it exactly as is. No warm colors, no orange, no red, no green, no purple, no neon cyan, no extra text, no watermarks. --ar 4:5`;
}
