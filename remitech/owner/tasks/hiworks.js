// タスク → 作業 → ハイワークス `#hiworks`（HIYOKO の問い合わせ。2026-12-24 remitech「タスクの作業で、ハイワークスを追加。スプレッドシートよりもっと見やすくできるならやってみ」
// 「受け取った内容と返信のところと返信履歴があってみやすくしたい」「言語が混ざっているので、言語選択を追加」「このページでは共有リンクを追加」）
//
// - 左に人の一覧（1人・1社＝1件）、右にその人の 内容のまとめ／やりとり（吹き出し）と返信を書く欄。スマホは一覧 → 押すと中身（端末の「戻る」で一覧へ）
// - 中身（お客さんの名前・本文）はリポジトリに書かない。Worker の /board/inquiries から読む（決まりは remitech/worker/inquiries.mjs）
// - やりとり（2026-12-24 remitech「返信のところはメッセンジャーのようにわかりやすくしよう。相手は左、うちはみぎ」）：届いたメールは左、返信は右の吹き出し。古い順で、いちばん下が新しい。開くと下から見える。
//   長い文は折りたたみ「全文を見る」。最後の返信より後のメールの前に「ここから返信していません」の線。返信を書く欄は下
//   本文は見せるときだけ改行を足す（2026-12-24 remitech「改行はやりとりにもして」「原文はそのままにすること」）：mailLines。言葉と保存している文は変えない
//   件名は、ハイワークスのそのメールを開く青いリンク（2026-12-24 remitech「各メールタイトルに、そのメールのリンクをつける」）：mails の hw＝ハイワークスのメール番号（/view/all/<番号>）。共有ページには出さない（sharedView に入れない）
// - 一覧（2026-12-24 remitech「おすすめで」）：返信を待たせている日数を出す。並びは、最後に受信した時刻が新しい人が上（2026-12-29 remitech「受信時間を優先してトップで表示すること」。返信・状態では動かない。共有ページも同じ）。2行目は件名でなく「用件」（item.subject。1通ごとの件名は mails にある）
//   スマホで人を開いたら、すぐやりとり：上の段は「一覧へ・言語・ハイワークス」だけにし、内容のまとめは閉じておく（押すと開く。PCは開いたまま）
// - 編集（2026-12-24 remitech「スプレッドシートのように内容の編集できるようにすること、状態を変更できることなど、編集可能にしてほしい。ただ、受信のメール内容はできないように」）：
//   管理者とオーナーが、相手の名前・用件・担当・まとめ・メモ・状態・返信の下書き・返信履歴を直せる。届いたメール（mails）は画面では直せない。いま選んでいる言語の文だけを直す
// - 日本語／한국어 はこの画面の中のボタンで選ぶ（localStorage 'remitech-inq-lang'）。選んだ言語だけを出し、その言語の文がないときだけもう一方を出す
// - 共有リンク：最初に見えるのは、いま使えるリンクだけ。1行に「編集」1つで、メモ・リンク（新しいものに替える）・期限（日付・＋7/30/90日・無期限）を直す。「取り消す」も編集の中で、もう一度確かめてから（2026-12-24 remitech「もう一回確認するように」）
//   （2026-12-29 remitech「共有リンクから、メモ、共有リンク、期間を編集できるように。期間は無限追加」）
//   使えなくなったもの（取り消し・期限切れ）は「履歴」の画面へ（同日 remitech「取り消しされたのは、履歴など他のページで保管する…まず最初に見れるのはシンプルにしたい」）。期限切れは履歴の「編集」で期限を延ばすと戻る。取り消したものは戻せない
//   最初の画面（一覧の上）に、いま使えるリンクを「リンクをコピー」ボタンで並べる。URL の文字は出さない（2026-12-29 remitech「共有のリンクもみえるように。リンクよりはリンクコピーだけあれば良い」）
// - 見るだけの共有ページ /remitech/share/ も mountShared を使う。owner-nav.js は読まない（共有の人にメニューを出さないため）
// - 日本語と韓国語の言葉は、直訳でなくそれぞれ自然な言い方にする（2026-12-29 remitech「日本語、韓国語の表現を見直し、自然に」）。韓国語の中の引用は「」でなく ‘ ’
// - AI がメールを足すとき：await inqTool.list() → item を直す → await inqTool.save(item)。inqTool.reply(id, at, by, {ja,ko})
const API = (() => { let a = ''; try { a = localStorage.getItem('remitech-chore-api') || ''; } catch {} return (a || 'https://remitech-chores.jaykim-can.workers.dev/chores').replace(/\/chores.*$/, ''); })();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LKEY = 'remitech-inq-lang';
const ST = { new: ['未返信', '미답장'], check: ['要確認', '확인 필요'], doing: ['確認中', '확인 중'], done: ['返信済み', '답장 완료'], none: ['返信不要', '답장 불필요'] };
const ORDER = ['new', 'check', 'doing', 'done', 'none'];

let lang = '';
try { lang = localStorage.getItem(LKEY) || ''; } catch {}
if (lang !== 'ja' && lang !== 'ko') lang = document.documentElement.lang === 'ko' ? 'ko' : 'ja';
const tr = (ja, ko) => (lang === 'ko' ? ko : ja);
const pick = (v) => (v ? v[lang] || v[lang === 'ko' ? 'ja' : 'ko'] || '' : '');
const kstNow = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16);
const day = (at) => `${+at.slice(5, 7)}/${+at.slice(8, 10)}`;
const last = (a) => a[a.length - 1];
const lastMail = (it) => last(it.mails), lastReply = (it) => last(it.replies);
// 返信を待っているメールの数＝最後の返信のあとに届いた分（返信がなければ全部）。未返信・確認中のときだけ
const waiting = (it) => (!['new', 'doing'].includes(it.status) ? 0 : it.mails.filter((m) => !lastReply(it) || m.at > lastReply(it).at).length);
// いちばん長く待たせているメールの日時（返信待ちがなければ ''）と、きょう（韓国時間）までの日数
const since = (it) => { const w = waiting(it); return w ? it.mails[it.mails.length - w].at : ''; };
const waitDays = (it) => Math.round((Date.parse(kstNow().slice(0, 10)) - Date.parse(since(it).slice(0, 10))) / 864e5);

