/* SCI 101（英語学科の科目 id 'sci'）教養：自然科学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の15こめ。BIO 110 と同じ形）。
   英語で学ぶ科目（CEFR B1+）なので、足すものも英語だけ（日本語の訳 LA_JA はこの科目にない）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w）。各講に2問足して5問（q。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（sc1・sc14 は3つ）＝30（x）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の1〜4つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（ガリレオ『新科学対話』英訳1914・オルムステッド『天文学についての手紙』・ティンダルの空の青の論文と『水の形』・
     ファラデー『ろうそくの科学』・ルクレティウス『物の本質について』英訳・ラザフォード（1924）・キュリー夫人『ピエール・キュリー』と博士論文英訳・
     ダーウィン『ビーグル号航海記』『種の起源』・ウィルキンスとフレミングとフローリーのノーベル賞講演・クマムシの総説（2024）・
     米国地質調査所『This Dynamic Earth』・ホイヘンス『光についての論考』・ヒース『ギリシャ数学史』）と
     📘 教科書（OpenStax の College Physics 2e・Astronomy 2e・Chemistry 2e・Biology 2e・Microbiology・Anatomy and Physiology 2e の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。B1+ の学習者はもっと時間がかかってよい。
     100年以上前の本は、その時代のまちがいもふくめて読み、今の教科書とくらべる。 */
