/**
 * 巻の構成を定義する。
 *
 * 基本は1冊構成（VOLUMES は空オブジェクト、BOOK_VOLUME の既定は 'all'）。
 * 将来、上巻・下巻などに分冊する場合は VOLUMES に各巻の定義を追加する:
 *
 *   const VOLUMES = {
 *     1: { name: '上巻', title: '基礎編', chapters: range(1, 10) },
 *     2: { name: '下巻', title: '実践編', chapters: range(11, 20) },
 *   };
 *
 * 章を選ぶ（講義用の版などで使う）: 環境変数 BOOK_CHAPTERS に「1-5,7」のように章番号を書くと、
 * その章だけを入れる。
 */
const fs = require('fs');
const path = require('path');
const { APPENDICES, byFile, byLetter, inVolume } = require('./appendices.js');

const MANUSCRIPTS = path.join(__dirname, '..', 'manuscripts');

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function allChapterNumbers() {
  if (!fs.existsSync(MANUSCRIPTS)) return [1];
  const nums = fs.readdirSync(MANUSCRIPTS)
    .map((f) => f.match(/^chapter(\d+)-.*\.md$/))
    .filter(Boolean)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);
  return nums.length ? nums : [1];
}

// 1冊構成の既定では空。分冊にする際はここに巻定義を追加する。
const VOLUMES = {};

for (const [id, v] of Object.entries(VOLUMES)) {
  v.appendices = APPENDICES.filter((a) => inVolume(a, id));
}
const VOLUME_IDS = [...Object.keys(VOLUMES), 'all'];

/** BOOK_CHAPTERS（「1-5,7」）で選んだ章の番号の集合。指定がなければ null */
function selectedChapters(spec = process.env.BOOK_CHAPTERS) {
  if (!spec || !spec.trim()) return null;
  const maxCh = Math.max(...allChapterNumbers(), 1);
  const chapters = new Set();
  for (const part of spec.split(',').map((x) => x.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:-(\d+))?$/);
    const from = m && Number(m[1]);
    const to = m && Number(m[2] || m[1]);
    if (!m || from < 1 || to > maxCh || from > to) {
      throw new Error(`BOOK_CHAPTERS は「1-5,7」のように1〜${maxCh}の章の番号で書いてください（指定: ${spec}）`);
    }
    for (const n of range(from, to)) chapters.add(n);
  }
  return chapters;
}

/** その巻に入る章の番号（BOOK_CHAPTERS で選んだときは、その中の章だけ） */
function chaptersOf(volume) {
  const all = volume === 'all' || !VOLUMES[volume] ? allChapterNumbers() : VOLUMES[volume].chapters;
  const selected = selectedChapters();
  return selected ? all.filter((n) => selected.has(n)) : all;
}

function currentVolume() {
  const volume = process.env.BOOK_VOLUME || 'all';
  if (!VOLUME_IDS.includes(volume)) {
    throw new Error(`BOOK_VOLUME は ${VOLUME_IDS.join('・')} のどれかを指定してください（指定: ${volume}）`);
  }
  return volume;
}

/**
 * 原稿のファイル（chapter01-*.md、appendix-environment-setup.md など）がその巻に入るか。
 * MyISBN の本文PDF（BOOK_TARGET=myisbn）には奥付を入れない（MyISBNがISBN入りの奥付を付けるため）。
 */
function fileInVolume(file, volume = currentVolume()) {
  if (file === 'colophon.md' && process.env.BOOK_TARGET === 'myisbn') return false;
  const chapter = file.match(/^chapter(\d+)-/);
  if (chapter) return chaptersOf(volume).includes(Number(chapter[1]));
  if (volume === 'all' || !VOLUMES[volume]) return true;
  const v = VOLUMES[volume];
  const appendix = byFile.get(file);
  if (appendix) return v.appendices.includes(appendix);
  return true;
}

/** 「第5章」「付録A」の参照先がその巻にあるか */
function refInVolume(ref, volume = currentVolume()) {
  const chapter = ref.match(/第(\d+)章/);
  if (chapter) return chaptersOf(volume).includes(Number(chapter[1]));
  if (volume === 'all' || !VOLUMES[volume]) return true;
  const v = VOLUMES[volume];
  const appendix = ref.match(/付録([A-Z])/);
  if (appendix) return v.appendices.includes(byLetter.get(appendix[1]));
  return true;
}

module.exports = { VOLUMES, VOLUME_IDS, currentVolume, fileInVolume, refInVolume, selectedChapters, chaptersOf };