const CSS = `
.inq{--y:#C9A227;scroll-margin-top:8px;font-size:15px;line-height:1.75}
.inq :lang(ja){word-break:auto-phrase}.inq :lang(ko){word-break:keep-all}
.inq h2{margin:0;font-size:1.25rem}
.inq-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px}
.inq-top .sp{flex:1}
.inq-seg{display:inline-flex;padding:3px;border:1px solid var(--line);border-radius:10px;background:var(--panel2)}
.inq-seg button{min-height:32px;padding:0 14px;border:0;border-radius:7px;background:none;color:var(--muted);font:700 14px var(--f);cursor:pointer}
.inq-seg button[aria-pressed="true"]{background:var(--panel);color:var(--text);box-shadow:0 1px 2px rgba(0,0,0,.12)}
.inq-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:0 14px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:700 14px var(--f);text-decoration:none;cursor:pointer}
.inq-btn:hover{background:var(--panel2)}
.inq-btn.pri{background:var(--link);border-color:var(--link);color:var(--bg)}
.inq-btn.pri:hover{filter:brightness(1.08)}
.inq-btn:disabled{opacity:.5;cursor:default}
.inq-btn.sm{min-height:30px;padding:0 10px;font-size:13px}
.inq :is(button,select,textarea,input,a,summary):focus-visible{outline:2px solid var(--link);outline-offset:2px}
.inq-fil{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.inq-fil button{min-height:32px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--muted);font:700 13px var(--f);cursor:pointer}
.inq-fil button[aria-pressed="true"]{border-color:var(--link);color:var(--text);box-shadow:inset 0 0 0 1px var(--link)}
.inq-fil b{margin-left:5px;font-variant-numeric:tabular-nums}
.inq-cols{display:grid;grid-template-columns:310px minmax(0,1fr);gap:16px;align-items:start}
.inq-list{display:grid;gap:8px;margin:0;padding:0;list-style:none}
.inq-row{display:grid;gap:3px;width:100%;padding:11px 13px;border:1px solid var(--line);border-radius:11px;background:var(--panel);color:var(--text);font:inherit;text-align:left;cursor:pointer}
.inq-row:hover{background:var(--panel2)}
.inq-row[aria-current="true"]{border-color:var(--link);box-shadow:inset 0 0 0 1px var(--link)}
.inq-l1{display:flex;align-items:center;gap:8px;min-width:0}
.inq-l1 .nm{flex:1;min-width:0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.inq-l1 .dt{flex:none;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.inq-l2{font-size:14px;line-height:1.6;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.inq-w{color:var(--text);font-weight:700}
.inq-l3{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;color:var(--muted)}
.inq-st{flex:none;padding:0 9px;border:1px solid transparent;border-radius:999px;font-size:12.5px;font-weight:700;line-height:22px;white-space:nowrap}
.inq-st.new{background:var(--y);color:#231f1a}
.inq-st.check{border:1px dashed var(--y);background:color-mix(in srgb,var(--y) 16%,transparent);color:var(--text)}
.inq-st.doing{background:color-mix(in srgb,var(--link) 18%,transparent);color:var(--text)}
.inq-st.done{background:color-mix(in srgb,var(--ok) 24%,transparent);color:var(--text)}
.inq-st.none{background:var(--panel2);color:var(--muted)}
.inq-det{min-width:0;display:grid;gap:14px}
.inq-hd{display:grid;gap:6px}
.inq-hd h3{margin:0;font-size:1.3rem;line-height:1.4;overflow-wrap:anywhere}
.inq-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;color:var(--muted);font-size:13.5px}
.inq-meta select{min-height:32px;padding:0 8px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--text);font:700 14px var(--f)}
.inq-back.inq-btn{display:none}
.inq-sum.inq-sec{gap:0}
.inq-sum>summary{display:flex;align-items:center;gap:8px;font-size:1.02rem;font-weight:700;cursor:pointer;list-style:none}
.inq-sum>summary::-webkit-details-marker{display:none}
.inq-sum>summary::after{content:"";width:7px;height:7px;margin:0 4px 0 auto;border:solid var(--muted);border-width:0 2px 2px 0;transform:rotate(45deg) translate(-2px,-2px)}
.inq-sum[open]>summary::after{transform:rotate(225deg) translate(-2px,-2px)}
.inq-sum>.bd{display:grid;gap:10px;margin-top:10px}
.inq-sec{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:14px 16px;display:grid;gap:10px;min-width:0}
.inq-sec>h4{margin:0;font-size:1.02rem;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.inq-sec>h4 .n{color:var(--muted);font-size:13px;font-weight:400}
.inq-sec p{margin:0}
.inq-txt{overflow-wrap:anywhere}
.inq-txt>div{min-height:.9em}
.inq-txt>div.hd{font-weight:700}
.inq-txt>div.g1{margin-top:.55em}
.inq-txt>div.g2{margin-top:1.1em}
.inq-txt>div.li{padding-left:1.5em;text-indent:-1.5em}
.inq-memo{padding:8px 12px;border-left:3px solid var(--y);border-radius:0 8px 8px 0;background:color-mix(in srgb,var(--y) 10%,transparent);font-size:14px}
.inq-chat{display:flex;flex-direction:column;gap:10px;max-height:min(62svh,620px);overflow-y:auto;margin:0 -16px;padding:12px 16px;border-block:1px solid var(--line);background:var(--bg)}
.inq-day{align-self:center;padding:0 12px;border-radius:999px;background:var(--panel2);color:var(--muted);font-size:12.5px;line-height:24px}
.inq-un{display:flex;align-items:center;gap:10px;color:var(--text);font-size:12.5px;font-weight:700}
.inq-un::before,.inq-un::after{content:"";flex:1;border-top:2px solid var(--y)}
.inq-b{display:grid;gap:3px;max-width:min(84%,560px);min-width:0}
.inq-b.l{align-self:flex-start;grid-template-columns:32px minmax(0,1fr);column-gap:8px}
.inq-b.r{align-self:flex-end;justify-items:end}
.inq-b .av{grid-row:1/3;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--panel2);border:1px solid var(--line);font-size:14px;font-weight:700}
.inq-b.l>:not(.av){grid-column:2}
.inq-b .bub{justify-self:start;max-width:100%;padding:9px 13px;border:1px solid var(--line);border-radius:4px 14px 14px 14px;background:var(--panel)}
.inq-b.r .bub{justify-self:end;border-color:transparent;border-radius:14px 4px 14px 14px;background:color-mix(in srgb,var(--link) 20%,var(--panel))}
.inq-b .sj{margin-bottom:2px;font-weight:700;overflow-wrap:anywhere}
.inq-b .sj a{color:var(--link);text-underline-offset:3px}
.inq-b .clip{max-height:15.5em;overflow:hidden;-webkit-mask-image:linear-gradient(#000 78%,transparent);mask-image:linear-gradient(#000 78%,transparent)}
.inq-b .more{margin-top:4px;padding:2px 0;border:0;background:none;color:var(--link);font:700 13.5px var(--f);cursor:pointer}
.inq-b .t{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums}
.inq-b.ed{max-width:none;width:min(100%,560px);justify-items:stretch}.inq-b.ed .bub{justify-self:stretch}
.inq-b .t button{padding:0;border:0;background:none;color:var(--link);font:700 12.5px var(--f);cursor:pointer}
.inq-tag{font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:0 6px;line-height:19px;white-space:nowrap}
.inq-sec textarea{width:100%;min-height:110px;padding:10px 12px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--text);font:inherit;resize:vertical}
.inq-acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.inq-msg{font-size:13.5px;color:var(--muted)}.inq-msg:empty{display:none}.inq-msg.ng{color:#B5652B}
.inq-ed{display:grid;gap:10px}
.inq-ed label{display:grid;gap:3px;font-size:13px;font-weight:700;color:var(--muted)}
.inq-ed :is(input,textarea){width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--text);font:400 15px/1.7 var(--f)}
.inq-ed input[type=datetime-local]{width:auto;justify-self:start}
.inq-ed .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.inq-hint{font-size:13px;color:var(--muted)}
.inq-hd .r1{display:flex;align-items:flex-start;gap:10px}.inq-hd .r1 h3{flex:1;min-width:0}
.inq-btn.dng{color:#B5652B}
.inq-empty{color:var(--muted);font-size:14px}
.inq-lk{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:0 0 14px;font-size:14px}.inq-lk:empty{display:none}
.inq-lk ul{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0;padding:0;list-style:none;min-width:0}
.inq-lk li{display:flex;align-items:center;gap:8px;min-width:0}.inq-lk .g{min-width:0;overflow-wrap:anywhere}
.inq-lk .t,.inq-lk .no,.inq-share li .no{color:var(--muted);font-size:13px}
.inq-share{display:grid;gap:12px;margin:0 0 14px;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
.inq-share h3{margin:0;font-size:1.02rem}.inq-share p{margin:0;font-size:14px;color:var(--muted)}
.inq-share .f{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.inq-share input,.inq-share select{min-height:38px;padding:0 10px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--text);font:14px var(--f)}
.inq-share .f input{flex:1 1 180px;min-width:0}
.inq-share ul{margin:0;padding:0;list-style:none}
.inq-share li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:8px 0;border-top:1px solid var(--line);font-size:14px}
.inq-share li .g{flex:1;min-width:0}
.inq-share .top{display:flex;align-items:center;gap:8px}.inq-share .top h3{flex:1}
.inq-share .g{overflow-wrap:anywhere}
.inq-share .edf{box-sizing:border-box;min-width:0;flex:1 0 100%;display:grid;gap:12px;padding:12px;border-radius:9px;background:var(--panel2)}
.inq-share .edf>label:not(.ck),.inq-share .edf .fl{display:grid;gap:4px;font-size:13px;font-weight:700;color:var(--muted)}
.inq-share .edf .f{gap:6px}.inq-share .edf .f input{flex:0 1 160px}
.inq-share .edf .ck{display:flex;align-items:flex-start;gap:8px;font-size:14px;cursor:pointer}.inq-share .edf .ck input{flex:none;width:18px;height:18px;min-height:0;margin:3px 0 0}
.inq-share .edf [aria-pressed="true"]{border-color:var(--link);box-shadow:inset 0 0 0 1px var(--link)}
.inq-share .edf .ask{box-sizing:border-box;padding:0;background:none}
.inq-share .ask{flex:1 0 100%;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-radius:9px;background:var(--panel2)}.inq-share .ask p{flex:1 1 240px;color:var(--text)}
@media (max-width:760px){
  .inq-cols{grid-template-columns:minmax(0,1fr)}
  .inq.open .inq-list,.inq.open .inq-fil{display:none}.inq:not(.open) .inq-det{display:none}
  .inq-top{gap:8px 6px}.inq-top h2{flex:1 0 100%}.inq-top .sp{display:none}.inq-top .inq-btn{min-height:38px;padding:0 9px;font-size:13px}.inq-top .inq-seg button{padding:0 10px;font-size:13px}
  .inq.open .inq-top :is(h2,[data-act=share]),.inq.open .inq-lk{display:none}.inq-lk ul,.inq-lk li{width:100%}.inq-lk li:has(.no){flex-wrap:wrap}.inq-lk .g{flex:1}.inq-lk .no{flex:1 0 100%}.inq-share li .g{flex:1 0 100%}.inq.open .inq-back.inq-btn{display:inline-flex}.inq.open .inq-top{margin-bottom:10px}
  .inq-det{gap:10px}.inq-hd{gap:4px}.inq-hd h3{font-size:1.15rem}
  .inq-sec{padding:12px 13px}.inq-sum{padding:9px 13px}
  .inq-chat{max-height:52svh;margin:0 -13px;padding:12px 11px}.inq-b{max-width:90%}.inq-b.l{grid-template-columns:28px minmax(0,1fr);column-gap:6px}.inq-b .av{width:28px;height:28px;font-size:13px}
  .inq-row{padding:12px 13px}
}`;

