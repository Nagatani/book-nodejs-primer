const markdownFiles = [
  'table-of-contents.md',
  'preface.md',
  'chapter01-introduction.md',
  'chapter02-js-basics.md',
  'chapter03-objects-arrays-modules.md',
  'chapter04-browser-dom-events.md',
  'chapter05-browser-fetch-api.md',
  'chapter06-client-and-server.md',
  'chapter07-nodejs-runtime.md',
  'chapter08-files-streams-process.md',
  'chapter09-npm-and-ecosystem.md',
  'chapter10-cli-application.md',
  'chapter11-testing-and-quality.md',
  'chapter12-http-server.md',
  'chapter13-web-framework.md',
  'chapter14-rest-api.md',
  'chapter15-auth-and-security.md',
  'chapter16-database-sqlite.md',
  'chapter17-data-access-patterns.md',
  'chapter18-project-design.md',
  'chapter19-project-implementation.md',
  'chapter20-deploy-and-operations.md',
  // 付録（並び・文字・載せる巻は scripts/appendices.js の登録表で決まる）
  'appendix-index.md', // 付録一覧
  ...require('./scripts/appendices.js').APPENDICES.map((a) => a.file),
  'cross-reference-guide.md',
  'glossary.md',
  'colophon.md',
];

// 章の中のセクション見出し（h2）に章番号を付ける（表示はテーマのh2::before）
const { documentProcessor } = require('./scripts/vfm-section-label.js');

// 版（BOOK_EDITION）: alpha は執筆中のALPHA版（既定）、release は出版する正規版、
// lecture は講義で履修者に配る講義用の版（配布先は BOOK_LECTURE）。
// 表紙・奥付の出し分けは scripts/vfm-edition.js、PDFの名前は下の output
const { currentEdition } = require('./scripts/vfm-edition.js');
const edition = currentEdition();

// 出力先（BOOK_TARGET）: pdf は通常のPDF（既定）、kdp はAmazon KDPのペーパーバックの本文PDF、
// myisbn はMyISBN（紙の本の販売に使う）の本文PDF、epub は電子書籍（scripts/vfm-epub.js）。
// kdp と myisbn は正規版（BOOK_EDITION=release）で作る。
// epub は正規版が既定で、BOOK_EDITION=alpha でALPHA版、BOOK_EDITION=lecture で講義用の版も作れる
// （npm run build:lecture-epub）。
const { currentTarget } = require('./scripts/vfm-epub.js');
const target = currentTarget();
if ((target === 'kdp' || target === 'myisbn') && edition !== 'release') {
  throw new Error(`BOOK_TARGET=${target} は BOOK_EDITION=release と組み合わせてください（npm run build:${target}）`);
}
// my-theme のディレクトリ（package.json があるパッケージ）の外に置く。中に置くとパッケージ全体がEPUBに入る
const EPUB_THEME = './theme/epub-theme.css';
// KDP・MyISBN向けのテーマを各文書のテーマの後ろに重ねる。EPUBではどの文書も epub-theme.css だけにする
const TARGET_THEME = { kdp: './theme/my-theme/kdp-theme.css', myisbn: './theme/my-theme/myisbn-theme.css' };
const withTarget = (theme) => {
  if (target === 'epub') return EPUB_THEME;
  if (!TARGET_THEME[target]) return theme;
  return [...(Array.isArray(theme) ? theme : [theme]), TARGET_THEME[target]];
};

// 巻（BOOK_VOLUME）: 1冊構成の既定は all。分冊にしたときは scripts/book-volumes.js の VOLUMES に定義する。
const { VOLUMES, currentVolume, fileInVolume, selectedChapters } = require('./scripts/book-volumes.js');
const volume = currentVolume();
// BOOK_CHAPTERS で章を選んだときは、ファイル名に章の指定を入れる（-ch1-5,7 → -ch1-5_7）
const chapterSuffix = selectedChapters() ? `-ch${process.env.BOOK_CHAPTERS.replace(/\s/g, '').replaceAll(',', '_')}` : '';
const volumeSuffix = (volume === 'all' ? '' : `-vol${volume}`) + chapterSuffix;
const outputPath = {
  kdp: `./output/book-nodejs-primer-kdp${volumeSuffix}.pdf`,
  myisbn: `./output/book-nodejs-primer-myisbn${volumeSuffix}.pdf`,
  epub: edition === 'lecture'
    ? `./output/book-nodejs-primer-lecture${volumeSuffix}.epub`
    : `./output/book-nodejs-primer${volumeSuffix}.epub`,
  pdf: edition === 'alpha'
    ? `./output/book-nodejs-primer${volumeSuffix}.pdf`
    : `./output/book-nodejs-primer-${edition}${volumeSuffix}.pdf`,
}[target];

