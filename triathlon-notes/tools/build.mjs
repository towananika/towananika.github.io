// だれでも読めるページと入口を作る。使い方: node triathlon-notes/tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { PAGES, docPage, head, list, account, accountJs, back } from './lib.mjs';
const N = new URL('../', import.meta.url), rd = p => readFileSync(new URL(p, N), 'utf8');
const put = (id, h) => { mkdirSync(new URL(id + '/', N), { recursive: true }); writeFileSync(new URL(id + '/index.html', N), h); };
const figs = Object.fromEntries(readdirSync(new URL('src/', N)).filter(f => f.endsWith('.svg')).map(f => [f, rd('src/' + f).trim()]));
for (const p of PAGES) if (!p.own) put(p.id, docPage(p, rd(`src/${p.id}.md`), figs));
// オーナーだけのページは、どれも同じ入れ物。題名も出さない。中身は enc/ の暗号文
const locked = readdirSync(new URL('enc/', N)).filter(f => /^(?!m\d|list\.).*\.bin$/.test(f)).map(f => f.slice(0, -4));
for (const id of locked) put(id, `${head('トライアスロンの資料')}</head><body><main class="lock">${account}${back}
<h1>読みこんでいます</h1><p id="s" role="status"></p><noscript><p>JavaScriptを使える設定にしてください。</p></noscript></main>
<script src="../lock.js?v=4" data-page="${id}"></script></body></html>
`);
writeFileSync(new URL('index.html', N), `${head('トライアスロンの資料', '')}</head><body><main class="top">${account}<h1>トライアスロンの資料</h1>
<p>作っているゲーム「トライアスロン」の研究と案です。案は、まだ決まった設定ではありません。</p>
<div id="more"></div>
${list(PAGES)}
</main>${accountJs('')}<script src="lock.js?v=4" data-page="list"></script></body></html>
`);
for (const p of PAGES) if (!existsSync(new URL(p.id + '/index.html', N))) throw Error('ページがない: ' + p.id);
console.log(`できた: だれでも${PAGES.length}ページ、オーナーだけ${locked.length}ページ`);
