#!/usr/bin/env node
/**
 * 書籍をビルドする（巻の定義は scripts/book-volumes.js）。
 *
 * 1冊構成（VOLUMES が空）のときは BOOK_VOLUME=all で1冊をビルドする。
 * 分冊構成（VOLUMES に巻定義がある）のときは巻ごとに BOOK_VOLUME を付けて順にビルドする。
 *
 * 使い方:
 *   node scripts/build-volumes.js                     全巻（1冊構成なら1冊）
 *   node scripts/build-volumes.js --volume 2          指定巻だけ（分冊時）
 *   node scripts/build-volumes.js -- --crop-marks     残りの引数はVivliostyleに渡す。
 *                                                     引数の中の {vol} は巻番号、{volSuffix} は
 *                                                     分冊時 '-volN' / 1冊時 '' に置き換える
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { VOLUMES, chaptersOf } = require('./book-volumes.js');

const ROOT = path.join(__dirname, '..');

function parseArgs(argv) {
  const volumes = [];
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--volume') volumes.push(argv[++i]);
    else if (a.startsWith('--volume=')) volumes.push(a.slice('--volume='.length));
    else if (a === '--') rest.push(...argv.slice(i + 1)), (i = argv.length);
    else rest.push(a);
  }
  const defined = Object.keys(VOLUMES);
  for (const v of volumes) {
    if (v !== 'all' && !VOLUMES[v]) {
      throw new Error(`--volume には ${[...defined, 'all'].join('・')} を指定してください（指定: ${v}）`);
    }
  }
  const targetVolumes = volumes.length ? volumes : (defined.length ? defined : ['all']);
  return { volumes: targetVolumes, rest };
}

function run(command, args, env) {
  const result = spawnSync(command, args, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...env } });
  if (result.status !== 0) process.exit(result.status || 1);
}

const { volumes, rest } = parseArgs(process.argv.slice(2));
for (const volume of volumes) {
  const label = volume === 'all' || !VOLUMES[volume]
    ? '全編'
    : `${VOLUMES[volume].name}（${VOLUMES[volume].title}）`;
  if (!chaptersOf(volume).length) {
    console.log(`\n== ${label} には BOOK_CHAPTERS で選んだ章がないので作りません ==`);
    continue;
  }
  console.log(`\n== ${label}をビルドします ==`);
  const env = { BOOK_VOLUME: volume };
  const volSuffix = volume === 'all' ? '' : `-vol${volume}`;
  if (process.env.BOOK_TARGET === 'epub') run('node', ['scripts/epub-assets.js'], env);
  run(
    'npx',
    ['vivliostyle', 'build', ...rest.map((a) => a.replaceAll('{vol}', volume).replaceAll('{volSuffix}', volSuffix))],
    env,
  );
  if (process.env.BOOK_TARGET === 'myisbn') run('node', ['scripts/myisbn-pdf.js'], env);
}
