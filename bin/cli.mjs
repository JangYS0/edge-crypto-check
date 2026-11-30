#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const RULES = [
  { id: 'node-crypto-import', re: /from\s+['"](?:node:)?crypto['"]|require\(['"](?:node:)?crypto['"]\)/g, msg: 'Node crypto module is unsupported in Edge Runtime; use globalThis.crypto.subtle (Web Crypto API).' },
  { id: 'buffer-global', re: /\bBuffer\.(from|alloc|isBuffer|concat)\b/g, msg: 'Node Buffer is unsupported in Edge Middleware; use TextEncoder / Uint8Array.' },
  { id: 'node-fs-import', re: /from\s+['"](?:node:)?fs(?:\/promises)?['"]|require\(['"](?:node:)?fs(?:\/promises)?['"]\)/g, msg: 'Filesystem APIs fail in Edge Runtime.' },
  { id: 'crypto-randombytes', re: /\bcrypto\.randomBytes\s*\(/g, msg: 'Use crypto.getRandomValues(new Uint8Array(n)) instead of crypto.randomBytes.' }
];

export function scanSource(code, file = '<input>') {
  const findings = [];
  const lines = code.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const r of RULES) {
      r.re.lastIndex = 0;
      if (r.re.test(line)) findings.push({ file, line: idx + 1, rule: r.id, message: r.msg });
    }
  });
  return findings;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('cli.mjs')) {
  const target = process.argv[2] || '.';
  if (!fs.existsSync(target)) {
    console.error(`Target not found: ${target}`);
    process.exit(2);
  }
  const files = [];
  const walk = (p) => {
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const e of fs.readdirSync(p)) {
        if (e === 'node_modules' || e === '.next' || e === '.git') continue;
        walk(path.join(p, e));
      }
    } else if (/\.(ts|tsx|js|mjs|cjs)$/.test(p)) {
      files.push(p);
    }
  };
  walk(target);
  const all = files.flatMap(f => scanSource(fs.readFileSync(f, 'utf8'), f));
  console.log(JSON.stringify({ scannedFiles: files.length, issues: all.length, findings: all }, null, 2));
  process.exit(all.length > 0 ? 1 : 0);
}