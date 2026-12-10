// ログインと同期（だれでも使える）。とわなにかの他のページ（トライアスロン・REEL）と同じ Firebase のアカウント。
// ログインしなくても遊べる（記録はこの端末の localStorage）。ログインすると記録をクラウドにも置き、別の端末でも続きから。
// クラウドに置くのは記録（XP・単位・復習の状態など）と、端末だけにあった学習の記録（学生証の名前・誓約・出願書など。x）。メールは置かない。
// 置き場（2026-12-11 ひびき「とわな大学で勉強していたアカウントがモバイルでログインしたらその内容が読み込めてない」）：
//   本体は hibiki-sync（Cloudflare）の /towana/（ログインの札で本人を確かめ、uid ごとの箱。hibiki/worker/towana.js）。
//   Firestore の langProgress/{uid} はルールを足さないと読み書きできず、ずっと保存できていなかったので、読めれば読んで合わせ、書けたら写すだけ（univ/CLOUD.md）。
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, deleteUser, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

// 公開してよい値（Firebase のウェブ用設定。triathlon/login/auth.js と同じ）
const app = initializeApp({
  apiKey: 'AIzaSyAYoAEw3r1FZv2_ueTEHyWobyejscM0uJM',
  authDomain: 'triathlon-dcb18.firebaseapp.com',
  projectId: 'triathlon-dcb18',
  storageBucket: 'triathlon-dcb18.firebasestorage.app',
  messagingSenderId: '223801624179',
  appId: '1:223801624179:web:ab1f94ab31cbf01c904c06'
});
const auth = getAuth(app);
const db = getFirestore(app);
auth.languageCode = 'ja';

const state = { user: null, status: 'out', saved: 0 };   // status: out / loading / ok / error。saved＝最後にサーバーに保存できた時刻
const tell = () => document.dispatchEvent(new CustomEvent('lang-user', { detail: state }));
let timer = null, pending = null, ready = false, pulledAt = 0, fails = 0;

const W = 'https://hibiki-sync.jaykim-can.workers.dev/towana/';
// hibiki-sync の /towana/ に送る。札（ID トークン）で本人を確かめる。画面を閉じる時は小さければ keepalive で
async function wcall(action, body, keep) {
  const tk = await auth.currentUser.getIdToken();
  const b = JSON.stringify(body || {});
  const r = await fetch(W + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: b, keepalive: !!keep && b.length < 60000 });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('towana ' + action + ': ' + (j.error || r.status));
  return j;
}
const late = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
// クラウドの記録を読んで、この端末の記録と合わせる（多いほう・新しいほうを残す。app.js の LANG_STATE.merge）。
// 両方の置き場を読む。どちらも読めない時だけ失敗
async function pull() {
  const uid = state.user.uid, L = window.LANG_STATE;
  const [w, f] = await Promise.allSettled([wcall('get'), late(getDoc(doc(db, 'langProgress', uid)), 8000)]);
  if (w.status === 'rejected' && f.status === 'rejected') throw w.reason;
  pulledAt = Date.now();
  if (!L) return null;
  if (f.status === 'fulfilled' && f.value.exists()) { L.merge(JSON.parse(f.value.data().s || '{}'), f.value.data().x); }
  if (w.status === 'fulfilled' && w.value.s) { L.merge(JSON.parse(w.value.s), w.value.x); }
  return L.merge(null);
}
// 送る前に、いちどクラウドを読んで合わせる（2026-12-05 ひびき「PC で勉強したことがスマホで同期されなくなった」）：
// ほかの端末が先に送った記録を、古い記録で上書きして消さないように
async function push(s, keep) {
  if (!state.user || !ready) return;
  pending = null;
  try {
    const merged = (await pull()) || s;
    const body = { s: JSON.stringify(merged), x: window.LANG_SIDE ? window.LANG_SIDE.get() : {} };
    await wcall('put', body, keep);
    // Firestore にも写す（ルールがあれば。なくても失敗は気にしない）
    setDoc(doc(db, 'langProgress', state.user.uid), { s: body.s, x: body.x, at: serverTimestamp() }).catch(() => {});
    fails = 0; state.saved = Date.now(); state.status = 'ok'; tell();
  } catch (e) {
    // 保存できなかった時は、あとで自動でもう一度（30秒・1分・2分…最大5分。2026-12-11 ひびき「学習データは常にサーバーとかに乗せるほうが良い」）
    state.status = 'error'; tell();
    if (!pending) pending = s;
    clearTimeout(timer); timer = setTimeout(() => push(pending), Math.min(300000, 30000 * 2 ** fails++));
  }
}
const flush = () => { if (pending) { clearTimeout(timer); push(pending, true); } };
// 画面を離れる時は待たずに送る。もどった時は、ほかの端末で進んだ分を読む
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') return flush();
  if (state.user && ready && !pending && Date.now() - pulledAt > 15000) pull().catch(() => {});
});
window.addEventListener('pagehide', flush);
// ネットがもどったら、待っている分をすぐ送る
window.addEventListener('online', () => { if (pending && state.user && ready) { clearTimeout(timer); push(pending); } });

window.langSync = {
  state,
  // app.js の save() から呼ばれる。3秒まとめて送る
  // 課・テストが終わった時：待たずに送る
  now() { if (state.user && ready && pending) { clearTimeout(timer); push(pending); } },
  push(s) { if (!state.user) return; pending = s; if (!ready) return; clearTimeout(timer); timer = setTimeout(() => push(pending), 3000); },
  async google() {
    const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { await signInWithPopup(auth, p); }
    catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return signInWithRedirect(auth, p);
      if (e && e.code === 'auth/popup-closed-by-user') return;
      throw e;
    }
  },
  mailLogin: (m, p) => signInWithEmailAndPassword(auth, m, p),
  mailSignup: (m, p) => createUserWithEmailAndPassword(auth, m, p),
  mailReset: m => sendPasswordResetEmail(auth, m),
  logout: () => signOut(auth),
  // 記録を消す（プライバシーポリシー 6）：クラウドの langProgress/{uid} を消す。送る途中の記録も止める
  async wipe() { clearTimeout(timer); pending = null; if (state.user) { await wcall('wipe'); await deleteDoc(doc(db, 'langProgress', state.user.uid)).catch(() => {}); } },
  // ログインのアカウントも消す（他の towananika のページと共通）。しばらく前のログインだと auth/requires-recent-login
  async deleteAccount() { clearTimeout(timer); pending = null; if (auth.currentUser) { await wcall('wipe'); await deleteDoc(doc(db, 'langProgress', auth.currentUser.uid)).catch(() => {}); await deleteUser(auth.currentUser); } }
};

// ログインした時：クラウドを読んで合わせてから、送り始める。読めなかった時は、あとで自動でもう一度
let startTry = 0;
async function start(uid) {
  if (!state.user || state.user.uid !== uid) return;
  try {
    // 合わせ終わるまでは送らない（合わせる前の古い記録で、クラウドを上書きしないように）
    const merged = await pull();
    ready = true; state.status = 'ok';
    if (merged) await push(merged);
  } catch (e) {
    state.status = 'error';
    setTimeout(() => start(uid), Math.min(300000, 30000 * 2 ** startTry++));
  }
  tell();
}
onAuthStateChanged(auth, async u => {
  state.user = u ? { uid: u.uid, name: u.displayName || (u.email || '').split('@')[0] || '' } : null;
  ready = false; clearTimeout(timer); startTry = 0;
  if (!u) { state.status = 'out'; state.saved = 0; pending = null; tell(); return; }
  state.status = 'loading'; tell();
  start(u.uid);
});
