// トライアスロンの公式サイトを作る。文章はこのファイルと data.mjs を直し、リポジトリのルートで
//   node triathlon-game/tools/build.mjs          … HTML を作り直す
//   node triathlon-game/tools/build.mjs --font   … 見出しに新しい字を足した時。見出し用の字も取り直す
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { KIDS, NEWS, CITIES, REAL, SONGS, FAQ, PARENTS, WORK, DECIDED, NOTES } from './data.mjs';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), V = 1;
const NAV = [['news', 'お知らせ'], ['world', '世界'], ['characters', 'キャラ'], ['gallery', 'ギャラリー'], ['faq', '質問']];
const date = d => `<time datetime="${d}">${d.split('-').map(Number).join('.')}</time>`;
const img = (up, n, alt, extra = '') => `<img src="${up}img/${n}.webp" alt="${alt}" width="1344" height="756"${extra}>`;
const newsList = n => `<ul class="news">${NEWS.slice(0, n).map(([d, t, p, a]) => `<li>${date(d)}<div><h3>${t}</h3><p>${p}</p>${a ? `<p><a href="/triathlon-game/${a[0]}">${a[1]}</a></p>` : ''}</div></li>`).join('')}</ul>`;
const rail = (up, id) => `<nav class="rail" aria-label="サイトのページ"><div>${NAV.map(([i, t]) => `<a href="${up}${i}/"${i === id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></nav>`;
const top = up => `<div class="bar"><a class="logo" href="${up || './'}">トライアスロン</a><div data-tri-account></div></div>`;

function page(id, title, desc, body, { js = '', hero = '' } = {}) {
  const up = id ? '../' : '';
  const html = `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<meta name="description" content="${desc}"><meta name="theme-color" content="#1b6fb8">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta property="og:url" content="https://towananika.github.io/triathlon-game/${id ? id + '/' : ''}"><meta property="og:image" content="https://towananika.github.io/triathlon-game/img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}img/icon.svg" type="image/svg+xml"><link rel="preload" href="${up}img/head.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}site.css?v=${V}"></head><body${id ? '' : ' class="home"'}>
<a class="skip" href="#main">本文へ</a>
${hero || `<header>${top(up)}</header>`}
${rail(up, id)}
<main id="main">${body}</main>
<footer><div class="w"><p>トライアスロンは、いま作っているゲームです。絵、名前、話の内容は、これから変わることがあります。</p>
<p class="fl"><a href="${up || './'}">トップ</a><a href="${up}faq/#parents">保護者の方へ</a><a href="${up}dev/">開発ページ</a><a href="/">とわなにか</a></p></div></footer>
<script type="module" src="/triathlon-notes/account.js?v=1"></script>${js}</body></html>
`;
  if (id) mkdirSync(join(ROOT, id), { recursive: true });
  writeFileSync(join(ROOT, id, 'index.html'), html);
  return html;
}

const all = [];
all.push(page('', 'トライアスロン｜公式サイト', '雨上がりの町で、子どもにだけ聞こえる「声」になるゲーム。いま作っています。', `
<section class="w two"><div><h2>あなたは、子どもにだけ聞こえる「声」</h2>
<p>町を歩くのも、だれかに会うのも、子どもたちです。あなたにできるのは、声をかけることだけ。</p>
<p>子どもには、それぞれ性格と気持ちがあります。いやなことは断ります。がまんして聞いてくれた時は、心につかれがたまります。</p></div>
<div><h2>ひみつのある、2つの世界</h2>
<p>わたしたちが暮らす現実と、魔法のある世界トライア。子どもたちは、2つの世界を行き来します。</p>
<p><a class="go" href="world/">世界を見る</a></p></div></section>
<a class="wide" href="world/">${img('', 'tria-town', 'トライアの町。石だたみの坂が海へ下り、直した家がならぶ', ' loading="lazy"')}</a>
<section class="w"><h2>お知らせ</h2>${newsList(3)}<p><a class="go" href="news/">お知らせをすべて見る</a></p></section>`, {
  js: `<script type="module" src="voice.js?v=${V}"></script>`,
  hero: `<header class="hero">${top('')}
<img class="bg" src="img/style-anime.webp" alt="雨上がりの朝、海へ下る坂の町" width="1344" height="756" fetchpriority="high">
<div class="title"><h1>トライアスロン</h1><p>雨上がりの町で、声をかけよう。</p></div>
<div class="kids" role="group" aria-label="話す子をえらぶ">${KIDS.map((k, i) => `<button type="button" data-kid="${k.id}" aria-pressed="${!i}" style="--h:${k.cm};--w:${k.px[0]};--r:${k.px[1]}"><img src="img/${k.id}.webp" alt="${k.name}（${k.age}歳）" width="${k.px[0]}" height="${k.px[1]}"></button>`).join('')}</div>
<div class="talk"><p class="who">${KIDS[0].name}</p><p class="line" aria-live="polite">${KIDS[0].hello}</p><p class="felt" aria-live="polite">声をかけてみてください。</p><div class="say">${KIDS[0].say.map(s => `<button type="button">${s[0]}</button>`).join('')}</div></div></header>` }));

all.push(page('news', 'お知らせ｜トライアスロン', 'トライアスロンのお知らせ。', `<div class="w"><h1>お知らせ</h1>${newsList()}</div>`));

all.push(page('world', '世界｜トライアスロン', '現実と、魔法のある世界トライア。2つの世界と、3つの都市。', `
<div class="w"><h1>世界</h1><p class="lead">物語は、トライアから始まります。同じ子どもが、同じ体のまま、2つの世界を歩きます。どうやって行き来するのかは、ひみつです。</p></div>
<section class="scene">${img('../', 'tria-town', 'トライアの町。石だたみの坂が海へ下り、直した家がならぶ')}<div class="w"><h2>トライア</h2>
<p>大きな戦争のあと、人びとが手で直してきた世界です。魔法があり、くらしは現実より少しだけ進んでいます。空飛ぶ車はありません。ひと目では、いまの町とよく似ています。</p></div></section>
<section class="scene">${img('../', 'style-anime', '現実の町。電柱のならぶ坂の道が、海へ下る', ' loading="lazy"')}<div class="w"><h2>現実</h2>
<p>わたしたちがいま暮らしている、この世界です。トライアから来た子も、ここでは魔法を使えません。自分の足で歩き、自分の口で話します。</p></div></section>
<section class="w"><h2>トライアの3つの都市</h2><p>光の三原色と同じ名前の都市です。考え方がちがい、ゆるやかに競い合っています。</p>
<div class="cities">${CITIES.map(([n, t, alt, p, c]) => `<article style="--c:${c}">${img('../', n, alt, ' loading="lazy"')}<h3>${t}</h3><p>${p}</p></article>`).join('')}</div></section>
<section class="w"><h2>現実の都市</h2><p>現実では、東アジアの町を描きます。どの町も、雨が上がったところです。</p>
<div class="real">${REAL.map(([n, t, alt]) => `<figure>${img('../', n, alt, ' loading="lazy"')}<figcaption>${t}</figcaption></figure>`).join('')}</div></section>
<section class="w last"><h2>最初の物語は「光の章」</h2><p>「声」が初めて聞こえる場面から始まる、明るい物語です。いま書いています。</p><p><a class="go" href="../characters/">子どもたちに会う</a></p></section>`));

all.push(page('characters', 'キャラ｜トライアスロン', 'ユズ、リク、ハル、ミオ。声を聞く子どもたち。', `
<div class="w"><h1>キャラ</h1><p class="lead">最初に出会う4人です。見た目は決まりました。身長、性格、セリフは、まだ試作です。</p>
<nav class="pick" aria-label="キャラをえらぶ">${KIDS.map(k => `<a href="#${k.id}" style="--c:${k.color}"><span><img src="../img/${k.id}.webp" alt="" width="${k.px[0]}" height="${k.px[1]}"></span>${k.name}</a>`).join('')}</nav></div>
${KIDS.map(k => `<section class="kid" id="${k.id}" style="--c:${k.color}"><div class="w"><img src="../img/${k.id}.webp" alt="${k.look}" width="${k.px[0]}" height="${k.px[1]}"><div>
<h2>${k.name}<small>${k.age}歳、${k.cm}cm</small></h2><p class="is">${k.is}</p><p class="q">${k.hello}</p><p>${k.about}</p>
<dl><dt>口ぐせ</dt><dd>${k.habit}</dd><dt>くせ</dt><dd>${k.move}</dd><dt>まだ言えないこと</dt><dd>${k.worry}</dd></dl></div></div></section>`).join('')}
<section class="w last"><h2>ほかの子どもたち</h2><p>つづきの子どもたちは、いま描いています。絵ができたら、お知らせに出します。</p></section>`));

all.push(page('gallery', 'ギャラリー｜トライアスロン', 'トライアスロンの絵と曲。', `
<div class="w"><h1>ギャラリー</h1><p class="lead">絵を押すと、大きく見られます。</p>
<h2>絵</h2><div class="art">${[['style-anime', '海へ下る坂の町', '電柱のならぶ坂の道が、海へ下る'], ['tria-town', 'トライアの町', '石だたみの坂が海へ下り、直した家がならぶ'], ...CITIES.map(c => [c[0], c[1], c[2]]), ...REAL].map(([n, t, alt]) => `<figure><button type="button" data-big="../img/${n}.webp">${img('../', n, alt, ' loading="lazy"')}</button><figcaption>${t}</figcaption></figure>`).join('')}</div>
<h2>曲</h2><p>試作の曲です。ゲームで使う曲は、これから決まります。</p>
<div class="songs">${SONGS.map(([f, t, p]) => `<div><h3>${t}</h3><p>${p}</p><audio controls preload="none" src="../snd/${f}.mp3" aria-label="${t}"></audio></div>`).join('')}</div></div>
<dialog><button type="button" aria-label="とじる"><img alt=""></button></dialog>`, { js: `<script type="module" src="../gallery.js?v=${V}"></script>` }));

const qa = l => `<div class="qa">${l.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
all.push(page('faq', 'よくある質問と、保護者の方へ｜トライアスロン', 'いつ遊べるか、どんなゲームか。保護者の方へのご案内。', `
<div class="w"><h1>よくある質問</h1>${qa(FAQ)}<h2 id="parents">保護者の方へ</h2>${qa(PARENTS)}</div>`));

const ST = { done: '決まった', now: '作業中', wait: 'これから' };
all.push(page('dev', '開発ページ｜トライアスロン', 'トライアスロンが、いまどこまでできているか。', `
<div class="w"><h1>開発ページ</h1><p class="lead">いまどこまでできているかを、1か所で見るページです。${date(WORK.asof)} の時点です。</p>
<h2>いまの進みぐあい</h2><div class="work">${WORK.list.map(w => `<article><h3>${w.t}<span class="st ${w.s}">${ST[w.s]}</span></h3>
${w.n ? `<p class="n"><b>${w.n[0]}</b>${w.n[1]}</p>` : ''}<p>${w.now}</p><p class="next"><b>次</b>${w.next}</p>${w.a ? `<p class="ln">${w.a.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}</p>` : ''}</article>`).join('')}</div>
<div class="two dec"><section><h2>決まったこと</h2><ul>${DECIDED.yes.map(x => `<li>${x}</li>`).join('')}</ul></section>
<section><h2>まだ案のもの</h2><ul>${DECIDED.no.map(x => `<li>${x}</li>`).join('')}</ul></section></div>
<h2>資料</h2><p>研究と案の置き場です。</p><p><a class="go" href="/triathlon-notes/">資料の入口を開く</a></p>
<ul class="notes">${NOTES.map(([u, t, d]) => `<li><a href="/triathlon-notes/${u}/">${t}</a><span>${d}</span></li>`).join('')}</ul></div>`));

writeFileSync(join(ROOT, 'voice.js'), `// トップで、子どもに声をかける。中身は tools/data.mjs の KIDS から作る（手で直さない）
const KIDS = ${JSON.stringify(Object.fromEntries(KIDS.map(k => [k.id, { name: k.name, hello: k.hello, say: k.say }])))};
const FELT = { yes: 'よろこんで聞いた', no: 'ことわった', bear: '聞いてくれた。でも、がまんしている' };
const $ = s => document.querySelector(s), talk = $('.talk'), kids = [...document.querySelectorAll('[data-kid]')];
let now = kids[0];
const act = c => { kids.forEach(k => k.classList.remove('yes', 'no', 'bear')); if (c) { void now.offsetWidth; now.classList.add(c); } };
function meet(b) {
  now = b; act('');
  kids.forEach(k => k.setAttribute('aria-pressed', k === b));
  const k = KIDS[b.dataset.kid];
  $('.who').textContent = k.name; $('.line').textContent = k.hello;
  const f = $('.felt'); f.textContent = '声をかけてみてください。'; f.dataset.f = '';
  $('.say').replaceChildren(...k.say.map(([t, how, ans]) => {
    const s = document.createElement('button'); s.type = 'button'; s.textContent = t;
    s.onclick = () => { $('.line').textContent = ans; f.textContent = FELT[how]; f.dataset.f = how; act(how); };
    return s;
  }));
}
kids.forEach(b => b.onclick = () => meet(b));
meet(now);
`);

if (process.argv.includes('--font')) {
  // RocknRoll One（SIL Open Font License）を、サイトで使う字だけにして置く
  const chars = [...new Set(all.join('').replace(/<[^>]+>/g, ''))].filter(c => c > ' ').sort().join('');
  const curl = (u, o = []) => execFileSync('curl', ['-sSfL', '-A', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36', ...o, u], { maxBuffer: 1e8 });
  const css = curl('https://fonts.googleapis.com/css2?family=RocknRoll+One&text=' + encodeURIComponent(chars)).toString();
  writeFileSync(join(ROOT, 'img/head.woff2'), curl(css.match(/url\((https:[^)]+)\)/)[1]));
}
console.log(all.length + 'ページ');
