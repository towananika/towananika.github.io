/* 英語パック。ほかの言語は同じ形で data/<id>.js を作り、index.html で読みこむ。
   words:      [英語, 意味, 大事さ(1〜3)]
   sentences:  { s: 英文, m: 意味, blank: 穴にする語, opts: 選択肢(正解を含む4つ), star }
   spell:      スペル矯正。units ごとに [正しいつづり, 意味, 大事さ, よくある間違い...]（間違いを書かなければ自動で作る）
   ★の数が多いほど、まちがえた時に復習で先に出る。 */
(window.LANG_PACKS = window.LANG_PACKS || {}).en = {
  id: 'en', name: '英語', short: 'EN', tts: 'en-US',
  units: [
    { id: 'work', title: '仕事の基本', icon: '💼',
      words: [
        ['deadline', '締め切り', 3], ['schedule', '予定（を組む）', 2], ['meeting', '会議', 2],
        ['colleague', '同僚', 2], ['manager', '上司・管理者', 2], ['report', '報告書', 3],
        ['confirm', '確認する', 3], ['available', '都合がつく・利用できる', 3],
        ['attach', '添付する', 2], ['postpone', '延期する', 2]
      ],
      sentences: [
        { s: 'Please send me the report by Friday.', m: '金曜までに報告書を送ってください。', blank: 'by', opts: ['by', 'until', 'at', 'in'], star: 3 },
        { s: 'I am available on Tuesday afternoon.', m: '火曜の午後なら空いています。', blank: 'available', opts: ['available', 'capable', 'valuable', 'reliable'], star: 3 },
        { s: 'Could you confirm the meeting time?', m: '会議の時間を確認していただけますか？', blank: 'confirm', opts: ['confirm', 'conform', 'confine', 'concern'], star: 2 }
      ] },
    { id: 'money', title: '数字とお金', icon: '💴',
      words: [
        ['revenue', '売上・収益', 3], ['profit', '利益', 3], ['loss', '損失', 3], ['cost', '費用', 2],
        ['budget', '予算', 2], ['increase', '増加（する）', 3], ['decrease', '減少（する）', 3],
        ['average', '平均', 2], ['double', '2倍になる', 2], ['quarter', '四半期', 3]
      ],
      sentences: [
        { s: 'Sales increased by 5 percent this year.', m: '今年、売上は5%増えた。', blank: 'by', opts: ['by', 'to', 'at', 'for'], star: 3 },
        { s: 'The company reported a loss last quarter.', m: 'その会社は前四半期に損失を出した。', blank: 'loss', opts: ['loss', 'lose', 'lost', 'losing'], star: 3 },
        { s: 'We must stay within the budget.', m: '予算内に収めなければならない。', blank: 'within', opts: ['within', 'among', 'between', 'beside'], star: 2 }
      ] },
    { id: 'market', title: '株と市場', icon: '📈',
      words: [
        ['stock', '株式', 3], ['share', '株・持ち分', 3], ['investor', '投資家', 3], ['market', '市場', 2],
        ['dividend', '配当', 3], ['volatile', '値動きが激しい', 2], ['index', '指数', 2],
        ['bull market', '上がり相場', 2], ['bear market', '下がり相場', 2], ['valuation', '企業価値の評価', 2]
      ],
      sentences: [
        { s: 'The stock price rose sharply today.', m: '今日、株価が急に上がった。', blank: 'rose', opts: ['rose', 'raised', 'risen', 'rise'], star: 3 },
        { s: 'The company pays a dividend every quarter.', m: 'その会社は四半期ごとに配当を払う。', blank: 'dividend', opts: ['dividend', 'deposit', 'discount', 'deficit'], star: 3 },
        { s: 'Investors are worried about higher interest rates.', m: '投資家は金利の上昇を心配している。', blank: 'worried', opts: ['worried', 'worry', 'worrying', 'worries'], star: 2 }
      ] },
    { id: 'mail', title: '会議とメール', icon: '✉️',
      words: [
        ['agenda', '議題', 2], ['proposal', '提案', 3], ['reply', '返信（する）', 2], ['inquiry', '問い合わせ', 2],
        ['follow up', '追って連絡する', 3], ['appreciate', '感謝する', 3], ['regarding', '〜に関して', 3],
        ['reschedule', '予定を変える', 2], ['summary', '要約', 2], ['approve', '承認する', 3]
      ],
      sentences: [
        { s: 'Thank you for your prompt reply.', m: '早速のご返信ありがとうございます。', blank: 'prompt', opts: ['prompt', 'late', 'slow', 'sudden'], star: 2 },
        { s: 'I will follow up with you next week.', m: '来週あらためてご連絡します。', blank: 'follow', opts: ['follow', 'fall', 'fill', 'feel'], star: 3 },
        { s: 'I am writing regarding your inquiry.', m: 'お問い合わせの件でご連絡しています。', blank: 'regarding', opts: ['regarding', 'regard', 'regarded', 'regards'], star: 3 }
      ] },
    { id: 'invest', title: '投資の考え方', icon: '🌱',
      words: [
        ['risk', 'リスク・危険', 3], ['return', '利回り・リターン', 3], ['diversify', '分散する', 3],
        ['long-term', '長期の', 3], ['portfolio', '資産の組み合わせ', 3], ['asset', '資産', 3],
        ['fund', 'ファンド・基金', 2], ['compound interest', '複利', 3], ['fee', '手数料', 2], ['rebalance', '配分を元に戻す', 2]
      ],
      sentences: [
        { s: 'Diversify your portfolio to reduce risk.', m: 'リスクを減らすために資産を分散しよう。', blank: 'reduce', opts: ['reduce', 'raise', 'remove', 'reach'], star: 3 },
        { s: 'Compound interest works best over the long term.', m: '複利は長い期間でいちばん効く。', blank: 'over', opts: ['over', 'under', 'above', 'among'], star: 2 },
        { s: 'Lower fees mean higher returns for investors.', m: '手数料が低いほど投資家のリターンは高くなる。', blank: 'fees', opts: ['fees', 'feels', 'fields', 'feeds'], star: 2 }
      ] },
    { id: 'news', title: '経済ニュース', icon: '📰',
      words: [
        ['inflation', '物価の上昇・インフレ', 3], ['interest rate', '金利', 3], ['central bank', '中央銀行', 3],
        ['exchange rate', '為替レート', 3], ['recession', '景気後退', 3], ['growth', '成長', 2],
        ['forecast', '予測（する）', 2], ['unemployment', '失業', 2], ['earnings', '決算・収益', 3], ['consumer', '消費者', 2]
      ],
      sentences: [
        { s: 'The central bank raised interest rates again.', m: '中央銀行がまた金利を上げた。', blank: 'raised', opts: ['raised', 'rose', 'risen', 'arose'], star: 3 },
        { s: 'The won weakened against the dollar.', m: 'ウォンがドルに対して安くなった。', blank: 'against', opts: ['against', 'toward', 'beside', 'along'], star: 3 },
        { s: 'Economists forecast slower growth next year.', m: '経済学者は来年の成長が鈍ると予測している。', blank: 'forecast', opts: ['forecast', 'forget', 'forgive', 'forbid'], star: 2 }
      ] }
  ],
  spell: [
    { id: 'sp1', title: 'よく間違えるつづり 1', icon: '✏️',
      words: [
        ['receive', '受け取る', 3, 'recieve', 'receve', 'recive'],
        ['necessary', '必要な', 3, 'neccessary', 'necesary', 'neccesary'],
        ['separate', '分ける・別の', 3, 'seperate', 'separete', 'saparate'],
        ['definitely', '確かに', 3, 'definately', 'definitly', 'defenitely'],
        ['business', '仕事・事業', 3, 'buisness', 'busness', 'bussiness'],
        ['schedule', '予定', 2, 'schedual', 'shedule', 'scedule'],
        ['believe', '信じる', 2, 'beleive', 'belive', 'beleave'],
        ['address', '住所・宛先', 2, 'adress', 'addres', 'addresss'],
        ['calendar', 'カレンダー', 2, 'calender', 'calandar', 'callendar'],
        ['beginning', '始まり', 2, 'begining', 'beggining', 'beginnig']
      ] },
    { id: 'sp2', title: 'よく間違えるつづり 2', icon: '📝',
      words: [
        ['accommodate', '収容する・対応する', 3, 'accomodate', 'acommodate', 'accommadate'],
        ['recommend', 'すすめる', 3, 'reccomend', 'recomend', 'reccommend'],
        ['guarantee', '保証（する）', 3, 'garantee', 'guarentee', 'guaranty'],
        ['occurrence', '出来事', 2, 'occurence', 'ocurrence', 'occurrance'],
        ['colleague', '同僚', 3, 'collegue', 'colleage', 'coleague'],
        ['committee', '委員会', 2, 'commitee', 'comittee', 'committe'],
        ['maintenance', '保守・維持', 2, 'maintainance', 'maintenence', 'maintanance'],
        ['privilege', '特権', 2, 'priviledge', 'privelege', 'privilage'],
        ['government', '政府', 3, 'goverment', 'governmant', 'govenment'],
        ['successful', '成功した', 3, 'succesful', 'successfull', 'sucessful']
      ] },
    { id: 'sp3', title: 'お金のつづり', icon: '🪙',
      words: [
        ['financial', '金融の・財務の', 3, 'finantial', 'financal', 'finacial'],
        ['interest', '利子・関心', 3, 'intrest', 'interst', 'intrerest'],
        ['dividend', '配当', 3, 'divident', 'dividand', 'devidend'],
        ['investment', '投資', 3, 'investmant', 'invesment', 'investement'],
        ['opportunity', '機会', 3, 'oppurtunity', 'oportunity', 'opportunaty'],
        ['management', '経営・管理', 2, 'managment', 'manegement', 'managemant'],
        ['independent', '独立した', 2, 'independant', 'indipendent', 'independint'],
        ['portfolio', '資産の組み合わせ', 2, 'portfollio', 'portfoleo', 'portfolo'],
        ['currency', '通貨', 3, 'currancy', 'curency', 'currensy'],
        ['commission', '手数料', 2, 'comission', 'commision', 'commissian']
      ] }
  ],
  /* 語根（英語の漢字）：ラテン語・ギリシャ語から来た部品。[部品, 意味, 例, 大事さ] */
  rootsTitle: '語根（英語の漢字）',
  roots: [
    { id: 'rt1', title: '前につく部品（接頭辞）', icon: 're',
      list: [
        ['re-', 'もう一度・戻る', 'return（戻る）', 3], ['pre-', '前に', 'preview（前もって見る）', 3], ['in- / im-', '中へ・〜でない', 'import（中へ運ぶ＝輸入）', 3],
        ['ex-', '外へ', 'export（外へ運ぶ＝輸出）', 3], ['con- / com-', 'いっしょに', 'connect（つなぐ）', 3], ['de-', '下へ・離れて', 'decrease（減る）', 3],
        ['sub-', '下に', 'subway（地下鉄）', 2], ['inter-', 'あいだ', 'international（国と国のあいだ）', 2], ['trans-', '越えて', 'transfer（移す・送金）', 2], ['pro-', '前へ', 'progress（前へ進む）', 2]
      ] },
    { id: 'rt2', title: '中心の部品（語根）', icon: 'port',
      list: [
        ['port', '運ぶ', 'transport（運ぶ）', 3], ['spect', '見る', 'inspect（中を見る＝調べる）', 3], ['dict', '言う', 'predict（前に言う＝予測）', 3],
        ['cap / cept', 'つかむ・頭', 'accept（受け入れる）', 3], ['duc / duct', '導く', 'product（前へ導き出したもの＝製品）', 3], ['fin', '終わり・決着', 'finance（決着させる＝お金の工面）', 3],
        ['cred', '信じる', 'credit（信用・貸し）', 3], ['val', '価値・強い', 'value（価値）', 3], ['vest', '着る・着せる', 'invest（お金に服を着せる＝投資）', 2], ['pos', '置く', 'deposit（下に置く＝預金）', 2]
      ] },
    { id: 'rt3', title: 'うしろの部品（接尾辞）', icon: '-tion',
      list: [
        ['-tion', '〜すること（名詞）', 'inflation（ふくらむこと）', 3], ['-ment', '〜すること・もの（名詞）', 'payment（支払い）', 3], ['-er / -or', '〜する人', 'investor（投資する人）', 3],
        ['-able', '〜できる', 'payable（支払える）', 3], ['-ity', '〜な性質', 'liquidity（流れやすさ＝流動性）', 2], ['-ize', '〜にする', 'maximize（最大にする）', 2],
        ['-al', '〜の', 'financial（お金の）', 2], ['-ive', '〜する性質の', 'expensive（費用がかかる）', 2], ['-ology', '〜の学問', 'economy → ecology（家の学問）', 1], ['-ous', '〜に満ちた', 'prosperous（栄えた）', 1]
      ] }
  ],
  /* 語根で分けるお金のことば：[語, 部品, 部品の意味, 意味, 大事さ] */
  build: [
    { id: 'rt4', title: 'お金のことばを分解', icon: '🧩',
      list: [
        ['dividend', ['divid', 'end'], '分ける＋されるもの', '配当', 3], ['inflation', ['in', 'fla', 'tion'], '中へ＋吹く＋こと', 'インフレ（物価が上がる）', 3],
        ['capital', ['capit', 'al'], '頭＋の', '資本・元手', 3], ['equity', ['equ', 'ity'], '等しい＋性質', '株主資本・持ち分', 3],
        ['credit', ['cred', 'it'], '信じる＋もの', '信用・貸し', 3], ['investment', ['in', 'vest', 'ment'], '中へ＋着せる＋こと', '投資', 3],
        ['portfolio', ['port', 'folio'], '運ぶ＋紙', '資産の組み合わせ', 2], ['revenue', ['re', 'venue'], '戻って＋来るもの', '売上・収入', 3],
        ['deposit', ['de', 'pos', 'it'], '下に＋置く＋もの', '預金', 2], ['interest', ['inter', 'est'], 'あいだ＋ある', '利子・関心', 3]
      ] }
  ]
};
