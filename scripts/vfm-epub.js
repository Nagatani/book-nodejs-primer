/**
 * 出力先（BOOK_TARGET）ごとの設定と、電子書籍（EPUB）向けにHTMLを組み替える処理。
 *
 * 出力先は環境変数 BOOK_TARGET で選ぶ（vivliostyle.config.js が読む）。
 *   pdf   通常のPDF（既定）
 *   kdp   Amazon KDPのペーパーバックの本文PDF
 *   epub  電子書籍（KindleなどのEPUBリーダー）
 *
 * PDFのテーマは、節番号（「5章 - 3」）とコードの行番号をCSSの生成内容（::before）で、
 * 脚注をVivliostyleの float: footnote で表示している。EPUBリーダー、とくにKindleは
 * これらに対応しないため、EPUBでは次のようにHTMLそのものを書き換える。
 *
 * - h2の頭に節番号の span.section-label を入れる（数え方はテーマの section-counter と同じで、文書の中のh2の順番）
 * - 脚注（span.footnote）を、本文の番号のリンク（epub:type="noteref"）と、文書の末尾の
 *   aside（epub:type="footnote"）に分ける。Kindleではリンクを押すと脚注がポップアップする
 * - コードの1行（span.code-line[data-line]）の頭に行番号の span.code-line-number を入れる
 * - 図（images/diagrams/*.svg）をPNG（images/epub/diagrams/*.png、scripts/epub-assets.js が作る）に替え、
 *   紙面での幅を本文の幅（141mm）に対する割合で指定する。Mermaidの図は文字をforeignObjectで描いており、
 *   KindleではSVGのままだと文字が出ない
 * - 表のセルの align 属性を text-align のスタイルに替える（EPUB 3では align を使えない）
 * - 紙面のテーマが :has() で見分けている要素にクラスを付ける（Kindleは :has() に対応しない）。
 *   サンプルコードのキャプションの段落に p.listing-caption、その次のコードブロックに pre.after-caption、
 *   コラム（題が strong.column-section の引用）に blockquote.column
 * - コードの1行の字下げを行番号の幅にそろえる（fixCodeIndent。Kindleは大きな負の text-indent と ch の単位を
 *   正しく扱えない）
 * - 日本語を含むid（見出しのid「本書の読み方」など）を、ASCIIの文字だけのid（id-に元のidのSHA-1の頭10桁）に替え、
 *   本の中へのリンクの「#」から後ろも同じ規則で替える（asciiIds）。KDPの変換は日本語のidを指すリンクを扱えず、
 *   目次を作れなくなる（2026-12-09、KDPのアップロードで「目次に壊れているリンクがあります」、Kindle Previewer 4で
 *   E24010・E24001）。リーダーの目次（nav）はVivliostyleが書き換えたあとの見出しのidから作るので、目次も追従する
 */
const crypto = require('crypto');
const path = require('path');
const { layoutForSrc } = require('./diagram-size.js');

const TARGETS = ['pdf', 'kdp', 'myisbn', 'epub'];
// 本文の幅（mm）。図の幅を本文の幅に対する割合にするときに使う
const TEXT_WIDTH_MM = 141;

function currentTarget() {
  const target = process.env.BOOK_TARGET || 'pdf';
  if (!TARGETS.includes(target)) {
    throw new Error(`BOOK_TARGET は ${TARGETS.join('・')} のどれかを指定してください（指定: ${target}）`);
  }
  return target;
}

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties: properties || {}, children: children || [] });
const text = (value) => ({ type: 'text', value });

const classesOf = (node) => {
  const c = node.properties && node.properties.className;
  return Array.isArray(c) ? c : typeof c === 'string' ? c.split(/\s+/) : [];
};
const isElement = (node, tagName) => node && node.type === 'element' && (!tagName || node.tagName === tagName);
const hasClass = (node, name) => isElement(node) && classesOf(node).includes(name);

