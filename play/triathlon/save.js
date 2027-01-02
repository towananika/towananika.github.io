// 記録：この端末（localStorage）と、とわなにか統合ログインの人だけサーバー（hibiki/worker/save.js）
// 送るのは町の形と日数だけ。書いた言葉（会話）は、この端末から出さない
(() => {
  'use strict';
  const KEY = 'tri-town-v1', CHAT = 'tri-town-chat', WHO = 'tri-town-who', API = 'https://hibiki-sync.jaykim-can.workers.dev/save/';
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const A = { user: undefined, state: '' };
  A.load = () => { const s = get(KEY); if (!TRI.okSave(s)) return null; if (!s.born) { s.born = Date.now(); set(KEY, s); } return s; };
  A.put = (s, quiet) => { s.at = Date.now(); const ok = set(KEY, s); if (A.user && !quiet) later(); return ok; }; // quiet は、時間が進んだだけの時（サーバーへは送らない）
  A.chat = () => { const c = get(CHAT); return Array.isArray(c) ? c.filter((x) => x && typeof x.t === 'string' && typeof x.w === 'string').slice(-40) : []; };
  A.putChat = (c) => set(CHAT, c.slice(-40));
  A.wipe = async () => { if (A.user) await call('wipe'); try { localStorage.removeItem(KEY); localStorage.removeItem(CHAT); } catch (e) {} };
  async function call(action, body, last) { const t = await window.triToken(); if (!t) throw new Error('login'); const r = await fetch(API + action, { method: 'POST', keepalive: !!last, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify({ game: 'triathlon', ...body }) }); if (!r.ok) throw new Error('http ' + r.status); return r.json(); }
  const ring = () => document.dispatchEvent(new Event('tri-save')); // game.js が聞いて、A.sync をよぶ
  // 閉じる時や、ほかの画面へ行く時は、最後の日をすぐ送る（ほかの端末で、いない間の分を進めるため）
  A.leave = () => { if (!A.user) return; clearTimeout(timer); const s = A.load(); if (s) call('town', { s }, true).catch(() => {}); };
  let timer = 0; const later = () => { clearTimeout(timer); timer = setTimeout(ring, 2500); };
  // この端末の町が、だれの町か（ログインの番号）。別の人がログインした時に、前の人の町をその人の記録へまぜないため
  const uidOf = (t) => { try { return JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub || ''; } catch (e) { return ''; } };
  // 残すほうをサーバーが決める。返すのは、この端末の町が置きかわった時の記録。町がなくなった時は { gone: true }
  A.sync = async () => {
    if (!A.user) return null;
    try {
      const uid = uidOf(await window.triToken()), who = get(WHO), other = !!(who && uid && who !== uid), sent = other ? null : A.load();
      const o = await call('town', sent ? { s: sent } : {}), now = A.load(); A.state = 'ok'; set(WHO, uid);
      if (TRI.okSave(o.s) && (other || !now || o.s.born !== now.born || o.s.at > now.at)) { set(KEY, o.s); set(CHAT, []); return o.s; }
      if (other) { localStorage.removeItem(KEY); localStorage.removeItem(CHAT); return { gone: true }; }
    } catch (e) { A.state = 'ng'; }
    return null;
  };
  addEventListener('visibilitychange', () => { if (!document.hidden && A.user) ring(); }); // ほかの端末で進んだ分を、もどった時に受けとる
  document.addEventListener('tri-user', (e) => { A.user = e.detail; ring(); });
  // ログインのしくみは、前にログインした人はすぐ、ほかの人は会話か記録を開いた時に読む（地図を軽いままにする）
  let asked = 0; A.login = () => { if (asked++) return; import('/triathlon/login/auth.js?v=0.29').catch(() => { A.user = null; A.state = 'off'; ring(); }); };
  if (!window.TRI_TALK || get(WHO)) A.login();
  window.TRI_SAVE = A;
})();
