/**
 * Copyright (c) 2023 by InterSystems.
 * Cambridge, Massachusetts, U.S.A.  All rights reserved.
 * Confidential, unpublished property of InterSystems.
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check
const system_defined_variables = [
  /\$ZW/i,
  /\$mviostatus/i,
  /\$mvioerror/i,
  /\$MVLOCKLIST/i,
  /\$D(EVICE)?/i, // $DEVICE
  /\$EC(ODE)?/i, // $ECODE
  /\$edetail/i,
  /\$ES(TACK)?/i, // $ESTACK
  /\$ET(RAP)?/i, // $ETRAP
  /\$HALT/i, // $HALT
  /\$H(OROLOG)?/i, // $HOROLOG
  /\$I(O)?/i, // $IO
  /\$J(OB)?/i, // $JOB
  /\$K(EY)?/i, // $KEY
  /\$NAMESPACE/i, // $NAMESPACE
  /\$P(RINCIPAL)?/i, // $P[RINCIPAL] conflicts with $P[IECE]
  /\$Q(UIT)?/i, // $QUIT
  /\$ROLES/i, // $ROLES
  /\$ST(ACK)?/i, // $STACK conflits with $STACK()
  /\$S(TORAGE)?/i, // $S[TORAGE] conflicts with $S[ELECT]
  /\$SY(STEM)?/i, // $SYSTEM
  /\$T(EST)?/i, // $TEST
  /\$THIS/i, // $THIS
  /\$mvam/i,
  /\$MVANS/i,
  /\$MVCOMMAND/i,
  /\$MVCONV/i,
  /\$MVDATE/i,
  /\$MVDAY/i,
  /\$MVDICT/i,
  /\$MVERRORS/i,
  /\$MVFILENAME/i,
  /\$MVFM/i,
  /\$MVFOOTER/i,
  /\$MVFORMAT/i,
  /\$MVHEADER/i,
  /\$MVID/i,
  /\$MVLEVEL/i,
  /\$MVMONTH/i,
  /\$MVMORESUBVALUES/i,
  /\$MVMOREVALUES/i,
  /\$MVNB/i,
  /\$MVND/i,
  /\$MVNI/i,
  /\$MVNS/i,
  /\$MVNV/i,
  /\$MVOPTIONS/i,
  /\$MVPROCNAME/i,
  /\$MVPROCERRORS/i,
  /\$MVPARASENTENCE/i,
  /\$MVPROCPIB/i,
  /\$MVPROCPIBOFF/i,
  /\$MVPROCPOB/i,
  /\$MVPROCSIB/i,
  /\$MVPROCSIBOFF/i,
  /\$MVPROCSOB/i,
  /\$MVRECORD/i,
  /\$MVSELECTED/i,
  /\$MVSENTENCE/i,
  /\$MVSM/i,
  /\$MVSTDFIL/i,
  /\$MVSVM/i,
  /\$MVSYSRETCODE/i,
  /\$MVTIME/i,
  /\$MVTM/i,
  /\$MVTTY/i,
  /\$MVUSERRETCODE/i,
  /\$MVVM/i,
  /\$MVYEAR/i,
  /\$TID/i,
  /\$TRESTART/i,
  /\$TRS/i,
  /\$ZL/i,
  /\$ZLS/i,
  /\$ZNODE/i,
  /\$ZPIECE/i,
  /\$THROWOBJ/i, // $THROWOBJ
  /\$TL(EVEL)?/i, // $TLEVEL
  /\$USERNAME/i, // $USERNAME
  /\$X/i, // $X
  /\$Y/i, // $Y
  /\$ZA/i, // $ZA
  /\$ZB/i, // $ZB
  /\$ZC(HILD)?/i, // $ZCHILD
  /\$ZEOF/i, // $ZEOF
  /\$ZEOS/i, // $ZEOS
  /\$ZE(RROR)?/i, // $ZERROR
  /\$ZH(OROLOG)?/i, // $ZHOROLOG
  /\$ZI(O)?/i, // $ZIO
  /\$ZJ(OB)?/i, // $ZJOB
  /\$ZM(ODE)?/i, // $ZMODE
  /\$ZN(AME)?/i, // $ZNAME
  /\$ZNSPACE/i, // $ZNSPACE
  /\$ZO(RDER)?/i, // $ZORDER
  /\$ZP(ARENT)?/i, // $ZPARENT
  /\$ZPI/i, // $ZPI
  /\$ZPOS(ITION)?/i, // $ZPOSITION
  /\$ZR(EFERENCE)?/i, // $ZREFERENCE
  /\$ZS(TORAGE)?/i, // $ZSTORAGE
  /\$ZTIMESTAMP/i,
  /\$ZTS/i,
  /\$ZTIMEZONE/i,
  /\$ZTZ/i,
  /\$ZT(RAP)?/i, // $ZTRAP
  /\$ZV(ERSION)?/i, // $ZVERSION
];

// Built-in $functions that take ordinary method arguments. Each entry becomes
// its own keyword_<name> node, whose token includes the opening '('.
// Abbreviations are folded into the same entry as their full name. Names that
// would collide with an existing keyword (e.g. the VIEW/XECUTE commands, or
// UDL's Index/Parameter/Property/Query) get a dollar_ prefix.
const dollar_functions = {
  zobjoid: /\$zobjoid/i,
  zobjval: /\$zobjval/i,
  zutil: /\$zu(til)?/i,
  zlist: /\$zli(st)?/i,
  zobjmods: /\$zobjmod(s)?/i,
  zdatetimeh: /\$Z(DTH|DATETIMEH)/i,
  zdateh: /\$ZD(ATE)?H/i,
  zdatetime: /\$Z(DT|DATETIME)/i,
  zdate: /\$ZD(ATE)?/i,
  ztimeh: /\$ZT(IME)?H/i,
  number: /\$NUM(BER)?/i,
  fnumber: /\$FN(UMBER)?/i,
  listbuild: /\$L(B|ISTBUILD)/i,
  listtostring: /\$L(TS|ISTTOSTRING)/i,
  listfromstring: /\$L(FS|ISTFROMSTRING)/i,
  dollar_view: /\$V(IEW)?/i,
  listdata: /\$L(D|ISTDATA)/i,
  ztime: /\$ZT(IME)?/i,
  zobjcnt: /\$zobjcnt/i,
  zobjref: /\$zobjref/i,
  zelement: /\$zel(ement)?/i,
  zlts: /\$zlts/i,
  zlength: /\$zle(NGTH)?/i,
  zlp: /\$zlp/i,
  zobjexport: /\$zobjexport/i,
  bit: /\$BIT/i,
  data: /\$D(ATA)?/i,
  listsame: /\$L(S|ISTSAME)/i,
  match: /\$MATCH/i,
  normalize: /\$NORMALIZE/i,
  qsubscript: /\$QS(UBSCRIPT)?/i,
  zbitand: /\$ZBITAND/i,
  zbitcount: /\$ZBITCOUNT/i,
  zpower: /\$ZPOWER/i,
  bitcount: /\$BITCOUNT/i,
  bitfind: /\$BITFIND/i,
  char: /\$C(HAR)?/i,
  wchar: /\$WC(HAR)?/i,
  zf: /\$ZF/i,
  dollar_xecute: /\$XECUTE/i,
  ascii: /\$A(SCII)?/i,
  zorder: /\$ZO(RDER)?/i,
  bp: /\$BP/i,
  ce: /\$CE/i,
  zr: /\$ZR/i,
  zp: /\$ZP/i,
  zvdata: /\$ZVD(ATA)?/i,
  zvorder: /\$ZVO(RDER)?/i,
  zvquery: /\$ZVQ(UERY)?/i,
  zunion: /\$ZUNION/i,
  zrv: /\$ZRV/i,
  change: /\$CHANGE/i,
  zpd: /\$ZPD/i,
  cl: /\$CL/i,
  zpi: /\$ZPI/i,
  el: /\$EL/i,
  ep: /\$EP/i,
  zpl: /\$ZPL/i,
  zpfv: /\$ZPFV/i,
  epi: /\$EPI/i,
  dollar_index: /\$INDEX/i,
  zpf: /\$ZPF/i,
  indexnum: /\$INDEXNUM/i,
  zobjnew: /\$ZOBJNEW/i,
  indexnew: /\$INDEXNEW/i,
  indexpass: /\$INDEXPASS/i,
  zobjnext: /\$ZOBJNEXT/i,
  zobjint: /\$ZOBJINT/i,
  zobjid: /\$ZOBJID/i,
  zobjkilloid: /\$ZOBJKILLOID/i,
  zobjparam: /\$ZOBJPARAM/i,
  zobjincref: /\$ZOBJINCREF/i,
  zobjgetoid: /\$ZOBJGETOID/i,
  indexref: /\$INDEXREF/i,
  zobjstate: /\$ZOBJSTATE/i,
  indexsave: /\$INDEXSAVE/i,
  indexsort: /\$INDEXSORT/i,
  indexstart: /\$INDEXSTART/i,
  indexval: /\$INDEXVAL/i,
  mvcvtnum: /\$MVCVTNUM/i,
  mvfmt: /\$MVFMT/i,
  mviconv: /\$MVICONV/i,
  mviconvs: /\$MVICONVS/i,
  zpm: /\$ZPM/i,
  mvinmat: /\$MVINMAT/i,
  mvlower: /\$MVLOWER/i,
  mvoconvs: /\$MVOCONV(s)?/i,
  mvraise: /\$MVRAISE/i,
  mvtrans: /\$MVTRANS/i,
  zobjpurge: /\$ZOBJPURGE/i,
  mvv: /\$MVV/i,
  next: /\$N(ext)?/i,
  u2null: /\$U2NULL/i,
  zcomp: /\$ZCOMP/i,
  zdiff: /\$ZDIFF/i,
  zdswap: /\$ZDSWAP/i,
  zextract: /\$ZEXTRACT/i,
  zsr: /\$ZSR/i,
  zgroup: /\$ZGROUP/i,
  zincrement: /\$ZINCR(EMENT)?/i,
  zisect: /\$ZISECT/i,
  zjob: /\$ZJ(OB)?/i,
  zlchk: /\$ZLCHK/i,
  zlswap: /\$ZLSWAP/i,
  znext: /\$zne(xt)?/i,
  zns: /\$ZNS/i,
  zobjdecref: /\$ZOBJDECREF/i,
  zprevious: /\$ZPREVIOUS/i,
  zqswap: /\$ZQSWAP/i,
  zwswap: /\$ZWSWAP/i,
  zset: /\$ZSET/i,
  zsort: /\$ZS(ORT)?/i,
  zsublist: /\$ZSU(BLIST)?/i,
  decimal: /\$DECIMAL/i,
  factor: /\$FACTOR/i,
  get: /\$G(ET)?/i,
  length: /\$L(ENGTH)?/i,
  name: /\$NA(ME)?/i,
  stack: /\$ST(ACK)?/i,
  wascii: /\$WA(SCII)?/i,
  zdascii: /\$ZDA(SCII)?/i,
  zlascii: /\$ZLA(SCII)?/i,
  zqascii: /\$ZQA(SCII)?/i,
  zseek: /\$ZSEEK/i,
  zwascii: /\$ZWA(SCII)?/i,
  zwidth: /\$ZWIDTH/i,
  classname: /\$CLASSNAME/i,
  now: /\$NOW/i,
  compile: /\$COMPILE/i,
  double: /\$DOUBLE/i,
  isobject: /\$ISO(BJECT)?/i,
  isvector: /\$ISVECTOR/i,
  listlength: /\$L(L|ISTLENGTH)/i,
  listvalid: /\$L(V|ISTVALID)/i,
  qlength: /\$QL(ENGTH)?/i,
  reverse: /\$RE(VERSE)?/i,
  wiswide: /\$WISWIDE/i,
  wlength: /\$WL(ENGTH)?/i,
  wreverse: /\$WRE(VERSE)?/i,
  wfind: /\$WF(IND)?/i,
  zabs: /\$ZABS/i,
  zarccos: /\$ZARCCOS/i,
  zarcsin: /\$ZARCSIN/i,
  zarctan: /\$ZARCTAN/i,
  zcos: /\$ZCOS/i,
  zcot: /\$ZCOT/i,
  zcsc: /\$ZCSC/i,
  zcyc: /\$ZC(YC)?/i,
  zdchar: /\$ZDC(HAR)?/i,
  zexp: /\$ZEXP/i,
  zhex: /\$ZH(EX)?/i,
  ziswide: /\$ZI(SWIDE)?/i,
  zlchar: /\$ZLC(HAR)?/i,
  zln: /\$ZLN/i,
  zlog: /\$ZLOG/i,
  zqchar: /\$ZQC(HAR)?/i,
  zsearch: /\$ZSE(ARCH)?/i,
  zsec: /\$ZSEC/i,
  zsin: /\$ZSI(N)?/i,
  zsqr: /\$ZSQR/i,
  zstl: /\$zstl/i,
  ztan: /\$ZTAN/i,
  zwchar: /\$ZWC(HAR)?/i,
  zwpack: /\$ZWPACK/i,
  zwbpack: /\$ZWBPACK/i,
  zwunpack: /\$ZWUNPACK/i,
  zwbunpack: /\$ZWBUNPACK/i,
  find: /\$F(IND)?/i,
  inumber: /\$IN(UMBER)?/i,
  justify: /\$J(USTIFY)?/i,
  nconvert: /\$NC(ONVERT)?/i,
  vector: /\$VE(CTOR)?/i,
  vectordefined: /\$V(D|ECTORDEFINED)/i,
  vectorop: /\$V(OP|ECTOROP)/i,
  translate: /\$TR(ANSLATE)?/i,
  zcrc: /\$ZCRC/i,
  zposition: /\$ZPOSITION/i,
  zname: /\$ZNAME/i,
  zzenkaku: /\$ZZENKAKU/i,
  increment: /\$I(NCREMENT)?/i,
  isvaliddouble: /\$ISVALIDDOUBLE/i,
  isvalidnum: /\$ISVALIDNUM/i,
  listnext: /\$LISTNEXT/i,
  listfind: /\$L(F|ISTFIND)/i,
  zboolean: /\$ZB(OOLEAN)?/i,
  locate: /\$LOCATE/i,
  preprocess: /\$PREPROCESS/i,
  order: /\$O(RDER)?/i,
  dollar_parameter: /\$PARAMETER/i,
  prefetchoff: /\$PREFETCHOFF/i,
  prefetchon: /\$PREFETCHON/i,
  dollar_property: /\$PROPERTY/i,
  dollar_query: /\$Q(UERY)?/i,
  random: /\$R(ANDOM)?/i,
  sequence: /\$SEQ(UENCE)?/i,
  replace: /\$REPLACE/i,
  sconvert: /\$SC(ONVERT)?/i,
  zconvert: /\$Z(CVT|CONVERT)/i,
  zstrip: /\$ZSTRIP/i,
  sortbegin: /\$SORTBEGIN/i,
  sortend: /\$SORTEND/i,
  zbitfind: /\$ZBITFIND/i,
  zbitget: /\$ZBITGET/i,
  zbitlen: /\$ZBITLEN/i,
  zbitnot: /\$ZBITNOT/i,
  zbitor: /\$ZBITOR/i,
  zbitset: /\$ZBITSET/i,
  zbitstr: /\$ZBITSTR/i,
  zbitxor: /\$ZBITXOR/i,
  zobjclass: /\$ZOBJCLASS/i,
  zobjproperty: /\$ZOBJPROPERTY/i,
  zversion: /\$ZV(ERSION)?/i,
};

// Built-in $functions whose arguments need a dedicated rule, grouped by that
// rule. They follow the same keyword_<name> conventions as dollar_functions.
const dollar_list_functions = {
  dollar_list: /\$LI(ST)?/i,
  listupdate: /\$L(U|ISTUPDATE)/i,
};
const dollar_pos_functions = {
  listget: /\$L(G|ISTGET)/i,
  piece: /\$P(IECE)?/i,
  extract: /\$E(XTRACT)?/i,
  wextract: /\$WE(XTRACT)?/i,
};
const dollar_method_functions = {
  dollar_method: /\$METHOD/i,
  zobjmethod: /\$ZOBJMETHOD/i,
  dollar_classmethod: /\$CLASSMETHOD/i,
  zobjclassmethod: /\$ZOBJCLASSMETHOD/i,
};
const special_dollar_functions = {
  ...dollar_list_functions,
  ...dollar_pos_functions,
  ...dollar_method_functions,
  case: /\$CASE/i,
  dollar_select: /\$S(ELECT)?/i,
  bitlogic: /\$BITLOGIC/i,
  text: /\$T(EXT)?/i,
  mvat: /\$MV(AT)?/i,
};

/**
 * @param {GrammarSymbols<string>} $
 * @param {Record<string, RegExp>} functions
 */
