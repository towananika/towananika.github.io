// 描いた背景（しまってある。/play/light/core/index.html の EMOJI=false のときだけ読む＝ふだんは読みこまない）。
// 2026-12-21 本人「軽量化をしたい」で index.html から分けた。中身は 2026-12-20 の版のまま。
// ---- 背景（2026-12-20 本人「背景を２Dの綺麗で３Dのように見せられるなら没入できるかも」）
// 企画書 #scenery：現実寄りの東アジアの町を、実物より明るく清潔に。1枚絵＋奥・手前の重ね。カメラは目の高さ。
// 奥行きの出し方：重ねの視差（遠い町や山はゆっくり、手前の草は速く）・遠いほどかすむ（空気遠近）・
//   地面の線が奥へすぼまる（奥ほど小さく PS）・足もとの影・ボスと白のときカメラが少し寄る。絵はすべてその場で描く（素材なし）。
(function () {
  'use strict';
  // E：{ cv, ctx, C, SCN, HZ, sx, sy } と、変わる値 B・cam・VIEW（getter）
  window.LightArt = function (E) {
    const cv = E.cv, ctx = E.ctx, C = E.C, SCN = E.SCN, HZ = E.HZ;
    let LAY = null;
    function mixc(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
    function layer(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
    function buildBg() {
      if (!E.B) return;
      const sc0 = SCN[E.B.def.id] || SCN.aseri, W = cv.width, H = cv.height, LW = W * 2, hz = H * HZ, r = C.rng(E.B.def.id.length * 977 + 5);
      const sky = layer(W, Math.ceil(hz + 2), (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, sc0.sky[0]); gr.addColorStop(0.6, sc0.sky[1]); gr.addColorStop(1, sc0.sky[2]);
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        if (sc0.sun) { const [x, y, rr, c] = sc0.sun, rg = g.createRadialGradient(x * w, y * H, 0, x * w, y * H, rr * W * 5); rg.addColorStop(0, c); rg.addColorStop(0.18, c + 'cc'); rg.addColorStop(1, c + '00'); g.fillStyle = rg; g.fillRect(0, 0, w, h); }
        if (sc0.moon) { const [x, y, rr] = sc0.moon; g.fillStyle = '#f4f1ff'; g.beginPath(); g.arc(x * w, y * H, rr * W, 0, 7); g.fill(); g.fillStyle = sc0.sky[0]; g.beginPath(); g.arc(x * w + rr * W * 0.45, y * H - rr * W * 0.2, rr * W * 0.9, 0, 7); g.fill();
          for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; g.fillRect(r() * w, r() * h * 0.8, 1.5, 1.5); } }
        if (!sc0.moon) for (let i = 0; i < 6; i++) { const cx = r() * w, cy = h * (0.15 + r() * 0.45), cw = W * (0.08 + r() * 0.12); g.fillStyle = 'rgba(255,255,255,0.35)'; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(cx + (j - 2) * cw * 0.25, cy + Math.sin(j) * cw * 0.05, cw * 0.28, cw * 0.11, 0, 0, 7); g.fill(); } }
      });
      // 遠景：町なみ・山・橋（いちばんかすむ）
      const far = layer(LW, Math.ceil(hz + 2), (g, w, h) => {
        const base = h;
        if (sc0.kind === 'river' || sc0.kind === 'school') {
          for (const [amp, yy, col] of [[0.05, 0.62, mixc(sc0.far, sc0.haze, 0.45)], [0.035, 0.78, sc0.far]]) {
            g.fillStyle = col; g.beginPath(); g.moveTo(0, base);
            for (let x = 0; x <= w; x += 8) g.lineTo(x, h * yy - Math.sin(x / w * Math.PI * 6) * H * amp - Math.sin(x / w * Math.PI * 14 + 1) * H * amp * 0.35);
            g.lineTo(w, base); g.fill();
          }
          if (sc0.kind === 'river') { const by = h * 0.86; g.strokeStyle = mixc('#5f6f7f', sc0.haze, 0.4); g.lineWidth = Math.max(2, H * 0.008); g.beginPath(); g.moveTo(0, by); g.lineTo(w, by); g.stroke(); g.lineWidth = Math.max(1, H * 0.003);
            for (let x = 0; x < w; x += W * 0.12) { g.beginPath(); g.arc(x + W * 0.06, by + W * 0.06, W * 0.06, Math.PI, 0); g.stroke(); } }
        } else {
          let x = 0;
          while (x < w) {
            const bw = W * (0.04 + r() * 0.07), bh = H * (sc0.kind === 'roof' ? 0.08 + r() * 0.17 : 0.05 + r() * 0.12);
            g.fillStyle = mixc(sc0.far, sc0.haze, r() * 0.35); g.fillRect(x, base - bh, bw, bh);
            if (sc0.lights) for (let yy = base - bh + H * 0.012; yy < base - H * 0.01; yy += H * 0.016) for (let xx = x + bw * 0.12; xx < x + bw * 0.85; xx += bw * 0.2) if (r() < (sc0.lights === 2 ? 0.45 : 0.25)) { g.fillStyle = sc0.lights === 2 ? '#ffe7a0' : '#ffe9c4aa'; g.fillRect(xx, yy, Math.max(1.5, bw * 0.08), Math.max(1.5, H * 0.006)); }
            x += bw + W * r() * 0.012;
          }
          if (sc0.kind === 'roof') { const tx = w * 0.3; g.fillStyle = mixc(sc0.far, '#000000', 0.2); g.fillRect(tx, base - H * 0.3, W * 0.012, H * 0.3); g.fillStyle = '#ff5a5a'; g.beginPath(); g.arc(tx + W * 0.006, base - H * 0.3, W * 0.006, 0, 7); g.fill(); }
        }
        // 空気遠近：かすみを重ねる
        const hg = g.createLinearGradient(0, h * 0.4, 0, h); hg.addColorStop(0, sc0.haze + '00'); hg.addColorStop(1, sc0.haze + (sc0.kind === 'roof' ? '66' : '99'));
        g.fillStyle = hg; g.fillRect(0, 0, w, h);
      });
      // 中景：電柱と電線・街灯・店先／土手の木／屋上のフェンス／校舎
      const mid = layer(LW, Math.ceil(hz + H * 0.02), (g, w, h) => {
        const base = hz + H * 0.01;
        const tree = (x, s) => { g.fillStyle = mixc(sc0.kind === 'school' ? '#4f7f57' : '#3f6b4a', sc0.haze, 0.2); g.fillRect(x - s * 0.06, base - s * 0.5, s * 0.12, s * 0.5); for (const [dx, dy, rr] of [[0, 0.75, 0.42], [-0.28, 0.55, 0.3], [0.3, 0.58, 0.32]]) { g.beginPath(); g.arc(x + dx * s, base - dy * s, rr * s, 0, 7); g.fill(); } };
        if (sc0.kind === 'plaza') {
          for (let x = 0; x < w; x += W * (0.12 + r() * 0.1)) { const bw = W * (0.08 + r() * 0.06), bh = H * (0.06 + r() * 0.05); g.fillStyle = mixc('#e9dccd', sc0.haze, 0.25); g.fillRect(x, base - bh, bw, bh); g.fillStyle = ['#e46a5a', '#5aa0d8', '#f2c04a', '#7cc48a'][Math.floor(r() * 4)]; g.fillRect(x, base - bh, bw, bh * 0.22); g.fillStyle = '#ffe7b080'; g.fillRect(x + bw * 0.12, base - bh * 0.6, bw * 0.76, bh * 0.45); }
          const poles = []; for (let x = W * 0.1; x < w; x += W * 0.42) poles.push(x);
          g.strokeStyle = sc0.mid; g.lineWidth = Math.max(2, W * 0.007);
          for (const x of poles) { g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - H * 0.27); g.stroke(); g.beginPath(); g.moveTo(x - W * 0.02, base - H * 0.25); g.lineTo(x + W * 0.02, base - H * 0.25); g.stroke(); }
          g.lineWidth = Math.max(1, W * 0.0018);
          for (let k = 0; k < 3; k++) for (let i = 0; i < poles.length; i++) { const a = poles[i], b2 = poles[i + 1] || poles[0] + w; g.beginPath(); g.moveTo(a, base - H * (0.25 - k * 0.012)); g.quadraticCurveTo((a + b2) / 2, base - H * (0.2 - k * 0.012), b2, base - H * (0.25 - k * 0.012)); g.stroke(); }
          for (let x = W * 0.3; x < w; x += W * 0.42) { g.strokeStyle = sc0.mid; g.lineWidth = Math.max(1.5, W * 0.004); g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - H * 0.14); g.lineTo(x + W * 0.025, base - H * 0.14); g.stroke(); const lg = g.createRadialGradient(x + W * 0.025, base - H * 0.135, 0, x + W * 0.025, base - H * 0.135, W * 0.05); lg.addColorStop(0, '#fff3c8'); lg.addColorStop(1, '#fff3c800'); g.fillStyle = lg; g.fillRect(x - W * 0.03, base - H * 0.19, W * 0.11, W * 0.11); }
          for (let x = W * 0.2; x < w; x += W * (0.3 + r() * 0.2)) tree(x, H * 0.12);
        } else if (sc0.kind === 'river') {
          g.fillStyle = mixc('#7fae68', sc0.haze, 0.3); g.beginPath(); g.moveTo(0, base); for (let x = 0; x <= w; x += 10) g.lineTo(x, base - H * 0.03 - Math.sin(x / w * Math.PI * 4) * H * 0.006); g.lineTo(w, base); g.fill();
          for (let x = W * 0.05; x < w; x += W * (0.1 + r() * 0.16)) tree(x, H * (0.09 + r() * 0.06));
          for (let x = W * 0.45; x < w; x += W * 0.9) { g.strokeStyle = '#4a5560'; g.lineWidth = Math.max(1.5, W * 0.004); g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - H * 0.13); g.stroke(); g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(x, base - H * 0.135, W * 0.008, 0, 7); g.fill(); }
        } else if (sc0.kind === 'roof') {
          g.fillStyle = '#4b5068'; g.fillRect(W * 0.15, base - H * 0.12, W * 0.12, H * 0.09); g.fillStyle = '#5d6380'; g.beginPath(); g.ellipse(W * 0.21, base - H * 0.12, W * 0.06, H * 0.015, 0, 0, 7); g.fill();
          for (let x = W * 0.6; x < w; x += W * 0.55) { g.fillStyle = '#585e78'; g.fillRect(x, base - H * 0.045, W * 0.07, H * 0.04); g.strokeStyle = '#7a809c'; g.beginPath(); g.arc(x + W * 0.035, base - H * 0.025, H * 0.013, 0, 7); g.stroke(); }
          g.strokeStyle = '#8a90b4aa'; g.lineWidth = Math.max(1.5, W * 0.003);
          g.beginPath(); g.moveTo(0, base - H * 0.07); g.lineTo(w, base - H * 0.07); g.moveTo(0, base - H * 0.004); g.lineTo(w, base - H * 0.004); g.stroke();
          for (let x = 0; x < w; x += W * 0.06) { g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - H * 0.075); g.stroke(); }
          g.strokeStyle = '#8a90b433'; g.lineWidth = 1; for (let x = 0; x < w; x += W * 0.012) { g.beginPath(); g.moveTo(x, base); g.lineTo(x + H * 0.066, base - H * 0.066); g.moveTo(x, base - H * 0.066); g.lineTo(x + H * 0.066, base); g.stroke(); }
        } else {
          for (let x0 = 0; x0 < w; x0 += W) {
            const bx = x0 + W * 0.08, bw = W * 0.84, bh = H * 0.2;
            g.fillStyle = mixc(sc0.mid, sc0.haze, 0.1); g.fillRect(bx, base - bh, bw, bh);
            g.fillStyle = '#d6dce5'; g.fillRect(bx, base - bh, bw, H * 0.012);
            for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 12; i++) { g.fillStyle = '#9fc4e6'; g.fillRect(bx + bw * (0.03 + i * 0.08), base - bh + H * (0.03 + fl * 0.055), bw * 0.055, H * 0.035); }
            g.fillStyle = '#f7f8fa'; g.beginPath(); g.arc(bx + bw / 2, base - bh - H * 0.002, H * 0.025, 0, 7); g.fill(); g.strokeStyle = '#555'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx + bw / 2, base - bh); g.lineTo(bx + bw / 2, base - bh - H * 0.015); g.moveTo(bx + bw / 2, base - bh); g.lineTo(bx + bw / 2 + H * 0.01, base - bh); g.stroke();
          }
          for (let x = W * 0.05; x < w; x += W * (0.18 + r() * 0.1)) tree(x, H * 0.1);
        }
        const hg = g.createLinearGradient(0, 0, 0, h); hg.addColorStop(0, sc0.haze + '00'); hg.addColorStop(1, sc0.haze + '40'); g.fillStyle = hg; g.fillRect(0, 0, w, h);
      });
      // 手前：草・花・柵（速く動き、少しぼける）
      const near = layer(LW, Math.ceil(H * 0.16), (g, w, h) => {
        g.filter = 'blur(' + Math.max(1, Math.round(W / 300)) + 'px)';
        const dark = mixc(sc0.g1, '#000000', 0.45);
        if (sc0.kind === 'roof') { g.fillStyle = dark; g.fillRect(0, h * 0.55, w, h * 0.08); for (let x = 0; x < w; x += W * 0.14) g.fillRect(x, h * 0.35, W * 0.012, h * 0.65); }
        else {
          for (let x = 0; x < w; x += W * 0.012) { const gh = h * (0.25 + r() * 0.5); g.strokeStyle = mixc(sc0.kind === 'plaza' ? '#4f6b45' : '#3f7a45', '#000000', 0.3 + r() * 0.2); g.lineWidth = Math.max(2, W * 0.005); g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + W * 0.01, h - gh * 0.6, x + (r() - 0.3) * W * 0.03, h - gh); g.stroke(); }
          for (let i = 0; i < 18; i++) { g.fillStyle = ['#ffd36b', '#ff9fb2', '#ffffff', '#b9a6ff'][Math.floor(r() * 4)]; g.beginPath(); g.arc(r() * w, h * (0.45 + r() * 0.35), W * 0.007, 0, 7); g.fill(); }
        }
      });
      LAY = { sc: sc0, sky, far, mid, near, LW };
    }
    function drawBg() {
      const W = cv.width, H = cv.height, hz = H * HZ, L = LAY, sc0 = L.sc, U = W / E.VIEW;
      ctx.drawImage(L.sky, 0, 0);
      const tile = (img, f, y) => { const o = ((E.cam * U * f) % L.LW + L.LW) % L.LW; ctx.drawImage(img, -o, y); ctx.drawImage(img, L.LW - o, y); };
      tile(L.far, 0.12, 0);
      // 地面：奥がかすみ、手前は濃い
      let g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, mixc(sc0.g0, sc0.haze, 0.45)); g.addColorStop(0.35, sc0.g0); g.addColorStop(1, sc0.g1);
      ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
      if (sc0.kind === 'river') { // 奥を流れる川
        const ry = E.sy(-0.4), rh = (E.sy(1.6) - E.sy(-0.4));
        g = ctx.createLinearGradient(0, ry, 0, ry + rh); g.addColorStop(0, '#8fc4ef'); g.addColorStop(1, '#5d9bd1'); ctx.fillStyle = g; ctx.fillRect(0, ry, W, rh);
        ctx.strokeStyle = '#ffffff66'; ctx.lineWidth = 1.5; for (let i = 0; i < 14; i++) { const x = ((i * 97 - E.cam * U * 0.9 + E.B.t * 18) % W + W) % W, yy = ry + rh * ((i * 37) % 10) / 10; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + W * 0.03, yy); ctx.stroke(); }
      }
      // 地面の線：奥へすぼまる（目地・タイル・コンクリートの継ぎ目）
      const step = sc0.kind === 'plaza' ? 4 : sc0.kind === 'roof' ? 6 : 8, y0 = sc0.kind === 'river' ? 2 : 0;
      ctx.strokeStyle = sc0.kind === 'roof' ? '#00000030' : '#ffffff2a'; ctx.lineWidth = Math.max(1, W / 500);
      for (let x = Math.floor((E.cam - 10) / step) * step; x < E.cam + E.VIEW + 12; x += step) { ctx.beginPath(); ctx.moveTo(E.sx(x, y0), E.sy(y0)); ctx.lineTo(E.sx(x, 22), E.sy(22)); ctx.stroke(); }
      if (sc0.kind !== 'river') for (let yy = 0; yy <= 22; yy += sc0.kind === 'plaza' ? 2.5 : 5) { ctx.beginPath(); ctx.moveTo(0, E.sy(yy)); ctx.lineTo(W, E.sy(yy)); ctx.stroke(); }
      tile(L.mid, 0.45, 0);
      // 地平のかすみ（奥の地面と中景をなじませる）
      g = ctx.createLinearGradient(0, hz - H * 0.04, 0, hz + H * 0.1); g.addColorStop(0, sc0.haze + '00'); g.addColorStop(0.4, sc0.haze + '55'); g.addColorStop(1, sc0.haze + '00');
      ctx.fillStyle = g; ctx.fillRect(0, hz - H * 0.04, W, H * 0.14);
      if (E.B.whiteT > 0) { ctx.fillStyle = `rgba(255,255,255,${0.08 + 0.05 * Math.sin(E.B.t * 8)})`; ctx.fillRect(0, 0, W, H); }
    }
    function drawNear() {
      const W = cv.width, H = cv.height, L = LAY, U = W / E.VIEW;
      const o = ((E.cam * U * 1.35) % L.LW + L.LW) % L.LW, y = H - L.near.height;
      ctx.drawImage(L.near, -o, y); ctx.drawImage(L.near, L.LW - o, y);
      const g = ctx.createRadialGradient(W / 2, H * 0.55, W * 0.35, W / 2, H * 0.55, W * 0.8); g.addColorStop(0, '#00000000'); g.addColorStop(1, L.sc.kind === 'roof' ? '#00000070' : '#0000003a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    return { buildBg, drawBg, drawNear, reset() { LAY = null; }, ready() { return !!LAY; } };
  };
})();
