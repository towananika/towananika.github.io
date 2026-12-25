// アサと新しいキャラを焼く：src/asa.js・src/who-new.js（見た目）→ hero.bin。焼くしくみは play/tools/bake-lite.cjs をそのまま使い、読む見た目だけを差しかえる
// 使い方：mkdir -p /tmp/b && cd /tmp/b && npm i three@0.188 @pixiv/three-vrm@3.7 esbuild meshoptimizer、その後 node play/triathlon/tools/bake-hero.cjs /tmp/b
// そのあと tools/frame.mjs で、線で描くための frame.bin にまとめる（ゲームが読むのは frame.bin だけ）
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const nm = path.resolve(process.argv[2] || '/tmp/b'), here = path.join(__dirname, '..'), root = path.join(here, '../..'), tmp = here + '/_asa.js', job = root + '/play/tools/_bake-hero.cjs';
const env = Object.assign({}, process.env, { NODE_PATH: [nm + '/node_modules', process.env.NODE_PATH].filter(Boolean).join(':'), OUT: here + '/hero.bin' });
try {
  execFileSync(nm + '/node_modules/.bin/esbuild', [here + '/src/asa.js', '--bundle', '--format=esm', '--outfile=' + tmp], { env, stdio: 'inherit' });
  fs.writeFileSync(job, fs.readFileSync(root + '/play/tools/bake-lite.cjs', 'utf8').replaceAll('/play/light/run/chara/vrm.js', '/play/triathlon/_asa.js'));
  execFileSync(process.execPath, [job, nm, 'asa,chika,aki,mio,saki,tomo,nagi,ren,kaya,shino,ritsu,maki,taku,sou,kai'], { env, stdio: 'inherit' });
} finally { for (const f of [tmp, job]) if (!process.env.KEEP || f === job) fs.rmSync(f, { force: true }); }
