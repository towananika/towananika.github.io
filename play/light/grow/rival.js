// 相手8人の強さを、画面を止めずに決める（grow.js の level。スマホで数秒かかるので、練習の日のうしろで計算する）
importScripts('../run/course.js', '../run/pack.js', 'grow.js');
onmessage = (e) => { const W = self.LightGrow, g = e.data, it = W.level(g); while (!it.next().done); postMessage({ id: g.id, town: g.town, lv: g.ch[g.town].lv }); };
