#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATE_DIR="$ROOT_DIR/bindings/rust-expr"

usage() {
  cat <<USAGE
Usage:
  scripts/rust_expr_crate.sh stage <dest_dir>
  scripts/rust_expr_crate.sh package [-- <cargo package args>]
  scripts/rust_expr_crate.sh publish [-- <cargo publish args>]
USAGE
}

stage_expr_crate() {
  local dest="$1"

  mkdir -p "$dest/common" \
           "$dest/expr/src/tree_sitter" \
           "$dest/expr/queries"

  cp -f "$TEMPLATE_DIR/Cargo.toml" "$dest/Cargo.toml"
  cp -f "$TEMPLATE_DIR/build.rs" "$dest/build.rs"
  cp -f "$TEMPLATE_DIR/lib.rs" "$dest/lib.rs"

  cp -f "$ROOT_DIR/LICENSE" "$dest/LICENSE"
  cp -f "$ROOT_DIR/cargo_readme_expr.md" "$dest/cargo_readme_expr.md"

  cp -f "$ROOT_DIR/common/expr-scanner.h" "$dest/common/expr-scanner.h"
  cp -f "$ROOT_DIR/expr/src/parser.c" "$dest/expr/src/parser.c"
  cp -f "$ROOT_DIR/expr/src/scanner.c" "$dest/expr/src/scanner.c"
  cp -f "$ROOT_DIR/expr/src/node-types.json" "$dest/expr/src/node-types.json"
  cp -f "$ROOT_DIR/expr/src/tree_sitter/parser.h" "$dest/expr/src/tree_sitter/parser.h"

  cp -f "$ROOT_DIR/expr/queries/highlights.scm" "$dest/expr/queries/highlights.scm"
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

cmd="$1"
shift

case "$cmd" in
  stage)
    if [[ $# -ne 1 ]]; then
      usage
      exit 1
    fi
    dest="$1"
    rm -rf "$dest"
    mkdir -p "$dest"
    stage_expr_crate "$dest"
    echo "$dest"
    ;;
  package|publish)
    args=("$@")
    if [[ ${#args[@]} -gt 0 && "${args[0]}" == "--" ]]; then
      args=("${args[@]:1}")
    fi

    tmpdir="$(mktemp -d "${TMPDIR:-/tmp}/tsexpr.XXXXXX")"
    cleanup() {
      rm -rf "$tmpdir"
    }
    trap cleanup EXIT

    stage_expr_crate "$tmpdir"

    if [[ "$cmd" == "package" ]]; then
      cargo package --manifest-path "$tmpdir/Cargo.toml" "${args[@]}"
    else
      cargo publish --manifest-path "$tmpdir/Cargo.toml" "${args[@]}"
    fi
    ;;
  *)
    usage
    exit 1
    ;;
esac
