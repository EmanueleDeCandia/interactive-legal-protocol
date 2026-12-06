export interface DiffToken {
  type: 'equal' | 'insert' | 'delete';
  text: string;
}

/**
 * Computes a clean word-level diff using LCS, suitable for Italian legal clauses.
 * Splits by whitespace boundaries so punctuation attaches naturally without visual jitter.
 */
export function computeWordDiff(original: string, modified: string): DiffToken[] {
  if (original === modified) {
    return [{ type: 'equal', text: original }];
  }

  const tokenize = (str: string) => str.match(/\S+|\s+/g) || [];
  const a = tokenize(original);
  const b = tokenize(modified);

  // Guard for very long paragraphs to remain instantaneous
  if (a.length * b.length > 90000) {
    return [
      { type: 'delete', text: original },
      { type: 'equal', text: ' ' },
      { type: 'insert', text: modified },
    ];
  }

  const m = a.length;
  const n = b.length;
  const dp: Uint16Array[] = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const raw: DiffToken[] = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (a[i] === b[j]) {
      raw.push({ type: 'equal', text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      raw.push({ type: 'delete', text: a[i] });
      i++;
    } else {
      raw.push({ type: 'insert', text: b[j] });
      j++;
    }
  }
  while (i < m) {
    raw.push({ type: 'delete', text: a[i++] });
  }
  while (j < n) {
    raw.push({ type: 'insert', text: b[j++] });
  }

  // Coalesce adjacent tokens of identical type
  const merged: DiffToken[] = [];
  for (const token of raw) {
    const prev = merged[merged.length - 1];
    if (prev && prev.type === token.type) {
      prev.text += token.text;
    } else {
      merged.push({ ...token });
    }
  }

  return merged;
}

export function formatTimeIT(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('it-IT', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function resolvePlaceholdersText(
  text: string,
  placeholders: Record<string, { value: string }>
): string {
  return text.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, id: string) => {
    const val = placeholders[id]?.value?.trim();
    return val ? val : '[•]';
  });
}
