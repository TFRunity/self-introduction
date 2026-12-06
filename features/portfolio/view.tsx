import { ActionLink } from "@/components/ui/action-link";
import { Approach } from "@/features/approach/view";
import { Contact } from "@/features/contact/view";
import { Experience } from "@/features/experience/view";
import { Hero } from "@/features/hero/view";
import { Projects } from "@/features/projects/view";
import { Toolkit } from "@/features/toolkit/view";

import { copy } from "./copy";
import { LanguageSwitcher } from "./language-switcher";
import type { Locale } from "./locale";

const navigation = ["experience", "projects", "stack", "about"] as const;

export function Portfolio({ locale }: { locale: Locale }) {
  const text = copy[locale].header;
  return (
    <>
      <a className="skip-link" href="#main">{text.skip}</a>
      <header className="site-header">
        <div className="site-container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">AB</span>
            <span>{text.name}</span>
          </a>
          <nav aria-label={text.navigation}>
            <ul className="header-nav">
              {navigation.map((section) => (
                <li key={section}><a href={`#${section}`}>{text[section]}</a></li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <LanguageSwitcher locale={locale} label={text.language} />
            <ActionLink href="#contact">{text.contact}</ActionLink>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <Experience locale={locale} />
        <Projects locale={locale} />
        <Toolkit locale={locale} />
        <Approach locale={locale} />
        <Contact locale={locale} />
      </main>
    </>
  );
}
