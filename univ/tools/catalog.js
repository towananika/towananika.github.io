#!/usr/bin/env node
// 科目カタログ（Course Catalog）を作る：catalog/index.html（人が読む）・catalog.json（AI・アプリが読む）・llms.txt（AI 向けの案内）
// 2026-12-03 ひびき「外部ユーザーやAIも訪問して使って良い」。問題と答えは出さない（テストの信頼のため）。
// 2026-12-16 ひびき（総レビューのカード「全学の日本語カタログに作り直す」）：英語学科だけの古い案内をやめ、全学の開講中の科目を学部・学科ごとに日本語で。
//   科目の一覧・番号・区分・学年は app.js の数え方そのもの（uniCount・sjInfo・gen7Of）を使う：サイトを Playwright で開き、中の関数から読む（学部と学科のページ・トップの「開講中の科目」と同じ数になる）。
// 使い方：リポジトリのどこからでも  node univ/tools/catalog.js   （Playwright と Chromium が要る。外のサーバーにはつながない。約20秒）
//   科目を足した・閉じた・名前を変えた月の版が始まった時に動かす。
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..'), U = path.join(ROOT, 'univ');
const URL = 'https://towananika.github.io/univ/';
// 先の月の科目案内を前もって見る：--date=2027-01-01 --out=/tmp/cat（--date だけの時は書き出さずに止まる）
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1] || '', DATE = arg('date'), OUT = arg('out') || U;
if (DATE && OUT === U) { console.error('--date には --out も書いてください（本物の科目案内を先の日付で上書きしないため）'); process.exit(1); }
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});

// サイトの中から読む（app.js は1つの閉じた関数なので、テストの時と同じく最後の route(); の前に窓口を差しこむ）
async function readSite() {
  await new Promise(r => server.listen(0, r)); const B = 'http://localhost:' + server.address().port + '/';
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ serviceWorkers: 'block' });
    await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    await ctx.route('**/univ/app.js', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(path.join(U, 'app.js'), 'utf8').replace(/\n {2}route\(\);\n(?![\s\S]*\n {2}route\(\);\n)/,
      '\n  window.__CAT = { uniCount, sjInfo, KEI, FLD, NOT_DEPT, CLG, FAC_INTRO, DEPT_INTRO, FAC_DEG, CATS, catOf, gen7Of, GEN7, edNm, gaNm, yearOf, endedNow, notReady, PACKS, UNI, today };\n  route();\n') }));
    const p = await ctx.newPage(); if (DATE) await p.clock.setFixedTime(new Date(DATE + 'T10:00:00')); await p.goto(B + 'univ/academics/'); await p.waitForFunction(() => window.__CAT, null, { timeout: 60000 });
    return await p.evaluate(() => {
      const C = window.__CAT, c = C.uniCount(), P = C.PACKS[C.UNI], G = window.LA_JA_G || {}, strip = s => String(s || '').replace(/<[^>]+>/g, '');
      const dn = f => { const x = C.FLD[f] ? C.FLD[f][1] : f; if (C.NOT_DEPT.includes(f)) return x; return /科$|基礎/.test(x) ? x : /学$/.test(x) ? x + '科' : x + '学科'; };   // 学部と学科のページと同じ
      const one = (x, closed) => { const sj = x.sj, g7 = C.GEN7[C.gen7Of(sj)] === sj.id ? C.gen7Of(sj) : '',   // 教養必修はいまの7科目だけ（HUM 100 は前の必修：GEN7_ALT）
        f = String(x.code).split(' ')[0], v = C.edNm(sj) || {}, now = C.today().slice(0, 7), E = (window.TW_ED || {})[sj.id] || {},   // 名前はその月の版（2026-12-25。前は変える前の名前が出た）
        former = Object.keys(E).filter(m => E[m].code && m <= now && now < (+m.slice(0, 4) + 2) + m.slice(4) && sj.code && sj.code !== x.code).map(m => ({ code: sj.code, changed: m })).slice(-1);   // 旧コードは2年間書く（METHOD.md「科目コードの決まり」7）
        return { id: sj.id, code: x.code, f, former, title: v.title || sj.title, titleEn: v.titleT || sj.titleT || null, credits: sj.credits, cat: C.CATS[C.catOf(sj, P)] || sj.cat, gen7: g7 ? C.gaNm(g7) : '',
          year: C.yearOf(x.l), ed: sj.ed || '2026-12', endEd: sj.endEd || null, sub: sj.sub || [], closed: !!closed,
          desc: strip(v.desc || sj.desc), descEn: strip(v.descT || sj.descT) || null, goals: (sj.goals || []).map(g => [G[g[0]] || g[0], g[0]]), units: (sj.units || []).map(u => [u.title, u.titleT || null]), final: !!sj.goals };
      };
      const seen = new Set(), open = c.la.concat(c.en).filter(x => !seen.has(x.sj.id) && seen.add(x.sj.id)).map(x => one(x));
      const ended = C.sjInfo(P).filter(x => x.sj.endEd && C.endedNow(x.sj) && !C.notReady(x.sj)).map(x => one(x, true));
      return { today: C.today(), courses: open, ended, KEI: C.KEI, CLG: C.CLG, FAC_INTRO: Object.fromEntries(Object.entries(C.FAC_INTRO).map(([k, v]) => [k, strip(v[0])])),
        FAC_DEG: C.FAC_DEG, DEPT_INTRO: C.DEPT_INTRO, deptName: Object.fromEntries(Object.keys(C.FLD).map(f => [f, dn(f)])), notDept: C.NOT_DEPT, motto: (C.PACKS.en && C.PACKS.en.about && C.PACKS.en.about.motto) || 'Lux et Nexus' };
    });
  } finally { await b.close(); server.close(); }
}

