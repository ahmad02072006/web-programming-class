const fs = require('fs');
const path = require('path');
const lines = fs.readFileSync(path.join(__dirname, '..', '.gitignore'), 'utf8').split('\n').map(s => s.trim());
const ok = lines.some(l => /^\/?node_modules\/?$/.test(l));
console.log(ok ? '✔ node_modules/ is ignored' : '✘ add node_modules/ to .gitignore');
process.exit(ok ? 0 : 1);
