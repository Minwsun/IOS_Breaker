// Verify every active hook's host is covered by the [MITM] hostname list.
// Usage: node scripts/check-mitm-scope.cjs All_In_One.conf
const fs = require('node:fs');

const BS = String.fromCharCode(92);
const strip = (s) => s.split(BS).join('');
const file = process.argv[2] || 'All_In_One.conf';
const text = fs.readFileSync(file, 'utf8');

const toRegex = (entry) =>
  new RegExp(
    '^' + strip(entry).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'
  );

const mitm = (text.match(/^hostname = (.*)$/m)?.[1] ?? '')
  .split(',')
  .map((x) => x.trim())
  .filter((x) => x && !x.startsWith('-') && x !== '%APPEND%')
  .map(toRegex);

// Expand the innermost (a|b) group, repeating until none is left.
const expandAlternation = (expr) => {
  let out = [expr.replace(/\([^()]*\)\?/g, '')];
  for (let guard = 0; guard < 6; guard++) {
    let changed = false;
    const next = [];
    for (const e of out) {
      const m = e.match(/\(([^()]*\|[^()]*)\)/);
      if (!m) {
        next.push(e);
        continue;
      }
      changed = true;
      for (const alt of m[1].split('|')) {
        next.push(e.slice(0, m.index) + alt + e.slice(m.index + m[0].length));
      }
    }
    out = next;
    if (!changed) break;
  }
  return out.map((e) => e.replace(/\([^()]*\)\?/g, '').replace(/\.\+|\.\*/g, 'x'));
};

const hostsOf = (pattern) => {
  const hosts = [];
  for (const variant of expandAlternation(strip(pattern))) {
    const m = variant.match(/https?\??:\/\/([^/\s,]+)/);
    if (m) hosts.push(m[1]);
  }
  return hosts;
};

let missing = 0;
const report = (label, hosts) => {
  if (hosts === null) return console.log(`OK   ${label.padEnd(18)}(no host)`);
  const ok = hosts.length > 0 && hosts.every((h) => mitm.some((re) => re.test(h)));
  if (!ok) missing++;
  console.log(`${ok ? 'OK  ' : 'MISS'} ${label.padEnd(18)}${hosts.join(' , ')}`);
};

for (const line of text.split(/\r?\n/)) {
  if (line.trim().startsWith('#') || !line.includes('script-path=')) continue;
  const name = line.split('=')[0].trim();
  if (line.includes('type=cron')) report(name, null);
  else {
    const pattern = line.match(/pattern=([^,]+)/);
    report(name, pattern ? hostsOf(pattern[1]) : ['(no pattern)']);
  }
}
for (const line of text.split(/\r?\n/)) {
  if (line.trim().startsWith('#') || !line.includes('header-del')) continue;
  report('header-rewrite', hostsOf(line.split(' ').find((x) => x.startsWith('^https')) || ''));
}

console.log(`\nMITM entries: ${mitm.length} | uncovered hooks: ${missing}`);
process.exit(missing ? 1 : 0);
