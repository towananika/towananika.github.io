// 乗り物の確かめ：node tools/ride-test.cjs /tmp/b （three と esbuild が入った場所）
const { execFileSync, spawnSync } = require('child_process'), path = require('path'), os = require('os'), fs = require('fs');
const lib = path.resolve(process.argv[2] || '.'), here = path.join(__dirname, '..'), out = fs.mkdtempSync(path.join(os.tmpdir(), 'ride-')), o = path.join(out, 'ride.mjs');
execFileSync(path.join(lib, 'node_modules/.bin/esbuild'), [path.join(here, 'test/ride.mjs'), '--bundle', '--platform=node', '--format=esm', '--log-level=warning', '--outfile=' + o], { env: { ...process.env, NODE_PATH: path.join(lib, 'node_modules') }, stdio: 'inherit' });
const s = spawnSync('node', [o], { stdio: 'inherit' }).status; fs.rmSync(out, { recursive: true }); process.exit(s || 0);
