// 日や月の影：動く人のまわり 42m を、日の側から1回描いて、深さだけ使う（ゲームの view.js と同じやり方。地図のページ用）
import * as T from 'three';
import { uniforms as U, noShadow } from '../draw.js';

const HALF = 42, SIZE = 2048;
export function shadows(R, scene) {
  const rt = new T.WebGLRenderTarget(SIZE, SIZE, { depthTexture: new T.DepthTexture(SIZE, SIZE, T.UnsignedIntType) }), sun = new T.OrthographicCamera(-HALF, HALF, HALF, -HALF, 1, 260), at = new T.Vector3(), X = new T.Vector3(), Y = new T.Vector3(), up = new T.Vector3(0, 1, 0), grid = HALF * 2 / SIZE, snap = (v) => Math.round(v / grid) * grid;
  return (b) => { // null を渡すと、影なし（上から見わたす時）
    U.uShOn.value = 0; U.uSh.value = noShadow; if (!b) return;
    const d = U.uSun.value; X.crossVectors(up, d).normalize(); Y.crossVectors(d, X); at.set(b.x, b.y, b.z); const x = snap(at.dot(X)), y = snap(at.dot(Y)), z = at.dot(d); at.set(0, 0, 0).addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(d, z);
    sun.position.copy(at).addScaledVector(d, 130); sun.up.set(0, 1, 0); sun.lookAt(at); sun.updateMatrixWorld(); sun.matrixWorldInverse.copy(sun.matrixWorld).invert();
    R.setRenderTarget(rt); R.clear(); R.render(scene, sun); R.setRenderTarget(null); U.uShM.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse); U.uSh.value = rt.depthTexture; U.uShOn.value = 1;
  };
}
