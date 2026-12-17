# tree-sitter-objectscript-expr

ObjectScript expression grammar for [tree-sitter](https://github.com/tree-sitter/tree-sitter).

This crate publishes the `objectscript_expr` grammar. It is the base grammar
the other ObjectScript grammars extend, and is useful when parsing standalone
ObjectScript expressions.

It includes:

- `LANGUAGE_OBJECTSCRIPT_EXPR`
- `NODE_TYPES`
- `HIGHLIGHTS_QUERY`

For class-file parsing (`objectscript_udl`), use the
`tree-sitter-objectscript` crate.

For routine parsing (`objectscript_routine`), use the
`tree-sitter-objectscript-routine` crate.

For playground/snippet parsing (`objectscript`), use the
`tree-sitter-objectscript-playground` crate.

See [docs.rs/tree-sitter-objectscript-expr](https://docs.rs/tree-sitter-objectscript-expr/latest/tree_sitter_objectscript_expr/)
for API details and examples.
