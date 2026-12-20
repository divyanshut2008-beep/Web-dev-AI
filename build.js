const fs = require('fs');
const required = ['index.html', 'style.css', 'script.js'];
const missing = required.filter(file => !fs.existsSync(file));
if (missing.length) { console.error('Build failed. Missing files:', missing.join(', ')); process.exit(1); }
const html = fs.readFileSync('index.html', 'utf8');
for (const file of ['style.css', 'script.js']) {
  if (!html.includes(file)) { console.error(`Build failed. ${file} is not linked in index.html`); process.exit(1); }
}
console.log('Build check passed. Flat static project is ready for Vercel deployment.');