(() => {
  const ID = 'sci', ED = '2027-03', PM = 10;
  const BK = { phys: ['College Physics 2e', 'college-physics-2e'], astro: ['Astronomy 2e', 'astronomy-2e'], chem: ['Chemistry 2e', 'chemistry-2e'],
    bio: ['Biology 2e', 'biology-2e'], micro: ['Microbiology', 'microbiology'], ap: ['Anatomy and Physiology 2e', 'anatomy-and-physiology-2e'] };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q) => [`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'];
  const QN = { 'conceptual-questions': 'Conceptual Questions', 'review-questions': 'Review Questions', 'thought-questions': 'Thought Questions', 'exercises': 'Exercises',
    'critical-thinking-questions': 'Critical Thinking Questions', 'short-answer': 'Short Answer', 'critical-thinking': 'Critical Thinking' };
  const RQ = 'Answer five of the questions in two or three sentences in your own words before checking the chapter again.';
  const qp = (b, ch, kind, m) => [`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ, 'tb'];
  const src = (t, url, m, q) => [t, url, m, q, 'src'];
  const RD = (...a) => ({ rd: a });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const NB = f => 'https://www.nobelprize.org/uploads/2018/06/' + f + '-lecture.pdf';
  const OLM = (n, t, m, q) => src(`Denison Olmsted, Letters on Astronomy (1840; revised 1855), Letter ${n}, "${t}"`, GB(40240), m, q);
  const TYN = (part, m, q) => src(`John Tyndall, Fragments of Science (1871), ${part}`, GB(24527), m, q);
  const D = {
    sc1: {
      w: ['Air pushes up against the wide, light paper much more than against the compact book, so the paper is slowed down.',
        'Galileo concluded that without air resistance, all objects would fall at the same rate, whatever their weight.',
        'The Moon has almost no air, so air resistance could not slow the feather and the test showed gravity alone.'],
      q: [['Why did Aristotle’s idea seem right for about two thousand years?', 'In everyday life air resistance makes light, spread-out things fall more slowly, so heavy things often do land first.', ['Because heavy things really do fall faster in a vacuum.', 'Because nobody had ever dropped two objects.', 'Because gravity was stronger in ancient times.'], 'Everyday experience includes air, which hides the real rule.'],
        ['A student drops a flat sheet of paper and a crumpled ball made from an identical sheet at the same moment. What will most likely happen, and why?', 'The crumpled ball lands first, because it has the same weight but meets much less air resistance.', ['They land together, because they weigh the same and air never matters.', 'The flat sheet lands first, because it is wider.', 'Neither falls, because paper is too light.'], 'Same weight, different shape: the difference comes from air, not from weight.']],
      x: [['In Galileo’s Two New Sciences (1638), Salviati imagines tying a heavy stone to a light one. If heavy things fell faster, the light stone should slow the heavy one down, yet the two together are heavier and should fall faster. What does this argument show?', 'Aristotle’s rule leads to a contradiction, so it cannot be right.', ['Light stones always speed up heavy ones.', 'Heavy stones fall twice as fast as light ones.', 'Stones cannot be tied together.'], 'A thought experiment can test an idea by showing it contradicts itself.'],
        ['Galileo’s character Sagredo says a cannon ball of 100 pounds dropped from 200 cubits does not land "a span" ahead of a musket ball of half a pound. What does the small difference that remains tell us?', 'Air causes a small difference even for heavy balls; in a vacuum the difference would disappear.', ['Heavier balls always fall a little slower.', 'The cannon ball was hollow.', 'Gravity is weaker for small objects.'], 'Real experiments include air; the ideal rule is for no air.'],
        ['Olmsted (1840) tells the famous story that Galileo dropped large and small weights from the Leaning Tower of Pisa in front of his critics. Galileo’s own Two New Sciences gives a thought experiment and a drop test reported by one of its speakers, but never mentions a public show at the tower of Pisa. How should a careful reader treat the tower story?', 'As a possible but uncertain story from later writers, and rely instead on what Galileo himself wrote and on later tests.', ['As proven, because it appears in an old book.', 'As proof that Galileo never did experiments.', 'As more reliable than Galileo’s own book.'], 'Check whether a famous story comes from the person’s own writing or from later retellings.']],
      f: { tr: 'Drop pairs of objects from the same height: a coin and a flat piece of paper, then the coin and the same paper crumpled into a ball, then the paper placed on top of a book. Write what happened each time and explain each result in two sentences.',
        tm: 'The coin beat the flat paper easily. The coin and the crumpled paper landed almost together, because crumpling reduced air resistance without changing the weight. When I put the paper on top of the book, they fell together, because the book pushed the air out of the way. So the difference was caused by air, not by weight, just as Galileo said.',
        refs: ['Galileo Galilei, Dialogues Concerning Two New Sciences (1638; trans. 1914)', 'NASA, The Apollo 15 Hammer-Feather Drop (1971)'] },
      ...RD(src('Galileo Galilei, Dialogues Concerning Two New Sciences (1638; trans. Henry Crew and Alfonso de Salvio, 1914), First Day, the passage on falling bodies (Edizione Nazionale pp. 105–116)', IA('dialoguesconcern010660mbp'), 36,
          'Find Salviati’s argument about tying two stones together. Write it as three steps. What does Simplicio say about wool and lead, and how does Salviati answer?'),
        OLM('XIII', 'Terrestrial Gravity', 27, 'What did Aristotle claim, according to Olmsted, and what demonstration does Olmsted say Galileo gave at Pisa? Compare this story with the passage you read in Two New Sciences: what does each source offer as evidence?'),
        src('NASA National Space Science Data Center, "The Apollo 15 Hammer-Feather Drop"', 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html', 3, 'Watch the short video. Why does the page say the feather fell at the same rate as the hammer?'),
        tb('phys', '2.7', 'Falling Objects', '2-7-falling-objects', 26, 'What is free fall? What is the value of the acceleration due to gravity near Earth, and why is it the same for all objects in a vacuum?'),
        qp('phys', 2, 'conceptual-questions', 15)),
      px: [['State Aristotle’s idea and Galileo’s idea about falling objects.', 'Aristotle: heavier objects fall faster. Galileo: without air, all objects fall at the same rate.', 'The key difference is air.'],
        ['What is air resistance?', 'The push of air against a moving object, which grows with speed and with the object’s surface area.', 'Shape matters.'],
        ['How did Galileo study falling without fast clocks?', 'He rolled balls down gentle slopes, which slowed the motion enough to time it.', 'Slopes "dilute" gravity.'],
        ['Why was the Moon a good laboratory for this test?', 'It has almost no air, so there is no air resistance.', 'Removing the variable.'],
        ['Explain why a skydiver falls faster with arms in than with arms out.', 'Arms in reduce surface area and air resistance, so the skydiver speeds up more.', 'Same weight, different air push.'],
        ['What does "all objects fall at the same rate" really mean?', 'In a vacuum, all objects speed up by the same amount each second, about 9.8 m/s per second near Earth.', 'It is about acceleration.']]
    },
    sc2: {
      w: ['Gas molecules scatter short blue waves much more than long red waves, so blue light reaches us from every part of the sky.',
        'At sunset, light passes through much more air, and most blue light is scattered out before it reaches you.',
        'The sun gives off less violet light, and our eyes are more sensitive to blue, so we see a blue sky.'],
      q: [['Why does the Moon have a black sky, even in daytime?', 'The Moon has almost no air, so there are no molecules to scatter sunlight across the sky.', ['Because the Moon is farther from the Sun.', 'Because the Moon’s dust absorbs blue light.', 'Because the Moon only has night.'], 'No air, no scattering, no blue sky.'],
        ['A photographer notices that distant mountains look bluish and hazy, while near trees look green. Which explanation fits this lecture best?', 'Air between her and the far mountains scatters blue light toward her, so more air adds a blue haze.', ['Mountains are made of blue rock.', 'Cameras cannot see the color green far away.', 'Distant objects give off their own blue light.'], 'The same scattering that colors the sky colors the air in front of far objects.']],
      x: [['In 1869 John Tyndall shone light through a tube where he made a very fine cloud of tiny particles. The cloud looked blue from the side. What did this experiment suggest?', 'Very small particles scatter blue light more than red, which can explain the blue sky.', ['The sky is blue because of water in the ocean.', 'Tiny particles absorb all blue light.', 'Clouds are always blue.'], 'A laboratory model of the sky.'],
        ['Tyndall thought the sky’s blue came mainly from tiny floating particles. Later physicists showed that the gas molecules of air themselves are enough. How should we read Tyndall today?', 'His experiment showed the right kind of process, scattering by things smaller than a light wave, but later work found the main scatterers are the air molecules.', ['His work was completely useless.', 'He proved the sky reflects the sea.', 'Later physicists showed there is no scattering.'], 'Science keeps the good part of an old idea and corrects the rest.']],
      f: { tr: 'Fill a clear glass with water and add a few drops of milk. Shine a phone flashlight through it in a dark room. Look at the glass from the side, then look through it at the light. Write what colors you see and explain them in three sentences.',
        tm: 'From the side the milky water looked slightly blue, and when I looked straight through it at the flashlight, the light looked orange-yellow. The tiny milk particles scatter blue light out to the sides more than red light. The light that goes straight through has lost some blue, so it looks warmer, like the sun at sunset.',
        refs: ['John Tyndall, "On the Blue Colour of the Sky" (1869), in Fragments of Science', 'Lord Rayleigh, papers on light scattering (1871)'] },
      ...RD(TYN('"On the Blue Colour of the Sky, and the Polarisation of Skylight" (1869)', 37, 'How did Tyndall make his "artificial sky"? What size of particles did he think were needed, and what did he notice about light scattered at right angles?'),
        TYN('"Scientific Use of the Imagination" (1870), the part on light waves and the colour of the sky', 37, 'Why does Tyndall say scientists need imagination? How does he use imagined waves and particles to explain the blue sky?'),
        tb('phys', '27.8', 'Polarization', '27-8-polarization', 24, 'Read the part on polarization by scattering. Why is light from the sky partly polarized? How does this connect to the blue sky?'),
        qp('phys', 27, 'conceptual-questions', 15)),
      px: [['Why does white sunlight contain all colors?', 'It is a mix of light of many wavelengths, which a prism or raindrop can spread out.', 'Rainbows show it.'],
        ['Which has a shorter wavelength, blue or red light?', 'Blue.', 'Shorter waves scatter more.'],
        ['Explain scattering in your own words.', 'When light hits tiny particles or molecules, some of it is sent off in new directions.', 'Light bounces off in all directions.'],
        ['Why are sunsets red and orange?', 'Sunlight crosses much more air, so blue is scattered away and mostly red and orange light reaches us.', 'Long path, less blue.'],
        ['Would the sky on Mars look the same as on Earth? Explain one reason.', 'No; Mars has thin air with lots of fine dust, so the scattering is different and the daytime sky looks yellow-brown.', 'Different air, different color.'],
        ['What did Tyndall’s experiment add to the explanation of the sky?', 'It showed in a laboratory that very small particles scatter blue light to the side, making a blue "sky" in a tube.', 'A model you can test.']]
    },
    sc3: {
      w: ['The Moon is always falling toward Earth, but its sideways speed carries it forward so far that it keeps missing.',
        'If the ball is fast enough, the curved ground falls away beneath it as fast as it falls, so it orbits.',
        'Astronauts and their station fall around Earth together, so nothing pushes against them and they feel weightless.'],
      q: [['Why does a satellite need a very high sideways speed but no engine to stay in orbit?', 'Gravity keeps pulling it inward; its sideways speed keeps it moving forward, and with almost no air nothing slows it down.', ['Because there is no gravity in space.', 'Because satellites are lighter than air.', 'Because the Sun pushes them around Earth.'], 'Orbit is falling plus moving sideways, with nothing to stop it.'],
        ['Suppose you could fire Newton’s cannon ball faster and faster. What happens at speeds much higher than orbital speed?', 'The ball’s path curves less than Earth does, so it moves away from Earth, and at a high enough speed it escapes completely.', ['It stops in mid-air.', 'It falls straight down faster.', 'It always lands on the opposite side of Earth.'], 'Too slow: it lands. Just right: it orbits. Too fast: it escapes.']],
      x: [['Olmsted (1840) explains Newton’s reasoning: at the Moon’s distance, about 60 times Earth’s radius, gravity is about 3,600 times weaker. Why 3,600?', 'Gravity weakens with the square of distance, and 60 × 60 = 3,600.', ['Because the Moon is 3,600 km away.', 'Because the Moon has 3,600 times less mass.', 'Because gravity stops at 3,600 km.'], 'The inverse-square law.'],
        ['The story of Newton’s apple comes from people who knew him late in life, and historians are not sure of the details. Why does the lecture say "Whether or not the apple was real, the idea was"?', 'What matters for science is the idea that the same gravity acts on an apple and the Moon, which Newton tested with calculations.', ['Because the apple story is proven false.', 'Because stories never matter in science.', 'Because apples fall differently from other objects.'], 'Separate a famous story from the evidence for an idea.']],
      f: { tr: 'Tie a small object (an eraser, a key) to a string and swing it in a circle above your head, carefully, outside. Then let go at one point. Draw where it flew. Write three sentences connecting what you saw to the Moon’s orbit.',
        tm: 'While I swung the eraser, the string pulled it toward my hand and it moved in a circle. When I let go, it flew off in a straight line, along the direction it was moving, not outward from the center. The string is like Earth’s gravity: without it, the Moon would also fly off in a straight line instead of curving around us.',
        refs: ['Isaac Newton, Principia (1687) and A Treatise of the System of the World (1728)', 'Denison Olmsted, Letters on Astronomy (1840)'] },
      ...RD(OLM('XIV', 'Sir Isaac Newton—Universal Gravitation—Figure of the Earth’s Orbit—Precession of the Equinoxes', 38, 'Write the steps of Newton’s reasoning about the Moon in your own words. How does Olmsted explain why a planet moves fast near the Sun and slowly far from it?'),
        tb('astro', '3.2', 'Newton’s Great Synthesis', '3-2-newtons-great-synthesis', 15, 'State Newton’s three laws in one sentence each. Which law explains why the Moon would move in a straight line without gravity?'),
        tb('astro', '3.3', 'Newton’s Universal Law of Gravitation', '3-3-newtons-universal-law-of-gravitation', 16, 'What two things does the force of gravity depend on? What happens to the force if the distance doubles?'),
        tb('astro', '3.4', 'Orbits in the Solar System', '3-4-orbits-in-the-solar-system', 5, 'What is the difference between a circular and an elliptical orbit?'),
        tb('phys', '6.6', 'Satellites and Kepler’s Laws: An Argument for Simplicity', '6-6-satellites-and-keplers-laws-an-argument-for-simplicity', 19, 'Why do satellites in low orbits move faster than satellites in high orbits?'),
        qp('astro', 3, 'review-questions', 15)),
      px: [['Explain why the Moon does not crash into Earth, using the words "falling" and "sideways".', 'The Moon is always falling toward Earth, but its sideways speed carries it forward, so it keeps missing.', 'Orbit = falling + moving sideways.'],
        ['Describe Newton’s cannon thought experiment in three steps.', 'Slow ball lands near; faster ball lands farther; fast enough and the ground curves away as fast as it falls, so it orbits.', 'A thought experiment.'],
        ['Why are astronauts weightless in a space station?', 'They and the station fall around Earth together, so the floor does not push on them.', 'Gravity is still there.'],
        ['How fast does the Moon move sideways, roughly?', 'About one kilometer per second.', 'Fast, but far away.'],
        ['If Earth’s gravity suddenly vanished, what would the Moon do?', 'It would move off in a straight line at its current speed.', 'Newton’s first law.'],
        ['Why is gravity weaker at the Moon’s distance than at Earth’s surface?', 'Gravity weakens with the square of distance; the Moon is about 60 Earth radii away, so gravity there is about 3,600 times weaker.', 'Inverse square.']]
    },
    sc4: {
      w: ['Conservation of energy means energy is never created or destroyed; it only changes from one form to another.',
        'Each body turns food energy into heat, so many bodies together warm a small room quickly.',
        'The brain is only about 2 percent of body weight but uses roughly a fifth of the body’s energy at rest.'],
      q: [['Why does your body give off heat even when you are sitting still?', 'Cells keep using food energy to stay alive, pump blood and breathe, and most of that energy ends up as heat.', ['Because muscles store heat for later.', 'Because sitting creates energy from nothing.', 'Because skin absorbs heat from the room.'], 'Energy changes form; much of it becomes heat.'],
        ['A classroom of 30 people stays warm in winter even with the heater off. About how much heat do they give off together, using the lecture’s numbers?', 'About 3,000 watts, like 30 old 100-watt light bulbs.', ['About 100 watts in total.', 'Almost nothing, because people are cold.', 'About 30 watts in total.'], '30 × 100 W = 3,000 W.']],
      x: [['In The Chemical History of a Candle (1861), Faraday says a man turns about seven ounces of carbon into carbonic acid (carbon dioxide) every day by breathing. Why does he compare breathing to a burning candle?', 'Both combine carbon with oxygen from the air, release carbon dioxide and give off heat.', ['Both produce light.', 'Both need wax.', 'Both happen only at night.'], 'Respiration is a slow, controlled kind of burning.'],
        ['A diet website claims that one hour of hard thinking for an exam "burns as many calories as a run". Using the lecture, how should you judge this?', 'Doubtful: the brain uses a lot of energy all the time, but hard thinking adds only a little extra, far less than running.', ['Correct, because the brain uses a fifth of all energy.', 'Correct, because thinking stops the heart.', 'It cannot be judged at all.'], 'Check a claim against measured numbers.']],
      f: { tr: 'Find the energy (in kcal) on the labels of three foods you eat often. Using the lecture’s rule (1 kcal heats 1 liter of water by about 1 °C), work out how many liters of water each could warm by 10 °C. Then write three sentences about what surprised you.',
        tm: 'A rice ball has 180 kcal, so in theory it could warm 18 liters of water by 10 °C. A can of cola has 140 kcal, enough for 14 liters. A slice of pizza has 290 kcal, enough for 29 liters. I was surprised that a small snack contains enough energy to warm a bathtub-sized amount of water a little, and it helped me see why my body stays warm all day.',
        refs: ['Michael Faraday, The Chemical History of a Candle (1861)', 'James Prescott Joule, papers on the mechanical equivalent of heat (1840s)'] },
      ...RD(src('Michael Faraday, The Chemical History of a Candle (1861), Lecture VI, "Carbon or Charcoal—Coal-Gas—Respiration and its Analogy to the Burning of a Candle"', GB(14474), 51,
          'What does Faraday show happens to carbon when a candle burns and when we breathe? Copy his numbers for a man, a cow and a horse. What is the main idea of his conclusion?'),
        tb('phys', '7.6', 'Conservation of Energy', '7-6-conservation-of-energy', 14, 'State the law of conservation of energy. Give two examples of energy changing form.'),
        tb('phys', '7.8', 'Work, Energy, and Power in Humans', '7-8-work-energy-and-power-in-humans', 8, 'What is the basal metabolic rate? Which organs use the most energy at rest?'),
        tb('ap', '24.6', 'Energy and Heat Balance', '24-6-energy-and-heat-balance', 6, 'How does the body keep its temperature steady? Name two ways it loses heat.'),
        tb('bio', '6.1', 'Energy and Metabolism', '6-1-energy-and-metabolism', 9, 'What is metabolism? What is the difference between building up and breaking down molecules?'),
        qp('phys', 7, 'conceptual-questions', 15)),
      px: [['State the conservation of energy in one sentence.', 'Energy is never created or destroyed; it only changes form.', 'The basic rule.'],
        ['List three forms that food energy becomes in your body.', 'Movement of muscles, work of the brain and organs, and heat.', 'Most becomes heat.'],
        ['About how much power does a resting adult body use?', 'About 100 watts, like an old light bulb.', 'A useful picture.'],
        ['What is one food calorie (kcal) in terms of water?', 'Enough energy to heat one liter of water by about 1 °C.', 'A practical definition.'],
        ['Why might a crowded train feel warm in winter?', 'Each person gives off about 100 W of heat, and many people together add a lot of heat to a small space.', 'Bodies as heaters.'],
        ['Why is "thinking hard burns lots of calories" mostly a myth?', 'The brain uses much energy all the time; extra effort adds only a small amount.', 'Always on, not much extra.']]
    },
    sc5: {
      w: ['Almost all particles went straight through, but a few bounced back, which nobody expected from a thin sheet.',
        'The bouncing showed that almost all of an atom’s mass is packed into a tiny, dense center, the nucleus.',
        'Electrons in our feet and in the floor repel each other strongly, so we do not pass through, even though atoms are mostly empty.'],
      q: [['Why did a few particles bounce back while most went straight through?', 'Most passed through empty space; a few came very close to a tiny, heavy nucleus and were pushed back by its strong charge.', ['The gold sheet had holes in some places.', 'The particles hit the electrons, which are very heavy.', 'Some particles were made of gold.'], 'Rare bounces mean a small, heavy target.'],
        ['Suppose an atom were enlarged to the size of a football stadium. Where would almost all its mass be?', 'In a nucleus about the size of a marble at the center.', ['Spread evenly across the whole stadium.', 'In the outer seats, with the electrons.', 'In the roof of the stadium.'], 'The nucleus is tiny but holds almost all the mass.']],
      x: [['Lucretius (about 55 BCE) argued that there must be "void", empty space, in things, because otherwise nothing could move. How is his idea similar to and different from Rutherford’s?', 'Both say matter contains much empty space; Lucretius reasoned from everyday observation, while Rutherford measured it with experiments.', ['They are the same, because Lucretius did experiments too.', 'Lucretius said atoms are full of electrons.', 'Rutherford proved there is no empty space.'], 'An old idea and a modern measurement can agree for different reasons.'],
        ['In his 1924 lecture, Rutherford describes an aluminium nucleus as containing "27 protons and 14 electrons". Today we say it has 13 protons and 14 neutrons. What does this show?', 'Even great scientists used models that were later improved; the neutron was discovered in 1932 and changed the picture of the nucleus.', ['Rutherford counted wrongly by accident.', 'Aluminium changed its structure after 1924.', 'Modern chemistry is less reliable than old physics.'], 'Models are updated when new evidence appears.']],
      f: { tr: 'Make a scale model on paper: if the nucleus is a 1 cm dot, the atom is about 1 km across. Find a place 500 m from your home on a map. Write three sentences explaining what this means for how "solid" your desk really is.',
        tm: 'If the nucleus were a 1 cm dot on my desk, the edge of the atom would be about 500 m away, near the train station. Almost everything in between is empty. My desk feels solid only because the electrons in its atoms push strongly against the electrons in my hand, not because it is filled with matter.',
        refs: ['Ernest Rutherford, "The Scattering of α and β Particles by Matter and the Structure of the Atom" (1911)', 'H. Geiger and E. Marsden (1909)', 'Lucretius, On the Nature of Things'] },
      ...RD(src('Lucretius, On the Nature of Things (about 55 BCE; trans. William Ellery Leonard, 1916), Book I, from "Substance is Eternal" to "Character of the Atoms"', GB(785), 36,
          'What reasons does Lucretius give that there must be empty space? What does he say atoms are like? Which of his arguments would a modern scientist still accept?'),
        src('Ernest Rutherford, The Natural and Artificial Disintegration of the Elements (Franklin Institute lecture, 1924)', GB(69551), 66,
          'How does Rutherford describe the size of the nucleus compared with the atom? How did he break up light nuclei? Find one statement that later discoveries changed.'),
        tb('chem', '2.2', 'Evolution of Atomic Theory', '2-2-evolution-of-atomic-theory', 13, 'How did Thomson’s model and Rutherford’s model differ? What result forced the change?'),
        qp('chem', 2, 'exercises', 15)),
      px: [['Describe the gold foil experiment in three sentences.', 'Researchers fired tiny positive particles at very thin gold foil. Most went straight through, but a few bounced back at sharp angles. This showed atoms have a tiny, dense nucleus.', 'Geiger and Marsden, around 1909.'],
        ['What is the nucleus?', 'The tiny, dense center of an atom that holds almost all its mass and its positive charge.', 'Protons and neutrons.'],
        ['Why was the result surprising?', 'People expected the particles to pass through a soft, evenly spread atom; bouncing back meant a hard, small center.', 'Rutherford compared it to a shell bouncing off tissue paper.'],
        ['Give the stadium comparison for the atom.', 'If an atom were a football stadium, the nucleus would be a marble in the middle.', 'Mostly empty.'],
        ['Why don’t we fall through the floor?', 'Electrons in our feet and in the floor repel each other strongly.', 'Electric forces.'],
        ['How can a model be "useful but wrong"? Use atoms as an example.', 'Older atom models explained some facts but not the gold foil results, so they were replaced by better ones.', 'Science updates models.']]
    },
    sc6: {
      w: ['As water freezes, hydrogen bonds hold its molecules in an open, honeycomb-like pattern that takes up more space, so ice is less dense.',
        'The ice layer works like a lid: it slows heat loss, so the water below stays liquid at about 4 °C.',
        'Water expands by about 9 percent when it freezes, so a full, closed bottle has no room and can crack.'],
      q: [['Why does a lake freeze from the top down rather than from the bottom up?', 'Water is densest at about 4 °C, so colder water and then ice stay on top, while the 4 °C water sinks to the bottom.', ['Because the sun warms the bottom of the lake.', 'Because fish keep the bottom warm.', 'Because ice is heavier than water.'], 'Density decides what floats and what sinks.'],
        ['A pipe in an empty holiday house bursts during a cold night. What is the most likely cause?', 'Water in the pipe froze and expanded, pushing on the pipe until it cracked.', ['Cold air shrank the pipe until it snapped.', 'The water boiled because of low pressure.', 'Ice is heavier than water and fell through the pipe.'], 'Freezing water expands with great force.']],
      x: [['Tyndall (1872) writes that water stops contracting as it cools at about 39 °F (about 4 °C), and that some writers called this a "perfectly exceptional arrangement" to protect fish. He then points out that other substances, such as cast iron and bismuth, also expand when they become solid. What is his point?', 'Water’s behaviour is unusual but not unique, so arguments built on it being a "solitary exception" were mistaken.', ['Water is the only substance that expands when it freezes.', 'Fish do not live in lakes.', 'Iron floats on water.'], 'Check whether something is really unique before building an argument on it.'],
        ['Tyndall warns that "the pleasure or comfort of a belief … is no guarantee of its truth". Which situation shows the same lesson?', 'A student loves a neat explanation of a result, but an experiment shows it is wrong, so she changes her view.', ['A student keeps a belief because it feels good.', 'A student refuses to look at new data.', 'A student believes whatever the oldest book says.'], 'Feelings about an idea are not evidence for it.']],
      f: { tr: 'Fill a small plastic cup exactly to the top with water, mark the level, and freeze it. Next day, compare the ice with the mark. Then put an ice cube into a glass of water and into a glass of cooking oil. Write what you saw and explain it in three sentences.',
        tm: 'The frozen water rose above the rim and made a small dome, so it had expanded. The ice cube floated in water, but in oil it sank, because ice is less dense than water but denser than oil. So "ice floats" is really a statement about comparing densities, not a rule that ice always floats in every liquid.',
        refs: ['John Tyndall, The Forms of Water in Clouds and Rivers, Ice and Glaciers (1872)', 'OpenStax Biology 2e, 2.2 Water'] },
      ...RD(src('John Tyndall, The Forms of Water in Clouds and Rivers, Ice and Glaciers (1872), § 11 "Architecture of Lake Ice" and §§ 45–47 on the changes of volume of water and the freezing of water, with § 49 "Sea Ice and Icebergs"', GB(63803), 29,
          'Describe Tyndall’s flask experiment. At what temperature does water reach its maximum density? Why does he criticise Count Rumford’s argument, and what other substances does he mention?'),
        tb('bio', '2.2', 'Water', '2-2-water', 22, 'Explain hydrogen bonds in water. List three properties of water that matter for life and say why.'),
        tb('chem', '10.1', 'Intermolecular Forces', '10-1-intermolecular-forces', 28, 'What are intermolecular forces? Why are hydrogen bonds stronger than most other forces between molecules?'),
        tb('phys', '13.2', 'Thermal Expansion of Solids and Liquids', '13-2-thermal-expansion-of-solids-and-liquids', 26, 'Find the part about water’s unusual expansion. Why does a lake not freeze solid in winter?'),
        qp('bio', 2, 'review-questions', 15)),
      px: [['Why is ice less dense than liquid water?', 'Hydrogen bonds lock molecules into an open pattern with more space between them.', 'Structure, not temperature alone.'],
        ['About how much less dense is ice than water?', 'About 9 percent.', 'That is why about 90 percent of an iceberg is under water.'],
        ['At what temperature is liquid water densest?', 'About 4 °C.', 'The bottom of a frozen lake stays near this temperature.'],
        ['Describe what would happen to lakes if ice sank.', 'Ice would collect at the bottom, lakes could freeze from the bottom up, and many might stay frozen much of the year.', 'Life would be much harder.'],
        ['Why can freezing water crack rocks?', 'Water in cracks expands when it freezes and pushes the rock apart.', 'Frost weathering.'],
        ['Is water the only substance that expands on freezing? What does this teach?', 'No; a few others do too, such as some metals. It teaches us to check claims of uniqueness.', 'Tyndall’s point.']]
    },
    sc7: {
      w: ['She won Nobel Prizes in two different sciences, physics in 1903 and chemistry in 1911, which no one else has done.',
        'She named polonium after Poland, the country where she was born.',
        'Radium and other substances she handled contaminated the notebooks, and they still give off radiation.'],
      q: [['Why did the Curies have to process tons of ore to get a tiny amount of radium?', 'The new elements made up far less than a millionth part of the ore, so huge amounts had to be separated by hand.', ['Because radium was hidden in water.', 'Because they wanted to sell the extra rock.', 'Because radium evaporates quickly.'], 'Rare elements need huge amounts of raw material.'],
        ['A museum wants to display one of Marie Curie’s notebooks. Which plan fits what the lecture says?', 'Keep it in a shielded, lead-lined case and give readers protective clothing and limited time.', ['Put it on an open table for visitors to touch.', 'Wash it with water to remove the radiation.', 'Wait a week until the radiation is gone.'], 'Radioactive contamination can last for a very long time.']],
      x: [['Marie Curie writes that she and Pierre chose pitchblende because it was more active than pure uranium oxide. Why was this clue so important?', 'Extra activity meant the ore must contain another, more radioactive substance, which led to new elements.', ['It proved pitchblende was pure uranium.', 'It meant uranium was not radioactive.', 'It showed radiation comes from sunlight.'], 'An unexpected measurement points to something unknown.'],
        ['Marie Curie describes evenings in the lab when their radium samples glowed and "stirred us with ever-new emotion and enchantment". What does this tell us about how they saw radiation at the time?', 'They saw it as wonderful and did not yet understand its danger, which explains why they handled samples without protection.', ['They knew it was dangerous and avoided it.', 'They thought it was a kind of electricity from the stove.', 'They wanted to hide the glow.'], 'Knowledge of risks often comes later than discovery.']],
      f: { tr: 'Write a short timeline (six dates) of Marie Curie’s work, from her move to Paris to her death. For each date, write one sentence on what happened. Then write two sentences on one thing scientists learned about safety from her story.',
        tm: '1891: moves to Paris to study. 1898: announces polonium (July) and radium (December). 1902: gets about a tenth of a gram of pure radium salt. 1903: Nobel Prize in Physics with Pierre Curie and Henri Becquerel. 1911: Nobel Prize in Chemistry. 1934: dies of an illness linked to radiation. Her story showed that radiation can harm the body slowly, so today people who work with it use shielding, distance and time limits.',
        refs: ['Marie Curie, Pierre Curie (1923)', 'Marie Curie, Radio-Active Substances (thesis, 1903; English 1904)'] },
      ...RD(src('Marie Curie, Pierre Curie (1923; trans. Charlotte and Vernon Kellogg), Chapter V, "The Dream Become a Reality. The Discovery of Radium"', GB(69617), 24,
          'Why did the Curies choose pitchblende? Describe the shed they worked in. When did they announce polonium and radium?'),
        src('Marie Curie, Radio-Active Substances (doctoral thesis, 1903; English translation 1904), Introduction and Chapter I', GB(60564), 36,
          'What did Becquerel discover? How did Curie measure radioactivity? Which minerals were more active than expected?'),
        tb('chem', '21.3', 'Radioactive Decay', '21-3-radioactive-decay', 35, 'What are alpha, beta and gamma radiation? What is a half-life? Explain with one example.'),
        tb('chem', '21.6', 'Biological Effects of Radiation', '21-6-biological-effects-of-radiation', 17, 'How does radiation damage living cells? What three things reduce exposure?'),
        qp('chem', 21, 'exercises', 15)),
      px: [['What is radioactivity?', 'Energy and particles given off when unstable atoms break down.', 'Curie named it.'],
        ['Which two elements did the Curies discover, and how was one named?', 'Polonium, named after Poland, and radium.', 'Both in 1898.'],
        ['Why is Marie Curie’s Nobel record special?', 'She is the only person to win Nobel Prizes in two different sciences.', 'Physics 1903, chemistry 1911.'],
        ['What does "half-life" mean?', 'The time it takes for half of a radioactive sample to decay.', 'Radium-226 has a half-life of about 1,600 years.'],
        ['Why are her notebooks still dangerous?', 'They were contaminated with radioactive material that decays very slowly.', 'Long half-life.'],
        ['Name three ways to reduce radiation exposure.', 'Shielding, distance and limiting time.', 'Safety rules learned the hard way.']]
    },
    sc8: {
      w: ['During the drought, mostly large, hard seeds were left, and birds with bigger beaks could crack them and survive.',
        'The Grants showed natural selection changing a population within a few years, not only over very long times.',
        'Natural selection means that individuals that suit their surroundings survive, have more young and pass on their traits.'],
      q: [['Why did the next generation of finches have larger beaks after the drought?', 'Mostly birds with large beaks survived to breed, and beak size is inherited, so their chicks had larger beaks on average.', ['Each bird grew a bigger beak by trying hard.', 'The drought made all beaks grow.', 'Birds with small beaks moved to another island.'], 'Selection acts on inherited differences.'],
        ['Suppose a run of very wet years brings lots of small, soft seeds and few hard ones. What might happen to average beak size over the next generations?', 'It could become smaller again, because small-beaked birds may now do better at eating small seeds.', ['It must keep growing forever.', 'It cannot change once it has grown.', 'All the finches will die.'], 'Selection follows the environment, in either direction.']],
      x: [['Darwin wrote in The Voyage of the Beagle about the "perfect gradation in the size of the beaks" of the Galápagos finches, and that "one might really fancy" one species had been modified for different ends. Why is "might really fancy" a careful choice of words?', 'He was suggesting a possibility, not claiming proof; at that time he did not yet have strong evidence for how it happened.', ['He was joking about the birds.', 'He was sure and had proven it.', 'He meant the birds were imaginary.'], 'Scientists mark the difference between a guess and a proven claim.'],
        ['In On the Origin of Species, Darwin defines natural selection as "this preservation of favourable variations and the rejection of injurious variations". Which observation from the Grants’ study fits this definition best?', 'Finches with deeper beaks survived the drought while many with smaller beaks died.', ['All finches survived the drought equally.', 'Finches learned to eat new foods from humans.', 'The finch population stayed exactly the same.'], 'Favourable variation preserved, injurious variation removed.']],
      f: { tr: 'Look at four different birds near you (in a park, online, or in a book). Draw or describe each beak and guess what it eats. Then check your guesses. Write three sentences about how well beak shape predicted food.',
        tm: 'A sparrow has a short, thick beak, and I guessed seeds, which was right. A heron has a long, sharp beak, and it eats fish. A crow has a strong, medium beak and eats almost anything, so its beak is a general tool. Beak shape predicted food well for specialists, but less well for birds like crows that eat many things.',
        refs: ['Charles Darwin, The Voyage of the Beagle (1845) and On the Origin of Species (1859)', 'Peter R. Grant and B. Rosemary Grant, studies on Daphne Major (from 1973)'] },
      ...RD(src('Charles Darwin, The Voyage of the Beagle (2nd ed., 1845), Chapter XVII, the passage on the natural history of the Galápagos, birds and tortoises', GB(944), 23,
          'What does Darwin find "most curious" about the finches? What does he say about where the plants and animals of the islands came from? What does he learn about the tortoises from the people living there?'),
        src('Charles Darwin, On the Origin of Species (1859), Chapter IV, "Natural Selection", from the beginning to "Illustrations of the action of Natural Selection"', GB(1228), 25,
          'Copy Darwin’s definition of natural selection. How does he compare it with selection by people ("Man selects only for his own good")? What does he say about sexual selection?'),
        tb('bio', '18.1', 'Understanding Evolution', '18-1-understanding-evolution', 28, 'Find the part on Darwin’s finches and the Grants. What evidence for evolution does this section give?'),
        qp('bio', 18, 'review-questions', 15),
        qp('bio', 18, 'critical-thinking-questions', 15)),
      px: [['Define natural selection in your own words.', 'Individuals with traits that suit their environment survive and reproduce more, so those traits become more common.', 'Variation, inheritance, selection.'],
        ['What did the 1977 drought do to the seeds on Daphne Major?', 'Small, soft seeds ran out, and mostly large, hard seeds remained.', 'The environment changed.'],
        ['What three conditions are needed for natural selection?', 'Variation among individuals, inheritance of traits, and differences in survival or reproduction.', 'All three must be present.'],
        ['Why did people think evolution was too slow to watch?', 'Most changes in fossils took millions of years.', 'The Grants showed fast change is possible.'],
        ['Is an individual finch able to evolve during its life? Explain.', 'No; individuals do not evolve. Populations change over generations as some individuals survive and breed more.', 'A common misunderstanding.'],
        ['Give one modern example of natural selection.', 'Bacteria becoming resistant to antibiotics.', 'See lecture 10.']]
    },
    sc9: {
      w: ['Photo 51 showed an X-shaped pattern typical of a helix, which helped confirm the double-helix model.',
        'The Nobel Prize is not given after death, and Franklin had died in 1958, four years before the 1962 prize.',
        'DNA stores information as a sequence of four chemical letters: A, T, G and C.'],
      q: [['Why is Rosalind Franklin often called an overlooked figure in science?', 'Her X-ray photos were key evidence for the double helix, but her work was shown to others without her knowledge and she did not share in the prize.', ['Because she refused to publish anything.', 'Because she discovered DNA alone in 1953.', 'Because she won the Nobel Prize twice.'], 'Credit in science does not always match contribution.'],
        ['A DNA molecule from one cell is about two meters long. Your body has trillions of cells. Which conclusion is reasonable?', 'DNA must be folded extremely tightly, and the total length of DNA in a body is enormous.', ['DNA must be stored outside the cells.', 'Each cell must be two meters wide.', 'Most cells must have no DNA.'], 'Use numbers to reason about scale.']],
      x: [['In his 1962 Nobel lecture, Maurice Wilkins says Rosalind Franklin "made very valuable contributions to the X-ray analysis". Why is it useful to read a prize-winner’s own words about a colleague who was not awarded?', 'It shows how the people involved described her role at the time, which we can compare with later accounts.', ['Because prize-winners are always neutral.', 'Because it proves she did nothing.', 'Because Nobel lectures are never about other people.'], 'Compare sources from the time with later histories.'],
        ['The double-helix model explained how DNA can be copied: each strand can serve as a template for a new partner strand. Why was this more convincing than a model that only matched the X-ray photos?', 'It explained an important function, inheritance, as well as the shape, so it fitted more facts at once.', ['Because it was published first.', 'Because it had more colors.', 'Because it ignored the X-ray evidence.'], 'Good models explain more than the data they were built from.']],
      f: { tr: 'Make a paper model of a short piece of DNA: two strips for the backbones and six "rungs" with the letters A–T, T–A, G–C, C–G, A–T, G–C. Twist it gently. Then separate the two strips and write the matching letters for each new strand. Write three sentences on what the model shows.',
        tm: 'When I separated the strands, each one told me exactly what the missing partner must be, because A always pairs with T and G with C. So one double helix can become two identical ones. The twist made the model more compact, which helps me imagine how two meters of DNA fits inside a tiny cell.',
        refs: ['James Watson and Francis Crick, "Molecular Structure of Nucleic Acids", Nature (1953)', 'Rosalind Franklin and Raymond Gosling, Nature (1953)', 'Maurice Wilkins, Nobel Lecture (1962)'] },
      ...RD(src('Maurice H. F. Wilkins, "The Molecular Configuration of Nucleic Acids", Nobel Lecture, 11 December 1962', NB('wilkins'), 56,
          'How did Wilkins’s group start working on DNA? What does he say about Rosalind Franklin and about Alex Stokes? What evidence supported the helix?'),
        tb('bio', '14.1', 'Historical Basis of Modern Understanding', '14-1-historical-basis-of-modern-understanding', 10, 'Which experiments showed that DNA, not protein, carries genetic information?'),
        tb('bio', '14.2', 'DNA Structure and Sequencing', '14-2-dna-structure-and-sequencing', 16, 'Describe the double helix: backbone, base pairs and direction of the strands. What was Franklin’s role, according to the text?'),
        qp('bio', 14, 'review-questions', 15),
        qp('bio', 14, 'critical-thinking-questions', 15)),
      px: [['What does DNA stand for, and what does it do?', 'Deoxyribonucleic acid; it stores the instructions for building and running living things.', 'A chemical code.'],
        ['Which base pairs with which in DNA?', 'A with T, and G with C.', 'Base pairing.'],
        ['What is Photo 51?', 'An X-ray diffraction image of DNA taken in Rosalind Franklin’s lab, showing an X-shaped pattern.', 'Evidence for a helix.'],
        ['Who received the 1962 Nobel Prize for DNA’s structure?', 'James Watson, Francis Crick and Maurice Wilkins.', 'Franklin had died in 1958.'],
        ['How does base pairing help DNA copy itself?', 'Each strand can act as a template, because each base has only one partner.', 'One helix becomes two.'],
        ['Give one reason why credit in science can be unfair.', 'Data may be shared without permission, or rules (like no prizes after death) leave people out.', 'Science is done by people.']]
    },
    sc10: {
      w: ['Fleming saw a clear ring around the mold, where the bacteria had been killed.',
        'Fleming could not purify or make enough penicillin; around 1940 Florey and Chain’s team in Oxford found a way.',
        'Misuse, such as taking too little, can leave bacteria that survive and become resistant.'],
      q: [['Why was Fleming’s untidiness only part of the story of penicillin?', 'A messy lab gave the chance, but Fleming noticed the ring and asked why, and the Oxford team later did the long work of purifying and testing.', ['Because untidiness alone creates medicines.', 'Because Fleming made all the penicillin himself.', 'Because the mold was planted on purpose.'], 'Chance favours the prepared mind, and discovery needs development.'],
        ['A patient feels better after three days and stops taking a ten-day antibiotic course without asking the doctor. What risk does Fleming’s warning point to?', 'Some bacteria may survive the short exposure, multiply and be harder to kill, which can help resistance spread.', ['There is no risk once you feel better.', 'The antibiotic will keep working for years in the body.', 'The patient will become allergic to all medicines.'], 'Underdosing can select for resistant bacteria.']],
      x: [['In his 1945 Nobel lecture, Fleming warned that "the ignorant man may easily underdose himself and by exposing his microbes to non-lethal quantities of the drug make them resistant". How does this connect to lecture 8?', 'It is natural selection: bacteria that happen to survive the drug multiply, so resistant ones become more common.', ['It shows bacteria learn like people.', 'It shows penicillin makes bacteria stronger directly.', 'It has nothing to do with evolution.'], 'Antibiotic resistance is evolution in action.'],
        ['Florey’s Nobel lecture stresses testing the toxicity of penicillin in animals, with repeated injections, before treating people. Why was this step necessary?', 'A substance that kills bacteria may also harm the body, so safety and dose had to be checked before human use.', ['Because penicillin only works in mice.', 'Because people cannot be given injections.', 'Because Fleming had already tested it in many patients.'], 'Discovery is not the same as a safe medicine.']],
      f: { tr: 'Find the information leaflet of any medicine at home (or a public one online). Write down the dose, how long to take it, and one warning. Then write three sentences: why the instructions matter, linking to Fleming’s warning.',
        tm: 'An antibiotic leaflet I found says to take one tablet every eight hours for seven days, and to finish the course even if you feel better. It warns against taking it with alcohol. Finishing the course and taking the full dose matter because stopping early or underdosing can leave the toughest bacteria alive, which is exactly the resistance Fleming warned about.',
        refs: ['Alexander Fleming, "On the Antibacterial Action of Cultures of a Penicillium", British Journal of Experimental Pathology (1929)', 'Alexander Fleming and Howard Florey, Nobel Lectures (1945)'] },
      ...RD(src('Alexander Fleming, "Penicillin", Nobel Lecture, 11 December 1945', NB('fleming'), 22,
          'Why did Fleming give the name "penicillin"? What did he observe first? Copy his warning about underdosing.'),
        src('Howard W. Florey, "Penicillin", Nobel Lecture, 11 December 1945', NB('florey'), 29,
          'What problems did the Oxford team face before 1940? How did they test penicillin’s safety and power in animals?'),
        tb('micro', '14.1', 'History of Chemotherapy and Antimicrobial Discovery', '14-1-history-of-chemotherapy-and-antimicrobial-discovery', 11, 'Who were Ehrlich, Fleming and Domagk? What did each contribute?'),
        tb('micro', '14.5', 'Drug Resistance', '14-5-drug-resistance', 20, 'Name two ways bacteria become resistant. What can doctors and patients do to slow resistance?'),
        qp('micro', 14, 'short-answer', 15),
        qp('micro', 14, 'critical-thinking', 15)),
      px: [['What did Fleming notice in September 1928?', 'A mold on a dish of bacteria, with a clear ring where the bacteria had died.', 'A chance observation.'],
        ['What is an antibiotic?', 'A substance that kills bacteria or stops them from growing.', 'Penicillin was among the first.'],
        ['Why did penicillin take about ten years to become a medicine?', 'It was hard to purify and produce in large amounts until the Oxford team solved this around 1940.', 'Development takes time.'],
        ['What is antibiotic resistance?', 'When bacteria survive a drug that used to kill them.', 'A growing problem.'],
        ['Give two habits that help slow resistance.', 'Take antibiotics only when prescribed, and take the full course as directed.', 'Fleming’s warning today.'],
        ['Why do antibiotics not work against colds?', 'Colds are caused by viruses, and antibiotics act on bacteria.', 'Wrong target.']]
    },
    sc11: {
      w: ['They pull in their legs, lose almost all their body water and curl into a dry ball called a tun.',
        'After the 2007 space trip, some revived when given water and even produced young.',
        'Understanding how they protect cells when dry might help keep medicines and vaccines stable without refrigeration.'],
      q: [['Why does losing almost all its water help a tardigrade survive?', 'Without water, its body chemistry almost stops, and special sugars and proteins protect its cells until water returns.', ['Because water is poisonous to tardigrades.', 'Because it makes them heavier.', 'Because it lets them fly.'], 'Dry and nearly still means little damage happens.'],
        ['A vaccine must be kept cold, but a village has no reliable electricity. How could tardigrade research help?', 'By finding ways to protect the vaccine’s molecules in a dry state, as tardigrades protect their cells, so it can be stored without cooling.', ['By adding tardigrades to the vaccine.', 'By sending the vaccine into space.', 'By making the vaccine warmer.'], 'Learn a natural trick, then use it in technology.']],
      x: [['A 2024 review lists several ways tardigrades survive stress, including the sugar trehalose, special proteins and a protein called Dsup that protects DNA. Why do scientists talk about several mechanisms instead of one "secret"?', 'Toughness comes from many protective systems working together, not from a single trick.', ['Because no one has studied tardigrades.', 'Because one protein explains everything.', 'Because tardigrades never get damaged.'], 'Complex abilities usually have many causes.'],
        ['In the 2007 experiment, dried tardigrades shielded from sunlight survived space vacuum well, but none survived the full ultraviolet light of the Sun, and only about 12 percent of one species survived a weaker part of it. What does this teach about headlines like "tardigrades are indestructible"?', 'They are very tough but have limits; careful results describe which conditions they survive and which they do not.', ['They are truly indestructible.', 'The experiment failed completely.', 'Ultraviolet light helps them survive.'], 'Read the details behind exciting headlines.']],
      f: { tr: 'Collect a small piece of dry moss (from a wall or roof), soak it in a little water for a few hours, and look at the water with a magnifying glass or a cheap phone microscope. Write what you saw, or, if you found nothing, write three sentences on what might have gone wrong and what you would change.',
        tm: 'I soaked moss from a stone wall for four hours and looked at drops of the water with a phone microscope. I saw tiny moving specks but could not be sure they were tardigrades, because they were too small for my lens. Next time I would use a stronger clip-on lens, look at the bottom of the dish where they crawl, and compare with photos from a textbook.',
        refs: ['K. Ingemar Jönsson and others, "Tardigrades survive exposure to space in low Earth orbit", Current Biology (2008)', 'Izabela Sadowska-Bartosz and Grzegorz Bartosz (2024)'] },
      ...RD(src('Izabela Sadowska-Bartosz and Grzegorz Bartosz, "Antioxidant Defense in the Toughest Animals on the Earth: Its Contribution to the Extreme Resistance of Tardigrades", International Journal of Molecular Sciences (2024), sections 1–4, 6 and 7', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11313143/', 48,
          'What is anhydrobiosis, and what is a tun? What happened in the FOTON-M3 experiments? List three protective mechanisms and explain one in your own words.'),
        tb('bio', '28.5', 'Superphylum Ecdysozoa: Nematodes and Tardigrades', '28-5-superphylum-ecdysozoa-nematodes-and-tardigrades', 17, 'Describe the body of a tardigrade. What is cryptobiosis?'),
        qp('bio', 28, 'review-questions', 15),
        qp('bio', 28, 'critical-thinking-questions', 15)),
      px: [['What is a tardigrade?', 'A tiny animal, usually under a millimeter long, with eight legs, also called a water bear.', 'Found almost everywhere.'],
        ['What is a tun?', 'The dry, curled-up state a tardigrade enters when it loses almost all its water.', 'Life almost on pause.'],
        ['Name three extreme conditions tardigrades can survive in the tun state.', 'Freezing, high pressure and strong radiation (and space vacuum).', 'Very tough, not unlimited.'],
        ['What happened in the 2007 space experiment?', 'Dried tardigrades were exposed to space; after returning and getting water, some revived and had young.', 'FOTON-M3 mission.'],
        ['Why might tardigrade research matter for medicine?', 'It could help store medicines and vaccines without refrigeration.', 'From biology to technology.'],
        ['What is the difference between "very tough" and "indestructible"?', 'Very tough means surviving many extremes; indestructible would mean never dying, which is not true.', 'Be precise with words.']]
    },
    sc12: {
      w: ['He used matching coastlines, the same fossils on both sides of the Atlantic, and matching rock layers.',
        'He could not explain what force could move whole continents, so most geologists did not accept the idea.',
        'Maps of the ocean floor showed ridges where new crust forms and spreads outward, which explained how continents move.'],
      q: [['Why can a scientist be partly right and still be rejected for decades?', 'If an idea has good evidence but no mechanism, and later evidence is not yet available, experts may wait for stronger proof before accepting it.', ['Because scientists never change their minds.', 'Because good evidence is always accepted at once.', 'Because Wegener had no evidence at all.'], 'Evidence that something happened is different from knowing how it happens.'],
        ['A geologist finds the same kind of ancient freshwater reptile fossil in Brazil and in South Africa. Which explanation fits plate tectonics best?', 'The two lands were once joined, and the reptile lived there before the continents moved apart.', ['The reptile swam across the Atlantic Ocean.', 'Someone carried the fossils between the continents.', 'The reptile appeared separately in both places by chance.'], 'Matching fossils on separated continents are evidence they were once connected.']],
      x: [['The U.S. Geological Survey notes that the fit of South America and Africa had been noticed by the mapmaker Abraham Ortelius about three centuries before Wegener. Why did this early observation not become a scientific theory?', 'A shape match alone was not enough; it needed more evidence (fossils, rocks) and eventually a mechanism (seafloor spreading).', ['Because maps in the 1500s were completely wrong.', 'Because Ortelius proved continents never move.', 'Because coastlines change every year.'], 'An observation becomes a theory when evidence and explanation build up.'],
        ['Beginning in the 1950s, scientists found stripes of magnetic rock on the ocean floor, matching on both sides of mid-ocean ridges. Why was this pattern strong evidence for seafloor spreading?', 'New rock forms at the ridge and records Earth’s magnetic field, then moves away on both sides, so the same pattern appears like a mirror.', ['It showed the ocean floor is made of iron.', 'It proved the continents are not moving.', 'It showed that compasses do not work at sea.'], 'A symmetrical record is hard to explain any other way.']],
      f: { tr: 'Print or trace a world map. Cut out South America and Africa and try to fit them together, first along the coastlines and then along the edges of the continental shelves (the shallow sea around them, if your map shows it). Write three sentences: how well they fit, and what other evidence you would want before believing they were joined.',
        tm: 'Along the coastlines the fit was rough, especially around the bulge of Brazil. Along the continental shelves it was much better, because the true edge of a continent is under shallow water. Even so, a good fit could be chance, so I would want matching fossils and rock types on both sides, and a way to explain how the continents moved.',
        refs: ['Alfred Wegener, The Origin of Continents and Oceans (1915)', 'W. Jacquelyne Kious and Robert I. Tilling, This Dynamic Earth: The Story of Plate Tectonics (USGS, 1996)'] },
      ...RD(src('W. Jacquelyne Kious and Robert I. Tilling, This Dynamic Earth: The Story of Plate Tectonics (U.S. Geological Survey, 1996), "Historical perspective"', 'https://pubs.usgs.gov/gip/dynamic/historical.html', 11,
          'How old was Wegener when he published his articles, and what was his main field? What evidence did he and Du Toit use?'),
        src('Kious and Tilling, This Dynamic Earth (USGS, 1996), "Developing the theory"', 'https://pubs.usgs.gov/gip/dynamic/developing.html', 17,
          'What did mapping of the ocean floor reveal? Explain magnetic striping in three sentences.'),
        src('Kious and Tilling, This Dynamic Earth (USGS, 1996), "Understanding plate motions"', 'https://pubs.usgs.gov/gip/dynamic/understanding.html', 22,
          'Name the three kinds of plate boundaries and give an example of each. How fast do plates move?'),
        tb('astro', '8.2', 'Earth’s Crust', '8-2-earths-crust', 22, 'How does the textbook describe plate tectonics? What happens where plates meet?'),
        qp('astro', 8, 'review-questions', 15),
        qp('astro', 8, 'thought-questions', 15)),
      px: [['What was Wegener’s idea of continental drift?', 'The continents were once joined in one supercontinent and slowly moved apart.', 'Pangaea.'],
        ['List three kinds of evidence Wegener used.', 'Matching coastlines, matching fossils and matching rock layers across oceans.', 'Many lines of evidence.'],
        ['Why was his idea rejected at first?', 'He could not explain the force that moves continents.', 'No mechanism.'],
        ['What is seafloor spreading?', 'New ocean crust forms at mid-ocean ridges and moves outward on both sides.', 'The missing mechanism.'],
        ['How fast do continents move, roughly?', 'A few centimeters a year, about as fast as fingernails grow.', 'Slow but steady.'],
        ['What lesson about science does Wegener’s story teach?', 'Good evidence may be ignored without a mechanism, and ideas can be accepted later when new evidence appears.', 'Science changes with evidence.']]
    },
    sc13: {
      w: ['Sunlight takes about eight minutes to reach Earth, so we would keep seeing the Sun for about eight minutes.',
        'Light from far away left its source long ago, so we see objects as they were when the light set out.',
        'Andromeda is about 2.5 million light-years away, so its light started about 2.5 million years ago.'],
      q: [['Why can the James Webb Space Telescope study the early universe?', 'It can catch very faint light that left distant galaxies more than 13 billion years ago, so it shows them as they were then.', ['Because it can travel back in time.', 'Because it is closer to those galaxies.', 'Because light from far galaxies is very fast.'], 'Looking far is looking back.'],
        ['You see a bright star tonight whose light takes 600 years to reach us. What can you say about the star right now?', 'We see it as it was 600 years ago; it might have changed since then, but we cannot know yet.', ['It definitely exists exactly as we see it now.', 'It must have exploded.', 'Its light reached us instantly.'], 'We always see the past of distant objects.']],
      x: [['In his Treatise on Light (1690), Huygens reports Rømer’s conclusion that light needs "about 22 minutes" to cross the diameter of Earth’s orbit. The modern value is about 16.6 minutes. What does this tell us?', 'Rømer proved light has a finite speed, a great discovery, even though his measurement was not very accurate.', ['Light has become faster since 1690.', 'Rømer’s idea was completely wrong.', 'The orbit of Earth has shrunk.'], 'A method can be right while early numbers are rough.'],
        ['Huygens concluded that light is "more than six hundred thousand times" faster than sound. Light is about 300,000 km/s and sound about 0.34 km/s. Is his statement consistent with modern values?', 'Yes; the true ratio is close to a million, so "more than six hundred thousand times" is correct, if cautious.', ['No; sound is faster than light.', 'No; light is only ten times faster.', 'It cannot be checked.'], 'Check old claims with modern numbers.']],
      f: { tr: 'Make a "light-time" table for five objects: the Moon, the Sun, Mars (at its closest), Jupiter and the Andromeda Galaxy. For each, find the distance and work out how long its light takes to reach us. Then write three sentences about what you would be seeing if you looked at each tonight.',
        tm: 'Moon: about 1.3 seconds. Sun: about 8 minutes. Mars at its closest: about 3 minutes. Jupiter: about 35 to 50 minutes. Andromeda: about 2.5 million years. Looking at the Moon tonight I see it almost as it is, but Jupiter as it was during my dinner, and Andromeda as it was before modern humans existed. The farther I look, the older the picture.',
        refs: ['Christiaan Huygens, Treatise on Light (1690; trans. Silvanus P. Thompson, 1912)', 'Ole Rømer, observations of Jupiter’s moon Io (1676)'] },
      ...RD(src('Christiaan Huygens, Treatise on Light (1690; trans. Silvanus P. Thompson, 1912), Chapter I, "On Rays Propagated in Straight Lines"', GB(14725), 53,
          'How did Rømer use the eclipses of Jupiter’s moon to show that light takes time to travel? Copy Huygens’s numbers for light and sound. Why does Huygens think light is a wave?'),
        tb('astro', '5.1', 'The Behavior of Light', '5-1-the-behavior-of-light', 24, 'What is the speed of light? Explain what a light-year is and why astronomers use it.'),
        tb('astro', '26.1', 'The Discovery of Galaxies', '26-1-the-discovery-of-galaxies', 8, 'How did astronomers show that Andromeda is outside our own galaxy?'),
        qp('astro', 5, 'review-questions', 15),
        qp('astro', 26, 'review-questions', 15)),
      px: [['How fast is light, roughly?', 'About 300,000 kilometers per second.', 'Seven times around Earth in a second.'],
        ['What is a light-year?', 'The distance light travels in one year, about 9.5 trillion kilometers.', 'A distance, not a time.'],
        ['Why do we see the Sun as it was about eight minutes ago?', 'Its light takes about eight minutes to reach Earth.', 'Light-time.'],
        ['Why is looking into deep space like looking into the past?', 'The light we see left those objects long ago.', 'A cosmic time machine.'],
        ['How did Rømer first show light has a finite speed?', 'Eclipses of Jupiter’s moon Io came earlier or later depending on Earth’s distance from Jupiter.', 'A timing clue, 1676.'],
        ['What can the James Webb Space Telescope see that older telescopes could not?', 'Very faint infrared light from galaxies more than 13 billion years old.', 'Launched in 2021.']]
    },
    sc14: {
      w: ['On a flat Earth, the sun’s rays would hit both towns at the same angle, so the shadows would be the same.',
        'The angle was about one fiftieth of a circle, so the whole Earth must be about fifty times the distance between the towns.',
        'He reached a good answer by careful observation and clear reasoning, without travelling around the world.'],
      q: [['Why did Eratosthenes need the two towns to be roughly north and south of each other?', 'His method compares the sun’s angle along one line of longitude; if the towns were also east–west apart, noon would differ and the angles would not compare cleanly.', ['Because people in the east could not measure shadows.', 'Because the Earth is flat from east to west.', 'Because the sun does not shine in the east.'], 'The geometry assumes the same meridian.'],
        ['Two schools 800 km apart on the same north–south line measure the sun’s angle at noon on the same day and find a difference of 7.2 degrees. Using Eratosthenes’ method, what is Earth’s circumference?', 'About 40,000 km, because 7.2° is one fiftieth of 360°, and 800 × 50 = 40,000.', ['About 800 km.', 'About 5,760 km.', 'About 400,000 km.'], 'Circumference = distance × (360 ÷ angle).']],
      x: [['Heath (1921) explains that Eratosthenes took the distance from Syene to Alexandria as 5,000 stades and got 250,000 stades for Earth’s circumference. Why do modern writers disagree about how accurate he was?', 'The exact length of the stade he used is uncertain, so converting his answer into kilometers gives different results.', ['Because he forgot to multiply by fifty.', 'Because Alexandria has moved since then.', 'Because he measured the Moon instead.'], 'An answer is only as clear as its units.'],
        ['Olmsted (1840) describes how in the 1730s French expeditions measured the length of a degree in Lapland and in Peru. Why did they need two places so far apart?', 'To compare a degree near the pole with one near the equator and test whether Earth is flattened at the poles.', ['To find the hottest and coldest places on Earth.', 'To see the same eclipse twice.', 'Because measuring in France was forbidden.'], 'Compare measurements in different places to test a prediction.'],
        ['Eratosthenes assumed the sun is so far away that its rays reach Earth almost parallel. Why was this assumption reasonable, and why did it matter?', 'The sun is very far compared with Earth’s size; if the rays were not parallel, the shadow difference could come from the sun being near, not from Earth’s curve.', ['It was not needed at all.', 'Because the sun is closer than the Moon.', 'Because shadows do not depend on sunlight.'], 'Every calculation rests on assumptions that should be stated.']],
      f: { tr: 'At noon on a sunny day, stand a straight stick upright on flat ground and measure its height and the length of its shadow. Work out the sun’s angle (angle = arctan(shadow ÷ height)). Find a friend or a school in another city to the north or south who can do the same, or use a sun-angle website for another city. Calculate Earth’s circumference and compare it with 40,000 km.',
        tm: 'My 1.00 m stick cast a 0.62 m shadow, so the sun was about 31.8° from vertical. For a city 450 km north, a sun-angle website gave about 35.9° on the same day. The difference was 4.1°, so the circumference is about 450 × (360 ÷ 4.1), or about 39,500 km. That is within about 2 percent of 40,000 km, though my measurement could easily be off by a few percent.',
        refs: ['Cleomedes, On the Circular Motions of the Heavenly Bodies (on Eratosthenes)', 'Thomas L. Heath, A History of Greek Mathematics, vol. II (1921)'] },
      ...RD(src('Thomas L. Heath, A History of Greek Mathematics, vol. II (1921), "Eratosthenes" and "Eratosthenes’s measurement of the Earth" (pp. 104–109)', IA('historyofgreekm02heat'), 17,
          'According to Heath, which ancient writer tells us about the measurement? What were the two places and the angle? Why is the length of a stade a problem?'),
        OLM('VII', 'Figure of the Earth', 31, 'What did Newton predict about Earth’s shape, and why? Describe the French expeditions of 1735. What did they find?'),
        tb('astro', '2.2', 'Ancient Astronomy', '2-2-ancient-astronomy', 25, 'How did the Greeks know Earth is round? Describe Eratosthenes’ method in your own words.'),
        qp('astro', 2, 'review-questions', 15),
        qp('astro', 2, 'thought-questions', 15)),
      px: [['Why did the different shadows prove Earth is curved?', 'On a flat Earth, the sun’s rays would make the same shadows everywhere at the same time.', 'Curved ground, different angles.'],
        ['What angle did Eratosthenes measure in Alexandria?', 'About 7 degrees, roughly one fiftieth of a full circle.', '360 ÷ 7.2 = 50.'],
        ['Write Eratosthenes’ formula in words.', 'Circumference = distance between the towns × (360 ÷ angle difference).', 'Simple geometry.'],
        ['What assumption about sunlight did he make?', 'That the sun’s rays are parallel because the sun is very far away.', 'A key assumption.'],
        ['How close was his answer to the true value?', 'By many estimates, within about ten percent, depending on the stade.', 'Uncertain units.'],
        ['What does his work show about doing science?', 'Careful observation and clear thinking can measure huge things with simple tools.', 'No satellites needed.']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), null); TW_EDQ(ID, ED, pick('q'), null); TW_EDX(ID, ED, pick('x'), null); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Apply ideas about gravity, motion and energy to explain everyday events', 'Use evidence about atoms and water to explain how matter behaves', 'Interpret evidence for how living things work and change', 'Evaluate how scientists measured Earth and space with simple tools and careful reasoning', null],
    ['重力・運動・エネルギーの考えを使って、身近なできごとを説明できる', '原子と水についての証拠を使って、物質のふるまいを説明できる', '生き物のしくみと変化についての証拠を読み解ける', '科学者が簡単な道具とていねいな推論で地球と宇宙をどう測ったかを評価できる', null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('sci', '2027-03', {
  "sc1": { q: {
    3: "Because ancient thinkers trusted written authority so completely that nobody was allowed to test the idea with real objects for centuries."
  }, x: {
    1: "The cannon ball was hollow inside, so it was really much lighter than it looked and fell more slowly than the smaller one.",
    2: "As far more reliable than Galileo's own book, because later writers had more time to check every detail of what really happened that day."
  } },
  "sc2": { q: {
    0: "Space behind the air is blue in color, and we simply see it through the clear air above us.",
    1: "Clouds and dust paint the light red at the end of the day, when they gather low near the horizon.",
    2: "Violet light cannot enter the air at all, so it is fully blocked before it reaches the ground.",
    3: "Because the Moon only has night, so the sun never shines on its sky long enough to color it.",
    4: "Mountains far away are made of blue rock and covered in blue plants, which give them that color from any distance."
  }, x: {
    0: "Clouds are always blue on the inside, so the color of the sky comes from very high thin clouds.",
    1: "His work was completely useless, because the sky is blue for a reason that has nothing to do with any kind of scattering, and later scientists threw his experiment away."
  } },
  "sc3": { q: {
    0: "It is too light to fall back to Earth, so it simply floats in space above the air without moving at all.",
    1: "It stops in the air and hangs there without moving, held up by its speed.",
    2: "The station spins very fast, and that spinning cancels the pull of gravity inside it.",
    3: "Because there is no gravity at all in space, so once a satellite is up there it simply stays in place without any force acting on it at all.",
    4: "It stops in mid-air above the mountain and then drops straight down, because a faster ball always falls back to the same place it started from."
  }, x: {
    0: "Because the Moon is about 3,600 km away from Earth, so gravity is weaker by exactly that number.",
    1: "Because the apple story has been proven completely false, so scientists now say Newton never thought about falling objects or about the Moon at all."
  } },
  "sc4": { q: {
    3: "Because muscles store heat from earlier exercise for later, and release it slowly while we are resting quietly."
  }, x: {
    0: "Both need wax and a wick to burn, and both stop working as soon as the air around them gets warm.",
    1: "It cannot be judged at all, because nobody has ever measured how much energy the brain uses while thinking hard about a problem."
  } },
  "sc5": { q: {
    2: "The floor has no empty space inside it, so its atoms are packed solid like tiny steel balls.",
    3: "Some of the particles were made of gold themselves, so they stuck to the thin foil and bounced back toward the source of the beam."
  }, x: {
    0: "Rutherford proved that there is no empty space in matter at all, so Lucretius was wrong from the start and simply guessed without any reason.",
    1: "Rutherford counted the particles wrongly by accident, so his model was a simple mistake that nobody needed to correct with any new experiment later."
  } },
  "sc6": { q: {
    0: "Cold things always rise above warm things, so frozen water moves up to the surface.",
    3: "Because fish swimming near the bottom keep that water warm with their bodies, so ice can only form where there are no fish above."
  }, x: {
    0: "Iron floats on water when it is cold, so water is not unusual at all compared with any other liquid or solid that we know of.",
    1: "A student refuses to look at new data that goes against her favorite explanation, and keeps her view even after the test."
  } },
  "sc7": { q: {
    0: "She won three Nobel Prizes, all of them in the same field of physics.",
    3: "Because radium evaporates very quickly into the air once it is taken out of the rock, so most of it was lost during the work.",
    4: "Wait a week or two until all of the radiation in the notebooks is completely gone, and then let readers use them freely."
  }, x: {
    0: "It meant that uranium was not radioactive at all, so the measurements had been wrong from the very beginning.",
    1: "They wanted to hide the glow of the samples from other scientists, so they kept them in their pockets and drawers to stay secret."
  } },
  "sc8": { q: {
    0: "The birds stopped eating seeds and changed to eating insects, so their beaks grew longer and thinner.",
    2: "Animals choose their own beaks and bodies when they are young, depending on the food they like best.",
    3: "The drought made the beaks of all the adult birds grow larger as they cracked harder seeds, and the chicks were born with those same larger beaks.",
    4: "All of the finches will die out, because birds with large beaks cannot eat any kind of small seed at all."
  }, x: {
    0: "He was joking about the birds in a friendly letter and did not mean that their beaks had anything to do with how species change over long periods of time.",
    1: "All of the finches survived the drought equally well, whatever the size of their beaks."
  } },
  "sc9": { q: {
    1: "She refused to accept it because she did not agree with the other scientists.",
    3: "Because she won the Nobel Prize twice for her X-ray work and then decided to leave science, so her name became famous for a short time only and was later forgotten.",
    4: "Most cells in the body must have no DNA at all, because there is not enough room inside them for such a long molecule."
  }, x: {
    0: "Because it proves that she did nothing important for the discovery, so the prize was given only to the people who did all of the work.",
    1: "Because it had more colors and was easier to draw, so other scientists simply preferred the way it looked in pictures."
  } },
  "sc10": { q: {
    1: "Fleming kept it a secret for many years so that no other lab could copy his discovery.",
    2: "The drug was far too expensive for most hospitals to buy and keep in stock.",
    3: "Because the mold was planted on purpose as part of a long plan, so the discovery was not a matter of chance and needed no later work by any other team.",
    4: "There is no risk once you feel better, because the drug has already killed every bacterium in the body by then."
  }, x: {
    0: "It shows that bacteria learn like people and remember the drug, so they decide to avoid it the next time they meet it.",
    1: "Because penicillin only works in mice and other small animals, so it could never be given to people safely at all."
  } },
  "sc11": { q: {
    0: "They swim away to a new lake or a wetter place before the water around them dries up.",
    1: "They grew much larger and lived for many more years than before.",
    2: "To make bears and other large animals smaller and lighter.",
    3: "Because it lets them fly to a wetter place before the water is gone, so they never actually have to live through the long dry periods.",
    4: "By making the vaccine warmer and keeping it in sunlight, because tardigrades always live in hot places and so heat must be what protects their bodies."
  }, x: {
    0: "Because tardigrades never get damaged in any way, so they do not need any protective systems at all.",
    1: "They are truly indestructible, so there is no condition in the world that they cannot survive for a very long time."
  } },
  "sc12": { q: {
    0: "Photos taken from space that show the continents slowly moving apart each year.",
    1: "His maps of the continents were drawn wrongly and did not match.",
    2: "A vote among the geologists at a large international meeting.",
    3: "Because Wegener had no evidence at all for his idea, so experts were right to ignore it completely, and nothing he said turned out to be true in the end.",
    4: "The reptile swam across the whole Atlantic Ocean, which was much narrower and calmer at that time."
  }, x: {
    0: "Because coastlines change every single year with the tides and storms, so any match between two shapes on a map is only a coincidence.",
    1: "It proved that the continents are not moving at all, because the magnetic pattern on the sea floor is exactly the same everywhere on the Earth."
  } },
  "sc13": { q: {
    3: "Because it can travel back in time and visit the early universe itself, so it takes clear photos of the first galaxies from very close up.",
    4: "It must have exploded long ago, because no star can shine for as long as six hundred years at all."
  }, x: {
    0: "The orbit of Earth has shrunk a great deal since Rømer's time, so his result no longer tells us anything about light.",
    1: "It cannot be checked at all, because the distances to the sun and to the moon have never been measured by anyone since then."
  } },
  "sc14": { q: {
    0: "The sun was much closer to one of the towns, so its rays hit that town at a steeper angle.",
    2: "He owned the biggest library in the world and copied the answer from an old book.",
    3: "Because the sun does not shine in the east at noon, so towns that are far apart from east to west would never have any shadows at the same time of day as each other.",
    4: "About 800 km, because that is the distance between the two towns that he measured."
  }, x: {
    0: "Because he measured the Moon instead of the Earth by mistake, so his answer was really about a completely different object in the sky.",
    1: "To see the same eclipse of the sun twice in one year, once from the far north and once again from the far south of the world.",
    2: "It was not needed at all, because the size of Earth can be found from the shadows alone without any idea about where the sun is or how far away it might be from us."
  } }
}, {

});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('sci', '2027-03', {
  "sc1": {"0":["A student drops a sheet of paper and a book from the same height. Why does a sheet of paper fall more slowly than a book on Earth?","Air pushes against the paper.",["Gravity pulls light things less.","Paper has no weight at all.","The book is closer to the ground."],"Air pushes up against the wide, light paper much more than against the compact book, so the paper is slowed down."]},
  "sc2": {"1":["Mina watches the sky turn orange over the sea at sunset. Why are sunsets orange and red?","The light passes through more air, so most of the blue is scattered away.",["The sun gets colder in the evening.","Clouds and dust paint the light red at the end of the day, when they gather low near the horizon.","Red light is faster than blue light."],"At sunset, light passes through much more air, and most blue light is scattered out before it reaches you."],"3":["An astronaut standing on the Moon at noon sees a black sky. Why does the Moon have a black sky, even in daytime?","The Moon has almost no air, so there are no molecules to scatter sunlight across the sky.",["Because the Moon is farther from the Sun.","Because the Moon’s dust absorbs blue light.","Because the Moon only has night, so the sun never shines on its sky long enough to color it."],"No air, no scattering, no blue sky."]},
  "sc3": {"0":["A child asks why the Moon does not fall down onto the Earth. Why does the Moon never crash into Earth?","Its sideways speed carries it forward as it falls, so it keeps missing.",["Gravity does not reach that far.","The Sun pushes it away from us.","It is too light to fall back to Earth, so it simply floats in space above the air without moving at all."],"The Moon is always falling toward Earth, but its sideways speed carries it forward so far that it keeps missing."],"2":["A child watches a video of astronauts floating in the space station. Why do astronauts float in a space station?","They and the station are falling around Earth together.",["There is no gravity in space.","The station spins very fast, and that spinning cancels the pull of gravity inside it.","Their suits are filled with air."],"Astronauts and their station fall around Earth together, so nothing pushes against them and they feel weightless."]},
  "sc4": {"1":["A small classroom with 40 students gets warm even with the heater off. Why does a small room full of people get warm?","Each body turns food energy into heat.",["People breathe out hot air on purpose.","The lights get brighter.","Walls store the heat of the day."],"Each body turns food energy into heat, so many bodies together warm a small room quickly."]}
}, {

});
