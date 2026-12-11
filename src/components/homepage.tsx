"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen,
  Crosshair, Globe2, GraduationCap, KeyRound, Link2, MailWarning,
  ScanLine, ShieldCheck, ShieldQuestion, Sparkles,
} from "lucide-react";
import { content } from "../lib/content";
import { academyModules, threatTopics } from "../lib/routes";
import { useLanguage } from "./site-frame";
import { Scanner } from "./scanner";

const benefitIcons = [BookOpen, Crosshair, Sparkles, ShieldCheck];
const threatIcons = [MailWarning, Globe2, Link2, ShieldQuestion];
const lessonIcons = [MailWarning, KeyRound, Link2];

function SectionHeading({ tag, title, description, center = false }: { tag: string; title: string; description?: string; center?: boolean }) {
  return <div className={`section-heading${center ? " centered" : ""}`}>
    <p className="eyebrow"><span />{tag}</p>
    <h2>{title}</h2>
    {description && <p className="section-description">{description}</p>}
  </div>;
}

export function Homepage() {
  const copy = content[useLanguage()];

  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-tag"><ShieldCheck size={16} />{copy.heroTag}</p>
          <h1 id="hero-title">{copy.hero[0]} <span>{copy.hero[1]}</span></h1>
          <p className="hero-description">{copy.heroDescription}</p>
          <div className="hero-actions">
            <Link className="button primary" href="/scanner"><ScanLine size={20} />{copy.check}<ArrowRight size={17} /></Link>
            <Link className="button secondary" href="/academy"><BookOpen size={19} />{copy.learn}</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Image src="/security-shield.webp" alt="" fill preload sizes="(max-width: 767px) 100vw, 650px" />
        </div>
        <a className="hero-below" href="#platform" aria-label={copy.benefitsTag}><ArrowDown size={18} /></a>
      </div>
    </section>

    <section className="section benefits" id="platform">
      <div className="shell">
        <SectionHeading tag={copy.benefitsTag} title={copy.benefitsTitle} center />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.benefits.map(([title, body], index) => {
            const Icon = benefitIcons[index];
            return <article className="benefit-card" key={index}><span className="card-icon"><Icon size={23} /></span><h3>{title}</h3><p>{body}</p></article>;
          })}
        </div>
      </div>
    </section>

    <section className="section threats" id="threats">
      <div className="shell">
        <SectionHeading tag={copy.threatsTag} title={copy.threatsTitle} description={copy.threatsDescription} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.threats.map(({ title, intro }, index) => {
            const Icon = threatIcons[index];
            return <article className="content-card threat-card" key={index} id={`threat-${index + 1}`}>
              <span className="card-icon"><Icon size={24} /></span><h3>{title}</h3><p>{intro}</p>
              <Link className="text-action" href={`/threats#${threatTopics[index]}`}>{copy.details}<ArrowUpRight size={17} /></Link>
            </article>;
          })}
        </div>
      </div>
    </section>

    <section className="section scanner-section" id="scanner">
      <div className="shell scanner-layout">
        <div className="scanner-heading">
          <SectionHeading tag={copy.scannerTag} title={copy.scannerTitle} description={copy.scannerDescription} />
          <div className="scanner-orbit" aria-hidden="true"><RadialScanner /></div>
        </div>
        <Scanner copy={copy} />
      </div>
    </section>

    <section className="section academy" id="academy">
      <div className="shell">
        <SectionHeading tag={copy.academyTag} title={copy.academyTitle} description={copy.academyDescription} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {copy.lessons.map(({ title, intro }, index) => {
            const Icon = lessonIcons[index];
            return <article className="content-card lesson-card" key={index}>
              <div className="lesson-icon"><Icon size={34} /><GraduationCap className="lesson-watermark" size={126} strokeWidth={0.6} /></div>
              <div className="lesson-body"><h3>{title}</h3><p>{intro}</p>
                <Link className="text-action" href={`/academy#${academyModules[index]}`}>{copy.read}<ArrowRight size={17} /></Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>
  </>;
}

function RadialScanner() {
  return <span><ScanLine size={34} strokeWidth={1.5} /></span>;
}