(async () => {
  const S = await readSite();
  const facOf = f => (S.KEI.find(k => k[2].includes(f)) || S.KEI[S.KEI.length - 1])[0];
  const byCode = (a, b) => a.code.localeCompare(b.code, 'en', { numeric: true });
  const ymJ = e => { const [y, m] = String(e).split('-').map(Number); return `${y}年${m}月`; };
  const order = S.CLG.flatMap(c => c[3]);   // 学部と学科のページと同じ順（教養大学がはじめ）
  const faculties = S.KEI.slice().sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])).map(([id, name, fs]) => {
    const C = S.CLG.find(x => x[3].includes(id)) || [];
    const departments = fs.map(f => ({ code: f, name: S.deptName[f] || f, intro: S.DEPT_INTRO[f] || '', isDept: !S.notDept.includes(f), courses: S.courses.filter(x => x.f === f).sort(byCode) }))
      .concat([{ code: 'etc', name: 'そのほか', intro: '', isDept: false, courses: id === 'gen' ? S.courses.filter(x => !S.KEI.some(k => k[2].includes(x.f))).sort(byCode) : [] }])
      .filter(d => d.courses.length);
    return { id, name, college: C[1] || '', collegeEn: C[2] || '', degree: (S.FAC_DEG[id] || [])[0] || '', intro: S.FAC_INTRO[id] || '', departments };
  }).filter(f => f.departments.length);
  const all = S.courses, nLec = all.reduce((a, x) => a + x.units.length, 0);
  const status = x => x.closed ? 'closed' : x.endEd ? 'closing' : 'open';

  // AI・アプリ向け（英語のキー、名前は日本語と英語の両方）
  const data = {
    school: 'Genrai Academy', schoolJa: '現来書院', motto: S.motto, url: URL, catalog: URL + 'catalog/', asOf: S.today,
    policies: { terms: URL + 'terms/', privacy: URL + 'privacy/', integrity: URL + 'integrity/', requirements: URL + 'students/status/requirements/' },
    language: 'Site and course names in Japanese (titleEn gives English names). Liberal-arts courses can be read in Japanese or English; language departments are taught in the language being learned.',
    accredited: false, cost: 'Listed fees are waived or refunded: learners pay $0.',
    rules: { degree: 'Bachelor only, 120 credits (30 general education)', creditsPerCourse: 3, lecturesForCredit: 14, coursesPerTerm: { max: 6 }, grade: 'Final exam only; 80 = credit (B-). Lecture quizzes are practice.', calendar: 'Quarters: Fall 9/22–12/12, Winter 1/5–3/20, Spring 3/30–6/12, Summer 6/22–8/22. A study term runs through two quarters.', editions: 'Course content may change once a month (edition YYYY-MM); goals and the pass mark never change.' },
    counts: { courses: all.length, lectures: nLec, faculties: faculties.length, departments: faculties.reduce((a, f) => a + f.departments.filter(d => d.isDept).length, 0) },
    faculties: faculties.map(f => ({ id: f.id, name: f.name, college: f.college, collegeEn: f.collegeEn, degree: f.degree,
      departments: f.departments.map(d => ({ code: d.code, name: d.name, isDepartment: d.isDept, courses: d.courses.map(x => ({
        id: x.id, code: x.code, ...(x.former.length ? { formerCodes: x.former } : {}), title: x.title, titleEn: x.titleEn, credits: x.credits, category: x.cat + (x.gen7 ? '（教養必修：' + x.gen7 + '）' : ''), year: x.year, edition: x.ed, status: status(x),
        ...(x.endEd ? { closes: x.endEd, substitutes: x.sub } : {}), description: x.desc || null, outcomes: x.goals.map(g => g[1]), outcomesJa: x.goals.map(g => g[0]),
        lectures: x.units.map(u => u[0]), grading: x.final ? { finalExam: 100, lectureQuizzes: 'practice (missed questions are asked again until answered)' } : { lectureQuizzes: 100 } })) })) })),
    closedCourses: S.ended.map(x => ({ id: x.id, code: x.code, title: x.title, closed: x.endEd, substitutes: x.sub })),
    note: 'Course names, outcomes and lecture titles only. Questions and answers are not published, so that tests stay fair.'
  };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'catalog.json'), JSON.stringify(data, null, 1) + '\n');

  // 人が読むページ（日本語。JS なしで読める静かなページ）
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const tag = x => x.closed ? `<span class="tg off">${ymJ(x.endEd)}に閉講</span>` : x.endEd ? `<span class="tg off">${ymJ(x.endEd)}に閉講予定</span>` : '';
  const course = x => `
      <details class="course" id="${esc(x.id)}">
        <summary><span class="code">${esc(x.code)}</span> <b>${esc(x.title)}</b>${tag(x)}<span class="meta">${x.former.map(o => `旧コード ${esc(o.code)}（${ymJ(o.changed)}に変更） · `).join('')}${x.credits}単位 · ${x.year}年 · ${esc(x.cat)}${x.gen7 ? `（教養必修：${esc(x.gen7)}）` : ''}${x.titleEn ? ` · <span lang="en">${esc(x.titleEn)}</span>` : ''}</span></summary>
        ${x.desc ? `<p>${esc(x.desc)}</p>` : ''}
        ${x.endEd ? `<p class="small">${ymJ(x.endEd)}から新しく登録できません。${x.sub.length ? `要件の代わりの科目：${x.sub.map(id => { const y = all.find(z => z.id === id); return y ? `<a href="#${esc(id)}">${esc(y.code)} ${esc(y.title)}</a>` : esc(id); }).join('・')}。` : ''}受けている学生は、その学期のうちに終えられます。</p>` : ''}
        ${x.goals.length ? `<p class="h">できるようになること</p><ul>${x.goals.map(g => `<li>${esc(g[0])}</li>`).join('')}</ul>` : ''}
        ${x.units.length ? `<p class="h">講（${x.units.length}講・1講 約10分）</p><ol>${x.units.map(u => `<li>${esc(u[0])}</li>`).join('')}</ol>` : ''}
        <p class="h">成績</p><p>${x.final ? '期末試験だけで決まります（80点で単位）。講ごとのクイズは練習で、まちがえた問いだけを、できるまでもう一度。' : '講ごとのクイズで決まります。'} · ${esc(ymJ(x.ed))}版</p>
      </details>`;
  const dept = d => `
    <section class="dept" id="d-${esc(d.code)}">
      <h3>${esc(d.name)}${d.isDept ? '' : ' <span class="small">（学科ではなく、教養科目）</span>'} <span class="small">${d.courses.length}科目</span></h3>
      ${d.intro ? `<p class="can">${esc(d.intro)}</p>` : ''}${d.courses.map(course).join('')}
    </section>`;
  const fac = f => `
  <h2 id="${esc(f.id)}">${esc(f.name)}${f.college ? ` <span class="small">${esc(f.college)}</span>` : ''}</h2>
  ${f.intro ? `<p>${esc(f.intro)}</p>` : ''}${f.degree ? `<p class="small">学位：${esc(f.degree)}</p>` : ''}${f.departments.map(dept).join('')}`;
  const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>科目カタログ · 現来書院</title>
