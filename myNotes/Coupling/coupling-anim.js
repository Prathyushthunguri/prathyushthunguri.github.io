/* Animated misalignment types: <div id="misalign-anim"></div> */
(function () {
  const el = document.getElementById('misalign-anim'); if (!el) return;
  const S = '#2c3e50', M = '#b8c4d0', R = '#c0392b', E = '#f6d7a7';
  el.innerHTML = `<style>#misalign-anim .ma-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:10px 0}
#misalign-anim .ma-c{background:#fafafa;border:1px solid #ddd;border-radius:8px;padding:8px}#misalign-anim svg{width:100%;height:auto;background:#fff;border-radius:4px;display:block}
#misalign-anim .ma-t{font-size:12.5px;font-weight:700;color:#222;margin:6px 0 2px}#misalign-anim .ma-d{font-size:12px;color:#555;line-height:1.4}
#misalign-anim .ma-ctl{display:flex;gap:10px;align-items:center;font-size:12.5px;color:#444}#misalign-anim button{border:1px solid #bbb;background:#fff;border-radius:4px;padding:4px 10px;cursor:pointer}</style>
<div class="ma-ctl"><button>❚❚ Pause</button><label>Exaggeration <input type="range" min="1" max="10" value="6"/></label></div>
<div class="ma-grid">
<div class="ma-c"><svg viewBox="0 0 240 140" data-k="par"></svg><div class="ma-t">Parallel (offset δ)</div><div class="ma-d">Centrelines parallel but offset. The element is sheared back and forth every revolution: watch the marker on each hub trace different heights.</div></div>
<div class="ma-c"><svg viewBox="0 0 240 140" data-k="ang"></svg><div class="ma-t">Angular (θ)</div><div class="ma-d">Centrelines meet at the coupling. The gap between hubs opens and closes once per revolution (red bar = gap at the marker).</div></div>
<div class="ma-c"><svg viewBox="0 0 240 140" data-k="ax"></svg><div class="ma-t">Axial (Δx)</div><div class="ma-d">Shaft end float or thermal growth changes the hub gap. Shown as a slow warm-up / cool-down cycle.</div></div>
</div>`;
  const btn = el.querySelector('button'), ex = el.querySelector('input'); let run = true, phi = 0, t = 0, last = 0;
  btn.onclick = () => { run = !run; btn.textContent = run ? '❚❚ Pause' : '▶ Play'; };
  const svgs = [...el.querySelectorAll('svg')];
  const hub = (x, y, h, ang, mark) => {
    const my = y + Math.cos(mark) * h * 0.42, front = Math.sin(mark) > -0.2;
    return `<g transform="rotate(${ang} ${x} ${y})"><rect x="${x - 18}" y="${y - h / 2}" width="36" height="${h}" rx="3" fill="${M}" stroke="${S}" stroke-width="1.6"/>${front ? `<circle cx="${x}" cy="${my}" r="4" fill="${R}"/>` : `<circle cx="${x}" cy="${my}" r="4" fill="none" stroke="${R}"/>`}</g>`;
  };
  const frame = ts => {
    const dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts; if (run) { phi += dt * 2.4; t += dt; }
    const k = ex.value / 10;
    svgs.forEach(s => {
      const kind = s.dataset.k; let g = '';
      if (kind === 'par') {
        const d = 22 * k, yL = 70, yR = 70 + d;
        g += `<rect x="0" y="${yL - 7}" width="96" height="14" fill="${M}" stroke="${S}"/><rect x="144" y="${yR - 7}" width="96" height="14" fill="${M}" stroke="${S}"/>`;
        const mL = yL + Math.cos(phi) * 20, mR = yR + Math.cos(phi) * 20;
        g += `<path d="M114,${mL} L126,${mR}" stroke="${E}" stroke-width="10"/>` + hub(96, yL, 56, 0, phi) + hub(144, yR, 56, 0, phi);
        g += `<line x1="0" y1="${yL}" x2="240" y2="${yL}" stroke="#999" stroke-dasharray="6 3"/><line x1="120" y1="${yR}" x2="240" y2="${yR}" stroke="#999" stroke-dasharray="6 3"/>`;
        g += `<text x="200" y="${yR + 26}" font-size="12" fill="${R}">δ</text><path d="M214,${yL} V${yR}" stroke="${R}" stroke-width="1.5"/>`;
      } else if (kind === 'ang') {
        const th = 10 * k, y = 70, c = Math.cos(phi), gap = 8 + Math.sin(th * Math.PI / 180) * 28 * c;
        g += `<rect x="0" y="${y - 7}" width="96" height="14" fill="${M}" stroke="${S}"/>` + hub(96, y, 56, 0, phi);
        g += `<g transform="rotate(${th} 120 ${y})"><rect x="${144 + (gap - 8)}" y="${y - 7}" width="110" height="14" fill="${M}" stroke="${S}"/></g>` + `<g transform="rotate(${th} 120 ${y})">` + hub(144 + (gap - 8), y, 56, 0, phi).replace(/^<g[^>]*>/, '<g>') + '</g>';
        g += `<rect x="114" y="${y + c * 22 - 3}" width="${Math.max(gap + 4, 1)}" height="6" fill="${R}" opacity=".8"/>`;
        g += `<line x1="0" y1="${y}" x2="240" y2="${y}" stroke="#999" stroke-dasharray="6 3"/><text x="200" y="${y - 30}" font-size="12" fill="${R}">θ</text>`;
      } else {
        const dx = 14 * k * (0.5 - 0.5 * Math.cos(t * 0.8)), y = 70;
        g += `<rect x="0" y="${y - 7}" width="96" height="14" fill="${M}" stroke="${S}"/>` + hub(96, y, 56, 0, phi);
        g += `<rect x="${144 + dx}" y="${y - 7}" width="100" height="14" fill="${M}" stroke="${S}"/>` + hub(144 + dx, y, 56, 0, phi);
        g += `<rect x="114" y="${y - 20}" width="${12 + dx}" height="40" fill="${E}" opacity=".8"/><path d="M114,${y + 40} H${126 + dx}" stroke="${R}" stroke-width="1.5"/><text x="${120 + dx / 2}" y="${y + 56}" font-size="12" fill="${R}" text-anchor="middle">gap + Δx</text>`;
        g += `<line x1="0" y1="${y}" x2="240" y2="${y}" stroke="#999" stroke-dasharray="6 3"/>`;
      }
      s.innerHTML = g;
    });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
