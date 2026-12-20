# Contributing

Thanks for contributing to `tree-sitter-objectscript`.

## Prerequisites

- `tree-sitter` CLI `>=0.26.6`
- Node.js `22` and npm `>=10` (`nvm use`)
- Rust toolchain (`cargo`)
- Python `>=3.9`
- Optional: Go and Swift toolchains for binding tests

## Repository Layout

- `objectscript/`: playground/snippet grammar
- `udl/`: `.cls` grammar
- `core/`: routine/statement grammar
- `expr/`: expression grammar
- `objectscript_routine/`: routine-file grammar for `.mac`, `.rtn`, `.inc`, `.int`
- `common/`: shared external scanner headers and grammar helpers

Grammar graph:
`objectscript_expr -> objectscript_core -> objectscript_udl -> objectscript`
`objectscript_expr -> objectscript_core -> objectscript_routine`

External scanners follow the same layering. Each grammar's `src/scanner.c`
includes one shared header from `common/`:

- `expr-scanner.h`: used by `expr` (macro function arguments)
- `scanner.h`: includes `expr-scanner.h`; used by `core` and `objectscript_routine`
- `udl-scanner.h`: includes `scanner.h`; used by `udl` and `objectscript` (method/trigger body language detection)

If you add a header under `common/`, list it in `tree-sitter.json`
`external-files`, the `include` lists in `Cargo.toml` and
`bindings/rust-*/Cargo.toml`, `package.json` `files`, the
`rerun-if-changed` lines in `bindings/rust*/build.rs`, and the copy steps in
`scripts/rust_routine_crate.sh`, `scripts/rust_playground_crate.sh`, and
`scripts/rust_expr_crate.sh`.

## Grammar Workflow

Run from the grammar directory you are changing:

```bash
tree-sitter generate
tree-sitter test
tree-sitter build
```

For playground work:

```bash
tree-sitter build --wasm
tree-sitter playground
```

If you modify an upstream grammar (`expr` or `core`), regenerate and retest downstream grammars (`udl`, `objectscript`, `objectscript_routine`).
Changes to the `common/` scanner headers affect every grammar that includes them, so rebuild and retest all of those grammars.

## Query Sync and Git Hooks

One-time setup after cloning:

```bash
make installhooks
```

What this does:

- Sets `core.hooksPath` to `.githooks`
- Installs and enables the repository `pre-commit` hook

Verify hook setup:

```bash
git config --get core.hooksPath
ls -l .githooks/pre-commit
```

Expected:

- `core.hooksPath` prints `.githooks`
- `.githooks/pre-commit` is executable

Hook behavior:

- On commit, the `pre-commit` hook:
  - Replaces `objectscript/test/corpus` with files from `core/test/corpus`, `udl/test/corpus`, and `objectscript_routine/test/corpus`.
  - Refreshes `objectscript/test/corpus` trees with `tree-sitter t --update`.
  - Removes `objectscript/test/corpus/invalid.txt`.
  - Runs `python3 scripts/sync_queries.py` and stages synchronized canonical query files.
  - Runs `npm run lint -- --fix`, then `npm run lint`.
  - Runs `tree-sitter test` in `objectscript`, `udl`, `core`, `expr`, and `objectscript_routine`.
  - Runs `make formatquery`, `make lintquery`, and `make checkquery`.

Query composition rules:

- `expr/queries`: source layer
- `core/queries`:
  - `highlights.scm`: `expr + core local`
  - `indents.scm`: `core local`
  - `injections.scm`: `core local`
- `udl/queries`:
  - `highlights.scm`: `expr + core + udl local`
  - `indents.scm`: `core + udl local`
  - `injections.scm`: `core + udl local`
- `objectscript/queries`:
  - `highlights.scm`: `expr + core + udl + objectscript local`
  - `indents.scm`: `core + objectscript local`
  - `injections.scm`: `core + udl + objectscript local`
- `objectscript_routine/queries`:
  - `highlights.scm`: `expr + core + routine local`
  - `indents.scm`: `core + routine local`
  - `injections.scm`: `core + routine local`

`scripts/sync_queries.py` only manages `highlights.scm`, `indents.scm`, and
`injections.scm`. 

Manual query commands:

```bash
make syncqueries
make query
```

## Binding Tests

Run from repository root.

- Rust (UDL crate + staged routine/playground/expr crates):

```bash
cargo test --lib --package tree-sitter-objectscript

./scripts/rust_routine_crate.sh stage /tmp/tsroutine
cp objectscript_routine/queries/highlights.scm /tmp/tsroutine/objectscript_routine/queries/
cargo build --manifest-path /tmp/tsroutine/Cargo.toml

./scripts/rust_playground_crate.sh stage /tmp/tsplayground
cp objectscript/queries/highlights.scm /tmp/tsplayground/objectscript/queries/
cargo build --manifest-path /tmp/tsplayground/Cargo.toml

./scripts/rust_expr_crate.sh stage /tmp/tsexpr
cargo build --manifest-path /tmp/tsexpr/Cargo.toml
```

The root `Cargo.toml` only covers the published UDL crate
(`tree-sitter-objectscript`). The routine, playground, and expr crates are staged from
their template directories before building or publishing. 

- Python:

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -U pip setuptools wheel pytest tree-sitter
python3 setup.py build_ext --inplace
PYTHONPATH=$PWD/bindings/python python3 -m pytest -q bindings/python/tests/test_binding.py
```

- Node:

```bash
nvm use
npm ci
npm test
```

Use `nvm use` first so your shell switches to the repository version from `.nvmrc`.

- Go:

```bash
go test ./bindings/go/...
```

- Swift:

```bash
swift test
```

- C:

```bash
make test
```

## Pull Requests

- Keep generated parser/query artifacts in sync with grammar changes.
- Add or update corpus tests for behavior changes.
- Prefer [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit messages.
- Open PRs against this repository and include a concise change summary.

## Issues

Report bugs and feature requests via [GitHub Issues](https://github.com/intersystems/tree-sitter-objectscript/issues).
