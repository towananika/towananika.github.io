// 地図のページをまとめる：node tools/map.cjs /tmp/b [出す先]。最後に grow を付けると、街が建つ試し画面（grow.html と grow.js）（three と esbuild が入った場所）
// 出す先がなければ、公開する map.html と map.js（物理の部品は vendor/rapier.js をゲームと共同で使う）。あれば、全部入りの1つのファイル
const { buildSync } = require(require('path').resolve(process.argv[2] || '.', 'node_modules/esbuild')), path = require('path'), fs = require('fs'), crypto = require('crypto');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), name = process.argv.includes('grow') ? 'grow' : 'map', one = process.argv[3] === 'grow' ? '' : process.argv[3], out = one || path.join(here, name + '.html'), RA = '../../vendor/rapier.js';
const js = buildSync({ entryPoints: [path.join(here, `src/${name}/page.js`)], bundle: true, minify: true, format: one ? 'iife' : 'esm', target: 'es2020', charset: 'utf8', legalComments: one ? 'none' : 'eof', external: one ? [] : [RA], nodePaths: [path.join(lib, 'node_modules')], write: false }).outputFiles[0].text;
const page = fs.readFileSync(path.join(here, `src/${name}/page.html`), 'utf8'), put = (tag) => fs.writeFileSync(out, page.replace('<script>/*JS*/</script>', () => tag)), kb = (f) => console.log(f, (fs.statSync(f).size / 1024 | 0) + 'KB');
if (one) put('<script>' + js.replace(/<\/script/g, '<\\/script') + '</script>');
else { const f = path.join(here, name + '.js'), t = js.replaceAll(RA, './vendor/rapier.js'); fs.writeFileSync(f, t); put(`<script type="module" src="${name}.js?v=${crypto.createHash('sha1').update(t).digest('hex').slice(0, 8)}"></script>`); kb(f); }
kb(out);