// 1行ずつの文（「1.」「・」で始まる行は、折り返しを字下げする。head＝まとめ・メモ：「【」で始まる行を小見出しにする）
const lines = (s, head) => `<div class="inq-txt">${String(s).split('\n').map((l) => `<div${/^(\d+\.|[・①-⑳-])\s*/.test(l) ? ' class="li"' : head && l.startsWith('【') ? ' class="hd"' : ''}>${esc(l)}</div>`).join('')}</div>`;
// 吹き出しの本文：見せるときだけ改行と間を足す（言葉も、保存している文も変えない）。1文＝1行、文の終わりで少しあけ、①・1．・原文： の前は広くあける
const NUM = /^\s*([①-⑳]|\d{1,2}[.．)）]\s*\D|原文：|원문)/;
const FIN = /([。！？!?…]|[a-z가-힣]\.|ます|です|ません|ました|でした|でしょうか|(です|ます|せん)か|(下|くだ)さい|幸いです|様|御中|귀중|님|[가-힣](다|요|까))[」』）)]*$/;
function sentences(l) {
  const out = []; let b = 0, dep = 0;
  for (let i = 0; i < l.length; i++) {
    const c = l[i], n = l[i + 1];
    if ('「『（(［['.includes(c)) dep++; else if ('」』）)］]'.includes(c)) dep = Math.max(0, dep - 1);
    if (dep || !n || /[。！？!?」』）)]/.test(n)) continue;
    if (/[。！？]/.test(c) || (/[.!?]/.test(c) && /\s/.test(n) && /([가-힣]|[A-Za-z]{3})[.!?]$/.test(l.slice(b, i + 1)))) { out.push(l.slice(b, i + 1)); b = i + 1; }
  }
  return [...out, l.slice(b)].map((x) => x.trim()).filter(Boolean);
}
function mailLines(s) {
  let prev = '', h = '';
  for (const l of String(s).split('\n').flatMap((x) => (x.trim() ? sentences(x) : ['']))) {
    const g = !l || !prev ? '' : NUM.test(l) && !NUM.test(prev) ? 'g2' : (FIN.test(prev) || NUM.test(l)) && !(l[0] === '>' && prev[0] === '>') ? 'g1' : '';
    h += `<div${g ? ` class="${g}"` : ''}>${esc(l)}</div>`; prev = l;
  }
  return `<div class="inq-txt">${h}</div>`;
}
const badge = (st) => `<span class="inq-st ${st}">${esc(tr(...ST[st]))}</span>`;

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); return ok;
}

