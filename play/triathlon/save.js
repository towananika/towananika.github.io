// 記録：この端末（localStorage）と、とわなにか統合ログインの人だけサーバー（hibiki/worker/save.js）
// 送るのは町の形と日数だけ。書いた言葉（会話）は、この端末から出さない
(() => {
  'use strict';
  const KEY = 'tri-town-v1', CHAT = 'tri-town-chat', API = 'https://hibiki-sync.jaykim-can.workers.dev/save/';
  const CLOUD = window.TRI_CLOUD === true; // サーバーの置き場ができたら true にする（今は、ログインしても記録は端末だけ）
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const A = { user: undefined, cloud: CLOUD, state: '' };
  A.load = () => { const s = get(KEY); return TRI.okSave(s) ? s : null; };
  A.put = (s) => { s.at = Date.now(); const ok = set(KEY, s); if (CLOUD && A.user) later(); return ok; };
  A.chat = () => { const c = get(CHAT); return Array.isArray(c) ? c.filter((x) => x && typeof x.t === 'string' && typeof x.w === 'string').slice(-40) : []; };
  A.putChat = (c) => set(CHAT, c.slice(-40));
  A.wipe = async () => { if (CLOUD && A.user) await call('wipe'); try { localStorage.removeItem(KEY); localStorage.removeItem(CHAT); } catch (e) {} };
  async function call(action, body) { const t = await window.triToken(); if (!t) throw new Error('login'); const r = await fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify({ game: 'triathlon', ...body }) }); if (!r.ok) throw new Error('http ' + r.status); return r.json(); }
  let timer = 0; const later = () => { clearTimeout(timer); timer = setTimeout(A.sync, 2500); };
  // 新しいほうを残す。返すのは、置きかわった時の記録
  A.sync = async () => { if (!CLOUD || !A.user) return null; const mine = A.load(); try { const o = await call('town', mine ? { s: mine } : {}); A.state = 'ok'; if (TRI.okSave(o.s) && (!mine || o.s.at > mine.at)) { set(KEY, o.s); set(CHAT, []); return o.s; } } catch (e) { A.state = 'ng'; } return null; };
  document.addEventListener('tri-user', (e) => { A.user = e.detail; document.dispatchEvent(new Event('tri-save')); });
  import('/triathlon/login/auth.js?v=0.29').catch(() => { A.user = null; A.state = 'off'; document.dispatchEvent(new Event('tri-save')); });
  window.TRI_SAVE = A;
})();
