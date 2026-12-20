//! This crate provides ObjectScript expression language support for the [tree-sitter][] parsing library.
//!
//! [tree-sitter]: https://tree-sitter.github.io/

use tree_sitter_language::LanguageFn;

extern "C" {
    fn tree_sitter_objectscript_expr() -> *const ();
}

/// The tree-sitter [`LanguageFn`] for ObjectScript expression grammar.
///
/// [LanguageFn]: https://docs.rs/tree-sitter-language/*/tree_sitter_language/struct.LanguageFn.html
pub const LANGUAGE_OBJECTSCRIPT_EXPR: LanguageFn =
    unsafe { LanguageFn::from_raw(tree_sitter_objectscript_expr) };

/// The content of the [`node-types.json`][] file for ObjectScript expression grammar.
///
/// [`node-types.json`]: https://tree-sitter.github.io/tree-sitter/using-parsers#static-node-types
pub const NODE_TYPES: &str = include_str!("expr/src/node-types.json");

/// The syntax highlighting query for ObjectScript expression grammar.
pub const HIGHLIGHTS_QUERY: &str = include_str!("expr/queries/highlights.scm");

#[cfg(test)]
mod tests {
    #[test]
    fn test_can_load_objectscript_expr_grammar() {
        let mut parser = tree_sitter::Parser::new();
        parser
            .set_language(&super::LANGUAGE_OBJECTSCRIPT_EXPR.into())
            .expect("Error loading ObjectScript expression parser");
    }

    #[test]
    fn test_highlights_query_is_loaded() {
        assert!(super::HIGHLIGHTS_QUERY.contains("@keyword"));
    }
}
