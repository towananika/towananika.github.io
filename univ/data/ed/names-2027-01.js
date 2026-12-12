/* 2027年1月版から名前を変える科目（科目名＝中身、2026-12-06 の決まり）。中身は同じ。12月に受け始めた学生は前の名前のまま（app.js の edNm）。
   HUM 100：人間学入門 → 人間科学入門（ひびき「人間学入門…その内容は本当に人間学のものなの？」→ カードで「名前を人間科学入門にする」）。
   14講の多くは心理学・行動科学の研究（集中・睡眠・考えのくせ・記憶・孤独・集団・SNS・幸せの研究）で、哲学から「人間とは何か」を問う人間学より、日本の大学の人間科学部の入門に近い */
(() => {
  const E = window.TW_ED = window.TW_ED || {};
  const add = (id, title, titleT) => { (E[id] = E[id] || {})['2027-01'] = Object.assign((E[id] || {})['2027-01'] || {}, { title, titleT }); };
  // HUM 100 の改名はやめた（2026-12-12 ひびき「人間学入門の科目を分解したい」→ 4科目 HUM 110〜140 に分け、HUM 100 は 2027-01 から受付終了。app.js GEN7_ALT）
  add('brl', '英語リスニング B1：ふつうの速さで聞き取る', 'English Listening B1: Real-Speed English');   // 補講を14講の講座に（2026-12-06、data/c-brl.js）
  add('brr', '英語語彙 B2：ラテン語・ギリシャ語の語根', 'English Vocabulary B2: Latin and Greek Roots');   // 同じく data/c-brr.js（英語語彙6段の B2）
  add('brf', '英語リーディング B1：速く読む', 'English Reading B1: Fast Reading');   // 同じく data/c-brf.js
  add('brc', '英語会話 B1：会話の型', 'English Conversation B1: Conversation Patterns');   // 同じく data/c-brc.js
})();
