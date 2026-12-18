// Adapter between the page (plain JavaScript, no framework) and the Liquid Glass UI components,
// which are React. The components are used as published, with one local change (see ../liquid-glass/LOCAL-CHANGES.txt): this file only
// mounts them, through portals, on elements the page already has.
//
//   LiquidGlass.ok                 the engine has WebGL2 and can draw
//   LiquidGlass.layer(el, props)   put a GlassLayer on el (props as documented in glass-layer.tsx)
//   LiquidGlass.card(el, props)    make el a card: a GlassLayer with what GlassCard gives it (glass-card.tsx)
//   LiquidGlass.lens(el, value)    put a GlassLens in el, a segmented control (see glass-lens.tsx)
//   LiquidGlass.drop(el)           take the glass off el
//   LiquidGlass.sweep()            forget elements that have left the page
import { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'

import { getGlassEngine } from '../liquid-glass/src/engine'
import { GlassLayer } from '../liquid-glass/src/glass-layer'
import { GlassLens } from '../liquid-glass/src/glass-lens'

const items = new Map()
const subs = new Set()
let list = []
let seq = 0
let queued = false
const emit = () => {
  if (queued) return
  queued = true
  queueMicrotask(() => {
    queued = false
    list = [...items.entries()]
    subs.forEach((f) => f())
  })
}
const subscribe = (f) => {
  subs.add(f)
  return () => subs.delete(f)
}
const same = (a, b) => {
  const ka = Object.keys(a)
  return ka.length === Object.keys(b).length && ka.every((k) => Object.is(a[k], b[k]))
}

function Mounts() {
  const all = useSyncExternalStore(subscribe, () => list)
  return all.map(([el, it]) => createPortal(it.kind === 'lens' ? <GlassLens value={it.props.value} /> : <GlassLayer {...it.props} />, el, it.key))
}

const put = (el, kind, props) => {
  const had = items.get(el)
  if (had && had.kind === kind && same(had.props, props)) return
  el.setAttribute('data-glass-host', '')
  items.set(el, { kind, props, key: had ? had.key : 'g' + ++seq })
  emit()
}

// GlassCard wraps its children in an element of its own, which a host that already exists cannot use.
// These are the values it hands to its GlassLayer (CARD_OPTICS, TINT, BLUR and DARK in glass-card.tsx), copied as they are.
const CARD_OPTICS = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: { tintColor: '#282828', tint: 0.62, borderColor: '#ffffff', borderAlpha: 0.45, outlineColor: '#000000', outlineAlpha: 0.17 },
}
const CARD = { material: 'clear', tint: 0.85, blur: 3, swell: false, optics: CARD_OPTICS }

const api = {
  ok: false,
  layer: (el, props = {}) => put(el, 'layer', props),
  card: (el, props = {}) => put(el, 'layer', { ...CARD, ...props }),
  lens: (el, value) => put(el, 'lens', { value }),
  drop(el) {
    if (items.delete(el)) emit()
  },
  sweep() {
    let gone = false
    for (const el of items.keys()) if (!el.isConnected) gone = items.delete(el) || gone
    if (gone) emit()
  },
}

try {
  if (getGlassEngine()) {
    const holder = document.createElement('div')
    holder.hidden = true
    document.body.appendChild(holder)
    createRoot(holder).render(<Mounts />)
    api.ok = true
  }
} catch (err) {
  console.warn('Liquid Glass is off:', err)
}

window.LiquidGlass = api
