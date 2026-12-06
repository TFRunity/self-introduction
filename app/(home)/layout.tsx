import type { Metadata } from "next";
import type { ReactNode } from "react";
import { copy } from "@/features/portfolio/copy";
import { locales, localePath, localeStorageKey } from "@/features/portfolio/locale";
import "../globals.css";

export const metadata: Metadata = {
  ...copy.en.metadata,
  robots: { index: false, follow: false },
};

// Runs only on the entry route. Explicit language URLs always keep their language.
const detectLanguage = `
(() => {
  const script = document.currentScript;
  const supported = script.dataset.locales.split(",");
  let saved;
  try {
    saved = localStorage.getItem(script.dataset.storageKey);
  } catch {
    // The browser may block storage.
  }
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browserLocale = preferences
    .map((language) => language?.toLowerCase().split("-")[0])
    .find((locale) => supported.includes(locale));
  const locale = supported.includes(saved) ? saved : browserLocale;
  const path = script.dataset[locale];
  if (path) location.replace(path + location.search + location.hash);
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          data-locales={locales.join(",")}
          data-storage-key={localeStorageKey}
          data-ru={localePath("ru")}
          dangerouslySetInnerHTML={{ __html: detectLanguage }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
