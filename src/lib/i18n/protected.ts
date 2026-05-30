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

export function hasProtectedToken(value: string): boolean {
  return PROTECTED_TOKENS.some((tok) => value.includes(tok));
}
