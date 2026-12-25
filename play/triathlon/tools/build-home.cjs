// 灯をともす町（home.html）だけを、まとめる：node tools/build-home.cjs /tmp/b （esbuild が入った場所）→ home.js。3Dは使わない。ゲーム本体の worlds.js は作らない
const { execFileSync } = require('child_process'), path = require('path'), lib = path.resolve(process.argv[2] || '/tmp/b'), here = path.join(__dirname, '..');
execFileSync(lib + '/node_modules/.bin/esbuild', [here + '/src/home/page.js', '--bundle', '--minify', '--format=iife', '--target=es2020', '--charset=utf8', '--log-level=warning', '--outfile=' + here + '/home.js'], { stdio: 'inherit' });
