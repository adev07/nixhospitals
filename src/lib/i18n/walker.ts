import { hasProtectedToken, isProtectedKey } from './protected';

export type StringMap = Record<string, string>;

export function extractStrings(root: unknown): StringMap {
  const out: StringMap = {};
  const visit = (node: unknown, path: string, parentKey: string | null) => {
    if (typeof node === 'string') {
      if (parentKey !== null && isProtectedKey(parentKey)) return;
      if (hasProtectedToken(node)) return;
      if (node.trim() === '') return;
      out[path] = node;
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((child, i) => visit(child, `${path}/${i}`, null));
      return;
    }
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
        visit(v, `${path}/${k}`, k);
      }
    }
  };
  visit(root, '', null);
  return out;
}

export function applyTranslations<T>(root: T, translations: StringMap): T {
  const clone = (node: unknown, path: string, parentKey: string | null): unknown => {
    if (typeof node === 'string') {
      if (parentKey !== null && isProtectedKey(parentKey)) return node;
      if (hasProtectedToken(node)) return node;
      return translations[path] ?? node;
    }
    if (Array.isArray(node)) {
      return node.map((child, i) => clone(child, `${path}/${i}`, null));
    }
    if (node && typeof node === 'object') {
      const result: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
        result[k] = clone(v, `${path}/${k}`, k);
      }
      return result;
    }
    return node;
  };
  return clone(root, '', null) as T;
}
