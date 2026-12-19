import fs from 'node:fs';

function readInput() {
  try {
    const name = fs.readdirSync('/input').find((f) => f.endsWith('.in'));
    if (name) {
      return { text: fs.readFileSync('/input/' + name, 'utf8'), id: name.slice(0, -3) };
    }
  } catch {}
  return { text: fs.readFileSync(0, 'utf8'), id: null };
}

function check(raw) {
  const s = raw.replace(/ /g, '').toUpperCase();
  const a = s.charCodeAt(0);
  const b = s.charCodeAt(1);
  if (!(a >= 65 && a <= 90 && b >= 65 && b <= 90)) return 'XX INVALID';
  const cc = s.slice(0, 2);
  if (s.length < 15 || s.length > 34) return cc + ' INVALID';
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return cc + ' INVALID';
  let rem = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt((i + 4) % s.length);
    if (code >= 48 && code <= 57) {
      rem = (rem * 10 + code - 48) % 97;
    } else {
      rem = (rem * 100 + code - 55) % 97;
    }
  }
  return cc + (rem === 1 ? ' VALID' : ' INVALID');
}

const { text, id } = readInput();
let lines;
if (text === '') {
  lines = [];
} else {
  lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
}
const out = lines
  .map((line) => check(line.endsWith('\r') ? line.slice(0, -1) : line))
  .join('\n');
const result = out === '' ? '' : out + '\n';
if (id === null) {
  process.stdout.write(result);
} else {
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync('/output/' + id + '.out', result);
}
