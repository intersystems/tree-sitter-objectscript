/**
 * Keyword definitions
 * NOTE: A file somewhat resembling this can be regenerated in by invoking the appropriate file in scripts/
 */

/**
 *
 * @param {RuleOrLiteral} rule
 * @param {RuleOrLiteral} requiredRule
 */
function specialKeywords(rule, requiredRule) {
  return seq(
    '[',
    repeat(seq(rule, ',')),
    requiredRule,
    repeat(seq(',', rule)),
    ']',
  );
}

/**
 * @param {GrammarSymbols<string>} $
 * @param {RuleOrLiteral} keyword
 */
function buildBoolKeywordArg($, keyword) {
  return seq(keyword, '=', alias(/[0-1]/, $.numeric_literal));
}

/**
 *
 * @param {RuleOrLiteral} keyword
 */
function buildKeywords(keyword) {
  return seq('[', commaSep(keyword), ']');
}

const {commaSep1, commaSep, build_arguments} = require('../common/define_grammar');

// Keyword rules
module.exports = {
  /*
      METHOD KEYWORDS
    */
  keyword_classmethod: (_) => /ClassMethod/i,
  keyword_method: (_) => /Method/i,
  keyword_clientmethod: (_) => choice(/ClientMethod/i, /ClientClassMethod/i),
  // Same shape as _external_method_keywords, but restricted to
  // Language = python so the body can be lexed by a Python-aware scanner
  // token instead of the language-agnostic brace counter.
  // regular method keywords
  _keyword_client_name: ($) =>
    seq(/ClientName/i, '=', alias(/[^\s'`,\[\]\(\)\{\}]+/, $.property_name)),
  _keyword_soap_binding_style: ($) =>
    seq(/SoapBindingStyle/i, '=', alias(/(?:document|rpc)/i, $.typename)),
  _keyword_soap_body_use: ($) =>
    seq(/SoapBodyUse/i, '=', alias(/(?:literal|encoded)/i, $.typename)),
  _keyword_soap_namespace: ($) =>
    seq(
      choice(/SoapNameSpace/i, /SoapTypeNameSpace/i),
      '=',
      choice(alias($._base_variable, $.typename), $.string_literal),
    ),
  _method_keyword_no_arg: ($) =>
    seq(
      optional($.keyword_not),
      /(?:ReturnResultsets|NotInheritable|ForceGenerate|Deprecated|Abstract|Internal|WebMethod|Private|SqlProc|Final|ZenMethod|Nocontext)/i,
    ),
  _keyword_sql_name: ($) => seq(/SqlName/i, '=', alias(choice($.sql_id, $.string_literal), $.query_name)),
  _method_keyword_value: ($) =>
    choice(
      $._keyword_client_name,
      $.keyword_server_only,
      $._keyword_soap_binding_style,
      $._keyword_soap_body_use,
      $._keyword_soap_namespace,
      seq(/PublicList/i, '=', $._method_names),
      seq(/(?:GenerateAfter|PlaceAfter)/i, '=', $._method_names),
      seq(/ExternalProcName/i, '=', alias($._base_variable, $.typename)),
      seq(/CodeMode/i, '=',
        choice(alias(/(?:objectgenerator|code|generator)/i, $.typename),
          seq(alias(/call/i, $.typename), $._set_call_method_kind),
          seq(alias(/expression/i, $.typename), $._set_expression_method_kind))),
      seq(/Language/i, '=',
        choice(
          alias(/objectscript/i, $.typename),
          seq(
            choice(
              alias(/(?:tsql|ispl|javascript|basic|cpp|mvbasic)/i, $.external_language_keyword),
              seq(alias(/python/i, $.external_language_keyword), $._is_python),
            ),
            $._set_external_method_kind,
          ),
        ),
      ),
      seq(
        /ProcedureBlock/i,
        optional(seq('=', choice(alias('0', $.false), alias('1', $.true)))),
      ),
      seq(/Requires/i, '=', alias($.string_literal, $.typename)),
      seq(
        /SoapAction/i,
        '=',
        alias(choice($.string_literal, $._base_variable), $.typename),
      ),
      seq(/SoapMessageName/i, '=', $.xml_identifier),
      seq(/SoapRequestMessage/i, '=', $.xml_identifier),
      $._keyword_sql_name,
    ),
  method_keyword: ($) =>
    choice($._method_keyword_no_arg, $._method_keyword_value),
  method_keywords: ($) => buildKeywords($.method_keyword),
  _method_names: ($) =>
    build_arguments(alias($._quote_permitting_identifier, $.method_name)),
  xml_identifier: (_) => /[A-Za-z_][A-Za-z0-9._-]*/,
  /*
      CLASS KEYWORDS
    */

  keyword_class: (_) => /Class/i,
  keyword_extends: (_) => /Extends/i,
  _class_keyword_no_arg: ($) =>
    seq(
      optional($.keyword_not),
      /(?:LegacyInstanceContext|SqlRowIdPrivate|ProcedureBlock|DdlAllowed|Deprecated|NoExtent|Abstract|Hidden|Final|NoContext)/i,
    ),
  _class_sql_name_keyword: ($) =>
    seq(/(?:SqlRowIdName|SqlSchemaName|SqlTableName)/i, '=', alias(choice($.sql_id, $.string_literal), $.query_name)),
  _class_name_list_keyword: ($) =>
    prec.right(seq(
      /(?:ConstraintClass|ProjectionClass|PropertyClass|CompileAfter|TriggerClass|DependsOn|IndexClass|QueryClass|MemberSuper)/i,
      '=',
      optional(build_arguments(alias($._quote_permitting_identifier, $.class_name))),
    )),
  _class_single_class_keyword: ($) =>
    seq(
      /(?:EmbeddedClass|membersuper)/i,
      '=',
      alias($._quote_permitting_identifier, $.class_name),
    ),
  // GeneratedBy can name a generating class or a source file path,
  // e.g. GeneratedBy = /path/to/AutoPage.csr or C:\path\to\AutoPage.csr
  generated_by_path: (_) =>
    token(/[A-Za-z0-9_.:%~$-]*[\/\\][A-Za-z0-9_.:%~$\/\\-]+/),
  _class_generated_by_keyword: ($) =>
    seq(
      /GeneratedBy/i,
      '=',
      choice(
        alias($._quote_permitting_identifier, $.class_name),
        $.generated_by_path,
      ),
    ),
  _class_keyword_value: ($) =>
    choice(
      $._class_name_list_keyword,
      $._class_single_class_keyword,
      $._class_generated_by_keyword,
      $._class_sql_name_keyword,
      $._keyword_client_name,
      $.keyword_server_only,
      $._keyword_soap_binding_style,
      $._keyword_soap_body_use,
      seq(
        /ClassType/i,
        '=',
        choice(
          alias(
            /(?:persistent|datatype|dynamic|serial|stream|index|view|donotuse)/i,
            $.typename,
          ),
          alias('""', $.typename),
          alias('\'\'', $.typename),
        ),
      ),
      seq(
        /ClientDataType/i,
        '=',
        alias(
          /(?:characterstream|binarystream|ftimestamp|longvarchar|timestamp|currency|boolean|decimal|integer|numeric|varchar|binary|bigint|double|handle|status|fdate|date|list|time|MVDATE)/i,
          $.typename,
        ),
      ),
      seq(/Inheritance/i, '=', alias(/(?:left|right)/i, $.typename)),
      seq(/Language/i, '=', choice(alias(/objectscript/i, $.typename), seq(alias(/(?:tsql|basic|mvbasic)/i, $.typename), $._external_class_language))),
      seq(/Modified/i, '=', $.numeric_literal),
      seq(
        /OdbcType/i,
        '=',
        alias(
          /(?:LONGVARBINARY|LONGVARCHAR|TIMESTAMP|RESULTSET|VARBINARY|SMALLINT|VARCHAR|INTEGER|NUMERIC|TINYINT|DOUBLE|BIGINT|STRUCT|DATE|TIME|BIT|GUID)/i,
          $.typename,
        ),
      ),
      seq(/Owner/i, '=', seq('{', optional($.iris_username), '}')),
      seq(/Sharded/i, '=', alias(/1/, $.numeric_literal)),
      seq(
        /SQLCategory/i,
        '=',
        alias(
          /(?:FMTIMESTAMP|TIMESTAMP|FMDATE|STRING|NUMERIC|INTEGER|DOUBLE|MVDATE|NAME|DATE|TIME|POSIXTS|VECTOR)/i,
          $.typename,
        ),
      ),
      seq(/StorageStrategy/i, '=', alias($._quote_permitting_identifier, $.storage_name)),
      seq(/System/i, '=', alias(/[0-4]/, $.numeric_literal)),
      seq(/ViewQuery/i, '=', '{', $.external_method_body_content, '}'),
    ),
  _class_keywords: ($) => buildKeywords($.class_keyword),
  class_keyword: ($) => choice($._class_keyword_no_arg, $._class_keyword_value),

  /*
     QUERY KEYWORDS
    */
  keyword_query: (_) => /Query/i,
  _query_keyword_no_arg: ($) =>
    seq(
      optional($.keyword_not),
      /(?:Deprecated|Internal|WebMethod|SqlView|Private|SqlProc|Final)/i,
    ),
  _query_keyword_value: ($) =>
    choice(
      $._keyword_soap_binding_style,
      $._keyword_soap_body_use,
      $._keyword_soap_namespace,
      $._keyword_sql_name,
      seq(/SqlViewName/i, '=', alias($.sql_id, $.query_name)),
      seq(/Requires/i, '=', alias($.string_literal, $.typename)),
      $._keyword_client_name,
    ),
  query_keyword: ($) => choice($._query_keyword_no_arg, $._query_keyword_value),
  query_keywords: ($) => buildKeywords($.query_keyword),

  /*
      TRIGGER KEYWORDS
    */

  trigger_event_value: ($) =>
    alias(
      /(?:INSERT\/UPDATE\/DELETE|INSERT\/UPDATE|INSERT\/DELETE|UPDATE\/DELETE|DELETE|INSERT|UPDATE)/i,
      $.typename,
    ),
  // TRIGGER KEYWORDS
  keyword_trigger: (_) => /Trigger/i,
  _trigger_keyword_no_arg: ($) =>
    seq(optional($.keyword_not), /(?:Deprecated|Internal|Final)/i),
  _trigger_keyword_value: ($) =>
    choice(
      seq(/CodeMode/i, '=', alias(/(?:objectgenerator|code|generator)/i, $.typename)),
      seq(/Event/i, '=', $.trigger_event_value),
      seq(/Foreach/i, '=', alias(/(?:row\/object|statement|row)/i, $.typename)),
      seq(/(?:NewTable|OldTable)/i, '=', alias($.sql_id, $.query_name)),
      seq(/Order/i, '=', $.numeric_literal),
      $._keyword_sql_name,
      seq(/Time/i, '=', alias(/(?:AFTER|BEFORE)/i, $.typename)),
      seq(/Language/i, '=',
        choice(
          alias(/objectscript/i, $.typename),
          seq(
            choice(
              alias(/(?:tsql|ispl|javascript|basic|cpp|mvbasic)/i, $.external_language_keyword),
              seq(alias(/python/i, $.typename), $._is_python),
            ),
            $._set_external_method_kind,
          ),
        ),
      ),
      seq(
        /UpdateColumnList/i,
        '=',
        choice(
          alias($.sql_id, $.query_name),
          seq(
            '(',
            seq(
              alias($.sql_id, $.query_name),
              repeat(seq(',', alias($.sql_id, $.query_name))),
            ),
            ')',
          ),
        ),
      ),
    ),
  trigger_keyword: ($) =>
    choice($._trigger_keyword_no_arg, $._trigger_keyword_value),
  trigger_keywords: ($) => buildKeywords($.trigger_keyword),

  /*
    PROPERTY KEYWORDS
    */
  keyword_property: (_) => /Property/i,
  _property_keyword_no_arg: ($) =>
    seq(
      optional($.keyword_not),
      /(?:Multidimensional|Calculated|Deprecated|SqlComputed|Transient|Deferred|Readonly|Required|Identity|Internal|Private|Final)/i,
    ),
  _initial_expression: ($) =>
    seq(
      /InitialExpression/i,
      '=',
      choice(
        seq('{', $.expression, '}'),
        alias($.string_literal, $.typename),
        alias($._base_variable, $.typename),
        alias($.numeric_literal, $.typename),
      ),
    ),
  _property_keyword_value: ($) =>
    choice(
      seq(
        /Aliases/i,
        '=',
        '{',
        commaSep1(alias($._base_variable, $.property_name)),
        '}',
      ),
      $._keyword_client_name,
      buildBoolKeywordArg($, /ComputeLocalOnly/i),
      $.keyword_server_only,
      $._initial_expression,
      seq(/SqlColumnNumber/i, '=', $.numeric_literal),
      seq(/SqlComputeCode/i, '=', $.rhs_sql_compute_code),
      seq(
        /SqlComputeOnChange/i,
        '=',
        choice(
          prec(
            10,
            seq(
              '(',
              commaSep1(
                choice(
                  alias($._base_variable, $.typename),
                  $.oref_chain_expr,
                  alias('%%UPDATE', $.typename),
                  alias('%%INSERT', $.typename),
                ),
              ),
              ')',
            ),
          ),
          alias($._base_variable, $.typename),
          $.oref_chain_expr,
          alias('%%UPDATE', $.typename),
          alias('%%INSERT', $.typename),
        ),
      ),
      seq(/SqlFieldName/i, '=', alias($.sql_id, $.query_name)),
      seq(/SqlListDelimiter/i, '=', alias($.string_literal, $.typename)),
      seq(
        /SqlListType/i,
        '=',
        alias(/(?:DELIMITED|SUBNODE|LIST)/i, $.typename),
      ),
    ),
  keyword_server_only: ($) => buildBoolKeywordArg($, /ServerOnly/i),
  sql_id: (_) => /[A-Za-z%_][A-Za-z@_#$0-9]*/,
  rhs_sql_compute_code: ($) =>
    seq(
      $._change_tag_parsing,
      '{',
      repeat1(
        $.statement,
      ),
      '}',
      $._change_tag_parsing,
    ),


  property_keyword: ($) =>
    choice($._property_keyword_no_arg, $._property_keyword_value),
  property_keywords: ($) => buildKeywords(choice($.property_keyword, $.relationship_keyword)),
  /*
    RELATIONSHIP KEYWORDS
    */
  relationship_keyword: ($) =>
    choice($._keyword_cardinality, $._keyword_inverse, $._keyword_on_delete),
  relationship_keywords: ($) => buildKeywords(choice(alias($.property_keyword, $.relationship_keyword), $.relationship_keyword)),
  _keyword_cardinality: ($) =>
    seq(
      /Cardinality/i,
      '=',
      alias(/(?:children|parent|many|one)/i, $.typename),
    ),
  _keyword_inverse: ($) => seq(/inverse/i, '=', $.variable_datatype),
  _keyword_on_delete: ($) =>
    seq(
      /OnDelete/i,
      '=',
      alias(/(?:setdefault|noaction|setnull|cascade)/i, $.typename),
    ),

  /*
    FOREIGNKEY KEYWORDS
    */

  _foreignkey_keyword_no_arg: ($) =>
    seq(optional($.keyword_not), /(?:Deprecated|Internal|NoCheck)/i),
  _foreignkey_keyword_value: ($) =>
    choice(
      seq(
        /OnDelete/i,
        '=',
        alias(/(?:setdefault|noaction|setnull|cascade)/i, $.typename),
      ),
      seq(
        /OnUpdate/i,
        '=',
        alias(/(?:setdefault|noaction|setnull|cascade)/i, $.typename),
      ),
      $._keyword_sql_name,
    ),
  foreignkey_keyword: ($) =>
    choice($._foreignkey_keyword_no_arg, $._foreignkey_keyword_value),
  foreignkey_keywords: ($) => buildKeywords($.foreignkey_keyword),

  keyword_foreignkey: (_) => /ForeignKey/i,
  keyword_references: (_) => /References/i,

  /*
    PARAMETER KEYWORDS
    */
  keyword_parameter: (_) => /Parameter/i,

  _parameter_keyword_no_arg: ($) =>
    seq(optional($.keyword_not), /(?:Deprecated|Abstract|Internal|Final)/i),
  _parameter_keyword_flags: ($) =>
    seq(/Flags/i, '=', choice(alias(/ENUM(edit)?/i, $.typename), $.keyword_list)),
  _parameter_keyword_constraint: ($) =>
    seq(
      /Constraint/i,
      '=',
      choice($.string_literal, alias(choice($._base_variable, $.numeric_literal), $.typename)),
    ),
  parameter_keyword: ($) =>
    choice(
      $._parameter_keyword_no_arg,
      $._parameter_keyword_flags,
      $._parameter_keyword_constraint,
    ),
  parameter_keywords: ($) => buildKeywords($.parameter_keyword),

  /*
    PROJECTION KEYWORDS
    */
  keyword_projection: (_) => /Projection/i,
  _projection_keyword_no_arg: ($) =>
    seq(optional($.keyword_not), /(?:NotInheritable|Deprecated|Internal)/i),
  projection_keyword: ($) => $._projection_keyword_no_arg,
  projection_keywords: ($) => buildKeywords($.projection_keyword),

  /*
    INDEX KEYWORDS
    */
  _index_keyword_no_arg: ($) =>
    seq(
      optional($.keyword_not),
      /(?:PrimaryKey|Deprecated|Abstract|Internal|Deferred|ShardKey|Unique|IdKey)/i,
    ),
  _index_keyword_value: ($) =>
    choice(
      seq(
        /Condition/i,
        '=',
        choice(
          alias($.string_literal, $.typename),
          $.numeric_literal,
          seq('{', $.expression, '}'),
        ),
      ),
      seq(/CoshardWith/i, '=', alias($._quote_permitting_identifier, $.class_name)),
      seq(
        /Data/i,
        '=',
        build_arguments(
          seq(
            alias($._quote_permitting_identifier, $.property_name),
            optional(
              seq(token.immediate('('), optional(alias($._quote_permitting_identifier, $.index_name)), ')'),
            ),
          ),
        ),
      ),
      $._keyword_sql_name,
      seq(
        /type/i,
        '=',
        alias(
          /(?:collatedkey|bitslice|columnar|bitmap|index|key)/i,
          $.typename,
        ),
      ),
    ),
  index_keyword: ($) => choice($._index_keyword_no_arg, $._index_keyword_value),

  index_keywords: ($) => buildKeywords($.index_keyword),
  extent_index_keywords: ($) =>
    specialKeywords($.index_keyword, $.extent_index_keyword),
  extent_index_keyword: ($) => seq(optional($.keyword_not), /Extent/i),

  keyword_index: (_) => /Index/i,

  /*
    XDATA KEYWORDS
    */
  keyword_xdata: (_) => /XData/i,
  xdata_keyword: ($) =>
    choice(
      // NOTE: mimetype is INTENTIONALLY excluded, see $._xdata_any rule
      seq(/SchemaSpec/i, '=', $.string_literal),
      seq(/XMLNamespace/i, '=', choice($.string_literal, alias($.objectscript_identifier, $.typename))),
      seq(optional($.keyword_not), /(?:Deprecated|Internal)/i),
    ),
  mime_type: (_) =>
    token(
      /[A-Za-z0-9!#$&^_.-]+(?:\/[A-Za-z0-9!#$&^_.-]+(?:\+[A-Za-z0-9!#$&^_.-]+)*)?(?:;[A-Za-z0-9!#$&^_.-]+=[A-Za-z0-9!#$&^_.-]+)*/,
    ),

  xdata_keyword_mimetype: ($) =>
    seq(
      /MimeType/i,
      '=',
      alias(
        choice(
          $.python_mime_type,
          $.text_mime_type,
          $.mime_type,
          $.string_literal,
        ),
        $.typename,
      ),
    ),

  xdata_keywords: ($) =>
    buildKeywords(choice($.xdata_keyword, $.xdata_keyword_mimetype)),
  /*
      STORAGE KEYWORDS
    */
  keyword_storage: (_) => /Storage/i,

  // COMMON KEYWORDS
  keyword_include: (_) => /Include/i,
  keyword_not: (_) => /Not /i,
  keyword_includegenerator: (_) => /IncludeGenerator/i,
  keyword_byref: (_) => token(prec(1, /ByRef/i)),
  keyword_output: (_) => token(prec(1, /Output/i)),
  keyword_byval: (_) => token(prec(1, /ByVal/i)),
  keyword_list: (_) => /list/i,
  keyword_array: (_) => /array/i,
};

//
// End-of-file
//
