// 「いっしょに走るのはだれ？」（2026-12-25）。日本語と英語。/who/ は端末の言葉で切りかえ、/who/en/ はいつも英語。答えは保存も送信もしない
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, BASE = 'https://towananika.github.io/play/triathlon/who/', root = document.currentScript.src.replace(/who\.js.*$/, '');
  var ask1 = new URLSearchParams(location.search).get('lang'), en = document.documentElement.lang === 'en' || ask1 === 'en' || (ask1 !== 'ja' && !/^ja/i.test(navigator.language || 'ja'));
  var T = {
    ja: {
      title: '雨上がりの町で、いっしょに走るのはだれ？', alt: '左から、ネセマ、ビモナ、カピマ', lead: '5つの場面で、自分に近いほうを選んでください。3人のうち1人が、となりに来ます。約1分です。', start: 'はじめる', note: '答えは保存も送信もしません。性格を決める診断ではなく、ゲームの入口の遊びです。',
      prev: '1つもどる', came: 'となりに来たのは', go: 'この人と町を走る', send: '友だちに送る', again: 'もう一度えらぶ', end: '答えが変われば、来る人も変わります。ゲームでは「キャラを選ぶ」から、3人のだれとでも行けます。', about: 'トライアスロンはどんなゲーム？', other: 'English',
      copied: '文とリンクをコピーしました', failed: 'コピーできませんでした', msg: function (n) { return '雨上がりの町で、いっしょに走るのは' + n + 'でした。あなたはだれ？'; },
      who: {
        nagi: ['ネセマ', '話しかけると、返事は少しおくれて来ます。でも、あなたの言ったことは、ちゃんとおぼえています。', '気になる物があると、一度通りすぎてから、もどって見に行く人。急がない夜になりそうです。'],
        ren: ['ビモナ', '初めて会ったのに、もう横にならんで話しています。知らない道があれば、まずそちらへ曲がります。', '楽しいうちに、ふっと先に帰ってしまうことも。もう少しいてほしい時は、そう言ってみてください。'],
        kaya: ['カピマ', '「行けたら行く」と言っていたのに、待ち合わせには先に着いています。', '足が速くて、気がつくと前にいる人。並んで走る練習を、いま、しているところです。']
      },
      q: [
        ['雨がやんだ。まず、どうする？', 'すぐ外へ出て、知らない道へ', '窓をあけて、しばらく外を見る', 'くつをはいて、いつもの道へ'],
        ['友だちと待ち合わせ。あなたは？', '早めに着いて待っている', '着く前から電話で話している', '時間どおり。着いてから少しだまっている'],
        ['道のわきに、小さな灯が見えた。', '通りすぎてから、気になってもどる', 'だれかの物かもしれないので、見守る', 'すぐそばへ行って、さわってみる'],
        ['うれしいことを言われた。', 'その場で、声に出してよろこぶ', '「たいしたことないよ」と言う', '家に帰ってから、じわっと来る'],
        ['朝の駅が見えてきた。最後は？', '全力で走る', 'ゆっくり歩いて、空を見る', '寄り道を1つ見つける']
      ]
    },
    en: {
      title: 'The rain has stopped. Who runs beside you?', alt: 'From left: Nesema, Bimona and Kapima', lead: 'Five small moments. Pick the answer closest to you, and one of three runners will join you. It takes about a minute.', start: 'Start', note: 'Your answers are not saved or sent. This is not a personality test, just a playful way into the game.',
      prev: 'Go back one', came: 'Running beside you:', go: 'Run through the town', send: 'Send to a friend', again: 'Choose again', end: 'Different answers bring a different runner. In the game, menus and subtitles are in English and the voices are in Japanese.', about: 'What kind of game is Triathlon?', other: '日本語',
      copied: 'Text and link copied', failed: 'Could not copy', msg: function (n) { return 'The rain stopped, and ' + n + ' is running beside me. Who runs beside you?'; },
      who: {
        nagi: ['Nesema', 'Say something, and the reply comes a little late. But everything you said is remembered.', 'Nesema walks past the interesting things, then turns back for a second look. This will be an unhurried night.'],
        ren: ['Bimona', 'You have only just met, and Bimona is already chatting at your side. An unknown road? You are turning into it.', 'Bimona sometimes slips away while it is still fun. If you would like a little longer, say so.'],
        kaya: ['Kapima', '"I will come if I can," said Kapima, who then got there before you.', 'Kapima is fast, and is somehow always ahead. Running side by side still takes some practice.']
      },
      q: [
        ['The rain has stopped. What first?', 'Straight out, down a road I do not know', 'Open the window and look out for a while', 'Shoes on, my usual road'],
        ['You are meeting a friend.', 'I am early, and waiting', 'I am on the phone with them before I arrive', 'On time, then quiet for a moment'],
        ['A small light glows beside the road.', 'I walk past, then turn back', 'It may be someone\u2019s, so I keep watch', 'I go right up and touch it'],
        ['Someone says something kind to you.', 'I am happy out loud, right there', '"It was nothing," I say', 'It sinks in after I get home'],
        ['The morning station is in sight. How do you finish?', 'Flat out', 'Walking slowly, watching the sky', 'With one last detour']
      ]
    }
  };
  // 答えの順は、問いごとに人の並びを変えてある
  var BY = [['ren', 'nagi', 'kaya'], ['kaya', 'ren', 'nagi'], ['nagi', 'kaya', 'ren'], ['ren', 'kaya', 'nagi'], ['kaya', 'nagi', 'ren']], t = T[en ? 'en' : 'ja'], PAGE = BASE + (en ? 'en/' : ''), pick = [], now = null;
  document.documentElement.lang = en ? 'en' : 'ja';
  document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t[e.getAttribute('data-t')]; });
  $('pic').alt = t.alt; $('play').href = root + '../?lang=' + (en ? 'en' : 'ja'); $('about').href = root + (en ? '../en/' : '../about/'); $('other').href = en ? root + '?lang=ja' : root + 'en/'; $('other').lang = en ? 'ja' : 'en';
  function show(id) { ['a', 'q', 'r'].forEach(function (x) { $(x).hidden = x !== id; }); scrollTo(0, 0); }
  function ask() {
    var i = pick.length, q = t.q[i]; $('n').textContent = (i + 1) + ' / ' + t.q.length; $('qt').textContent = q[0]; $('o').textContent = '';
    BY[i].forEach(function (id, k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q[k + 1]; b.onclick = function () { pick.push(id); if (pick.length < BY.length) ask(); else end(); }; $('o').appendChild(b); });
    show('q'); $('qt').focus({ preventScroll: true });
  }
  // いちばん多い人。同じ数なら、あとの問いで選んだ人
  function end() {
    var c = {}; pick.forEach(function (x) { c[x] = (c[x] || 0) + 1; }); now = null; for (var i = pick.length - 1; i >= 0; i--) if (!now || c[pick[i]] > c[now]) now = pick[i];
    var w = t.who[now]; $('ri').src = root + now + '.webp'; $('ri').alt = w[0]; $('rn').textContent = w[0]; $('rt').textContent = w[1]; $('rw').textContent = w[2]; show('r'); $('rn').focus({ preventScroll: true });
  }
  $('start').onclick = function () { if (window.playStart) window.playStart(); pick = []; ask(); }; $('again').onclick = function () { pick = []; ask(); };
  $('prev').onclick = function () { if (pick.length) { pick.pop(); ask(); } else show('a'); };
  function say(x) { $('send').textContent = x; setTimeout(function () { $('send').textContent = t.send; }, 2600); }
  $('send').onclick = function () {
    var m = t.msg(t.who[now][0]);
    function old() { var a = document.createElement('textarea'); a.value = m + ' ' + PAGE; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); say(ok ? t.copied : t.failed); }
    function copy() { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m + ' ' + PAGE).then(function () { say(t.copied); }, old); else old(); }
    if (navigator.share) navigator.share({ text: m, url: PAGE }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy();
  };
})();