function dollar_keyword_choice($, functions) {
  return choice(...Object.keys(functions).map((name) => $[`keyword_${name}`]));
}

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check
const {
  commaSep1,
  sep1ImmediateOptional,
  build_function_arguments,
} = require('../common/define_grammar');

/**
 * @param {RuleOrLiteral} commandArgument
 * @returns {RuleOrLiteral}
 */
function build_relative_dot_fn(commandArgument) {
  return seq(token('..'), commandArgument);
}

// Pattern token fragments. We keep `pattern_expression` as a single token
// to avoid parser state growth, and support nested groups up to depth 2.
const PATTERN_REPEAT = '(?:\\d*(?:\\.\\d*)?|\\.)';
const PATTERN_STRING = '"[^"\\r\\n]*(""[^"\\r\\n]*)*"';
const PATTERN_CODES =
  '(?:(?:[ACEULNPaceulnp]+)|(?:[Zz](?:[A-Za-z0-9]*[Zz])?))+';
const PATTERN_ATOM_0 = `(?:${PATTERN_CODES}|${PATTERN_STRING})`;
const PATTERN_SEQ_0 = `(?:(?:${PATTERN_REPEAT})?${PATTERN_ATOM_0})+`;
const PATTERN_GROUP_0 = `\\(${PATTERN_SEQ_0}(?:,${PATTERN_SEQ_0})*\\)`;
const PATTERN_ATOM_1 = `(?:${PATTERN_CODES}|${PATTERN_STRING}|${PATTERN_GROUP_0})`;
const PATTERN_SEQ_1 = `(?:(?:${PATTERN_REPEAT})?${PATTERN_ATOM_1})+`;
const PATTERN_GROUP_1 = `\\(${PATTERN_SEQ_1}(?:,${PATTERN_SEQ_1})*\\)`;
const PATTERN_ATOM_2 = `(?:${PATTERN_CODES}|${PATTERN_STRING}|${PATTERN_GROUP_1})`;
const PATTERN_SEQ_2 = `(?:(?:${PATTERN_REPEAT})?${PATTERN_ATOM_2})+`;
const PATTERN_GROUP_2 = `\\(${PATTERN_SEQ_2}(?:,${PATTERN_SEQ_2})*\\)`;
const PATTERN_ATOM_TOP = `(?:${PATTERN_CODES}|${PATTERN_STRING}|${PATTERN_GROUP_1}|${PATTERN_GROUP_2})`;
const PATTERN_ITEM = `(?:${PATTERN_REPEAT})${PATTERN_ATOM_TOP}+`;
const PATTERN_EXPRESSION_REGEX = new RegExp(
  `[ \\t]*[ \\n]*(?:${PATTERN_ITEM})+`,
);
const IDENT_CONTINUE = String.raw`[\p{Alphabetic}\p{Nd}]`;
const IDENTIFIER = String.raw`\p{Alphabetic}${IDENT_CONTINUE}*`;
const IDENTIFIER_SPECIAL = String.raw`%${IDENT_CONTINUE}*`;
const DOTTED_IDENTIFIER = String.raw`(?:%|\p{Alphabetic})${IDENT_CONTINUE}*(?:\.(?:%|${IDENT_CONTINUE})${IDENT_CONTINUE}*)*`;

