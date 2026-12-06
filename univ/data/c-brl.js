/* 補講：ふつうの速さで聞き取る（brl）を14講に（2026-12-06 ひびき「補講を改善して講座としてつくりあげたい」→ カード「聞き取りから、順に全部」）。
   聞き取りの科目の形：🎯 聞く前のねらい（u.pre）→ 1回目 聞くだけ → 2回目 「この講の音」（u.rule：ゆっくり → ふつうの速さ）を見て読みながら → 3回目 まねして言う → 問い。
   問いは3つ（1つは自分ならどうする／ほかの場面に当てはめる）。結果画面の「この講のポイント」は u.rule から。
   前の5講（bl1〜bl5）の id と中身はそのまま（点を引きつぐ）。足したのは bl6〜bl14。学習目標（goals の文）は変えず、講の割り当てだけ広げた。
   まだ14講そろっていなかった（準備中の）科目を開くので、新しい科目と同じあつかい。名前は 2027年1月版から「英語リスニング B1」（data/ed/names-2027-01.js）。
   台本はすべてオリジナル（AI と一緒に書いた）。人物はとわなの英語学科の登場人物（Mina・Jake・Carlos・Ms. Chen・Amélie…）。 */
(() => {
  const en = (window.LANG_PACKS || {}).en; if (!en) return;
  let sj = null; en.levels.forEach(l => l.subjects.forEach(x => { if (x.id === 'brl') sj = x; }));
  if (!sj || sj.units.length >= 14) return;
  const by = {}; sj.units.forEach(u => { by[u.id] = u; });
  const SRC = 'Original script written for Towana University (AI-assisted). The people are fictional.';
  const S = (id, title, titleT, icon, pre, rule, lines, gloss, qs) => ({ id, title, titleT, icon, kind: 'story', pre, rule, lines, src: SRC, gloss, qs: qs.map(([q, a, bad, star]) => ({ q, a, bad, star: star || 3 })) });
  // 前の5講に「聞く前のねらい」と「この講の音」を足す（本文・問いは同じ）
  Object.assign(by.bl1, { pre: 'What does Mina have to do before she can have fun?', rule: { n: '「〜するつもり・したい・しなきゃ」の3つは、ふつうの速さでは1語のように縮まります。', nT: 'Going to, want to and have got to shrink into one short word at real speed.', ex: [['going to', 'gonna'], ['want to', 'wanna'], ['have got to', 'gotta']] } });
  Object.assign(by.bl2, { pre: 'Where do Jake and Mina decide to eat?', rule: { n: 'you・me・do は前の語にくっついて、別の音に聞こえます。', nT: 'You, me and do stick to the word before them and change sound.', ex: [['did you', 'didja'], ['what do you', 'whaddaya'], ['let me', 'lemme'], ['give me', 'gimme']] } });
  Object.assign(by.bl3, { pre: 'Listen for the new time of the meeting.', rule: { n: '仕事の早い会話は、主語や助動詞を落とします。', nT: 'Fast work talk drops subjects and helper verbs.', ex: [['Have you got a second?', 'Got a sec?'], ['The meeting has been', 'The meeting’s been'], ['Yes', 'Yep']] } });
  Object.assign(by.bl4, { pre: 'What happens that changes Jake’s plan?', rule: { n: 'Vlog は、つなぎのことば（so・like・uh）と強めることば（literally）が多い話し方です。', nT: 'Vlogs are full of fillers (so, like, uh) and strong words (literally).', ex: [['to be honest', 'not gonna lie'], ['very much (stronger)', 'literally'], ['please like and subscribe', 'you know what to do']] } });
  Object.assign(by.bl5, { pre: 'Count how many people choose food with cheese.', rule: { n: '答えの前に「考える時間」のことばが入ります。答えそのものを待って聞きます。', nT: 'People add “thinking time” words before the answer. Wait for the answer itself.', ex: [['Let me think', 'Hmm, good question'], ['I am sure', 'hands down'], ['It is the best', 'nothing beats it']] } });
  const add = [
    S('bl6', 'hafta・hasta・supposta', 'Hafta, hasta, supposta', '📋', 'Who has to do what before the party?',
      { n: 'to の前の have・has・supposed は、v が f に、d が消えて縮まります。', nT: 'Before to, have and has turn v into f, and supposed and used lose their d.', ex: [['have to', 'hafta'], ['has to', 'hasta'], ['supposed to', 'supposta'], ['used to', 'useta']] },
      [['M', 'Carlos, do I hafta bring anything tonight?'],
       ['C', 'Nah, you don’t hafta. But Jake hasta bring the chairs. He promised.'],
       ['M', 'Wasn’t he supposta bring them last time too?'],
       ['C', 'Yeah, and he forgot. He useta be so reliable.'],
       ['J', 'I can hear you! I’m bringing six chairs. Six!']],
      [['have to', 'しなければならない', 3, 'must; sounds like "hafta" in fast talk'], ['supposed to', 'することになっている', 3, 'expected to do something; sounds like "supposta"'], ['used to', '前は〜だった', 3, 'something true in the past but not now; sounds like "useta"'], ['reliable', '頼りになる', 2, 'someone you can trust to do what they say'], ['nah', 'いや（no のくだけた形）', 2, 'a casual way to say "no"']],
      [['Does Mina have to bring anything?', 'No, she does not.', ['Yes, six chairs.', 'Yes, some food.', 'Only if Jake forgets.']],
       ['"He useta be so reliable" means …', 'He was reliable in the past, but not now.', ['He is always reliable.', 'He wants to be reliable.', 'He used a reliable car.']],
       ['Your boss says, "You’re supposta send it by five." What do you hear?', 'You are expected to send it by five.', ['You might send it after five.', 'You sent it at five.', 'You do not have to send it.']]]),
    S('bl7', 'kinda・sorta・lotta・’cause', 'Kinda, sorta, a lotta, ’cause', '🌀', 'Does Amélie like her new job or not?',
      { n: 'of・because は弱くなり、前の語にくっつきます。気持ちをぼかす kinda・sorta も多い。', nT: 'Of and because get weak and join the word before. Kinda and sorta soften what you say.', ex: [['kind of', 'kinda'], ['sort of', 'sorta'], ['a lot of', 'a lotta'], ['out of', 'outta'], ['because', '’cause']] },
      [['M', 'So, how’s the new job? Do you like it?'],
       ['A', 'I kinda like it. It’s a lotta work, but the people are nice.'],
       ['M', 'That’s good. Is it far?'],
       ['A', 'Sorta. I get outta the house at seven ’cause the train is so slow.'],
       ['M', 'Seven? Wow. Well, at least you like the people.']],
      [['kind of', '少し・まあまあ', 3, 'a little; sounds like "kinda"'], ['sort of', 'ある程度', 3, 'a little, not completely; sounds like "sorta"'], ['a lot of', 'たくさんの', 3, 'many or much; sounds like "a lotta"'], ['get out of', '〜を出る', 2, 'to leave a place; "outta" in fast talk'], ['at least', '少なくとも', 3, 'used to say something good about a bad situation']],
      [['How does Amélie feel about her job?', 'She likes it a little, though it is hard work.', ['She hates it.', 'She loves everything about it.', 'She has not started yet.']],
       ['Why does she leave home at seven?', 'Because the train is slow', ['Because she likes mornings', 'Because the office opens at seven', 'Because Mina asked her to']],
       ['A friend asks, "Are you tired?" and you answer "Kinda." What do you mean?', 'A little tired', ['Not tired at all', 'Extremely tired', 'I did not hear you.']]]),
    S('bl8', '子音＋母音でつながる', 'When a word ends and the next begins with a vowel', '🔗', 'What does Jake ask Mina to do with the box?',
      { n: '語の終わりの子音が、次の語の母音とくっついて、1語に聞こえます。', nT: 'A consonant at the end of a word joins the vowel of the next word, so two words sound like one.', ex: [['pick it up', 'pi-ki-tup'], ['turn it off', 'tur-ni-toff'], ['an apple', 'a-napple'], ['check it out', 'che-ki-tout']] },
      [['J', 'Can you pick it up? It’s not heavy.'],
       ['M', 'Sure. Where should I put it?'],
       ['J', 'Put it on the table. Oh, and turn off the TV, please. It’s kind of loud.'],
       ['M', 'Done. What’s in it anyway?'],
       ['J', 'An old camera. Check it out. It’s from the eighties!']],
      [['pick up', '持ち上げる', 3, 'to lift something from a low place'], ['turn off', '消す', 3, 'to stop a machine or light'], ['check out', 'よく見る', 3, 'to look at something interesting'], ['anyway', 'ところで', 2, 'used to move to a new question'], ['the eighties', '1980年代', 2, 'the years from 1980 to 1989']],
      [['What does Mina do with the box?', 'She puts it on the table.', ['She opens it in the street.', 'She throws it away.', 'She gives it to Carlos.']],
       ['What is in the box?', 'An old camera', ['A new TV', 'Some apples', 'Old photos']],
       ['You hear "tur-ni-toff" in a meeting. What is the speaker saying?', 'Turn it off.', ['Turn it on.', 'Tear it off.', 'Turn to the top.']]]),
    S('bl9', 'やわらかい t', 'The soft American t', '💧', 'What does Carlos want to drink?',
      { n: 'アメリカ英語では、母音にはさまれた t が、すばやい「ラ」のような音になります。', nT: 'In American English, a t between vowels becomes a quick, soft d sound.', ex: [['water', 'wa-der（ワラ）'], ['better', 'be-der'], ['get it', 'ge-dit'], ['a lot of', 'a-la-da'], ['what about', 'wha-da-bout']] },
      [['W', 'What can I get you?'],
       ['C', 'Just water, please. Actually, a little bit of ice too.'],
       ['W', 'Got it. And what about food?'],
       ['C', 'I’m not sure yet. Is the pasta better than the pizza?'],
       ['W', 'A lot of people say the pasta is better. I’d get it.']],
      [['a little bit', 'ほんの少し', 3, 'a small amount; the t sounds soft'], ['got it', 'わかりました', 3, 'I understand; sounds like "go-dit"'], ['actually', '実は・やっぱり', 3, 'used to change or add to what you said'], ['I’d get it', '私ならそれにします', 2, 'a way to recommend something']],
      [['What does Carlos order to drink?', 'Water with a little ice', ['Coffee', 'Orange juice', 'Nothing']],
       ['What does the server recommend?', 'The pasta', ['The pizza', 'The salad', 'Nothing']],
       ['In a shop you hear, "Is this one bedder?" What word is it?', 'Better', ['Bedder (a bed)', 'Butter', 'Bitter']]]),
    S('bl10', '消える音', 'Sounds that disappear', '🫥', 'When will Ms. Chen and Mina meet?',
      { n: '子音が3つ続く所や、弱いことば（them・and）は、音が落ちます。', nT: 'When three consonants meet, or with weak words (them, and), sounds drop out.', ex: [['next day', 'nex day'], ['I don’t know', 'I dunno'], ['tell them', 'tell ’em'], ['rock and roll', 'rock ’n’ roll'], ['probably', 'prob’ly']] },
      [['B', 'Mina, can we meet the next day after the trip?'],
       ['M', 'Hmm, I dunno. I’ll prob’ly be tired. How about Thursday?'],
       ['B', 'Thursday works. Can you tell ’em in the sales team?'],
       ['M', 'Sure, I’ll tell ’em this afternoon.'],
       ['B', 'Great. Salt ’n’ pepper chips for the meeting? My treat.']],
      [['I dunno', 'わからない', 3, 'I don’t know, said fast'], ['prob’ly', 'たぶん', 3, 'probably, said fast'], ['’em', 'them', 3, 'them, said fast'], ['works', '都合がいい', 2, 'is OK for the plan'], ['my treat', 'わたしのおごり', 2, 'I will pay for it']],
      [['When will they meet?', 'On Thursday', ['The day after the trip', 'This afternoon', 'Next month']],
       ['Who will Mina talk to this afternoon?', 'The sales team', ['Her family', 'The client', 'Ms. Chen’s boss']],
       ['A friend says, "I dunno, prob’ly not." What does the friend mean?', 'I don’t know, probably not.', ['I do know, it is not.', 'I don’t need it.', 'I will do it now.']]]),
    S('bl11', '電話：数字と時間', 'A phone call: numbers and times', '📞', 'Listen for the price and the time.',
      { n: '-teen は後ろを強く長く、-ty は前を強く短く言います。電話では数字をもう一度言ってもらうのがふつう。', nT: '-teen is long and stressed at the end; -ty is stressed at the start. On the phone, asking again is normal.', ex: [['fifteen', 'fif-TEEN'], ['fifty', 'FIF-ty'], ['a quarter to three', '2:45'], ['Sorry, was that 15 or 50?', '聞き返しの決まり文句']] },
      [['E', 'Hi, City Bikes. How can I help?'],
       ['M', 'Hi, I’d like to rent a bike tomorrow. How much is it?'],
       ['E', 'It’s fifteen dollars for two hours.'],
       ['M', 'Sorry, was that fifteen or fifty?'],
       ['E', 'Fifteen. One five. And we open at a quarter to nine.'],
       ['M', 'Great, I’ll be there around nine. Thanks!']],
      [['rent', '借りる（お金を払って）', 3, 'to pay to use something for a short time'], ['a quarter to', '〜時15分前', 3, '15 minutes before the hour'], ['one five', '1・5（数字を1つずつ）', 2, 'saying each number to make it clear'], ['around', '〜ごろ', 3, 'about; not exactly']],
      [['How much is the bike for two hours?', '$15', ['$50', '$5', '$150']],
       ['When does the shop open?', 'At 8:45', ['At 9:15', 'At 9:00', 'At 8:15']],
       ['On the phone you can’t tell "thirteen" from "thirty". What is the best thing to do?', 'Ask, "Was that one-three or three-zero?"', ['Guess and hang up.', 'Say "OK" and hope.', 'Ask them to speak faster.']]]),
    S('bl12', 'カフェで注文', 'Ordering at a busy café', '☕', 'What size and what milk does Mina choose?',
      { n: '店員の決まった質問は、とても速く1つながりで言われます。形を知っていれば聞き取れます。', nT: 'Staff say their set questions very fast, as one chunk. If you know the shape, you can catch it.', ex: [['What can I get for you?', 'Whatcan-I-getcha?'], ['For here or to go?', 'Fer-here-er-ta-go?'], ['Would you like', 'Wouldja like'], ['Anything else?', 'Anything-else?']] },
      [['W', 'Hi! Whatcha havin’?'],
       ['M', 'Hi, a latte, please.'],
       ['W', 'What size? Small, medium, large?'],
       ['M', 'Medium. With oat milk, please.'],
       ['W', 'Sure. For here or to go?'],
       ['M', 'To go. That’s all, thanks.']],
      [['whatcha havin’', 'ご注文は？', 3, 'what are you having, said fast'], ['for here or to go', '店内か持ち帰りか', 3, 'eat in the café or take it out'], ['oat milk', 'オーツミルク', 2, 'milk made from oats'], ['that’s all', 'それで全部です', 3, 'I do not want anything more']],
      [['What does Mina order?', 'A medium latte with oat milk', ['A large latte with regular milk', 'A small tea', 'A medium coffee with no milk']],
       ['Will Mina drink it in the café?', 'No, she is taking it out.', ['Yes, she is staying.', 'She has not decided.', 'The café is closing.']],
       ['The clerk says very fast, "Anything else?" You want nothing more. What do you say?', 'That’s all, thanks.', ['For here.', 'Medium, please.', 'Whatcha havin’?']]]),
    S('bl13', 'ポッドキャスト：つなぎことば', 'Podcast: filler words', '🎙️', 'What is Amélie’s one tip for learning a language?',
      { n: 'you know・I mean・like は意味の少ない「つなぎ」。ここは流して、その後ろの本当に言いたいことを聞きます。', nT: 'You know, I mean and like carry little meaning. Let them pass and listen for what comes after.', ex: [['(thinking)', 'like…'], ['(you agree, right?)', 'you know'], ['(to say it again better)', 'I mean'], ['(the main point)', 'basically']] },
      [['J', 'Welcome back to Small Talk Big Life. Today Amélie is here. So, like, how did you learn Korean?'],
       ['A', 'Honestly? I mean, I took classes, but basically I watched a lotta dramas.'],
       ['J', 'Ha, same. But, you know, did it actually work?'],
       ['A', 'It did, but only when I paused and repeated lines. Like, every day, ten minutes.'],
       ['J', 'So your one tip is…'],
       ['A', 'Pause and repeat. Ten minutes a day. That’s it.']],
      [['I mean', 'つまり・というか', 3, 'used to explain or fix what you just said'], ['you know', 'ね・でしょ', 3, 'a filler word asking the listener to agree'], ['basically', '要するに', 3, 'used before the most important point'], ['pause', '一時停止する', 2, 'to stop a video for a moment'], ['that’s it', 'それだけ', 3, 'there is nothing more']],
      [['How did Amélie mainly learn Korean?', 'By watching dramas', ['Only by taking classes', 'By living in Seoul', 'By reading textbooks']],
       ['What is her one tip?', 'Pause and repeat lines for ten minutes a day.', ['Watch dramas all night.', 'Take more classes.', 'Never use subtitles.']],
       ['A speaker says, "It’s, like, you know, basically too expensive." What is the main message?', 'It is too expensive.', ['They like it.', 'You know the price.', 'It is basic.']]]),
    S('bl14', 'レビュー動画', 'A product review video', '⭐', 'Would Jake buy these headphones again?',
      { n: 'レビュー動画は「よい点 → いまいちな点 → 結論」の順。結論の前の but と so を待って聞きます。', nT: 'Reviews go: good points → weak points → verdict. Wait for but and so.', ex: [['very useful', 'a game changer'], ['good for the money', 'worth it'], ['not good', 'not great'], ['in the end', 'so, overall']] },
      [['J', 'Okay, so I’ve used these headphones for a month. Let’s talk.'],
       ['J', 'The sound? Honestly, a game changer. And the battery lasts, like, two days.'],
       ['J', 'But… they’re kinda heavy. After two hours my head hurts. Not great.'],
       ['J', 'So, overall: are they worth it? For the price, yeah, I’d buy them again.'],
       ['J', 'Just maybe not for long flights. Let me know what you use in the comments!']],
      [['a game changer', '大きく変えるもの', 3, 'something that changes things a lot in a good way'], ['worth it', 'お金を払う価値がある', 3, 'good enough for the price'], ['overall', '全体として', 3, 'thinking about everything together'], ['last', 'もつ・続く', 2, 'to keep working for a time'], ['not great', 'いまいち', 3, 'a polite way to say "bad"']],
      [['What does Jake like about the headphones?', 'The sound and the battery', ['The weight', 'The low price only', 'The color']],
       ['What is the problem?', 'They are heavy, so his head hurts.', ['The battery dies fast.', 'The sound is bad.', 'They are too expensive.']],
       ['A reviewer says, "Great screen, but slow. So overall, not worth it." Should you buy it?', 'The reviewer says no.', ['The reviewer says yes.', 'The reviewer did not decide.', 'Only if you like slow screens.']]])
  ];
  add.forEach(u => { by[u.id] = u; });
  sj.units = ['bl1', 'bl6', 'bl7', 'bl2', 'bl8', 'bl9', 'bl10', 'bl3', 'bl11', 'bl12', 'bl4', 'bl13', 'bl14', 'bl5'].map(id => by[id]);
  // 学習目標の文は同じ。講の割り当てだけ広げる
  sj.goals = [['Understand gonna, wanna and gotta', ['bl1', 'bl6', 'bl7']], ['Understand sounds that join together', ['bl2', 'bl8', 'bl9', 'bl10']], ['Follow a fast, casual talk', ['bl3', 'bl11', 'bl12'], ['c']], ['Follow YouTube-style talk: vlogs and street interviews', ['bl4', 'bl5', 'bl13', 'bl14'], ['c']], ['Know the casual phrases of online video', ['bl4', 'bl5', 'bl13', 'bl14'], ['w']]];
  sj.descT = 'Real people do not speak like textbooks. Learn how fast English joins, shrinks and drops sounds, then follow phone calls, cafés, podcasts and video reviews at real speed.';
  sj.desc = 'ふつうの英語は教科書どおりに話されません。音がつながる・縮む・消えるしくみを知り、電話・カフェ・ポッドキャスト・レビュー動画をふつうの速さで聞き取ります。';
})();
