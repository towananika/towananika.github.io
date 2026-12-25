// 「友だちに送る」ボタンと、開いた数・はじめた数（2026-12-25）。index.html から1行で読むだけ。遊びの本体（worlds.js）にはさわらない
// 数：自分のサーバー（hibiki/worker/play-count.js）へ、できごとの名前だけを送る。名前・IP・端末の印は送らない
//   どのページかは data-g（なければ triathlon）。ゲームのほかのページは、はじめた時に window.playStart() を呼ぶ
//   「はじめての人」は、この端末の localStorage の印で見分ける。?me で開いた端末（作る人）と、自動のブラウザは数えない
(function () {
  'use strict';
  var me = document.currentScript, g = (me && me.getAttribute('data-g')) || 'triathlon', API = 'https://hibiki-sync.jaykim-can.workers.dev/play/hit', KEY = 'play-count-' + g, ME = 'play-count-me', PAGE = 'https://towananika.github.io/play/triathlon/', q = new URLSearchParams(location.search), $ = function (i) { return document.getElementById(i); };
  function get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function set(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); return true; } catch (e) { return false; } }
  var m = get(), mine = false; try { if (q.has('me')) localStorage.setItem(ME, '1'); mine = !!localStorage.getItem(ME); } catch (e) {}
  var on = !mine && !q.has('me') && !navigator.webdriver && location.hostname === 'towananika.github.io' && !q.has('dev') && !q.has('still');
  function hit(e) { if (on) try { fetch(API, { method: 'POST', body: JSON.stringify({ g: g, e: e }), keepalive: true }).catch(function () {}); } catch (x) {} }
  // any＝毎回、one＝この端末で初めての時だけ。印を残せない端末では、初めてとは数えない
  function count(any, one) { hit(any); if (on && !m[one]) { m[one] = 1; if (set(m)) hit(one); } }
  count('open', 'new');
  // 1分いた＝見えている時間の合計が60秒になった時に、1度だけ
  var sec = 0, clock = setInterval(function () { if (document.visibilityState !== 'visible' || ++sec < 60) return; clearInterval(clock); count('stay', 'stayer'); }, 1000);
  // はじめた＝題の画面のあと、会話か、歩く画面が初めて出た時
  var bar = $('bar'), talk = $('talk'), done = false; function begin() { if (!done) { done = true; count('start', 'first'); } } window.playStart = begin;
  if (bar && talk) { var o = new MutationObserver(function () { if (done || (bar.hidden && talk.hidden)) return; o.disconnect(); begin(); }); [bar, talk].forEach(function (e) { o.observe(e, { attributes: true, attributeFilter: ['hidden'] }); }); }

  var go = $('go'); if (!go) return;
  // 画面の言葉は、本体と同じく ?lang か端末の言葉で決める
  var lang = q.get('lang') || navigator.language || 'ja', en = !/^ja/i.test(lang), SEND = en ? 'Send to a friend' : '友だちに送る';
  var b = document.createElement('button'); b.type = 'button'; b.id = 'share'; b.textContent = SEND; b.setAttribute('aria-live', 'polite');
  b.style.cssText = 'display:block;width:100%;min-height:48px;margin-top:8px;font-size:15px;background:var(--glass)';
  function say(t) { b.textContent = t; setTimeout(function () { b.textContent = SEND; }, 2600); }
  function old() { var a = document.createElement('textarea'); a.value = PAGE; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); return ok; }
  function copy() { var r = function (ok) { say(ok ? (en ? 'Link copied' : 'リンクをコピーしました') : (en ? 'Could not copy' : 'コピーできませんでした')); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(PAGE).then(function () { r(true); }, function () { r(old()); }); else r(old()); }
  b.addEventListener('click', function () { if (navigator.share) navigator.share({ title: en ? 'Triathlon' : 'トライアスロン', text: en ? 'Fall asleep, and you are in another town. A 3D game in your browser.' : '眠ると、もう1つの町にいる。ブラウザで遊べる3Dゲーム', url: PAGE }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy(); });
  go.insertAdjacentElement('afterend', b);
})();
