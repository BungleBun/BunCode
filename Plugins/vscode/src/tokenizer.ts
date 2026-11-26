type TokenCounts = {
  total: number;
  byKind: Record<string, number>;
};

const operators = [
  "===", "!==", ">>>", "**=", "=>",
  "==", "!=", ">=", "<=", "&&", "||",
  "++", "--", "+=", "-=", "*=", "/=",
  "**", "<<", ">>", "?.", "??",
];

export function tokenize(source: string): TokenCounts {
  const counts: TokenCounts = { total: 0, byKind: {} };

  function add(kind: string) {
    counts.total++;
    counts.byKind[kind] = (counts.byKind[kind] ?? 0) + 1;
  }

  let i = 0;

  while (i < source.length) {
    const ch = source[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (source.startsWith("//", i)) {
      i += 2;
      while (i < source.length && source[i] !== "\n") i++;
      continue;
    }

    if (source.startsWith("/*", i)) {
      i += 2;
      while (i < source.length && !source.startsWith("*/", i)) i++;
      i = Math.min(i + 2, source.length);
      continue;
    }

    if (source.startsWith("#", i)) {
      i++;
      while (i < source.length && source[i] !== "\n") i++;
      continue;
    }

    if (source.startsWith("--", i)) {
      i += 2;
      while (i < source.length && source[i] !== "\n") i++;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`" || ch === '"""') {
      const quote = ch;
      i++;

      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
        } else if (source[i] === quote) {
          i++;
          break;
        } else {
          i++;
        }
      }

      add("string");
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      i++;
      while (i < source.length && /[A-Za-z0-9_$]/.test(source[i])) i++;
      add("word");
      continue;
    }

    if (/[0-9]/.test(ch)) {
      i++;
      while (i < source.length && /[A-Za-z0-9_.]/.test(source[i])) i++;
      add("number");
      continue;
    }

    const operator = operators.find(op => source.startsWith(op, i));
    if (operator) {
      i += operator.length;
      add("symbol");
      continue;
    }

    i++;
    add("symbol");
  }

  return counts;
}
