const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'data.json');

console.log('start');
console.log('sync :', JSON.parse(fs.readFileSync(file, 'utf8')));
fs.promises.readFile(file, 'utf8')
  .then(t => console.log('async:', JSON.parse(t)))
  .catch(err => console.error('Read failed:', err.message));
console.log('end of script');
