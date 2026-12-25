// 地図のページを1つのファイルにまとめる：node tools/map.cjs /tmp/b [出す先]（three と esbuild が入った場所）
const { buildSync } = require(require('path').resolve(process.argv[2] || '.', 'node_modules/esbuild')), path = require('path'), fs = require('fs');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), out = process.argv[3] || path.join(here, 'map.html');
const js = buildSync({ entryPoints: [path.join(here, 'src/map/page.js')], bundle: true, minify: true, format: 'iife', charset: 'utf8', legalComments: 'none', nodePaths: [path.join(lib, 'node_modules')], write: false }).outputFiles[0].text.replace(/<\/script/g, '<\\/script');
fs.writeFileSync(out, fs.readFileSync(path.join(here, 'src/map/page.html'), 'utf8').replace('/*JS*/', () => js)); console.log(out, (fs.statSync(out).size / 1024 | 0) + 'KB');
