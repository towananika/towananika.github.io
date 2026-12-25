// 心臓と息を見るページだけを、まとめる：node tools/build-heart.cjs /tmp/b （three と esbuild が入った場所）→ heart.js。ゲーム本体の worlds.js は作らない
const { execFileSync } = require('child_process'), path = require('path'), lib = path.resolve(process.argv[2] || '/tmp/b'), here = path.join(__dirname, '..');
execFileSync(lib + '/node_modules/.bin/esbuild', [here + '/src/heart-page.js', '--bundle', '--minify', '--format=iife', '--target=es2020', '--legal-comments=eof', '--log-level=warning', '--outfile=' + here + '/heart.js'], { env: { ...process.env, NODE_PATH: lib + '/node_modules' }, stdio: 'inherit' });
