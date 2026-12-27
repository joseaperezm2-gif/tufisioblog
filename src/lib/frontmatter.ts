export interface FrontmatterResult<T = Record<string, unknown>> {
  data: T;
  content: string;
}

const FRONTMATTER_DELIMITER = '---';

function parseYamlScalar(value: string): unknown {
  const trimmed = value.trim();
  if (trimmed === '') return '';
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+$/.test(trimmed)) return Number(trimmed);
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseYamlInlineArray(value: string): unknown[] | null {
  const trimmed = value.trim();
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((item) => parseYamlScalar(item.trim()));
  }
  return null;
}

export function parseFrontmatter<T = Record<string, unknown>>(raw: string): FrontmatterResult<T> {
  const lines = raw.split('\n');
  if (lines[0].trim() !== FRONTMATTER_DELIMITER) {
    return { data: {} as T, content: raw };
  }

  const endIndex = lines.findIndex(
    (line, index) => index > 0 && line.trim() === FRONTMATTER_DELIMITER,
  );
  if (endIndex === -1) {
    return { data: {} as T, content: raw };
  }

  const frontmatterLines = lines.slice(1, endIndex);
  const content = lines
    .slice(endIndex + 1)
    .join('\n')
    .trimStart();

  const data: Record<string, unknown> = {};
  let i = 0;

  while (i < frontmatterLines.length) {
    const line = frontmatterLines[i];
    const separatorIndex = line.indexOf(':');

    if (separatorIndex === -1) {
      i += 1;
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    const valuePart = line.slice(separatorIndex + 1).trim();

    // Array multilínea (formato YAML con guiones)
    if (valuePart === '') {
      const arrayValues: unknown[] = [];
      i += 1;
      while (i < frontmatterLines.length) {
        const nextLine = frontmatterLines[i];
        if (nextLine.trim().startsWith('- ')) {
          arrayValues.push(parseYamlScalar(nextLine.trim().slice(2)));
          i += 1;
        } else if (nextLine.trim() === '' || nextLine.includes(':')) {
          break;
        } else {
          i += 1;
        }
      }
      data[key] = arrayValues;
      continue;
    }

    // Array inline [a, b, c]
    const inlineArray = parseYamlInlineArray(valuePart);
    if (inlineArray) {
      data[key] = inlineArray;
    } else {
      data[key] = parseYamlScalar(valuePart);
    }

    i += 1;
  }

  return { data: data as T, content };
}
