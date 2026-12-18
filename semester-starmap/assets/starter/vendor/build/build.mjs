// Bundles the Liquid Glass UI engine and components (../liquid-glass/src; one local change, see ../liquid-glass/LOCAL-CHANGES.txt) with React
// and adapter.jsx into one script the page inlines: ../../src/vendor/liquid-glass.bundle.js
// Run: npm install, then npm run build (from this folder).
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const licence = readFileSync(join(here, '../liquid-glass/LICENSE'), 'utf8').trim()
const commit = readFileSync(join(here, '../liquid-glass/COMMIT'), 'utf8').trim()
const banner = `/*! Liquid Glass UI (engine and components), https://github.com/bilalgursen/liquid-glass at ${commit}, bundled with React.\n${licence}\n*/`

await build({
  entryPoints: [join(here, 'adapter.jsx')],
  outfile: join(here, '../../src/vendor/liquid-glass.bundle.js'),
  bundle: true,
  nodePaths: [join(here, 'node_modules')],
  format: 'iife',
  minify: true,
  target: 'es2022',
  jsx: 'automatic',
  legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: banner },
  logLevel: 'info',
})
