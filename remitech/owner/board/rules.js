// 予約管理の「行」と「その日の状態」の決まり（2026-12-08 に owner/board/index.html から分けた）。
// 予約管理（owner/board/index.html）と REMITECH の入口（/remitech/ の「今日」）が同じものを使う。決まりを変えるときはここだけ直す。
// 状態に要るもの：slots・memos（ハブの公開 /book）、local（この端末の REEL 投稿管理の記録 'reel-admin-plan'）、yuyu（yuyu-plan.js）
// 予約の行（返信・投稿確認の行は予約ではないので出さない）。REEL の Telegram は出さない（2026-12-01 remitech指定）
// 投稿予約ボードだけの決まり（2026-12-01 remitech指定）：NACHA の X 長文・X ことば・IG ストーリーは出さない。
// HIYOKO の X は午前 09:30 と午後 17:00 の2行（2026-12-07 remitech指定。13:00 は出さない）。午前は 2026-12-12 から（12/11 までは予定なし）。
// HIYOKO の TikTok・YouTube は 12/18 から（2026-12-18 remitech「毎日４本ずつ（投稿されていない映像だけ）」）。追いつきの13本は remitech「時間帯による投稿成果を実験できるチャンスでもあるので、夜明けなど広くつかってみよ。」で13の違う時刻（12/18 14・19・23時、12/19 3・8・12・21時、12/20 2・6・10・16時、12/21 4・9・13・17時、各行は book_rows.json の planDays の1日だけ）。12/21 は remitech「20日は21日投稿で　もともとの21日は、21日の17時投稿できる？」で4本にして追いつく。12/21 からは 17:00 の1本（その日の IG の動画）を毎日。
// NACHA の動画は 12/1 から2日ごと（それ以外の日は予定なし）。NACHA の IG 動画はウニョンが担当。
export const HIDE = { nacha: ['X 長文', 'X ことば（talk）', 'IG ストーリー'], hiyoko: ['投稿 13:00'] };
// 行の始まる日（この日より前は予定なし）。キーは「チャンネル|SNS|時刻」（2026-12-07 remitech指定：HIYOKO X 午前は 12/12 から）
// HIYOKO X 午前は 2026-12-09 remitech「投稿管理にあるものを基準とする」「それにあわせて、予約もひらいて」で、投稿管理の企画（12/4〜）に合わせた（前は 12/12 から）
export const START = { 'hiyoko|X|09:30': '2026-12-04', 'hiyoko|IG|17:01': '2026-12-08', 'hiyoko|FB|17:01': '2026-12-08', 'nacha|FB|20:01': '2026-12-09', 'hiyoko|TT|14:00': '2026-12-18', 'hiyoko|TT|19:00': '2026-12-18', 'hiyoko|TT|23:00': '2026-12-18', 'hiyoko|TT|03:00': '2026-12-19', 'hiyoko|TT|08:00': '2026-12-19', 'hiyoko|TT|12:00': '2026-12-19', 'hiyoko|TT|21:00': '2026-12-19', 'hiyoko|TT|02:00': '2026-12-20', 'hiyoko|TT|06:00': '2026-12-20', 'hiyoko|TT|10:00': '2026-12-20', 'hiyoko|TT|16:00': '2026-12-20', 'hiyoko|TT|04:00': '2026-12-21', 'hiyoko|TT|09:00': '2026-12-21', 'hiyoko|TT|13:00': '2026-12-21', 'hiyoko|YT|14:00': '2026-12-18', 'hiyoko|YT|19:00': '2026-12-18', 'hiyoko|YT|23:00': '2026-12-18', 'hiyoko|YT|03:00': '2026-12-19', 'hiyoko|YT|08:00': '2026-12-19', 'hiyoko|YT|12:00': '2026-12-19', 'hiyoko|YT|21:00': '2026-12-19', 'hiyoko|YT|02:00': '2026-12-20', 'hiyoko|YT|06:00': '2026-12-20', 'hiyoko|YT|10:00': '2026-12-20', 'hiyoko|YT|16:00': '2026-12-20', 'hiyoko|YT|04:00': '2026-12-21', 'hiyoko|YT|09:00': '2026-12-21', 'hiyoko|YT|13:00': '2026-12-21', 'hiyoko|TT|17:00': '2026-12-21', 'hiyoko|YT|17:00': '2026-12-21' };  // NACHA FB 動画は 2026-12-09 から（remitech指定で追加）
// HIYOKO FB も同じ形（2026-12-08 remitech指定）：それまでの「フィード」（鍵 17:00）は「動画」へ、新しいフィードは鍵 17:01・12/8 から
// HIYOKO IG：2026-12-07 に IG 動画の行を足した（remitech指定）。それまでの「フィード」の記録（鍵 17:00）は全部「動画」の行へ（行の名前を変えただけ）。
// 新しいフィードの行は、同じ 17:00 投稿でも記録が重ならないよう鍵の時刻を 17:01 にし、画面には showTime を出す。12/8 から。2026-12-22 から HIYOKO IG フィードの showTime は 16:59（動画 17:00 より先に出して並びをそろえる）。投稿管理の文の時刻 17:00 とは planTime でつなぐ
// 午前・午後を名前に出す行（2026-12-07 remitech指定）。キーは「チャンネル|SNS」
export const AMPM = ['hiyoko|X'];
export const EVERY = { nacha: { labels: ['IG 動画', 'TikTok 動画', 'YouTube 動画', 'FB 動画'], from: '2026-12-01', days: 2 } };
export const OWNER = { 'nacha|IG 動画': 'ウニョン' };
// 運用一時中止（2026-12-10 remitech「NACHA FBを灰色つけにしたら」「運営の一時中止となるため。運用するアカウントを変更するから」）。
// キーは「チャンネル|SNS」。from 以降のまだの枠は予定なし（灰色）にして、赤・やり残しに数えない。予約済みなど、すでにある記録はそのまま出す
export const PAUSE = { 'nacha|FB': { from: '2026-12-10', ja: '運用一時中止', ko: '운영 일시 중지' } };
export const pauseOf = (ch, r, date) => { const p = PAUSE[ch + '|' + (r.platforms || ['X'])[0]]; return p && (!date || date >= p.from) ? p : null; };
// 行の非アクティブ（2026-12-17 remitech「行の非アクティブ化する機能を追加。灰色とかそれらしきデザにしてわかりやすくする」）：予約管理の画面（オーナー）で行ごとに切り替える。
// 記録はハブの /book の memos「rowoff|チャンネル|SNS|時刻」（Worker 変更なし）。値は期間のならび「開始日~終了日,開始日」（終了日はその日から戻る。終わりのないものが今の非アクティブ）。
// 期間の中のまだの枠は運用一時中止（PAUSE）と同じく予定なし（灰色）。すでにある記録はそのまま。PAUSE は rules.js に書く SNS ごとの決まり、こちらは画面から行ごと
export const rowKeyOf = (ch, r) => `rowoff|${ch}|${(r.platforms || ['X'])[0]}|${r.time}`;
export const rowOffRanges = (memos, ch, r) => String((memos || {})[rowKeyOf(ch, r)] || '').split(',').map((x) => x.split('~')).filter((x) => /^\d{4}-\d\d-\d\d$/.test(x[0])).map(([from, to]) => ({ from, to: /^\d{4}-\d\d-\d\d$/.test(to || '') ? to : '' }));
// date なし＝今（終わりのない期間がある）。date あり＝その日が期間の中
export const rowOffOf = (memos, ch, r, date) => { const g = rowOffRanges(memos, ch, r).find((x) => (date ? date >= x.from && (!x.to || date < x.to) : !x.to)); return g ? { from: g.from, ja: '非アクティブ', ko: '비활성', row: true } : null; };
// 枠の鍵「チャンネル|日付|SNS|時刻」
export const slotKeyOf = (ch, r, date) => `${ch}|${date}|${(r.platforms || ['X'])[0]}|${timeOn(ch, r, date)}`;
// 投稿時間を変えた行：変える前の日は、前の時刻の印を読む（過去の印が「まだ」に見えないように）（2026-12-01）
// 古い順に並べる。NACHA の IG 動画（リール）は 12/6 から 21:00 → 12:00（2026-12-05 remitech指定）
export const OLD_TIME = { 'nacha|IG 動画': [{ before: '2026-12-01', time: '20:10' }, { before: '2026-12-06', time: '21:00' }], 'reel|IG ストーリー': [{ before: '2026-12-01', time: '17:00' }] };
export const timeOn = (ch, r, date) => { const o = (OLD_TIME[ch + '|' + r.label] || []).find((x) => date < x.before); return o ? o.time : r.time; };
// 行は SNS の順（X→IG→FB…。2026-12-07 remitech指定。前は時刻の順）。丸の data-row はこの順の番号（記録は枠の鍵なので順を変えても影響なし）
export const PF_ORDER = ['X', 'IG', 'IGS', 'FB', 'TT', 'YT', 'TG'];
export const pfRank = (r) => { const pf = (r.platforms || ['X'])[0]; return PF_ORDER.indexOf(pf === 'IGS' ? 'IG' : pf) + 1 || 99; };  // IG ストーリーは IG の中に入れる
export const kindRank = (r) => (/フィード/.test(r.label || '') ? 0 : (r.platforms || [])[0] === 'IGS' || /ストーリー/.test(r.label || '') ? 1 : 2);
export function rowsIn(groups, ch) {
  return (groups.find((g) => g.channel === ch)?.rows || []).filter((r) => !r.reply && !r.check && !(HIDE[ch] || []).some((h) => h === r.label || h === r.label + ' ' + r.time))
    .slice().sort((a, b) => pfRank(a) - pfRank(b) || kindRank(a) - kindRank(b) || (a.time || '').localeCompare(b.time || ''));  // SNS順（X→IG→FB…）、IG はフィード→ストーリー→ほか、あとは時刻順（2026-12-07 remitech指定）
}
// 同じSNS・同じ種類で時刻だけちがう行は、画面では1行にまとめる（2026-12-18 remitech「予約管理で同じプラットフォーム（TIKTOKなど）で、複数投稿は、一行にし、ボタンにカーソルを乗せ、各時間のボタンがみれるようにする」）。
// 記録（枠の鍵）と丸の data-row（rowsIn の番号）はまとめる前のまま。午前・午後を名前に出す行（AMPM）はまとめない。
// groupKeyOf：まとめる鍵（'' はまとめない）。rowGroups：rowsIn の結果を [[番号,…],…] に（並びは最初の行の位置）
export const groupKeyOf = (ch, r) => { const pf = (r.platforms || ['X']).join('+'); return AMPM.includes(ch + '|' + (r.platforms || ['X'])[0]) ? '' : `${pf}|${r.label || ''}`; };
export function rowGroups(rows, ch) {
  const m = new Map(), out = [];
  rows.forEach((r, i) => { const k = groupKeyOf(ch, r) || '#' + i; if (!m.has(k)) { const g = []; m.set(k, g); out.push(g); } m.get(k).push(i); });
  return out;
}
// その行が何本の行のまとまりか（1 ならまとめない行）
export const groupSizeOf = (rows, ch, r) => { const k = groupKeyOf(ch, r); return k ? rows.filter((x) => groupKeyOf(ch, x) === k).length : 1; };
// 仮チェックの確定（memos「ok|枠の鍵」が owner:… か role:…）
export const fixedIn = (memos, ch, r, date) => { const v = memos['ok|' + slotKeyOf(ch, r, date)]; return typeof v === 'string' && (v.startsWith('owner') || v.startsWith('role:')); };  // role: は green の役割が確定した印（2026-12-07）
// その日の状態：ok 予約済み / todo まだ / skip 投稿しない / off 予定なし（投稿予約ボードは予約できたかだけを出す。ハブの予約タブと同じ）
export function stateIn({ slots, memos, local, yuyu }, ch, r, date, opt) {
  const fixed = (c, rr, d) => fixedIn(memos, c, rr, d);
  const dt = new Date(date + 'T00:00:00');
  // ハブと同じ：planDays は planFrom〜planTo の間だけ効く。その外は曜日の決まり
  if (r.planDays && date >= (r.planFrom || '') && date <= (r.planTo || '9999')) { if (!r.planDays.includes(date)) return 'off'; }
  else if (r.weekdays && !r.weekdays.includes(dt.getDay())) return 'off';
  const st = START[`${ch}|${(r.platforms || ['X'])[0]}|${r.time}`];
  if (st && date < st) return 'off';
  // YUYU：投稿管理の md がある月は、md の投稿日だけが予定
  const yd = ch === 'yuyu' && yuyu.months.has(date.slice(0, 7)) ? yuyu.days[date] : undefined;
  if (ch === 'yuyu' && yuyu.months.has(date.slice(0, 7)) && !yd) return 'off';
  const ev = EVERY[ch];
  if (ev && ev.labels.includes(r.label) && date >= ev.from && Math.round((dt - new Date(ev.from + 'T00:00:00')) / 864e5) % ev.days) return 'off';
  const pfs = r.platforms || ['X'];
  const sl = pfs.map((pf) => slots[`${ch}|${date}|${pf}|${timeOn(ch, r, date)}`]).filter(Boolean);
  if (sl.length && sl.some((x) => x.skip)) return 'skip';  // ハブの予約タブで「投稿しない」にした日
  if (sl.length === pfs.length && sl.every((x) => x.scheduled || x.posted)) return sl.every((x) => x.posted) || fixed(ch, r, date) ? 'ok' : 'tmp';
  if (opt && opt.hubOnly) return 'todo';
  if (yd && ((r.platforms || ['X']).includes('X') ? yd.x : yd.meta)) return 'ok';  // YUYU 投稿管理の予約完了（このブラウザ）
  if (ch === 'reel') {  // この端末の投稿管理の記録で補う（IG ストーリー・Telegram）
    const pf = pfs[0], p = pf === 'IGS' ? local['IG|' + date] : null;
    if (p && (p.st === 'booked' || p.st === 'done' || (pf === 'IGS' && p.story))) return 'ok';
  }
  return pauseOf(ch, r, date) || rowOffOf(memos, ch, r, date) ? 'off' : 'todo';  // 運用一時中止・非アクティブの行のまだの枠は予定なし
}
// 行の名前をそろえる（2026-12-05 remitech指定）：SNS名（太字）＋種類（細字）。種類は 投稿・スレッド・フィード・ストーリー・動画 など。ハブのデータ（label）は変えず、表示だけ
export const PF_NAME = { X: 'X', IG: 'IG', IGS: 'IG', FB: 'FB', TT: 'TikTok', YT: 'YouTube', TG: 'Telegram' };
export const KIND_FIX = { 'ret|X 投稿予約': '投稿', 'ret|IG 投稿予約': 'フィード' };
export function nameOf(ch, r) {
  const pf = (r.platforms || ['X']).map((x) => PF_NAME[x] || x).join('・');
  let k = KIND_FIX[ch + '|' + r.label];
  if (k === undefined) { k = r.label || ''; for (const p of [pf, ...(r.platforms || []).map((x) => PF_NAME[x] || x)]) if (k.startsWith(p + ' ')) { k = k.slice(p.length + 1); break; } }
  if (!k && (r.platforms || [])[0] === 'IGS') k = 'ストーリー';
  // HIYOKO の X は「投稿」でなく「フィード」（2026-12-08 remitech「HIYOKO Xの投稿の代わりにフィードに変える」。IG・FB とそろえる）
  if (ch === 'hiyoko' && (r.platforms || ['X'])[0] === 'X' && k === '投稿') k = 'フィード';
  if (AMPM.includes(ch + '|' + (r.platforms || ['X'])[0]) && r.time) k = (r.time < '12:00' ? '午前' : '午後') + (k ? ' ' + k : '');
  return { pf, kind: k };
}
// 素材が足りない枠に出す指示の種類：img＝画像をのせる・vid＝動画をのせる・txt＝文を入れる・wait＝確認する。
// 書いてある理由（memos「mat|…」の part:理由）で決め、理由がなければ行の種類（TikTok・YouTube・動画・リールは vid、ほかは img）で決める
// （2026-12-29 remitech「青が指示だから、画像または動画をのせてくださいってわかりやすくしたい」）
export const mediaOf = (r) => (/動画|リール|ショート|reel|shorts/i.test(r.label || '') || (r.platforms || []).some((x) => x === 'TT' || x === 'YT') ? 'vid' : 'img');
export function askOf(r, note) {
  const n = String(note || '');
  if (/画像|イメージ|写真|サムネ|이미지|사진/.test(n)) return 'img';
  if (/動画|映像|동영상|영상/.test(n)) return 'vid';
  if (/文|タイトル|キャプション|誤字|ハッシュタグ|문구|글|제목|오타/.test(n)) return 'txt';
  if (/確認|承認|進行中|確認待ち|확인|승인|진행/.test(n)) return 'wait';
  return mediaOf(r);
}
// 画像・動画・文がない印の色：投稿日までの営業日で決める（2026-12-29 remitech「期間が迫ったものは赤表示にすべきか」「赤点滅にする。その中間は黄色？余裕があるのは青とか」）。
// due＝この日数以下は赤の点滅（当日・過ぎた日も）、soon＝この日数以下は黄、それより先は青。日数を変えるときはここだけ直す。isOff(日付)＝土日・祝日なら true
export const ASK_DAYS = { due: 2, soon: 4 };
export function askLevel(date, today, isOff) {
  let n = 0; const t = new Date(today + 'T00:00:00Z');
  while (n <= ASK_DAYS.soon) { t.setUTCDate(t.getUTCDate() + 1); const d = t.toISOString().slice(0, 10); if (d > date) break; if (!isOff(d)) n++; }
  return n <= ASK_DAYS.due ? 'due' : n <= ASK_DAYS.soon ? 'soon' : '';
}
// 行の名前の言葉の韓国語（表示だけ。前から順に置きかえる）
export const KO_WORDS = [['IG ストーリー', 'IG 스토리'], ['ストーリー', '스토리'], ['フィード', '피드'], ['動画', '동영상'], ['スレッド', '스레드'], ['投稿予約', '게시 예약'], ['投稿', '게시'], ['午前', '오전'], ['午後', '오후'], ['長文', '장문'], ['ことば', '한마디'], ['返信', '답글'], ['未定', '미정']];
