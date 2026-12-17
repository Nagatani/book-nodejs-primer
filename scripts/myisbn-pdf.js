#!/usr/bin/env node
/**
 * MyISBNの本文PDFから、しおり（アウトライン）とリンクなどの注釈を取り除く。
 * MyISBNの原稿の決まりで、本文PDFには暗号化・しおり・コメントを付けない
 * （http://designegg.co.jp/2013/03/myisbn_format/ 、2026-12-06に確かめた）。
 * Vivliostyleは見出しからしおりを作り、目次や相互参照をリンクにするので、ビルドの後に消す。
 *
 * scripts/build-volumes.js が BOOK_TARGET=myisbn のとき巻ごとに呼ぶ。
 * 出力するファイルは vivliostyle.config.js の output（BOOK_VOLUME などの環境変数で決まる）。
 *   node scripts/myisbn-pdf.js            設定の出力先を書き換える
 *   node scripts/myisbn-pdf.js file.pdf   指定したファイルを書き換える
 */
const fs = require('fs');
const path = require('path');
const { PDFDocument, PDFName } = require('pdf-lib');

async function main() {
  const file = process.argv[2]
    || path.join(__dirname, '..', require('../vivliostyle.config.js').output);
  const doc = await PDFDocument.load(fs.readFileSync(file), { updateMetadata: false });
  const catalog = doc.catalog;
  const hadOutline = catalog.has(PDFName.of('Outlines'));
  catalog.delete(PDFName.of('Outlines'));
  catalog.delete(PDFName.of('PageMode'));
  let annots = 0;
  for (const page of doc.getPages()) {
    const a = page.node.Annots();
    if (a) annots += a.size();
    page.node.delete(PDFName.of('Annots'));
  }
  fs.writeFileSync(file, await doc.save());
  console.log(`${path.relative(process.cwd(), file)}: しおり${hadOutline ? 'を消し' : 'はなく'}、注釈${annots}件を消しました（${doc.getPageCount()}ページ）`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
