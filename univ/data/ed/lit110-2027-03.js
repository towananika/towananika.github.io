/* LIT 110 世界文学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の10こめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（llt1・llt14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の2つめと3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（その講の作品そのもの。Gutenberg と Internet Archive の公有の英訳・原文）と
     📘 教科書（OpenStax の World History 1・2、Psychology 2e、Writing Guide with Handbook）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、今の訳は約130語/分、古い訳は約120語/分、
     中国語の原文は翻訳ツールを使って読む時間、章末の問いは15分）。
     古い英訳は、その時代の見方（かたよりをふくむ）や訳のまちがいもふくめて読む。そこは初見の問いで「もとを確かめる」練習にした。 */
(() => {
  const ID = 'lit110', ED = '2027-03', PM = 10;
  const BK = {
    psy: ['Psychology 2e', 'psychology-2e'], wh1: ['World History Volume 1', 'world-history-volume-1'], wh2: ['World History Volume 2', 'world-history-volume-2'],
    wg: ['Writing Guide with Handbook', 'writing-guide']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'critical-thinking-questions': 'Critical Thinking Questions', 'check-your-understanding-questions': 'Check Your Understanding Questions', 'application-and-reflection-questions': 'Application and Reflection Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const CTQ = 'critical-thinking-questions', CY = 'check-your-understanding-questions', AR = 'application-and-reflection-questions';
  const D = {
    llt1: {
      w: ['Each dawn Scheherazade stops at the most exciting moment, and the king spares her because he wants to hear the rest.',
        'The collection was not written by one author; tales from Persia, India and the Arab world were added and retold over centuries.',
        'Her stories keep her alive night after night and, over time, change the king who meant to kill her.'],
      wj: ['シェヘラザードは毎朝いちばん先が気になるところで話を止め、王は続きを聞きたくて彼女を生かす。',
        'この話集はひとりの作者が書いたのではなく、ペルシャ・インド・アラブの話が何百年もかけて足され、語り直された。',
        '物語は彼女を夜ごとに生かし、時とともに、彼女を殺すつもりだった王を変えていく。'],
      q: [['Why is a "frame story" like Scheherazade’s such a powerful way to hold many tales together?', 'The outer story gives every inner tale a reason and a risk, so readers keep going to learn both endings', ['Because it lets the author avoid writing endings', 'Because inner tales never connect to the outer story', 'Because frame stories are always shorter'], 'A story about telling stories.'],
        ['A streaming series ends each episode on a cliffhanger so viewers start the next one at once. Which part of One Thousand and One Nights uses the same technique?', 'Scheherazade stops each night at the most exciting moment so the king lets her live to finish it', ['The king marries a new woman every day', 'A French translator adds Aladdin', 'The stories come from Persia, India and Arabia'], 'The oldest cliffhanger.']],
      qj: [['シェヘラザードの話のような「枠物語」が、たくさんの話をまとめるのにとても強いやり方なのはなぜ？', '外側の話が、内側のどの話にも理由と危険をあたえるので、読み手は両方の結末を知りたくて読みつづけるから', ['作者が結末を書かなくてすむから', '内側の話は外側の話とつながらないから', '枠物語はいつも短いから'], '物語ることについての物語。'],
        ['ある配信ドラマは、毎回いいところで終わり、見る人がすぐ次の回を見たくなるようにしています。『千夜一夜物語』のどの部分が同じ手を使っている？', 'シェヘラザードが毎晩いちばん先が気になるところで話を止め、王は続きのために彼女を生かす', ['王が毎日新しい女性と結婚する', 'フランスの訳者がアラジンを足す', '話がペルシャ・インド・アラブから来る'], 'いちばん古い「次回へつづく」。']],
      x: [['Andrew Lang wrote in his 1898 preface that his book was translated from the French version of Galland, "who dropped out the poetry," and that his own editors shortened the stories further. What should a reader conclude about reading the Nights in this edition?', 'It is a retelling of a retelling, so it shows how the tales were adapted for European children rather than an exact Arabic original', ['It is the exact Arabic text', 'Lang wrote the stories himself', 'Galland and Lang changed nothing'], 'Know which version you are reading.'],
        ['Lang also wrote that Bishop Atterbury complained the tales "were not likely to be true, and had no moral." Which reply best fits this lecture?', 'Stories can teach without stating a moral; the Nights shows how storytelling itself can change a listener', ['The bishop was right: stories without morals are useless', 'All stories in the Nights are true history', 'Only short fables can teach anything'], 'Stories work in more ways than morals.'],
        ['Some famous tales, such as Aladdin, appear in no known Arabic manuscript older than Galland’s French version; Galland’s diary records hearing them from a Syrian storyteller, Hanna Diyab, in 1709. How should we describe Aladdin’s place in the Nights?', 'As a later addition with a complex history, showing that the collection kept growing even in Europe', ['As the oldest tale in the collection', 'As a story from ancient Greece', 'As a tale written by the king Shahryar'], 'Collections grow over time.']],
      xj: [['アンドルー・ラングは1898年のまえがきで、この本はガランのフランス語版から訳したもので、ガランは「詩を落とした」、さらに自分たちの編者が話を短くしたと書きました。この版で『千夜一夜』を読むとき、読み手は何を結論すべき？', '語り直しのさらに語り直しなので、アラビア語のもとの正確な形でなく、ヨーロッパの子ども向けにどう変えられたかを示している', ['アラビア語のもとの文そのもの', 'ラングが自分で話を書いた', 'ガランもラングも何も変えていない'], 'どの版を読んでいるかを知る。'],
        ['ラングは、アタベリー主教が、この話は「本当らしくなく、教訓もない」と文句を言ったとも書いています。この講にいちばん合う答えは？', '物語は教訓を言わなくても教えられる。『千夜一夜』は、物語ること自体が聞き手を変えうることを示す', ['主教が正しい。教訓のない物語は役に立たない', '『千夜一夜』の話はすべて本当の歴史', '短い寓話だけが何かを教えられる'], '物語は教訓以外のやり方でもはたらく。'],
        ['アラジンのような有名な話は、ガランのフランス語版より古いアラビア語の写本には見つかっておらず、ガランの日記には、1709年にシリアの語り手ハンナ・ディヤーブから聞いたと記されています。アラジンの『千夜一夜』での位置をどう言うのがよい？', '複雑な歴史をもつあとからの追加で、話集がヨーロッパでも育ちつづけたことを示す', ['話集でいちばん古い話', '古代ギリシャの話', 'シャフリヤール王が書いた話'], '話集は時とともに育つ。']],
      f: { tr: 'Tell a short story out loud (to a friend, a family member or a recording) in three parts on three different days, and stop each part at a cliffhanger. Before each new part, ask your listener what they think will happen next. Then write five sentences: where you chose to stop, how your listener reacted, and what you learned about why Scheherazade’s method works.',
        trj: '短い話を、3日に分けて3回で声に出して語る（友だち・家族・録音に）。毎回、先が気になるところで止める。次の回の前に、聞き手に次に何が起きると思うかを聞く。そのうえで5文で書く：どこで止めることにしたか、聞き手がどう反応したか、シェヘラザードのやり方がなぜうまくいくかについて何を学んだか。',
        tm: 'I told my younger brother a story about a girl who finds a key that opens any door. On the first night I stopped when she heard footsteps behind a door she had just unlocked; on the second, when the door led to her own house twenty years in the future. Before the second and third nights he asked me to start right away, and he guessed that the footsteps were her future self, which made him feel clever when he was partly right. I chose stopping points where a question was open but the listener had enough clues to guess. I learned that a cliffhanger works not just because of suspense but because the listener starts to take part, imagining the next step, which is how Scheherazade turns the king from a judge into a partner in the story.',
        tmj: '弟に、どんな扉も開けられる鍵を見つけた女の子の話をした。1日めは、開けたばかりの扉のむこうで足音が聞こえたところで止め、2日めは、扉が20年後の自分の家につながっていたところで止めた。2日めと3日めの前、弟はすぐ始めてとせがみ、足音は未来の自分だと予想し、半分当たってとくいになった。問いが開いたままで、でも聞き手が予想できる手がかりがあるところを止める場所に選んだ。先が気になる終わり方が効くのは、どきどきするからだけでなく、聞き手が次を想像して話に参加しはじめるからだとわかった。シェヘラザードはそうやって、王を裁く人から物語の仲間に変えていく。',
        refs: ['The Arabian Nights Entertainments, ed. Andrew Lang (1898), Preface and opening tales', 'Antoine Galland, Les Mille et une nuits (1704–1717)', 'OpenStax, World History Volume 1, Chapter 11'] },
      ...RD(src('The Arabian Nights Entertainments, ed. Andrew Lang (1898): Preface, "The Arabian Nights," "The Story of the Merchant and the Genius," and the first two old men’s stories', '『アラビアン・ナイト』（アンドルー・ラング編、1898年）：まえがき、「アラビアン・ナイト」（枠の話）、「商人と魔神の話」と最初の2人の老人の話（英語）', GB(128), 50,
          'How does Scheherazade persuade her father, and what is her plan? In "The Merchant and the Genius," how do the old men save the merchant? Find the stories inside the story inside the story.', 'シェヘラザードはどう父を説きふせ、どんな計画を立てるか。「商人と魔神の話」で、老人たちはどうやって商人を救うか。話の中の話の中の話を見つける。'),
        tb('wh1', '11.2', 'The Arab-Islamic Conquests and the First Islamic States', '11-2-the-arab-islamic-conquests-and-the-first-islamic-states', 31, 'How did the Arab-Islamic conquests bring Persia, Syria, Egypt and other lands under one rule? Why would that help stories travel between them?', 'アラブ・イスラムの征服は、ペルシャ・シリア・エジプトなどをどう1つの支配のもとにまとめたか。それはなぜ物語がそのあいだを旅する助けになったか。'),
        tb('wh1', '11.3', 'Islamization and Religious Rule under Islam', '11-3-islamization-and-religious-rule-under-islam', 23, 'What does the section say about the Abbasid Caliphate, its capital Baghdad, and learning and translation there? Give one example that matters for a collection like the Nights.', '節は、アッバース朝と都バグダード、そこでの学問と翻訳について何と言うか。『千夜一夜』のような話集にとって大事な例を1つあげる。'),
        qp('wh1', 11, CY, 15)),
      px: [['Why does King Shahryar marry a new woman every day?', 'He was betrayed by his wife and decided to have each new wife killed the next morning.', 'The terrible start of the frame story.'],
        ['Who is Scheherazade?', 'The clever daughter of the king’s minister.', 'She offers to marry him.'],
        ['What does she do each dawn?', 'Stops her story at the most exciting moment.', 'So the king lets her live.'],
        ['How long does this continue?', 'For a thousand and one nights.', 'By the end, the king has changed.'],
        ['Where did the tales come from?', 'From Persian, Indian and Arabic tales, over centuries.', 'Not one author.'],
        ['Who added Aladdin, and from whom?', 'A French translator in the 1700s, who heard it from a Syrian storyteller.', 'Antoine Galland.']],
      pxj: [['シャフリヤール王はなぜ毎日新しい女性と結婚するのか。', '妻に裏切られ、新しい妻を翌朝殺させると決めたから。', '枠の話のおそろしい始まり。'],
        ['シェヘラザードとはだれか。', '王の大臣のかしこい娘。', '王との結婚を申し出る。'],
        ['彼女は毎朝何をするか。', 'いちばん先が気になるところで話を止める。', 'だから王は彼女を生かす。'],
        ['それはどれくらいつづくか。', '千と一夜。', '最後には王が変わっている。'],
        ['話はどこから来たか。', 'ペルシャ・インド・アラブの話から、何百年もかけて。', 'ひとりの作者ではない。'],
        ['アラジンを足したのはだれで、だれから聞いたか。', '1700年代のフランスの訳者で、シリアの語り手から聞いた。', 'アントワーヌ・ガラン。']]
    },
    llt2: {
      w: ['Enkidu is created by the gods as Gilgamesh’s match; after they fight, they become inseparable friends.',
        'Gilgamesh finds a plant that can restore youth, but a snake steals it while he is bathing, so even this hope is lost.',
        'Facing his friend’s death and the failure of his quest, Gilgamesh must ask how to live a mortal life well.'],
      wj: ['エンキドゥは神々がギルガメシュにつりあう者として作り、2人は戦ったあと、はなれがたい友になる。',
        'ギルガメシュは若さをとりもどす草を見つけるが、水あびのあいだに蛇がぬすみ、この望みも失われる。',
        '友の死と旅の失敗に向きあい、ギルガメシュは、死ぬ身の人生をどうよく生きるかを問わなければならない。'],
      q: [['Why does Enkidu’s death, more than any battle, change Gilgamesh?', 'Losing a person he loves makes death real to him for the first time, so he begins to fear his own death and search for an answer', ['Because Enkidu was his enemy', 'Because he wanted Enkidu’s crown', 'Because battles never frighten heroes'], 'Grief turns the epic inward.'],
        ['A modern novel ends with a hero who failed to win immortality returning home and looking at the city he helped build. Which reading of the Gilgamesh ending does this match best?', 'What people build and share may outlast them, even if they cannot live forever', ['The hero should have stayed away forever', 'Cities are more important than people', 'Failure means life has no meaning'], 'The walls of Uruk.']],
      qj: [['どんな戦いよりも、エンキドゥの死がギルガメシュを変えるのはなぜ？', '愛する人を失って、はじめて死が自分にとって本物になり、自分の死をおそれ、答えをさがしはじめるから', ['エンキドゥが敵だったから', 'エンキドゥの冠がほしかったから', '戦いは英雄をこわがらせないから'], '悲しみが叙事詩を内側へ向ける。'],
        ['ある現代の小説は、不死を手に入れそこねた主人公が家に帰り、自分が作るのを手伝った町を見つめて終わります。これはギルガメシュの結末のどんな読み方にいちばん合う？', '人は永遠には生きられなくても、作り分かちあうものはその人より長く残るかもしれない', ['主人公はずっと帰らないべきだった', '町は人より大事', '失敗は人生に意味がないということ'], 'ウルクの城壁。']],
      x: [['A 1920 British Museum booklet explains that George Smith published "the Legend of Gilgamish" and the "Chaldean Account of the Deluge" in December 1872, and that a newspaper then paid for him to go to Nineveh to search for missing fragments. In May 1873 he found a piece that filled a gap in the flood story. What does this show about how we know ancient literature?', 'Our texts are rebuilt from broken tablets found and pieced together over time, so new finds can change what we can read', ['The epic was always kept as a complete book', 'Smith wrote the epic himself', 'Newspapers had no interest in ancient texts'], 'Literature from fragments.'],
        ['The flood story that Uta-Napishtim tells Gilgamesh is very like the story of Noah. Which is the most careful way to explain the similarity?', 'Both cultures may have drawn on shared older traditions in the region; the similarity is evidence of connection, not proof that one simply copied the other', ['It proves the Bible was written first', 'It proves the flood stories are unrelated', 'It shows Gilgamesh was a real person in Genesis'], 'Similarity needs careful explanation.']],
      xj: [['1920年の大英博物館の小冊子は、ジョージ・スミスが1872年12月に「ギルガメシュの伝説」と「カルデアの洪水の記録」を発表し、そのあと新聞社がお金を出して、欠けたかけらをさがしにニネベへ行かせたと説明します。1873年5月、彼は洪水の話のすきまをうめるかけらを見つけました。これは、古代の文学をどうやって知るかについて何を示す？', '文は、こわれた粘土板を見つけて時間をかけてつなぎ合わせて組み立て直すので、新しい発見で読めるものが変わりうる', ['叙事詩はいつも完全な本として残っていた', 'スミスが自分で叙事詩を書いた', '新聞は古代の文に関心がなかった'], 'かけらからの文学。'],
        ['ウトナピシュティムがギルガメシュに語る洪水の話は、ノアの話にとてもよく似ています。この似かたを説明するいちばん注意深い言い方は？', '両方の文化が、その地域のもっと古い言い伝えをもとにしたのかもしれない。似ていることはつながりの証拠だが、片方がそのまま写した証明ではない', ['聖書が先に書かれた証明', '洪水の話どうしは無関係だという証明', 'ギルガメシュは創世記の実在の人物'], '似かたには注意深い説明が要る。']],
      f: { tr: 'Write a one-page "lost tablet" scene for Gilgamesh: a short conversation between Gilgamesh and Enkidu the night before Enkidu falls ill. Then mark it as a broken tablet: cross out five or six phrases as if they were missing. Give it to a friend and ask them to guess the missing parts. Write four sentences on how they filled the gaps and what this shows about reading ancient texts.',
        trj: 'ギルガメシュの「失われた粘土板」の場面を1ページ書く。エンキドゥが病気になる前の夜の、ギルガメシュとエンキドゥの短い会話。そのあと、こわれた粘土板のように、5〜6か所のことばを消して欠けたことにする。友だちにわたし、欠けたところを予想してもらう。友だちがどうすきまをうめたか、古代の文を読むことについて何がわかるかを4文で書く。',
        tm: 'In my scene, Gilgamesh and Enkidu sit on the walls of Uruk, and Enkidu says he dreamed of a house of dust where people eat clay. I crossed out six phrases, including the end of Enkidu’s dream and Gilgamesh’s answer. My friend filled the dream with "where the dead live," which was close to my idea, but she made Gilgamesh laugh at the dream, while I had written that he went silent. Her version made him more proud and less afraid, which changed the whole meaning of the scene. This showed me that scholars reading broken tablets must guess too, and that a few missing words can change our picture of a character.',
        tmj: 'わたしの場面では、ギルガメシュとエンキドゥがウルクの城壁にすわり、エンキドゥが、人が粘土を食べるちりの家の夢を見たと言う。エンキドゥの夢のおわりとギルガメシュの答えなど、6か所を消した。友だちは夢を「死んだ人が住むところ」とうめ、わたしの考えに近かったが、ギルガメシュが夢を笑うことにした。わたしは彼がだまりこむと書いていた。友だちの版では、彼はよりほこり高く、おそれが少なく、場面の意味全体が変わった。こわれた粘土板を読む学者も予想しなければならず、少し欠けたことばが人物の見え方を変えうるとわかった。',
        refs: ['E. A. Wallis Budge, The Babylonian Story of the Deluge and the Epic of Gilgamish (British Museum, 1920)', 'George Smith, "The Chaldean Account of the Deluge" (1872)', 'OpenStax, World History Volume 1, 3.2 Ancient Mesopotamia'] },
      ...RD(src('E. A. Wallis Budge, The Babylonian Story of the Deluge and the Epic of Gilgamish (British Museum, 1920): "George Smith’s Discovery…" and "The Epic of Gilgamish" (Tablets I–XII)', 'ウォリス・バッジ『バビロニアの洪水の話とギルガメシュ叙事詩』（大英博物館、1920年）：「ジョージ・スミスの発見」と「ギルガメシュ叙事詩」（第1〜12の粘土板）（英語）', IA('babylonianstoryo00brituoft'), 60,
          'How did George Smith find the flood story, and who paid for his journey? Summarize each tablet in one line. Where does the snake appear, and what does Gilgamesh do after the loss?', 'ジョージ・スミスはどうやって洪水の話を見つけ、だれが旅のお金を出したか。それぞれの粘土板を1行でまとめる。蛇はどこで出てきて、失ったあとギルガメシュは何をするか。'),
        tb('wh1', '3.2', 'Ancient Mesopotamia', '3-2-ancient-mesopotamia', 36, 'What were the city-states of Sumer like? How did cuneiform writing begin, and what does the section say about the Epic of Gilgamesh?', 'シュメールの都市国家はどんなものだったか。楔形文字はどう始まり、節はギルガメシュ叙事詩について何と言うか。'),
        qp('wh1', 3, CY, 15)),
      px: [['How old are the oldest parts of the Epic of Gilgamesh?', 'About four thousand years old.', 'From ancient Mesopotamia.'],
        ['Of which city is Gilgamesh king?', 'Uruk.', 'Proud and restless.'],
        ['Who is Enkidu?', 'A wild man made by the gods to match Gilgamesh, who becomes his best friend.', 'They fight first.'],
        ['What does Gilgamesh seek after Enkidu dies?', 'The secret of living forever.', 'He travels to the end of the world.'],
        ['What happens to the plant of youth?', 'A snake steals it while he bathes.', 'The quest fails.'],
        ['Who read part of the flood tablet in 1872?', 'George Smith of the British Museum.', 'He was very excited.']],
      pxj: [['ギルガメシュ叙事詩のいちばん古い部分は何年くらい前のものか。', '約4000年前。', '古代メソポタミアから。'],
        ['ギルガメシュはどの都市の王か。', 'ウルク。', 'ほこり高く、落ち着かない。'],
        ['エンキドゥとはだれか。', 'ギルガメシュにつりあうよう神々が作った野生の男で、親友になる。', 'はじめは戦う。'],
        ['エンキドゥが死んだあと、ギルガメシュは何をさがすか。', '永遠に生きる秘密。', '世界の果てまで旅する。'],
        ['若返りの草はどうなるか。', '水あびのあいだに蛇がぬすむ。', '旅は失敗する。'],
        ['1872年に洪水の粘土板の一部を読んだのはだれか。', '大英博物館のジョージ・スミス。', 'とても興奮した。']]
    },
    llt3: {
      w: ['When the Cyclops asks his name, Odysseus answers "Nobody," so later the giant shouts that "Nobody" is hurting him and no one comes to help.',
        'Parry and Lord found that singers composed while performing, using stock phrases and scenes rather than a memorized text.',
        'Long before books, poems lived in performance, heard and remembered by groups of listeners.'],
      wj: ['キュクロプスに名を聞かれ、オデュッセウスは「だれでもない」と答える。だから巨人が「だれでもない」がひどいことをすると叫んでも、だれも助けに来ない。',
        'パリーとロードは、歌い手が覚えた文でなく、決まった言い回しや場面を使い、演じながら作っていることを見つけた。',
        '本よりずっと前、詩は演じる場で生き、聞き手の集まりに聞かれ、覚えられていた。'],
      q: [['Why do repeated phrases like "rosy-fingered Dawn" help an oral poet?', 'Ready-made phrases that fit the rhythm let the singer keep going while thinking of the next scene, and they help listeners follow', ['Because the poet forgot other words', 'Because repetition was required by law', 'Because listeners disliked new phrases'], 'Formulas are tools for composing aloud.'],
        ['A grandmother tells the same folk tale every winter, but each year some details change while key phrases stay the same. Which finding of Parry and Lord does this match?', 'Each performance is rebuilt from familiar phrases and scenes, so the story stays recognizable but is never exactly the same', ['Oral stories are memorized word for word', 'Oral stories never repeat any phrase', 'Only written stories have fixed phrases'], 'Stability and variation together.']],
      qj: [['「ばら色の指の暁」のようなくり返しの言い回しが、口で語る詩人を助けるのはなぜ？', 'リズムに合う決まった言い回しがあると、次の場面を考えながら歌いつづけられ、聞き手も追いやすいから', ['詩人がほかのことばを忘れたから', 'くり返しが法律で決まっていたから', '聞き手が新しい言い回しをきらったから'], '決まり文句は、声で作るための道具。'],
        ['ある祖母は毎年冬に同じ昔話をしますが、毎年いくつかの細かいところが変わり、大事な言い回しは同じままです。パリーとロードのどの発見に合う？', '演じるたびに、なじみの言い回しと場面から組み立て直すので、話はそれとわかるが、まったく同じにはならない', ['口で語る話は一語一語覚えられる', '口で語る話は言い回しをくり返さない', '書いた話だけに決まった言い回しがある'], '変わらないことと変わることが同時に。']],
      x: [['In Samuel Butler’s translation, the phrase "the child of morning, rosy-fingered Dawn" appears four times in Book IX alone. A student says this repetition is lazy writing. How would Parry and Lord answer?', 'The repetition is a formula that fits the meter and marks a new day, a tool of oral composition, not laziness', ['The student is right; Homer wrote carelessly', 'The phrase appears only once in the whole poem', 'Translators added it to fill space'], 'Read oral poetry on its own terms.'],
        ['After blinding the Cyclops, Odysseus shouts his real name from the ship, and the Cyclops prays to his father Poseidon for revenge. What does this choice add to the story?', 'His pride in claiming credit brings the god’s anger that delays his journey home, so cleverness and pride are both part of his character', ['It shows Odysseus never makes mistakes', 'It has no effect on the rest of the poem', 'It proves the Cyclops was lying'], 'A hero’s flaw drives the plot.']],
      xj: [['サミュエル・バトラーの訳では、「朝の子、ばら色の指の暁」という言い回しが第9巻だけで4回出てきます。ある学生は、このくり返しは手抜きの書き方だと言います。パリーとロードならどう答える？', 'くり返しは韻律に合い新しい一日を示す決まり文句で、口で作るための道具であり、手抜きではない', ['学生が正しい。ホメロスはいいかげんに書いた', 'その言い回しは詩全体で1回しか出ない', '訳者がすきまをうめるために足した'], '口の詩は、そのやり方で読む。'],
        ['キュクロプスの目をつぶしたあと、オデュッセウスは船から本当の名を叫び、キュクロプスは父ポセイドンに復讐をいのります。この選択は物語に何を足す？', '手がらを名のるほこりが、帰り道をおくらせる神の怒りをまねく。かしこさとほこりの両方が彼の性格の一部になる', ['オデュッセウスはけっしてまちがえないと示す', '詩のほかの部分に何の影響もない', 'キュクロプスがうそをついていた証明'], '英雄の欠点が筋を動かす。']],
      f: { tr: 'Choose a short story you know well (a folk tale, a family story or a film plot). Without writing it down, tell it aloud twice on two different days and record both. Then transcribe a one-minute part of each recording and compare: which phrases stayed the same, what changed, and why. Write five sentences connecting your results to Parry and Lord.',
        trj: 'よく知っている短い話を選ぶ（昔話、家族の話、映画の筋など）。書かずに、2日に分けて2回、声に出して語り、どちらも録音する。それぞれの1分ぶんを書きおこしてくらべる：どの言い回しが同じままで、何が変わり、なぜか。結果をパリーとロードとつなげて5文で書く。',
        tm: 'I told the Korean folk tale of the sun and the moon twice, three days apart. In both tellings I used exactly the same line for the tiger, "Give me a rice cake and I won’t eat you," and the same opening, "Long, long ago, when tigers smoked pipes." But the middle changed: the first time the mother crossed three hills, the second time five, and I described the children’s escape in different words. The fixed phrases were the ones with rhythm or repetition, which were easy to say without thinking, while the details between them were rebuilt each time. This matches Parry and Lord’s finding that oral storytellers work from stable formulas and familiar scenes, not from a memorized text.',
        tmj: '韓国の昔話「お日さまとお月さま」を、3日あけて2回語った。どちらでも、虎のせりふ「もちをくれたら食べないでやる」と、始まりの「むかしむかし、虎がたばこをすっていたころ」はまったく同じだった。でも中ほどは変わった。1回めは母親が峠を3つこえ、2回めは5つこえ、子どもたちがにげる場面もちがうことばで語った。変わらなかったのは、リズムやくり返しがあって考えなくても言える言い回しで、そのあいだの細かいところは毎回組み立て直していた。口の語り手は覚えた文でなく、安定した決まり文句となじみの場面から語るというパリーとロードの発見に合う。',
        refs: ['Homer, The Odyssey, tr. Samuel Butler (1900), Book IX', 'Albert B. Lord, The Singer of Tales (1960)', 'OpenStax, Psychology 2e, 8.1 How Memory Functions', 'OpenStax, World History Volume 1, 6.2 Ancient Greece'] },
      ...RD(src('Homer, The Odyssey, tr. Samuel Butler (1900), Book IX (the Cyclops)', 'ホメロス『オデュッセイア』（サミュエル・バトラー訳、1900年）第9巻（キュクロプス）（英語）', GB(1727), 48,
          'Mark every repeated phrase you notice. How does the "Noman" trick work, step by step? Why does Odysseus shout his real name at the end, and what follows?', '気づいたくり返しの言い回しにすべて印をつける。「だれでもない」のしかけは、一歩ずつどうはたらくか。なぜオデュッセウスは最後に本当の名を叫び、そのあと何が起きるか。'),
        tb('psy', '8.1', 'How Memory Functions', '8-1-how-memory-functions', 28, 'Explain encoding, storage and retrieval. Which memory strategies might help an oral poet perform a long poem?', '符号化・貯蔵・検索を説明する。どんな記憶のしかたが、長い詩を演じる口の詩人を助けそうか。'),
        tb('wh1', '6.2', 'Ancient Greece', '6-2-ancient-greece', 47, 'What does the section say about Homer, the Iliad and the Odyssey, and how writing returned to Greece? Why did these poems matter to Greek identity?', '節は、ホメロス・『イリアス』・『オデュッセイア』と、ギリシャに文字がもどったことについて何と言うか。これらの詩がギリシャ人の意識になぜ大事だったか。'),
        qp('psy', 8, CTQ, 15)),
      px: [['How long does Odysseus take to get home?', 'Ten years after the Trojan War.', 'The subject of the Odyssey.'],
        ['What name does he give the Cyclops?', '"Nobody."', 'So no one comes to help the giant.'],
        ['How does Penelope hold off the suitors?', 'She weaves a cloth by day and secretly unweaves it.', 'She stays loyal.'],
        ['About how long is the Odyssey?', 'About twelve thousand lines.', 'Composed in the voice.'],
        ['Who studied singers in Yugoslavia in the 1930s?', 'Milman Parry and his student Albert Lord.', 'Singers who did not write.'],
        ['What did they find?', 'Singers built each performance from ready-made phrases and familiar scenes.', 'Each telling slightly different.']],
      pxj: [['オデュッセウスが家に帰るのに何年かかるか。', 'トロイア戦争のあと10年。', '『オデュッセイア』の主題。'],
        ['キュクロプスにどんな名を言うか。', '「だれでもない」。', 'だから巨人を助けに来る者はいない。'],
        ['ペネロペイアはどうやって求婚者を待たせるか。', '昼に布を織り、こっそりほどく。', '忠実でありつづける。'],
        ['『オデュッセイア』はどれくらい長いか。', '約1万2000行。', '声で作られた。'],
        ['1930年代にユーゴスラビアで歌い手を調べたのはだれか。', 'ミルマン・パリーと弟子のアルバート・ロード。', '書かない歌い手。'],
        ['何を見つけたか。', '歌い手は、決まった言い回しとなじみの場面から、演じるたびに組み立てていた。', '毎回少しずつちがう。']]
    },
    llt4: {
      w: ['The Panchatantra is a set of short animal fables from India, wrapped in a frame story.',
        'A wise teacher uses the fables to teach three slow-witted princes practical wisdom for life and rule.',
        'Trust, greed and friendship are problems in every society, so the fables make sense in any language.'],
      wj: ['『パンチャタントラ』は、枠の話に入ったインドの短い動物寓話の集まりである。',
        'かしこい先生が、のみこみのおそい3人の王子に、生き方と国の治め方の実用の知恵を教えるために寓話を使う。',
        '信頼・欲・友情はどの社会にもある問題なので、寓話はどの言語でも意味が通じる。'],
      q: [['Why did the Panchatantra change names and details as it moved from Sanskrit to Persian, Arabic and then European languages?', 'Each translator adapted it for new readers and cultures, while the core lessons about human behavior stayed useful', ['Because the translators could not read Sanskrit at all', 'Because the original had no stories', 'Because kings ordered all animals to be renamed'], 'Translation is adaptation.'],
        ['A company manager uses a short fable about two greedy dogs fighting over a bone to make a point in a team meeting. What makes this a Panchatantra-style use of story?', 'A short, funny animal story is used to teach a practical lesson about behavior to people who must make decisions', ['The story is very long and has no lesson', 'The animals are real dogs owned by the manager', 'The meeting is about the history of India'], 'Fables as practical teaching.']],
      qj: [['『パンチャタントラ』が、サンスクリットからペルシャ語・アラビア語、そしてヨーロッパの言語へ移るあいだに、名前や細かいところを変えたのはなぜ？', '訳者それぞれが新しい読み手と文化に合わせ、人のふるまいについての中心の教えは役に立ちつづけたから', ['訳者はサンスクリットをまったく読めなかったから', 'もとには話がなかったから', '王がすべての動物の名を変えるよう命じたから'], '訳すことは合わせること。'],
        ['ある会社の課長が、骨をとりあう欲ばりな2ひきの犬の短い寓話を使って、チームの会議で言いたいことを伝えます。これを『パンチャタントラ』風の物語の使い方にしているのは何？', '決めなければならない人に、ふるまいについての実用の教えを、短くおもしろい動物の話で伝えている', ['話がとても長く、教えがない', '動物は課長の飼っている本当の犬', '会議はインドの歴史についてだ'], '実用の教えとしての寓話。']],
      x: [['Ion Keith-Falconer noted in 1885 that in Indian fables "animals act as men in form of animals," while in Aesop’s fables animals are allowed to act as animals. Which example fits the Indian style?', 'A jackal minister gives clever political advice to a lion king at court', ['A fox cannot reach grapes and calls them sour', 'A crow drops a piece of cheese', 'A dog sees its reflection in water'], 'Animals as human types.'],
        ['The editor of an English La Fontaine notes that "Pilpay," the name La Fontaine uses for the Indian sage, came from a copying error for "Bidpai." What does this small error show?', 'Stories and names change as they pass through many hands and languages, so tracing a story’s path needs careful attention to sources', ['La Fontaine invented the Indian sage', 'Copying errors never matter', 'The fables never left India'], 'Traces of a long journey.']],
      xj: [['イオン・キース＝ファルコナーは1885年に、インドの寓話では「動物は、動物の姿をした人としてふるまう」が、イソップの寓話では動物は動物としてふるまうと書きました。インドの型に合う例は？', 'ジャッカルの大臣が、宮廷でライオンの王にかしこい政治の助言をする', ['キツネがぶどうにとどかず、すっぱいと言う', 'カラスがチーズを落とす', '犬が水にうつった自分を見る'], '人の型としての動物。'],
        ['ラ・フォンテーヌの英語版の編者は、ラ・フォンテーヌがインドの賢者によぶ「ピルペイ」は、「ビドパイ」を写しまちがえた名前だと注しています。この小さなまちがいは何を示す？', '物語と名前は、多くの手と言語を通るうちに変わるので、物語の道すじをたどるには資料への注意が要る', ['ラ・フォンテーヌがインドの賢者を作った', '写しまちがいはけっして大事でない', '寓話はインドから出なかった'], '長い旅のあと。']],
      f: { tr: 'Choose a fable (from the Panchatantra, Aesop or La Fontaine) and retell it for a modern situation in about 200 words, for example a school group project, a workplace or social media. Keep the animal characters but give them modern problems. End with a one-sentence lesson. Then write three sentences on what you had to change and what stayed the same.',
        trj: '寓話を1つ選び（『パンチャタントラ』・イソップ・ラ・フォンテーヌから）、今の場面に合わせて約200語で語り直す。たとえば学校のグループ課題、職場、SNS。動物の登場人物はそのままに、今の問題をもたせる。最後に1文の教えをつける。そのうえで、何を変えなければならず、何が同じままだったかを3文で書く。',
        tm: 'I retold the Panchatantra story of the tortoise and the two geese. In my version, a tortoise wants to join two geese who are moving to a new city for jobs, so they agree to carry him on a stick, holding it in their beaks while he holds the middle in his mouth, as long as he never speaks. As they fly over a crowded station, people start posting photos and joking online, and the tortoise cannot resist opening his mouth to reply. He falls. Lesson: when friends help you, do not let the urge to answer critics ruin the journey. I had to change the setting and add social media, but the core lesson about talking at the wrong moment stayed exactly the same, which shows why fables travel so easily.',
        tmj: '『パンチャタントラ』のカメと2羽のガンの話を語り直した。わたしの版では、仕事のために新しい町へ移る2羽のガンに、カメがついていきたがる。ガンは棒をくちばしでくわえ、カメが真ん中を口でくわえて運ぶことにする。ただし、カメはけっして口をきかない約束だ。人の多い駅の上を飛ぶと、人びとが写真をネットにあげてからかい、カメは言い返したくて口を開けてしまう。カメは落ちる。教え：友だちが助けてくれるとき、悪口に言い返したい気持ちで旅をだめにしない。場面を変え、SNSを足したが、まちがったときに口をきくことについての中心の教えはまったく同じだった。寓話がたやすく旅をする理由がわかる。',
        refs: ['The Panchatantra, tr. Arthur W. Ryder (1925)', 'Ion Keith-Falconer, Kalilah and Dimnah, or The Fables of Bidpai (1885), Introduction', 'The Fables of La Fontaine, tr. Elizur Wright (new ed.), editor’s preface', 'OpenStax, World History Volume 1, 12.1'] },
      ...RD(src('The Panchatantra, tr. Arthur W. Ryder (1925), Translator’s Introduction and the Introduction (the frame story of the three princes)', '『パンチャタントラ』（アーサー・ライダー訳、1925年）訳者の序と「序」（3人の王子の枠の話）（英語）', IA('in.ernet.dli.2015.37110'), 23,
          'Why does Ryder call the Panchatantra a "niti-shastra," a textbook of wise conduct? How does the teacher promise to educate the princes, and in how long?', 'ライダーは、なぜ『パンチャタントラ』を「ニーティ・シャーストラ」（かしこいふるまいの教科書）とよぶのか。先生は王子たちをどう、どれくらいの期間で教えると約束するか。'),
        src('Ion Keith-Falconer, Kalilah and Dimnah, or The Fables of Bidpai (1885), Introduction, Part I "Preliminary Sketch"', 'イオン・キース＝ファルコナー『カリーラとディムナ』（1885年）序論 第1部「あらまし」（英語）', IA('kalilahdimnahorf00bdpkuoft'), 40,
          'Trace the route of the book from India to Persia, to the Arabic world and to Europe. Who translated it at each stage? How do Indian fables differ from Aesop’s, according to the author?', 'インドからペルシャ、アラブ世界、ヨーロッパへの本の道すじをたどる。それぞれの段階でだれが訳したか。著者によれば、インドの寓話はイソップとどうちがうか。'),
        src('The Fables of La Fontaine, tr. Elizur Wright, the editor’s preface on the Hitopadesa and the "Fables of Bidpai"', '『ラ・フォンテーヌ寓話』（エライザー・ライト訳）編者のまえがきの『ヒトーパデーシャ』と「ビドパイの寓話」の部分（英語）', GB(7241), 13,
          'Which Indian collections does the preface mention? What does it say about the names "Bidpai" and "Pilpay"? How did La Fontaine’s second collection change in style?', 'まえがきはどのインドの話集にふれるか。「ビドパイ」と「ピルペイ」という名について何と言うか。ラ・フォンテーヌの第2集は書き方がどう変わったか。'),
        tb('wh1', '12.1', 'The Indian Ocean World in the Early Middle Ages', '12-1-the-indian-ocean-world-in-the-early-middle-ages', 46, 'How did trade across the Indian Ocean connect India, Persia, Arabia and beyond? How might stories travel along the same routes as goods?', 'インド洋の交易は、インド・ペルシャ・アラビアなどをどうつないだか。物語は、品物と同じ道をどう旅しえたか。')),
      px: [['When and where was the Panchatantra created?', 'About two thousand years ago, in India.', 'A collection of animal fables.'],
        ['What is its frame story?', 'A wise teacher uses tales to teach three dull princes how to live wisely and govern well.', 'Practical wisdom.'],
        ['Who brought the book to Persia, and when?', 'A Persian doctor, in the sixth century.', 'For a Persian king.'],
        ['What was its Arabic title?', 'Kalila and Dimna, named after two jackals.', 'Loved across the Islamic world.'],
        ['Which French poet thanked an Indian sage?', 'La Fontaine, in the 1600s.', 'For some of his fables.'],
        ['Why do fables cross borders easily?', 'Their problems, such as trust, greed and friendship, belong to everyone.', 'Universal themes.']],
      pxj: [['『パンチャタントラ』はいつどこで作られたか。', '約2000年前のインド。', '動物寓話の集まり。'],
        ['その枠の話は何か。', 'かしこい先生が、話を使って、のみこみのおそい3人の王子にかしこい生き方と治め方を教える。', '実用の知恵。'],
        ['本をペルシャに持ちこんだのはだれで、いつか。', '6世紀のペルシャの医者。', 'ペルシャの王のために。'],
        ['アラビア語での題は何か。', '『カリーラとディムナ』。2ひきのジャッカルの名から。', 'イスラム世界で愛された。'],
        ['インドの賢者に感謝したフランスの詩人はだれか。', '1600年代のラ・フォンテーヌ。', '寓話のいくつかについて。'],
        ['寓話がたやすく国境をこえるのはなぜか。', '信頼・欲・友情のような問題は、みんなのものだから。', 'どこでも通じる主題。']]
    },
    llt5: {
      w: ['Murasaki Shikibu was a lady-in-waiting at the Heian court around the year 1000.',
        'In her time men wrote formal texts in Chinese, while women often wrote in kana, so women could write freely in everyday Japanese.',
        'Mono no aware is the gentle sorrow felt when beautiful things fade, a mood running through the Tale of Genji.'],
      wj: ['紫式部は、1000年ごろの平安の宮廷につかえた女房だった。',
        '当時、男性はかたい文を漢文で書き、女性はよくかなで書いたので、女性はふだんの日本語で自由に書けた。',
        'もののあわれとは、美しいものがうつろうときに感じるやさしい悲しみで、『源氏物語』全体に流れる気分である。'],
      q: [['Why do many scholars call the Tale of Genji one of the world’s first novels rather than just a long story?', 'It follows characters’ inner thoughts and feelings over a long span of time, as later novels do', ['Because it is the shortest book of its time', 'Because it was printed by machine', 'Because it has no characters'], 'The inner life is the novel’s subject.'],
        ['Imagine a country where official papers are written in a foreign language but private letters use the local language. Based on Heian Japan, where would you expect the most personal literature to appear?', 'In the local language, in letters, diaries and stories written by people outside official writing', ['Only in the foreign official language', 'Nowhere, because private writing cannot become literature', 'Only in government law books'], 'Language choice shapes literature.']],
      qj: [['多くの学者が『源氏物語』を、ただの長い話でなく世界で最初のころの小説の1つとよぶのはなぜ？', 'のちの小説のように、人物の心の中の考えや気持ちを長い時間にわたって追うから', ['当時いちばん短い本だから', '機械で印刷されたから', '登場人物がいないから'], '心の中が小説の主題。'],
        ['公式の書類は外国語で書かれ、私的な手紙は土地のことばを使う国を考えます。平安の日本から考えて、いちばん個人的な文学はどこに現れると予想する？', '公式の書きものの外にいる人が書いた、土地のことばの手紙・日記・物語', ['公式の外国語だけ', 'どこにも。私的な書きものは文学にならない', '政府の法律書だけ'], 'ことばの選び方が文学を形づくる。']],
      x: [['In her diary, Murasaki writes that when her brother studied Chinese history, she learned faster than he did, and her father regretted she was not a son; later she hid her knowledge, not writing "so much as the figure one in Chinese." What does this passage reveal?', 'Women could master Chinese learning, but social expectations pushed them to hide it, which helps explain why they wrote in kana', ['Women were unable to learn Chinese', 'Her father wanted her to stop reading', 'Chinese was not used at the Heian court'], 'Talent versus expectation.'],
        ['The 1920 English translation of the diary says Murasaki secretly taught the Queen the poems of "Li T’ai Po." Modern scholars identify the poems she taught as Bai Juyi’s New Ballads. What lesson does this give about old translations?', 'Old translations can contain mistakes in names and details, so important claims should be checked against modern scholarship or the original', ['Old translations are always more accurate', 'The two poets are the same person', 'Translators never make mistakes'], 'Check the details.']],
      xj: [['紫式部は日記に、兄が中国の歴史を習うと自分のほうが早く覚え、父は彼女が男でないのをくやしがったと書いています。のちに彼女は知識をかくし、漢字の「一」の字さえ書かなかったと言います。この箇所は何を明らかにする？', '女性も漢学を身につけられたが、社会の期待がそれをかくさせた。それは女性がかなで書いた理由の説明にもなる', ['女性は漢文を学べなかった', '父は彼女に読むのをやめてほしかった', '平安の宮廷では漢文が使われなかった'], '才能と期待。'],
        ['1920年の日記の英訳は、紫式部が中宮にこっそり「李白」の詩を教えたと書いています。今の学者は、教えたのは白居易の新楽府だとしています。これは古い訳について何を教える？', '古い訳には名前や細かいところのまちがいがありうるので、大事な主張は今の研究やもとの文で確かめるべきだ', ['古い訳はいつもより正確', '2人の詩人は同じ人', '訳者はけっしてまちがえない'], '細かいところを確かめる。']],
      f: { tr: 'Keep a short "court diary" for three days in the style of the Heian women: each day write one moment of beauty that is already passing (a sunset, a last cherry blossom, a friend leaving) and your feeling about it, in 60–80 words. Then write three sentences on what mono no aware means to you and how writing in your own everyday language felt.',
        trj: '平安の女性のような「宮廷日記」を3日間つける。毎日、もう過ぎていこうとしている美しい一瞬（夕焼け、最後の桜、友だちが帰るときなど）と、それへの気持ちを60〜80語で書く。そのうえで、自分にとってもののあわれとは何か、自分のふだんのことばで書くのはどう感じたかを3文で書く。',
        tm: 'Day one: walking home, I saw the last light on the apartment windows turn from gold to grey in less than a minute, and I stopped to watch until it was gone. Day two: my grandmother folded the summer blankets and said, "Another year," and the sound of her voice stayed with me. Day three: a friend who is moving abroad laughed at the café exactly as she did in high school, and I tried to remember the sound. Mono no aware, for me, is noticing that a moment is beautiful because it cannot stay. Writing in my everyday words made the diary feel honest; I did not try to impress anyone, which may be why the Heian women’s writing still feels so close.',
        tmj: '1日め：帰り道、マンションの窓の最後の光が、1分もしないうちに金色から灰色に変わるのを見て、消えるまで立ちどまった。2日め：祖母が夏のふとんをたたみながら「また1年」と言い、その声がのこった。3日め：海外へひっこす友だちが、カフェで高校のころとまったく同じように笑い、その声を覚えておこうとした。わたしにとってもののあわれとは、ひとときがとどまれないからこそ美しいと気づくことだ。ふだんのことばで書くと日記が正直に感じられた。だれかにいいところを見せようとしなかった。平安の女性の書きものが今も近く感じられるのは、そのせいかもしれない。',
        refs: ['Murasaki Shikibu, Genji Monogatari, tr. Suematsu Kenchō (1882), Chapter I', 'Diaries of Court Ladies of Old Japan, tr. Annie Shepley Omori and Kochi Doi (1920)', 'OpenStax, World History Volume 1, 12.3'] },
      ...RD(src('Murasaki Shikibu, Genji Monogatari, tr. Suematsu Kenchō (1882), Chapter I "The Chamber of Kiri," in Japanese Literature (Colonial Press)', '紫式部『源氏物語』（末松謙澄訳、1882年）第1章「桐壺」（英語）', GB(19264), 56,
          'How is Genji’s mother treated at court, and why? How does the chapter show feelings through poems, seasons and small details? Find one moment of mono no aware.', '源氏の母は宮廷でどうあつかわれ、なぜか。章は、歌・季節・小さな細部で気持ちをどう表すか。もののあわれの瞬間を1つ見つける。'),
        src('Diaries of Court Ladies of Old Japan, tr. Annie Shepley Omori and Kochi Doi (1920): Amy Lowell’s introduction (on Chinese and Japanese writing) and the Diary of Murasaki Shikibu, from "Lady Seishonagon" to "Everything in this world is burdensome"', '『平安朝の女房日記』（大森・土井訳、1920年）：エイミー・ローウェルの序（漢文と日本語の書きもの）と『紫式部日記』の「清少納言」から「世の中のすべてはわずらわしい」まで（英語）', GB(47151), 26,
          'According to Lowell, what was written in Chinese and what in Japanese? What does Murasaki say about Sei Shōnagon, about her own learning, and about why she hid it?', 'ローウェルによれば、何が漢文で、何が日本語で書かれたか。紫式部は清少納言について、自分の学問について、それをかくした理由について何と言うか。'),
        tb('wh1', '12.3', 'Border States: Sogdiana, Korea, and Japan', '12-3-border-states-sogdiana-korea-and-japan', 34, 'What was the Heian court like? How did kana develop, and what does the section say about women writers?', '平安の宮廷はどんなところだったか。かなはどう生まれ、節は女性の書き手について何と言うか。'),
        qp('wh1', 12, CY, 15)),
      px: [['When and where did Murasaki Shikibu live?', 'Around the year 1000, at the court in Heian (now Kyoto).', 'She served at the imperial court.'],
        ['How many chapters does the Tale of Genji have?', 'Fifty-four.', 'About Genji and the next generation.'],
        ['Why do scholars call it an early novel?', 'It follows characters’ inner feelings over a long time.', 'Psychological depth.'],
        ['In what did educated men usually write?', 'Chinese.', 'Official, learned writing.'],
        ['In what did court women often write?', 'Kana, the Japanese phonetic script.', 'Their own spoken language.'],
        ['What is mono no aware?', 'A gentle sadness at how beautiful things pass.', 'The mood of Genji.']],
      pxj: [['紫式部はいつどこで生きたか。', '1000年ごろ、平安（今の京都）の宮廷。', '宮中につかえた。'],
        ['『源氏物語』は何帖か。', '54帖。', '源氏と次の世代について。'],
        ['学者が早い時期の小説とよぶのはなぜか。', '人物の心の気持ちを長い時間追うから。', '心の深さ。'],
        ['教育のある男性はふつう何で書いたか。', '漢文。', '公式の、学問の書きもの。'],
        ['宮廷の女性はよく何で書いたか。', '日本の音を表す文字、かな。', '自分の話しことば。'],
        ['もののあわれとは何か。', '美しいものがうつろうことへのやさしい悲しみ。', '『源氏物語』の気分。']]
    },
    llt6: {
      w: ['Chunhyang refuses the new magistrate because she is already married to Yi Mongryong, so he punishes her.',
        'Yi Mongryong comes back dressed as a beggar, but he is really a secret royal inspector looking for corrupt officials.',
        'In pansori, one singer performs every role, accompanied only by a drummer.'],
      wj: ['春香は、すでに李夢龍と結婚しているので新しい役人を拒み、役人は彼女を罰する。',
        '李夢龍はこじきの姿でもどってくるが、本当は不正な役人をさがす王の秘密の監察官（暗行御史）である。',
        'パンソリでは、1人の歌い手が太鼓たたき1人だけをともに、すべての役を演じる。'],
      q: [['Why did audiences in Joseon Korea love a story in which an entertainer’s daughter defies a magistrate?', 'It let ordinary listeners enjoy seeing a person of low status stand up to unjust power and see justice win', ['Because they wanted magistrates to win', 'Because the story had no conflict', 'Because only nobles were allowed to hear it'], 'Stories voice the wishes of their audience.'],
        ['A theater group has only two performers and one drum but wants to stage the whole Chunhyang story. Which form fits their resources best?', 'Pansori, where one singer plays all the roles with a single drummer', ['A large opera with an orchestra', 'A silent film', 'A painting exhibition'], 'Form follows the performers.']],
      qj: [['朝鮮時代の聞き手が、芸妓の娘が役人に逆らう話を愛したのはなぜ？', '身分の低い人が不正な力に立ちむかい、正義が勝つのを、ふつうの聞き手が楽しめたから', ['役人に勝ってほしかったから', '話に対立がなかったから', '貴族しか聞けなかったから'], '物語は聞き手の願いを声にする。'],
        ['ある劇団には演じ手が2人と太鼓1つしかありませんが、春香の話全体を上演したいと考えています。持っているものにいちばん合う形は？', '1人の歌い手が太鼓たたき1人とすべての役を演じるパンソリ', ['オーケストラつきの大きなオペラ', '無声映画', '絵の展覧会'], '形は演じ手に合わせる。']],
      x: [['Horace Allen, an American doctor and diplomat, wrote in the preface to Korean Tales (1889) that he translated the stories "to correct the erroneous impressions" that Koreans were "a semi-savage people." How might his purpose shape his English version of Chunhyang?', 'He may have chosen and shaped details to show Korean culture as refined and moral to Western readers, so his version reflects his goal as well as the tale', ['It has no effect; translators never have purposes', 'He wanted to make Koreans look savage', 'He translated a pansori recording word for word'], 'A translator’s purpose matters.'],
        ['Allen’s version tells Chunhyang as a prose tale of about eight thousand words, while a full pansori performance can last about eight hours. What is lost when a pansori is turned into a short prose translation?', 'The music, the singer’s voice and the live exchange with the audience, which are central to pansori', ['Nothing, because pansori has no music', 'Only the names of the characters', 'The plot, which pansori does not have'], 'Performance versus page.']],
      xj: [['アメリカの医者で外交官のホレス・アレンは、『韓国の話』（1889年）のまえがきで、韓国人が「半ば未開の民」だという「まちがった印象を正す」ために話を訳したと書きました。彼の目的は、英語の春香の話をどう形づくりうる？', '西洋の読み手に韓国の文化が洗練され道徳的だと示すよう、細かいところを選び形づくったかもしれない。だから彼の版は話だけでなく彼の目的も映す', ['影響はない。訳者には目的がない', '韓国人を未開に見せたかった', 'パンソリの録音を一語一語訳した'], '訳者の目的は大事。'],
        ['アレンの版は春香の話を約8000語の散文の話にしていますが、パンソリの全部の上演は約8時間つづくことがあります。パンソリを短い散文の訳にすると何が失われる？', '音楽・歌い手の声・聞き手とのその場のやりとりなど、パンソリの中心にあるもの', ['何も。パンソリには音楽がない', '登場人物の名前だけ', '筋。パンソリには筋がない'], '舞台とページ。']],
      f: { tr: 'Perform one short scene from Chunhyang (for example, her refusal of the magistrate or Yi Mongryong’s return) as a one-person pansori-style piece: you play every character, changing your voice for each, and tap a rhythm on a table as your "drum." Record two to three minutes. Then write five sentences on how you showed different characters with only your voice, and what was hardest.',
        trj: '春香の話の短い場面（役人を拒む場面や、李夢龍がもどる場面など）を、1人でパンソリ風に演じる。すべての人物を演じ、人物ごとに声を変え、机をたたいたリズムを「太鼓」にする。2〜3分録音する。そのうえで、声だけでどうちがう人物を表したか、何がいちばんむずかしかったかを5文で書く。',
        tm: 'I performed the scene where the magistrate orders Chunhyang to serve him and she refuses. For the magistrate I used a slow, deep, lazy voice and stretched the end of each sentence; for Chunhyang I used a clear, steady voice that got faster when she grew angry; for the narrator I spoke more quietly, almost like a commentator. I tapped a slow beat on the table during the magistrate’s lines and a faster one when Chunhyang answered back, which made the tension rise. The hardest part was switching quickly between voices in a fast exchange without losing track of who was speaking. It gave me great respect for pansori singers who do this for hours, and showed me how much of the story lives in the voice.',
        tmj: '役人が春香に仕えるよう命じ、彼女が拒む場面を演じた。役人にはゆっくり低くだらけた声を使い、文のおわりをのばした。春香にははっきりした落ちついた声を使い、怒るほど速くした。語り手は、解説者のようにやや小さな声で話した。役人のせりふのあいだはゆっくり机をたたき、春香が言い返すときは速くし、緊張が高まった。いちばんむずかしかったのは、速いやりとりで声をすばやく切りかえ、だれが話しているかを見失わないことだった。何時間もこれをするパンソリの歌い手をとても尊敬し、物語のどれほどが声の中に生きているかがわかった。',
        refs: ['Horace N. Allen, Korean Tales (1889), Preface and "Chun Yang, the Faithful Dancing-Girl Wife"', 'UNESCO, Pansori epic chant (Masterpiece of the Oral and Intangible Heritage of Humanity, 2003)', 'OpenStax, World History Volume 2, 2.3 Exchange in East Asia'] },
      ...RD(src('Horace N. Allen, Korean Tales (1889), Preface and "Chun Yang, the Faithful Dancing-Girl Wife"', 'ホレス・アレン『韓国の話』（1889年）まえがきと「春香：忠実な芸妓の妻」（英語）', GB(55539), 73,
          'Why did Allen write the book? Compare his version with the lecture: what is the same, and what details are new or different? How is the "Ussa" (royal inspector) shown?', 'アレンはなぜこの本を書いたか。彼の版を講とくらべる：何が同じで、どの細かいところが新しく、ちがうか。「御史」（王の監察官）はどう描かれるか。'),
        tb('wh2', '2.3', 'Exchange in East Asia', '2-3-exchange-in-east-asia', 47, 'What does the section say about Joseon Korea, its government and its social classes? How might this background help explain the conflict in Chunhyang?', '節は、朝鮮王朝の政治と身分について何と言うか。この背景は、春香の話の対立をどう説明する助けになるか。'),
        qp('wh2', 2, CY, 15)),
      px: [['Where does the story of Chunhyang take place?', 'In the Korean town of Namwon.', 'Southern Korea.'],
        ['Whose daughter is Chunhyang?', 'The daughter of a female entertainer.', 'Low social status.'],
        ['Why does Yi Mongryong leave her?', 'His family moves to Seoul.', 'After a secret marriage.'],
        ['What does the new magistrate do when she refuses him?', 'Has her beaten, thrown into prison and sentenced to die.', 'Abuse of power.'],
        ['Who is Yi Mongryong when he returns?', 'A secret royal inspector, disguised as a beggar.', 'He punishes the magistrate.'],
        ['How long can a full pansori performance of the story last?', 'About eight hours.', 'One singer and one drummer.']],
      pxj: [['春香の話はどこが舞台か。', '韓国の南原の町。', '韓国の南部。'],
        ['春香はだれの娘か。', '芸妓の娘。', '低い身分。'],
        ['李夢龍はなぜ彼女のもとを去るか。', '家族がソウルへ移るから。', 'ひそかな結婚のあと。'],
        ['拒まれた新しい役人は何をするか。', '彼女を打たせ、牢に入れ、死刑を言いわたす。', '力の乱用。'],
        ['もどってきた李夢龍は何者か。', 'こじきに変装した王の秘密の監察官。', '役人を罰する。'],
        ['この話のパンソリの全部の上演はどれくらいつづくか。', '約8時間。', '歌い手1人と太鼓たたき1人。']]
    },
    llt7: {
      w: ['Don Quixote reads so many chivalry romances that he begins to see his ordinary world through them.',
        'Seen through those books, the windmills on the plain look like giants waiting to be fought.',
        'The novel asks how the stories we take in shape what we think we see, a question just as real with screens today.'],
      wj: ['ドン・キホーテは騎士道物語を読みすぎて、ふつうの世界をその物語をとおして見るようになる。',
        'その本をとおして見ると、野原の風車は戦うべき巨人に見える。',
        '小説は、取りこむ物語が、見えていると思うものをどう形づくるかを問う。今の画面の時代にも同じく本当の問いだ。'],
      q: [['Why is Don Quixote both funny and sad at the same time?', 'His mistakes are comic, but he is sincere, kind and brave, so readers laugh at him and also feel for him', ['Because the book has two different authors', 'Because the jokes are only in the second part', 'Because readers are told to cry on certain pages'], 'Comedy with heart.'],
        ['Your friend spends hours watching videos about a perfect lifestyle and begins to judge her own normal life as a failure. Which part of Don Quixote best matches her situation?', 'A man who reads so many idealized stories that he starts to see the ordinary world through them', ['Sancho Panza becoming a governor', 'Cervantes losing the use of his hand', 'A windmill turning in the wind'], 'Stories shape perception.']],
      qj: [['『ドン・キホーテ』がおかしくて、同時に悲しいのはなぜ？', '彼のまちがいはこっけいだが、彼はまじめで、やさしく、勇気があるので、読み手は彼を笑いながら心を寄せるから', ['作者が2人いるから', 'じょうだんは後編にしかないから', '読み手が決まったページで泣くよう言われるから'], '心のある笑い。'],
        ['友だちが理想の暮らしの動画を何時間も見て、自分のふつうの生活を失敗だと思いはじめます。『ドン・キホーテ』のどの部分が彼女の状況にいちばん合う？', '理想化された物語を読みすぎて、ふつうの世界をその物語をとおして見はじめる男', ['サンチョ・パンサが総督になる', 'セルバンテスが手を使えなくなる', '風車が風で回る'], '物語が見え方を形づくる。']],
      x: [['In Part II, Chapter III, a student tells Don Quixote and Sancho that the history of their adventures has already been printed, with more than twelve thousand copies. Why is this a new kind of storytelling?', 'The characters know they are characters in a famous book and react to how they were written, so the novel reflects on itself', ['It means the first part was never published', 'It shows Cervantes stopped writing', 'It is a mistake by the translator'], 'A novel that knows it is a novel.'],
        ['When Don Quixote attacks the windmills, Sancho warns him first that they are only windmills. Afterward, Don Quixote says an enchanter turned the giants into windmills. What does his explanation show?', 'He protects his belief by explaining away the evidence, a pattern people still show when facts challenge a story they love', ['He has learned that his books were wrong', 'Sancho was mistaken about the windmills', 'Enchanters really exist in the novel'], 'Explaining away the evidence.']],
      xj: [['後編第3章で、ある学生が、ドン・キホーテとサンチョに、2人の冒険の物語がもう印刷され、1万2000部以上あると告げます。これはなぜ新しい種類の物語り方なのか。', '登場人物が自分たちが有名な本の人物だと知り、どう書かれたかに反応するので、小説が自分自身をふりかえる', ['前編が出版されなかったということ', 'セルバンテスが書くのをやめたと示す', '訳者のまちがい'], '自分が小説だと知る小説。'],
        ['ドン・キホーテが風車にとびかかるとき、サンチョは先に、ただの風車だと注意します。あとでドン・キホーテは、魔法使いが巨人を風車に変えたのだと言います。彼の説明は何を示す？', '証拠を言いのがれて自分の信じることを守っている。愛する物語に事実が逆らうとき、人が今も見せる型', ['本がまちがっていたと学んだ', 'サンチョが風車をまちがえた', '小説の中に魔法使いが本当にいる'], '証拠を言いのがれる。']],
      f: { tr: 'Write a one-page scene in which a modern "Don Quixote" sees the everyday world through a genre they love (for example, a superhero fan, a romance-drama fan or a game player). Include one "windmill" moment where they misread something ordinary, a friend who plays Sancho, and the hero’s explanation afterward. Then write three sentences on what your scene says about how stories shape what we see.',
        trj: '今の「ドン・キホーテ」が、好きなジャンル（ヒーロー物の好きな人、恋愛ドラマの好きな人、ゲームをする人など）をとおしてふつうの世界を見る場面を1ページ書く。ふつうのものを読みちがえる「風車」の場面を1つ、サンチョ役の友だち、あとでの主人公の説明を入れる。そのうえで、あなたの場面が、物語が見え方をどう形づくるかについて何を言っているかを3文で書く。',
        tm: 'In my scene, Minho has played fantasy role-playing games every night for a year. Walking through a market with his friend Jisu, he sees an old woman giving out free samples and decides she is a "quest giver." He bows, accepts a rice cake as a "healing item," and announces he will protect her stall from "monsters," which turn out to be a group of laughing schoolchildren. Jisu tries to explain, but Minho insists the children were "disguised goblins" who ran away when they saw his courage. My scene shows that the stories we love give us ready-made roles and plots, and that we sometimes fit real people into them instead of seeing who they actually are, just as Don Quixote did.',
        tmj: 'わたしの場面では、ミンホは1年間、毎晩ファンタジーのロールプレイングゲームをしてきた。友だちのジスと市場を歩くと、試食を配るおばあさんを見て「クエストをくれる人」だと決める。おじぎをして、もちを「回復アイテム」として受けとり、店を「モンスター」から守ると宣言するが、それは笑っている小学生の一団だった。ジスは説明しようとするが、ミンホは、子どもたちは自分の勇気を見てにげた「変装したゴブリン」だと言いはる。わたしの場面は、好きな物語が出来合いの役と筋をくれ、わたしたちはときに、ほんとうの人を見るかわりにその型に当てはめてしまうことを示す。ドン・キホーテがしたように。',
        refs: ['Miguel de Cervantes, Don Quixote, tr. John Ormsby (1885), Part I Chapters I and VIII, Part II Chapter III', 'OpenStax, World History Volume 2, 4.2 The Ottoman Empire'] },
      ...RD(src('Miguel de Cervantes, Don Quixote, tr. John Ormsby (1885), Part I Chapter I, Part I Chapter VIII (the windmills) and Part II Chapter III', 'セルバンテス『ドン・キホーテ』（ジョン・オームズビー訳、1885年）前編第1章、前編第8章（風車）、後編第3章（英語）', GB(996), 68,
          'What books does the hero read, and what happens to his mind? How does Sancho react to the windmills, and how does Don Quixote explain his defeat? In Part II, what do people say about the printed first part?', '主人公はどんな本を読み、心に何が起きるか。サンチョは風車にどう反応し、ドン・キホーテは負けをどう説明するか。後編で、人びとは印刷された前編について何と言うか。'),
        tb('wh2', '4.2', 'The Ottoman Empire', '4-2-the-ottoman-empire', 42, 'What was the Battle of Lepanto (1571), and why did it matter to Spain and the Ottomans? Connect it to Cervantes, who was wounded there.', 'レパントの海戦（1571年）とは何で、スペインとオスマン帝国になぜ大事だったか。そこで傷を負ったセルバンテスとつなげる。'),
        qp('wh2', 4, CY, 15)),
      px: [['When was the first part of Don Quixote published?', 'In 1605.', 'The second part in 1615.'],
        ['What happened to Cervantes’ left hand?', 'He lost the use of it after being wounded in a great sea battle.', 'The Battle of Lepanto.'],
        ['How long was Cervantes held in Algiers?', 'Five years, after being captured by pirates.', 'A dramatic life.'],
        ['Why does the hero lose his grip on reality?', 'He reads too many old stories about knights.', 'He renames himself Don Quixote.'],
        ['Who is his squire?', 'Sancho Panza, a simple farmer.', 'The practical companion.'],
        ['What happens in the second part that is new?', 'Characters meet people who have read the first part, and Cervantes mocks a fake sequel.', 'The novel reflects on itself.']],
      pxj: [['『ドン・キホーテ』の前編はいつ出版されたか。', '1605年。', '後編は1615年。'],
        ['セルバンテスの左手に何が起きたか。', '大きな海戦で傷つき、使えなくなった。', 'レパントの海戦。'],
        ['セルバンテスはアルジェにどれくらいとらえられていたか。', '海賊にとらえられ、5年。', 'ドラマのような人生。'],
        ['主人公はなぜ現実を見失うか。', '騎士の古い物語を読みすぎたから。', 'ドン・キホーテと名のる。'],
        ['彼の従者はだれか。', '素朴な農夫サンチョ・パンサ。', '現実的な連れ。'],
        ['後編で新しく起きることは何か。', '登場人物が前編を読んだ人に会い、セルバンテスはにせの続編をからかう。', '小説が自分をふりかえる。']]
    },
    llt8: {
      w: ['Shakespeare took the plot of Romeo and Juliet mainly from Arthur Brooke’s long poem of 1562.',
        'He compressed a story of months into a few days, which makes the love and the danger feel rushed and intense.',
        'His greatness lies in fresh telling: living characters, mixed comedy and tragedy, and memorable language.'],
      wj: ['シェイクスピアは『ロミオとジュリエット』の筋を、おもにアーサー・ブルックの1562年の長い詩からとった。',
        '何か月もの話を数日にちぢめたので、恋も危険もいそがしく強烈に感じられる。',
        '彼の偉大さは、新しい語り方にある。生きた人物、喜劇と悲劇のまじり合い、心にのこることば。'],
      q: [['Why does compressing the action into a few days make Romeo and Juliet more powerful as a play?', 'The speed makes every choice feel hasty and dangerous, so the audience feels the pressure the young lovers feel', ['Because short plays are always better', 'Because Shakespeare ran out of paper', 'Because the audience already knew the ending'], 'Time shapes feeling.'],
        ['A film director remakes an old folk tale, keeps the plot but adds a funny best friend and moves the story to one tense night. According to this lecture, what makes the remake original?', 'The fresh telling: new characters, a new pace and a new mood, even though the plot is borrowed', ['Nothing, because the plot is borrowed', 'Only the new costumes', 'The fact that it is a film, not a book'], 'Originality in the telling.']],
      qj: [['動きを数日にちぢめると、『ロミオとジュリエット』が劇としてより強くなるのはなぜ？', '速さのせいでどの選択もあわただしく危険に感じられ、観客は若い恋人たちが感じる圧力を感じるから', ['短い劇はいつもよいから', 'シェイクスピアの紙がなくなったから', '観客がもう結末を知っていたから'], '時間が気持ちを形づくる。'],
        ['ある映画監督が古い昔話を作り直し、筋はそのままに、おもしろい親友を足し、話を緊張した一夜に移します。この講によれば、作り直しを独創的にしているのは何？', '筋は借りものでも、新しい語り方：新しい人物、新しい速さ、新しい気分', ['何も。筋が借りものだから', '新しい衣装だけ', '本でなく映画であること'], '語り方の中の独創。']],
      x: [['Arthur Brooke’s address "To the Reader" (1562) says his poem warns against "a couple of unfortunate lovers, thralling themselves to unhonest desire; neglecting the authority and advice of parents and friends." How does Shakespeare’s play treat the lovers differently?', 'It treats them with sympathy, blaming the feud and haste around them as much as their choices', ['It punishes them even more harshly than Brooke', 'It removes the lovers from the story', 'It agrees exactly with Brooke’s moral'], 'Same plot, new judgment.'],
        ['The editor J. J. Munro listed Shakespeare’s main changes to Brooke, including "the compression of the action from over nine months to five days" and a larger role for Mercutio. Which of these changes most affects the play’s mood?', 'The compression of time, which makes the whole story feel rushed and dangerous', ['Keeping the same names', 'Setting it in Verona', 'Using English instead of Italian'], 'Choices that change meaning.']],
      xj: [['アーサー・ブルックの「読者へ」（1562年）は、彼の詩は「不幸な2人の恋人が不正な欲にとらわれ、親や友の権威と助言をないがしろにする」ことへのいましめだと言います。シェイクスピアの劇は恋人たちをどうちがってあつかう？', '同情をもってえがき、2人の選択と同じくらい、まわりの争いとあせりを責める', ['ブルックよりさらにきびしく罰する', '恋人たちを話からのぞく', 'ブルックの教訓とまったく同じ'], '同じ筋、新しい判断。'],
        ['編者 J. J. マンローは、シェイクスピアがブルックから変えたおもな点として、「9か月以上から5日への動きのちぢめ」やマーキューシオの役の大きさをあげました。劇の気分にいちばん影響するのはどれ？', '時間のちぢめ。話全体をあわただしく危険に感じさせる', ['同じ名前を使うこと', 'ヴェローナを舞台にすること', 'イタリア語でなく英語を使うこと'], '意味を変える選択。']],
      f: { tr: 'Take a short story you know (a folk tale, a news story or a classic) and "Shakespeare" it: keep the plot, but change the time span, add one new character who comments on the action, and write one key speech in your own vivid words (about 150 words). Then write four sentences comparing your version with the original: what changed in mood and meaning, and why.',
        trj: '知っている短い話（昔話、ニュース、古典など）を選び、「シェイクスピア化」する。筋はそのままに、時間の長さを変え、できごとについて意見を言う新しい人物を1人足し、大事なせりふを1つ、自分の生き生きしたことばで書く（約150語）。そのうえで、もとの話とくらべ、気分と意味で何が変わり、なぜかを4文で書く。',
        tm: 'I chose the Korean tale of Heungbu and Nolbu, which in most versions covers many years. I squeezed it into a single harvest week, so Nolbu’s greed and his collapse happen almost at once, which makes his fall feel sharper and more like a warning. I added a talkative village barber who comments on each scene and jokes about Nolbu’s gourds, which gives the audience someone to laugh with before the dark ending. For the key speech, Heungbu says to the injured swallow, "Little wanderer, you owe me nothing; mend, and the sky will pay us both." The plot stayed the same, but the shorter time and the barber’s humor made the story faster, funnier and more painful, which shows how much meaning lives in the telling.',
        tmj: '韓国の「フンブとノルブ」の話を選んだ。多くの版では何年にもわたる。わたしはそれを収穫の1週間にちぢめた。ノルブの欲と没落がほとんど一度に起き、その落ち方がするどく、いましめらしく感じられる。場面ごとに意見を言い、ノルブのひょうたんをからかうおしゃべりな村の床屋を足し、暗い結末の前に観客がいっしょに笑える人を作った。大事なせりふでは、フンブがけがをしたツバメに「小さな旅人よ、わたしに借りはない。なおっておくれ、空がわたしたち2人にむくいてくれる」と言う。筋は同じでも、短い時間と床屋のユーモアで話は速く、おかしく、つらくなった。意味のどれほどが語り方に生きているかがわかる。',
        refs: ['William Shakespeare, Romeo and Juliet (c. 1595), Prologue, Act I Scene V and Act II Scene II', 'Arthur Brooke, The Tragicall Historye of Romeus and Juliet (1562), ed. J. J. Munro (1908)', 'OpenStax, Writing Guide with Handbook, 16.5 and 16.6'] },
      ...RD(src('William Shakespeare, Romeo and Juliet: the Prologue, Act I Scene V (the feast) and Act II Scene II (the garden)', 'シェイクスピア『ロミオとジュリエット』：プロローグ、第1幕第5場（宴）、第2幕第2場（庭）（英語）', GB(1513), 25,
          'What does the Prologue tell us before the story begins, and why give away the ending? In the garden scene, how does Juliet worry about speed ("too rash, too unadvised, too sudden")?', 'プロローグは話の前に何を告げるか。なぜ結末を先に明かすのか。庭の場面で、ジュリエットは速さについてどう心配するか（「あまりに向こう見ずで、思慮がなく、急すぎる」）。'),
        src('Arthur Brooke, Romeus and Juliet (1562), ed. J. J. Munro (1908): the editor’s comparison with Shakespeare (pp. lvi–lviii), "To the Reader," and lines 1–300 of the poem', 'アーサー・ブルック『ロミウスとジュリエット』（1562年、J. J. マンロー編、1908年）：シェイクスピアとのくらべ（lvi〜lviii ページ）、「読者へ」、詩の1〜300行（英語）', IA('brookesromeusjul00broo'), 42,
          'List Munro’s seven differences between Brooke and Shakespeare. What moral does Brooke give in "To the Reader"? Compare Brooke’s first meeting of the lovers with Shakespeare’s.', 'マンローがあげるブルックとシェイクスピアの7つのちがいを書き出す。ブルックは「読者へ」でどんな教訓を述べるか。恋人たちの最初の出会いを、ブルックとシェイクスピアでくらべる。'),
        tb('wg', '16.5', 'Writing Process: Thinking Critically About Text', '16-5-writing-process-thinking-critically-about-text', 51, 'What steps does the section give for analyzing a text? Use them to plan a short comparison of Brooke and Shakespeare.', '節は、文を分析するのにどんな手順をあげるか。それを使って、ブルックとシェイクスピアの短いくらべの計画を立てる。'),
        tb('wg', '16.6', 'Editing Focus: Literary Works Live in the Present', '16-6-editing-focus-literary-works-live-in-the-present', 3, 'Why do writers use the present tense when discussing literature? Rewrite one of your sentences about Romeo and Juliet in the literary present.', '文学を論じるとき、なぜ現在形を使うのか。『ロミオとジュリエット』についての自分の文を1つ、文学の現在形で書き直す。')),
      px: [['Where did the story of Romeo and Juliet mainly come from?', 'A long English poem published in 1562.', 'Itself based on Italian tales.'],
        ['How long does the story take in that poem?', 'Months.', 'Shakespeare made it a few days.'],
        ['Name two characters Shakespeare made memorable.', 'Juliet’s talkative Nurse and Romeo’s witty friend Mercutio.', 'Living characters.'],
        ['Name two other plays built on borrowed material.', 'Hamlet and Macbeth.', 'From history books and old plays.'],
        ['What made Shakespeare great, according to the lecture?', 'Not the plot but the telling: characters who think aloud and change, jokes beside tragedy, and language.', 'Fresh telling.'],
        ['What is the lesson for writers?', 'Originality is not only about new ideas; it is about seeing old stories freshly.', 'Borrowing can be creative.']],
      pxj: [['『ロミオとジュリエット』の話は、おもにどこから来たか。', '1562年に出た英語の長い詩。', 'それ自体イタリアの話がもと。'],
        ['その詩では、話はどれくらいの時間にわたるか。', '何か月も。', 'シェイクスピアは数日にした。'],
        ['シェイクスピアが心にのこるものにした人物を2人あげる。', 'ジュリエットのおしゃべりな乳母と、ロミオの機知にとむ友マーキューシオ。', '生きた人物。'],
        ['借りた材料で作られたほかの劇を2つあげる。', '『ハムレット』と『マクベス』。', '歴史書や古い劇から。'],
        ['講によれば、シェイクスピアを偉大にしたのは何か。', '筋でなく語り方。考えを口にして変わる人物、悲劇のとなりのじょうだん、ことば。', '新しい語り方。'],
        ['書き手への教えは何か。', '独創とは新しい考えだけでなく、古い話を新しく見ることだ。', '借りることも創造になる。']]
    },
    llt9: {
      w: ['Ash from the 1815 Tambora eruption cooled the climate, so 1816 brought cold and storms across Europe.',
        'Kept indoors by bad weather, the group read ghost stories, and Byron proposed that each write one.',
        'The novel asks what a creator owes to the being he makes and then abandons.'],
      wj: ['1815年のタンボラ山の噴火の灰が気候を冷やし、1816年のヨーロッパは寒さと嵐に見まわれた。',
        '悪い天気で家にとじこめられた一行は怪談を読み、バイロンがひとりずつ書こうと言い出した。',
        '小説は、作り手が、作ってから見捨てた存在に何を負うのかを問う。'],
      q: [['Why does the creature in Frankenstein turn to revenge, according to the novel?', 'Rejected by his creator and by everyone he meets, he is driven by loneliness and injustice rather than by evil from the start', ['Because he was programmed to destroy', 'Because he never learned to speak', 'Because Victor asked him to'], 'Rejection shapes the monster.'],
        ['A tech company releases a powerful new AI and then refuses responsibility when it causes harm. Which question from Frankenstein fits this case best?', 'What do creators owe to what they create?', ['How do volcanoes change the weather?', 'Who writes the best ghost story?', 'Why do students study medicine?'], 'An old question for new technology.']],
      qj: [['小説によれば、『フランケンシュタイン』の怪物が復讐に向かうのはなぜ？', '作り手にも、会う人みなにも拒まれ、はじめから悪いのでなく、孤独と不正に追いこまれたから', ['こわすようにしくまれていたから', '話すことを学ばなかったから', 'ヴィクターがそうたのんだから'], '拒まれることが怪物を作る。'],
        ['あるIT企業が強力な新しいAIを出し、害が出ると責任を拒みます。『フランケンシュタイン』のどの問いがいちばん合う？', '作り手は、作ったものに何を負うのか', ['火山は天気をどう変えるか', 'だれがいちばんの怪談を書くか', '学生はなぜ医学を学ぶか'], '新しい技術への古い問い。']],
      x: [['In her 1831 introduction, Mary Shelley describes the vision that began the novel: "I saw the pale student of unhallowed arts kneeling beside the thing he had put together," and says he "would rush away from his odious handiwork, horror-stricken." How does this first image match the finished novel?', 'The novel’s key moment is the same: Victor creates life and then runs from it in horror, abandoning his creation', ['The novel begins with a volcano eruption', 'In the novel Victor never sees the creature', 'The vision is about a ghost, not a creation'], 'A seed image grows into a novel.'],
        ['In Chapter XV the creature describes teaching himself to read with Paradise Lost, Plutarch’s Lives and The Sorrows of Werter. Why does Shelley give him these books?', 'Reading lets him think and feel deeply, and comparing himself with Adam and Satan in Paradise Lost sharpens his sense of being abandoned', ['To show that he cannot understand anything', 'Because they are cookbooks', 'To prove he was born educated'], 'Literature inside literature.']],
      xj: [['1831年の序で、メアリー・シェリーは小説を始めた幻を書いています。「けがれた術の青白い学生が、自分が組み立てたものの横にひざまずくのを見た」。そして彼は「おぞましい手わざから、おそれにうたれて逃げ出す」と言います。この最初の像は、できあがった小説とどう合う？', '小説のかなめの場面は同じ。ヴィクターは命を作り、おそれて逃げ、作ったものを見捨てる', ['小説は火山の噴火で始まる', '小説でヴィクターは怪物を見ない', '幻は作ったものでなく幽霊についてだ'], '1つの像が小説に育つ。'],
        ['第15章で、怪物は『失楽園』・プルタルコス『英雄伝』・『若きウェルテルの悩み』で、ひとりで読むことを覚えたと語ります。シェリーはなぜ彼にこれらの本をあたえるのか。', '読むことで深く考え感じられるようになり、『失楽園』のアダムやサタンと自分をくらべて、見捨てられたという思いが強まるから', ['何もわからないことを示すため', '料理の本だから', '生まれつき教養があると示すため'], '文学の中の文学。']],
      f: { tr: 'Write a 200-word letter from Victor Frankenstein’s creature to Victor, written the night after he first sees his reflection in a pool. Use what you know from the novel: his loneliness, his reading and his feelings toward his creator. Then write three sentences on whose side you are on and why, using one quotation from your reading.',
        trj: 'ヴィクター・フランケンシュタインの怪物が、池にうつった自分の姿をはじめて見た夜に、ヴィクターへ書く200語の手紙を書く。小説から知っていること（孤独、読んだ本、作り手への気持ち）を使う。そのうえで、あなたはどちらの側に立つか、なぜかを、読んだものからの引用を1つ使って3文で書く。',
        tm: 'Creator, tonight I saw my face in the still water, and I understood why the cottagers fled. You gave me eyes to see beauty and then made me ugly in it. I have read of Adam, who was made by a kind God and given a companion; I was made by you and given nothing. I learned words from listening at a wall and from books I found in the forest. I do not ask to be loved by everyone, only to be spoken to without screams. Why did you begin my life if you would not finish your duty? In my reading of the novel, I side partly with the creature, because, as he says, "I was benevolent and good; misery made me a fiend." Victor’s crime is not making life but abandoning it.',
        tmj: '作り手よ、今夜、静かな水に自分の顔を見て、小屋の人たちがなぜ逃げたかわかった。あなたは美しさを見る目をくれ、その中でわたしをみにくくした。わたしはアダムのことを読んだ。彼はやさしい神に作られ、連れをあたえられた。わたしはあなたに作られ、何もあたえられなかった。かべごしに聞いて、森で見つけた本で、ことばを学んだ。みなに愛されたいとは言わない。ただ、悲鳴なしに話しかけてほしい。義務をはたすつもりがないなら、なぜわたしの命を始めたのか。わたしは小説を読んで、一部は怪物の側に立つ。彼が言うように「わたしはやさしくよい者だった。みじめさがわたしを悪魔にした」からだ。ヴィクターの罪は命を作ったことでなく、見捨てたことだ。',
        refs: ['Mary Shelley, Frankenstein; or, The Modern Prometheus (1818; revised 1831), Introduction (1831) and Chapters V and XV', 'OpenStax, World History Volume 2, 6.3 Capitalism and the First Industrial Revolution'] },
      ...RD(src('Mary Shelley, Frankenstein (text of the revised 1831 edition, Routledge reprint 1891): the author’s Introduction, Chapter V (the creation) and Chapter XV (the creature’s reading)', 'メアリー・シェリー『フランケンシュタイン』（1831年改訂版の本文、ラウトレッジ社1891年の版）：作者の序、第5章（創造）、第15章（怪物の読書）（英語）', IA('frankensteinormo00shel_9'), 68,
          'In the Introduction, who was present, what did they talk about, and how did the idea come to Mary? In Chapter V, how does Victor react the moment the creature opens its eyes? In Chapter XV, what does the creature learn from his books?', '序で、だれがいて、何を話し、メアリーにどう考えがうかんだか。第5章で、怪物が目を開けた瞬間、ヴィクターはどう反応するか。第15章で、怪物は本から何を学ぶか。'),
        tb('wh2', '6.3', 'Capitalism and the First Industrial Revolution', '6-3-capitalism-and-the-first-industrial-revolution', 28, 'What new machines and sciences were changing Britain around 1800? Why might readers then be both excited and frightened by the power of science?', '1800年ごろのイギリスを変えていた新しい機械と科学は何か。当時の読み手が、科学の力にわくわくし、同時におそれたのはなぜか。'),
        qp('wh2', 6, CY, 15)),
      px: [['Which volcano erupted in 1815?', 'Mount Tambora in Indonesia.', 'Its ash cooled the planet.'],
        ['What was 1816 called in Europe?', 'The year without a summer.', 'Cold and stormy.'],
        ['Where was the group of writers staying?', 'Near Lake Geneva in Switzerland.', 'Byron, Percy Shelley and Mary Godwin.'],
        ['Who suggested the ghost story contest?', 'Lord Byron.', 'Each would write one.'],
        ['What conversation helped spark Mary’s idea?', 'Whether electricity might bring the dead to life.', 'Then came her vision.'],
        ['When was Frankenstein published?', 'In 1818.', 'Mary was about twenty.']],
      pxj: [['1815年に噴火したのはどの火山か。', 'インドネシアのタンボラ山。', 'その灰が地球を冷やした。'],
        ['1816年はヨーロッパで何とよばれたか。', '夏のない年。', '寒く、嵐が多かった。'],
        ['作家たちはどこにとまっていたか。', 'スイスのジュネーブ湖のほとり。', 'バイロン、パーシー・シェリー、メアリー・ゴドウィン。'],
        ['怪談のくらべっこを言い出したのはだれか。', 'バイロン卿。', 'ひとりずつ書く。'],
        ['メアリーの考えのきっかけになった話は何か。', '電気で死者が生きかえるかもしれないか。', 'そのあと幻が来た。'],
        ['『フランケンシュタイン』はいつ出版されたか。', '1818年。', 'メアリーは20歳くらい。']]
    },
    llt10: {
      w: ['The Grimms were language scholars who wanted to preserve the tales ordinary people told before they were lost.',
        'Across later editions, Wilhelm made the tales gentler for families, for example turning Snow White’s mother into a stepmother.',
        'Cinderella exists in hundreds of versions because each community retells and reshapes folk tales for its own needs.'],
      wj: ['グリム兄弟は、ふつうの人が語る話が失われる前に残したかった、ことばの学者だった。',
        'その後の版でヴィルヘルムは話を家族向けにやわらげた。たとえば白雪姫の母を継母に変えた。',
        'シンデレラには何百もの版がある。どの共同体も、自分たちに合わせて昔話を語り直し、作り直すからだ。'],
      q: [['Why did Wilhelm Grimm change Snow White’s cruel mother into a stepmother in later editions?', 'A cruel stepmother was easier for family readers to accept than a cruel birth mother, so the change made the book more suitable for children', ['Because the first edition had no mother at all', 'Because a law required it', 'Because the brothers forgot the original'], 'Editing for an audience.'],
        ['Your class finds five Cinderella stories from different countries: some have a fairy godmother, some a magic fish, some a dead mother’s tree. Which conclusion best follows from this lecture?', 'Folk tales keep a shared core but change details to fit each culture', ['Only one version can be the real Cinderella', 'The five countries copied one book', 'Folk tales never change'], 'Core and variation.']],
      qj: [['ヴィルヘルム・グリムが、のちの版で白雪姫の残酷な母を継母に変えたのはなぜ？', '残酷な継母のほうが、残酷な生みの母より家族の読み手に受け入れやすかったので、子ども向けにふさわしくなったから', ['初版には母がいなかったから', '法律がそれを求めたから', '兄弟がもとの話を忘れたから'], '読み手に合わせた編集。'],
        ['あなたのクラスが、いろいろな国のシンデレラの話を5つ見つけます。妖精が出るもの、魔法の魚が出るもの、亡き母の木が出るものがあります。この講からいちばん言える結論は？', '昔話は、共通の芯を保ちながら、細かいところをそれぞれの文化に合わせて変える', ['本物のシンデレラは1つの版だけ', '5つの国は1冊の本を写した', '昔話はけっして変わらない'], '芯と変化。']],
      x: [['In the Grimms’ "Aschenputtel," there is no fairy godmother: the girl plants a branch on her mother’s grave, and a tree and birds give her dresses; at the end, birds peck out the stepsisters’ eyes. In Perrault’s "Cinderilla" (1697), a fairy godmother helps, and Cinderella forgives her sisters. What does the comparison show?', 'Each teller shaped the tale for an audience and values: Perrault’s courtly, polite version versus the Grimms’ older, harsher folk version', ['Perrault and the Grimms told the same version', 'The Grimms invented Cinderella', 'Perrault’s version has no glass slipper'], 'Compare versions to see choices.'],
        ['In his 1893 introduction to Marian Roalfe Cox’s 345 Cinderella variants, Andrew Lang mentions a lost shoe "as in Rhodopis, in Herodotus." The sandal story of Rhodopis is actually told by the later geographer Strabo; Herodotus mentions Rhodopis but not the sandal. What is the lesson?', 'Even expert introductions can misattribute sources, so a key claim should be checked in the original texts', ['Herodotus wrote every Greek story', 'Strabo copied Lang', 'Sources never need checking'], 'Check where a story really comes from.']],
      xj: [['グリムの「灰かぶり」には妖精が出てきません。娘は母の墓に枝を植え、木と鳥がドレスをくれます。最後に鳥が姉たちの目をつつき出します。ペローの「サンドリヨン」（1697年）では妖精が助け、シンデレラは姉たちを許します。このくらべは何を示す？', '語り手それぞれが、聞き手と価値観に合わせて話を形づくった。ペローの宮廷風でていねいな版と、グリムの古くきびしい民話の版', ['ペローとグリムは同じ版を語った', 'グリムがシンデレラを作った', 'ペローの版にはガラスのくつがない'], '版をくらべて選択を見る。'],
        ['マリアン・ロールフ・コックスの『シンデレラの345の類話』（1893年）の序で、アンドルー・ラングは、なくしたくつについて「ヘロドトスのロドピスのように」と書きます。ロドピスのサンダルの話を伝えるのは、じっさいはのちの地理学者ストラボンで、ヘロドトスはロドピスにふれるがサンダルにはふれません。教訓は？', '専門家の序でも出典をまちがえることがあるので、大事な主張はもとの文で確かめるべきだ', ['ヘロドトスがすべてのギリシャの話を書いた', 'ストラボンがラングを写した', '出典を確かめる必要はない'], '話がほんとうにどこから来たかを確かめる。']],
      f: { tr: 'Collect one folk tale version of Cinderella or a similar story from your own culture (for example, Kongjwi and Patjwi in Korea) and compare it with the Grimms’ and Perrault’s versions in a table with five rows: the helper, the test or sign of identity, the role of the family, the ending for the cruel characters, and the main value taught. Then write four sentences on what your culture’s version emphasizes and why.',
        trj: '自分の文化のシンデレラや似た話を1つ集め（韓国のコンジ・パッジなど）、グリムとペローの版と、5行の表でくらべる：助け手、正体を示す試しやしるし、家族の役割、残酷な人物の結末、教える大事な価値。そのうえで、あなたの文化の版が何を強調し、なぜかを4文で書く。',
        tm: 'I compared the Korean tale Kongjwi and Patjwi with the Grimms and Perrault. The helpers differ: Kongjwi is helped by a toad, sparrows and an ox from heaven, while the Grimms use a tree on the mother’s grave and Perrault a fairy godmother. All three use a lost shoe to find the heroine, but in the Korean tale it is a straw or embroidered shoe found by a local official. Kongjwi’s stepmother and stepsister are punished severely, like the Grimms’ stepsisters, while Perrault’s heroine forgives. The Korean version stresses patient hard work and help from nature in return for kindness, which fits a farming society that valued diligence and harmony with animals.',
        tmj: '韓国の「コンジ・パッジ」をグリムとペローとくらべた。助け手がちがう。コンジはヒキガエル・スズメ・天からの牛に助けられ、グリムは母の墓の木、ペローは妖精を使う。3つとも、なくしたくつでヒロインを見つけるが、韓国の話では、地元の役人が見つけるわらぞうりやししゅうのくつだ。コンジの継母と義妹は、グリムの姉たちのようにきびしく罰せられ、ペローのヒロインは許す。韓国の版は、がまん強いはたらきと、やさしさへのお返しとしての自然の助けを強調する。勤勉と動物との調和を大事にした農業の社会に合う。',
        refs: ['Jacob and Wilhelm Grimm, Household Tales, tr. Margaret Hunt (1884), "Cinderella" and "Little Snow-white"', 'Charles Perrault, "Cinderilla; or, The Little Glass Slipper" (1697)', 'Marian Roalfe Cox, Cinderella: Three Hundred and Forty-five Variants (1893), Introduction by Andrew Lang', 'OpenStax, World History Volume 2, 7.4'] },
      ...RD(src('Jacob and Wilhelm Grimm, Household Tales, tr. Margaret Hunt (1884): No. 21 "Cinderella (Aschenputtel)" and No. 53 "Little Snow-white"', 'グリム兄弟『家庭のための昔話』（マーガレット・ハント訳、1884年）：21番「灰かぶり」と53番「白雪姫」（英語）', GB(5314), 48,
          'Who helps Cinderella, and how? What happens to the stepsisters? In "Little Snow-white," who tries to kill her, and how many times? Mark three moments that feel darker than modern versions.', 'シンデレラをだれがどう助けるか。姉たちはどうなるか。「白雪姫」で、だれが何度、彼女を殺そうとするか。今の版より暗く感じる場面に3つ印をつける。'),
        src('Charles Perrault, "Cinderilla; or, The Little Glass Slipper," in The Fairy Tales of Charles Perrault (English edition)', 'シャルル・ペロー「サンドリヨン：小さなガラスのくつ」（ペロー童話集の英語版）（英語）', GB(29021), 11,
          'Find the fairy godmother, the pumpkin and the glass slipper. How does Cinderilla treat her sisters at the end? What "moral" does Perrault add?', '妖精・かぼちゃ・ガラスのくつを見つける。最後にサンドリヨンは姉たちをどうあつかうか。ペローはどんな「教訓」を足すか。'),
        src('Andrew Lang, Introduction to Marian Roalfe Cox, Cinderella: Three Hundred and Forty-five Variants (1893), first part', 'アンドルー・ラング「序」（マリアン・ロールフ・コックス『シンデレラ：345の類話』1893年）の前半（英語）', IA('cinderellathreeh00coxm'), 21,
          'Why was Lang at first "horrified" by Cox’s collection? Which elements does he think make up the Cinderella type? Check one of his claims about an ancient source.', 'ラングはなぜはじめコックスの集めたものに「ぞっとした」のか。シンデレラの型を作る要素は何だと考えるか。古い出典についての彼の主張を1つ確かめる。'),
        tb('wh2', '7.4', 'Nationalism, Liberalism, Conservatism, and the Political Order', '7-4-nationalism-liberalism-conservatism-and-the-political-order', 23, 'How did 19th-century nationalism value a people’s language and folk culture? Why would collecting folk tales matter to German nationalists like the Grimms?', '19世紀のナショナリズムは、民のことばと民の文化をどう重んじたか。グリムのようなドイツのナショナリストにとって、昔話を集めることはなぜ大事だったか。'),
        qp('wh2', 7, AR, 15)),
      px: [['When did the Grimms publish their first collection?', 'In 1812.', 'Jacob and Wilhelm Grimm.'],
        ['Why did they collect folk tales?', 'To save the stories of ordinary people.', 'They were scholars of language.'],
        ['How did the first edition surprise later readers?', 'The tales were often violent and strange.', 'Snow White’s own mother persecutes her.'],
        ['How did later editions change?', 'Wilhelm softened them for children and families.', 'The mother became a stepmother.'],
        ['Name one of the oldest written Cinderella versions.', 'The ninth-century Chinese tale of Ye Xian, who loses a golden shoe.', 'From China.'],
        ['Name a Korean Cinderella tale.', 'Kongjwi and Patjwi.', 'With a cruel stepmother and a lost shoe.']],
      pxj: [['グリム兄弟は最初の話集をいつ出したか。', '1812年。', 'ヤーコプとヴィルヘルム。'],
        ['なぜ昔話を集めたか。', 'ふつうの人の話を残すため。', 'ことばの学者だった。'],
        ['初版はのちの読み手をどうおどろかせたか。', '話がよく暴力的で奇妙だった。', '白雪姫を生みの母が追いつめる。'],
        ['のちの版はどう変わったか。', 'ヴィルヘルムが子どもと家族向けにやわらげた。', '母が継母になった。'],
        ['いちばん古い書かれたシンデレラの版を1つあげる。', '金のくつをなくす葉限（イエシエン）の、9世紀の中国の話。', '中国から。'],
        ['韓国のシンデレラの話をあげる。', 'コンジ・パッジ。', '残酷な継母となくしたくつ。']]
    },
    llt11: {
      w: ['A slide showed Chinese spectators calmly watching a fellow Chinese man about to be executed, and their numbness shocked him.',
        'In "A Madman’s Diary" the narrator comes to believe that everyone around him, even his family, wants to eat him.',
        'Writing in plain spoken Chinese instead of classical Chinese made literature readable to far more people.'],
      wj: ['スライドには、処刑されそうな同じ中国人を平然とながめる中国人の見物人がうつっていて、その無感覚さに彼は衝撃を受けた。',
        '「狂人日記」の語り手は、家族をふくめてまわりのみんなが自分を食べようとしていると信じるようになる。',
        '古典の文語でなく、話しことばの中国語で書いたので、ずっと多くの人が文学を読めるようになった。'],
      q: [['Why did Lu Xun believe literature could do more for China than medicine?', 'He thought a people whose spirit was asleep could not be saved by healthy bodies alone, and stories could change how people think and feel', ['Because medicine was not taught in China', 'Because he wanted to become rich', 'Because literature cures illness directly'], 'Healing the mind.'],
        ['A writer today chooses to publish a story in the everyday language people use online rather than in formal academic style. Which choice by Lu Xun is most similar?', 'Writing "A Madman’s Diary" in everyday spoken Chinese instead of classical Chinese', ['Studying medicine in Japan', 'Using a pen name', 'Watching a slide in class'], 'Language that reaches readers.']],
      qj: [['魯迅が、中国のために、文学は医学より多くのことができると信じたのはなぜ？', '心がねむっている民は、健康な体だけでは救えず、物語なら人の考え方や感じ方を変えられると考えたから', ['中国で医学が教えられていなかったから', '金持ちになりたかったから', '文学が病気を直接治すから'], '心をいやす。'],
        ['今のある書き手は、かたい学問の書き方でなく、人がネットで使うふだんのことばで話を出すことにしました。魯迅のどの選択にいちばん似ている？', '「狂人日記」を、古典の文語でなく、ふだんの話しことばの中国語で書いたこと', ['日本で医学を学んだこと', 'ペンネームを使ったこと', '授業でスライドを見たこと'], '読み手にとどくことば。']],
      x: [['In the preface to Call to Arms (1922), Lu Xun describes an "iron house" with no windows, full of people sleeping who will soon suffocate. A friend argues that if a few wake up, there is still hope of breaking it. How does this image explain why he wrote fiction?', 'He hoped his stories would wake some readers, even though he was unsure whether waking them would help', ['He wanted readers to stay asleep', 'He was describing a real house he owned', 'He thought writing could never change anything'], 'Writing as an alarm.'],
        ['The narrator of "A Madman’s Diary" reads old books full of words about virtue and finds "eat people" written between the lines. What is Lu Xun suggesting through this "mad" reading?', 'That traditional values could hide cruelty, so a reader must look beneath respectable words', ['That old books are full of recipes', 'That the narrator is simply ill and nothing more', 'That virtue is always real'], 'Madness as a lens.']],
      xj: [['『吶喊』の自序（1922年）で、魯迅は、窓のない「鉄の部屋」に人びとがねむっていて、やがて息がつまって死ぬと書きます。友人は、何人かが目ざめれば、部屋をこわす望みはまだあると言います。この像は、彼がなぜ小説を書いたかをどう説明する？', '目ざめさせることが役に立つか確信はなくても、物語で何人かの読み手を目ざめさせたいと望んだ', ['読み手にねむっていてほしかった', '自分の持つ本物の家をえがいた', '書くことは何も変えられないと考えた'], '目ざましとしての書きもの。'],
        ['「狂人日記」の語り手は、徳についてのことばにあふれた古い本を読み、行間に「人を食う」と書かれているのを見つけます。この「くるった」読み方で、魯迅は何を示しているのか。', '伝統の価値がむごさをかくしうるので、読み手はりっぱなことばの下を見なければならない', ['古い本は料理法でいっぱいだ', '語り手はただ病気で、それ以上の意味はない', '徳はいつも本物だ'], '狂気をレンズにして。']],
      f: { tr: 'Write a short "diary of a madman" entry (about 200 words) set in your own world today: a narrator notices something everyone accepts as normal and begins to see it as strange or cruel (for example, endless competition, online cruelty or never resting). Then write three sentences on what your narrator sees that others do not, and why using a "mad" narrator helps.',
        trj: '今の自分の世界を舞台に、短い「狂人日記」を1日ぶん書く（約200語）。語り手は、みんなが当たり前と受け入れていることに気づき、それを奇妙でむごいものとして見はじめる（終わりのない競争、ネットのいじめ、休まないことなど）。そのうえで、語り手にはほかの人に見えない何が見えるのか、「くるった」語り手を使うとなぜよいのかを3文で書く。',
        tm: 'Day 7. Today I noticed that everyone in the subway was staring at a small bright window in their hands, and none of them looked up when an old man dropped his bag. At school, the teacher praised a student for studying until 3 a.m., and the whole class clapped. I looked through my notebooks from elementary school and found, between the lines of every report card, the same words: "not yet enough." My mother says I am tired and should sleep, but I am afraid that if I sleep I will wake up clapping too. My narrator sees that people are trained to admire exhaustion and ignore each other, which most people treat as normal. A "mad" narrator helps because readers can dismiss him at first and then slowly realize he may be the only one seeing clearly, as in Lu Xun’s story.',
        tmj: '7日め。今日、地下鉄でみんなが手の中の小さな明るい窓を見つめ、おじいさんがかばんを落としてもだれも顔を上げないことに気づいた。学校では先生が、朝3時まで勉強した生徒をほめ、クラスじゅうが拍手した。小学校のノートを見返すと、どの通知表の行間にも同じことばがあった。「まだ足りない」。母はつかれているのだから寝なさいと言うが、寝たら自分も拍手しながら目をさますのではないかとこわい。わたしの語り手には、人がつかれ果てることをほめ、たがいを無視するようしつけられていることが見える。多くの人はそれを当たり前とする。「くるった」語り手がよいのは、読み手がはじめ彼を相手にせず、やがて彼だけがはっきり見ているのかもしれないと気づくからだ。魯迅の話のように。',
        refs: ['Lu Xun, Call to Arms (吶喊, 1923): Preface (自序, 1922) and "A Madman’s Diary" (狂人日記, 1918)', 'Lu Xun, "Mr. Fujino" (藤野先生, 1926), in Dawn Blossoms Plucked at Dusk (朝花夕拾)', 'OpenStax, World History Volume 2, 9.2 and 9.4'] },
      ...RD(src('Lu Xun, Call to Arms (吶喊): the Preface (自序) and "A Madman’s Diary" (狂人日記), Chinese original; reading with a translation tool is fine', '魯迅『吶喊』：自序と「狂人日記」（中国語の原文。翻訳ツールを使って読んでよい）', GB(27166), 40,
          'In the preface, find the slide scene and the "iron house." Why did Lu Xun leave medicine? In the diary, list three things that make the narrator suspicious, and find the "eat people" passage.', '自序で、スライドの場面と「鉄の部屋」を見つける。魯迅はなぜ医学をやめたか。日記で、語り手をうたがわせる3つのことを書き出し、「人を食う」の箇所を見つける。'),
        src('Lu Xun, "Mr. Fujino" (藤野先生, 1926), from Dawn Blossoms Plucked at Dusk (朝花夕拾), Chinese original; reading with a translation tool is fine', '魯迅「藤野先生」（1926年）『朝花夕拾』より（中国語の原文。翻訳ツールを使って読んでよい）', GB(25271), 20,
          'How did Professor Fujino help Lu Xun in Sendai? How does this account of the slide compare with the one in the preface? Why might a writer tell the same memory twice?', '藤野先生は仙台で魯迅をどう助けたか。ここでのスライドの話は、自序のものとどうくらべられるか。書き手が同じ思い出を2度語るのはなぜか。'),
        tb('wh2', '9.2', 'Motives and Means of Imperialism', '9-2-motives-and-means-of-imperialism', 18, 'What drove imperial powers in the late 1800s? How was China affected?', '1800年代おわりの帝国の力を動かしたものは何か。中国はどんな影響を受けたか。'),
        tb('wh2', '9.4', 'Exploitation and Resistance', '9-4-exploitation-and-resistance', 23, 'How did people in colonized and semi-colonized lands resist? Connect one example to Lu Xun’s idea of "waking" people.', '植民地や半植民地の人びとは、どう抵抗したか。例を1つ、人を「目ざめさせる」という魯迅の考えとつなげる。'),
        qp('wh2', 9, CY, 15)),
      px: [['When and where did Zhou Shuren go to study medicine?', 'In 1904, to Sendai, Japan.', 'Later known as Lu Xun.'],
        ['What did the slide show?', 'A Chinese man about to be executed as a spy, with Chinese onlookers watching without emotion.', 'From the Russo-Japanese War.'],
        ['What did he decide?', 'That a healthy body was useless if the spirit was asleep, and literature could wake people.', 'He left medicine.'],
        ['When was "A Madman’s Diary" published?', 'In 1918.', 'Under the name Lu Xun.'],
        ['What did the narrator find between the lines of old books?', 'The words "eat people."', 'Under words about virtue.'],
        ['Why is Lu Xun called the father of modern Chinese literature?', 'He wrote major stories in everyday spoken Chinese and used fiction to criticize society.', 'Not classical Chinese.']],
      pxj: [['周樹人はいつ、どこへ医学を学びに行ったか。', '1904年、日本の仙台へ。', 'のちの魯迅。'],
        ['スライドには何がうつっていたか。', 'スパイとして処刑されそうな中国人と、それを無表情に見る中国人の見物人。', '日露戦争のもの。'],
        ['彼は何を決めたか。', '心がねむっていれば健康な体は役に立たず、文学が人を目ざめさせられる。', '医学をやめた。'],
        ['「狂人日記」はいつ発表されたか。', '1918年。', '魯迅の名で。'],
        ['語り手は古い本の行間に何を見つけたか。', '「人を食う」ということば。', '徳についてのことばの下に。'],
        ['魯迅が現代中国文学の父とよばれるのはなぜか。', 'ふだんの話しことばの中国語で大事な小説を書き、小説で社会を批判したから。', '古典の文語ではない。']]
    },
    llt12: {
      w: ['Achebe found that famous European novels about Africa did not show the Africa he knew, so he wrote one from inside.',
        'After missionaries and colonial officials arrive, the village’s ways of life and Okonkwo’s place in it break apart.',
        'The proverb means that a story depends on who tells it: if only hunters tell it, the hunter is always the hero.'],
      wj: ['アチェベは、アフリカについての有名なヨーロッパの小説が、自分の知るアフリカをえがいていないと感じ、内側から1冊書いた。',
        '宣教師と植民地の役人が来ると、村の暮らし方と、そこでのオコンクォの居場所がくずれていく。',
        'ことわざは、物語はだれが語るかによるという意味だ。狩人だけが語れば、いつも狩人が英雄になる。'],
      q: [['Why does it matter that Things Fall Apart shows the Igbo village’s religion, laws, debates and proverbs before the British arrive?', 'It shows a full, complex society, so readers understand what was lost and do not see Africans as people without history', ['Because the village had no culture', 'Because Achebe wanted to praise colonial rule', 'Because proverbs are only decoration'], 'Showing a world from inside.'],
        ['A museum exhibit about a war shows only letters written by soldiers from one side. Using Achebe’s proverb, what should a visitor ask?', 'Whose voices are missing, and how would the story change if the other side or civilians told it?', ['How old is the museum building?', 'Which soldier had the best handwriting?', 'Why are letters written on paper?'], 'Ask who tells the story.']],
      qj: [['『崩れゆく絆』が、イギリス人が来る前のイボの村の宗教・法・話しあい・ことわざを見せるのはなぜ大事なのか。', '豊かで複雑な社会を示すので、読み手は何が失われたかがわかり、アフリカの人を歴史のない人びとと見ないから', ['村に文化がなかったから', 'アチェベが植民地の支配をほめたかったから', 'ことわざはただのかざりだから'], '内側から世界を見せる。'],
        ['ある戦争についての博物館の展示が、片方の側の兵士の手紙しか見せていません。アチェベのことわざを使うと、見る人は何を問うべき？', 'だれの声が欠けているか。もう一方の側や市民が語れば、物語はどう変わるか', ['博物館の建物は何年たっているか', 'どの兵士の字がいちばんきれいか', 'なぜ手紙は紙に書かれるのか'], 'だれが語るのかを問う。']],
      x: [['Joseph Conrad’s Heart of Darkness (1899) begins on the Thames, where the narrator says that this place "also" has been "one of the dark places of the earth" when the Romans came. Later the novel describes Africans mostly as shadows and noise. Achebe argued in a famous 1975 lecture that the novel denies Africans full humanity. Which response best shows careful reading?', 'Recognize both Conrad’s criticism of European greed and the way his Africans have no real voices, and ask what Achebe’s novel adds', ['Ignore Achebe because Conrad is a classic', 'Ignore Conrad because Achebe criticized him', 'Decide that novels have nothing to do with history'], 'Read classics critically.'],
        ['Olaudah Equiano’s Interesting Narrative (1789) describes his childhood in an Igbo village called Essaka before he was kidnapped into slavery. Some historians have found records suggesting he may have been born in South Carolina; others defend his account. How should a reader use the book?', 'As a powerful early African voice against slavery, while knowing that parts of his life story are debated by historians', ['As a novel with no connection to real events', 'As proof that slavery did not exist', 'As a book that should not be read because of the debate'], 'Value a source and know its debates.']],
      xj: [['ジョゼフ・コンラッドの『闇の奥』（1899年）は、テムズ川で始まり、語り手は、ローマ人が来たとき、ここ「もまた」「地上の暗い場所の1つ」だったと言います。のちに小説は、アフリカの人をほとんど影や物音としてえがきます。アチェベは1975年の有名な講演で、この小説はアフリカ人の十分な人間らしさを否定していると論じました。注意深い読み方をいちばんよく示す答えは？', 'コンラッドのヨーロッパの欲への批判と、彼のアフリカ人にほんとうの声がないことの両方をみとめ、アチェベの小説が何を足すかを問う', ['コンラッドは古典なのでアチェベを無視する', 'アチェベが批判したのでコンラッドを無視する', '小説は歴史と関係ないと決める'], '古典を批判的に読む。'],
        ['オラウダ・イクイアーノの『興味深い物語』（1789年）は、奴隷としてさらわれる前の、エッサカというイボの村での子ども時代をえがきます。彼はサウスカロライナ生まれかもしれないという記録を見つけた歴史家もいれば、彼の話を支持する歴史家もいます。読み手はこの本をどう使うべき？', '奴隷制に反対した、力強い初期のアフリカ人の声として。ただし、生い立ちの一部は歴史家のあいだで議論があると知ったうえで', ['実際のできごとと関係のない小説として', '奴隷制がなかった証拠として', '議論があるので読むべきでない本として'], '資料の価値と議論の両方を知る。']],
      f: { tr: 'Choose a story about your own community (your town, school, family background or country) that is usually told by outsiders, such as tourists, news media or textbooks from another country. Write a 200-word scene from the inside, showing everyday life, values and a disagreement among the people themselves. Then write three sentences on what outsiders usually miss and why the inside view matters.',
        trj: '自分の共同体（町、学校、家族の背景、国）について、ふだん外の人（観光客、ニュース、ほかの国の教科書など）が語る話を1つ選ぶ。ふだんの暮らし、大事にしていること、その人たち自身のあいだの意見のちがいを見せる場面を、内側から200語で書く。そのうえで、外の人がふつう見落とすものと、内側からの見方がなぜ大事かを3文で書く。',
        tm: 'Tourists usually describe my grandmother’s fishing village as "quiet" and "untouched," as if nothing happens there. In my scene, it is 5 a.m. and the women of the village are arguing on the dock about whether to sell their catch to a new online buyer or keep the old market that has supported the village for decades. My grandmother defends the old market because it keeps the young people’s cousins employed; her friend says the online buyer pays more and their grandchildren need tuition. Both quote the same proverb about the sea, each with a different meaning. Outsiders miss that the village is full of debate, plans and changing values, not frozen in time; the inside view shows people as makers of their own history, which is exactly what Achebe wanted for the Igbo village.',
        tmj: '観光客はふつう、祖母の漁村を、何も起きないかのように「静か」で「手つかず」と言う。わたしの場面では朝5時、村の女性たちが船着き場で、とれた魚を新しいネットの買い手に売るか、何十年も村を支えた古い市場をつづけるかを言い合っている。祖母は、若い人のいとこたちの仕事を守るからと古い市場を守り、友だちは、ネットの買い手のほうが高く買い、孫たちに学費が要ると言う。2人とも海についての同じことわざを、それぞれちがう意味で引く。外の人は、村が時間の止まった場所でなく、議論と計画と変わる価値観にあふれていることを見落とす。内側の見方は、人びとを自分の歴史の作り手として見せる。アチェベがイボの村のために望んだのはまさにそれだ。',
        refs: ['Chinua Achebe, Things Fall Apart (1958)', 'Chinua Achebe, "An Image of Africa" (lecture 1975)', 'Joseph Conrad, Heart of Darkness (1899), Part I', 'The Interesting Narrative of the Life of Olaudah Equiano (1789), Chapter I', 'OpenStax, World History Volume 2, 9.3'] },
      ...RD(src('Joseph Conrad, Heart of Darkness (1899), Part I, opening on the Thames to Marlow’s visit to the company office in Europe', 'ジョゼフ・コンラッド『闇の奥』（1899年）第1部、テムズ川の始まりから、マーロウがヨーロッパの会社をたずねるところまで（英語）', GB(219), 32,
          'Who tells the story, and to whom? What does Marlow say about the Romans and Britain? How are Africans described in this part, and whose voices do we hear? Note words that reflect the racism of the time.', 'だれが、だれに話を語るか。マーロウはローマ人とイギリスについて何と言うか。この部分でアフリカの人はどうえがかれ、だれの声が聞こえるか。当時の人種差別を映すことばに印をつける。'),
        src('The Interesting Narrative of the Life of Olaudah Equiano (1789), Chapter I', '『オラウダ・イクイアーノの興味深い生涯の物語』（1789年）第1章（英語）', GB(15399), 52,
          'How does Equiano describe the laws, religion, music and daily life of his village? Why would this description matter to British readers in 1789? Compare it with how Conrad describes Africa.', 'イクイアーノは村の法・宗教・音楽・暮らしをどうえがくか。1789年のイギリスの読み手にとって、この描写はなぜ大事だったか。コンラッドのアフリカの描き方とくらべる。'),
        tb('wh2', '9.3', 'Colonial Empires', '9-3-colonial-empires', 46, 'How was Africa divided among European powers, and how did colonial rule work in practice? Find one detail that helps you understand the world of Things Fall Apart.', 'アフリカはヨーロッパの国ぐにのあいだでどう分けられ、植民地の支配は実際にどうはたらいたか。『崩れゆく絆』の世界をわかる助けになる細かいところを1つ見つける。')),
      px: [['How did many famous European novels set in Africa show Africans?', 'As people without history, culture or real voices.', 'Achebe felt they were wrong.'],
        ['When was Things Fall Apart published?', 'In 1958.', 'Achebe’s first novel.'],
        ['Where and when is it set?', 'In an Igbo village in the late 1800s.', 'In what is now Nigeria.'],
        ['What does Okonkwo fear?', 'Looking weak.', 'A proud, hard-working man.'],
        ['What happens after missionaries and officials arrive?', 'The community slowly breaks apart.', 'Hence the title.'],
        ['Complete the proverb: "Until the lions have their own historians…"', '"…the stories of the hunt will praise the hunter."', 'A story depends on who tells it.']],
      pxj: [['アフリカを舞台にした有名なヨーロッパの小説の多くは、アフリカの人をどう見せたか。', '歴史も文化もほんとうの声もない人びととして。', 'アチェベはまちがっていると感じた。'],
        ['『崩れゆく絆』はいつ出版されたか。', '1958年。', 'アチェベの最初の小説。'],
        ['舞台はどこで、いつか。', '1800年代おわりのイボの村。', '今のナイジェリア。'],
        ['オコンクォは何をおそれるか。', '弱く見えること。', 'ほこり高く、よくはたらく男。'],
        ['宣教師と役人が来たあと、何が起きるか。', '共同体が少しずつくずれていく。', 'だから題がある。'],
        ['ことわざを完成させる：「ライオンが自分たちの歴史家をもつまでは…」', '「…狩りの物語は狩人をたたえるだろう」。', '物語はだれが語るかによる。']]
    },
    llt13: {
      w: ['Gregor’s first worry is not his body but missing his train and losing his job, which shows how work has taken over his life.',
        'As Gregor can no longer earn money, his family’s shock turns to shame and then to seeing him as a burden.',
        'Brod refused Kafka’s request to burn his manuscripts and published them, so we can read Kafka today.'],
      wj: ['グレゴールが最初に心配するのは体でなく、列車にのりおくれて仕事を失うことで、仕事が人生を乗っとっていることを示す。',
        'グレゴールがもうお金をかせげなくなると、家族のおどろきははじらいに、そして彼を重荷と見ることに変わる。',
        'ブロートはカフカの原稿を焼いてほしいというたのみを断って出版したので、今わたしたちはカフカを読める。'],
      q: [['Why is it so unsettling that almost no one in The Metamorphosis asks why Gregor changed?', 'Treating the impossible as ordinary shifts attention to how people react, especially to how the family values him only for his work', ['Because the cause is explained on the first page', 'Because Kafka forgot to explain it', 'Because insects are common in Prague'], 'The strange made normal.'],
        ['After an accident, a worker who supported his family can no longer work, and slowly his relatives stop visiting and talk about him as a problem. Which reading of The Metamorphosis does this situation fit best?', 'A story about how families may treat someone who can no longer earn money', ['A story about real insects in Europe', 'A story about a successful business trip', 'A story with a happy ending for everyone'], 'One of many readings.']],
      qj: [['『変身』で、グレゴールがなぜ変わったのかをほとんどだれも問わないのが、こんなに落ちつかないのはなぜ？', 'ありえないことをふつうにあつかうと、人の反応、とくに家族が彼を仕事でしか見ていないことに目が向くから', ['原因が最初のページで説明されるから', 'カフカが説明するのを忘れたから', 'プラハでは虫がよくいるから'], '奇妙なことがふつうになる。'],
        ['家族を支えていた働き手が事故でもうはたらけなくなり、親せきは少しずつ来なくなって、彼を問題として話すようになります。『変身』のどの読み方にいちばん合う？', 'もうお金をかせげない人を家族がどうあつかうかについての話', ['ヨーロッパの本物の虫の話', '成功した出張の話', 'みんなが幸せになる話'], 'たくさんの読み方の1つ。']],
      x: [['When The Metamorphosis was first printed in 1915, Kafka wrote to his publisher that the insect itself must not be drawn on the cover. Why might he have wanted this?', 'Leaving the creature undescribed keeps readers focused on Gregor’s feelings and his family’s reactions, and lets each reader imagine it', ['He could not afford an illustrator', 'He wanted the book to have no cover', 'He thought insects were too beautiful to draw'], 'What is not shown matters.'],
        ['In David Wyllie’s translation, Gregor wakes to find he has become "a horrible vermin," while other translations say "a monstrous insect" or "a gigantic insect." Why do such choices matter?', 'The original German word suggests an unclean, unwanted creature, so each translation changes how disgusting or pitiable Gregor seems', ['They do not matter; all words mean exactly the same', 'Translators should always use the shortest word', 'Kafka wrote the story in English'], 'Translation shapes feeling.']],
      xj: [['『変身』が1915年にはじめて印刷されたとき、カフカは出版社に、虫そのものを表紙にかいてはならないと手紙を書きました。なぜそう望んだのだろうか。', '生き物をえがかないままにすると、読み手はグレゴールの気持ちと家族の反応に目を向け、それぞれが想像できるから', ['絵かきをやとうお金がなかった', '本に表紙をつけたくなかった', '虫は美しすぎてかけないと思った'], '見せないものが大事。'],
        ['デイヴィッド・ワイリーの訳では、グレゴールは目ざめると「おぞましい害虫」になっていて、ほかの訳では「怪物のような虫」や「巨大な虫」となっています。このような選択が大事なのはなぜ？', 'もとのドイツ語は、けがれた、のぞまれない生き物を思わせるので、訳ごとに、グレゴールがどれほどいやらしく、あるいはあわれに見えるかが変わる', ['大事でない。どのことばもまったく同じ意味', '訳者はいつもいちばん短い語を使うべき', 'カフカは英語で書いた'], '訳が気持ちを形づくる。']],
      f: { tr: 'Write a 200-word scene in Kafka’s style: an impossible change happens to an ordinary person (for example, they wake up invisible or speaking only in numbers), but everyone, including the character, reacts as if it were a practical problem. Then write three sentences on what your scene shows about work, family or society, and why the calm tone makes it stronger.',
        trj: 'カフカ風の200語の場面を書く。ふつうの人にありえない変化が起きる（目ざめると見えなくなっている、数字でしか話せないなど）が、本人をふくめみんなが、それを実務の問題のように反応する。そのうえで、あなたの場面が仕事・家族・社会について何を示すか、落ちついた調子がなぜそれを強くするかを3文で書く。',
        tm: 'One morning, Jiwoo woke to find that she had become completely transparent. Her first thought was whether her face would still be recognized by the office security gate. Her mother, seeing an empty chair talking, said only, "Then at least eat quickly, you’ll be late." On the bus, people sat on her lap without apology. At work, her manager praised her because, without a face, she could no longer look tired in meetings, and he gave her a second project. By evening she was relieved that the change had not affected her productivity. My scene shows a society where people are valued only for output, so even disappearing is treated as a scheduling problem; the calm tone makes this stronger because no one, not even Jiwoo, notices how terrible it is.',
        tmj: 'ある朝、ジウは目ざめると、すっかりすきとおっていた。最初に考えたのは、会社の入口のゲートがまだ顔を見分けてくれるかだった。母は、からのいすがしゃべるのを見て「なら早く食べなさい、おくれるわよ」とだけ言った。バスでは、人があやまりもせずに彼女のひざにすわった。会社では、顔がないので会議でつかれて見えなくなったと課長がほめ、2つめの仕事をあたえた。夜には、変化が仕事の成果に影響しなかったことにほっとした。わたしの場面は、人が成果でしか評価されない社会を示す。だから消えることさえ予定の問題としてあつかわれる。落ちついた調子がそれを強くするのは、ジウ本人さえ、それがどれほどおそろしいかに気づかないからだ。',
        refs: ['Franz Kafka, Metamorphosis (Die Verwandlung, 1915), tr. David Wyllie, Part I', 'Max Brod, Franz Kafka: A Biography (1937)', 'OpenStax, World History Volume 2, 10.2 Life in the Industrial City'] },
      ...RD(src('Franz Kafka, Metamorphosis, tr. David Wyllie, Part I', 'フランツ・カフカ『変身』（デイヴィッド・ワイリー訳）第1部（英語）', GB(5200), 55,
          'List what Gregor thinks about in the first pages, in order. How do his mother, father, sister and the chief clerk each react? What does the ending of Part I show about his father?', '最初の数ページでグレゴールが考えることを順に書き出す。母・父・妹・支配人はそれぞれどう反応するか。第1部のおわりは、父について何を示すか。'),
        tb('wh2', '10.2', 'Life in the Industrial City', '10-2-life-in-the-industrial-city', 32, 'What was work and city life like for clerks and workers around 1900? Which details help you understand Gregor’s job as a traveling salesman?', '1900年ごろ、事務員や働き手にとって、仕事と町の暮らしはどんなものだったか。グレゴールの外回りの販売員の仕事をわかる助けになる細かいところはどれか。'),
        tb('wg', '4.3', 'Glance at Genre: Conflict, Detail, and Revelation', '4-3-glance-at-genre-conflict-detail-and-revelation', 11, 'What roles do conflict, detail and revelation play in a narrative? Find one example of each in Part I of The Metamorphosis.', '物語で、対立・細部・気づきはどんな役割をはたすか。『変身』第1部からそれぞれの例を1つ見つける。'),
        qp('wh2', 10, CY, 15)),
      px: [['When was The Metamorphosis published?', 'In 1915.', 'Franz Kafka.'],
        ['What is Gregor Samsa’s job?', 'A traveling salesman.', 'He supports his parents and sister.'],
        ['What does he find when he wakes up?', 'He has turned into a huge insect.', 'A famous first line.'],
        ['What does he worry about first?', 'Being late for work.', 'Not his body.'],
        ['Where did Kafka work?', 'In an insurance office in Prague.', 'He wrote in his spare time.'],
        ['What does "Kafkaesque" mean?', 'Absurd, cold and trapping, like situations in Kafka’s stories.', 'A word from his name.']],
      pxj: [['『変身』はいつ出版されたか。', '1915年。', 'フランツ・カフカ。'],
        ['グレゴール・ザムザの仕事は何か。', '外回りの販売員。', '両親と妹を支えている。'],
        ['目ざめると何に気づくか。', '大きな虫になっている。', '有名な最初の一文。'],
        ['最初に何を心配するか。', '仕事におくれること。', '体ではない。'],
        ['カフカはどこではたらいていたか。', 'プラハの保険の事務所。', 'あいた時間に書いた。'],
        ['「カフカ的」とはどういう意味か。', 'カフカの話の場面のように、ばかげていて、冷たく、とじこめられるような。', '彼の名から来たことば。']]
    },
    llt14: {
      w: ['After crashing in the Sahara in 1935, Saint-Exupéry and his navigator nearly died of thirst before a camel traveler rescued them.',
        'The fox teaches the prince that what matters most, like love and friendship, cannot be seen with the eyes.',
        'The book makes adults remember what they once knew as children, such as care, wonder and the value of one rose.'],
      wj: ['1935年にサハラで墜落したあと、サン＝テグジュペリと航法士はのどのかわきで死にかけ、ラクダの旅人に救われた。',
        'キツネは王子に、愛や友情のように、いちばん大事なものは目では見えないと教える。',
        'この本は大人に、思いやり・ふしぎに思う心・1本のバラの大切さなど、子どものころ知っていたことを思い出させる。'],
      q: [['Why can a story written in simple words for children carry deep meaning for adults?', 'Simple images like a rose, a fox or a tiny planet can hold big ideas about love, loss and what matters, which adults recognize from experience', ['Because adults cannot read difficult books', 'Because children’s books are always secretly about war', 'Because simple words have no meaning'], 'Simplicity can hold depth.'],
        ['A businessman in a story counts the stars and writes the numbers on paper because he believes owning them makes him important. Which kind of adult behavior is this satirizing?', 'Treating ownership and numbers as more important than wonder or care', ['Studying astronomy carefully', 'Saving money for a family', 'Being kind to strangers'], 'Satire in a children’s story.']],
      qj: [['子ども向けにやさしいことばで書かれた話が、大人に深い意味をもつことがあるのはなぜ？', 'バラ・キツネ・小さな星のような簡単な像が、愛・失うこと・大事なものについての大きな考えをもち、大人は経験からそれに気づくから', ['大人はむずかしい本を読めないから', '子どもの本はいつもひそかに戦争の話だから', 'やさしいことばには意味がないから'], '簡単さが深さをもつ。'],
        ['ある話で、実業家が星をかぞえ、数を紙に書きます。星を持てば自分がえらくなると信じているからです。これはどんな大人のふるまいを風刺している？', 'ふしぎに思う心や思いやりより、持つことと数を大事にすること', ['天文学をていねいに学ぶこと', '家族のためにお金をためること', '知らない人にやさしくすること'], '子どもの話の中の風刺。']],
      x: [['In Oscar Wilde’s "The Happy Prince" (1888), a statue gives away its jewels and gold leaf to the poor with the help of a swallow, until both "die"; the town leaders melt the statue down, but God calls its leaden heart and the dead bird "the two most precious things in the city." How is this story similar to The Little Prince?', 'Both use a children’s fairy-tale form to criticize adult values and to suggest that love and sacrifice are worth more than wealth and appearance', ['Both are about pilots in the desert', 'Both praise the town leaders', 'Neither has any meaning for adults'], 'A tradition of fairy tales for adults.'],
        ['In Hans Christian Andersen’s "The Emperor’s New Clothes," only "a little child" says aloud, "But the Emperor has nothing at all on!" Why do these stories often give the truth to a child?', 'A child has not yet learned to hide the truth to protect status, so the child can say what adults see but will not admit', ['Children are always wiser than adults about everything', 'Andersen disliked adults', 'Adults cannot see clothes'], 'The child as truth-teller.'],
        ['The Little Prince was written in New York in 1942–1943, while France was occupied and Saint-Exupéry was in exile. One year after it appeared, he disappeared on a flight over the Mediterranean. Which statement about using this background is most careful?', 'The background can deepen our reading, for example the sadness of loss and separation, but the book can still be read and valued on its own terms', ['The book is only about the war and nothing else', 'The background is irrelevant to any reading', 'The book was written after his disappearance'], 'Use context without reducing the work.']],
      xj: [['オスカー・ワイルドの「幸福な王子」（1888年）では、像がツバメの助けで宝石や金ぱくを貧しい人にあたえつづけ、ついに2人とも「死に」ます。町の役人は像をとかしますが、神は鉛の心臓と死んだ鳥を「町でいちばん尊い2つのもの」とよびます。この話は『星の王子さま』とどう似ている？', 'どちらも子どものおとぎ話の形を使って大人の価値観を批判し、愛と自己犠牲は富や見かけより尊いと示す', ['どちらも砂漠のパイロットの話', 'どちらも町の役人をほめる', 'どちらも大人には意味がない'], '大人のためのおとぎ話の流れ。'],
        ['アンデルセンの「はだかの王様」では、「小さな子ども」だけが「でも王様は何も着ていないよ！」と口にします。こうした話がしばしば子どもに真実を言わせるのはなぜ？', '子どもは、地位を守るために真実をかくすことをまだ学んでいないので、大人が見ているのにみとめないことを言えるから', ['子どもはいつも何でも大人よりかしこいから', 'アンデルセンは大人がきらいだったから', '大人には服が見えないから'], '真実を語る子ども。'],
        ['『星の王子さま』は1942〜1943年、フランスが占領され、サン＝テグジュペリが亡命していたあいだにニューヨークで書かれました。出版の1年後、彼は地中海の上を飛んで消息を絶ちました。この背景の使い方について、いちばん注意深い言い方は？', '背景は、別れや失うことの悲しみなど、読みを深められる。でも本は、それ自体としても読まれ、大切にされうる', ['本は戦争のことだけで、ほかは何もない', '背景はどんな読みにも関係ない', '本は彼が消えたあとに書かれた'], '作品を小さくせずに背景を使う。']],
      f: { tr: 'Write a 200–250 word "fairy tale for adults" in the tradition of The Little Prince, The Happy Prince and The Emperor’s New Clothes: use simple language, a child or an animal as a key character, and one strange adult who represents a modern habit (for example, someone who counts followers or never stops checking the time). End with one line of wisdom. Then write three sentences on what your story criticizes and why a simple form helps.',
        trj: '『星の王子さま』・「幸福な王子」・「はだかの王様」の流れにならい、200〜250語の「大人のためのおとぎ話」を書く。やさしいことばを使い、子どもか動物を大事な人物にし、今のくせを表す奇妙な大人を1人出す（フォロワーをかぞえる人、時計を見るのをやめられない人など）。最後に知恵の1行をおく。そのうえで、あなたの話が何を批判し、簡単な形がなぜ役に立つかを3文で書く。',
        tm: 'On a small island there lived a girl who kept a turtle named Slow. One day a man arrived with a glowing screen and began counting the people who looked at his pictures. "Two thousand and four," he said, smiling. "Two thousand and three," he said, frowning, and did not eat his lunch. The girl asked what the number was for. "It tells me how much I am worth," he said. She held out Slow, who was eating a strawberry very carefully. "Slow is worth a lot to me," she said, "and he has never counted anything." The man laughed, but that night he could not sleep; he kept thinking about the turtle. In the morning he left his screen on the beach and helped the girl find more strawberries. Line of wisdom: what we count is rarely what counts. My story criticizes measuring our worth by numbers of followers. A simple form helps because readers lower their guard and recognize themselves in the man before they can argue.',
        tmj: '小さな島に、スローという名のカメを飼う女の子がいた。ある日、光る画面を持った男が来て、自分の写真を見た人の数をかぞえはじめた。「2004」と男はにっこりした。「2003」と男は顔をしかめ、昼ごはんを食べなかった。女の子は、その数は何のためかと聞いた。「わたしがどれだけの値打ちかを教えてくれる」と男は言った。女の子は、いちごをとてもていねいに食べているスローを差し出した。「スローはわたしにとってすごく大事。でも何もかぞえたことがないよ」。男は笑ったが、その夜はねむれず、カメのことを考えつづけた。朝、男は画面を浜辺において、女の子といちごをさがすのを手伝った。知恵の1行：かぞえるものが、大事なものであることはめったにない。わたしの話は、フォロワーの数で自分の値打ちをはかることを批判する。簡単な形が役に立つのは、読み手が身がまえをゆるめ、言い返す前に男の中に自分を見つけるからだ。',
        refs: ['Antoine de Saint-Exupéry, Le Petit Prince (1943)', 'Oscar Wilde, The Happy Prince, and Other Tales (1888)', 'Hans Christian Andersen, "The Emperor’s New Clothes" (1837)', 'OpenStax, Writing Guide with Handbook, 16.1 and 16.3', 'OpenStax, World History Volume 2, 13.3'] },
      ...RD(src('Oscar Wilde, The Happy Prince, and Other Tales (1888): "The Happy Prince" and "The Selfish Giant"', 'オスカー・ワイルド『幸福な王子とその他の話』（1888年）：「幸福な王子」と「わがままな大男」（英語）', GB(902), 43,
          'How do the Happy Prince and the Swallow change during the story? What do the Mayor and Town Councillors care about? In "The Selfish Giant," what changes the Giant’s heart?', '幸福な王子とツバメは話のあいだにどう変わるか。市長と市会議員は何を気にかけるか。「わがままな大男」で、大男の心を変えるのは何か。'),
        src('Hans Christian Andersen, "The Emperor’s New Clothes," in Andersen’s Fairy Tales (English translation)', 'アンデルセン「はだかの王様」（アンデルセン童話の英訳）（英語）', GB(1597), 16,
          'Why does no one admit that they cannot see the clothes? Who finally says the truth, and what does the Emperor do after hearing it?', 'なぜだれも服が見えないとみとめないのか。最後にだれが真実を言い、それを聞いた王様は何をするか。'),
        tb('wg', '16.1', 'An Author’s Choices: What Text Says and How It Says It', '16-1-an-authors-choices-what-text-says-and-how-it-says-it', 6, 'What is the difference between what a text says and how it says it? Apply this to one of the fairy tales you read.', '文が何を言うかと、どう言うかのちがいは何か。読んだおとぎ話の1つに当てはめる。'),
        tb('wg', '16.3', 'Glance at Genre: Print or Textual Analysis', '16-3-glance-at-genre-print-or-textual-analysis', 7, 'Which elements of a text (theme, character, symbol, tone) does the section ask you to analyze? Choose two for The Happy Prince.', '節は、文のどんな要素（主題・人物・象徴・調子）を分析するよう言うか。「幸福な王子」について2つ選ぶ。'),
        tb('wh2', '13.3', 'Keeping the Home Fires Burning', '13-3-keeping-the-home-fires-burning', 29, 'What was life like for civilians and people in exile during the Second World War? How might this background shape a book written in 1942–1943?', '第二次世界大戦中、市民や亡命した人びとの暮らしはどうだったか。この背景は、1942〜1943年に書かれた本をどう形づくりうるか。'),
        qp('wh2', 13, CY, 15)),
      px: [['Where and when did Saint-Exupéry crash?', 'In the Sahara Desert, in December 1935.', 'Trying to set a flying record.'],
        ['Who saved him and his navigator?', 'A passing traveler on a camel.', 'After days with almost no water.'],
        ['Where and when was The Little Prince published?', 'In 1943, written while he lived in New York during the Second World War.', 'In exile.'],
        ['Name two adults the prince meets on other planets.', 'A king with no one to rule and a businessman counting stars he thinks he owns.', 'Satire of adult habits.'],
        ['What does the fox teach?', 'What is essential is invisible to the eye.', 'The book’s most famous line.'],
        ['What happened to Saint-Exupéry a year after the book appeared?', 'He disappeared on a flight over the Mediterranean.', 'In 1944.']],
      pxj: [['サン＝テグジュペリはいつ、どこで墜落したか。', '1935年12月、サハラ砂漠で。', '飛行の記録をねらっていた。'],
        ['彼と航法士を救ったのはだれか。', '通りかかったラクダの旅人。', 'ほとんど水のない数日のあと。'],
        ['『星の王子さま』はいつ、どこで出たか。', '1943年。第二次世界大戦中、ニューヨークに住んでいたときに書いた。', '亡命中。'],
        ['王子がほかの星で会う大人を2人あげる。', '治める相手のいない王と、自分のものだと思う星をかぞえる実業家。', '大人のくせの風刺。'],
        ['キツネは何を教えるか。', 'いちばん大切なものは目に見えない。', '本でいちばん有名なことば。'],
        ['本が出た1年後、サン＝テグジュペリに何が起きたか。', '地中海の上を飛んで消息を絶った。', '1944年。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED,
    [null, 'Compare classic stories from East Asia and Europe, and analyze how Cervantes and Shakespeare changed storytelling',
      'Analyze how stories answer fears and challenge society, and judge who gets to tell a people’s story', null],
    [null, '東アジアとヨーロッパの古典の物語をくらべ、セルバンテスとシェイクスピアが物語り方をどう変えたかを分析できる',
      '物語が恐れにどう答え、社会にどう問いかけるかを分析し、ある人びとの物語をだれが語るべきかを判断できる', null]);
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('lit110', '2027-03', {
  "llt5": {
    0: ["Scholars still read The Tale of Genji to understand Heian court life. Why is a novel useful for that?","It shows the court’s feelings, customs and politics from inside",["It lists every official’s name and salary in order","It was written as a law book for the imperial court","It records the exact date and hour of every event that took place at court"],"A long story that follows people’s inner lives shows how the court felt and worked, which records of facts cannot show."]
  }
}, {
  "llt5": {
    0: ["平安の宮廷の暮らしを知るのに、今も『源氏物語』が読まれる。小説が役立つのはなぜ？","宮廷の気持ち・しきたり・政治を、内側から見せるから",["役人全員の名前と給料を、順にならべているから","宮廷で守るべき法律の本として、役人のために書かれたから","宮廷のできごとを、正確な日付で記録しているから"],"人の心の中を長く追う物語は、事実の記録では見えない宮廷の感じ方と動き方を見せる。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('lit110', '2027-03', {
  "llt1": { q: {
    2: "Kings should always trust the stories their advisers tell them at night.",
    3: "A frame story lets the author skip writing endings, because readers only care about the first tale and forget the outer story completely"
  }, x: {
    0: "It is the exact Arabic text, translated word for word with every poem kept, so it is the most reliable version that any reader can find today in English",
    1: "The bishop was right: stories that are not true and state no moral cannot teach anything, so the Nights is only entertainment for children",
    2: "As one of the oldest tales in the collection, written in Baghdad centuries before Galland was born and copied exactly"
  } },
  "llt2": { q: {
    0: "A god of the sea who sends the great flood to punish the city",
    3: "Because Enkidu had been his enemy all along, and his death meant that Gilgamesh finally won the long war against the gods and could rest",
    4: "Failure means life has no meaning, so the hero should never have tried to build anything"
  }, x: {
    0: "Smith wrote the epic himself and only pretended to find it, so the clay tablets in the museum are modern copies he made in London",
    1: "It proves the Bible was written first and the Babylonians copied it word for word, since the Hebrew story is clearly older and more detailed than the tablets"
  } },
  "llt3": { q: {
    1: "They secretly read each line from hidden books kept under their coats.",
    2: "In schools, where teachers wrote rules",
    3: "Because the poet forgot all the other words, and repeating the same phrase was the only way to fill the long silences between scenes",
    4: "Oral stories are memorized word for word from the first teller, so any change means the grandmother has simply forgotten the true story"
  }, x: {
    0: "Translators added the phrase to fill empty space on the page, since the original Greek poem never repeats any of its lines at all",
    1: "It proves the Cyclops was lying all along, and it has no effect on the rest of the poem, since Poseidon never hears the prayer of his son"
  } },
  "llt4": { q: {
    0: "A long French poem about kings and knights",
    1: "To sell animals at the market for a very good price",
    2: "Animals live everywhere, so all readers know them.",
    3: "Because the original had no stories at all, only lists of rules, so each translator had to invent completely new tales from nothing",
    4: "The story is very long, has no animals in it, and gives no lesson, so the team must work out the meaning by themselves after the meeting"
  }, x: {
    1: "Copying errors never matter in literature, because readers only care about the plot and never about the exact names of authors or wise sages"
  } },
  "llt5": { q: {
    1: "Printing was common in Japan, so anyone could publish books cheaply.",
    2: "A Chinese poem about the joy of winning a battle",
    3: "Because it has no characters at all, only long descriptions of the seasons, gardens and palace buildings",
    4: "Only in government law books and official records written in the foreign language by the highest officials"
  }, x: {
    0: "Women were unable to learn Chinese at all in that period, so the passage must be a later invention added by a male editor who wanted to praise her",
    1: "Translators never make mistakes in names, so the modern scholars must be wrong and Murasaki really did teach the poems of Li Bai to the empress"
  } },
  "llt6": { q: {
    0: "She steals money from the magistrate's house at night.",
    2: "A large orchestra that plays court music for the king and his guests",
    3: "Because the story had no conflict at all, so listeners could relax and enjoy a calm and gentle tale after a long day of work",
    4: "A silent film with recorded music, which needs no actors on the stage at all"
  }, x: {
    0: "He wanted to make Koreans look savage and strange, so he added violent scenes that were not in the original tale, hoping to shock and entertain his Western readers with them",
    1: "Only the names of the characters, since everything else in a pansori is written down and can be translated exactly"
  } },
  "llt7": { q: {
    0: "He hits his head in a bad fall from his old horse.",
    3: "Because the book has two different authors, one who wrote the funny parts and one who wrote the sad parts many years later",
    4: "A windmill turning in the wind on the plain, which the hero finally learns to see as it really is"
  }, x: {
    0: "It is a mistake by the translator, who mixed up two different books, so readers should simply skip these chapters in the second part",
    1: "Enchanters really exist in the novel, so Don Quixote is right, and Sancho is the one who cannot see the giants as they truly are"
  } },
  "llt8": { q: {
    3: "Because Shakespeare ran out of paper and time, so he cut the story short, and shorter plays always sell more tickets",
    4: "Only the new costumes and the much bigger budget for special effects, since the story is the same"
  }, x: {
    0: "It removes the lovers from the story and makes the play only about the fight between the two old families in the town",
    1: "Setting it in Verona and keeping the same names for every one of the characters"
  } },
  "llt9": { q: {
    3: "Because Victor asked him to punish his family, and the creature was simply obeying the orders that his maker gave him from the start"
  }, x: {
    0: "The novel begins with a volcano eruption and a storm at sea, and the creature is never shown being made or abandoned at all",
    1: "Because they are cookbooks and travel guides, so he only learns how to find food and shelter, and the books have no effect at all on his feelings"
  } },
  "llt10": { q: {
    3: "Because a law in Germany at that time required that no mother could be shown as cruel in any printed book, so the publisher forced him to change the story"
  }, x: {
    0: "The Grimms invented Cinderella first, and Perrault later copied their version but made it shorter, softer and more polite for the French court and its ladies",
    1: "Strabo copied the story from Lang, so the introduction is right and no further checking of the sources is needed"
  } },
  "llt11": { q: {
    0: "He became very ill and could not finish his studies in Japan, so he went home.",
    1: "He can fly over the city at night when no one is watching.",
    3: "Because he wanted to become rich and famous, and writing novels paid far more money than working as a doctor did in China at that time in history",
    4: "Using a pen name instead of his real name so that readers would not know who he was"
  }, x: {
    0: "He wanted readers to stay asleep, because waking them would only cause pain, so his stories are meant to comfort",
    1: "That virtue in the old books is always real and good, so the narrator is simply mad and the reader should not trust him"
  } },
  "llt12": { q: {
    0: "A British company paid him well to write a book about Africa.",
    1: "Nothing changes at all, and the village becomes a large rich city.",
    3: "Because the village had no culture of its own, so the book has to invent one to make the story more interesting for readers",
    4: "How old is the museum building, how much did it cost to build the exhibition, and who paid for the glass cases?"
  }, x: {
    0: "Ignore Achebe because Conrad is a classic, and classics are always above criticism, so his view of Africa must be correct and complete",
    1: "As proof that slavery did not exist, since some historians question details of his birth and so the whole book cannot be trusted"
  } },
  "llt13": { q: {
    3: "Because Kafka simply forgot to explain it, and the publisher printed the unfinished draft without asking him first, so the reason was lost",
    4: "A story about real insects in Europe and how they spread from house to house"
  }, x: {
    0: "He could not afford to pay an illustrator for the cover, so he asked the publisher for a plain cover with only the title printed on it in black letters",
    1: "Kafka wrote the story in English, so all the translations are really from English and only change the spelling, not the meaning of any word"
  } },
  "llt14": { q: {
    0: "A trip to the Moon he dreamed about as a child",
    3: "Because simple words have no meaning of their own, so adults simply add their own ideas to the story and then pretend that the author meant them all along",
    4: "Being kind to strangers and helping them find their way home in the desert"
  }, x: {
    0: "Both praise the town leaders for their wisdom and show that wealth, gold and a fine appearance are the most precious things that any city can have",
    1: "Andersen disliked adults, so he always made them look foolish and gave every good and true line in his stories to children instead",
    2: "The background is irrelevant to any reading, so readers should never learn anything about the author's life, either before or after reading the book itself"
  } }
}, {
  "llt1": { q: {
    1: "ひとりのフランスの作家が、たった一晩で全部の話を書き上げた",
    3: "枠物語なら作者は結末を書かなくてよく、読み手は最初の話だけを気にして、外側の話をすっかり忘れてしまうから"
  }, x: {
    0: "ラングが自分ですべての話を書いたので、これは『千夜一夜』とは関係のない、まったく新しいイギリスの物語集だと考えるべきだ",
    1: "主教は正しい。本当らしくなく、教訓をはっきり言わない話は何も教えられないので、『千夜一夜』はただの子どもの楽しみにすぎない",
    2: "話集のいちばん古い話の1つで、ガランが生まれるずっと前に、バグダッドで書かれたもの"
  } },
  "llt2": { q: {
    0: "町をばっするために大洪水を送る海の神",
    3: "エンキドゥはずっと敵だったので、その死によって、ギルガメシュが神々との長い戦いについに勝ち、休めるようになったから",
    4: "不死を得られなかったので、作ったものにも人生にも意味はなく、町も人もすぐに消える"
  }, x: {
    0: "スミスが自分で叙事詩を書き、見つけたふりをしただけなので、博物館の粘土板はみなロンドンで作った新しい写しにすぎない",
    1: "聖書が先に書かれ、バビロニアの人がそれを一語一語そのまま写した証明になる。ヘブライの話のほうが明らかに古く、くわしく、ととのっているから"
  } },
  "llt3": { q: {
    0: "たくさんの金と酒をわたして、そのすきに逃げた。",
    1: "上着の下にかくした本を、こっそり一行ずつ読みながら歌っていた。",
    3: "詩人がほかのことばを忘れてしまい、同じ言い回しをくり返すことでしか、場面のあいだの長い沈黙をうめられなかったから",
    4: "口で語る話は一語一語そのまま覚えられるので、変わったところは、祖母がもとの話を忘れたということだけを示す"
  }, x: {
    0: "訳者がページのすきまをうめるために足したもので、もとのギリシャ語の詩では同じ言い回しは一度も出てこない",
    1: "詩のほかの部分には何の影響もない。ポセイドンは息子のいのりを聞かないので、帰り道はそのあとすぐに、ぶじに終わる"
  } },
  "llt4": { q: {
    1: "市場で動物をなるべく高く売るための、商人むけのくわしい手引きとして",
    3: "もとには話がまったくなく、決まりの一覧だけだったので、訳者がそれぞれ新しい話を一から作らなければならなかったから",
    4: "話がとても長く、動物も出てこず、教えもないので、チームが会議のあとで自分たちで意味を考えるしかない"
  }, x: {
    1: "寓話はインドから出なかった。ピルペイはフランスの賢者で、ラ・フォンテーヌが自分で考えた話だということ"
  } },
  "llt5": { q: {
    2: "剣の技を、毎日朝から晩まできびしく練習すること",
    3: "ヨーロッパより何百年も前に、機械で印刷されて、都の町でたくさん売られたから",
    4: "いちばん位の高い役人が書いた、公式の外国語の法律の本と、政府の記録だけ"
  }, x: {
    0: "女性は漢文をまったく学べなかったので、この箇所はのちの男の編者が、彼女をほめるために足した作り話にすぎない",
    1: "2人の詩人は同じ人なので、どちらの名前を書いてもまちがいではなく、古い訳をもとの文で確かめる必要はない"
  } },
  "llt6": { q: {
    0: "長官の家から、夜のうちにお金をぬすんだから。",
    2: "王の前で大きな楽団が演奏するようすをえがいた、韓国の宮廷の絵",
    3: "話に対立がまったくなく、長い仕事のあとで、しずかでやさしい話をのんびり楽しめたから",
    4: "舞台に役者がひとりもいらない、録音した音楽つきの無声映画"
  }, x: {
    0: "韓国人を未開に見せたかったので、もとの話にない乱暴な場面をいくつも足し、西洋の読み手をおどろかせて楽しませようとした。だから話より目的が強い",
    1: "登場人物の名前だけ。ほかはすべて紙に書きとめられていて、そのまま正確に訳せるから"
  } },
  "llt7": { q: {
    2: "騎士はなぜいつも勇かんで、どんな戦いでも決して負けないのか。",
    3: "作者が2人いて、1人がおかしいところを書き、もう1人が何年もあとに、悲しいところだけを足して書きなおしたから",
    4: "風車が風で回り、主人公がついにそれを、巨人ではなく本当の姿のまま見られるようになる場面"
  }, x: {
    0: "訳者がちがう2冊の本をまぜてしまったまちがいなので、読み手はこの章を読まずにとばし、次の章から読むべき",
    1: "本がまちがっていたとすなおに学び、それからは騎士の物語を読むのをやめて、村でふつうの暮らしにもどった"
  } },
  "llt8": { q: {
    3: "短い劇はいつもよいから。シェイクスピアは紙と時間が足りなかったので、話を短く切るしかなかった",
    4: "新しい衣装と、特別な効果にかけた、ずっと大きなお金と有名な役者だけ"
  }, x: {
    0: "恋人たちを話からすっかりのぞき、町の2つの家の争いだけをえがく劇にしている",
    1: "舞台をヴェローナにし、登場人物に同じ名前を使うこと"
  } },
  "llt9": { q: {
    1: "火山がふき出すおそろしい夢を見たこと",
    3: "話すことも読むことも学ばなかったので、自分の気持ちをことばで伝えられず、乱暴になったから"
  }, x: {
    0: "小説は火山の噴火と海の嵐で始まり、怪物が作られる場面も、見捨てられる場面も出てこない",
    1: "料理の本と旅の手引きなので、食べものとねる場所の見つけ方を学ぶだけで、彼の気持ちや考え、自分を見る目には何の影響もないから"
  } },
  "llt10": { q: {
    1: "もっと乱暴で、こわくて、長い話になった。",
    2: "ドイツにしかなく、ほかの国にはまったくない話だ。",
    3: "ドイツの法律が、印刷された本で母を残酷にえがくことを禁じていたので、出版社がそれにしたがわせ、話を書きかえさせたから",
    4: "昔話はけっして変わらないので、5つのうち1つだけが本物で、ほかはまちがいだ"
  }, x: {
    0: "グリムがシンデレラを最初に作り、ペローがあとでその話をそのまま写して、フランスの宮廷向けに短く、やさしく、ていねいにした",
    1: "専門家の書いた序はいつも正しいので、出典をもとの文でわざわざ確かめる必要はまったくない"
  } },
  "llt11": { q: {
    0: "試験に落ちてしまい、学校を続けられなかったこと",
    1: "自分はいつか王になって、この国をおさめる。",
    3: "金持ちで有名になりたかったから。そのころの中国では、医者よりも小説家のほうが、ずっとたくさんもうかった",
    4: "日本で医学を学び、そのあと中国にもどって、自分の町に大きな病院を開いたこと"
  }, x: {
    0: "自分が持っていた本物の鉄の家をそのままえがいたもので、とくに深い意味はなく、小説とも関係がない",
    1: "徳はいつも本物で、古い本のことばはすべて正しいので、語り手はただくるっているだけだ"
  } },
  "llt12": { q: {
    0: "小説を一度も読んだことがなかったので、自分で一冊書いてみたかったから。",
    1: "まわりの村をまとめて、大きくゆたかな町になる。",
    3: "村には文化がなかったので、本が話をおもしろくするために、新しい文化を一から作って見せる必要があったからだ",
    4: "なぜ手紙は紙に書かれるのか。博物館の建物は何年前に、いくらで建ったのか"
  }, x: {
    0: "小説は歴史と関係ないと決め、コンラッドの考えもアチェベの考えも気にせず、ただ話の筋と冒険だけを楽しめばよい。批判は読む楽しみをへらすから",
    1: "奴隷制がなかった証拠として。生まれた場所について議論があるので、本全体がうそで、書かれたことは何も起こらなかったと考える"
  } },
  "llt13": { q: {
    3: "プラハでは大きな虫がよくいて、人が虫になることもめずらしくなかったので、家族もだれもおどろかなかったから",
    4: "ヨーロッパの町をまわる、うまくいった出張と、大きな商売の話"
  }, x: {
    0: "本に表紙をつけたくなかった。絵のある表紙はとても高く、本をできるだけ安く売って、たくさんの人に買ってほしかったから",
    1: "カフカは英語で書いたので、訳はすべて英語からのもので、意味は少しも変わらず、字の形と言い方だけが少し変わる。だから訳のちがいは大事ではない"
  } },
  "llt14": { q: {
    0: "子どものころに夢見た、月への長い宇宙の旅",
    3: "大人はむずかしい本を読めないので、やさしい本を読んで、そこにないはずの深い意味を、自分でかってに足しているだけだから。作者は何も考えていない",
    4: "天文学をていねいに学び、星の数と名前を正しく、ひとつずつ記録すること"
  }, x: {
    0: "どちらも町の役人のかしこさをほめ、金や宝石の富と、りっぱな見かけこそが、町でいちばん尊いものだと示す",
    1: "大人には特別な布が本当に見えないので、目のよい子どもだけが、王様が服を着ていないことに気づけるから。子どもは目が大人よりよい",
    2: "背景はどんな読みにも関係ないので、作者の生涯や戦争のことについては、何も知らないまま読むべきだ。知ると読みがゆがむ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('lit110', '2027-03', {
  "llt1": {"now":["A streaming series ends each episode on a cliffhanger so you watch the next one.","Scheherazade survived by stopping her story at the most exciting point each night. Storytellers still use suspense to keep audiences coming back."],"nowj":["配信ドラマが毎回はらはらする場面で終わり、次の話を見てしまう。","シェヘラザードは毎晩いちばん盛り上がるところで話を止めて生きのびた。語り手は今も、はらはらで観客を引きとめる。"]},
  "llt2": {"now":["People look for ways to live longer, from diets to new medicines.","Gilgamesh searched for eternal life and learned to value what humans can do in a finite life. The wish to beat death still shapes stories and science."],"nowj":["食事から新しい薬まで、人はもっと長く生きる方法をさがす。","ギルガメシュは永遠の命をさがし、限られた命でできることの大切さを知った。死に打ち勝ちたい願いは今も、物語と科学を形づくる。"]},
  "llt3": {"now":["A rapper performs long verses from memory using rhythm and repeated phrases.","Homer's poems were passed on by singers who used formulas and rhythm to remember. Oral performance still relies on patterns that aid memory."],"nowj":["ラッパーが、リズムとくり返しの言葉で長い詞を暗記で歌う。","ホメロスの詩は、決まり文句とリズムで覚える歌い手によって伝えられた。口で語る芸は今も、記憶を助けるパターンにたよる。"]},
  "llt4": {"now":["A children's cartoon teaches a lesson about honesty through talking animals.","The Panchatantra used animal fables to teach practical wisdom, and it traveled across many languages. Fables still carry lessons across cultures."],"nowj":["子ども向けアニメが、話す動物を通して正直さを教える。","パンチャタントラは動物の寓話で実用の知恵を教え、多くの言語に旅した。寓話は今も、文化をこえて教えを運ぶ。"]},
  "llt5": {"now":["A popular web novel written by someone outside the literary world becomes a classic.","Murasaki Shikibu wrote in the language of the women at court, not the official Chinese. Writing in everyday language can still create lasting literature."],"nowj":["文学界の外の人が書いた人気のウェブ小説が、名作になる。","紫式部は、公式の漢文でなく宮廷の女性たちの言葉で書いた。ふだんの言葉で書くことは今も、長く残る文学を生みうる。"]},
  "llt6": {"now":["A K-drama shows love that crosses class lines and a hero who returns to expose corruption.","Chunhyang's loyalty and the corrupt official's fall still make audiences cheer. Stories of justice across class still draw large audiences."],"nowj":["Kドラマが、身分をこえる恋と、もどってきて腐敗をあばく主人公をえがく。","春香の一途さと悪い役人の失脚は、今も観客を喜ばせる。身分をこえた正義の物語は今も、多くの観客を引きつける。"]},
  "llt7": {"now":["Someone online fights imaginary enemies based on things they read but never checked.","Don Quixote read so many romances that he mistook windmills for giants. Mixing stories with reality is still a risk when we don't check facts."],"nowj":["確かめないまま読んだことをもとに、ネットで想像の敵と戦う人がいる。","ドン・キホーテは騎士物語を読みすぎて風車を巨人とまちがえた。物語と現実を混ぜることは今も、事実を確かめないときの危険だ。"]},
  "llt8": {"now":["A hit movie remakes an old story with a fresh setting and characters.","Shakespeare borrowed most of his plots and made them great with language and character. Retelling still produces original art."],"nowj":["ヒット映画が、古い物語を新しい舞台と人物で作りなおす。","シェイクスピアは筋の多くを借り、言葉と人物で名作にした。語りなおしは今も、独自の作品を生む。"]},
  "llt9": {"now":["People argue about whether new technology like AI will turn against its makers.","Frankenstein, born in a gloomy summer, asked what creators owe their creations. The story still shapes how we talk about science and responsibility."],"nowj":["AIのような新しい技術が作り手にさからうかを、人々が議論する。","暗い夏に生まれたフランケンシュタインは、作り手が作ったものに何を負うかを問うた。この物語は今も、科学と責任の語り方を形づくる。"]},
  "llt10": {"now":["Different countries' versions of a fairy tale appear in films and picture books.","The Grimms collected tales that also existed in many forms worldwide. Comparing versions still shows what cultures share and change."],"nowj":["いろいろな国のおとぎ話の版が、映画や絵本に出てくる。","グリム兄弟が集めた話は、世界中にさまざまな形で存在していた。版をくらべることは今も、文化の共通点とちがいを示す。"]},
  "llt11": {"now":["A doctor or engineer quits to become a writer to change how people think.","Lu Xun left medicine because he believed people's minds needed healing first. Writers still try to change society through stories."],"nowj":["医者や技術者が、人の考え方を変えるために仕事をやめて作家になる。","魯迅は、まず人の心を治す必要があると考えて医学をやめた。作家は今も、物語で社会を変えようとする。"]},
  "llt12": {"now":["Readers seek out books by writers from the places and groups being written about.","Achebe wrote Things Fall Apart to show Africa from the inside. Who tells a story still shapes how a people is seen."],"nowj":["読者が、書かれる土地や集団の出身の作家の本をさがす。","アチェベは、アフリカを内側から見せるために『崩れゆく絆』を書いた。だれが語るかは今も、人々がどう見られるかを形づくる。"]},
  "llt13": {"now":["A worker who gets sick is treated by family and company only as a lost income.","Kafka's Gregor becomes useless to his family once he can't work. The fear of being valued only for work still speaks to readers."],"nowj":["病気になった働き手が、家族や会社から失われた収入としてしか扱われない。","カフカのグレゴールは働けなくなると家族にとって役立たずになる。仕事だけで価値をはかられるこわさは今も、読者に語りかける。"]},
  "llt14": {"now":["Adults reread a children's book and find a message they missed as kids.","The Little Prince says what is essential is invisible to the eye. Simple stories can still hold deep lessons for adults."],"nowj":["大人が子どもの本を読みなおし、子どものころ見落とした意味に気づく。","『星の王子さま』は、大切なものは目に見えないと言う。単純な物語は今も、大人にも深い教えを持ちうる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('lit110', '2027-03', {
  "llt1": {"0":["Each night Scheherazade stops her tale before it ends, just as dawn comes. Why did the king let her live each morning?","He wanted to hear how the story ended.",["She paid him money.","She escaped from the palace.","Her father ordered him."],"Each dawn Scheherazade stops at the most exciting moment, and the king spares her because he wants to hear the rest."],"3":["A writer wants readers to keep going through twenty short tales. Why does a frame story like Scheherazade's hold many tales together so well?","The outer story gives every inner tale a reason and a risk, so readers keep going to learn both endings",["Because it lets the author avoid writing endings","Because inner tales never connect to the outer story","A frame story lets the author skip writing endings, because readers only care about the first tale and forget the outer story completely"],"A story about telling stories."]},
  "llt2": {"3":["A reader notices that Gilgamesh wins many battles but changes only when his friend dies. Why does Enkidu's death change him more than any battle?","Losing a person he loves makes death real to him for the first time, so he begins to fear his own death and search for an answer",["Because Enkidu had been his enemy all along, and his death meant that Gilgamesh finally won the long war against the gods and could rest","Because he wanted Enkidu’s crown","Because battles never frighten heroes"],"Grief turns the epic inward."]},
  "llt3": {"1":["A singer performs the same long song twice, and the words differ each time. What did Parry and Lord find such singers do?","They built each performance from ready-made phrases and scenes.",["They memorized every word exactly.","They secretly read each line from hidden books kept under their coats.","They never repeated any phrase."],"Parry and Lord found that singers composed while performing, using stock phrases and scenes rather than a memorized text."],"3":["A singer performs a long poem from memory, with no book. Why do repeated phrases like \"rosy-fingered Dawn\" help?","Ready-made phrases that fit the rhythm let the singer keep going while thinking of the next scene, and they help listeners follow",["Because the poet forgot all the other words, and repeating the same phrase was the only way to fill the long silences between scenes","Because repetition was required by law","Because listeners disliked new phrases"],"Formulas are tools for composing aloud."]},
  "llt4": {"1":["A teacher must teach three dull princes who will not study. In the Panchatantra's frame story, what were the fables for?","To teach princes to live wisely and govern well",["To scare children at night","To sell animals at the market for a very good price","To explain the stars"],"A wise teacher uses the fables to teach three slow-witted princes practical wisdom for life and rule."]}
}, {
  "llt1": {"0":["シェヘラザードは毎晩、話が終わる前、夜明けのところで止める。王はなぜ毎朝彼女を生かした？","物語の結末を聞きたかったから。",["彼女がお金を払ったから。","彼女が宮殿からにげたから。","彼女の父が命じたから。"],"シェヘラザードは毎朝いちばん先が気になるところで話を止め、王は続きを聞きたくて彼女を生かす。"],"3":["作家が、20の短い話を読者に読み続けてもらいたい。シェヘラザードのようなわく物語は、なぜ多くの話をうまくまとめるの？","外側の話が、内側のどの話にも理由と危険をあたえるので、読み手は両方の結末を知りたくて読みつづけるから",["作者が結末を書かなくてすむから","内側の話は外側の話とつながらないから","枠物語なら作者は結末を書かなくてよく、読み手は最初の話だけを気にして、外側の話をすっかり忘れてしまうから"],"物語ることについての物語。"]},
  "llt2": {"3":["読者は、ギルガメシュが多くの戦いに勝っても変わらず、友が死んだときに変わることに気づく。エンキドゥの死がどの戦いよりも彼を変えるのはなぜ？","愛する人を失って、はじめて死が自分にとって本物になり、自分の死をおそれ、答えをさがしはじめるから",["エンキドゥはずっと敵だったので、その死によって、ギルガメシュが神々との長い戦いについに勝ち、休めるようになったから","エンキドゥの冠がほしかったから","戦いは英雄をこわがらせないから"],"悲しみが叙事詩を内側へ向ける。"]},
  "llt3": {"1":["歌い手が同じ長い歌を2回歌うと、毎回言葉がちがう。パリーとロードは、こうした歌い手が何をしていると見つけた？","決まった言い回しや場面を組み合わせて、毎回の演奏を作っていた。",["一字一句を正確に覚えていた。","上着の下にかくした本を、こっそり一行ずつ読みながら歌っていた。","同じ言い回しを決してくり返さなかった。"],"パリーとロードは、歌い手が覚えた文でなく、決まった言い回しや場面を使い、演じながら作っていることを見つけた。"],"3":["歌い手が本なしで、長い詩を記憶から歌う。「ばら色の指の暁」のようなくり返しの言葉は、なぜ役に立つ？","リズムに合う決まった言い回しがあると、次の場面を考えながら歌いつづけられ、聞き手も追いやすいから",["詩人がほかのことばを忘れてしまい、同じ言い回しをくり返すことでしか、場面のあいだの長い沈黙をうめられなかったから","くり返しが法律で決まっていたから","聞き手が新しい言い回しをきらったから"],"決まり文句は、声で作るための道具。"]},
  "llt4": {"1":["先生が、学ぼうとしない3人の王子を教えなければならない。『パンチャタントラ』のわく物語で、寓話は何のためだった？","王子たちに、かしこく生き、うまく国をおさめる方法を教えるため",["夜に子どもをこわがらせるため","市場で動物をなるべく高く売るための、商人むけのくわしい手引きとして","星を説明するため"],"かしこい先生が、のみこみのおそい3人の王子に、生き方と国の治め方の実用の知恵を教えるために寓話を使う。"]}
});
