// Demo figure used by the "What a topic can contain" example topic. A minimal example of the widget API.
widget('demo-wave', (root, opts, kit) => {
  const W = 640, H = 220, mid = H / 2;
  const svg = kit.svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'A sine wave whose amplitude and frequency follow the sliders' }, root);
  kit.svg('line', { x1: 40, y1: mid, x2: W - 10, y2: mid, stroke: kit.line }, svg);
  kit.svg('line', { x1: 40, y1: 10, x2: 40, y2: H - 10, stroke: kit.line }, svg);
  kit.svg('text', { x: W - 12, y: mid + 16, 'text-anchor': 'end', text: 't = 1 s' }, svg);
  const path = kit.svg('path', { fill: 'none', stroke: kit.focus, 'stroke-width': 2 }, svg);
  const out = kit.readout(root);
  let A = 1, f = 2;
  const draw = () => {
    let d = '';
    for (let i = 0; i <= 300; i++) { const t = i / 300, x = 40 + t * (W - 50), y = mid - A * 40 * Math.sin(2 * Math.PI * f * t); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    kit.set(path, { d });
    out.textContent = `A = ${A.toFixed(1)}   f = ${f.toFixed(1)} Hz   period T = ${(1 / f).toFixed(2)} s`;
  };
  kit.slider(root, { label: 'Amplitude', min: 0.2, max: 2, step: 0.1, value: A, fmt: v => v.toFixed(1) }, v => { A = v; draw(); });
  kit.slider(root, { label: 'Frequency', min: 0.5, max: 6, step: 0.5, value: f, unit: 'Hz', fmt: v => v.toFixed(1) }, v => { f = v; draw(); });
  draw();
});
