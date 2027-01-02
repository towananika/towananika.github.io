// 確かめ：node tools/test.cjs /tmp/b （three と esbuild が入った場所。npm i three@0.188 esbuild）
const { execFileSync, spawnSync } = require('child_process'), path = require('path'), os = require('os'), fs = require('fs');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), out = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-')); let bad = 0;
for (const f of ['phys', 'jump', 'play', 'echo', 'night', 'crew']) { const o = path.join(out, f + '.mjs'); execFileSync(path.join(lib, 'node_modules/.bin/esbuild'), [path.join(here, 'test', f + '.mjs'), '--bundle', '--platform=node', '--format=esm', '--log-level=warning', '--outfile=' + o], { env: { ...process.env, NODE_PATH: path.join(lib, 'node_modules') }, stdio: 'inherit' }); if (spawnSync('node', [o], { stdio: 'inherit' }).status) bad = 1; }
fs.rmSync(out, { recursive: true }); process.exit(bad);
