#!/usr/bin/env node
/**
 * 付録の文字を、付録の登録表（scripts/appendices.js）の並びに合わせて振り直す。
 *
 *   node scripts/appendix.js list       登録表の付録を、文字・巻・関連する章・ディレクトリの順に一覧にする
 *   node scripts/appendix.js renumber   原稿の見出し（<b>付録X</b>）にあるいまの文字と登録表から決まる文字を比べ、
 *                                       違っていれば、本文・付録・演習・docs の「付録X」をまとめて書き換える
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { APPENDICES } = require('./appendices.js');

const ROOT = path.join(__dirname, '..');
const TARGETS = ['manuscripts', 'appendix', 'exercises', 'sample-code', 'docs', 'README.md', 'CLAUDE.md'];
const TEXT = /\.(md|ya?ml|js|mjs|cjs|ts|json|txt|sh|html|css)$/;

function currentLetters() {
  const map = new Map();
  for (const a of APPENDICES) {
    const file = path.join(ROOT, 'manuscripts', a.file);
    if (!fs.existsSync(file)) continue;
    const m = fs.readFileSync(file, 'utf8').split('\n')[0].match(/<b>付録([A-Z])<\/b>/);
    if (m) map.set(m[1], a.letter);
  }
  return map;
}

function renumber() {
  const map = currentLetters();
  const changes = [...map].filter(([from, to]) => from !== to);
  if (!changes.length) { console.log('付録の文字は登録表と合っています'); return; }
  console.log(`付録の文字を振り直します: ${changes.map(([f, t]) => `${f}→${t}`).join('、')}`);
  const existingTargets = TARGETS.filter((t) => fs.existsSync(path.join(ROOT, t)));
  const files = execFileSync('git', ['ls-files', ...existingTargets], { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .filter((f) => TEXT.test(f));
  let count = 0;
  for (const f of files) {
    const file = path.join(ROOT, f);
    const before = fs.readFileSync(file, 'utf8');
    const after = before.split('\n').map((line) => {
      if (f.startsWith('docs/') && /^\s*[-+] \d{4}-\d{2}-\d{2}/.test(line)) return line;
      return line.replace(/付録([A-Z])(?![A-Za-z])/g, (all, l) => (map.has(l) ? `付録${map.get(l)}` : all));
    }).join('\n');
    if (after !== before) { fs.writeFileSync(file, after); count++; }
  }
  console.log(`${count}ファイルを書き換えました。npm run crossref と npm run check:structure を流してください`);
}

function list() {
  for (const a of APPENDICES) {
    const vol = { 1: '上巻', 2: '下巻', both: '全巻' }[a.volume] || String(a.volume);
    console.log(`付録${a.letter}  ${vol}  ${a.title}（第${a.chapters.join('・') || '-'}章）  ${a.dir}`);
  }
}

const cmd = process.argv[2];
if (cmd === 'renumber') renumber();
else if (cmd === 'list') list();
else {
  console.log('使い方: node scripts/appendix.js list | renumber');
  process.exit(1);
}
