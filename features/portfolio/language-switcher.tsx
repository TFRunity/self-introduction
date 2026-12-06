"use client";

import type { MouseEvent } from "react";
import { locales, localePath, localeStorageKey, type Locale } from "./locale";

const names = { en: "English", ru: "Русский" };

function selectLanguage(event: MouseEvent<HTMLAnchorElement>, locale: Locale) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  try {
    localStorage.setItem(localeStorageKey, locale);
  } catch {
    // Explicit language links work even when storage is unavailable.
  }

  event.preventDefault();
  const destination = localePath(locale) + location.search + location.hash;
  if (destination !== location.pathname + location.search + location.hash) {
    location.assign(destination);
  }
}

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <ul className="language-switcher" aria-label={label}>
      {locales.map((option) => (
        <li key={option}>
          <a
            href={localePath(option)}
            hrefLang={option}
            lang={option}
            aria-label={names[option]}
            aria-current={option === locale ? "true" : undefined}
            onClick={(event) => selectLanguage(event, option)}
          >
            {option.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );
}
