// YUYU KANNONDO の投稿予定と予約完了を、オーナーページで読む（サーバーなし。2026-12-01 remitech指定）
// - 予定：YUYU 投稿管理と同じ md（/yuyu/admin/posts-data.js の window.YUYU_MDS を /yuyu/admin/posts.js で読む）
// - 予約完了：YUYU 投稿管理で押した印（同じサイトなので、このブラウザの localStorage 'yuyu-admin-marks'。キーは「2026-12-4:x」「:ig」「:fb」）
//   印はそのブラウザにしか無い。ほかの端末で押した分は出ない
const once = {};
function script(src) {
  return once[src] || (once[src] = new Promise((ok) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ok; document.head.append(s); }));
}
export async function yuyuPlan() {
  await script('/yuyu/admin/posts.js');
  await script('/yuyu/admin/posts-data.js?t=' + Math.floor(Date.now() / 6e5));
  const P = window.YuyuPosts, mds = window.YUYU_MDS || [];
  let marks = {}; try { marks = JSON.parse(localStorage.getItem('yuyu-admin-marks') || '{}') || {}; } catch { marks = {}; }
  const pad = (n) => String(n).padStart(2, '0');
  const months = new Set(), days = {};  // days['2026-12-04'] = { time, x, meta }
  if (P) for (const m of mds) {
    const d = P.parsePosts(m.md); if (!d.month) continue;
    months.add(`${d.year}-${pad(d.month)}`);
    for (const p of d.posts) {
      const k = `${d.year}-${p.month}-${p.day}`;
      days[`${d.year}-${pad(p.month)}-${pad(p.day)}`] = { time: p.time || '09:00', x: !!marks[k + ':x'], meta: !!(marks[k + ':ig'] && marks[k + ':fb']) };
    }
  }
  return { months, days };
}
