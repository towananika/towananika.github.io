// 台本と画面の文に、英語がそろっているか：node test/lang.cjs
const fs = require('fs'), path = require('path'), here = path.join(__dirname, '..'), noop = () => {}, el = () => ({ addEventListener: noop, style: {} });
const g = { window: {}, location: { search: '?lang=ja' }, localStorage: { getItem: () => '', setItem: noop }, navigator: { language: 'ja' }, document: { createElement: el, querySelector: () => null } }; new Function(...Object.keys(g), 'URLSearchParams', fs.readFileSync(here + '/lang.js', 'utf8'))(...Object.values(g), URLSearchParams);
const { tr } = g.window.TriLang, JP = /[ぁ-んァ-ヶ一-龠]/; let bad = 0, n = 0; const miss = (f, s) => { bad++; console.log('NG', f, s); };
for (const f of ['nagi', 'ren', 'kaya']) for (const m of fs.readFileSync(`${here}/src/script/${f}.js`, 'utf8').replace(/^\s*\/\/.*$/gm, '').replace(/mayoi: \[.*\],/, '').matchAll(/'([^']*)'/g)) if (JP.test(m[1])) { n++; if (JP.test(tr(m[1]))) miss(f, m[1]); }
for (const s of ['主役はネセマ', '朝の期限：あり（15分で朝）', '2つめの夜のつづきから', 'ビモナを動かす（2）', '目をさまして、ビモナに会う', '駅で、カピマが待っている', '電動スクーターがある。F で乗る', 'この灯は、ネセマがともす', '灯がともった。のこり2つ', '3人まで選べる。いま1人', 'ネセマで夜をはじめる', '2人で歩く', '灯まで 12m（上）', '灯のほうへ 221m', '駅まで 30m', 'ともした灯 1 / 3']) { n++; if (JP.test(tr(s))) miss('画面', s + ' → ' + tr(s)); }
console.log(bad ? `NG ${bad}` : `英語は全部OK（${n}文）`); process.exit(bad ? 1 : 0);
