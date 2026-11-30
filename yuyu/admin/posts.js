/* 投稿ドラフト（게시물_드래프트_YYYY-MM_vX.Y.md）から、その月の「📋 ○월 게시 목록」を読み出す。
   画面（admin.js）とテスト（posts.test.mjs）の両方から使う。 */
(function (root) {
  'use strict';
  var KDOW = ['일', '월', '화', '수', '목', '금', '토'];
  function dowOf(y, m, d) { return KDOW[new Date(y, m - 1, d).getDay()]; }  // 曜日は日付から決める（md の書き間違いを直す）
  function parsePosts(md) {
    var lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
    var start = -1, month = '';
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^##\s+📋\s*(\d{1,2})\s*월\s*게시\s*목록/);
      if (m) { start = i; month = m[1]; break; }
    }
    var ym = String(md || '').match(/^#\s.*?(20\d\d)-(\d{2})/m), year = ym ? +ym[1] : new Date().getFullYear();
    if (start < 0) return { year: year, month: '', posts: [] };
    var posts = [], cur = null, label = null, inCode = false, buf = [];
    for (var j = start + 1; j < lines.length; j++) {
      var l = lines[j];
      if (!inCode && /^(##\s|#\s|---\s*$)/.test(l)) break;
      if (!inCode) {
        var h = l.match(/^###\s+(\d{1,2})\/(\d{1,2})\s*\(([^)]+)\)\s*(.*)$/);
        if (h) {
          cur = { month: +h[1], day: +h[2], dow: dowOf(year, +h[1], +h[2]), head: h[4].replace(/^[—\-\s]+/, ''), star: (h[4].match(/★\s*(\S+)/) || [])[1] || '', image: '', files: [], kind: '', x: '', ig: '', same: false, time: '09:00' };
          posts.push(cur); label = null; continue;
        }
        if (!cur) continue;
        var tm = l.match(/^-\s*시각:\s*(\d{1,2}):(\d{2})/);  // 予約の時刻（韓国時間）。無ければ 9:00
        if (tm) { cur.time = (tm[1].length < 2 ? '0' : '') + tm[1] + ':' + tm[2]; continue; }
        var img = l.match(/^-\s*이미지:\s*(.*)$/);
        if (img) {
          cur.image = img[1].trim();
          cur.kind = /🎨/.test(cur.image) ? 'art' : 'photo';
          var seen = {};
          (cur.image.match(/`[^`]+`/g) || []).forEach(function (f) {
            f = f.slice(1, -1);
            if (/\.(jpe?g|png)$/i.test(f) && !seen[f]) { seen[f] = 1; cur.files.push(f); }
          });
          continue;
        }
        var lab = l.match(/^-\s*(X|IG\s*·\s*FB)\b(.*):\s*$/);
        if (lab) { label = lab[1] === 'X' ? 'x' : 'ig'; if (label === 'x' && /같은 문안/.test(lab[2])) cur.same = true; continue; }
        if (/^```/.test(l) && label) { inCode = true; buf = []; continue; }
      } else {
        if (/^```/.test(l)) { inCode = false; cur[label] = buf.join('\n').trim(); label = null; continue; }
        buf.push(l);
      }
    }
    var pr = parsePrompts(md, month);
    posts.forEach(function (p) { p.prompt = pr[p.month + '/' + p.day] || null; });
    return { year: year, month: month, posts: posts };
  }

  /* 「### X-3. ○월 스타일화 프롬프트」から、日付ごとの画像生成プロンプトを読む。
     「**② 12/11 청화(…) — 원본 photo_….jpg (P2, 연못)**」の次のコードブロックが本文。
     「: I-3 ④ 프롬프트 그대로 사용」のように別の節を指していれば、そちら（### I-3. の **④）の本文を使う。
     返り値は { '12/11': { style, source, note, text, from } }。 */
  function section(lines, test) {
    for (var i = 0; i < lines.length; i++) if (/^###\s/.test(lines[i]) && test(lines[i])) {
      var j = i + 1; while (j < lines.length && !/^#{1,3}\s/.test(lines[j])) j++;
      return lines.slice(i + 1, j);
    }
    return null;
  }
  function codeAfter(lines, k) {
    for (var i = k + 1; i < lines.length; i++) {
      if (/^```/.test(lines[i])) {
        var buf = [];
        for (var j = i + 1; j < lines.length && !/^```/.test(lines[j]); j++) buf.push(lines[j]);
        return buf.join('\n').trim();
      }
      if (/^\*\*[①-⑳]/.test(lines[i])) return '';
    }
    return '';
  }
  function parsePrompts(md, month) {
    var out = {};
    if (!month) return out;
    var lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
    var sec = section(lines, function (l) { return new RegExp('^###\\s+\\S+\\.\\s*' + month + '\\s*월\\s*스타일화\\s*프롬프트').test(l); });
    if (!sec) return out;
    for (var k = 0; k < sec.length; k++) {
      var m = sec[k].match(/^\*\*[①-⑳]\s*(\d{1,2})\/(\d{1,2})\s+(.+?)\s+—\s+원본\s+(\S+)\s*(?:\(([^)]*)\))?\s*\*\*\s*:?\s*(.*)$/);
      if (!m) continue;
      var item = { style: m[3].trim(), source: m[4], note: (m[5] || '').trim(), text: '', from: '' };
      var ref = m[6].match(/([A-Z]-\d+)\s*([①-⑳])/);
      if (ref) {
        item.from = ref[1] + ' ' + ref[2];
        var other = section(lines, function (l) { return l.indexOf('### ' + ref[1] + '.') === 0; });
        if (other) for (var q = 0; q < other.length; q++) if (other[q].indexOf('**' + ref[2]) === 0) { item.text = codeAfter(other, q); break; }
      } else item.text = codeAfter(sec, k);
      if (item.text) out[+m[1] + '/' + +m[2]] = item;
    }
    return out;
  }

  /* 投稿だけの md（テンプレートの形）に書き戻す。parsePosts で読める形。
     月の下書きから必要なもの（投稿日・画像の行・X と Meta の文・絵のプロンプト）だけを残すのにも使う。
     ログイン情報や運用メモなど、ほかの節はここを通ると落ちる。 */
  var NUM = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
  function fence(t) { return '```\n' + String(t || '').replace(/```/g, "'''").trim() + '\n```'; }
  function one(t) { return String(t || '').replace(/[\r\n]+/g, ' ').trim(); }
  function toMd(data) {
    var y = data.year, m = +data.month;
    var posts = (data.posts || []).slice().sort(function (a, b) { return a.month * 100 + a.day - (b.month * 100 + b.day); });
    var out = ['# YUYU KANNONDO 게시물 ' + y + '-' + (m < 10 ? '0' : '') + m, '',
      '<!-- テンプレート: 「### 月/日 (曜)」から次の「###」までが1本。曜日は自動で直る。',
      '     시각: 予約の時刻（韓国時間、カンボジアは2時間前）。이미지: 📸 = 写真をそのまま / 🎨 = 絵（下の「스타일화 프롬프트」に同じ日付で書く）。ファイル名は `` で囲む。',
      '     X と IG · FB の文は ``` の中。X を Meta と同じ文にする日は「- X (IG · FB와 같은 문안):」だけ書いて文は省く。 -->', '',
      '## 📋 ' + m + '월 게시 목록', ''];
    posts.forEach(function (p) {
      var head = one(p.head) || 'X · IG · FB';
      out.push('### ' + p.month + '/' + p.day + ' (' + dowOf(y, p.month, p.day) + ') — ' + head);
      out.push('- 시각: ' + (/^\d{2}:\d{2}$/.test(p.time || '') ? p.time : '09:00') + ' (한국 시간)');
      out.push('- 이미지: ' + (one(p.image) || (p.kind === 'art' ? '🎨' : '📸')));
      if (p.same) out.push('- X (IG · FB와 같은 문안):');
      else { out.push('- X:'); out.push(fence(p.x)); }
      out.push('- IG · FB:'); out.push(fence(p.same ? (p.ig || p.x) : p.ig)); out.push('');
    });
    var arts = posts.filter(function (p) { return p.prompt && p.prompt.text; });
    out.push('## 🎨 ' + m + '월 스타일화 프롬프트', '', '### P-1. ' + m + '월 스타일화 프롬프트', '');
    arts.slice(0, 20).forEach(function (p, i) {
      var pr = p.prompt;
      out.push('**' + NUM[i] + ' ' + p.month + '/' + p.day + ' ' + (one(pr.style) || '그림') + ' — 원본 ' + (one(pr.source).replace(/\s+/g, '_') || '-') + (one(pr.note) ? ' (' + one(pr.note).replace(/[()]/g, '') + ')' : '') + '**');
      out.push(fence(pr.text)); out.push('');
    });
    return out.join('\n');
  }
  /* 空のテンプレート（その月の火・金に1本ずつ。消したり足したりして使う） */
  function template(y, m) {
    var posts = [], last = new Date(y, m, 0).getDate();
    for (var d = 1; d <= last; d++) {
      var w = new Date(y, m - 1, d).getDay();
      if (w === 2 || w === 5) posts.push({ month: m, day: d, head: 'X · IG · FB', image: '📸 (메모) → `파일명.JPG`', kind: 'photo', files: [], time: '09:00', x: 'ここに X の文\n\nMay your day be a peaceful one.\n#yuyukannondo', ig: 'ここに Instagram・Facebook の文\n\nMay your day be a peaceful one.\n#yuyukannondo', same: false, prompt: null });
    }
    return toMd({ year: y, month: m, posts: posts });
  }
  var api = { parsePosts: parsePosts, parsePrompts: parsePrompts, toMd: toMd, template: template, dowOf: dowOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.YuyuPosts = api;
})(this);
