// 「いっしょに走るのはだれ？」（2026-12-25）。日本語、韓国語、繁体字、簡体字、英語。/who/ は端末の言葉で切りかえ、/who/ko/ などはいつもその言葉。韓国語と中国語の文は、この下の T に JSON で置く。答えは保存も送信もしない
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, BASE = 'https://towananika.github.io/play/triathlon/who/', root = document.currentScript.src.replace(/who\.js.*$/, '');
  // 言葉：ページの data-l → ?lang → 端末の言葉。中国語は、台湾・香港・マカオか繁体字なら zh-tw、ほかは zh-cn
  function norm(x) { x = String(x || '').toLowerCase(); return /^ja/.test(x) ? 'ja' : /^ko/.test(x) ? 'ko' : /^zh/.test(x) ? (/tw|hk|mo|hant/.test(x) ? 'zh-tw' : 'zh-cn') : x ? 'en' : ''; }
  var L = document.documentElement.getAttribute('data-l') || norm(new URLSearchParams(location.search).get('lang')) || norm(navigator.language) || 'ja';
  var T = {
    ja: {
      title: '雨上がりの町で、いっしょに走るのはだれ？', alt: '左から、ネセマ、ビモナ、カピマ', lead: '5問、約1分。3人のうち1人が、となりに来ます。', note: '答えは保存も送信もしません。性格を決める診断ではなく、ゲームの入口の遊びです。',
      prev: '1つもどる', came: 'となりに来たのは', go: 'この人と町を走る', send: '友だちに送る', again: 'もう一度えらぶ', end: '答えが変われば、来る人も変わります。ゲームでは「キャラを選ぶ」から、3人のだれとでも行けます。', about: 'トライアスロンはどんなゲーム？',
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
      title: 'The rain has stopped. Who runs beside you?', alt: 'From left: Nesema, Bimona and Kapima', lead: 'Five questions, one minute. One of these three will join you.', note: 'Your answers are not saved or sent. This is not a personality test, just a playful way into the game.',
      prev: 'Go back one', came: 'Running beside you:', go: 'Run through the town', send: 'Send to a friend', again: 'Choose again', end: 'Different answers bring a different runner. In the game, menus and subtitles are in English and the voices are in Japanese.', about: 'What kind of game is Triathlon?',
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
    },
    'ko': {"title": "비 갠 동네, 나와 함께 달릴 사람은?", "alt": "왼쪽부터 네세마, 비모나, 카피마", "lead": "질문 5개, 약 1분. 셋 중 한 명이 옆으로 와요.", "note": "답은 저장하거나 보내지 않아요. 성격을 진단하는 검사가 아니라, 게임으로 들어가는 가벼운 놀이예요.", "prev": "하나 뒤로", "came": "옆에 온 사람은", "go": "이 사람과 동네 달리기", "send": "친구에게 보내기", "again": "다시 고르기", "end": "답이 바뀌면 오는 사람도 바뀌어요. 게임 화면과 자막은 영어나 일본어, 목소리는 일본어예요.", "about": "트라이애슬론은 어떤 게임?", "copied": "글과 링크를 복사했어요", "failed": "복사하지 못했어요", "msg": "비 갠 동네에서 나와 함께 달릴 사람은 {n}! 너는 누구야?", "who": {"nagi": ["네세마", "말을 걸면 대답은 조금 늦게 와요. 그래도 내가 한 말은 하나도 잊지 않아요.", "궁금한 게 있으면 일단 지나쳤다가, 다시 돌아와서 보는 사람. 서두르지 않는 밤이 될 것 같아요."], "ren": ["비모나", "처음 만났는데 벌써 옆에서 수다를 떨고 있어요. 모르는 길이 보이면 일단 그쪽으로 꺾고요.", "한창 재미있을 때 훌쩍 먼저 가 버리기도 해요. 조금 더 있고 싶으면 그렇게 말해 보세요."], "kaya": ["카피마", "\"갈 수 있으면 갈게\"라더니, 약속 장소에는 먼저 와 있어요.", "발이 빨라서 정신 차려 보면 늘 앞에 있는 사람. 나란히 달리는 연습을 하는 중이에요."]}, "q": [["비가 그쳤다. 제일 먼저 뭘 할까?", "바로 나가서 모르는 길로", "창문을 열고 한동안 밖을 본다", "신발을 신고 늘 가던 길로"], ["친구와 만나기로 했다. 나는?", "일찍 가서 기다린다", "도착하기 전부터 통화 중", "제시간에 도착. 만나서는 잠깐 말이 없다"], ["길가에 작은 불빛이 보인다.", "지나쳤다가 신경 쓰여서 돌아온다", "누군가의 것일지도 모르니 지켜본다", "바로 다가가서 만져 본다"], ["기분 좋은 말을 들었다.", "그 자리에서 소리 내어 기뻐한다", "\"별거 아니야\"라고 한다", "집에 와서야 천천히 실감 난다"], ["아침 역이 보인다. 마지막은?", "전력 질주", "천천히 걸으며 하늘을 본다", "딴 길로 한 번 더 새 본다"]]},
    'zh-tw': {"title": "雨停後的小鎮，誰會陪你一起跑？", "alt": "由左至右：涅瑟瑪、碧莫娜、卡琵瑪", "lead": "5 個問題，約 1 分鐘。三人之中，會有一位來到你身邊。", "note": "你的答案不會被儲存或傳送。這不是性格診斷，只是走進遊戲前的小小玩樂。", "prev": "回上一題", "came": "來到你身邊的是", "go": "和這個人一起跑過小鎮", "send": "傳給朋友", "again": "重新選擇", "end": "換個答案，來的人也會不同。遊戲畫面與字幕為英文或日文，語音為日文。", "about": "Triathlon 是什麼樣的遊戲？", "copied": "已複製文字與連結", "failed": "無法複製", "msg": "雨停後的小鎮，陪我一起跑的是{n}！你的是誰？", "who": {"nagi": ["涅瑟瑪", "跟涅瑟瑪說話，回答總是慢一點才來。不過你說過的話，都好好記著。", "看到在意的東西，會先走過去，再折回來看。今晚應該會是不趕時間的一夜。"], "ren": ["碧莫娜", "明明才剛認識，已經在你旁邊聊起來了。看到沒走過的路，就先轉進去再說。", "有時玩得正開心，卻忽然先走一步。想再多待一會兒的話，就說出來吧。"], "kaya": ["卡琵瑪", "嘴上說「能去就去」，結果比誰都早到。", "腳程很快，一回神總是在前面。並肩一起跑這件事，現在還在練習。"]}, "q": [["雨停了。你會先做什麼？", "馬上出門，走沒走過的路", "打開窗，看著外面發一會兒呆", "穿上鞋，走平常那條路"], ["和朋友約好見面。你是哪一種？", "提早到，先等著", "人還沒到，電話已經聊起來了", "準時到，見面後先安靜一下"], ["路邊有一盞小小的燈。", "走過去了，又在意得折回來", "也許是誰的東西，先在一旁守著", "馬上靠近，伸手摸摸看"], ["有人說了讓你開心的話。", "當場就開心地說出來", "說「沒什麼啦」", "回到家，才慢慢覺得開心"], ["看見早晨的車站了。最後一段路？", "全力衝刺", "慢慢走，看看天空", "再繞一條小路"]]},
    'zh-cn': {"title": "雨停后的小镇，谁会陪你一起跑？", "alt": "从左到右：涅瑟玛、碧莫娜、卡琵玛", "lead": "5 个问题，约 1 分钟。三人之中，会有一位来到你身边。", "note": "你的答案不会被保存或发送。这不是性格诊断，只是进入游戏前的小小玩乐。", "prev": "回到上一题", "came": "来到你身边的是", "go": "和这个人一起跑过小镇", "send": "发给朋友", "again": "重新选择", "end": "换个答案，来的人也会不同。游戏画面和字幕为英文或日文，语音为日文。", "about": "Triathlon 是什么样的游戏？", "copied": "已复制文字和链接", "failed": "无法复制", "msg": "雨停后的小镇，陪我一起跑的是{n}！你的是谁？", "who": {"nagi": ["涅瑟玛", "跟涅瑟玛说话，回答总是慢一点才来。不过你说过的话，都好好记着。", "看到在意的东西，会先走过去，再折回来看。今晚应该会是不赶时间的一夜。"], "ren": ["碧莫娜", "明明刚认识，已经在你旁边聊起来了。看到没走过的路，就先拐进去再说。", "有时玩得正开心，却忽然先走一步。想再多待一会儿的话，就说出来吧。"], "kaya": ["卡琵玛", "嘴上说“能去就去”，结果比谁都到得早。", "跑得很快，一回神总是在前面。并肩一起跑这件事，现在还在练习。"]}, "q": [["雨停了。你会先做什么？", "马上出门，走没走过的路", "打开窗，看着外面发一会儿呆", "穿上鞋，走平时那条路"], ["和朋友约好见面。你是哪一种？", "提前到，先等着", "人还没到，电话已经聊起来了", "准时到，见面后先安静一下"], ["路边有一盏小小的灯。", "走过去了，又在意得折回来", "也许是谁的东西，先在一旁守着", "马上靠近，伸手摸摸看"], ["有人说了让你开心的话。", "当场就开心地说出来", "说“没什么啦”", "回到家，才慢慢觉得开心"], ["看见早晨的车站了。最后一段路？", "全力冲刺", "慢慢走，看看天空", "再绕一条小路"]]}
  };
  // 答えの順は、問いごとに人の並びを変えてある
  var BY = [['ren', 'nagi', 'kaya'], ['kaya', 'ren', 'nagi'], ['nagi', 'kaya', 'ren'], ['ren', 'kaya', 'nagi'], ['kaya', 'nagi', 'ren']], t = T[L], PAGE = BASE + (L === 'ja' ? '' : L + '/'), pick = [], now = null;
  document.documentElement.lang = { 'zh-tw': 'zh-Hant', 'zh-cn': 'zh-Hans' }[L] || L; document.title = t.title;
  document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t[e.getAttribute('data-t')]; });
  $('pic').alt = t.alt; $('play').href = root + '../?lang=' + (L === 'ja' ? 'ja' : 'en'); $('about').href = root + '../' + (L === 'ja' ? 'about' : L) + '/';
  function show(id) { ['q', 'r'].forEach(function (x) { $(x).hidden = x !== id; }); $('a').hidden = $('note').hidden = id !== 'q' || pick.length > 0; $('prev').hidden = !pick.length; scrollTo(0, 0); }
  // 開いた時から1問目が出ている。はじめた数は、1つ目を答えた時に数える
  function ask(first) {
    var i = pick.length, q = t.q[i]; $('n').textContent = (i + 1) + ' / ' + t.q.length; $('qt').textContent = q[0]; $('o').textContent = '';
    BY[i].forEach(function (id, k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q[k + 1]; b.onclick = function () { if (window.playStart) window.playStart(); pick.push(id); if (pick.length < BY.length) ask(); else end(); }; $('o').appendChild(b); });
    show('q'); if (first !== true) $('qt').focus({ preventScroll: true });
  }
  // いちばん多い人。同じ数なら、あとの問いで選んだ人
  function end() {
    var c = {}; pick.forEach(function (x) { c[x] = (c[x] || 0) + 1; }); now = null; for (var i = pick.length - 1; i >= 0; i--) if (!now || c[pick[i]] > c[now]) now = pick[i];
    var w = t.who[now]; $('ri').src = root + now + '.webp'; $('ri').alt = w[0]; $('play').href = root + '../?lang=' + (L === 'ja' ? 'ja' : 'en') + '&who=' + now; $('rn').textContent = w[0]; $('rt').textContent = w[1]; $('rw').textContent = w[2]; show('r'); $('rn').focus({ preventScroll: true });
  }
  $('again').onclick = function () { pick = []; ask(); };
  $('prev').onclick = function () { pick.pop(); ask(); };
  function say(x) { $('send').textContent = x; setTimeout(function () { $('send').textContent = t.send; }, 2600); }
  $('send').onclick = function () {
    var n = t.who[now][0], m = typeof t.msg === 'string' ? t.msg.replace('{n}', n) : t.msg(n);
    function old() { var a = document.createElement('textarea'); a.value = m + ' ' + PAGE; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); say(ok ? t.copied : t.failed); }
    function copy() { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m + ' ' + PAGE).then(function () { say(t.copied); }, old); else old(); }
    if (navigator.share) navigator.share({ text: m, url: PAGE }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy();
  };
  ask(true);
})();
