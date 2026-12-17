#!/usr/bin/env node
/**
 * sample-code/・appendix/・exercises/ 配下の JavaScript ファイル（.js / .mjs / .cjs）を
 * Node.js の構文チェック（node --check）で検証する。
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const TARGET_DIRS = ['sample-code', 'appendix', 'exercises'];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|mjs|cjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const files = TARGET_DIRS.flatMap((d) => walk(path.join(ROOT, d))).sort();
if (!files.length) {
  console.log('Node.jsサンプルの検査: 対象ファイルなし');
  process.exit(0);
}

let failed = 0;
for (const file of files) {
  const res = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (res.status !== 0) {
    failed += 1;
    console.error(`構文エラー: ${path.relative(ROOT, file)}`);
    if (res.stderr) console.error(res.stderr.trim());
  }
}

if (failed) {
  console.error(`\nNode.jsサンプルの検査: ${failed}件の構文エラー（全${files.length}ファイル）`);
  process.exit(1);
}
console.log(`Node.jsサンプルの検査: 問題なし（${files.length}ファイル）`);
