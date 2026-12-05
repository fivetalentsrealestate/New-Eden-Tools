// Checks the bundled Mining Guide page and its data load.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
require('./copy-web');
const web = path.join(__dirname, '..', 'web');
for (const f of ['index.html', 'data.js', 'ore-info.js', 'icon-512.png']) if (!fs.existsSync(path.join(web, f))) throw new Error(f + ' missing');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(web, 'data.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(web, 'ore-info.js'), 'utf8'), ctx);
const M = ctx.window.MINING;
const n = { ores: M.ores.length, gas: M.gas.length, kb: M.KB.length };
if (n.ores < 60 || n.gas < 20 || n.kb < 20 || !ctx.window.OreInfo) throw new Error('data looks incomplete: ' + JSON.stringify(n));
const html = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]); // syntax check
console.log('Mining Guide page OK:', JSON.stringify(n));
