const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n');
const t = +lines[0];
const out = [];
for (let i = 1; i <= t; i++) {
  out.push(lines[i].replace(/(.)\1*/g, (m) => m.length + m[0]));
}
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', out.join('\n'));