<meta name="description" content="現来書院の開講中の${all.length}科目を、学部・学科ごとに。単位・学年・区分・できるようになること・講の一覧・成績のつけ方。">
<link rel="alternate" type="application/json" href="../catalog.json" title="Course catalog (JSON)">
<link rel="icon" href="../logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="../fonts/noto.css">
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="../policy.css">
<style>
.doc details.course { border-bottom: 1px solid var(--line); padding: 10px 0; }
.doc details.course summary { cursor: pointer; line-height: 1.5; }
.doc details.course[open] summary { margin-bottom: 6px; }
.doc .code { font: 600 13px/1 ui-monospace, Menlo, Consolas, monospace; color: var(--muted); }
.doc .meta { display: block; font-size: 13px; color: var(--muted); margin: 2px 0 0 0; }
.doc .h { margin: 10px 0 2px; font-weight: 700; font-size: 14px; }
.doc details.course ul, .doc details.course ol { margin: 0; }
.doc h3 { font-size: 17px; margin: 22px 0 2px; }
.doc .can { margin: 0 0 6px; color: var(--muted); font-size: 14px; }
.doc .tg { display: inline-block; margin-left: 6px; padding: 0 6px; border: 1px solid var(--line); border-radius: 4px; font-size: 12px; color: var(--muted); }
.doc .jump { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 15px; }
</style>
</head>
<body>
<main class="doc">
  <p class="crest"><img src="../seal.svg" alt="">現来書院 · ${esc(S.motto)}</p>
  <h1>科目カタログ</h1>
  <p class="meta">${esc(S.today.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日'))}時点 · 開講中 ${all.length}科目 · ${data.counts.faculties}学部 · 講 ${nLec}</p>
  <p class="lead">現来書院で、いまとれる科目のすべてです。学部・学科ごとに並べています。科目を押すと、できるようになること・講の一覧・成績のつけ方が出ます。どの科目も、入学すればだれでもとれます。</p>
  <p><a href="../">現来書院</a> · <a href="../academics/">学部と学科</a> · <a href="../students/status/requirements/">卒業要件</a> · <a href="../admissions/">入学</a></p>
  <h2>学びの決まり（要点）</h2>
  <table>
    <tr><th>学位</th><td>学士（120単位）。うち教養30単位。学位の名前は主専攻の学部で決まります</td></tr>
    <tr><th>科目</th><td>1科目3単位（週 約3時間）。14講以上ある科目で単位がとれます。1講は約10分</td></tr>
    <tr><th>成績</th><td>期末試験だけで決まり、80点で単位（B-）。講のクイズは練習です</td></tr>
    <tr><th>1学期</th><td>同時に6科目（18単位）まで（履修済みの科目は数えない）。学年暦は年4回（秋・冬・春・夏）。学期は成績表の区切りで、週と期限は科目ごと：足した週が1週目、15週（14講と期末）が目安、期限はそのあと4週</td></tr>
    <tr><th>版</th><td>科目の中身は月の区切りでだけ変わります（例：2026年12月版）。目標と合格の基準は変わりません</td></tr>
  </table>
  <p class="jump">${faculties.map(f => `<a href="#${esc(f.id)}">${esc(f.name)}（${f.departments.reduce((a, d) => a + d.courses.length, 0)}）</a>`).join('')}</p>
${faculties.map(fac).join('\n')}
${S.ended.length ? `  <h2 id="closed">閉講した科目</h2>
  <p>もう登録できない科目です。とったことのある学生の成績と証明書には、そのまま残ります。</p>
  <ul>${S.ended.map(x => `<li><span class="code">${esc(x.code)}</span> ${esc(x.title)}（${ymJ(x.endEd)}に閉講${x.sub.length ? '・代わり：' + x.sub.map(id => esc((all.find(z => z.id === id) || { code: id }).code)).join('・') : ''}）</li>`).join('')}</ul>` : ''}
  <h2>AI・アプリの方へ</h2>
  <p>同じ内容を <a href="../catalog.json">catalog.json</a> に、AI への短い案内を <a href="../llms.txt">llms.txt</a> に置いています。AI はこのページを読み、人の学びを手伝ってかまいません。テストの公平のため、問いと答えは出していません。</p>
  <p class="small">現来書院は、まだ公的な認定を受けていません。単位・学位・GPA は、学びの正直な記録です。</p>
  <nav class="pol"><a href="../">現来書院</a><a href="../terms/">利用規約</a><a href="../privacy/">プライバシーポリシー</a><a href="../integrity/">学業上の誠実さの規定</a></nav>
</main>
</body>
</html>
`;
  fs.mkdirSync(path.join(OUT, 'catalog'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'catalog/index.html'), html);

  // AI 向けの案内（llms.txt）。数だけここで入れかえる
  const llms = `# Genrai Academy

> An online academy where every course starts from a real story: liberal arts, psychology, philosophy, AI, Korea/Japan/China studies, and English. It opens in March 2027 and is in pre-open now (credits carry over). Motto: ${S.motto}. Run by one person. No ads, no tracking.

Genrai Academy (現来書院) is a web app at ${URL}. Lessons are short rounds played in the browser. The university site is in Japanese. Liberal-arts courses can be read in Japanese or English; language departments are taught in the language being learned. Anyone may study, with or without signing in. Without signing in, records stay in the learner's own browser.

## What you can read
- [Course Catalog](${URL}catalog/): every open course by faculty and department, with credits, year, category, outcomes, lectures and grading (in Japanese)
- [catalog.json](${URL}catalog.json): the same catalog as JSON, with English titles and outcomes (${all.length} open courses, ${nLec} lectures)
- [Faculties and departments](${URL}academics/)
- [Terms of Use](${URL}terms/)
- [Privacy Policy](${URL}privacy/)
- [Academic Integrity Policy](${URL}integrity/)

## Rules for AI
- AI may visit, read these pages, and use Genrai to help a person learn: explain a course, plan study, practice with them.
- Grades belong to the person who did the work. An AI must not take quizzes or tests for a person. A record made that way is not that person's grade, and it breaks the Academic Integrity Policy.
- Questions and answers are not published, so that tests stay fair. Please do not collect or republish them.
- Genrai is not an accredited university. Its credits and degrees are its own records of learning.

## Facts
- Calendar: quarters (Fall 9/22–12/12, Winter 1/5–3/20, Spring 3/30–6/12, Summer 6/22–8/22). A study term runs through two quarters. Up to 6 courses (18 credits) at a time; completed courses do not count.
- Degrees: bachelor's only, 120 credits (30 general education, the rest major and optional minor). Courses with 14 or more lectures give credit.
- Department of English levels: Year 1 A1 to A2, Year 2 B1 to B2, Year 3 C1, Year 4 C1+ (specialist English and a senior thesis).
- Pass mark: 80 (B-). A 93, A- 90, B+ 87, B 83.
- Cost: listed fees (application $15, enrollment $25, tuition $300 a term) are all waived or refunded, so learners pay $0.
`;
  fs.writeFileSync(path.join(OUT, 'llms.txt'), llms);
  console.log('catalog:', data.counts, 'closed:', S.ended.length);
})().catch(e => { console.error(e); process.exit(1); });
