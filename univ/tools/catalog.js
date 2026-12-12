// 科目案内（Course Catalog）を data/en.js から作る：catalog/index.html（人が読む）と catalog.json（AI・アプリが読む）
// 2026-12-03 ひびき「外部ユーザーやAIも訪問して使って良い」。問題と答えは出さない（テストの信頼のため）。科目名・目標・島の名前・成績の付け方だけ
// 使い方：univ フォルダで  node tools/catalog.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'data/en.js'));
fs.readdirSync(path.join(ROOT, 'data')).filter(f => /^c-eng.*\.js$/.test(f)).forEach(f => require(path.join(ROOT, 'data', f)));   // 英語学科の科目で別ファイルのもの（ENG 120 など）
const P = window.LANG_PACKS.en;
const URL = 'https://towananika.github.io/univ/';

// 番号は app.js の sjInfo と同じ決め方（100番台＝A1・A2、200＝B1、300＝B2、400＝C1 以上。教養は GEN）
const band = { A1: 100, A2: 100, B1: 200, 'B1+': 200, B2: 300, 'B2+': 300 }, seen = {};
const CAT = { req: 'Major requirement', maj: 'Major elective', gen: 'General education', min: 'Minor' };
const AREA = { arts: 'Arts', society: 'Society', science: 'Science', culture: 'Culture', language: 'World languages' };
function grading(sj) {   // app.js の gradingOf と同じ
  if (sj.grading) return sj.grading;
  if (!sj.goals) return { quiz: 100, final: 0 };
  return { quiz: 0, final: 100 };   // 小テストは練習（80% で次へ・何回でも）、成績は期末だけ（2026-12-05）
}
const terms = P.levels.map((l, i) => {
  const [standing, season] = String(l.titleT || '').split(' · ');
  return {
    id: l.id, term: i + 1, year: Math.ceil((i + 1) / 2), standing, season, level: l.cefr || null,
    goal: l.lifeT || null, canDo: l.canT || null,
    courses: l.subjects.map(sj => {
      const lv = sj.cefr || l.cefr || 'C1', b = band[lv] || 400; if (!sj.code) seen[b] = (seen[b] || 0) + 1;
      // 14講そろうまで準備中（2026-12-06 ひびき「講座は14講とテストが用意されるまでは準備中または非表示にして」。app.js の notReady と同じ）
      const units = sj.units || [], ready = units.length >= 14 && !sj.soon, g = grading(sj);
      return {
        id: sj.id, code: sj.code || ((sj.cat === 'gen' ? 'GEN ' : 'ENG ') + (b + seen[b]) + (sj.hard ? 'H' : '')),
        title: sj.titleT || sj.title, credits: sj.credits, category: (CAT[sj.cat] || sj.cat) + (sj.variety ? ' (variety)' : ''), area: sj.area ? (AREA[sj.area] || sj.area) : null,
        description: sj.descT || null,
        // 閉講（2026-12-12、app.js の endedNow と同じ）：今の科目案内では inactive と書き、閉じた月と代わりの科目を出す（アメリカの大学の inactive course）
        level: lv, status: sj.endEd && new Date().toISOString().slice(0, 7) >= sj.endEd ? 'inactive' : ready ? 'open' : 'coming soon', ...(sj.endEd ? { closed: sj.endEd, substitutes: sj.sub || [] } : {}),
        outcomes: ready ? (sj.goals || units.map(u => [u.titleT || u.title])).map(x => x[0]) : [],
        lessons: units.map(u => u.titleT || u.title),
        grading: ready ? (sj.goals ? { weeklyQuizzes: g.quiz, finalExam: g.final } : { weeklyQuizzes: 100, finalExam: 0 }) : null
      };
    })
  };
});
const degrees = P.degrees.map(d => ({ id: d.id, title: d.titleT, afterTerms: d.after, totalCredits: d.total, majorRequired: d.req, majorElective: d.maj, generalEducation: d.gen, minor: d.min || 0, coreCourses: d.core }));
const all = terms.flatMap(t => t.courses);
const data = {
  school: 'Towana University', motto: P.about.motto, mission: P.about.missionT, department: P.deptT || 'Department of English',
  url: URL, catalog: URL + 'catalog/', policies: { terms: URL + 'terms/', privacy: URL + 'privacy/', integrity: URL + 'integrity/' },
  cost: 'free', accredited: false, language: 'English (the whole school is taught in English)',
  rules: { coursesPerTerm: { recommended: 6 }, creditsPerTerm: { recommended: 18, onTime: 15, fullTimeMin: 12, max: 18 }, passMark: 80, letterGrades: { A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80 } },
  degrees, terms,
  counts: { courses: all.length, open: all.filter(c => c.status === 'open').length, lessons: all.reduce((a, c) => a + c.lessons.length, 0) },
  note: 'Course names, outcomes and lesson titles only. Questions and answers are not published, so that tests stay fair.'
};
fs.writeFileSync(path.join(ROOT, 'catalog.json'), JSON.stringify(data, null, 1) + '\n');

