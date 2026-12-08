// 組織図の「文の形」と中身（{ sections }）の行き来（2026-12-08）。オーナーが編集の窓で書く形：
//   # 代表                         ← 「#」で始まる行が段（枠が3つまでの段は真ん中に大きく出る）
//   代表: Aさん(総括)               ← 「枠の名前: 人(立場), 人(立場)」。立場は省ける。区切りは , 、 のどれでも
//   MM: Bさん, Cさん
// 名前や役職はこのファイルに書かない（公開リポジトリ）。中身はサーバーの board:org にだけ置く
const PAREN = { '(': ')', '（': '）' };
function splitMembers(s) {
  const out = []; let cur = '', depth = 0;
  for (const ch of s) {
    if (ch in PAREN) depth++;
    else if (ch === ')' || ch === '）') depth = Math.max(0, depth - 1);
    if (!depth && (ch === ',' || ch === '、' || ch === '，')) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}
function member(s) {
  const m = /^(.*?)[(（](.*)[)）]$/.exec(s);
  return m && m[1].trim() ? { name: m[1].trim(), pos: m[2].trim() } : { name: s, pos: '' };
}
export function parseOrg(text) {
  const sections = []; let sec = null;
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    if (/^[#＃]/.test(line)) { sec = { name: line.replace(/^[#＃]+/, '').trim(), boxes: [] }; sections.push(sec); continue; }
    if (!sec) { sec = { name: '', boxes: [] }; sections.push(sec); }
    const i = line.search(/[:：]/);
    const name = (i < 0 ? line : line.slice(0, i)).trim();
    const members = i < 0 ? [] : splitMembers(line.slice(i + 1)).map(member);
    if (name) sec.boxes.push({ name, members });
  }
  return { sections: sections.filter((s) => s.boxes.length) };
}
export function formatOrg(org) {
  return ((org && org.sections) || []).map((s) => [`# ${s.name}`, ...s.boxes.map((b) => `${b.name}: ${b.members.map((m) => (m.pos ? `${m.name}(${m.pos})` : m.name)).join(', ')}`)].join('\n')).join('\n\n');
}
// 人ごと：名前 → [{ section, box, pos }]（出てくる順）
export function byPerson(org) {
  const map = new Map();
  for (const s of (org && org.sections) || []) for (const b of s.boxes) for (const m of b.members) {
    if (!map.has(m.name)) map.set(m.name, []);
    map.get(m.name).push({ section: s.name, box: b.name, pos: m.pos });
  }
  return [...map].map(([name, roles]) => ({ name, roles }));
}
