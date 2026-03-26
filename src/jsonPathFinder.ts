export interface JsonRange {
  start: number;
  end: number;
}

export function findJsonPathRange(text: string, path: string): JsonRange | null {
  if (!path) return null;

  const segments = path.split('.');
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }

  // Verify the path exists in the parsed data
  let current: unknown = parsed;
  for (const seg of segments) {
    if (current === null || current === undefined || typeof current !== 'object') return null;
    const key = Array.isArray(current) ? Number(seg) : seg;
    current = (current as Record<string, unknown>)[key as string];
    if (current === undefined) return null;
  }

  return findPathInText(text, segments);
}

function findPathInText(text: string, segments: string[]): JsonRange | null {
  let pos = 0;

  const skipWs = () => {
    while (pos < text.length && /\s/.test(text[pos])) pos++;
  };

  const readString = (): string => {
    if (text[pos] !== '"') return '';
    pos++;
    let result = '';
    while (pos < text.length && text[pos] !== '"') {
      if (text[pos] === '\\') {
        pos++;
        result += text[pos] ?? '';
      } else {
        result += text[pos];
      }
      pos++;
    }
    pos++;
    return result;
  };

  const skipValue = () => {
    skipWs();
    if (pos >= text.length) return;
    const ch = text[pos];
    if (ch === '"') {
      readString();
    } else if (ch === '{') {
      pos++;
      skipWs();
      if (text[pos] === '}') { pos++; return; }
      while (pos < text.length) {
        skipWs();
        readString();
        skipWs();
        pos++;
        skipValue();
        skipWs();
        if (text[pos] === '}') { pos++; return; }
        pos++;
      }
    } else if (ch === '[') {
      pos++;
      skipWs();
      if (text[pos] === ']') { pos++; return; }
      while (pos < text.length) {
        skipValue();
        skipWs();
        if (text[pos] === ']') { pos++; return; }
        pos++;
      }
    } else {
      while (pos < text.length && !/[,\}\]\s]/.test(text[pos])) pos++;
    }
  };

  const navigate = (segIdx: number): JsonRange | null => {
    skipWs();
    if (pos >= text.length) return null;

    if (segIdx >= segments.length) return null;

    const seg = segments[segIdx];
    const isLast = segIdx === segments.length - 1;

    if (text[pos] === '{') {
      pos++;
      skipWs();
      if (text[pos] === '}') return null;

      while (pos < text.length) {
        skipWs();
        const keyStart = pos;
        const key = readString();
        skipWs();
        pos++;
        skipWs();

        if (key === seg) {
          if (isLast) {
            const rangeStart = keyStart;
            skipValue();
            return { start: rangeStart, end: pos };
          } else {
            return navigate(segIdx + 1);
          }
        } else {
          skipValue();
        }

        skipWs();
        if (text[pos] === '}') return null;
        pos++;
      }
      return null;
    } else if (text[pos] === '[') {
      const targetIdx = Number(seg);
      if (isNaN(targetIdx)) return null;

      pos++;
      skipWs();
      if (text[pos] === ']') return null;

      let idx = 0;
      while (pos < text.length) {
        skipWs();
        if (idx === targetIdx) {
          if (isLast) {
            const rangeStart = pos;
            skipValue();
            return { start: rangeStart, end: pos };
          } else {
            return navigate(segIdx + 1);
          }
        } else {
          skipValue();
        }
        skipWs();
        if (text[pos] === ']') return null;
        pos++;
        idx++;
      }
      return null;
    }

    return null;
  };

  return navigate(0);
}
