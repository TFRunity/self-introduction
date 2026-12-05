import { ActionLink } from "@/components/ui/action-link";
import { Approach } from "@/features/approach/view";
import { Contact } from "@/features/contact/view";
import { Experience } from "@/features/experience/view";
import { Hero } from "@/features/hero/view";
import { Projects } from "@/features/projects/view";
import { Toolkit } from "@/features/toolkit/view";

const navigation = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
];

export function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">AB</span>
            <span>Alexey Babanov</span>
          </a>
          <nav aria-label="Main navigation">
            <ul className="header-nav">
              {navigation.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <ActionLink href="#contact">Get in touch</ActionLink>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <Toolkit />
        <Approach />
        <Contact />
      </main>
    </>
  );
}
