/* 投稿ドラフト（게시물_드래프트_YYYY-MM_vX.Y.md）から、その月の「📋 ○월 게시 목록」を読み出す。
   画面（admin.js）とテスト（posts.test.mjs）の両方から使う。 */
(function (root) {
  'use strict';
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
          cur = { month: +h[1], day: +h[2], dow: h[3], head: h[4].replace(/^[—\-\s]+/, ''), star: (h[4].match(/★\s*(\S+)/) || [])[1] || '', image: '', files: [], kind: '', x: '', ig: '', same: false };
          posts.push(cur); label = null; continue;
        }
        if (!cur) continue;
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
    return { year: year, month: month, posts: posts };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { parsePosts: parsePosts };
  else root.YuyuPosts = { parsePosts: parsePosts };
})(this);
