/* 教養学科（Department of Liberal Arts）：2026-12-04 ひびき「いろんな学科の科目も勉強できるように」「教養学科としてカリキュラムおよび科目を追加」。
   アメリカのリベラルアーツ大学の形：1〜2年は広く（考える力・書く力・心理・経済・科学・歴史・哲学・統計…）、3〜4年はゼミと卒業研究。
   授業は「わかりやすい英語」（B1 くらい）。英語学科と同じ仕組み（受講申請・単位・成績・期末・学位）を使う。入学テストはない（言語の学科ではないので）。
   科目の番号は自分の番号（LA・PSY・ECO・SCI・HIS…）。unit.kind は英語学科と同じ（read：本文・語の説明・内容の問い）。
   本文はすべてオリジナル（AI と一緒に書いた）。広く教えられている考え方を、やさしい英語で。 */
(window.LANG_PACKS = window.LANG_PACKS || {}).la = {
  id: 'la', name: '教養', self: 'Liberal Arts', ui: 'en', tts: 'en-US', noPlace: true, content: true,
  pledge: 'I will learn a little every day. I will think with evidence and explain in my own words. I will not give up.',
  promise: 'いろんな分野を、英語で、自分の頭で考える。', promiseT: 'Many fields, one habit: think clearly, in English.',
  dept: '教養学科', deptT: 'Department of Liberal Arts',
  about: { motto: 'Lux et Nexus', mottoJ: '光と、つながり', mottoJT: 'Light and connection',
    vision: '言葉の光で、人と人がつながる世界。だれもが自分の力で、世界の人とつながれる未来。',
    visionT: 'A world where the light of language connects people, and anyone can reach the world on their own.',
    mission: 'できるだけ多くの学び手が、むだなく、高い学習成果を出せるようにする。心・社会・自然・歴史を広く学び、根拠で考え、自分の言葉で説明できる力を育てる。',
    missionT: 'Help as many learners as possible reach strong results, efficiently: learn widely about the mind, society, nature and history, think with evidence, and explain it in your own words.' },
  degrees: [
    { id: 'aa', title: '準学士（教養）', titleT: 'Associate of Arts in Liberal Arts', after: 4, total: 60, req: 30, maj: 12, gen: 9, core: ['hum100', 'la101', 'la105'] },
    { id: 'ba', title: '学士（教養）', titleT: 'Bachelor of Arts in Liberal Arts', after: 8, total: 120, req: 54, maj: 24, gen: 18, core: ['hum100', 'la101', 'la105', 'la301', 'la401'] }
  ],
  levels: [
    { id: 'S1', title: '1年 秋学期', titleT: 'Freshman · Fall', cefr: 'B1', subjects: [
      // 基礎の1科目（2026-12-04 ひびき「人間学や教養学など」「基礎の1科目を優先して」）：人間を、からだ・心・社会・意味の4つの目で見て、最後につなげる。教養学科の入口
      { id: 'hum100', code: 'HUM 100', title: '人間とは何か：教養への入口', titleT: 'Being Human: An Introduction to the Liberal Arts', credits: 3, cat: 'req', core: true,
        goals: [['Explain why liberal arts study many fields', ['lhm1'], ['c']], ['Describe humans as living animals', ['lhm2'], ['c']], ['Explain fast and slow thinking', ['lhm3'], ['c']], ['Explain why humans need each other', ['lhm4'], ['c']], ['Compare ideas of a good life', ['lhm5'], ['c']], ['Look at one question through many fields', ['lhm6'], ['c']], ['Know the key words', ['lhm1', 'lhm2', 'lhm3', 'lhm4', 'lhm5', 'lhm6'], ['w']]], units: [
        { id: 'lhm1', title: 'なぜ広く学ぶのか', titleT: 'Why study broadly?', icon: '🧭', kind: 'read',
          text: 'The words "liberal arts" come from Latin and mean the skills of a free person. In ancient times, these were the subjects a citizen needed to think, speak, and take part in public life. Today the idea is similar. A liberal arts education does not train you for one job. It trains you to learn anything, to judge evidence, and to understand people who are different from you. Many of the hardest problems, from climate change to loneliness, do not belong to one field. A doctor who understands economics, or an engineer who understands psychology, often sees what specialists miss. People sometimes describe the goal as a T shape: deep knowledge in one area, and a wide base that connects to many others.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas about liberal education.',
          gloss: [['citizen', '市民', 3, 'a person who belongs to a country or city and takes part in it'], ['specialist', '専門家', 3, 'a person who knows a lot about one area'], ['field', '分野', 3, 'an area of study or work'], ['judge', '判断する', 3, 'to decide what you think after thinking carefully'], ['base', '土台', 2, 'the lowest part that holds up everything else']],
          qs: [
            { q: 'What did "liberal arts" first mean?', a: 'The skills of a free person', bad: ['Painting and music only', 'Training for one job', 'Rules for rich people'], star: 3 },
            { q: 'What does the T shape mean?', a: 'Deep knowledge in one area and a wide base connecting to others', bad: ['Studying only one subject', 'Learning everything equally', 'Working in a team of two'], star: 3 },
            { q: 'Why do many hard problems need broad study?', a: 'They do not belong to only one field.', bad: ['Specialists are always wrong.', 'Broad study is easier.', 'Jobs need no skills.'], star: 3 }
          ] },
        { id: 'lhm2', title: '生きものとしての人間', titleT: 'Humans as animals', icon: '🧬', kind: 'read',
          text: 'Before we are workers, students, or citizens, we are animals. Humans are one species, Homo sapiens, that appeared in Africa roughly 300,000 years ago. We share about 98 percent of our DNA with chimpanzees, and our bodies still carry our history. We crave sugar and fat because, for most of that history, food was scarce. We feel fear quickly because noticing danger kept our ancestors alive. Our bodies are built to walk long distances, not to sit for ten hours. Seeing ourselves as animals is not an insult. It helps explain why modern life can feel hard: our world changed very fast, but our bodies changed slowly. Good choices about food, sleep, and movement often mean working with our biology instead of against it.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in biology and human evolution. Numbers are rounded.',
          gloss: [['species', '種', 3, 'a group of living things that can have young together'], ['crave', '強く欲しがる', 2, 'to want something very much'], ['ancestor', '祖先', 3, 'a member of your family who lived long ago'], ['insult', '侮辱', 2, 'something said or done that is rude to someone'], ['biology', '生物学・からだのしくみ', 3, 'the study of living things, or how a body works']],
          qs: [
            { q: 'Why do humans crave sugar and fat?', a: 'For most of our history, food was scarce.', bad: ['Sugar is good for the brain.', 'Modern food has no taste.', 'Chimpanzees taught us.'], star: 3 },
            { q: 'Why can modern life feel hard, according to the text?', a: 'Our world changed fast, but our bodies changed slowly.', bad: ['Humans are not animals.', 'People walk too much.', 'Food is too scarce today.'], star: 3 },
            { q: 'What does the text suggest about good choices?', a: 'Work with our biology instead of against it.', bad: ['Ignore the body.', 'Sit as much as possible.', 'Eat only when afraid.'], star: 2 }
          ] },
        { id: 'lhm3', title: '速い考えと遅い考え', titleT: 'Fast and slow thinking', icon: '⚡', kind: 'read',
          text: 'Try this: a bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much is the ball? Many people quickly say ten cents. The right answer is five cents. Psychologists use puzzles like this to show that we have two ways of thinking. Fast thinking is automatic and effortless; it reads faces, drives a familiar road, and answers easy questions. Slow thinking is careful and tiring; it checks math, plans, and compares options. Most of the time, fast thinking serves us well. But it jumps to conclusions, and slow thinking is often too lazy to check. Knowing this helps. When a decision is important, or an answer feels too easy, it is worth asking your slow mind to take a second look.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in psychology (dual-process theory). The bat-and-ball puzzle is a well-known example.',
          gloss: [['automatic', '自動的な', 3, 'happening without you deciding or thinking'], ['effortless', '楽な', 2, 'needing no hard work'], ['familiar', 'なじみのある', 3, 'well known to you'], ['jump to conclusions', '早合点する', 3, 'to decide something too quickly, without enough facts'], ['lazy', 'なまけた', 3, 'not wanting to work or try']],
          qs: [
            { q: 'How much does the ball cost?', a: 'Five cents', bad: ['Ten cents', 'One dollar', 'One dollar and ten cents'], star: 2 },
            { q: 'What is a weakness of fast thinking?', a: 'It jumps to conclusions.', bad: ['It is always slow.', 'It cannot read faces.', 'It is very tiring.'], star: 3 },
            { q: 'When does the text suggest using slow thinking?', a: 'When a decision is important or an answer feels too easy', bad: ['Only when driving', 'Never; it is too tiring', 'When reading faces'], star: 3 }
          ] },
        { id: 'lhm4', title: 'ひとりでは生きられない', titleT: 'We need each other', icon: '🤝', kind: 'read',
          text: 'A human baby cannot survive alone for years, much longer than most animals. From the start, we depend on others. This is not only true for babies. Large studies have found that people with strong social ties tend to live longer, and that long-term loneliness can harm health about as much as smoking. Groups also shape what we believe and do, often without our noticing. In famous experiments, people gave obviously wrong answers to simple questions just because everyone else in the room did. Culture, the shared ways of living that a group passes down, gives us language, food, rules, and stories. It can be a source of strength and belonging. It can also make us distrust people outside our group. Understanding both sides is part of being human.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in psychology and sociology, including research on social ties and conformity.',
          gloss: [['depend on', '頼る', 3, 'to need someone or something to live or succeed'], ['social ties', '人とのつながり', 3, 'relationships with family, friends and others'], ['loneliness', '孤独', 3, 'the sad feeling of being alone'], ['culture', '文化', 3, 'the shared ways of living of a group'], ['belonging', '居場所の感覚', 2, 'the feeling of being part of a group']],
          qs: [
            { q: 'What did large studies find about social ties?', a: 'People with strong ties tend to live longer.', bad: ['Ties do not affect health.', 'Loneliness is good for health.', 'Only babies need others.'], star: 3 },
            { q: 'What did the famous group experiments show?', a: 'People may give wrong answers to match the group.', bad: ['Groups always find the right answer.', 'People ignore others.', 'Simple questions are hard.'], star: 3 },
            { q: 'What are the two sides of culture in the text?', a: 'It gives belonging, but can make us distrust outsiders.', bad: ['It is always good.', 'It is always bad.', 'It only means food and music.'], star: 3 }
          ] },
        { id: 'lhm5', title: 'よい人生とは', titleT: 'What is a good life?', icon: '🌱', kind: 'read',
          text: 'Philosophers have asked for thousands of years what makes a life go well. One answer is pleasure: a good life has more joy and less pain. Another, from the Greek thinker Aristotle, is flourishing: a good life means growing into your best self, using your abilities and acting well toward others. A third says a good life is one with meaning, connected to something larger than yourself, such as family, a community, or a cause. Modern happiness research adds data to these old ideas. Beyond having enough to meet basic needs, more money tends to raise happiness less than people expect, while close relationships, purpose, and a sense of control matter a lot. You do not have to pick one answer. But asking the question on purpose can change how you spend your days.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in philosophy and well-being research.',
          gloss: [['pleasure', '快楽・喜び', 3, 'the feeling of enjoying something'], ['flourishing', '開花・よく生きること', 3, 'growing well and becoming your best self'], ['meaning', '意味', 3, 'the purpose or importance of something'], ['community', '地域・共同体', 3, 'a group of people who live or share something together'], ['purpose', '目的', 3, 'the reason why you do something']],
          qs: [
            { q: 'What did Aristotle say a good life is?', a: 'Flourishing: growing into your best self', bad: ['Having as much pleasure as possible', 'Having a lot of money', 'Avoiding all other people'], star: 3 },
            { q: 'What does happiness research say about money?', a: 'Beyond basic needs, it raises happiness less than expected.', bad: ['More money always means more happiness.', 'Money never matters.', 'Only money matters.'], star: 3 },
            { q: 'What does the text suggest you do?', a: 'Ask the question on purpose, even without one final answer.', bad: ['Pick pleasure and ignore the rest.', 'Let others decide for you.', 'Stop thinking about it.'], star: 2 }
          ] },
        { id: 'lhm6', title: 'ひとつの問いを、いくつもの目で', titleT: 'One question, many lenses', icon: '🔭', kind: 'read',
          text: 'Why do so many people sleep too little? A biologist explains that sleep clears waste from the brain and stores memories, so lost sleep has real costs. A psychologist adds present bias: the show tonight feels more important than tomorrow’s energy. An economist points to incentives: long work hours and late-night apps are designed to hold our attention. A historian notes that electric light changed sleep only about 150 years ago, which is very recent for the human body. A philosopher asks what we value: is a busy life a good life? Each field sees part of the picture. Together they suggest better answers than any one alone, from personal habits to company rules. This is the heart of the liberal arts: one question, many lenses.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in biology, psychology, economics and history. Dates are rounded.',
          gloss: [['lens', 'レンズ・見方', 3, 'a way of looking at something'], ['waste', '不要なもの', 2, 'material that is not needed and should be removed'], ['attention', '注意', 3, 'the act of looking at or thinking about something'], ['recent', '最近の', 3, 'happening a short time ago'], ['value', '大切にする', 3, 'to think that something is important']],
          qs: [
            { q: 'What is the main idea of the text?', a: 'Different fields together give a fuller answer to one question.', bad: ['Biology alone can explain sleep.', 'People should never use apps.', 'History is the most important field.'], star: 3 },
            { q: 'What does the economist point to?', a: 'Incentives like long work hours and attention-grabbing apps', bad: ['How sleep stores memories', 'When electric light began', 'What makes a good life'], star: 3 },
            { q: 'Why does the historian’s point matter?', a: 'Electric light changed sleep very recently for the human body.', bad: ['People slept less in the past.', 'History explains brain waste.', 'Light helps memory.'], star: 2 }
          ] }
      ] },
      { id: 'la101', code: 'LA 101', title: '考える力', titleT: 'Thinking Clearly', credits: 3, cat: 'req', core: true,
        goals: [['Tell a claim from the evidence for it', ['lct1'], ['c']], ['Spot common mistakes in arguments', ['lct2'], ['c']], ['Explain why "together" does not mean "because"', ['lct3'], ['c']], ['Know the key words', ['lct1', 'lct2', 'lct3'], ['w']]], units: [
        { id: 'lct1', title: '主張と根拠', titleT: 'Claims and evidence', icon: '🔎', kind: 'read',
          text: 'Every day we hear claims: "This diet works." "Prices will fall next year." A claim is something a person says is true. Thinking clearly starts with one simple question: what is the evidence? Evidence is the information that supports a claim, such as data, a study, or something we can check for ourselves. Not all evidence is equal. One friend’s story is weak evidence; a careful study of thousands of people is much stronger. We should also ask who is making the claim and what they gain if we believe it. A company that sells a diet has a reason to say it works. None of this means we should doubt everything. It means we should believe things as strongly as the evidence allows, and change our minds when better evidence appears.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in critical thinking.',
          gloss: [['claim', '主張', 3, 'something a person says is true'], ['evidence', '根拠', 3, 'information that shows whether a claim is true'], ['data', 'データ', 3, 'facts and numbers collected to study something'], ['study', '研究', 2, 'careful work to find out facts about something'], ['doubt', '疑う', 2, 'to feel that something may not be true']],
          qs: [
            { q: 'What is the main idea of the text?', a: 'Believe a claim only as strongly as the evidence allows.', bad: ['Never believe any claim you hear.', 'Stories from friends are the best evidence.', 'Companies always tell the truth.'], star: 3 },
            { q: 'Which is the strongest evidence, according to the text?', a: 'A careful study of thousands of people', bad: ['One friend’s story', 'An advertisement', 'A famous person’s opinion'], star: 3 },
            { q: 'Why should we ask who is making a claim?', a: 'They may gain something if we believe it.', bad: ['Only experts can make claims.', 'It tells us the claim is false.', 'It saves time.'], star: 2 }
          ] },
        { id: 'lct2', title: 'よくある議論のまちがい', titleT: 'Common thinking traps', icon: '🪤', kind: 'read',
          text: 'Some arguments sound good but are broken inside. Thinkers call these fallacies. One common trap is attacking the person instead of the idea: "You cannot trust her plan; she failed in school." Her plan may still be good. Another is the false choice: "Either we ban cars, or the city will die." Usually there are more than two options. A third is the bandwagon: "Everyone is buying it, so it must be good." Many people can be wrong at the same time. There is also the slippery slope, which says one small step will surely lead to disaster, without showing how. Learning these names is useful, but the real goal is a habit: when an argument makes you feel strongly, slow down and ask whether the reasons really support the conclusion.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in logic and critical thinking.',
          gloss: [['argument', '議論・論証', 3, 'reasons given to show that something is true'], ['fallacy', '誤った推論', 3, 'a mistake in reasoning that makes an argument weak'], ['option', '選択肢', 3, 'one of the things you can choose'], ['conclusion', '結論', 3, 'what an argument says is true at the end'], ['disaster', '大惨事', 2, 'something very bad that causes great harm']],
          qs: [
            { q: 'What is the real goal of learning about fallacies?', a: 'To slow down and check whether the reasons support the conclusion', bad: ['To win every argument', 'To remember many names', 'To avoid talking with people'], star: 3 },
            { q: '"Either we ban cars, or the city will die." What trap is this?', a: 'A false choice', bad: ['A bandwagon', 'Attacking the person', 'Strong evidence'], star: 3 },
            { q: 'Why is "Everyone is buying it" a weak reason?', a: 'Many people can be wrong at the same time.', bad: ['Popular things are always bad.', 'Nobody buys good things.', 'It attacks a person.'], star: 2 }
          ] },
        { id: 'lct3', title: '一緒に起きる≠原因', titleT: 'Together is not "because"', icon: '🔗', kind: 'read',
          text: 'In summer, ice cream sales go up. So do drownings. Does ice cream make people drown? Of course not. Both rise because of a third thing: hot weather, which sends people to shops and to the water. When two things change together, we say they are correlated. Correlation can be a useful clue, but it is not proof that one thing causes the other. There may be a hidden third cause, the direction may be reversed, or it may be pure chance. Scientists often use experiments to find real causes. They split people into groups by chance, change one thing for one group only, and compare the results. When you read a headline like "Coffee drinkers live longer", ask: was this an experiment, or only a correlation?',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in statistics and research methods.',
          gloss: [['correlated', '相関がある', 3, 'changing together in a regular way'], ['cause', '原因・引き起こす', 3, 'to make something happen'], ['proof', '証明', 3, 'facts that show something is certainly true'], ['experiment', '実験', 3, 'a test done to find out what causes what'], ['reversed', '逆の', 2, 'going the opposite way']],
          qs: [
            { q: 'Why do ice cream sales and drownings rise together?', a: 'Hot weather causes both.', bad: ['Ice cream causes drowning.', 'Drowning makes people buy ice cream.', 'Shops are near the sea.'], star: 3 },
            { q: 'What is the main point of the text?', a: 'Two things changing together does not prove one causes the other.', bad: ['Correlation is always useless.', 'Coffee helps people live longer.', 'Experiments are not needed.'], star: 3 },
            { q: 'How do experiments help find real causes?', a: 'They change one thing for one group chosen by chance and compare.', bad: ['They ask people what they think.', 'They read many headlines.', 'They only use one person.'], star: 3 }
          ] }
      ] },
      { id: 'la105', code: 'LA 105', title: '考えるための文章', titleT: 'Writing to Think', credits: 3, cat: 'req', core: true,
        goals: [['Write one clear main point', ['lwr1'], ['c']], ['Build a paragraph that supports it', ['lwr2'], ['c']], ['Revise your own writing', ['lwr3'], ['c']], ['Know the key words', ['lwr1', 'lwr2', 'lwr3'], ['w']]], units: [
        { id: 'lwr1', title: '言いたいことを1つに', titleT: 'One clear main point', icon: '🎯', kind: 'read',
          text: 'Good writing begins before you write. Ask yourself: if the reader remembers only one sentence, what should it be? That sentence is your main point, often called a thesis. A strong thesis makes a claim that someone could disagree with. "Social media exists" is not a thesis; everyone agrees. "Schools should teach students how social media apps are designed to hold attention" is a thesis, because it takes a position. Put it early, usually at the end of the first paragraph, so the reader knows where you are going. Many writers find that they discover their real point while writing a first draft. That is normal. Writing is a way of thinking, not only a way of reporting what you already think.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in college writing.',
          gloss: [['thesis', '主張の文', 3, 'the main point a piece of writing argues for'], ['position', '立場', 3, 'what you think about a question'], ['draft', '下書き', 3, 'an early version of a piece of writing'], ['disagree', '反対する', 3, 'to have a different opinion'], ['discover', '見つける', 2, 'to find something for the first time']],
          qs: [
            { q: 'Which sentence is a thesis?', a: 'Cities should make public transport free for students.', bad: ['Cities have buses.', 'Many people live in cities.', 'This essay is about cities.'], star: 3 },
            { q: 'Where does the text suggest putting the thesis?', a: 'Early, usually at the end of the first paragraph', bad: ['Only in the title', 'In the last sentence', 'Nowhere; the reader should guess'], star: 2 },
            { q: 'What does "writing is a way of thinking" mean here?', a: 'You may find your real point while writing a draft.', bad: ['You should never write a draft.', 'Thinking is not needed for writing.', 'Writers only report facts.'], star: 3 }
          ] },
        { id: 'lwr2', title: '段落の組み立て', titleT: 'Building a paragraph', icon: '🧱', kind: 'read',
          text: 'A paragraph is a small argument. It usually starts with a topic sentence that says what the paragraph will prove. Next comes support: an example, a fact, or a short explanation. Then the writer explains how the support connects back to the point; many weak paragraphs skip this step and leave the reader to guess. Finally, a closing sentence can link to the next idea. Think of it as point, proof, and "so what". For example: "Short daily practice beats long weekly sessions. In one study, students who reviewed for ten minutes a day remembered more than students who studied for seventy minutes once a week. Spacing gives the brain time to strengthen memories, so small steps add up." One idea per paragraph keeps the reader with you.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in college writing. The study is a simplified example.',
          gloss: [['paragraph', '段落', 3, 'a group of sentences about one idea'], ['topic sentence', '中心文', 3, 'the sentence that says what a paragraph is about'], ['support', '裏づけ', 3, 'facts or examples that show a point is true'], ['connect', 'つなげる', 3, 'to show how two things are related'], ['strengthen', '強める', 2, 'to make something stronger']],
          qs: [
            { q: 'What step do many weak paragraphs skip?', a: 'Explaining how the support connects to the point', bad: ['The topic sentence', 'Using any examples', 'Writing more than one idea'], star: 3 },
            { q: 'What order does the text suggest?', a: 'Point, proof, and "so what"', bad: ['Proof, title, and question', 'Story, joke, and summary', 'Question, answer, and list'], star: 3 },
            { q: 'Why keep one idea per paragraph?', a: 'It keeps the reader with you.', bad: ['It makes paragraphs longer.', 'Teachers require it for grades.', 'It hides weak support.'], star: 2 }
          ] },
        { id: 'lwr3', title: '書き直す力', titleT: 'Revising your writing', icon: '✏️', kind: 'read',
          text: 'Professional writers rarely publish their first draft. Revising means seeing your writing again, as a reader would. Start big, not small. First check the whole piece: is the main point clear, and does every paragraph help it? Cut what does not. Then look at each paragraph: does it have a clear topic sentence and real support? Only after that should you fix sentences and spelling; there is no point polishing a sentence you will delete. A useful trick is to wait a day, then read your work aloud. Your ear catches long, confusing sentences that your eye misses. Another is to ask a friend to tell you, in one sentence, what your piece argues. If their answer is not your thesis, the draft needs work.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in college writing.',
          gloss: [['revise', '書き直す', 3, 'to change writing to make it better'], ['publish', '公開する', 2, 'to make writing available for people to read'], ['polish', '磨く', 2, 'to make small changes to improve something'], ['aloud', '声に出して', 3, 'in a voice that others can hear'], ['confusing', 'わかりにくい', 3, 'hard to understand']],
          qs: [
            { q: 'What should you check first when revising?', a: 'Whether the main point is clear and every paragraph helps it', bad: ['Spelling mistakes', 'The font and colors', 'The length of each word'], star: 3 },
            { q: 'Why read your work aloud?', a: 'Your ear catches confusing sentences your eye misses.', bad: ['It makes the draft shorter.', 'It is faster than reading.', 'Teachers listen to it.'], star: 2 },
            { q: 'A friend says your essay argues something different from your thesis. What does it mean?', a: 'The draft needs more work.', bad: ['The friend did not read it.', 'The essay is finished.', 'You should change friends.'], star: 3 }
          ] }
      ] },
      { id: 'psy101', code: 'PSY 101', title: '心理学入門', titleT: 'Introduction to Psychology', credits: 3, cat: 'req',
        goals: [['Explain how psychology studies the mind', ['lps1'], ['c']], ['Explain how memory works and fails', ['lps2'], ['c']], ['Explain what drives motivation', ['lps3'], ['c']], ['Know the key words', ['lps1', 'lps2', 'lps3'], ['w']]], units: [
        { id: 'lps1', title: '心理学とは', titleT: 'What psychology studies', icon: '🧠', kind: 'read',
          text: 'Psychology is the scientific study of the mind and behavior. That word "scientific" matters. People have always had ideas about why we act as we do, but many popular beliefs turn out to be false when tested. For example, many people believe that we use only ten percent of our brains; brain scans show we use nearly all of it. Psychologists test ideas by observing people, running experiments, and measuring results carefully. They study many areas: how children develop, how we see and remember, how groups influence us, and what helps people with mental health problems. Because people are complex, results are often stated as tendencies, not rules. A finding might be true for most people, most of the time, but not for every person.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in introductory psychology.',
          gloss: [['behavior', '行動', 3, 'the way a person or animal acts'], ['observe', '観察する', 3, 'to watch something carefully'], ['influence', '影響する', 3, 'to change how someone thinks or acts'], ['tendency', '傾向', 3, 'something that usually happens, but not always'], ['complex', '複雑な', 2, 'having many parts and hard to understand']],
          qs: [
            { q: 'What makes psychology different from popular beliefs?', a: 'It tests ideas with careful observation and experiments.', bad: ['It only uses famous opinions.', 'It never studies behavior.', 'It proves every belief is true.'], star: 3 },
            { q: 'What do brain scans show about the "ten percent" belief?', a: 'It is false; we use nearly all of our brains.', bad: ['It is true for most people.', 'We use only half of our brains.', 'Scans cannot measure it.'], star: 2 },
            { q: 'Why are results often stated as tendencies?', a: 'People are complex, so findings are not true for every person.', bad: ['Psychologists do not like rules.', 'Experiments always fail.', 'Tendencies are easier to spell.'], star: 3 }
          ] },
        { id: 'lps2', title: '記憶のしくみ', titleT: 'How memory works', icon: '🗃️', kind: 'read',
          text: 'Memory is not a video recorder. Psychologists describe three stages. First, information must be encoded, or taken in with attention; if you never noticed where you put your keys, you cannot remember it later. Next, it is stored, and the brain keeps strengthening important memories, especially during sleep. Finally, it is retrieved, or brought back when needed. Each stage can fail. Memories also change each time we recall them, which is why honest witnesses can be confidently wrong. The good news is that research gives clear study advice. Testing yourself works better than rereading, because retrieving a memory makes it stronger. Spreading practice over several days works better than cramming. And sleep is not wasted time; it is part of learning.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in cognitive psychology.',
          gloss: [['encode', '記憶に入れる', 3, 'to take information into memory'], ['store', '保存する', 3, 'to keep something for later'], ['retrieve', '思い出す・取り出す', 3, 'to bring information back from memory'], ['witness', '目撃者', 2, 'a person who sees something happen'], ['cram', '詰めこむ', 2, 'to study a lot in a short time just before a test']],
          qs: [
            { q: 'Why might you forget where you put your keys?', a: 'You never encoded it because you did not pay attention.', bad: ['The memory was stored too well.', 'You slept too much.', 'Keys are hard to see.'], star: 3 },
            { q: 'Which study method does the text recommend?', a: 'Testing yourself and spreading practice over days', bad: ['Rereading many times in one night', 'Studying without sleep', 'Only listening to lectures'], star: 3 },
            { q: 'Why can honest witnesses be wrong?', a: 'Memories change each time we recall them.', bad: ['They want to lie.', 'They never saw anything.', 'Memory works like a video.'], star: 3 }
          ] },
        { id: 'lps3', title: 'やる気はどこから', titleT: 'What drives motivation', icon: '🔥', kind: 'read',
          text: 'Why do we do what we do? Psychologists often separate two kinds of motivation. Extrinsic motivation comes from outside: money, grades, praise, or avoiding punishment. Intrinsic motivation comes from the activity itself: we do it because it is interesting or meaningful. Both are real, and both can help. But research suggests that intrinsic motivation tends to last longer and lead to deeper learning. One well-known theory says people feel motivated when three needs are met: autonomy, the feeling of choosing for yourself; competence, the feeling of getting better; and relatedness, the feeling of connection with others. A good class, job, or hobby feeds all three. When motivation is low, it is often worth asking which of the three is missing.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in psychology, including self-determination theory.',
          gloss: [['extrinsic', '外からの', 3, 'coming from outside, such as rewards'], ['intrinsic', '内からの', 3, 'coming from inside, from the activity itself'], ['autonomy', '自律', 3, 'the feeling of choosing for yourself'], ['competence', '有能感', 3, 'the feeling of being good at something'], ['relatedness', 'つながりの感覚', 2, 'the feeling of being connected to other people']],
          qs: [
            { q: 'Which is an example of intrinsic motivation?', a: 'Reading a book because the story is interesting', bad: ['Working for a bonus', 'Studying to avoid punishment', 'Running to win a prize'], star: 3 },
            { q: 'What three needs does the theory name?', a: 'Autonomy, competence and relatedness', bad: ['Money, grades and praise', 'Sleep, food and water', 'Speed, size and strength'], star: 3 },
            { q: 'What does the text suggest when motivation is low?', a: 'Ask which of the three needs is missing.', bad: ['Give up the activity.', 'Add more punishment.', 'Only think about money.'], star: 2 }
          ] }
      ] },
      { id: 'eco101', code: 'ECO 101', title: '身近な経済学', titleT: 'Economics in Everyday Life', credits: 3, cat: 'req',
        goals: [['Explain scarcity and opportunity cost', ['lec1'], ['c']], ['Explain how supply and demand set prices', ['lec2'], ['c']], ['Explain how incentives change behavior', ['lec3'], ['c']], ['Know the key words', ['lec1', 'lec2', 'lec3'], ['w']]], units: [
        { id: 'lec1', title: '希少性と機会費用', titleT: 'Scarcity and opportunity cost', icon: '⏳', kind: 'read',
          text: 'Economics begins with a simple fact: we cannot have everything. Time, money, and resources are limited, but our wants are not. Economists call this scarcity. Because of scarcity, every choice has a cost, and the real cost is not only the money you pay. It is the best thing you gave up. If you spend Saturday studying, the opportunity cost might be a day at the beach, or the money you could have earned at work. This idea helps explain many decisions. A student who leaves a good job to go to school pays not only tuition but also the salary they no longer receive. Thinking about opportunity cost does not tell you what to choose. It helps you see the full price of each option before you decide.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in introductory economics.',
          gloss: [['scarcity', '希少性', 3, 'not having enough of something for everyone’s wants'], ['resources', '資源', 3, 'things such as time, money and materials that we can use'], ['opportunity cost', '機会費用', 3, 'the value of the best thing you give up when you choose'], ['tuition', '授業料', 2, 'money paid to a school for teaching'], ['salary', '給料', 3, 'money paid regularly for work']],
          qs: [
            { q: 'What is opportunity cost?', a: 'The best thing you give up when you choose', bad: ['The price printed on an item', 'Money you find by chance', 'The cost of a bank loan'], star: 3 },
            { q: 'Why does every choice have a cost?', a: 'Time, money and resources are limited.', bad: ['Prices always rise.', 'Economists say so.', 'People want very little.'], star: 3 },
            { q: 'What is the full cost of leaving a job to study?', a: 'Tuition plus the salary you no longer earn', bad: ['Only the tuition', 'Only the books', 'Nothing, if you enjoy it'], star: 3 }
          ] },
        { id: 'lec2', title: '需要と供給', titleT: 'Supply and demand', icon: '⚖️', kind: 'read',
          text: 'Why do concert tickets cost more for famous bands, and why are strawberries cheap in summer? The answer is supply and demand. Demand is how much people want to buy at each price; when the price goes up, people usually buy less. Supply is how much sellers want to sell at each price; when the price goes up, sellers usually offer more. The market price tends to move toward the point where these two meet. If many people want tickets but the hall has few seats, the price rises. When strawberries are in season, farmers have plenty to sell, so the price falls. When something changes, such as a bad harvest or a new trend, one side moves, and the price moves with it. Prices are signals that tell buyers and sellers what is scarce.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in introductory economics.',
          gloss: [['demand', '需要', 3, 'how much people want to buy at each price'], ['supply', '供給', 3, 'how much sellers want to sell at each price'], ['market', '市場', 3, 'the place or system where people buy and sell'], ['harvest', '収穫', 2, 'the crops that farmers gather'], ['signal', '合図・信号', 2, 'something that gives information']],
          qs: [
            { q: 'Why are strawberries cheap in summer?', a: 'Farmers have plenty to sell, so supply is high.', bad: ['Nobody wants strawberries in summer.', 'The government sets the price.', 'Strawberries taste worse in summer.'], star: 3 },
            { q: 'What usually happens to demand when the price goes up?', a: 'People buy less.', bad: ['People buy more.', 'Nothing changes.', 'Sellers buy it.'], star: 3 },
            { q: 'What does the text call prices?', a: 'Signals that show what is scarce', bad: ['Rules made by banks', 'Random numbers', 'Taxes on buyers'], star: 2 }
          ] },
        { id: 'lec3', title: 'インセンティブ', titleT: 'Incentives', icon: '🥕', kind: 'read',
          text: 'An incentive is anything that changes the costs or benefits of a choice, and people respond to incentives. A tax on sugary drinks makes them more expensive, and people buy fewer. A free coffee after ten visits brings customers back. But incentives can also backfire. In one famous story, a city paid people for every dead rat they brought in, hoping to reduce the rats. Some people started raising rats to collect the money. Economists say that when a number becomes a target, people may chase the number instead of the goal. A school that rewards teachers only for test scores may get more test practice and less real learning. Good incentive design starts by asking: what will people actually do, not what we hope they will do?',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in economics. The rat story is a well-known example and is simplified here.',
          gloss: [['incentive', 'インセンティブ・誘因', 3, 'something that makes people want to act in a certain way'], ['benefit', '利益', 3, 'something good that you get'], ['respond', '反応する', 3, 'to act because something happened'], ['backfire', '裏目に出る', 2, 'to have the opposite result of what was planned'], ['target', '目標の数字', 3, 'a number or result you try to reach']],
          qs: [
            { q: 'What went wrong with paying for dead rats?', a: 'People raised rats to collect the money.', bad: ['Nobody wanted the money.', 'The rats left the city.', 'The city ran out of rats.'], star: 3 },
            { q: 'What can happen when a number becomes a target?', a: 'People chase the number instead of the goal.', bad: ['The goal is always reached.', 'Numbers stop mattering.', 'People ignore it.'], star: 3 },
            { q: 'How does a tax on sugary drinks work as an incentive?', a: 'It raises the cost, so people buy fewer.', bad: ['It makes drinks taste better.', 'It gives drinks away free.', 'It hides the price.'], star: 2 }
          ] }
      ] },
      { id: 'sci101', code: 'SCI 101', title: '科学のしくみ', titleT: 'How Science Works', credits: 3, cat: 'gen', area: 'science',
        goals: [['Describe the steps of a scientific test', ['lsc1'], ['c']], ['Explain why results are checked by others', ['lsc2'], ['c']], ['Explain uncertainty in science', ['lsc3'], ['c']], ['Know the key words', ['lsc1', 'lsc2', 'lsc3'], ['w']]], units: [
        { id: 'lsc1', title: '仮説をためす', titleT: 'Testing an idea', icon: '🧪', kind: 'read',
          text: 'Science is less a list of facts than a way of finding things out. It often starts with a question: why do some plants grow faster than others? A scientist then offers a hypothesis, a possible answer that can be tested, such as "plants grow faster with more light." Next comes a fair test. Two groups of plants get the same water, soil, and temperature; only the light is different. This one changed factor is called the variable. If the plants with more light grow faster, the hypothesis is supported. If not, it is rejected, and that is also useful. A good hypothesis must be able to fail. "Plants grow faster when they feel happy" is hard to test, because we cannot measure a plant’s happiness.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas about the scientific method.',
          gloss: [['hypothesis', '仮説', 3, 'a possible answer that can be tested'], ['fair test', '公正な実験', 3, 'a test where only one thing is changed'], ['variable', '変数', 3, 'the thing that is changed or measured in a test'], ['reject', '退ける', 2, 'to decide that an idea is not right'], ['measure', '測る', 3, 'to find the size or amount of something']],
          qs: [
            { q: 'In a fair test, what should be different between the groups?', a: 'Only one factor, such as light', bad: ['Everything', 'Water, soil and light', 'Nothing at all'], star: 3 },
            { q: 'Why is "plants grow faster when they feel happy" a poor hypothesis?', a: 'We cannot measure a plant’s happiness, so it cannot be tested.', bad: ['Plants are always happy.', 'It is too short.', 'Scientists do not study plants.'], star: 3 },
            { q: 'What does the text say about a rejected hypothesis?', a: 'It is also useful.', bad: ['It is a waste of time.', 'It means the scientist failed.', 'It must be hidden.'], star: 2 }
          ] },
        { id: 'lsc2', title: '確かめ合う科学', titleT: 'Checking each other', icon: '🤝', kind: 'read',
          text: 'One scientist’s result is only a beginning. Before a study is published in a serious journal, other experts read it and look for problems. This is called peer review. It catches many mistakes, but not all. That is why replication matters: other teams repeat the study to see if they get the same result. When several teams find the same thing, our confidence grows. When they cannot, the original finding may have been a fluke. In recent years, some well-known findings in psychology and medicine failed to replicate, which led to better habits, such as sharing data and stating plans before collecting results. This is not a weakness of science. Science is built to correct itself, slowly, by checking and rechecking.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely reported discussions of peer review and replication.',
          gloss: [['journal', '学術誌', 3, 'a magazine where scientists publish their studies'], ['peer review', '査読', 3, 'checking of a study by other experts before it is published'], ['replication', '再現', 3, 'repeating a study to see if the result is the same'], ['confidence', '確信', 2, 'a feeling that something is true'], ['fluke', 'まぐれ', 2, 'something that happens by chance']],
          qs: [
            { q: 'What is replication?', a: 'Other teams repeating a study to check the result', bad: ['Copying another study’s words', 'Publishing in two journals', 'Reviewing your own work'], star: 3 },
            { q: 'Why does the text say science corrects itself?', a: 'Results are checked and rechecked by others.', bad: ['Scientists never make mistakes.', 'Journals publish everything.', 'One study is enough.'], star: 3 },
            { q: 'What happened after some findings failed to replicate?', a: 'Scientists adopted better habits, like sharing data.', bad: ['Science was stopped.', 'All journals closed.', 'Nothing changed.'], star: 2 }
          ] },
        { id: 'lsc3', title: '科学と不確かさ', titleT: 'Living with uncertainty', icon: '🌫️', kind: 'read',
          text: 'News reports often say "Scientists have proved..." But careful scientists rarely speak this way. They talk about how strong the evidence is. A weather forecast of seventy percent rain is not a failure if it stays dry; it means that on days like this, it rains about seven times in ten. Scientific knowledge works in a similar way. Some ideas, like the Earth going around the Sun, are supported by so much evidence that doubt is not reasonable. Others, especially new findings, are still uncertain. Uncertainty is not the same as ignorance. Knowing that a medicine helps about two people in three is valuable, even if we cannot say who the two will be. Good thinkers ask not "Is it proved?" but "How sure should we be, and why?"',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas about evidence and probability.',
          gloss: [['forecast', '予報', 3, 'a statement about what will probably happen'], ['uncertain', '不確かな', 3, 'not known for sure'], ['reasonable', '筋の通った', 3, 'fair and sensible'], ['ignorance', '無知', 2, 'not knowing about something'], ['valuable', '価値のある', 3, 'very useful or important']],
          qs: [
            { q: 'What does a 70% rain forecast mean?', a: 'On days like this, it rains about seven times in ten.', bad: ['It will rain for 70% of the day.', 'The forecast is wrong if it stays dry.', '70% of the city will get rain.'], star: 3 },
            { q: 'What question do good thinkers ask, according to the text?', a: '"How sure should we be, and why?"', bad: ['"Is it proved?"', '"Who said it?"', '"Is it in the news?"'], star: 3 },
            { q: 'Why is knowing a medicine helps two in three people valuable?', a: 'It is useful even if we cannot say who will be helped.', bad: ['It proves the medicine always works.', 'It shows science is ignorant.', 'It means one in three gets worse.'], star: 2 }
          ] }
      ] },
      { id: 'his101', code: 'HIS 101', title: 'ビッグヒストリー', titleT: 'Big History: From Stars to Cities', credits: 3, cat: 'gen', area: 'culture',
        goals: [['Describe how stars made the elements', ['lhi1'], ['c']], ['Explain what made humans different', ['lhi2'], ['c']], ['Explain how farming changed human life', ['lhi3'], ['c']], ['Know the key words', ['lhi1', 'lhi2', 'lhi3'], ['w']]], units: [
        { id: 'lhi1', title: '星から生まれた', titleT: 'Made in the stars', icon: '✨', kind: 'read',
          text: 'Big History tells the story of everything, from the beginning of the universe to today. About 13.8 billion years ago, the universe began in an event scientists call the Big Bang. At first there were only the simplest elements, mostly hydrogen and helium. Then gravity pulled gas together into stars. Inside stars, heat and pressure joined small atoms into larger ones, creating elements such as carbon and oxygen. When large stars died in huge explosions, they threw these elements into space. Much later, some of this material formed our Sun, the Earth, and eventually living things. The carbon in your body and the oxygen you breathe were made inside stars that died long before the Earth existed. In a real sense, we are made of star dust.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in astronomy and Big History. Dates are rounded.',
          gloss: [['universe', '宇宙', 3, 'everything that exists, including all stars and planets'], ['element', '元素', 3, 'a basic substance, such as oxygen or carbon'], ['gravity', '重力', 3, 'the force that pulls things toward each other'], ['pressure', '圧力', 2, 'the force of something pressing on something else'], ['explosion', '爆発', 2, 'a sudden, violent burst']],
          qs: [
            { q: 'Where were elements like carbon and oxygen made?', a: 'Inside stars', bad: ['In the oceans', 'During the Big Bang only', 'In the Earth’s center'], star: 3 },
            { q: 'What does "we are made of star dust" mean?', a: 'The elements in our bodies came from old stars.', bad: ['Humans can live in space.', 'Stars are made of people.', 'Dust falls from the sky every day.'], star: 3 },
            { q: 'What pulled gas together into stars?', a: 'Gravity', bad: ['Wind', 'Fire', 'Water'], star: 2 }
          ] },
        { id: 'lhi2', title: '人間らしさ', titleT: 'What made humans different', icon: '🗣️', kind: 'read',
          text: 'Many animals use tools, and some can learn simple signals. So what made humans so different? Many researchers point to collective learning. Humans can share ideas through language in great detail, and those ideas can be kept and improved by the next generation. A clever chimpanzee’s discovery may die with it. A human discovery, like how to make fire or a better spear, can spread through a group and be passed down for thousands of years. Each generation starts where the last one stopped. Over time, small improvements added up. This is why human knowledge grows faster and faster, while other animals live much as their ancestors did. Writing, printing, and the internet later made collective learning even faster.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in Big History and anthropology.',
          gloss: [['collective', '集団の', 3, 'done or shared by a group of people'], ['generation', '世代', 3, 'all the people born around the same time'], ['spread', '広がる', 3, 'to move to more places or people'], ['ancestor', '祖先', 2, 'a person in your family who lived long ago'], ['improvement', '改良', 3, 'a change that makes something better']],
          qs: [
            { q: 'What is collective learning?', a: 'Sharing and keeping ideas so each generation can build on them', bad: ['Learning alone without help', 'Using tools like other animals', 'Forgetting old ideas'], star: 3 },
            { q: 'Why can a chimpanzee’s discovery be lost?', a: 'It cannot be shared and passed down in detail.', bad: ['Chimpanzees never discover anything.', 'Other chimpanzees hide it.', 'It is written down wrong.'], star: 3 },
            { q: 'What made collective learning even faster later?', a: 'Writing, printing and the internet', bad: ['Better spears', 'Living in caves', 'Hunting alone'], star: 2 }
          ] },
        { id: 'lhi3', title: '農業と都市', titleT: 'Farming and the first cities', icon: '🌾', kind: 'read',
          text: 'For most of human history, people lived in small groups that moved to hunt and gather food. Then, about 10,000 years ago, people in several parts of the world began farming. Growing crops and keeping animals produced much more food from the same land. Groups could stay in one place, and populations grew. Surplus food meant not everyone had to farm; some people became potters, soldiers, priests, or traders. Villages grew into the first cities, and with them came new inventions: writing to keep records, laws, money, and governments. But farming also brought problems. Diets became less varied, diseases spread more easily in crowded places, and differences between rich and poor grew. Like many big changes, farming brought both gains and costs.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in world history. Dates are rounded.',
          gloss: [['crop', '作物', 3, 'a plant grown by farmers for food'], ['population', '人口', 3, 'the number of people living in a place'], ['surplus', '余り', 3, 'more than what is needed'], ['invention', '発明', 3, 'something new that someone creates'], ['varied', 'さまざまな', 2, 'having many different kinds']],
          qs: [
            { q: 'Why could some people stop farming in early cities?', a: 'There was surplus food.', bad: ['Farming was banned.', 'There were no crops.', 'Everyone became a soldier.'], star: 3 },
            { q: 'Which was a problem that farming brought?', a: 'Diseases spread more easily in crowded places.', bad: ['There was less food overall.', 'People had to move every day.', 'Writing disappeared.'], star: 3 },
            { q: 'What is the main idea of the text?', a: 'Farming changed human life, with both gains and costs.', bad: ['Farming only made life worse.', 'Cities came before farming.', 'Hunting is better than farming.'], star: 3 }
          ] }
      ] },
      // 言語学と声（2026-12-04 ひびき「言語学、呼吸法とか」「おなじ発音なのに何となく違うことについてとか」）：言葉のしくみ → 同じ音が違って聞こえる理由（息・長さ・強さ・リズム）→ つながる音と抑揚 → 息と声。短い版（4講）
      { id: 'lin110', code: 'LIN 110', title: '言葉と声：言語学への入口', titleT: 'Language and Voice: An Introduction to Linguistics', credits: 3, cat: 'maj',
        goals: [['Explain what linguistics studies', ['lln1'], ['c']], ['Explain why the "same" sound can sound different', ['lln2'], ['c']], ['Explain linking, weak forms and intonation', ['lln3'], ['c']], ['Use breath to speak clearly and calmly', ['lln4'], ['c']], ['Know the key words', ['lln1', 'lln2', 'lln3', 'lln4'], ['w']]], units: [
        { id: 'lln1', title: '言葉を科学する', titleT: 'What linguists study', icon: '🗣️', kind: 'read',
          text: 'Linguistics is the scientific study of language. A linguist does not ask whether a sentence is "good" or "bad." Instead, a linguist asks how people actually speak and why. Linguists look at language in layers. Phonetics studies the sounds we make with our mouth, throat and breath. Phonology studies how each language organizes those sounds into a system. Grammar, or syntax, studies how words are put together into sentences. Semantics studies meaning, and pragmatics studies how meaning changes with the situation: "It is cold in here" can be a fact or a polite request to close the window. Every human language, spoken or signed, has all of these layers. No language is more primitive than another. Children learn any of them easily, which suggests the human brain is ready for language from birth.',
          src: 'Original text written for Towana Academy (AI-assisted), based on ideas widely taught in introductory linguistics.',
          gloss: [['linguistics', '言語学', 3, 'the scientific study of language'], ['phonetics', '音声学', 3, 'the study of speech sounds and how we make them'], ['syntax', '統語論（文の組み立て）', 3, 'how words are put together into sentences'], ['pragmatics', '語用論', 3, 'how meaning changes with the situation'], ['primitive', '原始的な', 2, 'simple and not developed']],
          qs: [
            { q: 'What does a linguist mainly ask?', a: 'How people actually speak and why', bad: ['Which sentences are bad', 'Which language is the best', 'How to spell every word'], star: 3 },
            { q: 'Which layer studies how meaning changes with the situation?', a: 'Pragmatics', bad: ['Phonetics', 'Syntax', 'Spelling'], star: 3 },
            { q: 'What does the text say about all human languages?', a: 'Each one has sounds, grammar and meaning, and none is more primitive.', bad: ['Only spoken languages have grammar.', 'Some languages have no system.', 'Adults learn them more easily than children.'], star: 3 }
          ] },
        { id: 'lln2', title: '同じ音なのに、なぜか違う', titleT: 'Same sound, different feel', icon: '👂', kind: 'read',
          text: 'Have you ever said an English word with the right sounds, but it still sounded a little foreign? Often the difference is not in the letters but in small details. The first is breath. In English, p, t and k at the start of a stressed syllable come with a small puff of air: hold a paper in front of your mouth and say "pin," and the paper moves. Without the puff, "pin" can sound like "bin." The second is length. English vowels get longer before b, d and g: the vowel in "bead" is longer than in "beat." Listeners use this length, more than the last consonant, to hear the difference. The third is stress and rhythm. English makes stressed syllables long, loud and clear, and squeezes the others short. If every syllable gets the same time, as in Japanese or Korean, the words are correct but the music is not. Fixing these details often helps more than fixing single sounds.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught facts of English phonetics (aspiration, vowel length, stress timing).',
          gloss: [['aspiration', '気音（息の破裂）', 3, 'a small puff of air after a sound like p, t or k'], ['syllable', '音節', 3, 'a part of a word with one vowel sound, like "wa-ter"'], ['stress', '強勢（アクセント）', 3, 'saying one syllable longer, louder and clearer'], ['rhythm', 'リズム', 3, 'the pattern of strong and weak beats in speech'], ['vowel', '母音', 3, 'a sound like a, e, i, o, u made with an open mouth']],
          qs: [
            { q: 'Why can "pin" sound like "bin"?', a: 'The small puff of air after p is missing.', bad: ['The vowel is too long.', 'The word has no stress.', 'The n is too quiet.'], star: 3 },
            { q: 'How do listeners hear the difference between "bead" and "beat"?', a: 'Mostly by the length of the vowel', bad: ['Only by the last letter', 'By how loud the b is', 'By the speed of the sentence'], star: 3 },
            { q: 'Why can correct sounds still feel foreign?', a: 'Every syllable gets the same time, so the rhythm is not English.', bad: ['The letters are wrong.', 'English has no rhythm.', 'Stressed syllables are too clear.'], star: 3 }
          ] },
        { id: 'lln3', title: 'つながる音と、声の上がり下がり', titleT: 'Linking, weak forms and melody', icon: '🎵', kind: 'read',
          text: 'Native speakers do not say words one by one. They connect them. In "turn it off," the n and t slide into the next vowel, so it sounds like "tur-ni-toff." This is called linking. Small grammar words also become weak: "to" often sounds like "tuh," "and" like "n," and "can" like "kn." This is why textbook English and real conversation feel so different. The weak forms are not lazy; they push the important words forward, so the listener hears the message. Melody matters too. Intonation is the rise and fall of the voice. A falling tune often means "I am sure" or "I am finished." A rising tune can mean a question or "there is more." The same words, "You are coming," can be a statement or a question just by the tune. To sound natural, listen for the strong words and the shape of the melody, not every single sound.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught features of connected speech in English.',
          gloss: [['linking', '音の連結', 3, 'joining the end of one word to the start of the next'], ['weak form', '弱形', 3, 'a short, quiet way of saying a small word like "to" or "and"'], ['intonation', 'イントネーション（抑揚）', 3, 'the rise and fall of the voice when you speak'], ['statement', '平叙文（言い切り）', 2, 'a sentence that tells something, not a question'], ['melody', 'メロディー', 2, 'a pattern of high and low sounds']],
          qs: [
            { q: 'What happens in "turn it off"?', a: 'The words join together, like "tur-ni-toff."', bad: ['Each word is said separately.', 'The word "it" disappears completely.', 'The voice rises on every word.'], star: 3 },
            { q: 'Why do small words become weak?', a: 'So the important words stand out', bad: ['Because speakers are lazy', 'Because they have no meaning', 'Because textbooks say so'], star: 3 },
            { q: 'How can "You are coming" become a question?', a: 'By using a rising tune', bad: ['By adding linking', 'By making "are" stronger', 'By speaking faster'], star: 3 }
          ] },
        { id: 'lln4', title: '息が声をつくる', titleT: 'Breath makes the voice', icon: '🌬️', kind: 'read',
          text: 'Every word you say rides on breath. When you are nervous, your breathing becomes fast and shallow, high in the chest. Then your voice gets thin, you run out of air in the middle of a sentence, and you speak faster. Singers and actors train the opposite habit: slow, low breathing. Put a hand on your belly and breathe in through your nose for about four counts; your belly, not your shoulders, should move out. Then breathe out slowly while you speak. A longer, calm out-breath also tells the body to relax, which is why slow breathing is used to reduce stress. For speaking English, breath has a special job: stressed syllables need a strong push of air, and long sentences need planned pauses. Try this: before you speak, take one low breath, say one idea, pause, and breathe again. Short sentences with calm breaths often sound more confident than fast, perfect grammar.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught voice and breathing practice (diaphragmatic breathing) used in singing, acting and public speaking. Not medical advice.',
          gloss: [['shallow', '浅い', 3, 'not deep'], ['belly', 'おなか', 3, 'the front part of your body below the chest'], ['out-breath', '吐く息', 3, 'the air you let go out of your body'], ['pause', '間（ま）・ひと休み', 3, 'a short stop when you speak'], ['confident', '自信のある', 3, 'sure of yourself']],
          qs: [
            { q: 'What happens to the voice when breathing is fast and shallow?', a: 'It gets thin and you run out of air.', bad: ['It becomes deep and calm.', 'It gets louder and slower.', 'Nothing changes.'], star: 3 },
            { q: 'In low breathing, what should move out when you breathe in?', a: 'Your belly', bad: ['Your shoulders', 'Your chin', 'Your hands'], star: 3 },
            { q: 'What does the text suggest before you speak?', a: 'Take one low breath, say one idea, then pause.', bad: ['Speak as fast as possible.', 'Hold your breath until the end.', 'Fix every grammar mistake first.'], star: 3 }
          ] }
      ] },
      // 経済心理学：ひびきの学習ページの「経済心理学」1〜4講（損失回避・同調・アンカリング・現在バイアス）と同じ流れを、やさしい英語で（2026-12-04 ひびき「さっきの科目を追加して」）
      { id: 'eco120', code: 'ECO 120', title: '経済心理学', titleT: 'Economic Psychology', credits: 3, cat: 'maj',
        goals: [['Explain why losses feel bigger than gains', ['lep1'], ['c']], ['Explain why people follow the crowd', ['lep4'], ['c']], ['Explain anchoring and other mental shortcuts', ['lep5'], ['c']], ['Explain how framing changes choices', ['lep2'], ['c']], ['Explain present bias and how to work with it', ['lep3'], ['c']], ['Know the key words', ['lep1', 'lep4', 'lep5', 'lep2', 'lep3'], ['w']]], units: [
        { id: 'lep1', title: '損は大きく感じる', titleT: 'Losses loom larger', icon: '📉', kind: 'read',
          text: 'Imagine two offers. In the first, you get $50 for sure. In the second, a coin is flipped: heads you win $100, tails you get nothing. Most people take the sure $50. Now imagine you must lose money: lose $50 for sure, or flip a coin to lose $100 or nothing. Suddenly many people choose the gamble. Economic psychology explains this with loss aversion: losses feel roughly twice as strong as equal gains. We play safe to protect gains, but take risks to avoid a sure loss. This helps explain why investors often sell winning stocks too early and hold losing ones too long. Knowing this does not remove the feeling. But it lets us notice it, and set simple rules in advance, before the feeling arrives.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in behavioral economics (prospect theory). The numbers are rough averages from research. Not financial advice.',
          gloss: [['for sure', '確実に', 3, 'certainly; without any doubt'], ['gamble', '賭け', 3, 'a choice where you might win or lose'], ['loss aversion', '損失回避', 3, 'the tendency to feel losses more strongly than gains'], ['investor', '投資家', 2, 'a person who puts money into something to make a profit'], ['in advance', '前もって', 3, 'before something happens']],
          qs: [
            { q: 'What is loss aversion?', a: 'Losses feel stronger than gains of the same size.', bad: ['People never take risks.', 'People like losing money.', 'Gains feel twice as strong as losses.'], star: 3 },
            { q: 'Facing a sure loss, what do many people choose?', a: 'The gamble', bad: ['The sure loss', 'To ask a friend', 'To win $100 for sure'], star: 3 },
            { q: 'What does the text suggest doing about loss aversion?', a: 'Notice it and set simple rules in advance.', bad: ['Ignore all feelings.', 'Never invest.', 'Always take the gamble.'], star: 2 }
          ] },
        { id: 'lep4', title: 'みんなに合わせる心', titleT: 'Following the crowd', icon: '🐑', kind: 'read',
          text: 'In a classic 1950s experiment, people compared the lengths of lines, a task almost nobody gets wrong alone. But when seven other people in the room, secretly working for the researcher, all gave the same wrong answer, about three in four participants went along with the group at least once. We follow others for two reasons: the group might know something we do not, and we do not want to stand out. Psychologists call the first social proof: "many people do it, so it must be right." It is a useful shortcut, but not proof. In markets, the same pull creates herding, when investors buy because everyone else is buying, pushing prices far above real value. The experiment had good news too: when even one other person gave the right answer, people followed the group much less.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in social psychology (the Asch conformity experiments) and behavioral finance. Numbers are rounded. Not financial advice.',
          gloss: [['conformity', '同調', 3, 'changing what you say or do to match a group'], ['social proof', '社会的証明', 3, 'the feeling that what many people do must be right'], ['stand out', '目立つ', 3, 'to be easy to notice because you are different'], ['herding', '群集行動', 3, 'when many investors copy each other and move the same way'], ['participant', '参加者', 2, 'a person who takes part in something']],
          qs: [
            { q: 'What happened in the line experiment?', a: 'Many people gave a wrong answer to match the group.', bad: ['Nobody ever made a mistake.', 'People refused to answer.', 'The group always chose the right line.'], star: 3 },
            { q: 'What is herding in markets?', a: 'Investors buying because everyone else is buying', bad: ['Farmers selling animals', 'Banks lending money', 'Prices falling to real value'], star: 3 },
            { q: 'What reduced conformity in the experiment?', a: 'One other person giving the right answer', bad: ['A larger group', 'A harder question', 'Paying people more'], star: 3 }
          ] },
        { id: 'lep5', title: '最初の数字にひっぱられる', titleT: 'Anchors and mental shortcuts', icon: '⚓', kind: 'read',
          text: 'Our fast mind uses shortcuts to answer quickly. Most of the time they help, but they have patterns of error. One is anchoring: the first number we see pulls our later judgment toward it. A jacket marked "was $300, now $150" feels like a bargain, even if it was never worth $300. In experiments, even a random number, like the last digits of a phone number, changed how much people said they would pay for a product. Another shortcut is availability: events that are easy to remember feel more common. After news of a plane crash, many people fear flying, though driving is far more dangerous. A third is confirmation bias: we look for information that agrees with what we already believe. Before a big money decision, a simple habit helps: ask where your first number came from.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in psychology and behavioral economics (heuristics and biases). Not financial advice.',
          gloss: [['anchoring', 'アンカリング', 3, 'when the first number you see pulls your later judgment'], ['bargain', 'お買い得品', 3, 'something sold for less than its usual price'], ['availability', '思い出しやすさ', 3, 'how easily examples come to mind'], ['confirmation bias', '確証バイアス', 3, 'looking only for information that agrees with you'], ['random', 'でたらめな', 2, 'chosen by chance, without a plan']],
          qs: [
            { q: 'What is anchoring?', a: 'The first number we see pulls our later judgment.', bad: ['Remembering only bad news', 'Refusing to buy anything', 'Choosing the cheapest item'], star: 3 },
            { q: 'Why do many people fear flying after a crash in the news?', a: 'Easy-to-remember events feel more common.', bad: ['Flying is more dangerous than driving.', 'Planes cost more after a crash.', 'They saw a random number.'], star: 3 },
            { q: 'What habit does the text suggest before a big money decision?', a: 'Ask where your first number came from.', bad: ['Buy whatever is on sale.', 'Follow the news.', 'Decide as fast as possible.'], star: 2 }
          ] },
        { id: 'lep2', title: '言い方で選択が変わる', titleT: 'Framing', icon: '🖼️', kind: 'read',
          text: 'A doctor says a surgery has a ninety percent survival rate. Another says it has a ten percent death rate. The facts are the same, yet many more people choose the surgery when they hear the first version. This is the framing effect: the way information is presented changes our choices. Shops use it all the time. "Ninety-five percent fat-free" sounds healthier than "five percent fat". A price of $9.99 feels much cheaper than $10, even though the difference is one cent. Framing works because our minds react quickly to the first words and the feeling they bring. A simple defense is to reframe on purpose: when you hear one version, say the other version to yourself, and see whether your choice still feels the same.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in behavioral economics.',
          gloss: [['survival rate', '生存率', 3, 'the share of people who live after something'], ['present', '示す', 3, 'to show or give information in a certain way'], ['framing effect', 'フレーミング効果', 3, 'when the way a choice is described changes what people choose'], ['react', '反応する', 3, 'to act or feel because of something'], ['on purpose', 'わざと', 3, 'because you decided to, not by chance']],
          qs: [
            { q: 'What is the framing effect?', a: 'The way information is presented changes our choices.', bad: ['Doctors give wrong numbers.', 'Prices always end in .99.', 'Facts change over time.'], star: 3 },
            { q: 'Why does $9.99 feel cheaper than $10?', a: 'Our minds react quickly to the first number.', bad: ['It is much cheaper.', 'Shops lose money on it.', 'Tax is included.'], star: 3 },
            { q: 'What defense does the text suggest?', a: 'Say the other version to yourself and compare.', bad: ['Never buy anything on sale.', 'Only trust doctors.', 'Choose the first option you hear.'], star: 2 }
          ] },
        { id: 'lep3', title: '今がいちばん大事？', titleT: 'Present bias', icon: '⌛', kind: 'read',
          text: 'Would you take $100 today or $110 next week? Many people take the $100. But ask the same people to choose between $100 in a year or $110 in a year and a week, and most wait for the $110. The extra week is the same, but when the reward is right in front of us, now feels far more important. Economists call this present bias. It explains why we plan to start saving or exercising "next month", and why next month never seems to come. Good plans work with this bias instead of fighting it. Automatic savings move money before we can spend it. Small rewards for today’s effort make the future feel closer. And making the first step tiny, like one push-up, lowers the cost of starting now.',
          src: 'Original text written for Towana Academy (AI-assisted), based on widely taught ideas in behavioral economics. Not financial advice.',
          gloss: [['reward', 'ごほうび・報酬', 3, 'something good you get for doing something'], ['present bias', '現在バイアス', 3, 'the tendency to value now much more than later'], ['automatic', '自動の', 3, 'working by itself, without you deciding each time'], ['effort', '努力', 3, 'hard work to do something'], ['tiny', 'ごく小さい', 2, 'very small']],
          qs: [
            { q: 'What is present bias?', a: 'Valuing rewards now much more than later ones', bad: ['Liking presents more than money', 'Always waiting for bigger rewards', 'Forgetting the past'], star: 3 },
            { q: 'Why does "next month" never seem to come?', a: 'When the time comes, now feels more important again.', bad: ['Calendars are wrong.', 'People forget dates.', 'Saving is not possible.'], star: 3 },
            { q: 'Which plan works with present bias?', a: 'Setting up automatic savings', bad: ['Waiting until you feel ready', 'Making the first step very large', 'Removing all rewards'], star: 3 }
          ] }
      ] }
    ] },
    { id: 'S2', title: '1年 春学期', titleT: 'Freshman · Spring', cefr: 'B1', subjects: [
      { id: 'sta110', code: 'STA 110', title: 'みんなの統計', titleT: 'Statistics for Everyone', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'phi110', code: 'PHI 110', title: '哲学：大きな問い', titleT: 'Philosophy: Big Questions', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'lit110', code: 'LIT 110', title: '世界の物語', titleT: 'World Stories', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'bio110', code: 'BIO 110', title: 'からだの生物学', titleT: 'Biology of the Human Body', credits: 3, cat: 'gen', area: 'science', soon: true, units: [] },
      { id: 'soc110', code: 'SOC 110', title: '社会学入門', titleT: 'Introduction to Sociology', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'ant110', code: 'ANT 110', title: '文化人類学', titleT: 'Cultural Anthropology: Ways of Being Human', credits: 3, cat: 'maj', soon: true, units: [] }
    ] },
    { id: 'S3', title: '2年 秋学期', titleT: 'Sophomore · Fall', cefr: 'B2', subjects: [
      { id: 'eth201', code: 'PHI 201', title: '倫理学', titleT: 'Ethics: How Should We Live?', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'psy201', code: 'PSY 201', title: '社会心理学', titleT: 'Social Psychology', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'eco201', code: 'ECO 201', title: '世界とお金', titleT: 'Money, Markets and the World', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'his201', code: 'HIS 201', title: '近代の世界史', titleT: 'The Modern World', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'art201', code: 'ART 201', title: '芸術の見方', titleT: 'How to Look at Art', credits: 3, cat: 'gen', area: 'arts', soon: true, units: [] },
      { id: 'env201', code: 'ENV 201', title: '環境の科学', titleT: 'Environmental Science', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'hum230', code: 'HUM 230', title: '幸せとウェルビーイング', titleT: 'Happiness and Well-Being', credits: 3, cat: 'gen', area: 'society', soon: true, units: [] }
    ] },
    { id: 'S4', title: '2年 春学期', titleT: 'Sophomore · Spring', cefr: 'B2', subjects: [
      { id: 'dat210', code: 'DAT 210', title: 'データと社会', titleT: 'Data and Society', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'pol210', code: 'POL 210', title: '政治のしくみ', titleT: 'How Politics Works', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'cog210', code: 'PSY 210', title: '学びと脳', titleT: 'Learning and the Brain', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'phy210', code: 'SCI 210', title: '身近な物理', titleT: 'Physics of Everyday Things', credits: 3, cat: 'gen', area: 'science', soon: true, units: [] },
      { id: 'rel210', code: 'HUM 210', title: '世界の宗教', titleT: 'World Religions', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'mus210', code: 'ART 210', title: '音楽を聴く', titleT: 'Listening to Music', credits: 3, cat: 'gen', area: 'arts', soon: true, units: [] },
      { id: 'hum220', code: 'HUM 220', title: '人の一生と発達', titleT: 'Human Development Across Life', credits: 3, cat: 'maj', soon: true, units: [] }
    ] },
    { id: 'S5', title: '3年 秋学期', titleT: 'Junior · Fall', cefr: 'C1', subjects: [
      { id: 'la301', code: 'LA 301', title: 'ゼミ：問いを立てる', titleT: 'Seminar: Asking Good Questions', credits: 3, cat: 'req', core: true, soon: true, units: [] },
      { id: 'rm301', code: 'LA 302', title: '調べ方', titleT: 'Research Methods', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'beh301', code: 'ECO 301', title: '行動経済学', titleT: 'Behavioral Economics', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'his301', code: 'HIS 301', title: '東アジアと世界', titleT: 'East Asia and the World', credits: 3, cat: 'maj', soon: true, units: [] }
    ] },
    { id: 'S6', title: '3年 春学期', titleT: 'Junior · Spring', cefr: 'C1', subjects: [
      { id: 'jp350', code: 'LA 350', title: 'ジュニア論文', titleT: 'Junior Paper', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'dec350', code: 'PSY 350', title: '判断と意思決定', titleT: 'Judgment and Decision Making', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'phi350', code: 'PHI 350', title: '心の哲学', titleT: 'Philosophy of Mind', credits: 3, cat: 'maj', soon: true, units: [] },
      { id: 'hum350', code: 'HUM 350', title: '人間学ゼミ：生きる意味', titleT: 'Human Studies Seminar: Meaning and Mortality', credits: 3, cat: 'maj', soon: true, units: [] }
    ] },
    { id: 'S7', title: '4年 秋学期', titleT: 'Senior · Fall', cefr: 'C1', subjects: [
      { id: 'cap401', code: 'LA 410', title: '分野をつなぐ', titleT: 'Connecting the Fields', credits: 3, cat: 'req', soon: true, units: [] },
      { id: 'ai401', code: 'LA 420', title: 'AI と社会', titleT: 'AI and Society', credits: 3, cat: 'maj', soon: true, units: [] }
    ] },
    { id: 'S8', title: '4年 春学期', titleT: 'Senior · Spring', cefr: 'C1', subjects: [
      { id: 'la401', code: 'LA 490', title: '卒業研究', titleT: 'Senior Thesis', credits: 6, cat: 'req', core: true, soon: true, units: [] }
    ] }
  ]
};