// S = { items, write, owner, shared, shares, send(body), share(body) }
function mount(root, S) {
  if (!document.getElementById('inq-css')) { const st = document.createElement('style'); st.id = 'inq-css'; st.textContent = CSS; document.head.append(st); }
  let sel = '', fil = 'all', open = false, shareOpen = false, shAsk = false, shE = null, shHist = false, note = null, ed = null, chatKey = '', sumOpen = null;   // shE＝編集中の共有リンク { id, note, until（最後の日。''＝無期限）, old（はじめの until）, renew（新しいリンクに替える） }、shAsk＝その取り消しを確かめているか、shHist＝履歴を見ているか。 sumOpen＝内容のまとめを開いているか（null＝決めていない：PCは開く、スマホは閉じる）
  // ed＝編集中のもの：{ k:'info', id, v:{name,subject,points,memo,person} } か { k:'rep', id, at:もとの日時（新しいものは ''）, v:{at,body} }。2つの言語の文を持つので、言語を変えても消えない
  const drafts = new Map();   // 書きかけの返信（id|言語）。画面を描き直しても消さない
  const dk = () => sel + '|' + lang;
  const narrow = () => matchMedia('(max-width:760px)').matches;
  const sorted = () => [...S.items].sort((a, b) => (lastMail(b)?.at || '').localeCompare(lastMail(a)?.at || ''));   // 最後に受信した時刻が新しい人ほど上（返信・状態では動かない）
  const cur = () => S.items.find((x) => x.id === sel);
  const say = (text, ng) => { note = { text, ng }; const el = root.querySelector('.inq-msg[data-main]'); if (el) { el.textContent = text; el.classList.toggle('ng', !!ng); } };

  function rowHtml(it) {
    const m = lastMail(it), w = waiting(it), n = w && waitDays(it);
    return `<li><button type="button" class="inq-row" data-id="${esc(it.id)}"${it.id === sel ? ' aria-current="true"' : ''}>
      <span class="inq-l1">${badge(it.status)}<span class="nm">${esc(pick(it.name))}</span><span class="dt">${m ? day(m.at) : ''}</span></span>
      <span class="inq-l2">${esc(pick(it.subject))}</span>
      <span class="inq-l3">${w ? `<span class="inq-w">${esc(n > 0 ? tr(`返信待ち ${n}日`, `답장 대기 ${n}일`) : tr('今日受信', '오늘 도착'))}</span><span>·</span>` : ''}<span>${esc(tr(`受信 ${it.mails.length}通`, `수신 ${it.mails.length}통`))}</span>${lastReply(it) ? `<span>· ${esc(tr('最後の返信', '마지막 답장') + ' ' + day(lastReply(it).at))}</span>` : ''}</span>
    </button></li>`;
  }
  // やりとり：届いたメール（左）と返信（右）を日付の順に。key は折りたたみを開いたかを覚える鍵
  const full = new Set();
  function bubble(key, sj, body, hw) {
    const long = !full.has(key) && (body.split('\n').length > 12 || body.length > 420);
    return `<div class="bub">${sj ? `<div class="sj">${hw ? `<a href="https://mails.office.hiworks.com/view/all/${esc(hw)}" target="_blank" rel="noopener" title="${esc(tr('ハイワークスでこのメールを開く', '하이웍스에서 이 메일 열기'))}">${esc(sj)}</a>` : esc(sj)}</div>` : ''}${long ? `<div class="clip">${mailLines(body)}</div><button type="button" class="more" data-full="${esc(key)}">${esc(tr('全文を見る', '전체 보기'))}</button>` : mailLines(body)}</div>`;
  }
  function chatHtml(it) {
    const all = [...it.mails.map((m) => ({ m, at: m.at })), ...it.replies.map((x) => ({ x, at: x.at }))].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
    const w = lastReply(it) ? waiting(it) : 0, first = w && it.mails[it.mails.length - w], bare = (t) => t.replace(/^(\s*(re|fwd?)\s*[:：]\s*)+/i, '').trim();
    let d = '', sj = null;
    return all.map(({ m, x, at }) => {
      let h = '';
      if (m && m === first) h += `<div class="inq-un">${esc(tr(`ここから未返信（${w}通）`, `여기부터 미답장 (${w}통)`))}</div>`;
      if (at.slice(0, 10) !== d) { d = at.slice(0, 10); h += `<div class="inq-day">${esc(tr(`${day(at)}（${'日月火水木金土'[new Date(d + 'T00:00:00Z').getUTCDay()]}）`, `${day(at)} (${'일월화수목금토'[new Date(d + 'T00:00:00Z').getUTCDay()]})`))}</div>`; }
      if (m) {
        const t = pick(m.subject), show = m.hw || bare(t) !== sj ? t : ''; sj = bare(t);
        const tag = m.sum ? tr('要点のみ', '요약본') : m.lang !== lang && m.body[lang] ? tr('翻訳', '번역') : '';
        return h + `<div class="inq-b l"><span class="av" aria-hidden="true">${esc([...pick(it.name)][0] || '')}</span>${bubble(it.id + 'm' + at + lang, show, pick(m.body), m.hw)}<div class="t"><span>${at.slice(11)}</span>${tag ? `<span class="inq-tag">${esc(tag)}</span>` : ''}</div></div>`;
      }
      if (ed?.k === 'rep' && ed.at === at) return h + repBox();
      return h + `<div class="inq-b r">${bubble(it.id + 'r' + at + lang, '', pick(x.body))}<div class="t">${S.write && !ed ? `<button type="button" data-act="edrep" data-at="${esc(at)}">${esc(tr('編集', '편집'))}</button>` : ''}<span>${x.by ? esc(x.by) + ' ' : ''}${at.slice(11)}</span></div></div>`;
    }).join('') + (ed?.k === 'rep' && !ed.at ? repBox() : '');
  }
  const langName = () => (lang === 'ko' ? '한국어' : '日本語');
  const hint = () => `<span class="inq-hint">${esc(tr(`現在選択中の言語（${langName()}）の文章を編集します。`, `현재 선택한 언어(${langName()})로 된 내용만 수정됩니다.`))}</span>`;
  const field = (k, label, rows) => {
    const v = ed.v[k], one = k === 'person', val = one ? v : v[lang], other = one ? '' : v[lang === 'ko' ? 'ja' : 'ko'];
    return `<label>${esc(label)}${rows ? `<textarea data-ed="${k}" rows="${rows}" placeholder="${esc(other)}">${esc(val)}</textarea>` : `<input data-ed="${k}" value="${esc(val)}" placeholder="${esc(other)}">`}</label>`;
  };
  const edActs = (del) => `<div class="inq-acts"><button type="button" class="inq-btn pri" data-act="edsave">${esc(tr('保存', '저장'))}</button><button type="button" class="inq-btn" data-act="edcancel">${esc(tr('キャンセル', '취소'))}</button>${del ? `<button type="button" class="inq-btn dng" data-act="edel">${esc(tr('この返信を削除', '이 답장 삭제'))}</button>` : ''}<span class="inq-msg" data-edmsg role="status"></span></div>`;
  const infoForm = () => `<section class="inq-sec inq-ed"><h4>${esc(tr('内容の編集', '내용 편집'))}</h4>${hint()}<div class="two">${field('name', tr('差出人', '보낸 사람'))}${field('person', tr('担当', '담당'))}</div>${field('subject', tr('用件（一覧に表示される短い文）', '용건 (목록에 표시되는 짧은 문구)'))}${field('points', tr('内容のまとめ', '내용 요약'), 7)}${field('memo', tr('メモ', '메모'), 3)}<span class="inq-hint">${esc(tr('届いたメールの本文は編集できません。', '받은 메일 본문은 편집할 수 없습니다.'))}</span>${edActs()}</section>`;
  const repForm = () => `<div class="inq-ed">${hint()}<label>${esc(tr('送信日時（韓国時間）', '보낸 일시 (한국 시간)'))}<input type="datetime-local" data-ed="at" value="${esc(ed.v.at)}"></label>${field('body', tr('送信した文章', '보낸 내용'), 6)}${edActs(!!ed.at)}</div>`;
  const repBox = () => `<div class="inq-b r ed"><div class="bub">${repForm()}</div></div>`;
  function detailHtml(it) {
    if (!it) return `<p class="inq-empty">${esc(tr('左の一覧から選んでください。', '왼쪽 목록에서 선택해 주세요.'))}</p>`;
    const froms = [...new Set(it.mails.map((m) => m.from).filter(Boolean))];
    const d = drafts.has(dk()) ? drafts.get(dk()) : it.draft?.[lang] || '';
    return `<div class="inq-hd"><div class="r1"><h3>${esc(pick(it.name))}</h3>${S.write && ed?.k !== 'info' ? `<button type="button" class="inq-btn sm" data-act="edinfo">${esc(tr('編集', '편집'))}</button>` : ''}</div><div class="inq-meta">${S.write
      ? `<label>${esc(tr('状態', '상태'))} <select data-act="status">${ORDER.map((k) => `<option value="${k}"${k === it.status ? ' selected' : ''}>${esc(tr(...ST[k]))}</option>`).join('')}</select></label>` : badge(it.status)}
      ${it.person ? `<span>${esc(tr('担当', '담당'))}: ${esc(it.person)}</span>` : ''}${froms.map((f) => `<span>${esc(f)}</span>`).join('')}</div></div>
    ${ed?.k === 'info' ? infoForm() : ''}
    ${ed?.k !== 'info' && (pick(it.points) || (it.memo && pick(it.memo))) ? `<details class="inq-sec inq-sum"${sumOpen ?? !narrow() ? ' open' : ''}><summary>${esc(tr('内容のまとめ', '내용 요약'))}</summary><div class="bd">
      ${pick(it.points) ? lines(pick(it.points), 1) : ''}
      ${it.memo && pick(it.memo) ? `<div class="inq-memo"><b>${esc(tr('メモ', '메모'))}</b>${lines(pick(it.memo), 1)}</div>` : ''}</div></details>` : ''}
    <section class="inq-sec"><h4>${esc(tr('やりとり', '대화'))}<span class="n">${esc(tr(`受信 ${it.mails.length}通・返信 ${it.replies.length}通`, `수신 ${it.mails.length}통 · 답장 ${it.replies.length}통`))}</span>${S.write && !ed ? `<button type="button" class="inq-btn sm" data-act="edrep" data-at="">＋ ${esc(tr('過去の返信を追加', '이전 답장 추가'))}</button>` : ''}</h4>
      <div class="inq-chat" tabindex="0" role="log" aria-live="off" aria-label="${esc(tr('やりとり', '대화'))}">${chatHtml(it)}</div>
      ${S.shared ? '' : S.write ? `<textarea data-act="draft" aria-label="${esc(tr('返信の下書き', '답장 초안'))}" placeholder="${esc(tr('返信の下書き（送信はハイワークスから行います）', '답장 초안 (발송은 하이웍스에서 해 주세요)'))}">${esc(d)}</textarea>
      <div class="inq-acts"><button type="button" class="inq-btn pri" data-act="save">${esc(tr('下書きを保存', '초안 저장'))}</button><button type="button" class="inq-btn" data-act="copy">${esc(tr('コピー', '복사'))}</button><button type="button" class="inq-btn" data-act="sent">${esc(tr('送信済みとして履歴に追加', '발송 완료로 이력에 추가'))}</button></div>`
      : d ? `<div><b>${esc(tr('返信の下書き', '답장 초안'))}</b>${lines(d)}</div>` : ''}
      ${S.shared ? '' : `<span class="inq-msg${note?.ng ? ' ng' : ''}" data-main role="status">${esc(note?.text || '')}</span>`}</section>`;
  }
  const ymd = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10);
  const date = (ms) => { const d = ymd(ms); return (d.slice(0, 4) === kstNow().slice(0, 4) ? '' : d.slice(0, 4) + '/') + day(d); };
  const endText = (v) => (v.exp ? date(v.exp) : tr('無期限', '무기한'));
  const plus = (d, n) => new Date(Date.parse((d > kstNow() ? d : kstNow()).slice(0, 10) + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);   // いまの期限に足す。過ぎていれば今日から
  const shareUrl = (tk) => location.origin + '/remitech/share/#' + tk;
  const cpBtn = (v) => (v.token ? `<button type="button" class="inq-btn sm" data-act="cpurl" data-sid="${esc(v.id)}" aria-label="${esc((v.note || tr('メモなし', '메모 없음')) + tr(' のリンクをコピー', ' 링크 복사'))}">${esc(tr('リンクをコピー', '링크 복사'))}</button>` : `<span class="no">${esc(tr('相手が次に開いたあと、コピーできます', '상대방이 링크를 다시 열면 복사할 수 있습니다'))}</span>`);
  // 最初の画面の「共有中のリンク」。共有リンクの画面を開いている間は、そちらの一覧にコピーがあるので出さない
  function linksHtml() {
    const list = (S.shares || []).filter((v) => v.state === 'open');
    if (shareOpen || !list.length) return '';
    return `<b>${esc(tr('共有中のリンク', '공유 중인 링크'))}</b><ul>${list.map((v) => `<li><span class="g">${esc(v.note || tr('メモなし', '메모 없음'))}</span><span class="t">${esc(v.exp ? tr(`${date(v.exp)}まで`, `${date(v.exp)}까지`) : endText(v))}</span>${cpBtn(v)}</li>`).join('')}</ul><span class="inq-msg" id="inqShMsg" role="status"></span>`;
  }
  async function loadLinks() {
    if (!S.owner || !S.share) return;
    try { S.shares = (await S.share()).shares; } catch { return; }   // 読めないときは出さないだけ。問い合わせの画面はそのまま使える
    const el = root.querySelector('.inq-lk'); if (el) el.innerHTML = linksHtml();
  }
  function shareForm() {
    const act = (a, label, cls = '', more = '') => `<button type="button" class="inq-btn sm${cls}" data-act="${a}"${more}>${esc(label)}</button>`;
    const tk = S.shares.find((v) => v.id === shE.id)?.token;
    return `<div class="edf">${tk ? '' : `<p>${esc(tr('このリンクは以前の方式で作成したため、まだコピーできません。共有した相手が次に開いたあと、コピーできるようになります。すぐに必要な場合は、下の「新しいリンクに替える」をお使いください。', '이전 방식으로 만든 링크라 아직 복사할 수 없습니다. 공유받은 사람이 링크를 다시 열면 복사할 수 있습니다. 바로 필요하다면 아래 「새 링크로 바꾸기」를 사용해 주세요.'))}</p>`}
      <label>${esc(tr('メモ', '메모'))}<input data-sh="note" maxlength="40" value="${esc(shE.note)}" placeholder="${esc(tr('共有する相手', '공유할 사람'))}"></label>
      <div class="fl" role="group" aria-label="${esc(tr('期限', '기한'))}">${esc(tr('期限（この日まで有効）', '기한 (이날까지 유효)'))}<div class="f"><input type="date" data-sh="until" aria-label="${esc(tr('有効期限の日付', '기한 날짜'))}" min="${kstNow().slice(0, 10)}" max="2099-12-31" value="${esc(shE.until)}">${[7, 30, 90].map((n) => act('shplus', tr(`＋${n}日`, `+${n}일`), '', ` data-days="${n}"`)).join('')}${act('shinf', tr('無期限', '무기한'), '', ` aria-pressed="${!shE.until}"`)}</div></div>
      <label class="ck"><input type="checkbox" data-sh="renew"${shE.renew ? ' checked' : ''}><span>${esc(tr('新しいリンクに替える（今のリンクは使えなくなり、元に戻せません）', '새 링크로 바꾸기 (기존 링크는 사용할 수 없게 되며, 되돌릴 수 없습니다)'))}</span></label>
      ${shAsk ? `<div class="ask" role="alert"><p>${esc(tr('このリンクを取り消しますか？ 共有した相手は開けなくなり、元に戻せません。', '이 링크를 해제할까요? 공유받은 사람은 더 이상 열 수 없으며, 되돌릴 수 없습니다.'))}</p>${act('rev', tr('取り消す', '해제하기'), ' dng')}${act('revno', tr('キャンセル', '취소'))}</div>`
        : `<div class="f">${act('shsave', tr('保存', '저장'), ' pri')}${act('shcancel', tr('キャンセル', '취소'))}<span style="flex:1"></span>${shHist ? '' : act('revask', tr('リンクを取り消す', '링크 해제'), ' dng')}</div>`}</div>`;
  }
  function shareHtml() {
    const all = S.shares || [], old = all.filter((v) => v.state !== 'open'), list = shHist ? old : all.filter((v) => v.state === 'open');
    const row = (v) => `<li><span class="g">${esc(v.note || tr('メモなし', '메모 없음'))}</span><span>${esc(date(v.created) + tr('〜', '~') + endText(v))}</span>${shHist ? `<span class="inq-tag">${esc(v.state === 'revoked' ? tr('取り消し', '해제됨') + (v.revokedAt ? ' ' + date(v.revokedAt) : '') : tr('期限切れ', '만료'))}</span>` : cpBtn(v)}${v.state === 'revoked' || shE?.id === v.id ? '' : `<button type="button" class="inq-btn sm" data-act="shedit" data-sid="${esc(v.id)}">${esc(tr('編集', '편집'))}</button>`}${shE?.id === v.id ? shareForm() : ''}</li>`;
    const rows = list.length ? `<ul>${list.map(row).join('')}</ul>` : '', msg = '<span class="inq-msg" id="inqShMsg" role="status"></span>';
    if (shHist) return `<section class="inq-share"><div class="top"><h3>${esc(tr('共有リンクの履歴', '공유 링크 이력'))}</h3><button type="button" class="inq-btn sm" data-act="shhist">← ${esc(tr('共有リンクに戻る', '공유 링크로 돌아가기'))}</button></div>
      <p>${esc(tr('取り消したリンクと期限切れのリンクです。どちらも開けません。期限切れのリンクは、「編集」で期限を延ばすと再び使えます。', '해제한 링크와 만료된 링크입니다. 모두 열 수 없습니다. 만료된 링크는 ‘편집’에서 기한을 연장하면 다시 사용할 수 있습니다.'))}</p>${msg}${rows || `<p>${esc(tr('履歴はまだありません。', '아직 이력이 없습니다.'))}</p>`}</section>`;
    return `<section class="inq-share"><div class="top"><h3>${esc(tr('共有リンク', '공유 링크'))}</h3>${old.length ? `<button type="button" class="inq-btn sm" data-act="shhist">${esc(tr(`履歴（${old.length}）`, `이력 (${old.length})`))}</button>` : ''}</div>
      <p>${esc(tr('リンクを開くと、ログインなしでお問い合わせの内容と返信履歴を閲覧できます（編集はできません）。メールアドレス・メモ・下書きは表示されません。', '링크를 열면 로그인 없이 문의 내용과 답장 이력을 볼 수 있습니다(편집 불가). 이메일 주소·메모·초안은 표시되지 않습니다.'))}</p>
      <div class="f"><input id="inqNote" maxlength="40" placeholder="${esc(tr('共有する相手（メモ）', '공유할 사람 (메모)'))}" aria-label="${esc(tr('共有する相手', '공유할 사람'))}"><select id="inqDays" aria-label="${esc(tr('期限', '기한'))}">${[7, 30, 90, 0].map((n) => `<option value="${n}"${n === 30 ? ' selected' : ''}>${esc(n ? tr(`${n}日`, `${n}일`) : tr('無期限', '무기한'))}</option>`).join('')}</select><button type="button" class="inq-btn pri" data-act="mk">${esc(tr('リンクを作る', '링크 만들기'))}</button></div>
      ${msg}${rows}</section>`;
  }
  function draw() {
    const all = sorted(), n = (k) => all.filter((x) => x.status === k).length;
    if (fil !== 'all' && !n(fil)) fil = 'all';
    const list = fil === 'all' ? all : all.filter((x) => x.status === fil);
    if (!list.some((x) => x.id === sel)) { sel = list[0]?.id || ''; open = false; }
    if (ed && ed.id !== sel) ed = null;
    // やりとりの見えている場所：同じ人なら保ち、人を変えた・通数が増えた・返信を足すときは、いちばん下（新しいほう）
    const box = root.querySelector('.inq-chat'), it = cur(), sk = it ? [it.id, open, it.mails.length + it.replies.length, ed?.k === 'rep' && !ed.at].join('|') : '', top = box && sk === chatKey ? box.scrollTop : null;
    root.className = 'inq' + (open ? ' open' : ''); root.lang = lang;
    root.innerHTML = `<div class="inq-top"><button type="button" class="inq-btn inq-back" data-act="back">← ${esc(tr('一覧に戻る', '목록으로'))}</button><h2>${esc(tr('HIYOKO のお問い合わせ', 'HIYOKO 문의'))}</h2><span class="sp"></span>
      <div class="inq-seg" role="group" aria-label="${esc(tr('言語', '언어'))}"><button type="button" data-lang="ja" lang="ja" aria-pressed="${lang === 'ja'}">日本語</button><button type="button" data-lang="ko" lang="ko" aria-pressed="${lang === 'ko'}">한국어</button></div>
      ${S.shared ? '' : `<a class="inq-btn" href="https://mails.office.hiworks.com/list/all?page=1" target="_blank" rel="noopener">${esc(tr('ハイワークス', '하이웍스'))} ↗</a>`}
      ${S.owner ? `<button type="button" class="inq-btn" data-act="share" aria-expanded="${shareOpen}">${esc(tr('共有リンク', '공유 링크'))}</button>` : ''}</div>
      ${S.owner ? `<div class="inq-lk">${linksHtml()}</div>` : ''}${shareOpen ? shareHtml() : ''}
      ${all.length ? `<div class="inq-fil" role="group" aria-label="${esc(tr('状態で絞り込む', '상태별로 보기'))}"><button type="button" data-fil="all" aria-pressed="${fil === 'all'}">${esc(tr('すべて', '전체'))}<b>${all.length}</b></button>${ORDER.filter(n).map((k) => `<button type="button" data-fil="${k}" aria-pressed="${fil === k}">${esc(tr(...ST[k]))}<b>${n(k)}</b></button>`).join('')}</div>
      <div class="inq-cols"><ul class="inq-list">${list.map(rowHtml).join('')}</ul><div class="inq-det">${detailHtml(cur())}</div></div>` : `<p class="inq-empty">${esc(tr('お問い合わせはまだありません。', '아직 등록된 문의가 없습니다.'))}</p>`}`;
    chatKey = sk; const nb = root.querySelector('.inq-chat'); if (nb) nb.scrollTop = top ?? nb.scrollHeight;
  }
  const put = (item) => { const i = S.items.findIndex((x) => x.id === item.id); if (i < 0) S.items.push(item); else S.items[i] = item; };
  async function write(body, ok) {
    say(tr('保存しています…', '저장 중입니다…'));
    try { put((await S.send(body)).item); note = { text: ok }; draw(); return true; }
    catch { say(tr('保存できませんでした。入力した内容は残っています。少し待ってから、もう一度お試しください。', '저장하지 못했습니다. 입력한 내용은 그대로 남아 있습니다. 잠시 후 다시 시도해 주세요.'), true); return false; }
  }
  // 編集の保存。編集した欄だけを、いま持っている1件に重ねて送る（届いたメールはそのまま）。ほかの人が先に直していたら読みなおし、書いた文は残す
  const edSay = (t) => { const el = root.querySelector('[data-edmsg]'); if (el) { el.textContent = t; el.classList.add('ng'); } };
  async function edSave(del) {
    const it = cur(), v = ed.v;
    if (ed.k === 'rep' && !del) {
      if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(v.at)) { edSay(tr('日時を入力してください。', '일시를 입력해 주세요.')); return; }
      if (!v.body.ja.trim() && !v.body.ko.trim()) { edSay(tr('送信した文章を入力してください。', '보낸 내용을 입력해 주세요.')); return; }
      if (it.replies.some((x) => x.at === v.at && x.at !== ed.at)) { edSay(tr('同じ日時の返信がすでにあります。日時を変えてください。', '같은 일시의 답장이 이미 있습니다. 일시를 바꿔 주세요.')); return; }
    }
    if (ed.k === 'info' && !v.name.ja.trim() && !v.name.ko.trim()) { edSay(tr('差出人の名前を入力してください。', '보낸 사람 이름을 입력해 주세요.')); return; }
    const next = ed.k === 'info' ? { ...it, ...v } : { ...it, replies: [...it.replies.filter((x) => x.at !== ed.at), ...(del ? [] : [{ by: '', ...it.replies.find((x) => x.at === ed.at), ...v }])] };
    root.querySelectorAll('.inq-ed button').forEach((x) => { x.disabled = true; });
    try { put((await S.send({ op: 'save', item: next, rev: it.rev })).item); ed = null; note = { text: tr('保存しました', '저장했습니다') }; draw(); }
    catch (e) {
      if (e.code === 'stale') { try { S.items = (await S.reload()).items; draw(); } catch {} edSay(tr('ほかの人が先に編集していたため、最新の内容を読み込みました。入力した内容は残っています。確認してから、もう一度「保存」を押してください。', '다른 사람이 먼저 수정해서 최신 내용을 불러왔습니다. 입력한 내용은 그대로 남아 있습니다. 확인한 뒤 ‘저장’을 다시 눌러 주세요.')); }
      else edSay(tr('保存できませんでした。入力した内容は残っています。少し待ってから、もう一度お試しください。', '저장하지 못했습니다. 입력한 내용은 그대로 남아 있습니다. 잠시 후 다시 시도해 주세요.'));
      root.querySelectorAll('.inq-ed button').forEach((x) => { x.disabled = false; });
    }
  }
  // 2つの言語の下書き（いま書いている分を重ねる）
  const draftNow = (it) => { const v = { ja: it.draft?.ja || '', ko: it.draft?.ko || '' }; for (const l of ['ja', 'ko']) if (drafts.has(it.id + '|' + l)) v[l] = drafts.get(it.id + '|' + l); return v; };
  const forget = (id) => { drafts.delete(id + '|ja'); drafts.delete(id + '|ko'); };

  root.addEventListener('click', (e) => { const d = e.target.closest('.inq-sum>summary')?.parentElement; if (d) sumOpen = !d.open; });
  root.oninput = (e) => {
    const s = e.target.dataset.sh; if (s && shE) { shE[s] = s === 'renew' ? e.target.checked : e.target.value; if (s === 'until') root.querySelector('[data-act=shinf]')?.setAttribute('aria-pressed', String(!shE.until)); }
    if (e.target.dataset.act === 'draft') drafts.set(dk(), e.target.value);
    const k = e.target.dataset.ed; if (k && ed) { if (typeof ed.v[k] === 'string') ed.v[k] = e.target.value; else ed.v[k][lang] = e.target.value; }
  };
  root.onchange = (e) => { if (e.target.dataset.act === 'status') write({ op: 'patch', id: sel, status: e.target.value }, tr('状態を変更しました', '상태를 변경했습니다')); };
  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.lang) { lang = b.dataset.lang; try { localStorage.setItem(LKEY, lang); } catch {} note = null; draw(); S.onLang?.(lang); return; }
    if (b.dataset.full) { full.add(b.dataset.full); draw(); return; }
    if (b.dataset.fil) { fil = b.dataset.fil; draw(); return; }
    if (b.dataset.id) {
      sel = b.dataset.id; note = null; open = true; sumOpen = null; draw();
      if (narrow()) { history.pushState({ inq: sel }, ''); root.scrollIntoView(); }
      return;
    }
    const it = cur(), act = b.dataset.act;
    if (act === 'back') { if (history.state?.inq) history.back(); else { open = false; draw(); } return; }
    if (act === 'edinfo') { ed = { k: 'info', id: it.id, v: structuredClone({ name: it.name, subject: it.subject, points: it.points, memo: it.memo, person: it.person || '' }) }; draw(); root.querySelector('[data-ed]')?.focus({ preventScroll: true }); return; }
    if (act === 'edrep') { const x = it.replies.find((y) => y.at === b.dataset.at); ed = { k: 'rep', id: it.id, at: x ? x.at : '', v: { at: x ? x.at : kstNow(), body: x ? { ...x.body } : { ja: '', ko: '' } } }; draw(); root.querySelector('textarea[data-ed]')?.focus({ preventScroll: true }); return; }
    if (act === 'edcancel') { ed = null; draw(); return; }
    if (act === 'edsave') { edSave(); return; }
    if (act === 'edel') { if (b.dataset.sure) edSave(true); else { b.dataset.sure = 1; b.textContent = tr('もう一度押すと削除されます', '한 번 더 누르면 삭제됩니다'); } return; }
    if (act === 'copy') { const ok = await copy(root.querySelector('textarea[data-act=draft]').value); say(ok ? tr('コピーしました', '복사했습니다') : tr('コピーできませんでした', '복사하지 못했습니다'), !ok); return; }
    if (act === 'save') { b.disabled = true; const id = it.id; if (await write({ op: 'patch', id, draft: draftNow(it) }, tr('下書きを保存しました', '초안을 저장했습니다'))) forget(id); else b.disabled = false; return; }
    if (act === 'sent') {
      const body = draftNow(it);
      if (!body.ja.trim() && !body.ko.trim()) { say(tr('送信した文章を上の欄に入力してから押してください。', '보낸 내용을 위 칸에 입력한 뒤 눌러 주세요.'), true); return; }
      b.disabled = true; const id = it.id;
      if (await write({ op: 'reply', id, at: kstNow(), by: '', body }, tr('返信履歴に追加し、返信済みにしました', '답장 이력에 추가하고 ‘답장 완료’로 변경했습니다'))) { forget(id); draw(); } else b.disabled = false;
      return;
    }
    const shSay = (t) => { const el = root.querySelector('#inqShMsg'); if (el) el.textContent = t; };
    if (act === 'share') {
      shareOpen = !shareOpen; shE = null; shAsk = shHist = false; draw();
      if (shareOpen) try { S.shares = (await S.share()).shares; if (shareOpen) draw(); } catch { shSay(tr('一覧を読み込めませんでした', '목록을 불러오지 못했습니다')); }
      return;
    }
    const focusOn = (a, id) => root.querySelector(`[data-act=${a}]${id ? `[data-sid="${id}"]` : ''}`)?.focus();
    if (act === 'shhist') { shHist = !shHist; shE = null; shAsk = false; draw(); focusOn('shhist'); return; }
    if (act === 'shedit') {
      const v = S.shares.find((x) => x.id === b.dataset.sid), until = v.exp ? ymd(v.exp) : '';
      shE = { id: v.id, note: v.note, until, old: until, renew: false }; shAsk = false; draw(); root.querySelector('[data-sh=note]')?.focus(); return;
    }
    if (act === 'shcancel') { const id = shE.id; shE = null; draw(); focusOn('shedit', id); return; }
    if (act === 'shplus' || act === 'shinf') {
      shE.until = act === 'shinf' ? '' : plus(shE.until, +b.dataset.days); const n = b.dataset.days; draw();
      root.querySelector(n ? `[data-act=shplus][data-days="${n}"]` : '[data-act=shinf]')?.focus(); return;
    }
    if (act === 'revask' || act === 'revno') { shAsk = act === 'revask'; draw(); focusOn(shAsk ? 'revno' : 'revask'); return; }
    if (act === 'mk' || act === 'rev' || act === 'shsave') {
      if (act === 'shsave' && !shE.until && root.querySelector('[data-sh=until]').validity.badInput) { shSay(tr('期限の日付をご確認ください。', '기한 날짜를 확인해 주세요.')); return; }
      const body = act === 'mk' ? { op: 'make', days: +root.querySelector('#inqDays').value, note: root.querySelector('#inqNote').value } : act === 'rev' ? { op: 'revoke', id: shE.id }
        : { op: 'edit', id: shE.id, note: shE.note, ...(shE.until !== shE.old ? { until: shE.until } : {}), ...(shE.renew ? { renew: true } : {}) };
      b.disabled = true;
      try {
        const r = await S.share(body), v = r.shares.find((x) => x.id === body.id); S.shares = r.shares; shE = null; shAsk = false;
        if (v?.state === 'open') shHist = false;   // 期限切れを延ばしたら、使えるリンクの画面へ
        draw();
        if (act === 'mk') shSay(tr('リンクを作成しました。下の「リンクをコピー」から共有できます。', '링크를 만들었습니다. 아래 ‘링크 복사’를 눌러 공유해 주세요.'));
        if (act === 'rev') shSay(tr('リンクを取り消し、「履歴」に移しました。このリンクはもう開けません。', '링크를 해제하고 ‘이력’으로 옮겼습니다. 이 링크는 더 이상 열 수 없습니다.'));
        if (act === 'shsave') shSay(r.token ? tr('保存しました。「リンクをコピー」で新しいリンクを共有してください。前のリンクはもう開けません。', '저장했습니다. ‘링크 복사’를 눌러 새 링크를 공유해 주세요. 이전 링크는 더 이상 열 수 없습니다.') : tr('保存しました。リンクは変わりません。', '저장했습니다. 링크는 그대로입니다.'));
      } catch (e) {
        b.disabled = false;
        shSay(e.code === 'past' ? tr('期限が過ぎています。今日以降の日付か「無期限」を選んでください。', '기한이 지났습니다. 오늘 이후 날짜나 ‘무기한’을 선택해 주세요.') : tr('処理できませんでした。少し待ってから、もう一度お試しください。', '처리하지 못했습니다. 잠시 후 다시 시도해 주세요.'));
      }
      return;
    }
    if (act === 'cpurl') {
      const v = S.shares.find((x) => x.id === b.dataset.sid), ok = await copy(shareUrl(v.token)), who = v.note || tr('メモなし', '메모 없음');
      shSay(ok ? tr(`「${who}」のリンクをコピーしました`, `‘${who}’ 링크를 복사했습니다`) : tr('コピーできませんでした', '복사하지 못했습니다'));
    }
  };
  addEventListener('popstate', (e) => { if (!root.isConnected || !narrow()) return; const id = e.state?.inq; if (id) { sel = id; open = true; } else open = false; draw(); });
  draw(); loadLinks();
  return { draw, put, loadLinks };
}

