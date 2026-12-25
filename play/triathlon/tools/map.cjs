// 地図のページをまとめる：node tools/map.cjs /tmp/b [出す先]（three と esbuild が入った場所）
// 出す先がなければ、公開する map.html と map.js（物理の部品は vendor/rapier.js をゲームと共同で使う）。あれば、全部入りの1つのファイル
const { buildSync } = require(require('path').resolve(process.argv[2] || '.', 'node_modules/esbuild')), path = require('path'), fs = require('fs'), crypto = require('crypto');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), one = process.argv[3], out = one || path.join(here, 'map.html'), RA = '../../vendor/rapier.js';
const js = buildSync({ entryPoints: [path.join(here, 'src/map/page.js')], bundle: true, minify: true, format: one ? 'iife' : 'esm', target: 'es2020', charset: 'utf8', legalComments: one ? 'none' : 'eof', external: one ? [] : [RA], nodePaths: [path.join(lib, 'node_modules')], write: false }).outputFiles[0].text;
const page = fs.readFileSync(path.join(here, 'src/map/page.html'), 'utf8'), put = (tag) => fs.writeFileSync(out, page.replace('<script>/*JS*/</script>', () => tag)), kb = (f) => console.log(f, (fs.statSync(f).size / 1024 | 0) + 'KB');
if (one) put('<script>' + js.replace(/<\/script/g, '<\\/script') + '</script>');
else { const f = path.join(here, 'map.js'), t = js.replaceAll(RA, './vendor/rapier.js'); fs.writeFileSync(f, t); put(`<script type="module" src="map.js?v=${crypto.createHash('sha1').update(t).digest('hex').slice(0, 8)}"></script>`); kb(f); }
kb(out);
