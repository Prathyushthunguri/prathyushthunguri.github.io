/* Shared helpers for the calculator pages: tabs, inputs, results, warnings, SVG charts. */
(function () {
  const css = `
.tk-wrap{display:grid;grid-template-columns:minmax(280px,380px) 1fr;gap:20px;align-items:start}
@media(max-width:900px){.tk-wrap{grid-template-columns:1fr}}
.tk-card{background:var(--panel,#fff);border:1px solid var(--border-light,#ddd);border-radius:10px;padding:16px 18px;box-shadow:var(--shadow-sm,0 2px 8px rgba(0,0,0,.07));margin-bottom:16px}
.tk-card h3{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#555;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid #eee}
.tk-f{display:grid;grid-template-columns:1fr 120px 64px;gap:6px;align-items:center;margin-bottom:7px;font-size:13px}
.tk-f label{font-size:12.5px;color:#333;font-weight:600}
.tk-f input,.tk-f select{width:100%;padding:6px 8px;border:1px solid #ccc;border-radius:4px;font-size:13px;background:#fff;box-sizing:border-box}
.tk-f select.wide{grid-column:2 / span 2}
.tk-f .u{font-size:11.5px;color:#777}
.tk-sub{font-size:11px;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.08em;margin:12px 0 6px}
.tk-res{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.tk-kpi{background:#f7f7f5;border:1px solid #e3e3df;border-radius:8px;padding:10px 12px}
.tk-kpi .k{font-size:12px;color:#666;font-weight:600}
.tk-kpi .v{font-size:20px;font-weight:700;color:#222;margin-top:2px}
.tk-kpi .v small{font-size:12px;font-weight:500;color:#666;margin-left:3px}
.tk-kpi.ok{border-color:#9cc79c;background:#f1f8f1}.tk-kpi.bad{border-color:#e3a1a1;background:#fdf1f1}
.tk-msg{font-size:12.5px;padding:8px 12px;border-radius:0 4px 4px 0;margin:6px 0}
.tk-msg.w{background:#fff8f2;border-left:4px solid #b85c00}.tk-msg.e{background:#fdecea;border-left:4px solid #c00}.tk-msg.i{background:#f2f6fb;border-left:4px solid #4a78b0}
.tk-table{width:100%;border-collapse:collapse;font-size:12.5px}.tk-table th,.tk-table td{padding:6px 8px;border-bottom:1px solid #eee;text-align:left}.tk-table th{background:#f4f4f2}
.tk-table td.n{text-align:right;font-variant-numeric:tabular-nums}
.tk-chart svg{width:100%;height:auto;display:block}
.tk-note{font-size:12.5px;color:#555;line-height:1.6}.tk-note code{background:#f2f2f2;padding:1px 5px;border-radius:3px;font-size:12px}
.tk-tabs{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:18px;border-bottom:2px solid #ccc}
.tk-tabs button{background:#eee;border:1px solid #ccc;border-bottom:none;padding:8px 16px;cursor:pointer;border-radius:6px 6px 0 0;font-size:13px;color:#444}
.tk-tabs button.active{background:#fff;font-weight:700;color:#222;margin-bottom:-2px;border-bottom:2px solid #fff}
.tk-pane{display:none}.tk-pane.active{display:block}
.tk-f input,.tk-f select{min-width:0;max-width:100%}
.tk-wrap>*,.tk-f>*,.tk-pane{min-width:0}
.tk-hint{font-size:12.5px;color:#8a6d3b;background:#fcf8e3;border-left:4px solid #e0c36a;padding:8px 12px;border-radius:0 4px 4px 0;margin:0 0 6px}.tk-hint:empty{display:none}
.tk-empty .tk-res,.tk-empty [id*="msgs"],.tk-empty .tk-card:has(.tk-chart),.tk-empty .tk-card:has(svg){display:none}
.tk-fill{font-size:12.5px;color:#b00;margin-top:8px;flex-basis:100%}.tk-fill:empty{display:none}
input.tk-assumed{color:#888;font-style:italic}.tk-blank{font-weight:400;color:#888;font-size:.9em;text-transform:none;letter-spacing:0}
input.tk-miss{border-color:#d33!important;background:#fff6f6!important}
@media(max-width:600px){
.tk-f{grid-template-columns:minmax(0,1fr) 104px 40px;gap:4px}
.tk-f select.wide{grid-column:1 / -1}
.tk-card{padding:12px}
.tk-res{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.tk-kpi .v{font-size:17px}
.tk-tabs button{padding:7px 10px;font-size:12.5px}
.tk-pane table,.tk-card table,table.spec-table{display:block;max-width:100%;overflow-x:auto}
.tk-wrap{gap:0}
}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const TK = {};
  TK.v = id => { const el = document.getElementById(id); if (!el) return NaN; if (el.value.trim() === '' && el.dataset.opt !== undefined) return parseFloat(el.dataset.opt); const x = parseFloat(el.value); return el.tagName === 'SELECT' && isNaN(x) ? el.value : x; };
  TK.s = id => document.getElementById(id).value;
  TK.fmt = (x, d = 2) => {
    if (x === null || x === undefined || !isFinite(x)) return '–';
    const a = Math.abs(x);
    if (a !== 0 && (a >= 1e6 || a < 1e-3)) return x.toExponential(2);
    return x.toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  };
  TK.kpi = (k, v, u = '', cls = '') => `<div class="tk-kpi ${cls}"><div class="k">${k}</div><div class="v">${v}<small>${u}</small></div></div>`;
  TK.msg = (t, kind = 'w') => `<div class="tk-msg ${kind}">${t}</div>`;
  TK.table = (head, rows) => `<table class="tk-table"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => typeof c === 'number' ? `<td class="n">${TK.fmt(c)}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  TK.set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  TK.tabs = () => document.querySelectorAll('.tk-tabs').forEach(bar => {
    bar.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      bar.querySelectorAll('button').forEach(x => x.classList.remove('active')); b.classList.add('active');
      const grp = bar.dataset.group; document.querySelectorAll(`.tk-pane[data-group="${grp}"]`).forEach(p => p.classList.toggle('active', p.dataset.pane === b.dataset.pane));
      window.dispatchEvent(new Event('resize'));
    }));
  });

  /* Line chart. series: [{pts:[[x,y]...], color, label, dash, dots}], opts: {xlab, ylab, xlog, ylog, xmin,xmax,ymin,ymax, marks:[{x,y,label,color}], vlines:[{x,label}], hlines:[{y,label}]} */
  TK.chart = (el, series, o = {}) => {
    if (typeof el === 'string') el = document.getElementById(el);
    const W = 640, H = 340, ml = 62, mr = 18, mt = 18, mb = 46;
    const all = series.flatMap(s => s.pts).filter(p => isFinite(p[0]) && isFinite(p[1]));
    (o.marks || []).forEach(m => all.push([m.x, m.y]));
    if (!all.length) { el.innerHTML = ''; return; }
    const tx = o.xlog ? Math.log10 : (x => x), ty = o.ylog ? Math.log10 : (y => y);
    let x0 = o.xmin ?? Math.min(...all.map(p => p[0])), x1 = o.xmax ?? Math.max(...all.map(p => p[0]));
    let y0 = o.ymin ?? Math.min(0, ...all.map(p => p[1])), y1 = o.ymax ?? Math.max(...all.map(p => p[1])) * 1.08;
    if (o.ylog) y0 = o.ymin ?? Math.min(...all.map(p => p[1]));
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    const X = x => ml + (tx(x) - tx(x0)) / (tx(x1) - tx(x0)) * (W - ml - mr);
    const Y = y => H - mb - (ty(y) - ty(y0)) / (ty(y1) - ty(y0)) * (H - mt - mb);
    const ticks = (a, b, log) => {
      if (log) { const t = []; for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) [1, 2, 5].forEach(m => { const v = m * 10 ** e; if (v >= a * 0.999 && v <= b * 1.001) t.push(v); }); return t; }
      const span = b - a, step0 = span / 6, mag = 10 ** Math.floor(Math.log10(step0)); const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0);
      const t = []; for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) t.push(+v.toPrecision(10)); return t;
    };
    let g = `<rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}" fill="#fff" stroke="#ccc"/>`;
    ticks(x0, x1, o.xlog).forEach(t => { g += `<line x1="${X(t)}" y1="${mt}" x2="${X(t)}" y2="${H - mb}" stroke="#eee"/><text x="${X(t)}" y="${H - mb + 15}" font-size="11" text-anchor="middle" fill="#555">${TK.fmt(t, 3)}</text>`; });
    ticks(y0, y1, o.ylog).forEach(t => { g += `<line x1="${ml}" y1="${Y(t)}" x2="${W - mr}" y2="${Y(t)}" stroke="#eee"/><text x="${ml - 6}" y="${Y(t) + 4}" font-size="11" text-anchor="end" fill="#555">${TK.fmt(t, 3)}</text>`; });
    g += `<text x="${(ml + W - mr) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#333">${o.xlab || ''}</text>`;
    g += `<text transform="translate(14 ${(mt + H - mb) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#333">${o.ylab || ''}</text>`;
    g += `<clipPath id="tkc"><rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}"/></clipPath><g clip-path="url(#tkc)">`;
    (o.vlines || []).forEach(v => { g += `<line x1="${X(v.x)}" y1="${mt}" x2="${X(v.x)}" y2="${H - mb}" stroke="${v.color || '#999'}" stroke-dasharray="5 4"/><text x="${X(v.x) + 4}" y="${mt + 14}" font-size="11" fill="${v.color || '#666'}">${v.label || ''}</text>`; });
    (o.hlines || []).forEach(v => { g += `<line x1="${ml}" y1="${Y(v.y)}" x2="${W - mr}" y2="${Y(v.y)}" stroke="${v.color || '#999'}" stroke-dasharray="5 4"/><text x="${W - mr - 4}" y="${Y(v.y) - 4}" font-size="11" text-anchor="end" fill="${v.color || '#666'}">${v.label || ''}</text>`; });
    series.forEach(s => {
      const pts = s.pts.filter(p => isFinite(p[0]) && isFinite(p[1]) && (!o.ylog || p[1] > 0) && (!o.xlog || p[0] > 0));
      if (s.dots) pts.forEach(p => g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${s.color}"/>`);
      else g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} points="${pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`;
    });
    g += '</g>';
    (o.marks || []).forEach(m => { g += `<circle cx="${X(m.x)}" cy="${Y(m.y)}" r="5.5" fill="${m.color || '#c0392b'}" stroke="#fff" stroke-width="1.5"/><text x="${X(m.x) + (m.below ? -8 : 8)}" y="${Y(m.y) + (m.below ? 20 : -8)}" text-anchor="${m.below ? 'end' : 'start'}" font-size="12" font-weight="600" fill="${m.color || '#c0392b'}">${m.label || ''}</text>`; });
    let lx = ml + 10; const leg = series.filter(s => s.label).map(s => { const w = 26 + s.label.length * 6.4; const r = `<line x1="${lx}" y1="${mt + 12}" x2="${lx + 18}" y2="${mt + 12}" stroke="${s.color}" stroke-width="3" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''}/><text x="${lx + 22}" y="${mt + 16}" font-size="11.5" fill="#333">${s.label}</text>`; lx += w; return r; }).join('');
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif"><g>${g}</g><rect x="${ml + 4}" y="${mt + 2}" width="${lx - ml - 4}" height="20" fill="#fff" opacity=".85"/>${leg}</svg>`;
  };

  // Inputs start empty. A calculator runs only when every required number field in its scope is filled.
  const skipField = el => { if (el.readOnly || el.disabled || el.type === 'hidden' || el.dataset.opt !== undefined || el.dataset.tbl) return true;
    const f = el.closest('.tk-f'); if (f && (f.style.display === 'none' || parseFloat(f.style.opacity) < 0.6)) return true; return false; };
  TK.missing = scope => [...scope.querySelectorAll('input[type=number]')].filter(el => !skipField(el) && !isFinite(parseFloat(el.value)));
  TK.bind = (fn, scope) => {
    const sc = () => (typeof scope === 'string' ? document.querySelector(scope) : scope) || document.querySelector('.tk-pane[data-pane="calc"]') || document.body;
    const go = () => { const s = sc(); const miss = TK.missing(s); s.classList.toggle('tk-empty', miss.length > 0);
      s.querySelectorAll('.tk-res').forEach(r => { const card = r.closest('.tk-card') || r.parentElement; if (!card.querySelector(':scope > .tk-hint')) { const h = document.createElement('div'); h.className = 'tk-hint'; (card.querySelector('h3') || card.firstChild).after(h); } card.querySelector(':scope > .tk-hint').textContent = miss.length ? 'Fill in all inputs to see the results' + (miss.length <= 4 ? ' (still empty: ' + miss.map(TK.labelOf).join(', ') + ').' : ' (' + miss.length + ' still empty).') : ''; });
      if (!miss.length) { try { fn(); } catch (e) { console.error(e); } } };
    document.addEventListener('input', e => { if (e.target.matches && e.target.matches('input,select') && sc().contains(e.target)) go(); });
    document.addEventListener('DOMContentLoaded', go); if (document.readyState !== 'loading') go(); };
  TK.labelOf = el => { if (el.labels && el.labels[0]) return el.labels[0].textContent.replace(/\s*\(.*$/, '').trim();
    let p = el.parentElement; for (let k = 0; k < 3 && p; k++, p = p.parentElement) { const l = p.querySelector('label,.calc-label,.lb'); if (l && !l.contains(el)) return l.textContent.replace(/\s*\(.*$/, '').trim(); } return el.id; };
  // Hand-written calculators with a Calculate button: stop and say what is missing instead of computing with blanks.
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button[onclick]'); if (!b) return;
    const on = b.getAttribute('onclick'); if (!/^\s*(calc|run)\w*\(\)/i.test(on)) return;
    const scope = b.closest('.tab-panel') || b.closest('.card') || document.body;
    const miss = TK.missing(scope).filter(el => el.offsetParent !== null);
    let box = b.parentElement.querySelector(':scope > .tk-fill'); if (!box) { box = document.createElement('div'); box.className = 'tk-fill'; b.parentElement.appendChild(box); }
    if (miss.length) { e.stopImmediatePropagation(); e.preventDefault(); box.textContent = 'Fill in: ' + miss.map(TK.labelOf).join(', '); miss.forEach(el => el.classList.add('tk-miss')); }
    else { box.textContent = ''; scope.querySelectorAll('.tk-miss').forEach(el => el.classList.remove('tk-miss'));
      scope.querySelectorAll('input[data-opt]').forEach(el => { if (el.value.trim() === '' && !el.closest('.tk-f')) { el.value = el.dataset.opt; el.classList.add('tk-assumed'); } }); } }, true);
  const optLabels = () => document.querySelectorAll('input[data-opt]').forEach(el => { if (el.closest('.tk-f') || el.dataset.optl) return; el.dataset.optl = 1;
    let p = el.parentElement, l = null; for (let k = 0; k < 3 && p && !l; k++, p = p.parentElement) { const c = p.querySelector('label,.calc-label'); if (c && !c.contains(el)) l = c; }
    if (l) { const sp = document.createElement('span'); sp.className = 'tk-blank'; sp.textContent = ' (blank = ' + el.dataset.opt + ')'; l.appendChild(sp); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', optLabels); else optLabels();
  document.addEventListener('input', e => { if (!e.target.classList) return; if (e.target.classList.contains('tk-miss') && e.target.value !== '') e.target.classList.remove('tk-miss'); e.target.classList.remove('tk-assumed'); });
  TK.g = 9.80665; TK.Patm = 101325;
  TK.rhoAir = (Tc, Pa = 101325) => Pa / (287.05 * (Tc + 273.15));
  TK.muAir = Tc => 1.716e-5 * Math.pow((Tc + 273.15) / 273.15, 1.5) * (273.15 + 110.4) / (Tc + 273.15 + 110.4); // Sutherland
  window.TK = TK;
  document.addEventListener('DOMContentLoaded', TK.tabs);
})();