// ---- タスクのページ（関係者以上）----
async function api(path, body) {
  const tk = window.triToken ? await window.triToken() : null;
  if (!tk) throw Object.assign(new Error('login'), { code: 'login' });
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', cache: 'no-store', headers: { Authorization: 'Bearer ' + tk, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || (!j.items && !j.item && !j.shares && !j.ok)) throw Object.assign(new Error(j.error || 'server'), { code: j.error || 'server' });
  return j;
}
let V = null, S = null, busy = null;
export function drawInquiries(root) {
  return busy ||= (async () => {
    try {
      const j = await api('/board/inquiries');
      if (V) { Object.assign(S, j); if (!root.querySelector(':is(textarea,input):focus')) V.draw(); V.loadLinks(); }
      else { S = { ...j, send: (b) => api('/board/inquiries', b), share: (b) => api('/board/inquiry-shares', b), reload: () => api('/board/inquiries') }; V = mount(root, S); }
    } catch (e) {
      if (!V) root.innerHTML = `<p class="inq-empty">${esc(e.code === 'staff' ? tr('お問い合わせを閲覧する権限がありません。オーナーにご依頼ください。', '문의를 볼 권한이 없습니다. 오너에게 권한을 요청해 주세요.') : tr('お問い合わせを読み込めませんでした。少し待ってから、もう一度開いてください。', '문의를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'))}</p>`;
    } finally { busy = null; }
  })();
}
window.inqTool = {
  list: async () => (await api('/board/inquiries')).items,
  save: async (item) => (await api('/board/inquiries', { op: 'save', item, rev: item.rev })).item,
  reply: async (id, at, by, body) => (await api('/board/inquiries', { op: 'reply', id, at, by, body })).item,
};

// ---- 共有リンクのページ（見るだけ）----
export async function mountShared(root, token, onLang) {
  const r = await fetch(API + '/inquiry-view', { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !Array.isArray(j.items)) return r.status === 404 && j.error === 'invalid' ? 'invalid' : 'server';
  mount(root, { items: j.items, write: false, owner: false, shared: true, onLang }); onLang?.(lang);
  return '';
}
