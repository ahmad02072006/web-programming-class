const { promises: fsp } = require('fs');
const path = require('path');

async function main(dir = '.') {
  const names = await fsp.readdir(dir);
  let total = 0;
  for (const name of names) {
    const st = await fsp.stat(path.join(dir, name));
    if (!st.isDirectory()) total += st.size;
    console.log((st.isDirectory() ? 'DIR ' : 'FILE') + '  ' + name + '  ' + st.size + ' B');
  }
  console.log(`${names.length} entries, files total ${total} bytes`);
}
main(process.argv[2]).catch(e => { console.error('Failed:', e.message); process.exit(1); });
