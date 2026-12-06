/* Clean dimension sketches for the reference pages (replaces scanned table images).
   Usage: <div class="sketch" data-sketch="channel"></div> + <script src="../diagrams/sketches.js"></script> */
(function () {
  const C = { s: '#2c3e50', f: '#dfe6ee', d: '#c0392b', cl: '#7f8c8d', t: '#222' };
  const defs = `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="${C.d}"/></marker></defs>`;
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif" font-size="13">${defs}${body}</svg>`;
  const P = (d, fill = C.f) => `<path d="${d}" fill="${fill}" stroke="${C.s}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const R = (x, y, w, h, fill = C.f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${C.s}" stroke-width="1.6"/>`;
  const Ci = (cx, cy, r, fill = C.f, dash = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${dash ? C.cl : C.s}" stroke-width="${dash ? 1 : 1.6}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const T = (x, y, s, a = 'middle', col = C.d, extra = '') => `<text x="${x}" y="${y}" fill="${col}" text-anchor="${a}" font-weight="600" ${extra}>${s}</text>`;
  const Tn = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" fill="#555" text-anchor="${a}" font-size="11.5">${s}</text>`;
  const L = (x1, y1, x2, y2, col = C.cl, dash = '', w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const CL = (x1, y1, x2, y2) => L(x1, y1, x2, y2, C.cl, '10 3 2 3');
  const D = (x1, y1, x2, y2, lab, lx, ly, a = 'middle') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.d}" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/>` + T(lx, ly, lab, a);
  const LD = (tx, ty, lx, ly, lab, a = 'start') => `<line x1="${lx}" y1="${ly}" x2="${tx}" y2="${ty}" stroke="${C.d}" stroke-width="1.1" marker-end="url(#ar)"/>` + T(lx + (a === 'start' ? 3 : a === 'end' ? -3 : 0), ly - 3, lab, a);
  const E = (x1, y1, x2, y2) => L(x1, y1, x2, y2, '#aaa', '', 0.8);
  const hex = (cx, cy, r, rot = 0) => { let p = []; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + rot; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${C.f}" stroke="${C.s}" stroke-width="1.6"/>`; };

  const S = {};
  S.channel = () => svg(320, 240,
    P('M110,30 H200 V46 H124 V194 H200 V210 H110 Z') +
    E(110, 30, 70, 30) + E(110, 210, 70, 210) + D(80, 30, 80, 210, 'h', 70, 124, 'end') +
    E(110, 30, 110, 12) + E(200, 30, 200, 12) + D(110, 18, 200, 18, 'b', 155, 13) +
    LD(124, 120, 180, 120, 't<tspan font-size="10">w</tspan>') + D(215, 30, 215, 46, '', 0, 0) + T(222, 43, 't<tspan font-size="10">f</tspan>', 'start') +
    CL(110, 120, 230, 120) + Tn(160, 232, 'ISMC: web on one side, flanges open to the right'));
  S.beam = () => svg(320, 240,
    P('M100,30 H220 V46 H166 V194 H220 V210 H100 V194 H154 V46 H100 Z') +
    E(100, 30, 62, 30) + E(100, 210, 62, 210) + D(72, 30, 72, 210, 'h', 62, 124, 'end') +
    E(100, 30, 100, 12) + E(220, 30, 220, 12) + D(100, 18, 220, 18, 'b', 160, 13) +
    LD(166, 140, 240, 140, 't<tspan font-size="10">w</tspan>') + D(235, 194, 235, 210, '', 0, 0) + T(242, 207, 't<tspan font-size="10">f</tspan>', 'start') +
    CL(160, 22, 160, 222));
  S.angle = () => svg(320, 240,
    P('M100,30 H116 V184 H270 V200 H100 Z') +
    E(100, 30, 62, 30) + E(100, 200, 62, 200) + D(72, 30, 72, 200, 'A', 62, 120, 'end') +
    E(100, 200, 100, 226) + E(270, 200, 270, 226) + D(100, 220, 270, 220, 'B', 185, 236) +
    LD(116, 80, 170, 80, 't') + Ci(147, 153, 4, C.d) + T(156, 150, 'CG', 'start') +
    L(100, 153, 147, 153, C.d, '3 3') + L(147, 153, 147, 200, C.d, '3 3') + Tn(123, 148, 'c<tspan font-size="9">x</tspan>') + Tn(160, 182, 'c<tspan font-size="9">y</tspan>') +
    Tn(205, 60, 'Equal angle: A = B'));
  S.shs = () => svg(320, 240,
    `<path d="M100,40 H220 A12,12 0 0 1 232,52 V172 A12,12 0 0 1 220,184 H100 A12,12 0 0 1 88,172 V52 A12,12 0 0 1 100,40 Z M110,54 A6,6 0 0 0 104,60 V164 A6,6 0 0 0 110,170 H210 A6,6 0 0 0 216,164 V60 A6,6 0 0 0 210,54 Z" fill="${C.f}" fill-rule="evenodd" stroke="${C.s}" stroke-width="1.6"/>` +
    E(88, 184, 88, 212) + E(232, 184, 232, 212) + D(88, 206, 232, 206, 'A', 160, 226) +
    E(232, 40, 268, 40) + E(232, 184, 268, 184) + D(260, 40, 260, 184, 'B', 268, 116, 'start') +
    LD(96, 112, 40, 80, 't', 'end'));
  S.elbow = () => svg(320, 250,
    P('M240,210 A170,170 0 0 0 70,40 V84 A126,126 0 0 1 196,210 Z') +
    CL(70, 210, 218, 210) + CL(70, 62, 70, 230) + `<path d="M218,210 A148,148 0 0 0 70,62" fill="none" stroke="${C.cl}" stroke-dasharray="10 3 2 3"/>` +
    E(218, 210, 218, 236) + D(70, 230, 218, 230, 'A', 144, 246) +
    E(70, 62, 280, 62) + E(240, 210, 280, 210) + D(272, 62, 272, 210, 'A', 280, 140, 'start') +
    LD(120, 120, 40, 140, 'R', 'end') + L(70, 210, 120, 120, C.cl, '3 3') +
    Tn(150, 20, 'LR: R = 1.5 D   ·   SR: R = 1.0 D'));
  S.tee = () => svg(320, 240,
    P('M30,140 H138 V40 H182 V140 H290 V184 H30 Z') + CL(20, 162, 300, 162) + CL(160, 30, 160, 200) +
    E(290, 184, 290, 214) + D(160, 206, 290, 206, 'C', 225, 226) +
    E(182, 40, 230, 40) + D(222, 40, 222, 162, 'M', 230, 104, 'start') + Tn(80, 222, 'Equal tee: C = M'));
  S.cap = () => svg(260, 200,
    P('M40,50 H120 C185,50 200,80 200,100 C200,120 185,150 120,150 H40 Z') + CL(30, 100, 220, 100) +
    E(40, 150, 40, 180) + E(200, 100, 200, 180) + D(40, 172, 200, 172, 'E', 120, 192));
  S.reducer = () => svg(520, 220,
    P('M40,50 H80 L170,85 H200 V135 H170 L80,170 H40 Z') + CL(30, 110, 215, 110) +
    E(40, 170, 40, 202) + E(200, 135, 200, 202) + D(40, 196, 200, 196, 'H', 120, 214) + Tn(120, 30, 'Concentric') +
    P('M290,50 H330 L420,110 H450 V170 H290 Z') + CL(280, 110, 330, 110) + CL(420, 140, 465, 140) +
    E(290, 170, 290, 202) + E(450, 170, 450, 202) + D(290, 196, 450, 196, 'H', 370, 214) + Tn(370, 30, 'Eccentric (flat side)'));
  S.stub = () => svg(320, 250,
    R(60, 30, 16, 180) + R(76, 92, 194, 12) + R(76, 136, 194, 12) +
    `<path d="M76,80 Q76,92 88,92" fill="none" stroke="${C.s}" stroke-width="1.6"/><path d="M76,160 Q76,148 88,148" fill="none" stroke="${C.s}" stroke-width="1.6"/>` +
    CL(40, 120, 290, 120) +
    E(60, 210, 60, 236) + E(270, 148, 270, 236) + D(60, 230, 270, 230, 'F', 165, 246) +
    E(60, 30, 30, 30) + E(60, 210, 30, 210) + D(38, 30, 38, 210, 'O', 30, 124, 'end') +
    LD(80, 88, 140, 60, 'G (lap radius)') + Tn(180, 82, 'pipe wall'));
  S.bsp = () => {
    const pts = [];
    for (let x = 50; x <= 270; x += 20) { pts.push(`${x},70`); if (x < 270) pts.push(`${x + 10},50`); }
    for (let x = 270; x >= 50; x -= 20) { pts.push(`${x},170`); if (x > 50) pts.push(`${x - 10},190`); }
    return svg(320, 240, `<polygon points="${pts.join(' ')}" fill="${C.f}" stroke="${C.s}" stroke-width="1.4" stroke-linejoin="round"/>` +
      CL(40, 120, 280, 120) + E(260, 50, 300, 50) + E(260, 190, 300, 190) + D(292, 50, 292, 190, '', 0, 0) + T(300, 212, 'Major Ø', 'end') +
      E(50, 70, 20, 70) + E(50, 170, 20, 170) + D(28, 70, 28, 170, '', 0, 0) + T(28, 212, 'Minor Ø', 'start') +
      E(60, 50, 60, 30) + E(80, 50, 80, 30) + D(60, 36, 80, 36, 'P', 70, 28) + Tn(160, 234, '55° Whitworth form, rounded crest & root'));
  };
  S.round = () => svg(320, 180,
    Ci(80, 90, 50) + CL(20, 90, 140, 90) + CL(80, 30, 80, 150) + D(45, 125, 115, 55, 'Ø d', 120, 50, 'start') +
    R(170, 60, 130, 60) + E(170, 120, 170, 150) + E(300, 120, 300, 150) + D(170, 144, 300, 144, 'L', 235, 166) +
    Tn(160, 176, 'kg/m = 0.00617 d² (MS, d in mm)'));
  S.flat = () => svg(320, 180,
    R(60, 70, 200, 40) + E(60, 110, 60, 146) + E(260, 110, 260, 146) + D(60, 140, 260, 140, 'w', 160, 160) +
    E(260, 70, 296, 70) + E(260, 110, 296, 110) + D(288, 70, 288, 110, 't', 296, 95, 'start'));
  S.hex = () => svg(320, 200,
    hex(130, 100, 70) + CL(40, 100, 220, 100) + CL(130, 20, 130, 180) +
    E(95, 39, 250, 39) + E(95, 161, 250, 161) + D(242, 39, 242, 161, 'A/F', 250, 104, 'start') +
    E(60, 100, 60, 182) + E(200, 100, 200, 182) + D(60, 176, 200, 176, 'A/C = 1.155 A/F', 130, 196));
  S.fastener = () => svg(520, 240,
    R(40, 70, 34, 100) + R(74, 104, 220, 32, '#eef2f6') +
    (() => { let s = ''; for (let x = 200; x < 290; x += 9) s += L(x, 104, x + 5, 136, C.s, '', 0.8); return s; })() +
    R(170, 60, 8, 120) + R(178, 80, 30, 80) + CL(30, 120, 310, 120) +
    E(40, 170, 40, 210) + E(74, 170, 74, 210) + D(40, 204, 74, 204, 'k', 57, 224) +
    E(178, 160, 178, 210) + E(208, 160, 208, 210) + D(178, 204, 208, 204, 'm', 193, 224) +
    LD(174, 62, 150, 34, 'washer h, d₂', 'end') + E(294, 104, 318, 104) + E(294, 136, 318, 136) + D(312, 104, 312, 136, 'd', 318, 124, 'start') +
    D(236, 96, 245, 96, 'P', 240, 90) + Tn(250, 236, 'Side view') +
    hex(430, 120, 62) + Ci(430, 120, 26, '#fff') + E(399, 66, 506, 66) + E(399, 174, 506, 174) + D(500, 66, 500, 174, 's (A/F)', 470, 200, 'middle') +
    E(368, 120, 368, 220) + E(492, 120, 492, 220) + D(368, 214, 492, 214, 'e (A/C)', 430, 234) + Tn(430, 22, 'Head / nut'));
  S.flange = () => svg(540, 250,
    Ci(130, 125, 100) + Ci(130, 125, 74, 'none', '6 4') + Ci(130, 125, 36, '#fff') +
    [...Array(8)].map((_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return Ci((130 + 74 * Math.cos(a)).toFixed(1), (125 + 74 * Math.sin(a)).toFixed(1), 8, '#fff'); }).join('') +
    D(30, 125, 230, 125, '', 0, 0) + T(130, 118, 'OD') + LD(130 + 74 * Math.cos(-Math.PI / 4), 125 + 74 * Math.sin(-Math.PI / 4), 230, 22, 'BC / PCD') +
    LD(130 + 74 * Math.cos(Math.PI / 8) + 6, 125 + 74 * Math.sin(Math.PI / 8) + 6, 250, 210, 'hole Ø') +
    P('M330,25 H352 V95 H372 L392,105 H500 V145 H392 L372,155 H352 V225 H330 Z') + R(330, 110, 170, 30, '#fff') + CL(320, 125, 510, 125) +
    E(330, 25, 330, 10) + E(352, 25, 352, 10) + D(330, 14, 352, 14, '', 0, 0) + T(341, 9, 't') +
    E(372, 95, 420, 70) + LD(372, 95, 420, 66, 'hub X') + Tn(415, 240, 'Weld-neck, half section'));
  S.keyway = () => svg(320, 240,
    `<circle cx="150" cy="130" r="98" fill="#eef2f6" stroke="${C.s}" stroke-width="1.6"/>` +
    `<path d="M150,62 m-68,0 a68,68 0 1,0 136,0" fill="none"/>` +
    `<path d="M136,62 A68,68 0 1 0 164,62 V76 H136 Z" fill="${C.f}" stroke="${C.s}" stroke-width="1.6"/>` +
    R(136, 50, 28, 26, '#f6d7a7') + L(136, 76, 164, 76, C.s) +
    CL(40, 130, 260, 130) + CL(150, 20, 150, 240) +
    E(136, 50, 136, 26) + E(164, 50, 164, 26) + D(136, 32, 164, 32, 'b', 150, 24) +
    E(164, 50, 236, 50) + E(164, 76, 236, 76) + D(228, 50, 228, 76, 'h', 236, 67, 'start') +
    E(136, 62, 96, 62) + E(136, 76, 96, 76) + D(104, 62, 104, 76, '', 0, 0) + T(98, 74, 't₁ (shaft)', 'end') +
    E(164, 62, 194, 62) + D(186, 50, 186, 62, '', 0, 0) + T(192, 46, 't₂ (hub)', 'start') + D(82, 130, 218, 130, '', 0, 0) + T(150, 150, 'd'));
  S.stuffing = () => svg(540, 250,
    P('M30,30 H250 V70 H140 V180 H250 V220 H30 Z') + R(30, 108, 330, 34, '#eef2f6') + CL(20, 125, 380, 125) +
    [...Array(5)].map((_, i) => R(140 + i * 20, 72, 20, 34, '#f6d7a7') + R(140 + i * 20, 144, 20, 34, '#f6d7a7')).join('') +
    P('M240,72 H262 V40 H290 V106 H240 Z') + P('M240,178 H262 V210 H290 V144 H240 Z') +
    E(140, 106, 140, 236) + E(240, 106, 240, 236) + D(140, 230, 240, 230, 'depth ≈ 4–6 s', 190, 246) +
    E(160, 72, 160, 52) + LD(150, 88, 110, 16, 's (packing)', 'end') +
    E(300, 108, 330, 108) + E(300, 142, 330, 142) + D(322, 108, 322, 142, 'd', 330, 130, 'start') +
    E(250, 70, 396, 70) + E(250, 180, 396, 180) + D(388, 70, 388, 180, 'D = d + 2s', 394, 130, 'start') + Tn(275, 30, 'gland') + Tn(80, 125.5 + 4, 'shaft'));
  const motor = (x, y, o) => {
    const g = []; const W = 70, H = 38;
    g.push(R(0, 0, W, H, C.f, 4)); for (let i = 10; i < W; i += 10) g.push(L(i, 3, i, H - 3, '#9aa7b4'));
    g.push(R(W, H / 2 - 4, 16, 8, '#bbb'));
    if (o.feet) g.push(R(8, H, 12, 7, '#9aa7b4'), R(W - 20, H, 12, 7, '#9aa7b4'), L(-6, H + 7, W + 8, H + 7, '#555'));
    if (o.flange === 'L') g.push(R(W, -10, 6, H + 20, '#7fa7d6'));
    if (o.flange === 'S') g.push(R(W, 3, 5, H - 6, '#8fcf9a'));
    return `<g transform="translate(${x},${y}) rotate(${o.rot || 0} 35 19)">${g.join('')}</g>`;
  };
  S.motor_im = () => {
    const cells = [['IM B3', { feet: 1 }], ['IM B5', { flange: 'L' }], ['IM B14', { flange: 'S' }], ['IM B35', { feet: 1, flange: 'L' }],
      ['IM V1 (shaft down)', { flange: 'L', rot: 90 }], ['IM V3 (shaft up)', { flange: 'L', rot: -90 }], ['IM V18 (shaft down)', { flange: 'S', rot: 90 }], ['IM V5 (feet, shaft down)', { feet: 1, rot: 90 }]];
    let b = ''; cells.forEach(([n, o], i) => { const cx = (i % 4) * 135, cy = Math.floor(i / 4) * 150; b += motor(cx + 28, cy + 45, o) + T(cx + 67, cy + 140, n, 'middle', C.t, 'font-size="12"'); });
    return svg(540, 330, b + Tn(270, 322, 'Blue = large flange (FF/B5), green = face / small flange (FT/B14)'));
  };

  const css = `.sketch{background:#fff;border-radius:4px;padding:6px}.sketch svg{display:block;width:100%;height:auto;max-height:300px}
.dim-diagram{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 16px}.dim-card{background:#fafafa;border:1px solid #ddd;border-radius:8px;padding:10px 12px 8px;flex:1 1 280px;max-width:460px}
.dim-card.wide{max-width:620px}.dim-card .cap{font-size:12px;color:#555;margin-top:8px;line-height:1.45}.dim-card .cap strong{color:#222}`;
  window.__sketches = S;
  function render() {
    if (!document.getElementById('sketch-css')) { const st = document.createElement('style'); st.id = 'sketch-css'; st.textContent = css; document.head.appendChild(st); }
    document.querySelectorAll('.sketch[data-sketch]').forEach(el => { const f = S[el.dataset.sketch]; if (f) el.innerHTML = f(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
