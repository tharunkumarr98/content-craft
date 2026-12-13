/*
  Syntax highlighting grammars for code blocks. Uses the light Prism build, so only these
  languages ship to the browser. TMDL and Fabric/Data Factory pipeline expressions have no
  Prism grammar, so small ones are defined here.
*/
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import csharp from "react-syntax-highlighter/dist/esm/languages/prism/csharp";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import dax from "react-syntax-highlighter/dist/esm/languages/prism/dax";
import excelFormula from "react-syntax-highlighter/dist/esm/languages/prism/excel-formula";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import kusto from "react-syntax-highlighter/dist/esm/languages/prism/kusto";
import markup from "react-syntax-highlighter/dist/esm/languages/prism/markup";
import powerquery from "react-syntax-highlighter/dist/esm/languages/prism/powerquery";
import powershell from "react-syntax-highlighter/dist/esm/languages/prism/powershell";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import uri from "react-syntax-highlighter/dist/esm/languages/prism/uri";
import yaml from "react-syntax-highlighter/dist/esm/languages/prism/yaml";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Grammar = any;

// Tabular Model Definition Language (Power BI semantic models).
function tmdl(Prism: Grammar) {
  Prism.languages.tmdl = {
    comment: /\/\/\/?.*/,
    string: { pattern: /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|```[\s\S]*?```/, greedy: true },
    keyword:
      /\b(?:createOrReplace|createOrAlter|create|alter|delete|ref|model|database|table|column|measure|hierarchy|level|partition|relationship|role|member|perspective|perspectiveTable|perspectiveColumn|perspectiveMeasure|perspectiveHierarchy|tablePermission|columnPermission|culture|linguisticMetadata|expression|annotation|changedProperty|extendedProperty|calculationGroup|calculationItem|dataSource|function|queryGroup|formatStringDefinition|detailRowsDefinition|variation|translation|calendar)\b/,
    property: /\b[a-zA-Z]\w*(?=\s*:)/,
    function: /\b[A-Z][A-Z0-9_.]*(?=\s*\()/,
    constant: /\b(?:true|false|none|read|default)\b/i,
    number: /\b\d+(?:\.\d+)?\b/,
    operator: /[=<>+\-*/&|]+/,
    punctuation: /[()[\]{},.:]/,
  };
}
tmdl.displayName = "tmdl";
tmdl.aliases = [] as string[];

// Fabric / Azure Data Factory pipeline expressions, e.g. @concat(activity('Get').output.value).
function expression(Prism: Grammar) {
  Prism.languages.expression = {
    string: { pattern: /'(?:[^']|'')*'/, greedy: true },
    function: /@?\b[a-zA-Z_]\w*(?=\s*\()/,
    property: { pattern: /(\.)[a-zA-Z_]\w*/, lookbehind: true },
    boolean: /\b(?:true|false|null)\b/,
    number: /\b\d+(?:\.\d+)?\b/,
    punctuation: /[()[\]{},.@?]/,
  };
}
expression.displayName = "expression";
expression.aliases = [] as string[];

const languages: Record<string, Grammar> = {
  bash,
  csharp,
  css,
  dax,
  "excel-formula": excelFormula,
  javascript,
  json,
  kusto,
  markup,
  powerquery,
  powershell,
  python,
  sql,
  typescript,
  uri,
  yaml,
  tmdl,
  expression,
};

let registered = false;
export function registerCodeLanguages(highlighter: { registerLanguage: (name: string, grammar: Grammar) => void }) {
  if (registered) return;
  registered = true;
  for (const [name, grammar] of Object.entries(languages)) highlighter.registerLanguage(name, grammar);
}
