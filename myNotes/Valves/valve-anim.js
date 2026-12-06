/* Animated valve sections: <div class="valve-anim" data-valve="gate"></div> */
(function () {
  const css = `.valve-anim{background:#fafafa;border:1px solid #ddd;border-radius:8px;padding:10px 12px;margin:0 0 16px;max-width:560px}
.valve-anim svg{width:100%;height:auto;display:block;background:#fff;border-radius:4px}
.va-ctl{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:12.5px;color:#444;flex-wrap:wrap}
.va-ctl input[type=range]{flex:1;min-width:140px}.va-ctl button{border:1px solid #bbb;background:#fff;border-radius:4px;padding:4px 10px;cursor:pointer;font-size:12.5px}
.va-note{font-size:12px;color:#666;margin-top:6px}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const S = '#2c3e50', F = '#dfe6ee', M = '#b8c4d0', R = '#c0392b';
  const pipe = `<rect x="0" y="80" width="360" height="40" fill="#eef5fb"/><path d="M0,78 H120 M240,78 H360 M0,122 H120 M240,122 H360" stroke="${S}" stroke-width="4"/>`;
  const body = `<path d="M120,78 C120,48 240,48 240,78 M120,122 C120,152 240,152 240,122" fill="none" stroke="${S}" stroke-width="4"/>`;
  const T = {
    gate:   { lab: 'Handwheel turns (closed → open)', ch: 'Quick opening near shut, then flat: use fully open or fully shut', f: p => Math.pow(p, 0.6),
      draw: p => body + `<rect x="166" y="${24}" width="28" height="56" fill="none" stroke="${S}" stroke-width="3"/>` + `<rect x="${170}" y="${80 - 40 * p}" width="20" height="42" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="178" y="${4 - 40 * p}" width="4" height="${78}" fill="${S}"/>` },
    globe:  { lab: 'Stem lift', ch: 'Roughly linear: good for throttling', f: p => p,
      draw: p => body + `<path d="M150,122 V100 H172 M188,100 H210 V78" stroke="${S}" stroke-width="4" fill="none"/><rect x="${163}" y="${92 - 20 * p}" width="34" height="8" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="178" y="${20 - 20 * p}" width="4" height="72" fill="${S}"/>` },
    ball:   { lab: 'Quarter turn (0–90°)', ch: 'Equal-percentage-like at small openings; on/off or V-port for control', f: p => p * p,
      draw: p => body + `<g transform="rotate(${-(1 - p) * 90} 180 100)"><circle cx="180" cy="100" r="32" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="148" y="86" width="64" height="28" fill="#eef5fb"/></g><circle cx="180" cy="100" r="32" fill="none" stroke="${S}" stroke-width="2"/>` },
    plug:   { lab: 'Quarter turn (0–90°)', ch: 'Similar to ball; tapered plug, often lubricated or sleeved', f: p => Math.pow(p, 1.5),
      draw: p => body + `<g transform="rotate(${-(1 - p) * 90} 180 100)"><path d="M156,64 H204 L196,136 H164 Z" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="150" y="88" width="60" height="24" fill="#eef5fb"/></g>` },
    butterfly: { noPipe: 1, lab: 'Quarter turn (0–90°)', ch: 'Most control between 20° and 70° open; disc stays in the flow', f: p => Math.pow(p, 1.8),
      draw: p => `<path d="M0,78 H360 M0,122 H360" stroke="${S}" stroke-width="4"/><g transform="rotate(${p * 90} 180 100)"><ellipse cx="180" cy="100" rx="4" ry="21" fill="${M}" stroke="${S}" stroke-width="2"/></g><circle cx="180" cy="100" r="3" fill="${S}"/><rect x="178" y="40" width="4" height="38" fill="${S}"/>` },
    diaphragm: { noPipe: 1, lab: 'Compressor lift', ch: 'Quick opening; weir type gives some throttling', f: p => Math.sqrt(p),
      draw: p => `<path d="M0,78 H140 M220,78 H360 M0,122 H360" stroke="${S}" stroke-width="4"/><path d="M160,122 Q180,98 200,122" fill="${S}"/><path d="M140,78 Q180,${70 + (1 - p) * 64} 220,78" fill="#f6d7a7" stroke="${S}" stroke-width="2"/><rect x="176" y="${40 - 10 * p}" width="8" height="${36}" fill="${S}"/>` },
    needle: { lab: 'Fine stem lift (many turns)', ch: 'Linear, very fine control at low flow', f: p => p,
      draw: p => body + `<path d="M150,122 V100 H172 M188,100 H210" stroke="${S}" stroke-width="4" fill="none"/><path d="M174,${56 - 24 * p} H186 V${80 - 24 * p} L180,${100 - 24 * p} L174,${80 - 24 * p} Z" fill="${M}" stroke="${S}" stroke-width="2"/>` },
    pinch:  { noPipe: 1, lab: 'Sleeve squeeze', ch: 'Full bore when open; ideal for slurries and powders', f: p => Math.pow(p, 1.2),
      draw: p => `<path d="M0,78 H120 M240,78 H360 M0,122 H120 M240,122 H360" stroke="${S}" stroke-width="4"/><path d="M120,80 Q180,${80 + (1 - p) * 40} 240,80 M120,120 Q180,${120 - (1 - p) * 40} 240,120" stroke="#333" stroke-width="5" fill="none"/><rect x="170" y="${44 + (1 - p) * 20}" width="20" height="12" fill="${M}" stroke="${S}"/><rect x="170" y="${144 - (1 - p) * 20}" width="20" height="12" fill="${M}" stroke="${S}"/>` },
    check:  { lab: 'Forward flow (0 = no flow / reverse)', ch: 'Opens on forward flow; closes on reverse flow', f: p => p,
      draw: p => body + `<g transform="rotate(${-Math.min(75, p * 90)} 162 72)"><rect x="158" y="72" width="8" height="52" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/></g><circle cx="162" cy="72" r="3" fill="${S}"/>` },
    relief: { noPipe: 1, lab: 'Inlet pressure (% of set pressure)', range: 120, ch: 'Stays shut below set; lifts and reaches full lift at about 10 % overpressure', f: p => Math.max(0, Math.min(1, (p * 120 - 100) / 10)),
      draw: p => { const l = Math.max(0, Math.min(1, (p * 120 - 100) / 10)) * 14; return `<rect x="160" y="120" width="40" height="80" fill="#eef5fb"/><path d="M158,200 V100 M202,200 V100" stroke="${S}" stroke-width="4"/><path d="M200,78 H360 M200,122 H360" stroke="${S}" stroke-width="4"/><path d="M150,98 V40 H230 V78" fill="none" stroke="${S}" stroke-width="4"/><rect x="160" y="${90 - l}" width="40" height="8" fill="${M}" stroke="${S}" stroke-width="2"/><path d="M180,${90 - l} ${Array.from({ length: 6 }, (_, i) => `L${i % 2 ? 170 : 190},${90 - l - (i + 1) * ((46 - l) / 6)}`).join(' ')}" fill="none" stroke="${R}" stroke-width="2"/><text x="250" y="60" font-size="12" fill="${R}">${Math.round(p * 120)} % of set</text>`; } },
    control: { lab: 'Signal 4–20 mA', ch: 'Globe body with actuator; trim usually equal percentage (shown)', f: p => p <= 0 ? 0 : Math.pow(50, p - 1),
      draw: p => body + `<path d="M150,122 V100 H172 M188,100 H210 V78" stroke="${S}" stroke-width="4" fill="none"/><rect x="163" y="${92 - 20 * p}" width="34" height="8" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="178" y="${30 - 20 * p}" width="4" height="62" fill="${S}"/><path d="M140,${30 - 20 * p} Q180,${0 - 20 * p} 220,${30 - 20 * p}" fill="#f6d7a7" stroke="${S}"/><text x="230" y="30" font-size="12" fill="${R}">${(4 + 16 * p).toFixed(1)} mA</text>` },
    solenoid: { lab: 'Coil (off ↔ on)', ch: 'On/off only: snaps open when the coil is energised', f: p => p >= 0.5 ? 1 : 0,
      draw: p => { const o = p >= 0.5; return body + `<path d="M150,122 V100 H172 M188,100 H210 V78" stroke="${S}" stroke-width="4" fill="none"/><rect x="163" y="${o ? 76 : 92}" width="34" height="8" rx="2" fill="${M}" stroke="${S}" stroke-width="2"/><rect x="160" y="14" width="40" height="44" fill="${o ? '#f6d7a7' : '#eee'}" stroke="${S}" stroke-width="2"/><text x="180" y="40" font-size="12" text-anchor="middle" fill="${R}">${o ? 'ON' : 'OFF'}</text><rect x="178" y="${o ? 40 : 56}" width="4" height="${o ? 36 : 36}" fill="${S}"/>`; } }
  };
  function init(el) {
    const t = T[el.dataset.valve]; if (!t) return;
    const max = t.range || 100;
    el.innerHTML = `<svg viewBox="0 0 360 200"><g class="va-flow"></g><g class="va-v"></g></svg><div class="va-ctl"><button>▶ Play</button><input type="range" min="0" max="1000" value="0"/><span class="va-r"></span></div><div class="va-note">${t.ch}</div>`;
    const sl = el.querySelector('input'), btn = el.querySelector('button'), out = el.querySelector('.va-r'), gv = el.querySelector('.va-v'), gf = el.querySelector('.va-flow');
    let p = 0, playing = false, dir = 1, last = 0; const dots = Array.from({ length: 14 }, (_, i) => ({ x: i * 26, y: 86 + (i * 7) % 28 }));
    const draw = () => { gv.innerHTML = (t.noPipe ? '' : pipe.replace('<rect x="0" y="80" width="360" height="40" fill="#eef5fb"/>', '')) + t.draw(p); out.textContent = `${t.lab}: ${Math.round(p * max)} %  ·  flow ≈ ${Math.round(t.f(p) * 100)} %`; };
    const tick = ts => {
      const dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts;
      if (playing) { p += dir * dt * 0.25; if (p >= 1) { p = 1; dir = -1; } if (p <= 0) { p = 0; dir = 1; } sl.value = p * 1000; draw(); }
      const v = t.f(p) * 160; dots.forEach(d => { d.x += v * dt; if (d.x > 360) d.x -= 364; });
      const x0 = t.noPipe && el.dataset.valve === 'relief' ? 200 : 0; gf.innerHTML = `<rect x="${x0}" y="80" width="${360 - x0}" height="40" fill="#eef5fb"/>` + (t.f(p) > 0.001 ? dots.filter(d => d.x >= x0).map(d => `<circle cx="${d.x}" cy="${d.y}" r="2.6" fill="#4a78b0" opacity=".7"/>`).join('') : '');
      requestAnimationFrame(tick);
    };
    sl.addEventListener('input', () => { p = sl.value / 1000; playing = false; btn.textContent = '▶ Play'; draw(); });
    btn.addEventListener('click', () => { playing = !playing; btn.textContent = playing ? '❚❚ Pause' : '▶ Play'; });
    draw(); requestAnimationFrame(tick);
  }
  const go = () => document.querySelectorAll('.valve-anim[data-valve]').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
