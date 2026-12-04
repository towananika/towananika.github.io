// Googleログイン（Firebase Authentication）。どのページからも読み込める。
// ログイン中の人は window.TRI_USER に入り、変わるたびに 'tri-user' イベントを出す。
// ここは「だれか」を知るためだけに使う。ページの中身を隠す鍵には使わない（AGENTS.md）。
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, OAuthProvider, signInWithPopup, signInWithRedirect, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, updateProfile, sendEmailVerification, reload } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

// 公開してよい値（Firebaseのウェブ用設定）
const app = initializeApp({
  apiKey: 'AIzaSyAYoAEw3r1FZv2_ueTEHyWobyejscM0uJM',
  authDomain: 'triathlon-dcb18.firebaseapp.com',
  projectId: 'triathlon-dcb18',
  storageBucket: 'triathlon-dcb18.firebasestorage.app',
  messagingSenderId: '223801624179',
  appId: '1:223801624179:web:ab1f94ab31cbf01c904c06'
});
const auth = getAuth(app);
auth.languageCode = 'ja';

// とわなにか全メンバーの名簿（2026-12-04）：確認ずみのメールでログインしたら、このサイトに来たことを1回だけ知らせる（オーナーの会員管理に出る）
function seen(u) {
  if (!u || !u.emailVerified) return;
  const site = (location.pathname.split('/')[1] || 'login').toLowerCase();
  try { if (sessionStorage.getItem('tw-seen-' + site) === u.uid) return; sessionStorage.setItem('tw-seen-' + site, u.uid); } catch (e) {}
  u.getIdToken().then((tk) => fetch('https://hibiki-sync.jaykim-can.workers.dev/people/seen', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify({ site }) })).catch(() => {});
}
onAuthStateChanged(auth, (u) => {
  seen(u);
  window.TRI_USER = u ? { name: u.displayName || 'ユーザー', photo: u.photoURL || '', email: u.email || '', verified: !!u.emailVerified } : null;
  document.dispatchEvent(new CustomEvent('tri-user', { detail: window.TRI_USER }));
});

// kind: 'google'（ふつう）か 'apple'
window.triLogin = async (kind) => {
  let p;
  if (kind === 'apple') { p = new OAuthProvider('apple.com'); p.addScope('name'); p.setCustomParameters({ locale: 'ja' }); }
  else { p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); }
  try { await signInWithPopup(auth, p); }
  catch (e) {
    if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return signInWithRedirect(auth, p);
    if (e && e.code === 'auth/popup-closed-by-user') return;
    throw e;
  }
};
window.triLogout = () => signOut(auth);

// メールとパスワード（Firebaseで「メール/パスワード」をオンにしておく）
window.triMailLogin = (mail, pass) => signInWithEmailAndPassword(auth, mail, pass);
window.triMailSignup = async (mail, pass, name) => {
  const r = await createUserWithEmailAndPassword(auth, mail, pass);
  // メールで登録した人は、確認メールのリンクを押すまで「確認ずみ」にならない（サーバーは確認ずみのメールだけを信じる）
  try { auth.languageCode = (localStorage.getItem('hiyoko-lang') || document.documentElement.lang || 'ja').slice(0, 2); await sendEmailVerification(r.user); } catch (e) {}
  if (name) { await updateProfile(r.user, { displayName: name }); window.TRI_USER = { name, photo: '', email: mail }; document.dispatchEvent(new CustomEvent('tri-user', { detail: window.TRI_USER })); }
  return r;
};
window.triMailReset = (mail) => sendPasswordResetEmail(auth, mail);
// 確認メールをもう一度送る／リンクを押したあとに確認ずみかを読み直す（2026-12-04 とわなにか共通ログイン）
window.triMailVerify = () => auth.currentUser ? sendEmailVerification(auth.currentUser) : Promise.reject(new Error('login'));
window.triReload = async () => {
  if (!auth.currentUser) return null;
  await reload(auth.currentUser); await auth.currentUser.getIdToken(true);
  const u = auth.currentUser;
  seen(u);
  window.TRI_USER = { name: u.displayName || 'ユーザー', photo: u.photoURL || '', email: u.email || '', verified: !!u.emailVerified };
  document.dispatchEvent(new CustomEvent('tri-user', { detail: window.TRI_USER }));
  return window.TRI_USER;
};

// データベース（Firestore）。必要なページだけが呼ぶ。だれが読めるかは Firebase のルールで決まる
let dbp = null;
window.triDB = () => dbp || (dbp = import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js').then((f) => ({ ...f, db: f.getFirestore(app) })));
// ログインした人の名前と最後に来た日を残す（管理ページの利用者一覧に出る。失敗しても何もしない）
onAuthStateChanged(auth, (u) => {
  if (!u) return;
  window.triDB().then((f) => f.setDoc(f.doc(f.db, 'users', u.uid), {
    name: u.displayName || '', email: u.email || '', via: (u.providerData[0] && u.providerData[0].providerId) || '', last: f.serverTimestamp()
  }, { merge: true })).catch(() => {});
});
window.triUid = () => auth.currentUser && auth.currentUser.uid;
// 本人だと証明する短い札（同期サーバーへ送る。1時間で切れ、そのつど新しくなる）
window.triToken = () => auth.currentUser ? auth.currentUser.getIdToken() : Promise.resolve(null);