function walk(node, visit, parent = null) {
  if (visit(node, parent) === false) return;
  for (const child of [...(node.children || [])]) walk(child, visit, node);
}

/** h2に「5章 - 3」の見出しを入れる（data-chapter は vfm-section-label.js が付ける） */
function addSectionLabels(tree) {
  let n = 0;
  walk(tree, (node) => {
    if (!isElement(node, 'h2')) return;
    n += 1;
    const label = node.properties && node.properties.dataChapter;
    if (!label) return;
    // 紙面と同じく番号を題の上の行に置く（Kindleでは span を block にしても改行されないことがあるので br を入れる）
    node.children.unshift(el('span', { className: ['section-label'] }, [text(`${label} - ${n}`)]), text(' '), el('br'));
  });
}

/** 脚注を本文の番号のリンクと文書の末尾の aside に分ける */
function splitFootnotes(tree) {
  const notes = [];
  walk(tree, (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (!(isElement(child, 'span') && hasClass(child, 'footnote'))) return child;
      const n = notes.length + 1;
      notes.push({ n, children: child.children });
      return el('sup', { className: ['footnote-ref'] }, [
        el('a', { 'epub:type': 'noteref', href: `#fn-${n}`, id: `fnref-${n}`, role: 'doc-noteref' }, [text(String(n))]),
      ]);
    });
  });
  if (notes.length === 0) return;
  const body = tree.children.find((c) => isElement(c, 'html'))?.children.find((c) => isElement(c, 'body')) || tree;
  body.children.push(
    el('section', { className: ['footnotes'], 'epub:type': 'footnotes', role: 'doc-endnotes' }, [
      // h2にするとリーダーの目次に「注」が並ぶので、段落にする
      el('p', { className: ['footnotes-title'] }, [text('注')]),
      ...notes.map(({ n, children }) =>
        el('aside', { id: `fn-${n}`, className: ['footnote-body'], 'epub:type': 'footnote', role: 'doc-footnote' }, [
          el('p', {}, [el('a', { href: `#fnref-${n}`, className: ['footnote-back'] }, [text(String(n))]), text('　'), ...children]),
        ])),
    ]),
  );
}

/** コードの各行の頭に行番号を入れる */
function addCodeLineNumbers(tree) {
  walk(tree, (node) => {
    if (!(isElement(node, 'span') && hasClass(node, 'code-line'))) return;
    const line = node.properties && node.properties.dataLine;
    if (line === undefined || line === null || line === '') return;
    node.children.unshift(el('span', { className: ['code-line-number'] }, [text(String(line).padStart(3, ' ') + ' ')]));
    return false;
  });
}

/** 図をPNGに替え、幅を本文の幅に対する割合にする */
function useDiagramPngs(tree) {
  walk(tree, (node) => {
    if (!isElement(node, 'img')) return;
    const src = node.properties && node.properties.src;
    if (typeof src !== 'string' || !src.startsWith('images/diagrams/') || !src.endsWith('.svg')) return;
    const l = layoutForSrc(decodeURI(src));
    node.properties.src = `images/epub/diagrams/${path.basename(src, '.svg')}.png`;
    const percent = l ? Math.min(100, (l.widthMm / TEXT_WIDTH_MM) * 100) : 100;
    node.properties.style = `width: ${percent.toFixed(0)}%`;
  });
}

/**
 * 表のセルの align 属性（Markdownの表で揃えを指定したセルに付く）を text-align のスタイルに替える。
 * align はEPUB 3（HTML）では使えない属性で、epubcheckがエラーにする
 */
function replaceCellAlign(tree) {
  walk(tree, (node) => {
    if (!(isElement(node, 'th') || isElement(node, 'td'))) return;
    const align = node.properties && node.properties.align;
    if (!align) return;
    delete node.properties.align;
    const style = node.properties.style ? `${String(node.properties.style).replace(/;?\s*$/, '; ')}` : '';
    node.properties.style = `${style}text-align: ${align};`;
  });
}

