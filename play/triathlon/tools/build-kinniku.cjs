// 腕と脚の起伏をくらべるページ（kinniku.html）をまとめる：node tools/build-kinniku.cjs /tmp/b （three と esbuild が入った場所）→ kinniku.js
const { execFileSync } = require('child_process'), path = require('path'), lib = path.resolve(process.argv[2] || '/tmp/b'), here = path.join(__dirname, '..');
execFileSync(lib + '/node_modules/.bin/esbuild', [here + '/src/kinniku.js', '--bundle', '--minify', '--format=iife', '--target=es2020', '--legal-comments=eof', '--log-level=warning', '--outfile=' + here + '/kinniku.js'], { env: { ...process.env, NODE_PATH: lib + '/node_modules' }, stdio: 'inherit' });
