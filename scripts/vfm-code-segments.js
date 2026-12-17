/**
 * 言語を指定したコードブロックに、1から順に行番号（data-line 属性）を付ける。
 * 言語を指定していないブロック（実行結果など）とコマンドの例（bash / shell / sh / console）には付けない。
 * 行を span.code-line に分ける処理（vfm-code-lines.js）のあとに実行する。
 */
const isElement = (node, tagName) => node && node.type === 'element' && node.tagName === tagName;
const hasClass = (node, name) => [].concat((node.properties || {}).className || []).includes(name);

/** 行番号を付けないブロック（言語を指定していない実行結果など、コマンドの例） */
const UNNUMBERED = ['code-plain', 'language-bash', 'language-shell', 'language-sh', 'language-console'];

function numberLines(code) {
  const lines = (code.children || []).filter((c) => isElement(c, 'span') && hasClass(c, 'code-line'));
  if (!lines.length) return null;
  lines.forEach((line, i) => {
    line.properties = { ...line.properties, dataLine: String(i + 1) };
  });
  return 'code-numbered';
}

function rehypeCodeSegments() {
  return (tree) => {
    const walk = (node) => {
      const children = node.children || [];
      for (const child of children) {
        if (isElement(child, 'pre')) {
          const code = (child.children || []).find((c) => isElement(c, 'code'));
          const skip = UNNUMBERED.some((c) => hasClass(child, c) || (code && hasClass(code, c)));
          if (code && !skip) {
            const cls = numberLines(code);
            if (cls) {
              const prev = [].concat((child.properties || {}).className || []);
              child.properties = { ...child.properties, className: [...prev, cls] };
            }
          }
        } else {
          walk(child);
        }
      }
    };
    walk(tree);
  };
}

module.exports = { rehypeCodeSegments };
