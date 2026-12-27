// 普通のページと入口を作る。使い方: node triathlon-notes/tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { PAGES, docPage, head } from './lib.mjs';
const N = new URL('../', import.meta.url), rd = p => readFileSync(new URL(p, N), 'utf8');
const put = (id, h) => { mkdirSync(new URL(id + '/', N), { recursive: true }); writeFileSync(new URL(id + '/index.html', N), h); };
const figs = Object.fromEntries(readdirSync(new URL('src/', N)).filter(f => f.endsWith('.svg')).map(f => [f, rd('src/' + f).trim()]));
for (const p of PAGES) if (!p.lock && !p.own) put(p.id, docPage(p, rd(`src/${p.id}.md`), figs));
// 合言葉のページは入れ物だけ。中身は enc/ の暗号文
for (const p of PAGES) if (p.lock) put(p.id, `${head(p.t + ' | トライアスロン')}</head><body><main class="lock"><a class="back" href="../">トライアスロンの資料へ</a>
<h1>${p.t}</h1><p>このページは非公開です。</p>
<p id="own" role="status"></p><p><a class="in" id="in" href="/login/" hidden>オーナーとしてログイン</a></p>
<form id="f"><label for="k">合言葉</label><input id="k" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" required>
<label class="c"><input id="show" type="checkbox"> 文字を見せる</label><label class="c"><input id="keep" type="checkbox"> この端末でおぼえておく</label>
<button>開く</button><p id="s" role="status"></p></form><noscript><p>JavaScriptを使える設定にしてください。</p></noscript></main>
<script src="../lock.js?v=3" data-page="${p.id}"></script></body></html>
`);
const G = [...new Set(PAGES.map(p => p.g))];
writeFileSync(new URL('index.html', N), `${head('トライアスロンの資料', '')}</head><body><main class="top"><h1>トライアスロンの資料</h1>
<p>作っているゲーム「トライアスロン」の研究と案です。案は、まだ決まった設定ではありません。</p>
${G.map(g => `<section><h2>${g}</h2><ul>${PAGES.filter(p => p.g === g).map(p => `<li><a href="${p.id}/">${p.t}</a>${p.lock ? ' <span class="key">合言葉</span>' : ''}<br><span class="d">${p.d}</span></li>`).join('')}</ul></section>`).join('\n')}
</main></body></html>
`);
for (const p of PAGES) if (!existsSync(new URL(p.id + '/index.html', N))) throw Error('ページがない: ' + p.id);
console.log('できた: ' + PAGES.length + 'ページ');