// 前付け（表紙・目次・はじめに）のノンブルはローマ数字にし、本文は巻の最初の章を1ページとして数え直す
// MyISBNはノンブルをアラビア数字だけにする決まりなので、myisbn では数え直さず中表紙から通しで数える
const frontMatter = target === 'myisbn' ? [] : ['table-of-contents.md', 'preface.md'];
// MyISBNは奥付を自動で付けるので、myisbn では原稿の奥付を入れない（fileInVolume が判定し、目次の項目も消える）
const volumeFiles = markdownFiles.filter((file) => fileInVolume(file, volume));
const bodyStart = target === 'myisbn' ? undefined : volumeFiles.find((file) => file.startsWith('chapter'));

// 表紙と目次
const frontEntries = target === 'epub'
  ? [
    { rel: 'cover', title: '表紙', imageSrc: 'images/epub/cover.jpg', imageAlt: '表紙', theme: EPUB_THEME },
    { rel: 'contents', title: '目次', theme: EPUB_THEME },
  ]
  : [{
    path: 'cover.md',
    title: target === 'kdp' || target === 'myisbn' ? '扉' : '表紙',
    theme: {
      kdp: ['./theme/my-theme/cover-theme.css', './theme/my-theme/kdp-title-theme.css'],
      myisbn: ['./theme/my-theme/cover-theme.css', './theme/my-theme/kdp-title-theme.css',
        './theme/my-theme/myisbn-title-theme.css'],
    }[target] || './theme/my-theme/cover-theme.css'
  }];
// EPUBの目次はVivliostyleが作るので、原稿の目次は入れない（はじめには入れる）
const bodyFiles = target === 'epub' ? volumeFiles.filter((file) => file !== 'table-of-contents.md') : volumeFiles;

module.exports = {
  title: 'Node.jsでWebアプリケーションを作るための入門書'
    + (volume === 'all' || !VOLUMES[volume] ? '' : ` ${VOLUMES[volume].name} ${VOLUMES[volume].title}`),
  author: 'Hidehiro Nagatani',
  language: 'ja',
  // MyISBNのB5はJIS B5（182×257mm）。ほかはISO B5（176×250mm）
  size: target === 'myisbn' ? 'JIS-B5' : 'B5',
  theme: target === 'epub' ? EPUB_THEME : './theme/my-theme',
  entry: [
    ...frontEntries,
    ...bodyFiles.map(file => {
      // 用語集に専用CSSを適用
      if (file === 'glossary.md') {
        return {
          path: file,
          theme: withTarget({ specifier: './theme/my-theme', import: 'glossary-theme.css' })
        };
      }
      if (frontMatter.includes(file)) {
        return { path: file, theme: withTarget(['./theme/my-theme', './theme/my-theme/frontmatter-theme.css']) };
      }
      if (file === bodyStart) {
        return { path: file, theme: withTarget(['./theme/my-theme', './theme/my-theme/body-start-theme.css']) };
      }
      // その他は通常のテーマを使用
      return target === 'pdf'
        ? { path: file }
        : { path: file, theme: withTarget('./theme/my-theme') };
    })
  ],
  ...(target === 'epub' ? {
    // リーダーの目次（nav）と本の中の目次。章（h1）と節（h2）まで載せる
    toc: { title: '目次', sectionDepth: 2 },
    // src は entryContext（manuscripts）から見たパスにする
    cover: { src: 'images/epub/cover.jpg', name: '表紙' },
    // 図はPNG（images/epub/）を使うので、元のSVGと表紙の模様は入れない
    copyAsset: {
      excludes: [
        'images/diagrams/**',
        'images/cover-motif.svg',
        ...(volume === 'all' || !VOLUMES[volume] ? [] : Object.values(VOLUMES).flatMap((v) => v.chapters)
          .filter((n) => !VOLUMES[volume].chapters.includes(n))
          .map((n) => `images/epub/diagrams/chapter${String(n).padStart(2, '0')}-*`)),
      ],
    },
    workspaceDir: '.vivliostyle-epub',
  } : {}),

  documentProcessor,
  entryContext: './manuscripts',
  output: target === 'epub' ? { path: outputPath, format: 'epub' } : outputPath
};
