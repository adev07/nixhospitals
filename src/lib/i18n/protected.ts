export const PROTECTED_KEYS = new Set<string>([
  'topbar_phone',
  'topbar_email',
  'href',
  'image',
  'icon',
  'abbr',
  'val',
  'cost',
  'saving',
  'price',
  'rating',
  'reviews',
  'exp',
  'success',
  'procedures',
  'doctors',
  'duration',
  'n',
  'initials',
  'name',
  'hospital',
  'accr',
  'footer_copy',
]);

export const PROTECTED_TOKENS = [
  'JCI',
  'NABH',
  'NABL',
  'ISO',
  'HIPAA',
  'Apollo',
  'Narayana',
  'Medanta',
  'Fortis',
  'Kokilaben',
  'Max Super',
  'AIIMS',
  'Padma',
  'FRCS',
  'FISAR',
  'Panchakarma',
  'Shirodhara',
  'Rasayana',
  'Kizhi',
  'Pizhichil',
  'Ayurveda',
  'Nix Healthcare',
  '₹',
  '@',
  'http',
];

export function isProtectedKey(key: string): boolean {
  return PROTECTED_KEYS.has(key);
}

/**
 * A string is treated as "protected" (left untranslated) only when it is
 * *essentially* a protected token — a short label like "IVF", "Nix Healthcare"
 * or "₹2.8L" — rather than a sentence that merely mentions one. Long copy that
 * happens to contain the brand name still gets translated, with translators
 * instructed to keep the brand/acronym verbatim inside the sentence.
 *
 * Always-protect tokens (currency, email, urls) skip regardless of length.
 */
const ALWAYS_PROTECT = ['₹', '@', 'http'];

export function hasProtectedToken(value: string): boolean {
  if (ALWAYS_PROTECT.some((tok) => value.includes(tok))) return true;
  if (!PROTECTED_TOKENS.some((tok) => value.includes(tok))) return false;
  // Strip every protected token; if little real text remains, it's a label.
  let stripped = value;
  for (const tok of PROTECTED_TOKENS) stripped = stripped.split(tok).join(' ');
  // Count remaining "real" characters (letters/digits across scripts) after
  // removing tokens. Avoid the unicode-property regex flag for tsconfig compat.
  const remaining = Array.from(stripped).filter((ch) => /[^\s\d.,;:!?'"()&/–-]/.test(ch)).length;
  return remaining < 12;
}
