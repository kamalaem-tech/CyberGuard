"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, MapPin, Menu, Moon, Phone, ScanLine, ShieldCheck, Sun, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { content, type Copy, type Language } from "../lib/content";
import { getPageMetadata } from "../lib/education";
import { routes, threatTopics } from "../lib/routes";
import { themeStorageKey, type Theme } from "../lib/theme";

const LocaleContext = createContext<Language>("az");

export function useLanguage() {
  return useContext(LocaleContext);
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("az");
  const [theme, setTheme] = useState<Theme>("dark");
  const pathname = usePathname();
  const copy = content[language];
  const metadata = routes.some((route) => route === pathname) ? getPageMetadata(pathname, language) : undefined;

  useEffect(() => {
    if (document.documentElement.dataset.theme === "light") setTheme("light");
    try {
      if (window.localStorage.getItem("cyberguard-language") === "en") setLanguage("en");
    } catch {
      // A restricted browser can still switch languages for the current visit.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    try {
      window.localStorage.setItem("cyberguard-language", next);
    } catch {
      // The current selection is already held in the shared layout.
    }
  }

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    setTheme(next);
    try {
      window.localStorage.setItem(themeStorageKey, next);
    } catch {
      // The selected palette still applies for the current visit.
    }
  }

  return <LocaleContext.Provider value={language}>
    {metadata && <>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
    </>}
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <div id="home" />
    <Header key={pathname} copy={copy} language={language} setLanguage={changeLanguage} theme={theme} toggleTheme={toggleTheme} />
    <main id="main-content">{children}</main>
    <Footer copy={copy} />
  </LocaleContext.Provider>;
}

function Logo({ onClick }: { onClick?: () => void }) {
  return <Link className="logo" href="/" onClick={onClick}><span className="logo-mark"><ShieldCheck size={23} strokeWidth={2.1} /></span><span>Cyber<span className="logo-accent">Guard</span></span></Link>;
}

function LanguagePicker({ language, onChange, label }: { language: Language; onChange: (value: Language) => void; label: string }) {
  return <div className="language-picker" role="group" aria-label={label}>
    {(["az", "en"] as const).map((item) => <button key={item} type="button" lang={item} aria-pressed={item === language} onClick={() => onChange(item)}>{item.toUpperCase()}</button>)}
  </div>;
}

function Header({ copy, language, setLanguage, theme, toggleTheme }: {
  copy: Copy;
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const themeLabel = theme === "dark" ? copy.switchToLight : copy.switchToDark;

  const links = copy.nav.map((name, index) => (
    <Link key={routes[index]} href={routes[index]} aria-current={pathname === routes[index] ? "page" : undefined} onClick={() => setMenuOpen(false)}>{name}</Link>
  ));

  return <header className="header" onKeyDown={(event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      toggle.current?.focus();
    }
  }}>
    <div className="shell header-inner">
      <Logo onClick={() => setMenuOpen(false)} />
      <nav className="desktop-nav" aria-label={copy.navigation}>{links}</nav>
      <div className="header-controls">
        <LanguagePicker language={language} label={copy.language} onChange={setLanguage} />
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
          <Sun className="theme-sun" size={20} aria-hidden="true" />
          <Moon className="theme-moon" size={20} aria-hidden="true" />
        </button>
        <Link className="button primary header-cta" href="/scanner"><ScanLine size={17} />{copy.check}</Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? copy.closeMenu : copy.menu} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    <nav className="mobile-nav shell" id="mobile-navigation" aria-label={copy.navigation} hidden={!menuOpen}>
      {links}
      <Link className="button primary" href="/scanner" onClick={() => setMenuOpen(false)}><ScanLine size={17} />{copy.check}</Link>
    </nav>
  </header>;
}

function Footer({ copy }: { copy: Copy }) {
  const pathname = usePathname();

  return <footer className="footer">
    <div className="shell">
      <div className="footer-grid">
        <div className="footer-brand"><Logo /><p>{copy.footerDescription}</p></div>
        <div><h2>{copy.quick}</h2><ul>{copy.nav.map((name, index) => <li key={routes[index]}><Link href={routes[index]}>{name}</Link></li>)}</ul></div>
        <div><h2>{copy.footerThreats}</h2><ul>{copy.threats.map((item, index) => <li key={threatTopics[index]}>{pathname === "/threats"
          ? <a href={`/threats#${threatTopics[index]}`}>{item.title}</a>
          : <Link href={`/threats#${threatTopics[index]}`}>{item.title}</Link>}</li>)}</ul></div>
        <div className="footer-contact">
          <h2>{copy.contact}</h2>
          <p className="contact-demo">{copy.demoPhone}</p>
          <address>
            <span><Phone size={15} aria-label={copy.phone} />+994 XX XXX XX XX</span>
            <span><MapPin size={15} aria-label={copy.address} /><bdi lang="az">Bakı, Azərbaycan</bdi></span>
            <span><Mail size={15} aria-label={copy.email} />contact@cyberguard.example</span>
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getUTCFullYear()} CyberGuard. <span lang="az">Bütün hüquqlar qorunur.</span></p>
        <a href="#home">{copy.back}<ArrowUp size={16} /></a>
      </div>
    </div>
  </footer>;
}

