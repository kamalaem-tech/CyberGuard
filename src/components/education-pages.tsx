"use client";

import Link from "next/link";
import { ArrowDown, ArrowLeft, ChevronDown, Globe2, Info, KeyRound, Link2, MailWarning, ShieldCheck, ShieldQuestion } from "lucide-react";
import { useEffect, useState } from "react";
import { content } from "../lib/content";
import { education } from "../lib/education";
import { academyModules, threatTopics } from "../lib/routes";
import { Scanner } from "./scanner";
import { useLanguage } from "./site-frame";

const threatIcons = [MailWarning, Globe2, Link2, ShieldQuestion];
const moduleIcons = [MailWarning, KeyRound, Link2, Globe2, ShieldQuestion];

function PageIntro({ tag, title, description }: { tag: string; title: string; description: string }) {
  const copy = content[useLanguage()];

  return <div className="internal-hero">
    <div className="shell">
      <Link className="text-action internal-back" href="/"><ArrowLeft size={17} />{copy.nav[0]}</Link>
      <p className="eyebrow"><span />{tag}</p>
      <h1>{title}</h1>
      <p className="section-description">{description}</p>
    </div>
  </div>;
}

export function ThreatsPage() {
  const language = useLanguage();
  const copy = education[language].threats;
  const [fragment, setFragment] = useState("");

  useEffect(() => {
    function syncFragment() { setFragment(window.location.hash); }
    syncFragment();
    window.addEventListener("hashchange", syncFragment);
    return () => window.removeEventListener("hashchange", syncFragment);
  }, []);

  return <>
    <PageIntro tag={content[language].threatsTag} title={copy.title} description={copy.description} />
    <div className="shell internal-body">
      <nav className="topic-navigation" aria-label={copy.jump}>
        {copy.guides.map(({ title }, index) => (
          <a className="button secondary" key={threatTopics[index]} href={`#${threatTopics[index]}`}>{title}<ArrowDown size={16} /></a>
        ))}
      </nav>
      <div className="threat-guides">
        {copy.guides.map((guide, index) => {
          const Icon = threatIcons[index];
          return <article className="content-card education-card threat-guide" key={threatTopics[index]} id={threatTopics[index]} data-current={fragment === `#${threatTopics[index]}` || undefined} tabIndex={-1}>
            <div className="guide-title">
              <span className="card-icon"><Icon size={24} /></span>
              <h2>{guide.title}</h2>
            </div>
            <p className="guide-intro">{guide.explanation}</p>
            <h3>{copy.mechanics}</h3>
            <p>{guide.mechanics}</p>
            <h3>{copy.signs}</h3>
            <ul className="education-list">{guide.signs.map((sign) => <li key={sign}>{sign}</li>)}</ul>
            <div className="education-example">
              <h3>{copy.example}</h3>
              <p>{guide.example}</p>
            </div>
            <h3>{copy.prevention}</h3>
            <p>{guide.prevention}</p>
            <div className="guide-action">
              <ShieldCheck size={19} />
              <div><h3>{copy.safeAction}</h3><p>{guide.safeAction}</p></div>
            </div>
          </article>;
        })}
      </div>
    </div>
  </>;
}

export function ScannerPage() {
  const language = useLanguage();
  const copy = content[language];
  const page = education[language].scanner;

  return <>
    <PageIntro tag={copy.scannerTag} title={page.title} description={page.description} />
    <div className="shell internal-body internal-scan-layout">
      <Scanner copy={copy} guidance={{ title: page.guidance, steps: page.steps }} />
      <aside className="content-card education-card scan-explainer" aria-labelledby="analysis-scope">
        <span className="card-icon"><Info size={23} /></span>
        <h2 id="analysis-scope">{copy.demo}</h2>
        <p>{page.limits}</p>
        <p>{page.privacy}</p>
        <Link className="text-action" href="/threats">{copy.threatsTitle}</Link>
      </aside>
    </div>
  </>;
}

export function AcademyPage() {
  const language = useLanguage();
  const copy = education[language].academy;

  useEffect(() => {
    function openLinkedModule() {
      const moduleId = academyModules.find((id) => window.location.hash === `#${id}`);
      if (!moduleId) return;
      const details = document.getElementById(moduleId);
      if (details instanceof HTMLDetailsElement) details.open = true;
    }

    openLinkedModule();
    window.addEventListener("hashchange", openLinkedModule);
    return () => window.removeEventListener("hashchange", openLinkedModule);
  }, []);

  return <>
    <PageIntro tag={content[language].academyTag} title={copy.title} description={copy.description} />
    <div className="shell internal-body academy-modules">
      {copy.modules.map((lesson, index) => {
        const Icon = moduleIcons[index];
        return <details className="content-card education-card academy-module" id={academyModules[index]} key={academyModules[index]}>
          <summary>
            <span className="card-icon"><Icon size={23} /></span>
            <span className="module-heading">
              <span className="module-title">{lesson.title}</span>
              <span className="module-description">{lesson.description}</span>
            </span>
            <ChevronDown className="module-chevron" size={22} />
          </summary>
          <div className="module-content">
            <h2>{copy.objectives}</h2>
            <ul className="education-list">{lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            <h2>{copy.lesson}</h2>
            {lesson.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="education-example"><h2>{copy.example}</h2><p>{lesson.example}</p></div>
            <h2>{copy.recommendations}</h2>
            <ul className="education-list">{lesson.recommendations.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </details>;
      })}
    </div>
  </>;
}
