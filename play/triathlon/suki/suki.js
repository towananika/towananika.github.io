// また会いたいのは、どちら？  2枚ずつ12回選び、いちばんの人とその理由を1つずつ聞く。
// 通信も保存もしない。答えは最後に短い文字（TS1-…）になり、答えた人が自分で送る。
(() => {
  const IDS = 'abcdefghijkl';
  const T = {
    ja: {
      title: 'また会いたいのは、どちら？', intro: 'ゲームのキャラクターを2人ずつ見て、直感で選んでください。約1分です。',
      privacy: '名前などは聞きません。答えは自動では送られず、最後に出る文字を自分で送る形です。',
      go: 'はじめる', back: 'もどる', pair: 'また会いたいのは、どちら？', none: 'どちらでもない',
      fav: 'この中で、いちばんまた会いたい人は？', good: 'この人の、いちばんよい所は？', fix: 'この人の、いちばん直してほしい所は？',
      parts: ['顔', '髪', '色', '服', '表情', '姿勢'], nothing: 'とくにない', left: '左の人', right: '右の人', person: '候補',
      done: 'ありがとうございました', who: (n, j) => `あなたが選んだのは、${j}の${n}です。`,
      send: '下の文字を、このページを教えてくれた人に送ってください。', share: '答えを送る', copy: '文字をコピーする',
      copied: 'コピーしました', failed: 'コピーできませんでした。文字を長押しして選んでください。', again: 'もう一度答える', other: '한국어',
      names: ['アキネ', 'ハナオ', 'ミレカ', 'トキワ', 'ヨナ', 'ベルナ', 'ルマ', 'セルネ', 'レグナ', 'ミズホ', 'ダリア', 'ソーラ'],
      jobs: ['町の設計士', '花屋', '旅の写真家', '船大工', '歌手', '便利屋', '夜の喫茶の店主', '星と天気の研究者', '灯台の管理人', '港の医師', 'パン職人', '船の操縦士']
    },
    ko: {
      title: '다시 만나고 싶은 사람은 누구인가요?', intro: '게임 캐릭터를 두 명씩 보고 느낌대로 골라 주세요. 1분 정도 걸립니다.',
      privacy: '이름 같은 개인 정보는 묻지 않습니다. 답은 자동으로 전송되지 않으며, 마지막에 나오는 글자를 직접 보내는 방식입니다.',
      go: '시작하기', back: '이전', pair: '다시 만나고 싶은 사람은?', none: '둘 다 아니에요',
      fav: '이 중에서 가장 다시 만나고 싶은 사람은?', good: '이 사람의 가장 좋은 점은?', fix: '이 사람에게서 가장 고쳤으면 하는 점은?',
      parts: ['얼굴', '머리 모양', '색감', '옷', '표정', '자세'], nothing: '특별히 없음', left: '왼쪽 사람', right: '오른쪽 사람', person: '후보',
      done: '감사합니다', who: (n, j) => `고르신 캐릭터는 ${n}, 직업은 ${j}입니다.`,
      send: '아래 글자를 이 페이지를 알려 준 사람에게 보내 주세요.', share: '답 보내기', copy: '글자 복사하기',
      copied: '복사했습니다', failed: '복사하지 못했습니다. 글자를 길게 눌러 선택해 주세요.', again: '다시 답하기', other: '日本語',
      names: ['아키네', '하나오', '미레카', '도키와', '요나', '베르나', '루마', '세르네', '레그나', '미즈호', '달리아', '솔라'],
      jobs: ['마을 설계사', '꽃집 주인', '여행 사진가', '배 목수', '가수', '심부름센터 주인', '밤 찻집 주인', '별과 날씨 연구자', '등대지기', '항구 의사', '제빵사', '배 조종사']
    }
  };
  const $ = id => document.getElementById(id);
  let lang = /^ko/i.test(navigator.language) ? 'ko' : 'ja';
  let pairs, picks, fav, good, fix, step = -1, code = '', locked = false;

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 12人を輪にならべ、となりどうしを組にする。だれもが2回ずつ出る
  function reset() {
    const p = shuffle([...IDS]);
    pairs = shuffle(p.map((x, i) => shuffle([x, p[(i + 1) % p.length]])));
    picks = []; fav = good = fix = null; code = ''; step = 0;
  }
  const img = (id, part, alt = '') => { const e = new Image(); e.src = `img/${id}-${part}.webp`; e.className = part; e.alt = alt; return e; };
  const btn = (text, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; if (text) b.textContent = text; b.onclick = () => { if (locked) return; locked = true; setTimeout(() => locked = false, 250); fn(); }; return b; };
  const box = cls => { const d = document.createElement('div'); d.className = cls; return d; };

  function finalists() {
    const w = Object.fromEntries([...IDS].map(i => [i, 0]));
    pairs.forEach((p, i) => { if (picks[i]) w[p[picks[i] - 1]]++; });
    const max = Math.max(...Object.values(w));
    return [...IDS].filter(i => w[i] === max);
  }
  function next() {
    step++;
    if (step === 12) { const f = finalists(); if (f.length === 1) { fav = f[0]; step = 13; } }
    draw();
  }
  function prev() {
    step--;
    if (step === 12 && finalists().length === 1) step = 11;
    draw();
  }
  // TS1-言葉-組と答え(左、右、0〜2)×12-いちばんの人とよい所と直す所-まちがい防止の印
  function encode() {
    const r = Math.random().toString(36).slice(2, 6).padEnd(4, '0');
    const s = `TS1-${lang}-${pairs.map((p, i) => p.join('') + picks[i]).join('')}-${fav}${good}${fix}-${r}`;
    let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1296;
    return `${s}-${h.toString(36).padStart(2, '0')}`;
  }

  function draw() {
    const t = T[lang], n = Math.max(step, 0);
    document.documentElement.lang = lang; document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(e => e.textContent = t[e.dataset.t]);
    $('lang').textContent = t.other; $('back').textContent = t.back;
    $('start').hidden = step !== -1; $('ask').hidden = step < 0 || step > 14; $('end').hidden = step !== 15;
    $('back').hidden = step < 1 || step > 14;
    $('bar').firstElementChild.style.width = `${n / 15 * 100}%`; $('bar').setAttribute('aria-valuenow', n);
    if (step === 15) {
      if (!code) code = encode();
      const i = IDS.indexOf(fav);
      $('who').textContent = t.who(t.names[i], t.jobs[i]); $('code').value = code; $('msg').textContent = '';
      $('share').hidden = !navigator.share;
    }
    if (step < 0 || step > 14) return;
    const b = $('body'); b.replaceChildren();
    if (step < 12) {
      $('q').textContent = t.pair;
      const d = box('pair');
      pairs[step].forEach((id, k) => { const c = btn('', () => { picks[step] = k + 1; next(); }, 'pick'); c.append(img(id, 'kao', k ? t.right : t.left), img(id, 'karada')); d.append(c); });
      b.append(d, btn(t.none, () => { picks[step] = 0; next(); }, 'none'));
      (pairs[step + 1] || []).forEach(id => { img(id, 'kao'); img(id, 'karada'); });
    } else if (step === 12) {
      $('q').textContent = t.fav;
      const d = box('few');
      finalists().forEach((id, k) => { const c = btn('', () => { fav = id; next(); }, 'pick'); c.append(img(id, 'kao', `${t.person} ${k + 1}`)); d.append(c); });
      b.append(d);
    } else {
      const isGood = step === 13;
      $('q').textContent = isGood ? t.good : t.fix;
      const p = img(fav, 'kao'); p.className = 'fav';
      const d = box('opts');
      [...t.parts, t.nothing].forEach((x, k) => d.append(btn(x, () => { const v = (k + 1) % 7; if (isGood) good = v; else fix = v; next(); })));
      b.append(p, d);
    }
    scrollTo(0, 0); $('q').focus({ preventScroll: true });
  }

  async function copy() {
    let ok = false;
    try { await navigator.clipboard.writeText(code); ok = true; } catch {
      $('code').select(); try { ok = document.execCommand('copy'); } catch { /* 下の文で知らせる */ }
    }
    $('msg').textContent = T[lang][ok ? 'copied' : 'failed'];
  }
  $('go').onclick = $('again').onclick = () => { reset(); draw(); };
  $('back').onclick = prev;
  $('lang').onclick = () => { lang = lang === 'ja' ? 'ko' : 'ja'; draw(); };
  $('copy').onclick = copy;
  $('share').onclick = () => navigator.share({ text: code }).catch(e => { if (e.name !== 'AbortError') copy(); });
  draw();
})();