module.exports = grammar({
  name: 'objectscript_expr',
  externals: ($) => [
    $.statement_in_macro,
    $.sentinel,
  ],
  precedences: ($) => [
    [$.oref_method, $.oref_property],
    [$.oref_chain_expr, $._expr_atom],
    [$.class_method_call, $.oref_method],
  ],
  conflicts: (_) => [],
  inline: (_) => [],
  rules: {
    source_file: ($) => $.expression, // expr grammar is for expressions only
    expression: ($) => prec.left(seq($._expr_atom, repeat($._expr_tail))),
    _expr_atom: ($) =>
      choice(
        $.json_object_literal,
        $._parenthetical_expression,
        $._macro,

        // Literals
        $.string_literal,
        $.numeric_literal,
        $.json_array_literal,

        // Variables
        $.ole_object_reference,
        $.lvn,
        $.gvn,
        $.ssvn,
        $.instance_variable,
        $.sql_field_reference,

        // Builtin functions
        $.system_defined_variable,
        $.system_defined_function,

        // User defined functions
        $.extrinsic_function,

        // ..property/method/parameter references
        $.relative_dot_property,
        $.relative_dot_method,
        $.relative_dot_parameter,
        $.oref_chain_expr,

        // Other special keywords
        $.class_method_call,
        $.superclass_method_call,
        $.unary_expression,
        $.indirection,
        $.pound_quote,

        $.expression_call,
      ),

    _expr_tail: ($) =>
      prec.left(
        1,
        choice(seq($.binary_operator, $.expression), $.pattern_operator),
      ),

    _parenthetical_expression: ($) => seq('(', $.expression, ')'),
    _unary_operator: (_) => choice('+', '-', '\''),

    // NOTE: ObjectScript operators have the same precendence level (left-associative)
    binary_operator: (_) =>
      choice(
        '**', // Exponentiation
        '*', // Multiplication
        '/', // Division
        '\\', // Integer-division
        '#', // Modulo
        '+', // Addition
        '-', // Subtraction
        '=', // Equality
        '\'=', // Inequality
        '<', // Less than
        '<=', // Less than-or-equal
        '\'>', // Not greater-than (same as <=)
        '>', // Greater than
        '>=', // Greater than-or-equal
        '\'<', // Not less-than (same as >=)
        '\'', // Negation
        '!', // Logical OR
        '||', // Logical OR (short-circuit)
        '\'!', // Not OR
        '&', // Logical AND
        '&&', // Logical AND (short-circuit)
        '\'&', // Not AND
        '_', // Concatenate
        ']', // Follows
        '\']', // Not follows
        '[', // Contains
        '\'[', // Not contains
        ']]', // Sorts-after
        '\']]', // Not Sorts-after
      ),
    pattern_operator: ($) =>
      seq(
        choice('?', '\'?'),
        choice(
          $.indirection, // ? @var
          $.pattern_expression, // ?<pattern>
        ),
      ),

    pattern_expression: (_) => token.immediate(PATTERN_EXPRESSION_REGEX),

    class_method_call: ($) =>
      prec.right(
        seq(
          $.class_ref,
          token.immediate('.'),
          alias($._member_name, $.method_name),
          $.method_args,
        ),
      ),
    class_ref: ($) =>
      seq(
        $.keyword_pound_pound_class,
        token.immediate('('),
        choice($.sql_field_reference, alias($._quote_permitting_identifier, $.class_name), prec.right(seq($._macro, repeat(seq(token.immediate('.'), $.oref_property))))),
        token.immediate(')'),
        optional(
          // Class cast syntax
          choice(
            $._parenthetical_expression,
            $.lvn,
            alias(
              token(choice(/\$THIS/i, /##this/i)),
              $.system_defined_function,
            ),
          ),
        ),
      ),

    keyword_quote_directive: (_) => /##quote/i,
    keyword_pound_pound_class: (_) => token(/##CLASS/i),
    pound_quote: ($) =>
      seq(
        $.keyword_quote_directive,
        token.immediate('('),
        choice(
          $._macro,
          repeat1(choice($.string_literal, $._base_variable)),
        ),
        (')'),
      ),
    keyword_super: (_) => /##SUPER/i,
    superclass_method_call: ($) => seq($.keyword_super, $.method_args),
    expression_call: ($) => seq(alias(choice(/##expression/i, /##safeexpression/i), $.keyword_pound_expression), $.method_args),
    extrinsic_function: ($) =>
      // $$tag^rtn or $$@var
      prec.left(seq('$$', $._extrinsic_reference, optional($.method_args))),

    _extrinsic_named_ref: ($) =>
      prec.right(
        seq(
          alias($._base_variable, $.method_name),
          optional($.label_offset),
          optional($.routine_ref),
        ),
      ),
    _extrinsic_indirect_ref: ($) =>
      prec.right(seq($.indirection, optional($.routine_ref))),
    _extrinsic_reference: ($) =>
      choice(
        alias($._extrinsic_named_ref, $.line_ref),
        $.routine_ref,
        alias($._extrinsic_indirect_ref, $.line_ref),
      ),

    line_ref: ($) =>
      choice(
        // label+offset+routine, label+routine, numeric+offset+routine, etc.
        seq(
          optional(choice('+', '-')),
          choice(alias($._base_variable, $.method_name), $.numeric_literal, $._macro),
          choice($.routine_ref, seq($.label_offset, optional($.routine_ref))),
        ),
        // routine only (^routine)
        $.routine_ref,
        // Full indirection, optionally followed by ^routine or ^@(...)
        prec.right(seq($.indirection, optional($.routine_ref))),
      ),
    label_offset: ($) => seq(token.immediate('+'), $.expression),
    _routine_ref_indirection: ($) =>
      prec.right(
        seq(
          token.immediate('@'),
          $._parenthetical_expression,
          optional(seq(token.immediate('@'), $.method_args)),
        ),
      ),

    _dollarsf: ($) =>
      prec.right(
        seq(
          $.keyword_system,
          alias($._base_variable_immediate, $.class_name),
          token.immediate('.'),
          alias($._base_variable_immediate, $.method_name),
          choice($.method_args, repeat1($.oref_chain_segment)),
        ),
      ),
    method_args: ($) =>
      seq(token.immediate('('), optional($._method_arg_list), ')'),
    _method_arg_list: ($) => build_function_arguments($.method_arg),
    method_arg: ($) => choice($.expression, $.byref_arg, $.variadic_arg),
    byref_arg: ($) =>
      seq(
        '.',
        prec.right(optional(choice(
          $.lvn,
          $.indirection,
          $.instance_variable,
          $.system_defined_variable,
        ))),
      ),
    variadic_arg: ($) =>
      seq(choice($.lvn, $.json_object_literal), token.immediate('...')),

    _glvn: ($) =>
      choice($.gvn, $.lvn, prec(-1, $.ssvn), prec.right(1, $._macro)),
    gvn: ($) =>
      prec.right(
        seq(
          '^',
          optional($._global_reference_prefix),
          optional(
            choice(
              $._macro,
              $.identifier,
            ),
          ),
          optional($.method_args),
        ),
      ),
    _global_reference_prefix: ($) =>
      choice(
        token.immediate('||'),
        seq(token.immediate('|'), $._expression_list, '|'),
        seq(token.immediate('['), $._expression_list, ']'),
      ),
    routine_ref: ($) =>
      seq(
        token.immediate('^'),
        choice(
          alias($._routine_ref_indirection, $.indirection),
          seq(
            optional($._routine_ref_prefix),
            choice(
              $.system_defined_function,
              alias($.identifier, $.routine_name),
            ),
          ),
        ),
      ),
    _routine_ref_prefix: ($) =>
      choice(
        token.immediate('||'),
        prec(1, token.immediate('@')),
        seq(
          optional(token.immediate('$')),
          token.immediate('|'),
          $._routine_ref_namespace,
          token.immediate('|'),
        ),
      ),

    _routine_ref_namespace: ($) =>
      seq(
        repeat(choice('+', '-', '\'')),
        choice($.lvn, $.string_literal, $.system_defined_variable),
      ),
    lvn: ($) => prec.right(seq($._base_variable, optional($.method_args))),
    ssvn: ($) =>
      prec.right(
        seq(
          '^',
          token.immediate('$'),
          optional($._global_reference_prefix),
          $._base_variable_immediate,
          optional($.method_args),
        ),
      ),
    sql_field_reference: ($) =>
      // For triggers, SQLComputeCode etc.
      prec(
        -1,
        prec.right(seq(
          '{',
          choice(
            token.immediate('*'),
            seq(
              $.sql_field_identifier,
              repeat(seq(token.immediate('_'), $.sql_field_identifier)),
              optional(
                seq(
                  // Access the [O]ld and [N]ew values or if it was [C]hanged
                  token.immediate('*'),
                  $.sql_field_modifier,
                ),
              ),
            ),
            $.numeric_literal,
          ),
          token.immediate('}'),
          repeat($.oref_chain_segment),
        )),
      ),
    sql_field_modifier: (_) => token.immediate(/[ONC]/),
    sql_field_identifier: (_) =>
      choice(
        /(?:%%|%)?[A-Za-z][A-Za-z0-9]*/,
        seq(
          '"',
          repeat(
            choice(
              /[^"\\*:\n]/, // disallow colon inside (key JSON disambiguation)
              /\\["\\/bfnrt]/,
              /\\u[0-9a-fA-F]{4}/,
            ),
          ),
          '"',
        ),
      ),

    // When we have an expression like oref.a.b.c, we can't just
    // use a repeat('.',...) because the interior elements might be
    // a mix of properties and methods, for example:
    //
    //   oref.a.b().c     ; a=prop,b=method/multidim/c=method
    //   oref.a.b.c()     ; a,b=prop,c=method/multidim
    //   oref.a().b.#C    ; a=method/multidim,b=prop,c=parameter
    //
    // Methods and multidims are hard to differentiate:
    //   oref.a()         ; method as multidim must have subscripts
    //   oref.a(b)        ; could be either
    //   oref.a(.b)       ; method, multidim can't have a byref
    //   oref.a(b...)     ; method, multidim can't be variadic

    oref_chain_expr: ($) =>
      prec.right(
        2,
        seq(
          choice(
            $.lvn,
            $._macro,
            $.instance_variable,
            $.relative_dot_property,
            $.relative_dot_method,
            $.system_defined_function,
            $.system_defined_variable,
            $.extrinsic_function,
            $._parenthetical_expression,
            $.json_object_literal,
            $.json_array_literal,
            $._ole_server_name,
            $.class_ref,
          ),
          repeat1($.oref_chain_segment),
        ),
      ),

    oref_chain_segment: ($) =>
      seq(
        token.immediate('.'),
        choice($.oref_property, $.oref_method, $.oref_parameter, $._macro),
      ),

    oref_method: ($) =>
      seq(alias($._member_name, $.method_name), $.method_args),
    oref_property: ($) =>
      // NOTE: Since a multidimensional property is indistinguishable from a method
      //       call (unless it's byref or has variadic args) we'll almost never match
      //       the subscripts clause.
      alias($._member_name, $.property_name),

    instance_variable: ($) =>
      prec.right(
        seq(
          token(/[irms]\%/i),
          alias($._member_name, $.property_name),
          optional($.method_args),
        ),
      ),
    _quoted_member_name: ($) =>
      seq(token.immediate('"'), alias(/((?:""|[^"])*)/, $.identifier), '"'),
    _member_name: ($) =>
      choice($._quoted_member_name, $._base_variable_immediate),
    oref_parameter: ($) =>
      prec.right(seq(token.immediate('#'), alias($._member_name, $.parameter_name), optional($.method_args))),
    relative_dot_method: ($) => build_relative_dot_fn($.oref_method),
    relative_dot_property: ($) => build_relative_dot_fn($.oref_property),
    relative_dot_parameter: ($) => build_relative_dot_fn($.oref_parameter),
    namespace_token: (_) => token(/\$NAMESPACE/i),
    estack_token: (_) => token(/\$ES(TACK)?/i),
    etrap_token: (_) => token(/\$ET(RAP)?/i),
    roles_token: (_) => token(/\$ROLES/i),

    system_defined_variable: (_) =>
      prec(-1, token(choice(...system_defined_variables))),
    system_defined_function: ($) =>
      choice(
        // Keep specialized rules before generic _dollar_function to avoid conflicts.
        $._dollar_list,
        $._built_in_func_with_pos_options,
        $._dollar_case,
        $._dollar_select,
        $._dollar_bitlogic,
        $._dollar_method,
        $._dollar_text,
        $._dollarsf,
        $._dollar_function,
        $._dollar_mv,
        alias(choice(/\$THIS/i, /##this/i), $.keyword_this),
      ),

    _dollar_text: ($) =>
      seq(
        $.keyword_text,
        $._text_line_ref,
        ')',
      ),

    _text_line_ref: ($) =>
      choice(
        prec(1, $.line_ref),
        alias($._base_variable, $.method_name),
        $.numeric_literal,
      ),
    _dollar_bitlogic: ($) =>
      seq(
        $.keyword_bitlogic,
        $._bitlogic_expression,
        optional(seq(',', $.expression)), // length/flags arg
        ')',
      ),

    _bitlogic_expression: ($) =>
      prec.left(
        seq(
          optional('~'),
          $._bitlogic_atom,
          repeat(seq(choice('&', '|', '^'), optional('~'), $._bitlogic_atom)),
        ),
      ),

    _bitlogic_atom: ($) =>
      choice(
        // nested bitlogic parens
        seq(token.immediate('('), $._bitlogic_expression, ')'),
        // reuse existing atoms (functions, vars, calls, strings, numbers, etc.)
        $._expr_atom,
      ),
    _dollar_mv: ($) =>
      seq(
        $.keyword_mvat,
        optional(
          build_function_arguments(choice($.method_arg, $.dollar_arg_opt)),
        ),
        ')',
      ),

    _dollar_function: ($) =>
      seq(
        dollar_keyword_choice($, dollar_functions),
        optional($._method_arg_list),
        ')',
      ),
    ...Object.fromEntries(
      Object.entries({...dollar_functions, ...special_dollar_functions}).map(
        ([name, pattern]) => [`keyword_${name}`, (_) => token(seq(pattern, '('))],
      ),
    ),
    keyword_system: (_) => token(seq(/\$SYSTEM/i, token.immediate('.'))),
    _dollar_select: ($) =>
      prec.right(
        seq(
          $.keyword_dollar_select,
          commaSep1(seq($.dollar_arg_pair)),
          ')',
        ),
      ),
    _dollar_case: ($) =>
      seq(
        $.keyword_case,
        $.expression,
        choice(
          seq(
            repeat1(seq(',', $.dollar_arg_pair)),
            optional(seq(',', ':', choice($.expression))),
          ),
          seq(',', ':', $.expression, optional($.method_args)),
        ),
        ')',
      ),
    _dollar_list_args: ($) =>
      build_function_arguments(
        choice($.method_arg, $.dollar_func_pos, $.dollar_arg_pair),
      ),
    _dollar_list: ($) =>
      seq(
        dollar_keyword_choice($, dollar_list_functions),
        $._dollar_list_args,
        ')',
      ),
    _built_in_func_with_pos_options: ($) =>
      seq(
        dollar_keyword_choice($, dollar_pos_functions),
        optional($._dollar_pos_method_arg_list),
        ')',
      ),
    dollar_arg_opt: ($) => sep1ImmediateOptional($.numeric_literal, ':'),
    _dollar_pos_method_arg_list: ($) =>
      choice(
        choice($.method_arg, $.dollar_func_pos, $.dollar_arg_opt),
        seq(
          optional($.method_arg),
          repeat1(
            seq(
              ',',
              optional(
                choice($.method_arg, $.dollar_func_pos, $.dollar_arg_opt),
              ),
            ),
          ),
        ),
      ),

    _dollar_method: ($) =>
      seq(
        dollar_keyword_choice($, dollar_method_functions),
        optional($._method_arg_list),
        ')',
      ),
    dollar_arg_pair: ($) => seq($.expression, ':', $.expression),
    dollar_func_pos: ($) =>
      seq('*', optional(seq(choice('-', '+'), $.expression))),
    unary_expression: ($) => seq($._unary_operator, $.expression),

    indirection: ($) =>
      prec.right(
        seq(
          '@',
          $.expression,
          optional(seq(token.immediate('@'), $.method_args)),
        ),
      ),

    _ole_server_name: ($) => seq('_', $._base_variable_immediate),
    ole_object_reference: ($) =>
      prec.right(
        seq(
          $._ole_server_name,
          token.immediate('!'),
          $._base_variable_immediate,
          repeat($.oref_chain_segment),
        ),
      ),
    objectscript_identifier_special: (_) => new RustRegex(IDENTIFIER_SPECIAL),
    identifier_segment_immediate_special: (_) =>
      token.immediate(new RustRegex(IDENTIFIER_SPECIAL)),
    identifier_segment_immediate: (_) =>
      token.immediate(new RustRegex(IDENTIFIER)),
    objectscript_identifier: (_) => new RustRegex(IDENTIFIER),
    _base_variable_immediate: ($) =>
      choice(
        alias(
          $.identifier_segment_immediate_special,
          $.objectscript_identifier_special,
        ),
        alias($.identifier_segment_immediate, $.objectscript_identifier),
      ),
    _base_variable: ($) =>
      choice($.objectscript_identifier, $.objectscript_identifier_special),
    numeric_literal: (_) =>
      token(
        /[+-]?(?:\d+\.\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?|\d+(?:[eE][+-]?\d+)?)/,
      ),
    // any length sequence of characters besides ", between "
    // Double-quotes are escaped with double quotes
    string_literal: (_) => token(seq('"', repeat(choice(/[^"]+/, '""')), '"')),
    macro_constant: (_) => token(seq(/\$\$\$/, /[%A-Za-z0-9][A-Za-z0-9]*/)),
    macro_function: ($) => prec.right(seq(
      alias(token(seq(/\$\$\$/, /[%A-Za-z0-9][A-Za-z0-9]*/, token.immediate('('))), $.macro_function),
      $.statement_in_macro,
      alias(')', $.macro_function),
      optional(choice(seq(
        alias(token.immediate('('), $.macro_function),
        $.statement_in_macro,
        alias(')', $.macro_function),
      ), $.string_literal)),
    )),
    _macro: ($) =>
      choice(
        $.macro_constant,
        $.macro_function,
      ),


    json_object_literal: ($) =>
      prec(2, seq('{', optional(commaSep1($.json_object_literal_pair)), '}')),
    json_object_literal_pair: ($) =>
      seq(
        $.json_string_literal,
        ':',
        choice($._json_literal, $._parenthetical_expression),
      ),
    _json_literal: ($) =>
      choice(
        $.json_object_literal,
        $.json_string_literal,
        $.numeric_literal,
        $.json_array_literal,
        $.json_boolean_literal,
        $.json_null_literal,
        $._macro,
      ),
    json_array_literal: ($) =>
      seq(
        '[',
        optional(
          commaSep1(choice($._json_literal, $._parenthetical_expression)),
        ),
        ']',
      ),
    json_string_literal: (_) =>
      token(
        seq(
          '"',
          repeat(choice(/[^"\\\n]/, /\\["\\/bfnrt]/, /\\u[0-9a-fA-F]{4}/)),
          '"',
        ),
      ),
    json_boolean_literal: (_) => choice('true', 'false'),
    json_null_literal: (_) => 'null',
    identifier: (_) => new RustRegex(DOTTED_IDENTIFIER),
    _expression_list: ($) => commaSep1($.expression),
    _quote_permitting_identifier: ($) =>
      choice(
        seq('"', alias(/((?:""|[^"])*)/, $.identifier), '"'),
        $.identifier,
      ),
  },
});
