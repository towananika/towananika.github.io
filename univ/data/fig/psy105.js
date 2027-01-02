/* PSY 105 心理学概論Ⅰ：講の絵（2027-01-02 本人「覚えやすくまた教科書とかは絵があるので、それをつかったら」→ 見本を見て「すごいすてき」）。
   絵は Gemini で作り、文字は入れない。言葉はここに書いて、ページ側で重ねる（js/fig.js）。作り方と決まりは METHOD.md「講に絵を入れる」。
   形：講 → [{ at: ['b', 何番めの小見出し（0から）, 小見出しのあと何行めか（0＝すぐ下）] か ['m', 何番めの続きの節（0から）], f: ファイル, w, h: 大きさ, alt: [日, 英], cap: [日, 英],
     t: [[左%, 上%, 日, 英, 日の小さい字, 英の小さい字, 形（'w'＝白い札）], …], l: [[始めx, 始めy, 指す所x, y], …]（%） }] */
(window.TW_FIG = window.TW_FIG || {}).psy105 = {
  7: [
    { at: ['b', 2, 1], f: 'i7-bag', w: 1344, h: 756, alt: ['荷物検査の係が、画面に映ったリュックの中を見て迷っている', 'A bag inspector looks at a backpack on a screen and hesitates'],
      cap: ['怪しい影がある。「あり」と言うかは、見分ける力と、どれくらい怪しければ言うかで決まる。', 'There is a doubtful shape. Whether the inspector says “yes” depends on how well they can tell, and on how sure they need to be.'],
      t: [[3, 5, '「あり」？「なし」？', '“Yes”? “No”?', '', '', 'w'], [52, 20, '刃物？', 'A blade?']], l: [[57.3, 34.7, 66.7, 49.2]] },
    { at: ['m', 2], f: 'i7-eye', w: 1044, h: 756, alt: ['右目を水平に切って、上から見た図', 'A right eye cut across, seen from above'],
      cap: ['右目を水平に切って、上から見た図。', 'A right eye, cut across and seen from above.'],
      t: [[2, 4, '前', 'Front', '光が入る', 'light enters'], [70, 9, '網膜の外側', 'Outer retina', '桿体が多い', 'many rods'], [72, 41, '中心窩', 'Fovea', '錐体が集まる', 'packed with cones'], [71, 81, '盲点', 'Blind spot', '光を受け取れない', 'cannot sense light'], [29, 62, '網膜', 'Retina']],
      l: [[69.9, 16.5, 54.4, 23.1], [71.4, 49.2, 60.3, 49.2], [70.4, 86.6, 59.6, 63.8], [33, 71.4, 33, 83.6]] },
  ],
};