// 人が読むページ
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const deg = degrees.map(d => `<tr><th>${esc(d.title)}</th><td>${d.totalCredits} credits: ${d.majorRequired} major required, ${d.majorElective} major elective, ${d.generalEducation} general education${d.minor ? `, ${d.minor} minor` : ''}, the rest free electives. Usually ${d.afterTerms} terms.</td></tr>`).join('');
const course = c => `
    <details class="course" id="${esc(c.id)}">
      <summary><span class="code">${esc(c.code)}</span> <b>${esc(c.title)}</b> <span class="meta">${c.credits} cr · ${esc(c.category)}${c.area ? ' · ' + esc(c.area) : ''} · ${esc(c.level)}${c.status === 'open' ? '' : ' · <em>coming soon</em>'}</span></summary>
      ${c.description ? `<p>${esc(c.description)}</p>` : ''}
      ${c.outcomes.length ? `<p class="h">You will be able to</p><ul>${c.outcomes.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
      ${c.lessons.length ? `<p class="h">Lessons</p><ol>${c.lessons.map(o => `<li>${esc(o)}</li>`).join('')}</ol>` : ''}
      ${c.grading ? `<p class="h">Grading</p><p>${c.grading.weeklyQuizzes ? `Weekly quizzes ${c.grading.weeklyQuizzes}%${c.grading.finalExam ? ` · Final exam ${c.grading.finalExam}%` : ''}` : 'Weekly quizzes: practice, 80% to move on, retake any time · Grade from the final exam'} · Pass at 80 (B-)</p>` : ''}
    </details>`;
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Course Catalog · Towana University</title>
<meta name="description" content="Every course at Towana University, a free online school for English: levels A1 to C1, credits, what you will be able to do, lessons and grading.">
<link rel="alternate" type="application/json" href="../catalog.json" title="Course catalog (JSON)">
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="../policy.css">
<style>
.doc details.course { border-bottom: 1px solid var(--line); padding: 10px 0; }
.doc details.course summary { cursor: pointer; line-height: 1.45; }
.doc .code { font: 600 13px/1 ui-monospace, Menlo, Consolas, monospace; color: var(--muted); }
.doc .meta { display: block; font-size: 13px; color: var(--muted); margin: 2px 0 0 0; }
.doc .h { margin: 10px 0 2px; font-weight: 700; font-size: 14px; }
.doc details.course ul, .doc details.course ol { margin: 0; }
.doc h3 { font-family: var(--serif); font-size: 17px; margin: 18px 0 2px; }
.doc .can { margin: 0 0 6px; color: var(--muted); font-size: 14px; }
</style>
</head>
<body>
<main class="doc">
  <p class="crest"><img src="../logo.svg" alt="">Towana University · Lux et Nexus</p>
  <h1>Course Catalog</h1>
  <p class="meta">Department of English · ${data.counts.courses} courses · ${data.counts.open} open now</p>
  <p class="lead">Towana University is a free online school. Anyone can study here, with or without signing in. This page lists every course, from the first word (A1) to specialist English (C1). <a href="../">Start studying</a></p>
  <h2>Degrees</h2>
  <table>${deg}</table>
  <p class="small">We suggest 6 courses (18 credits) a term. 15 credits a term keeps the associate degree on time, 12 is the full-time minimum, and 18 is the most. Each course is 3 credits unless noted. Lessons are short rounds you play in the browser. Towana is not an accredited university; its credits are its own record of your learning (see the <a href="../terms/">Terms of Use</a>).</p>
${[1, 2, 3, 4].map(y => `  <h2>Year ${y}</h2>
${terms.filter(t => t.year === y).map(t => `  <h3>${esc(t.standing)} · ${esc(t.season)}${t.level ? ` (${esc(t.level)})` : ''}</h3>
  ${t.canDo ? `<p class="can">Goal: ${esc(t.canDo)}.</p>` : ''}${t.courses.map(course).join('')}`).join('\n')}`).join('\n')}
  <h2>For AI and apps</h2>
  <p>The same catalog is at <a href="../catalog.json">catalog.json</a>, and a short guide for AI is at <a href="../llms.txt">llms.txt</a>. AI may read these pages and help people learn. Questions and answers are not published here, so that tests stay fair.</p>
  <nav class="pol"><a href="../">Towana University</a><a href="../terms/">Terms of Use</a><a href="../privacy/">Privacy Policy</a><a href="../integrity/">Academic Integrity</a></nav>
</main>
</body>
</html>
`;
fs.mkdirSync(path.join(ROOT, 'catalog'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'catalog/index.html'), html);

// AI 向けの案内（llms.txt）
const llms = `# Towana University

> A free online school for languages. The Department of English takes learners from zero (A1) to B2 in two years, and to C1 in four. Motto: ${P.about.motto}. Run by one person. No ads, no tracking.

Towana University is a web app at ${URL}. Lessons are short rounds played in the browser. The whole school is taught in English. Anyone may study, with or without signing in. Without signing in, records stay in the learner's own browser.

## What you can read
- [Course Catalog](${URL}catalog/): every course, its level, credits, outcomes, lessons and grading
- [catalog.json](${URL}catalog.json): the same catalog as JSON (${data.counts.courses} courses, ${data.counts.open} open)
- [Terms of Use](${URL}terms/)
- [Privacy Policy](${URL}privacy/)
- [Academic Integrity Policy](${URL}integrity/)

## Rules for AI
- AI may visit, read these pages, and use Towana to help a person learn: explain a course, plan study, practice with them.
- Grades belong to the person who did the work. An AI must not take quizzes or tests for a person. A record made that way is not that person's grade, and it breaks the Academic Integrity Policy.
- Questions and answers are not published, so that tests stay fair. Please do not collect or republish them.
- Towana is not an accredited university. Its credits and degrees are its own records of learning.

## Facts
- Terms: 8 (Fall and Spring). We suggest 6 courses (18 credits) a term; 15 credits keeps you on time, 18 is the most.
- Degrees: Associate of Arts in English (60 credits), Bachelor of Arts in English (120 credits).
- Levels: Year 1 A1 to A2, Year 2 B1 to B2, Year 3 C1, Year 4 C1+ (specialist English and a senior thesis).
- Pass mark: 80 (B-). A 93, A- 90, B+ 87, B 83.
- Cost: free.
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);
console.log('catalog:', data.counts);
