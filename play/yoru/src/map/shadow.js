// 日や月の影：動く人のまわり 42m を、日の側から描いて、深さだけ使う。動かない物（組3）は焼いておき、人が STEP m 動いた時だけ焼き直す。毎コマ描くのは動く物だけ
// 使い方：const f = shadows(renderer, scene); 毎コマ f(b, st.fixed)。st が変わったら自分で焼き直す
import * as T from 'three';
import { uniforms as U, noShadow } from '../draw.js';

const HALF = 42, SIZE = 2048, STEP = 5;
export function shadows(R, scene) {
  const target = () => { const t = new T.WebGLRenderTarget(SIZE, SIZE, { depthTexture: new T.DepthTexture(SIZE, SIZE, T.UnsignedIntType) }); t.isXRRenderTarget = true; t.texture.colorSpace = T.SRGBColorSpace; /* 画面と同じ色の決まりにして、シェーダーを2組作らない */ R.initRenderTarget(t); return t; }, rt = target(), baked = target(), sun = new T.OrthographicCamera(-HALF, HALF, HALF, -HALF, 1, 260), at = new T.Vector3(), X = new T.Vector3(), Y = new T.Vector3(), up = new T.Vector3(0, 1, 0), grid = HALF * 2 / SIZE, snap = (v) => Math.round(v / grid) * grid;
  const gl = R.getContext(), last = new T.Vector3(), dir = new T.Vector3(); let of = null, wait = 0;
  return (b, fixed, still, again) => { // again＝動かない物の形が変わったので焼き直す
     // still＝重い端末で、動く物の影を1コマ休む
    if (still && b && fixed === of && !wait) return; // null を渡すと、影なし（上から見わたす時）
    U.uShOn.value = 0; U.uSh.value = noShadow; if (!b) return;
    const d = U.uSun.value, fresh = again || fixed !== of || dir.distanceToSquared(d) > 1e-5 || Math.hypot(b.x - last.x, b.y - last.y, b.z - last.z) > STEP || wait > 0;
    if (fresh) { if (fixed !== of) wait = 3; else if (wait) wait--; of = fixed; dir.copy(d); last.copy(b); X.crossVectors(up, d).normalize(); Y.crossVectors(d, X); at.set(b.x, b.y, b.z); const x = snap(at.dot(X)), y = snap(at.dot(Y)), z = at.dot(d); at.set(0, 0, 0).addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(d, z);
    sun.position.copy(at).addScaledVector(d, 130); sun.up.set(0, 1, 0); sun.lookAt(at); sun.updateMatrixWorld(); sun.matrixWorldInverse.copy(sun.matrixWorld).invert(); sun.layers.set(3); R.setRenderTarget(baked); R.clear(); R.render(scene, sun); sun.layers.set(0); }
    const auto = R.autoClear, fb = (t) => R.properties.get(t).__webglFramebuffer; R.setRenderTarget(rt); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb(baked)); gl.blitFramebuffer(0, 0, SIZE, SIZE, 0, 0, SIZE, SIZE, gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb(rt)); fixed.visible = false; R.autoClear = false; R.render(scene, sun); R.autoClear = auto; fixed.visible = true; R.setRenderTarget(null); U.uShM.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse); U.uSh.value = rt.depthTexture; U.uShOn.value = 1;
  };
}
