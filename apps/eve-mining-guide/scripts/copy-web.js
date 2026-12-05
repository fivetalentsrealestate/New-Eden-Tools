// Copies the Mining Guide web page (site/mining) into this app as its offline copy.
'use strict';
const fs = require('fs');
const path = require('path');
const from = path.join(__dirname, '..', '..', '..', 'site', 'mining');
const to = path.join(__dirname, '..', 'web');
fs.rmSync(to, { recursive: true, force: true });
fs.mkdirSync(to, { recursive: true });
for (const f of fs.readdirSync(from)) {
  if (f === 'sw.js') continue; // the desktop app doesn't need the browser's offline worker
  fs.copyFileSync(path.join(from, f), path.join(to, f));
}
console.log('Copied Mining Guide page into web/');
