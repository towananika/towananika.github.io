// 地形だけの土地：高さが基本地図と合うか、歩けるか、水の上を押しても陸に立つか
import { start, dry, shore, CAMP } from '../src/start.js'; import { high, water } from '../src/land/base.js';
let bad = 0; const ok = (n, c, v = '') => { console.log(c ? 'OK' : 'NG', n, v); if (!c) bad++; };
const t = performance.now(), w = start(); ok('組み立て', true, (performance.now() - t).toFixed(0) + 'ms'); let far = 0, bank = 0; for (let x = -440; x < 520; x += 17) for (let z = -400; z < 360; z += 13) if (dry(x, z)) { const e = Math.abs(w.P.at(x, z) - high(x, z)); let wet = false; for (let i = -8; i <= 8; i += 2) for (let j = -8; j <= 8; j += 2) if (water(x + i, z + j)) wet = true; if (wet) bank = Math.max(bank, e); else far = Math.max(far, e); }
ok('陸の高さが、基本地図と合う（水から8mより遠い所の、差の最大）', far < 0.6, far.toFixed(2) + 'm'); console.log('   水ぎわ8mの中は、底を下げた分だけ低い。最大', bank.toFixed(2) + 'm');
ok('野営の場所は陸', dry(...CAMP)); let n = 0, k = 0; for (let x = -460; x <= 540; x += 40) for (let z = -420; z <= 380; z += 40) { n++; if (dry(...shore(x, z))) k++; } ok('どこを押しても陸に立つ', n === k, `${k}/${n}`); ok('こわれた値は、野営の場所へ', shore(NaN, 1) === CAMP);
process.exit(bad);
