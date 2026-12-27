// トップで、子どもに声をかける。中身は tools/data.mjs の KIDS から作る（手で直さない）
const KIDS = {"yuzu":{"name":"ユズ","hello":"「声さん、いまから、おやつです」","say":[["となりで待ってるよ","yes","「とくべつに、となりにすわってもいいです」"],["おやつは、なしにしよう","no","「それは、きまりにありません」"],["先に片づけよう","bear","「……とくべつに、ゆるします」"]]},"riku":{"name":"リク","hello":"「この石、どっちが年上だと思う？」","say":[["くわしく聞かせて","yes","「いいの？ あのね、角がまるい石は、長い旅をしてきた石なんだ」"],["石は置いていこう","no","「……ん」（石を、背中にかくした）"],["話はあとで。急ごう","bear","「……うん」"]]},"haru":{"name":"ハル","hello":"「声より先に気づいた。はい、勝ち！」","say":[["海まで競走しよう","yes","「まってました！ よーい、どん！」"],["テスト、どうだった？","no","「それより見て、あの雲！」（話をそらした）"],["もう1回、走ってきて","bear","「いける、いける」（いつもより早口だ）"]]},"mio":{"name":"ミオ","hello":"「それ、いいね。……って、だれかも言ってた」","say":[["ミオは、どれが好き？","yes","「えっと……これ。この星。……これ、すき」"],["みんなに合わせよう","no","「……いやだ。あ。いま、わたし、いやって言った」"],["荷物、持ってあげて","bear","「いいよ」（いつもより、声が高い）"]]}};
const FELT = { yes: 'よろこんで聞いた', no: 'ことわった', bear: '聞いてくれた。でも、がまんしている' };
const $ = s => document.querySelector(s), kids = [...document.querySelectorAll('[data-kid]')];
const star = k => $(`[data-star="${k.dataset.kid}"]`);
let now = kids.find(k => k.getAttribute('aria-pressed') === 'true');
const act = c => { kids.forEach(k => { star(k).classList.remove('yes', 'no', 'bear'); star(k).classList.toggle('on', k === now); }); if (c) { void star(now).offsetWidth; star(now).classList.add(c); } };
function meet(b) {
  now = b; act('');
  kids.forEach(k => k.setAttribute('aria-pressed', k === b));
  const k = KIDS[b.dataset.kid];
  $('.line').textContent = k.hello;
  const f = $('.felt'); f.textContent = '声をかけてみてください。'; f.dataset.f = '';
  $('.say').replaceChildren(...k.say.map(([t, how, ans]) => {
    const s = document.createElement('button'); s.type = 'button'; s.textContent = t;
    s.onclick = () => { $('.line').textContent = ans; f.textContent = FELT[how]; f.dataset.f = how; act(how); };
    return s;
  }));
}
kids.forEach(b => b.onclick = () => meet(b));
meet(now);
