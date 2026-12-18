// Example figure file (one file per lecture). The block scope keeps helpers private to this file.
// This is the figure the example topic places with  :::widget ml3-log-loss
// Figures for MLE Lecture 3, "Inference and log-loss". All drawings are original.
{
  const CYAN = '#0b9fc9', ORANGE = '#d4500f', VIOLET = '#6a4be0';
  const txt = (kit, parent, x, y, text, attrs) => kit.svg('text', Object.assign({ x, y, text }, attrs || {}), parent);
  const col = c => ({ style: 'fill:' + c });
  const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ln = v => Math.log(Math.max(v, 1e-9));
  // The lecture's weather model p(x, t): x = today, t = tomorrow, 0 = rainy, 1 = sunny.
  const P = [[0.45, 0.05], [0.10, 0.40]];
  const WX = ['rainy', 'sunny'];

  // ---------------------------------------------------------------- joint distribution as 100 day-pairs
  widget('ml3-log-loss', (root, opts, kit) => {
    const W = 640, H = 330, YM = 5;
    const svg = kit.svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'The log-loss, minus the natural logarithm of the score given to the observed value, falling from very large values near zero score to zero at score one' }, root);
    const ax = kit.axes(svg, { box: [60, 20, 620, 280], x: [0, 1], y: [0, YM], xticks: [0, 0.2, 0.4, 0.6, 0.8, 1], yticks: [0, 1, 2, 3, 4, 5], xlabel: 'Score q(t | x) given to the value that actually occurred', ylabel: 'Log-loss  -ln q' });
    const curve = kit.svg('path', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5 }, svg);
    const g1 = kit.svg('line', { stroke: kit.focus, 'stroke-dasharray': '3 3' }, svg);
    const g2 = kit.svg('line', { stroke: kit.focus, 'stroke-dasharray': '3 3' }, svg);
    const half = kit.svg('circle', { r: 5, fill: '#ffffff', stroke: kit.soft, 'stroke-width': 2 }, svg);
    const dot = kit.svg('circle', { r: 5.5, fill: kit.focus }, svg);
    txt(kit, svg, 606, 44, 'score near 0: the outcome was a shock, loss grows without limit', { 'text-anchor': 'end' });
    txt(kit, svg, 606, 62, 'score 1: the outcome was certain, loss is 0', { 'text-anchor': 'end' });
    txt(kit, svg, 606, 80, 'hollow dot: the loss if the score were halved', { 'text-anchor': 'end' });
    const out = kit.readout(root);
    let q = 0.8;
    const draw = () => {
      kit.set(curve, { d: ax.curve(v => Math.min(-ln(v), YM), 240, Math.exp(-YM), 1) });
      const l = -ln(q), y = ax.Y(Math.min(l, YM)), lh = -ln(q / 2);
      kit.set(g1, { x1: f1(ax.X(q)), y1: 280, x2: f1(ax.X(q)), y2: f1(y) });
      kit.set(g2, { x1: 60, y1: f1(y), x2: f1(ax.X(q)), y2: f1(y) });
      kit.set(dot, { cx: f1(ax.X(q)), cy: f1(y) });
      kit.set(half, { cx: f1(ax.X(q / 2)), cy: f1(ax.Y(Math.min(lh, YM))) });
      out.textContent = `q = ${f2(q)}: log-loss = -ln ${f2(q)} = ${f3(l)}.   Halve the score to ${f3(q / 2)}: loss = ${f3(lh)} (always ln 2 = 0.693 more)`;
    };
    kit.slider(root, { label: 'Score q given to the observed value', min: 0.01, max: 1, step: 0.01, value: q, fmt: f2 }, v => { q = v; draw(); });
    draw();
  });

  // ---------------------------------------------------------------- population log-loss of a soft predictor
}
