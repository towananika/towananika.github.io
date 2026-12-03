// ログインと同期（だれでも使える）。とわなにかの他のページ（トライアスロン・REEL）と同じ Firebase のアカウント。
// ログインしなくても遊べる（記録はこの端末の localStorage）。ログインすると記録をクラウドにも置き、別の端末でも続きから。
// クラウドに置くのは記録（XP・単位・復習の状態など）だけ。名前やメールは置かない。
// Firestore のルール：langProgress/{uid} は本人だけが読み書きできる（lang/CLOUD.md）。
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

const state = { user: null, status: 'out' };   // status: out / loading / ok / error
const tell = () => document.dispatchEvent(new CustomEvent('lang-user', { detail: state }));
let timer = null, pending = null;

async function push(s) {
  if (!state.user) return;
  try {
    await setDoc(doc(db, 'langProgress', state.user.uid), { s: JSON.stringify(s), at: serverTimestamp() });
    if (state.status !== 'ok') { state.status = 'ok'; tell(); }
  } catch (e) { state.status = 'error'; tell(); }
}

window.langSync = {
  state,
  // app.js の save() から呼ばれる。3秒まとめて送る
  push(s) { if (!state.user) return; pending = s; clearTimeout(timer); timer = setTimeout(() => push(pending), 3000); },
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
  async wipe() { clearTimeout(timer); pending = null; if (state.user) await deleteDoc(doc(db, 'langProgress', state.user.uid)); },
  // ログインのアカウントも消す（他の towananika のページと共通）。しばらく前のログインだと auth/requires-recent-login
  async deleteAccount() { clearTimeout(timer); pending = null; if (auth.currentUser) { await deleteDoc(doc(db, 'langProgress', auth.currentUser.uid)); await deleteUser(auth.currentUser); } }
};

onAuthStateChanged(auth, async u => {
  state.user = u ? { uid: u.uid, name: u.displayName || (u.email || '').split('@')[0] || '' } : null;
  if (!u) { state.status = 'out'; tell(); return; }
  state.status = 'loading'; tell();
  try {
    const snap = await getDoc(doc(db, 'langProgress', u.uid));
    const remote = snap.exists() ? JSON.parse(snap.data().s || '{}') : null;
    // この端末の記録とクラウドの記録を合わせる（多いほう・新しいほうを残す）
    const merged = window.LANG_STATE ? window.LANG_STATE.merge(remote) : null;
    state.status = 'ok';
    if (merged) await push(merged);
  } catch (e) { state.status = 'error'; }
  tell();
});
