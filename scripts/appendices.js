/**
 * 付録の登録表。付録の並び・題名・載せる巻・関連する章の正はこのファイルにする。
 *
 * - 付録の文字（付録A、付録B…）は、この表の並び順で決まる（先頭がA）。ディレクトリ名と原稿のファイル名には
 *   文字を入れず、slug を使う（appendix/<slug>/、manuscripts/appendix-<slug>.md）。並べ替えても移動は要らない
 * - 並べ替えたり付録を足したりしたら `npm run appendix:renumber` を動かす
 * - `npm run check:structure` が、原稿の見出し・READMEの見出し・本文の「付録X「題名」」・目次が
 *   この表と合っているかを検査し、相互参照ガイドをこの表の関連する章から作る
 *
 * 項目:
 *   slug         ディレクトリ名（appendix/<slug>/）と原稿のファイル名（manuscripts/appendix-<slug>.md）
 *   title        題名（原稿の見出しの <span> と同じ）
 *   volume       載せる巻（1冊構成では 'both' または 1。分冊時は 1, 2, 'both'）
 *   chapters     関連する章（相互参照ガイドと、並び順の目安に使う）
 *   allChapters  全章から案内する付録（よくあるエラーなど）。相互参照ガイドの章ごとの一覧には出さず、本文の案内の検査から外す
 */
const APPENDICES = [
  { slug: 'environment-setup', title: '開発環境の構築', volume: 'both', chapters: [1] },
  { slug: 'common-errors', title: 'Node.jsのよくあるエラーと対処法', volume: 'both', chapters: [], allChapters: true },
].map((a, i) => ({ ...a, letter: String.fromCharCode(65 + i), file: `appendix-${a.slug}.md`, dir: `appendix/${a.slug}` }));

const byLetter = new Map(APPENDICES.map((a) => [a.letter, a]));
const bySlug = new Map(APPENDICES.map((a) => [a.slug, a]));
const byFile = new Map(APPENDICES.map((a) => [a.file, a]));

/** 巻（'1'・'2' など）に載せる付録か */
const inVolume = (a, volume) => volume === 'all' || a.volume === 'both' || String(a.volume) === String(volume);

/** 文字の範囲（付録A〜B）を返す */
function letterRange(list) {
  if (!list.length) return '';
  return list.length > 1 ? `${list[0].letter}〜${list[list.length - 1].letter}` : list[0].letter;
}

module.exports = { APPENDICES, byLetter, bySlug, byFile, inVolume, letterRange };
