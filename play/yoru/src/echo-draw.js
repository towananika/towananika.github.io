// 「おくれて届く」の見た目：押した所に輪がひろがり、もう一度とどくまで、輪がだんだん物へ集まる
import * as T from 'three';
import { E } from './echo.js';
export function echoView(G) {
  const root = new T.Group(), geo = new T.RingGeometry(0.86, 1, 40), pool = [], q = new T.Vector3(); root.visible = !!G.echo;
  const ring = (n) => pool[n] || (pool[n] = (() => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide })); m.layers.set(1); m.renderOrder = 3; root.add(m); return m; })());
  return { root, tick(cam) { if (!G.echo) return; let n = 0; const put = (o, r, a, c) => { const m = ring(n++), k = o.r || Math.max(o.hx, o.hy, o.hz); m.visible = true; m.position.set(...o.c); m.quaternion.copy(cam.quaternion); m.scale.setScalar(k * r); m.material.opacity = a; m.material.color.set(c); };
    for (const e of G.echo.list) { const k = 1 - (e.t - G.t) / E.DELAY; put(e.o, 3 - 1.7 * k, 0.25 + 0.55 * k, '#3f7bff'); } // 集まる輪＝あと何秒でとどくか
    for (const f of G.echo.fx) { const k = (G.t - f.t) / 0.9; put(f.o, 1.2 + (f.both ? 6 : f.no ? 0.6 : 2.6) * k, 0.9 * (1 - k), f.both ? '#ffffff' : f.no ? '#8a93a8' : '#7fb0ff'); }
    for (; n < pool.length; n++) pool[n].visible = false; }, dispose() { geo.dispose(); for (const m of pool) m.material.dispose(); root.removeFromParent(); } };
}
