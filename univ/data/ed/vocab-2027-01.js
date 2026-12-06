/* 英語語彙の6段（A1・A2・B1・B1+・B2・B2+）の名前は 2027年1月版から（2026-12-06 ひびき「科目を一般にすべき」「英語の語彙科目に」「A1 A2 とかを基準に」「I IIとか使わずにA1~B2+」「直すのは次の版」）。
   ここは次の版の名前だけ。12月に受け始めた学生は前の名前のまま（app.js の edNm）。中身は同じ。
   B2（語根 I・II・補講をまとめる）と B2+（学術語彙）は、14講にしてから新しい科目として足す。
   ENG 120 英語語彙 A2 は新しい科目なので data/c-eng120.js に最初からこの名前で入っている */
(() => {
  const E = window.TW_ED = window.TW_ED || {};
  const add = (id, title, titleT) => { (E[id] = E[id] || {})['2027-01'] = Object.assign((E[id] || {})['2027-01'] || {}, { title, titleT }); };
  add('a1v', '英語語彙 A1：身の回りのことば', 'English Vocabulary A1: Everyday Words');
  add('gmc', '英語語彙 B1：ゲルマン語の基本語', 'English Vocabulary B1: The Germanic Core');
  add('lyr', '英語語彙 B1+：語の成り立ち（ゲルマン系とラテン系）', 'English Vocabulary B1+: Where Words Come From (Germanic and Latin)');
})();
