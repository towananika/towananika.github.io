const loginURL = new URL('../../login/', import.meta.url);
let attempt = 0;
class AstraAccount extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        :host{display:block;font:16px/1.6 system-ui,sans-serif;color:#fff8e5}
        section{background:#20304a;border:1px solid #516079;border-radius:16px;padding:1.35rem}
        a,button{display:block;font:inherit;box-sizing:border-box;text-align:center}
        button{background:#f4cd86;color:#182237;border:0;border-radius:10px;padding:.7rem;width:100%;margin-top:1rem;font-weight:bold;cursor:pointer}
        button:hover{background:#ffe2a9}button:disabled{opacity:.65}
        a{color:#b2e8df;margin-top:1rem;text-underline-offset:4px}
        [hidden]{display:none}
      </style>
      <section aria-label="共通ログイン">
        <div role="status" aria-live="polite"></div>
        <button type="button" hidden></button>
        <a target="_blank" rel="noopener"></a>
      </section>`;
    this.status = root.querySelector('div');
    this.action = root.querySelector('button');
    this.link = root.querySelector('a');
    this.link.href = loginURL.href;
    this.action.onclick = () => this.failed ? this.connect() : this.signIn();
    this.refresh = () => {
      if (window.TRI_USER !== undefined) this.draw(Boolean(window.TRI_USER));
    };
  }
  connectedCallback() {
    document.addEventListener('tri-user', this.refresh);
    window.addEventListener('focus', this.refresh);
    this.connect();
  }
  disconnectedCallback() {
    document.removeEventListener('tri-user', this.refresh);
    window.removeEventListener('focus', this.refresh);
    clearTimeout(this.timer);
  }
  draw(signed, message='', failed=false) {
    clearTimeout(this.timer);
    this.failed = failed;
    this.status.textContent = message || (signed ? 'とわなにかにログイン中' : 'ゲスト');
    this.action.hidden = signed;
    this.action.disabled = false;
    this.action.textContent = failed ? '再試行' : 'Googleでログイン';
    this.link.textContent = signed ? 'アカウント管理・ログアウト ↗' : 'メールでログイン・新規登録 ↗';
    this.link.title = 'とわなにかの共通ページを新しいタブで開きます';
  }
  async connect() {
    if (window.TRI_USER !== undefined) return this.refresh();
    this.draw(false, 'アカウントを確認中…');
    this.action.hidden = true;
    const failed = () => {
      if (window.TRI_USER === undefined) this.draw(false,'共通ログインに接続できません。',true);
    };
    this.timer = setTimeout(failed, 9000);
    try {
      const url = new URL('../triathlon/login/auth.js?v=0.29', loginURL);
      if (attempt) url.searchParams.set('retry', attempt);
      await import(url.href);
      this.refresh();
    } catch {
      attempt++;
      failed();
    }
  }
  async signIn() {
    this.action.disabled = true;
    this.status.textContent = 'Googleの画面で確認してください。';
    try {
      await window.triLogin('google');
      this.refresh();
    } catch {
      this.draw(false,'ログインできませんでした。もう一度お試しください。');
    }
  }
}
customElements.define('astra-account', AstraAccount);
