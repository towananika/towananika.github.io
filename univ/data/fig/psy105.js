/* PSY 105 心理学概論Ⅰ：講の絵（2027-01-02 本人「覚えやすくまた教科書とかは絵があるので、それをつかったら」→ 見本を見て「すごいすてき」）。
   絵は Gemini で作り、文字は入れない。言葉はここに書いて、ページ側で重ねる（js/fig.js）。作り方と決まりは METHOD.md「講に絵を入れる」。
   形：講 → [{ at: ['b', 何番めの小見出し（0から）, 小見出しのあと何行めか（0＝すぐ下）] か ['m', 何番めの続きの節（0から）], f: ファイル, w, h: 大きさ, alt: [日, 英], cap: [日, 英],
     t: [[左%, 上%, 日, 英, 日の小さい字, 英の小さい字, 形（'w'＝白い札）], …], l: [[始めx, 始めy, 指す所x, y], …]（%） }] */
(window.TW_FIG = window.TW_FIG || {}).psy105 = {
  3: [
    { at: ['b', 2, 1], f: 'i3-groups', w: 1344, h: 756, alt: ['くじを引く人たち、寝る前にスマホを見る人、見ずに眠る人', 'People drawing lots, a person using a phone in bed, and a person sleeping without one'],
      cap: ['変えるのは、スマホを見るかどうかだけ。どちらの組になるかは、くじで決める。', 'Only one thing differs: the phone. A draw decides who goes into which group.'],
      t: [[4, 12, 'くじで分ける', 'Draw lots'], [37, 12, 'スマホを見る組', 'Phone group'], [71, 12, '見ない組', 'No-phone group']] },
  ],
  4: [
    { at: ['b', 0, 6], f: 'i4-mean', w: 1344, h: 756, alt: ['同じ高さの金貨を持つ6人と、背より高い金貨の塔を持つ大富豪が並んでいる', 'Six people with equal small piles of coins, and a very rich person with a tower of coins'],
      cap: ['7人の真ん中は、ふつうの人のまま。平均だけが、大富豪1人に引っぱられて高くなる。', 'The middle person is still an ordinary one. Only the mean is pulled up by one very rich person.'],
      t: [[36, 14, '中央値', 'Median', '真ん中の人の額', 'the middle person'], [62, 5, '平均', 'Mean', 'はね上がる', 'jumps up']], l: [[45, 35, 45, 43]] },
  ],
  5: [
    { at: ['b', 0, 2], f: 'i5-neuron', w: 1344, h: 756, alt: ['1つのニューロンと、少し離れた次の細胞', 'One neuron, and the next cell a small gap away'],
      cap: ['信号は、左から右へ進む。ニューロンの先と次の細胞の間には、少しすき間がある。', 'The signal travels from left to right. There is a small gap before the next cell.'],
      t: [[3, 4, '樹状突起', 'Dendrites', '受け取る', 'receive'], [27, 4, '細胞体', 'Cell body', '足し合わせる', 'adds up'], [41, 74, '髄鞘', 'Myelin', '軸索を包む', 'wraps the axon'], [55, 15, '軸索', 'Axon', '送る', 'sends'], [66, 74, '終末', 'Terminals', '次へ渡す', 'pass it on'], [83, 9, '次の細胞', 'Next cell']],
      l: [[10, 26, 12, 36], [31, 26, 24, 43], [46, 73, 45, 54], [58.5, 37, 58.5, 49], [72, 73, 81, 65], [90, 20, 89.5, 35]] },
  ],
  6: [
    { at: ['b', 0, 1], f: 'i6-brain', w: 1344, h: 756, alt: ['頭を横から見た図。前頭前野、扁桃体、小脳に色がついている', 'The head seen from the side, with the prefrontal cortex, amygdala and cerebellum colored'],
      cap: ['頭を左から見た図。扁桃体は、本当は表面ではなく、奥にある。', 'The head seen from the left. The amygdala really lies deep inside, not on the surface.'],
      t: [[2, 8, '前頭前野', 'Prefrontal cortex', '状況を確かめる', 'checks things'], [2, 78, '扁桃体', 'Amygdala', '速い警報', 'fast alarm'], [75, 62, '小脳', 'Cerebellum', '動きのずれを直す', 'corrects movement']],
      l: [[24, 20, 38, 28], [19, 79, 47.5, 45], [74, 68, 63, 58]] },
  ],
  7: [
    { at: ['b', 2, 1], f: 'i7-bag', w: 1344, h: 756, alt: ['荷物検査の係が、画面に映ったリュックの中を見て迷っている', 'A bag inspector looks at a backpack on a screen and hesitates'],
      cap: ['怪しい影がある。「あり」と言うかは、見分ける力と、どれくらい怪しければ言うかで決まる。', 'There is a doubtful shape. Whether the inspector says “yes” depends on how well they can tell, and on how sure they need to be.'],
      t: [[3, 5, '「あり」？「なし」？', '“Yes”? “No”?', '', '', 'w'], [52, 20, '刃物？', 'A blade?']], l: [[57.3, 34.7, 66.7, 49.2]] },
    { at: ['m', 2], f: 'i7-eye', w: 1044, h: 756, alt: ['右目を水平に切って、上から見た図', 'A right eye cut across, seen from above'],
      cap: ['右目を水平に切って、上から見た図。', 'A right eye, cut across and seen from above.'],
      t: [[2, 4, '前', 'Front', '光が入る', 'light enters'], [70, 9, '網膜の外側', 'Outer retina', '桿体が多い', 'many rods'], [72, 41, '中心窩', 'Fovea', '錐体が集まる', 'packed with cones'], [71, 81, '盲点', 'Blind spot', '光を受け取れない', 'cannot sense light'], [29, 62, '網膜', 'Retina']],
      l: [[69.9, 16.5, 54.4, 23.1], [71.4, 49.2, 60.3, 49.2], [70.4, 86.6, 59.6, 63.8], [33, 71.4, 33, 83.6]] },
  ],
  8: [
    { at: ['b', 1, 3], f: 'i8-depth', w: 1344, h: 756, alt: ['遠くへのびる道、並木、重なって見える2軒の家', 'A road running into the distance, a row of trees, and one house partly hiding another'],
      cap: ['片目で見ても、平らな絵でも、奥行きが分かる3つの手がかり。', 'Three cues to depth that work with one eye, even in a flat picture.'],
      t: [[11, 20, '重なり', 'Overlap', '隠すほうが手前', 'front hides back'], [42, 20, '集まる線', 'Meeting lines', '遠くで近づく', 'closer when far'], [71, 7, '大きさ', 'Size', '遠いほど小さい', 'smaller when far']],
      l: [[23, 39, 30.5, 57], [50, 39, 50, 67]] },
  ],
  9: [
    { at: ['b', 0, 3], f: 'i9-dog', w: 1344, h: 756, alt: ['左は、えさを前によだれを出す犬。右は、えさがなく、ベルの音でよだれを出す犬', 'Left: a dog drools at food. Right: the same dog drools at a bell, with no food'],
      cap: ['初めは、えさでだけ出ただ液が、くり返したあとは、ベルだけでも出る。', 'At first only food brings saliva. After many pairings, the bell alone does.'],
      t: [[4, 8, '初め：えさ → だ液', 'Before: food → saliva'], [53, 8, 'あと：ベル → だ液', 'After: bell → saliva']] },
  ],
  10: [
    { at: ['b', 1, 1], f: 'i10-recall', w: 1344, h: 756, alt: ['台所で用事を忘れて困る人と、部屋にもどって思い出した人', 'A person who forgot an errand in the kitchen, then remembers back in the bedroom'],
      cap: ['記憶は消えていなかった。部屋で見たものが、手がかりになった。', 'The memory was not gone. The things in the room worked as cues.'],
      t: [[14, 7, '何をしに来た？', 'Why am I here?', '', '', 'w'], [62, 7, '思い出した！', 'I remember!', '', '', 'w'], [77, 62, '手がかり', 'Cue']] },
  ],
  11: [
    { at: ['b', 1, 7], f: 'i11-salt', w: 1344, h: 756, alt: ['食卓で、手を差し出してたのむ人と、笑顔で食べつづける人', 'At a table, one person holds out a hand to ask; the other keeps eating with a smile'],
      cap: ['言葉の意味は分かっている。でも、塩は来ない。', 'The words were understood. But the salt does not come.'],
      t: [[12, 9, '「塩、取れる？」', '“Can you pass the salt?”', '', '', 'w'], [64, 9, '「取れるよ」', '“Yes, I can.”', '', '', 'w']] },
  ],
  12: [
    { at: ['b', 3, 1], f: 'i12-candle', w: 1344, h: 756, alt: ['左は、机の上のろうそく、マッチ、画びょうの入った箱。右は、壁にとめた箱の上で燃えるろうそく', 'Left: a candle, matches and a box of tacks. Right: the box tacked to the wall with the candle on it'],
      cap: ['ろうそくを壁に取りつける問題。箱を空にして壁にとめると、台になる。', 'The task is to fix the candle to the wall. Empty the box, tack it up, and it becomes a stand.'],
      t: [[7, 10, '箱は「入れ物」？', 'A box is a container?', '', '', 'w'], [60, 8, '箱は「台」にもなる', 'It can be a stand', '', '', 'w']] },
  ],
  13: [
    { at: ['b', 2, 3], f: 'i13-run', w: 1344, h: 886, alt: ['走る2人。1人は朝日と木を、もう1人はトロフィーとお金を思いうかべている', 'Two runners. One thinks of the sunrise and trees, the other of a trophy and money'],
      cap: ['外から見ると、同じ「走る」。でも理由は、楽しいからと、賞金のため。', 'From outside, both are just running. But one runs for fun, the other for the prize.'],
      t: [[17, 85, '内発的動機づけ', 'Intrinsic'], [61, 85, '外発的動機づけ', 'Extrinsic']] },
  ],
  14: [
    { at: ['b', 1, 6], f: 'i14-heart', w: 1344, h: 756, alt: ['胸に手を当てた同じ人の3つの場面。好きな人の前、つり橋の上、コーヒーを3杯飲んだあと', 'The same person, hand on chest, in three scenes: with someone they like, on a rope bridge, after three coffees'],
      cap: ['どれも、心臓はどきどき。何の気持ちかは、状況を見て決まることがある。', 'The heart pounds in all three. What we call the feeling can depend on the situation.'],
      t: [[6, 10, '恋？', 'Love?', '好きな人の前', 'with someone liked'], [38, 10, '恐れ？', 'Fear?', 'つり橋の上', 'on a rope bridge'], [69, 10, 'コーヒー？', 'Coffee?', '3杯飲んだあと', 'after three cups']] },
  ],
};
