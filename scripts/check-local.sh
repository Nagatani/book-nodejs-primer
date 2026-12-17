#!/bin/sh
# 手元で流す検査をまとめて行う（npm run check:local）。
# 失敗しても止まらずに最後まで流し、終わりに結果の一覧を出す。どれかが失敗したら終了コード1を返す。
#
#   npm run check:local            すべて流す
#   npm run check:local -- quick   軽い検査とtextlintだけ

cd "$(git rev-parse --show-toplevel)" || exit 1

mode=${1:-full}
summary=""
failed=0

step() {
    name=$1
    shift
    echo ""
    echo "=== $name: $*"
    start=$(date +%s)
    if "$@"; then
        result="OK"
    else
        result="失敗"
        failed=1
    fi
    summary="$summary
  ${result}	${name}（$(( $(date +%s) - start ))秒）"
}

step "構成" npm run --silent check:structure
step "CLAUDE.mdのルール" npm run --silent check:compliance
step "索引と要約" npm run --silent index:check
step "図" npm run --silent check:diagrams
step "Node.jsサンプル構文" npm run --silent check:node
step "textlint" npm run --silent lint

if [ "$mode" != "quick" ]; then
    step "紙面のコードの折り返し" npm run --silent check:code-wrap
fi

echo ""
echo "=== 結果$summary"
exit $failed
