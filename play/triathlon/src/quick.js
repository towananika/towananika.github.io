// 早く始まるための、軽い塗り。人と服のシェーダーは大きく、はじめて開いた Windows では、作るのに8〜10秒かかる（2026-12-25、本人の PC で実測）
// はじめは #ifdef LITE の軽い版（体の起伏、顔の細かい影、布どうしの重なりを省く）で始め、遊んでいる間に裏でくわしい版を作って、できたら入れかえる
import * as T from 'three';
const lite = new WeakMap(), KEY = /#ifn?def LITE/, heavy = (m) => m.isShaderMaterial && !(m.defines && m.defines.LITE) && (KEY.test(m.fragmentShader) || KEY.test(m.vertexShader));
function light(m) { let l = lite.get(m); if (!l) { l = new T.ShaderMaterial({ vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, defines: { LITE: 1 }, side: m.side, transparent: m.transparent, depthWrite: m.depthWrite, depthTest: m.depthTest, depthFunc: m.depthFunc, colorWrite: m.colorWrite }); l.uniforms = m.uniforms; lite.set(m, l); } return l; }
export function quick(gl, sc, cam) {
  const put = (q) => { const m = q.material, d = q.userData; if (d.ok) return; if (d.late) { q.visible = false; return; } if (!Array.isArray(m) && heavy(m)) { d.full = m; q.material = light(m); } };
  return {
    // o の中の重い塗りを、軽い版にする
    soon(o) { o.traverse((q) => { if (q.isMesh) put(q); }); },
    // o の中を、くわしい版にする。できるまで待ってから入れかえる
    async rich(o) {
      const L = [], g = new T.Group(); o.traverse((q) => { const d = q.userData; if (q.isMesh && !d.ok && (d.full || d.late)) L.push(q); }); if (!L.length) return;
      for (const q of L) g.add(new T.Mesh(q.geometry, q.userData.full || q.material)); await gl.compileAsync(g, cam, sc); for (const q of L) { q.userData.ok = true; if (q.userData.full) q.material = q.userData.full; else q.visible = true; }
    }
  };
}
