#!/usr/bin/env node
/* Creates a new Semester Starmap project from the starter bundled with this skill.

     node init-project.js <target folder>

   Copies assets/starter/ into the target (refusing to overwrite an existing project), writes .claude/launch.json
   so the page can be previewed with a dev server named "starmap", and runs the first build. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const target = process.argv[2];
if (!target) { console.error('Usage: node init-project.js <target folder>'); process.exit(1); }
const src = path.join(__dirname, '..', 'assets', 'starter'), dst = path.resolve(target);
if (fs.existsSync(path.join(dst, 'build.js')) || fs.existsSync(path.join(dst, 'knowledge'))) {
  console.error(`${dst} already holds a starmap project (build.js or knowledge/ exists). Nothing was changed.`); process.exit(1);
}
fs.mkdirSync(dst, { recursive: true });
fs.cpSync(src, dst, { recursive: true });
fs.mkdirSync(path.join(dst, '.claude'), { recursive: true });
const serve = path.join(dst, 'tools', 'serve.js').split(path.sep).join('/');
fs.writeFileSync(path.join(dst, '.claude', 'launch.json'), JSON.stringify({ version: '0.0.1', configurations: [{ name: 'starmap', runtimeExecutable: 'node', runtimeArgs: [serve], port: 4173 }] }, null, 2) + '\n');
console.log(`Created ${dst}`);
execFileSync(process.execPath, [path.join(dst, 'build.js')], { stdio: 'inherit' });
console.log('Next: read knowledge/_authoring.md, then add the first course.');