/** 紙面のテーマが :has() で見分けている要素に、EPUBのテーマで使うクラスを付ける */
function markBlocks(tree) {
  const addClass = (node, name) => { node.properties.className = [...classesOf(node), name]; };
  walk(tree, (node) => {
    if (!node.children) return;
    const kids = node.children.filter((c) => isElement(c));
    kids.forEach((child, i) => {
      if (isElement(child, 'p') && (child.children || []).some((c) => hasClass(c, 'listing-number'))) {
        addClass(child, 'listing-caption');
        if (isElement(kids[i + 1], 'pre')) addClass(kids[i + 1], 'after-caption');
      }
      if (isElement(child, 'blockquote')) {
        const first = (child.children || []).find((c) => isElement(c));
        if (isElement(first, 'p') && (first.children || []).some((c) => hasClass(c, 'column-section'))) addClass(child, 'column');
      }
    });
  });
}

/**
 * コードの1行の字下げを、行番号の幅（4文字。等幅の書体 Source Code Pro の1文字は0.6em）だけにそろえる。
 * 紙面は折り返した続きの行をその行の字下げ＋4文字から始めるが（vfm-code-lines.js が行ごとに padding-left と
 * 負の text-indent を書く）、Kindleは大きな負の text-indent を正しく扱えず、字下げの深い行ほど行番号が右にずれる。
 * また ch の単位にも対応しない。そのため、行番号のある行は折り返した続きを行番号の右から始め、
 * 行番号のない行（実行結果など）は字下げを付けない
 */
function fixCodeIndent(tree) {
  walk(tree, (node) => {
    if (!(isElement(node, 'span') && hasClass(node, 'code-line'))) return;
    const numbered = (node.children || []).some((c) => hasClass(c, 'code-line-number'));
    if (numbered) node.properties.style = 'padding-left: 2.4em; text-indent: -2.4em;';
    else delete node.properties.style;
    return false;
  });
}

/** ASCIIの文字だけのidはそのまま、それ以外は id-（元のidのSHA-1の頭10桁）にする。どの文書でも同じ値になる */
function asciiId(id) {
  if (/^[A-Za-z][A-Za-z0-9_-]*$/.test(id)) return id;
  return `id-${crypto.createHash('sha1').update(id).digest('hex').slice(0, 10)}`;
}

function decodeFragment(fragment) {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}

/** idと、本の中へのリンクの「#」から後ろを、ASCIIの文字だけにする（Kindleの目次のため） */
function asciiIds(tree) {
  const seen = new Map();
  walk(tree, (node) => {
    if (!isElement(node)) return;
    const props = node.properties || {};
    if (typeof props.id === 'string' && props.id) {
      const id = asciiId(props.id);
      if (seen.has(id) && seen.get(id) !== props.id) {
        throw new Error(`EPUBのidが重なった: 「${seen.get(id)}」と「${props.id}」が ${id} になる`);
      }
      seen.set(id, props.id);
      props.id = id;
    }
    if (isElement(node, 'a') && typeof props.href === 'string' && !/^[a-z][a-z0-9+.-]*:/i.test(props.href)) {
      const hash = props.href.indexOf('#');
      if (hash !== -1) {
        props.href = props.href.slice(0, hash + 1) + asciiId(decodeFragment(props.href.slice(hash + 1)));
      }
    }
  });
}

function rehypeEpub() {
  return (tree) => {
    if (currentTarget() !== 'epub') return;
    addSectionLabels(tree);
    splitFootnotes(tree);
    addCodeLineNumbers(tree);
    useDiagramPngs(tree);
    replaceCellAlign(tree);
    markBlocks(tree);
    fixCodeIndent(tree);
    asciiIds(tree);
  };
}

module.exports = { rehypeEpub, currentTarget, TARGETS };
