// 早く始まるための、軽い塗り。人と服のシェーダーは大きく、はじめて開いた Windows では、作るのに8〜10秒かかる（2026-12-25、本人の PC で実測）
// #ifdef LITE の軽い版（体の起伏、顔の細かい影、布どうしの重なりを省く）で描く。くわしい版は、見本のページだけ
// 遊んでいる間に裏でくわしい版へ入れかえる形も試したが、はじめて描く時に画面が7.6秒止まったので、やめた（本人の PC で実測）
import * as T from 'three';
const lite = new WeakMap(), KEY = /#ifn?def LITE/, heavy = (m) => m.isShaderMaterial && !(m.defines && m.defines.LITE) && (KEY.test(m.fragmentShader) || KEY.test(m.vertexShader));
function light(m) { let l = lite.get(m); if (!l) { l = new T.ShaderMaterial({ vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, defines: { LITE: 1 }, side: m.side, transparent: m.transparent, depthWrite: m.depthWrite, depthTest: m.depthTest, depthFunc: m.depthFunc, colorWrite: m.colorWrite }); l.uniforms = m.uniforms; lite.set(m, l); } return l; }
export const quick = () => ({ soon(o) { const out = []; /* 隠すだけでは、描く準備に数えられて待ち時間になるので、外す */ o.traverse((q) => { if (!q.isMesh) return; if (q.userData.late) out.push(q); else if (!Array.isArray(q.material) && heavy(q.material)) q.material = light(q.material); }); for (const q of out) q.removeFromParent(); } });
// ?perf：はじめて開いた人と同じ条件にして（シェーダーのためおきを使わせない）、30ミリ秒より長く止まった所を window.__perf に残す
export function perf(canvas) {
  const g = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false, depth: true }), P = Object.getPrototypeOf(g), log = window.__perf = [], salt = `#define SALT_${Date.now()} 1\n`, src = P.shaderSource, names = new WeakMap(); let cur = null;
  g.shaderSource = (s, t) => { const i = t.indexOf('\n') + 1; src.call(g, s, t.slice(0, i) + salt + t.slice(i).replace(/void main\s*\(\)\s*\{/, (m) => `${m}if(${(Date.now() % 1e6 / 1e6).toFixed(6)}>2.)return;`)); names.set(s, t.length); };
  g.attachShader = (p, s) => { names.set(p, (names.get(p) || '') + '/' + names.get(s)); P.attachShader.call(g, p, s); }; g.useProgram = (p) => { cur = p; P.useProgram.call(g, p); };
  for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'bufferData', 'texImage2D', 'texStorage2D', 'texSubImage2D', 'generateMipmap', 'getProgramParameter', 'getProgramInfoLog', 'getActiveUniform', 'linkProgram', 'blitFramebuffer', 'clear', 'getUniformLocation']) { const f = P[k]; g[k] = function (...a) { const t = performance.now(), r = f.apply(g, a), d = performance.now() - t; if (d > 30) log.push(`${Math.round(t)} ${k} +${Math.round(d)} ${/draw/.test(k) && cur ? names.get(cur) : ''}`); return r; }; }
}
