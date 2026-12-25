// 地図の当たりを調べる：node tools/map-check.cjs /tmp/b [real home tria athlon]
const { execFileSync, spawnSync } = require('child_process'), path = require('path'), os = require('os'), fs = require('fs');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), out = fs.mkdtempSync(path.join(os.tmpdir(), 'map-')), o = path.join(out, 'map.mjs');
execFileSync(path.join(lib, 'node_modules/.bin/esbuild'), [path.join(here, 'test/map.mjs'), '--bundle', '--platform=node', '--format=esm', '--log-level=warning', '--outfile=' + o], { env: { ...process.env, NODE_PATH: path.join(lib, 'node_modules') }, stdio: 'inherit' });
const s = spawnSync('node', [o, ...process.argv.slice(3)], { stdio: 'inherit' }).status; fs.rmSync(out, { recursive: true }); process.exit(s || 0);
