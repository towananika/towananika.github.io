// 投稿管理の共有リンク（2026-12-30 remitech「共有リンクを作って」）。オーナーにだけボタンを出す。
// 選んでいるプロジェクトのリンクを作る・コピーする・止める。開く側は /remitech/share/posts/、サーバーは /board/posts-shares（worker/posts-shares.mjs）
import { tr } from '/remitech/owner/owner-nav.js?v=17';
const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev').replace(/\/chores.*$/, ''); } catch { return 'https://remitech-chores.jaykim-can.workers.dev'; } })();
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const day = (t) => new Date(t + 9 * 36e5).toISOString().slice(0, 10).replaceAll('-', '/');
const url = (tk) => location.origin + '/remitech/share/posts/#' + tk;
async function api(body) {
  const tk = window.triToken ? await window.triToken() : ''; if (!tk) throw new Error('login');
  const r = await fetch(API + '/board/posts-shares', { method: body ? 'POST' : 'GET', cache: 'no-store', headers: { Authorization: 'Bearer ' + tk, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.shares) throw new Error(j.error || r.status); return j;
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const a = el('textarea'); a.value = text; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok;
}
// btn＝開くボタン、box＝中身を出す所、now() ＝ { id, name }（いま選んでいるプロジェクト）。プロジェクトを変えたら返り値の draw を呼ぶ
export function mountShares(btn, box, now) {
  let list = null, ask = '', say = '', busy = false;
  const act = (label, fn, main) => { const b = el('button', 'btn' + (main ? ' main' : ''), label); b.type = 'button'; b.disabled = busy; b.onclick = fn; return b; };
  const run = async (body, done) => { busy = true; say = ''; draw(); try { const j = await api(body); list = j.shares; await done(j); } catch { say = tr('できませんでした。少ししてからもう一度押してください。', '처리하지 못했습니다. 잠시 후 다시 눌러 주세요.'); } busy = false; draw(); };
  function draw() {
    if (box.hidden || !list) return;
    const p = now(), mine = list.filter((v) => v.state === 'open' && v.project === p.id), out = [];
    const keep = box.querySelector('input')?.value || '', kd = box.querySelector('select')?.value || '30';
    out.push(el('h2', '', tr(`${p.name} の共有リンク`, `${p.name} 공유 링크`)), el('p', '', tr('リンクを知っている人は、ログインなしでこのプロジェクトの投稿文・リプの文・選んだ画像を見られます。変更はできません。メモ・ほかの案・ほかのプロジェクトは見えません。', '링크를 아는 사람은 로그인 없이 이 프로젝트의 게시 문구·답글 문구·선택한 이미지를 볼 수 있습니다. 변경은 할 수 없습니다. 메모·다른 시안·다른 프로젝트는 보이지 않습니다.')));
    const f = el('div', 'f'), n = el('input'), s = el('select'); n.maxLength = 40; n.value = keep; n.placeholder = tr('だれに渡すか（メモ）', '누구에게 줄지 (메모)'); n.setAttribute('aria-label', n.placeholder); s.setAttribute('aria-label', tr('期限', '기한'));
    [[7, tr('7日', '7일')], [30, tr('30日', '30일')], [90, tr('90日', '90일')], [0, tr('無期限', '무기한')]].forEach(([v, t]) => { const o = el('option', '', t); o.value = v; s.append(o); }); s.value = kd;
    f.append(n, s, act(tr('リンクを作ってコピー', '링크 만들고 복사'), () => run({ op: 'make', project: p.id, days: +s.value, note: n.value }, async (j) => { box.querySelector('input').value = ''; say = await copy(url(j.token)) ? tr('作ってコピーしました', '만들고 복사했습니다') : tr('作りました。下の「コピー」を押してください', '만들었습니다. 아래 「복사」를 눌러 주세요'); }), true)); out.push(f);
    if (mine.length) {
      const ul = el('ul'); mine.forEach((v) => {
        const li = el('li'), end = v.exp ? tr(`${day(v.exp)} まで`, `${day(v.exp)}까지`) : tr('無期限', '무기한');
        li.append(el('span', 'g', v.note || tr('メモなし', '메모 없음')), el('span', '', end));
        if (ask === v.id) li.append(el('span', 'q', tr('止めると、このリンクはもう開けません。', '중지하면 이 링크는 더 이상 열 수 없습니다.')), act(tr('止める', '중지'), () => { ask = ''; run({ op: 'revoke', id: v.id }, () => { say = tr('止めました', '중지했습니다'); }); }, true), act(tr('やめる', '취소'), () => { ask = ''; draw(); }));
        else { const a = el('a', 'btn', tr('開く', '열기')); a.href = url(v.token); a.target = '_blank'; a.rel = 'noopener'; li.append(act(tr('コピー', '복사'), async () => { say = await copy(url(v.token)) ? tr('コピーしました', '복사했습니다') : tr('コピーできませんでした', '복사하지 못했습니다'); draw(); }), a, act(tr('止める', '중지'), () => { ask = v.id; draw(); })); }
        ul.append(li);
      }); out.push(ul);
    }
    const st = el('p', 'say', say); st.setAttribute('role', 'status'); out.push(st); box.replaceChildren(...out);
  }
  btn.onclick = () => { box.hidden = !box.hidden; btn.setAttribute('aria-expanded', String(!box.hidden)); say = ask = ''; draw(); };
  return { draw: () => { ask = say = ''; draw(); }, async user(u) { btn.hidden = true; if (!u) { box.hidden = true; list = null; return; } try { list = (await api()).shares; btn.hidden = false; draw(); } catch {} } };   // オーナーでなければ 403 なので出さない
}
