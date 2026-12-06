export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const localeStorageKey = `spiral-engineering:locale:${basePath}`;

export function localePath(locale: Locale) {
  const trailingSlash = process.env.NEXT_PUBLIC_BASE_PATH === undefined ? "" : "/";
  return `${basePath}/${locale}${trailingSlash}`;
}

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
