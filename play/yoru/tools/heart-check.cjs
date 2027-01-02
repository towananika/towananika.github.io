// 心臓と息の確かめ：node tools/heart-check.cjs /tmp/b （esbuild が入った場所）
const { execFileSync } = require('child_process'), path = require('path'), os = require('os'), fs = require('fs'), lib = path.resolve(process.argv[2] || '/tmp/b'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'heart-')), out = path.join(dir, 'heart.mjs');
execFileSync(path.join(lib, 'node_modules/.bin/esbuild'), [path.join(__dirname, '../test/heart.mjs'), '--bundle', '--platform=node', '--format=esm', '--log-level=warning', '--outfile=' + out], { stdio: 'inherit' });
let bad = 0; try { execFileSync('node', [out], { stdio: 'inherit' }); } catch (e) { bad = 1; } fs.rmSync(dir, { recursive: true }); process.exit(bad);
