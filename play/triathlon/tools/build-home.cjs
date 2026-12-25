// 2Dの2ページをまとめる：node tools/build-home.cjs /tmp/b （esbuild が入った場所）→ first.js（最初の1軒）、home.js（灯をともす町）。3Dは使わない。ゲーム本体の worlds.js は作らない
const { execFileSync } = require('child_process'), path = require('path'), lib = path.resolve(process.argv[2] || '/tmp/b'), here = path.join(__dirname, '..');
for (const [dir, out] of [['first', 'first.js'], ['home', 'home.js']]) execFileSync(lib + '/node_modules/.bin/esbuild', [`${here}/src/${dir}/page.js`, '--bundle', '--minify', '--format=iife', '--target=es2020', '--charset=utf8', '--log-level=warning', '--outfile=' + `${here}/${out}`], { stdio: 'inherit' });
