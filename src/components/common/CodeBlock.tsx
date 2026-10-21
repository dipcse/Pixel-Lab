import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

type TokenKind =
  | "keyword"
  | "string"
  | "comment"
  | "number"
  | "function"
  | "builtin"
  | "variable"
  | "module"
  | "property"
  | "operator"
  | "punctuation";

type Token = { value: string; kind: TokenKind };

const PYTHON_KEYWORDS = new Set([
  "and", "as", "assert", "async", "await", "break", "case", "class",
  "continue", "def", "del", "elif", "else", "except", "finally", "for",
  "from", "global", "if", "import", "in", "is", "lambda", "match",
  "nonlocal", "not", "or", "pass", "raise", "return", "try", "while",
  "with", "yield", "True", "False", "None",
]);

const PYTHON_BUILTINS = new Set([
  "abs", "all", "any", "bool", "dict", "enumerate", "filter", "float",
  "int", "len", "list", "map", "max", "min", "open", "print", "range",
  "round", "set", "sorted", "str", "sum", "tuple", "type", "zip",
]);

const isIdentifierStart = (value: string) => /[A-Za-z_]/.test(value);
const isIdentifierPart = (value: string) => /[A-Za-z0-9_]/.test(value);

function readString(code: string, start: number) {
  let quoteStart = start;
  while (/[rRuUbBfF]/.test(code[quoteStart] ?? "") && quoteStart < code.length) {
    quoteStart += 1;
  }

  const quote = code[quoteStart];
  if (quote !== "\"" && quote !== String.fromCharCode(39)) return undefined;

  const triple = code.slice(quoteStart, quoteStart + 3) === quote.repeat(3);
  const delimiter = triple ? quote.repeat(3) : quote;
  let end = quoteStart + delimiter.length;

  while (end < code.length) {
    if (code.slice(end, end + delimiter.length) === delimiter) {
      return end + delimiter.length;
    }
    if (code[end] === "\\") end += 2;
    else end += 1;
  }

  return code.length;
}

function highlightPython(code: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  let previousSignificant = "";

  const push = (value: string, kind: TokenKind) => {
    tokens.push({ value, kind });
    if (!/^\s+$/.test(value)) previousSignificant = value;
  };

  while (index < code.length) {
    const rest = code.slice(index);

    if (/\s/.test(code[index])) {
      const match = rest.match(/^\s+/)![0];
      push(match, "punctuation");
      index += match.length;
      continue;
    }

    if (code[index] === "#") {
      const end = code.indexOf("\n", index);
      const value = code.slice(index, end === -1 ? code.length : end);
      push(value, "comment");
      index += value.length;
      continue;
    }

    const stringEnd = readString(code, index);
    if (stringEnd !== undefined) {
      push(code.slice(index, stringEnd), "string");
      index = stringEnd;
      continue;
    }

    if (isIdentifierStart(code[index])) {
      let end = index + 1;
      while (end < code.length && isIdentifierPart(code[end])) end += 1;
      const value = code.slice(index, end);
      const after = code.slice(end).match(/^\s*\(/);
      let kind: TokenKind = "variable";

      if (PYTHON_KEYWORDS.has(value)) kind = "keyword";
      else if (PYTHON_BUILTINS.has(value)) kind = "builtin";
      else if (after) kind = "function";
      else if (value === "cv2" || value === "np" || value === "plt") kind = "module";
      else if (previousSignificant === ".") kind = "property";

      push(value, kind);
      index = end;
      continue;
    }

    const number = rest.match(/^(?:0[xX][0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/);
    if (number) {
      push(number[0], "number");
      index += number[0].length;
      continue;
    }

    const operator = rest.match(/^(?:==|!=|<=|>=|:=|->|\*\*|\/\/|<<|>>|[+\-*\/%=<>|&^\x7e])/);
    if (operator) {
      push(operator[0], "operator");
      index += operator[0].length;
      continue;
    }

    push(code[index], "punctuation");
    index += 1;
  }

  return tokens;
}

export const CodeBlock: React.FC<{ code: string; language?: string }> = ({
  code,
  language = "python",
}) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const tokens = language.toLowerCase() === "python" ? highlightPython(code) : undefined;

  return (
    <div className="relative overflow-hidden rounded-lg border border-code-line bg-code">
      <div className="flex items-center justify-between bg-code-bar px-3 py-2 text-xs text-code-muted">
        <span className="font-mono">{language}</span>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1 hover:text-code-fg"
          aria-label="Copy code"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-code-fg">
        <code>
          {tokens
            ? tokens.map((token, index) => (
                <span key={index} className={`code-token-${token.kind}`}>
                  {token.value}
                </span>
              ))
            : code}
        </code>
      </pre>
    </div>
  );
};
