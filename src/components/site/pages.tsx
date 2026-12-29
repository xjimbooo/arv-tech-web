import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Anchor,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Bot,
  BrainCircuit,
  Calculator,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Construction,
  Contact,
  Cpu,
  DatabaseBackup,
  Factory,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe2,
  Handshake,
  House,
  KeyRound,
  Landmark,
  Layers3,
  Lock,
  Mail,
  MapPinned,
  MessageCircle,
  MessagesSquare,
  Network,
  Package,
  Plane,
  Radio,
  Receipt,
  Satellite,
  ScrollText,
  Share2,
  ShieldCheck,
  Ship,
  Sparkles,
  Store,
  Thermometer,
  Truck,
  Unplug,
  Users,
  Warehouse,
  Workflow,
  X,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { TradeMap } from "./trade-map";
import { CallToAction, CONTACT_EMAIL, WHATSAPP_URL } from "./shell";
import { PageIntro, Reveal, SectionHeading } from "./sections";
import { d } from "@/lib/motion";
import { CountUp, Marquee, ScrambleText } from "./effects";
import { createInquiryEmail } from "@/lib/contact";

const pillarIcons = [Cpu, Ship, Boxes];
const pillarPaths = ["/technology", "/solutions", "/solutions"] as const;
const serviceIcons = [
  Ship,
  Plane,
  ArrowLeftRight,
  FileCheck2,
  Truck,
  Warehouse,
  Share2,
  Construction,
  House,
  Globe2,
];
const chainIcons = [Factory, Ship, Anchor, Warehouse, Truck, Store];
const moduleIcons = [Workflow, FileCheck2, Landmark, Calculator, MessagesSquare, BarChart3];
const suiteIcons = [
  FileText,
  Receipt,
  CalendarCheck,
  MapPinned,
  Calculator,
  Warehouse,
  Contact,
  BarChart3,
];
const workflowIcons = [
  FileText,
  CalendarCheck,
  FileCheck2,
  Landmark,
  Ship,
  Truck,
  Receipt,
  BarChart3,
];
const securityIcons = [KeyRound, Lock, ScrollText, DatabaseBackup, Fingerprint];
const ARV_FREIGHT_URL = "https://arvfreight.com";
const QUOTE_URL = "https://inquiry.arvfreight.com";
const trackIcons = [Globe2, Handshake, Users, Boxes];
const suiteLinkIcons = [Users, Boxes, Handshake];
const newsIcons = [Globe2, FileText, FileCheck2, Boxes, Handshake, KeyRound];
const toolIcons = [Sparkles, ShieldCheck, FileText];
const partnerGroupIcons = [Truck, Cpu, Globe2, Landmark];
const commitmentIcons = [ShieldCheck, FileCheck2, ShieldCheck, BrainCircuit, Globe2];
const team = [
  { name: "Zyta Sahid", photo: "/team/zyta-sahid.jpg" },
  { name: "Hazim Hasbullah", photo: "/team/hazim-hasbullah.jpg" },
  { name: "Syed Putra", photo: "/team/syed-putra.jpg" },
  { name: "Noor Adzlin", photo: "/team/noor-adzlin.jpg" },
];

type LinkCard = { date?: string; title: string; text: string; cta: string; href: string };

function LinkCards({ items, icons }: { items: LinkCard[]; icons: LucideIcon[] }) {
  return (
    <div className="news-grid">
      {items.map((n, i) => {
        const Icon = icons[i] ?? Cpu;
        return (
          <Reveal className="news-card spotlight" key={n.title} delay={(i % 3) * 0.1}>
            <div className="news-top">
              <span className="service-icon">
                <Icon size={20} />
              </span>
              {n.date && <span className="news-date">{n.date}</span>}
            </div>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
            {n.href && (
              <a className="card-link" href={n.href} target="_blank" rel="noreferrer">
                {n.cta}
                <ArrowUpRight size={17} />
              </a>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}

function Awards() {
  const { t } = useLanguage();
  return (
    <section className="section awards-section">
      <div className="container">
        <Reveal>
          <SectionHeading label={t.awardsLabel} title={t.awardsTitle} />
        </Reveal>
        <div className="awards-grid">
          {t.awards.map((a, i) => (
            <Reveal className="award-card spotlight" key={a[1]} delay={i * 0.12}>
              <Trophy aria-hidden />
              <div>
                <strong>{a[0]}</strong>
                <h3>{a[1]}</h3>
                <p>{a[2]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const { t } = useLanguage();
  return (
    <main>
      <section className="home-hero grid-texture animated-grid">
        <div className="hero-aurora" aria-hidden />
        <div className="hero-map">
          <TradeMap />
          <div className="map-scan" aria-hidden />
          <div className="hud" aria-hidden>
            {t.hud.map((line, i) => (
              <span key={line} className={`hud-chip hud-chip-${i}`} style={d(900 + i * 220)}>
                <i />
                {line}
              </span>
            ))}
          </div>
        </div>
        <div className="container hero-content">
          <div>
            <span className="eyebrow enter" style={d(0)}>
              <i />
              <ScrambleText text={t.tagline} />
            </span>
            <h1>
              {t.heroTitle.map((line, i) => (
                <span key={line} className="line-mask">
                  <span
                    className={`line-rise ${i === 2 ? "accent-heading" : ""}`}
                    style={d(120 + i * 130)}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="enter" style={d(560)}>
              {t.heroText}
            </p>
            <div className="hero-buttons enter" style={d(680)}>
              <Button asChild size="lg">
                <Link to="/partner">
                  {t.partner}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/solutions">
                  {t.explore}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-origin enter" style={d(800)}>
              <span className="origin-mark">MY</span>
              {t.based}
            </div>
          </div>
        </div>
        <div className="container hero-bottom">
          <a href="#gaas">
            <ArrowDown size={15} className="bob" />
            {t.scroll}
          </a>
          <span>
            <i />
            {t.mapLabel}
          </span>
        </div>
      </section>
      <Marquee
        items={[
          ...t.services.map((s) => s[0] ?? ""),
          ...t.tracks.map((s) => s[1] ?? ""),
          ...t.regions.map((r) => r[0] ?? ""),
        ]}
      />
      <section id="gaas" className="section gaas-section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.gaasLabel} title={t.gaasTitle} text={t.gaasText} />
          </Reveal>
          <div className="steps-grid">
            {t.steps.map((s, i) => {
              const Icon = [Unplug, Cpu, Network][i] ?? Network;
              return (
                <Reveal key={s[0]} className="step" delay={i * 0.12}>
                  <div className="step-top">
                    <span className="step-icon">
                      <Icon />
                    </span>
                    <span className="step-number">0{i + 1}</span>
                    {i < 2 && <ArrowRight className="step-arrow" />}
                  </div>
                  <h3>{s[0]}</h3>
                  <p>{s[1]}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section pillars-section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.pillarsLabel} title={t.pillarsTitle} text={t.pillarsText} />
          </Reveal>
          <div className="pillar-grid">
            {t.pillars.map((p, i) => {
              const Icon = pillarIcons[i] ?? Layers3;
              return (
                <Reveal key={p[0]} delay={i * 0.12}>
                  <Link to={pillarPaths[i] ?? "/solutions"} className="pillar-card spotlight">
                    <div className="pillar-top">
                      <Icon />
                      <span>LAYER 0{i + 1}</span>
                    </div>
                    <div className={`pillar-visual pillar-visual-${i}`}>
                      <Icon />
                      <span />
                      <span />
                      <span />
                    </div>
                    <h3>{p[0]}</h3>
                    <p>{p[1]}</p>
                    <span className="card-link">
                      {p[2]}
                      <ArrowUpRight size={17} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="stats-band">
        <div className="container stats-grid">
          {t.stats.map((s) => (
            <div key={s[1]}>
              <strong>
                <CountUp value={Number(s[0])} />
              </strong>
              <span>{s[1]}</span>
            </div>
          ))}
        </div>
      </section>
      <Awards />
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.newsLabel} title={t.newsTitle} text={t.newsText} />
          </Reveal>
          <LinkCards
            items={t.news.map(([date = "", title = "", text = "", cta = "", href = ""]) => ({
              date,
              title,
              text,
              cta,
              href,
            }))}
            icons={newsIcons}
          />
        </div>
      </section>
      <section className="section engagement-section">
        <div className="container">
          <SectionHeading title={t.engagement} text={t.engagementText} />
          <div className="logo-strip">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i}>
                <Network size={21} />
                <span>{t.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function SupplyChain() {
  const { t } = useLanguage();
  return (
    <Reveal className="chain">
      <div className="chain-layer">
        <span>{t.chainLayer}</span>
      </div>
      <div className="chain-track">
        <div className="chain-line" aria-hidden>
          <i />
        </div>
        {t.chainStages.map((s, i) => {
          const Icon = chainIcons[i] ?? Package;
          return (
            <div className="chain-stage" key={s} style={d(i * 400)}>
              <span className="chain-node">
                <Icon />
              </span>
              <strong>{s}</strong>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}

export function SolutionsPage() {
  const { t } = useLanguage();
  return (
    <main>
      <PageIntro
        label={t.solutionsLabel}
        title={t.solutionsTitle}
        intro={t.solutionsIntro}
        text={t.solutionsText}
      />
      <section className="section">
        <div className="container services-layout">
          <div>
            <Reveal>
              <SectionHeading label={t.servicesLabel} title={t.servicesTitle} />
            </Reveal>
            <div className="service-grid">
              {t.services.map((s, i) => {
                const Icon = serviceIcons[i] ?? Package;
                return (
                  <Reveal key={s[0]} className="service-tile spotlight" delay={(i % 4) * 0.06}>
                    <span className="service-icon">
                      <Icon />
                    </span>
                    <div>
                      <h3>{s[0]}</h3>
                      <span>{s[1]}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
          <Reveal className="model-card" delay={0.15}>
            <span className="eyebrow">
              <i />
              {t.modelLabel}
            </span>
            <h3>{t.modelHeading}</h3>
            <p>{t.modelText}</p>
            <p className="model-note">{t.modelNote}</p>
            <Button asChild className="quote-button">
              <a href={QUOTE_URL} target="_blank" rel="noreferrer">
                {t.quoteCta} <ArrowUpRight size={17} />
              </a>
            </Button>
          </Reveal>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.chainLabel} title={t.chainTitle} text={t.chainText} />
          </Reveal>
          <SupplyChain />
          <div className="capability-list">
            {t.chainCapabilities.map((c, i) => (
              <Reveal key={c} delay={i * 0.05}>
                <CheckCircle2 size={16} />
                <span>{c}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

function Dashboard() {
  const { t } = useLanguage();
  return (
    <div className="dashboard spotlight">
      <aside>
        <strong>
          ARV<span> FREIGHT</span>
        </strong>
        {t.dashboardNav.map((n, i) => (
          <span key={n} className={i === 0 ? "selected" : ""}>
            {i === 0 ? (
              <BarChart3 size={16} />
            ) : i === 3 ? (
              <BrainCircuit size={16} />
            ) : (
              <Layers3 size={16} />
            )}{" "}
            {n}
          </span>
        ))}
      </aside>
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h3>{t.dashboardTitle}</h3>
          <span className="badge">{t.dashboardBadge}</span>
        </div>
        <div className="dashboard-stats">
          {t.dashboardStats.map((n) => (
            <div key={n}>
              <span>{n}</span>
              <strong>—</strong>
              <svg className="mini-chart" viewBox="0 0 70 30" aria-hidden>
                <polyline pathLength={1} points="0,26 10,22 20,24 30,15 40,18 50,9 60,12 70,3" />
              </svg>
            </div>
          ))}
        </div>
        <div className="dashboard-table">
          <table>
            <thead>
              <tr>
                {t.dashboardTable.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.dashboardRows.map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) => (
                    <td key={v}>{i === 2 ? <span className="status-tag">{v}</span> : v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="dashboard-note">{t.dashboardNote}</p>
      </div>
    </div>
  );
}

function AgentHub() {
  const { t } = useLanguage();
  return (
    <Reveal className="agent-hub" delay={0.1}>
      <div className="agent-orbit" aria-hidden />
      <div className="agent-core">
        <BrainCircuit />
        <strong>{t.platformSteps[2]?.[0]}</strong>
      </div>
      {t.modules.map((m, i) => {
        const Icon = moduleIcons[i] ?? Cpu;
        return (
          <span
            key={m[0]}
            className="agent-node"
            style={{ ...d(i * 300), "--a": `${i * 60 - 90}deg` } as CSSProperties}
            title={m[0]}
          >
            <Icon />
          </span>
        );
      })}
    </Reveal>
  );
}

function PlayInView({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={`${className} play-gate${inView ? " is-playing" : ""}`}>
      {children}
    </div>
  );
}

function LunaChat() {
  const { t } = useLanguage();
  return (
    <Reveal delay={0.1}>
      <PlayInView className="luna-chat spotlight">
        <div className="luna-head">
          <span className="luna-avatar">
            <Sparkles size={18} />
          </span>
          <div>
            <strong>Luna AI</strong>
            <small>{t.lunaStatus}</small>
          </div>
        </div>
        <p className="luna-bubble luna-user" style={d(300)}>
          {t.lunaChat[0]}
        </p>
        <div className="luna-typing" style={d(900)} aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <p className="luna-bubble luna-bot" style={d(1900)}>
          {t.lunaChat[1]}
        </p>
        <small className="luna-note">{t.lunaNote}</small>
      </PlayInView>
    </Reveal>
  );
}

export function PlatformPage() {
  const { t } = useLanguage();
  return (
    <main>
      <PageIntro
        label={t.platformLabel}
        title={t.platformTitle}
        intro={t.platformIntro}
        text={t.platformText}
      />
      <section className="container dashboard-section">
        <div className="platform-actions">
          <Button asChild size="lg">
            <a href={ARV_FREIGHT_URL} target="_blank" rel="noreferrer">
              {t.platformLinks[0]} <ArrowUpRight size={17} />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/partner">
              {t.platformLinks[1]} <ArrowRight size={17} />
            </Link>
          </Button>
          <ul className="platform-perks">
            {t.platformPerks.map((p) => (
              <li key={p}>
                <CheckCircle2 size={14} /> {p}
              </li>
            ))}
          </ul>
        </div>
        <Reveal>
          <Dashboard />
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label={t.switchLabel} title={t.switchTitle} text={t.switchText} />
          <div className="compare">
            <Reveal className="compare-card compare-before">
              <span className="eyebrow">{t.beforeLabel}</span>
              <ul>
                {t.before.map((b) => (
                  <li key={b[0]}>
                    <X size={15} />
                    <div>
                      <strong>{b[0]}</strong>
                      <span>{b[1]}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="compare-arrow" aria-hidden>
              <ArrowRight />
            </div>
            <Reveal className="compare-card compare-after spotlight" delay={0.15}>
              <span className="eyebrow">{t.afterLabel}</span>
              <PlayInView className="after-list">
                <ul>
                  {t.after.map((a, i) => (
                    <li key={a} style={d(i * 120)}>
                      <Check size={15} />
                      <strong>{a}</strong>
                    </li>
                  ))}
                </ul>
              </PlayInView>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alternate-band">
        <div className="container">
          <SectionHeading label={t.suiteLabel} title={t.suiteTitle} text={t.suiteText} />
          <div className="suite-grid">
            {t.suite.map((m, i) => {
              const Icon = suiteIcons[i] ?? Package;
              return (
                <Reveal className="suite-card spotlight" key={m[0]} delay={(i % 4) * 0.08}>
                  <span className="service-icon">
                    <Icon size={20} />
                  </span>
                  <h3>{m[0]}</h3>
                  <p>{m[1]}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="luna-layout">
            <div>
              <SectionHeading label={t.lunaLabel} title={t.lunaTitle} text={t.lunaText} />
              <ul className="mission-list">
                {t.lunaPoints.map((p) => (
                  <li key={p}>
                    <ChevronRight size={15} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <LunaChat />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label={t.modulesLabel} title={t.modulesTitle} text={t.modulesText} />
          <div className="module-grid">
            {t.modules.map((m, i) => {
              const Icon = moduleIcons[i] ?? Bot;
              return (
                <Reveal className="info-card agent-card spotlight" key={m[0]} delay={(i % 3) * 0.1}>
                  <span className="agent-status">
                    <i /> {t.agentStatus}
                  </span>
                  <Icon />
                  <h3>{m[0]}</h3>
                  <p>{m[1]}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="capabilities">
            <span className="eyebrow">{t.capabilitiesLabel}</span>
            <div className="tags">
              {t.capabilities.map((c) => (
                <span key={c}>
                  <Sparkles size={12} /> {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section alternate-band">
        <div className="container hub-layout">
          <div>
            <SectionHeading title={t.how} />
            <div className="hub-steps">
              {t.platformSteps.map((s, i) => (
                <Reveal className="step" key={s[0]} delay={i * 0.12}>
                  <span className="step-number">0{i + 1}</span>
                  <h3>{s[0]}</h3>
                  <p>{s[1]}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <AgentHub />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label={t.workflowLabel} title={t.workflowTitle} text={t.workflowText} />
          <div className="chain chain-eight">
            <div className="chain-track">
              <div className="chain-line" aria-hidden>
                <i />
              </div>
              {t.workflowStages.map((s, i) => {
                const Icon = workflowIcons[i] ?? Package;
                return (
                  <div className="chain-stage" key={s} style={d(i * 300)}>
                    <span className="chain-node" style={d(i * 600)}>
                      <Icon />
                    </span>
                    <small className="stage-step">0{i + 1}</small>
                    <strong>{s}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section tools-section">
        <div className="container">
          <SectionHeading label={t.toolsLabel} title={t.toolsTitle} text={t.toolsText} />
          <LinkCards
            items={t.tools.map(([title = "", text = "", cta = "", href = ""]) => ({
              title,
              text,
              cta,
              href,
            }))}
            icons={toolIcons}
          />
          <p className="fine-print">{t.toolsNote}</p>
        </div>
      </section>

      <section className="section alternate-band">
        <div className="container audience-layout">
          <div>
            <SectionHeading label={t.audienceLabel} title={t.audienceTitle} text={t.audienceText} />
            <div className="audience-list">
              {t.audiences.map((a, i) => (
                <Reveal className="audience-chip" key={a} delay={i * 0.06}>
                  <span>0{i + 1}</span>
                  {a}
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading label={t.securityLabel} title={t.securityTitle} />
            <div className="security-list">
              {t.security.map((s, i) => {
                const Icon = securityIcons[i] ?? ShieldCheck;
                return (
                  <Reveal className="security-row spotlight" key={s[0]} delay={i * 0.08}>
                    <Icon size={20} />
                    <div>
                      <strong>{s[0]}</strong>
                      <span>{s[1]}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function TechnologyPage() {
  const { t } = useLanguage();
  return (
    <main>
      <PageIntro label={t.techLabel} title={t.techTitle} intro={t.techIntro} text={t.techText} />
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.tracksLabel} title={t.tracksTitle} />
          </Reveal>
          <div className="tags focus-tags">
            {t.techFocus.map((tag) => (
              <span key={tag}>
                <Cpu size={14} />
                {tag}
              </span>
            ))}
          </div>
          <div className="track-grid">
            {t.tracks.map((tr, i) => {
              const Icon = trackIcons[i] ?? Cpu;
              return (
                <Reveal
                  key={tr[1]}
                  className={`track-card spotlight ${i === 0 ? "track-primary" : ""}`}
                  delay={i * 0.1}
                >
                  <span className="eyebrow">{tr[0]}</span>
                  <h3>
                    <Icon />
                    {tr[1]}
                  </h3>
                  <p>{tr[2]}</p>
                  <span className="track-badge">{tr[3]}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section signin-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              label={t.suiteLinkLabel}
              title={t.suiteLinkTitle}
              text={t.suiteLinkText}
            />
          </Reveal>
          <div className="chain chain-three">
            <div className="chain-track">
              <div className="chain-line" aria-hidden>
                <i />
              </div>
              {t.suiteLink.map((s, i) => {
                const Icon = suiteLinkIcons[i] ?? Cpu;
                return (
                  <div className="chain-stage" key={s[0]}>
                    <span className="chain-node" style={d(i * 1600)}>
                      <Icon />
                    </span>
                    <strong>{s[0]}</strong>
                    <small>{s[1]}</small>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.rndLabel} title={t.rndTitle} text={t.rndText} />
          </Reveal>
          <div className="tech-grid">
            <Reveal className="tech-diagram spotlight">
              <div className="satellite-node">
                <Satellite size={40} />
                <span>GPS / IoT</span>
              </div>
              <div className="signal-line" />
              <div className="cargo-node">
                <Package size={66} />
                <span className="temperature">
                  <Thermometer size={17} /> {t.iotTags[1]}
                </span>
              </div>
              <div className="signal-line" />
              <div className="platform-node">
                <Cpu size={32} />
                <span>ARV Freight</span>
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">R&amp;D / IoT</span>
              <h2>{t.iotTitle}</h2>
              <p>{t.iotText}</p>
              <div className="tags">
                {t.iotTags.map((tag) => (
                  <span key={tag}>
                    <CheckCircle2 size={14} />
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="tech-grid rnd-gap">
            <Reveal>
              <span className="eyebrow">R&amp;D / sm4rtSeal</span>
              <h2>
                {t.sealTitle} <span className="badge violet-badge">{t.rnd}</span>
              </h2>
              <p>{t.sealText}</p>
            </Reveal>
            <Reveal className="seal-diagram">
              <div className="seal-ring">
                <ShieldCheck size={68} />
                <Radio size={25} />
              </div>
              <span className="badge violet-badge">{t.rnd}</span>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title={t.visionTitle} text={t.visionText} />
          <div className="flow-diagram">
            {t.diagram.map((item, i) => {
              const Icon = [Package, Radio, Cpu, BarChart3][i] ?? Cpu;
              return (
                <div key={item}>
                  <Icon />
                  <h3>{item}</h3>
                  {i < 3 && <ChevronRight className="flow-arrow" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function EcosystemPage() {
  const { t } = useLanguage();
  return (
    <main>
      <PageIntro label={t.ecoLabel} title={t.ecoTitle} intro={t.ecoIntro} text={t.ecoText} />
      <section className="container ecosystem-map">
        <TradeMap interactive />
      </section>
      <section className="section">
        <div className="container">
          <div className="region-grid">
            {t.regions.map((r, i) => (
              <Reveal key={r[0]} className="info-card spotlight" delay={i * 0.1}>
                <Globe2 />
                <span className="eyebrow">0{i + 1}</span>
                <h3>{r[0]}</h3>
                <span className={`badge ${i === 3 ? "violet-badge" : ""}`}>{r[1]}</span>
                <p>{r[2]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <SectionHeading title={t.modelTitle} />
          <div className="partner-groups">
            {t.models.map((m, i) => {
              const Icon = partnerGroupIcons[i] ?? Users;
              return (
                <Reveal className="model-block spotlight" key={m[0]} delay={(i % 2) * 0.1}>
                  <Icon />
                  <h3>{m[0]}</h3>
                  <p>{m[1]}</p>
                </Reveal>
              );
            })}
          </div>
          <p className="fine-print">{t.partnershipNote}</p>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function AboutPage() {
  const { t } = useLanguage();
  return (
    <main>
      <PageIntro
        label={t.aboutLabel}
        title={t.aboutTitle}
        intro={t.aboutIntro}
        text={t.aboutText}
      />
      <section className="container facts-section">
        <Reveal className="facts spotlight">
          <span className="eyebrow">
            <i />
            {t.factsLabel}
          </span>
          <dl>
            {t.facts.map((f) => (
              <div key={f[0]}>
                <dt>{f[0]}</dt>
                <dd>{f[1]}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
      <Awards />
      <section className="section alternate-band">
        <div className="container two-columns">
          <Reveal className="mission-block">
            <span className="eyebrow">01 / ARV TECH</span>
            <h2>{t.vision}</h2>
            <p>{t.visionAbout}</p>
          </Reveal>
          <Reveal className="mission-block" delay={0.1}>
            <span className="eyebrow">02 / ARV TECH</span>
            <h2>{t.mission}</h2>
            <ul className="mission-list">
              {t.missionPoints.map((m) => (
                <li key={m}>
                  <ChevronRight size={16} />
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.valuesLabel} title={t.valuesTitle} />
          </Reveal>
          <div className="values-chain">
            <div className="values-line" aria-hidden>
              <i />
            </div>
            {t.values.map((v, i) => (
              <Reveal key={v} className="value-node" delay={i * 0.1}>
                <span>0{i + 1}</span>
                <strong>{v}</strong>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <SectionHeading title={t.commitmentTitle} />
          <div className="commit-grid">
            {t.commitments.map((c, i) => {
              const Icon = commitmentIcons[i] ?? ShieldCheck;
              return (
                <Reveal key={c[0]} className="info-card spotlight" delay={i * 0.08}>
                  <Icon />
                  <span className="eyebrow">0{i + 1}</span>
                  <h3>{c[0]}</h3>
                  <p>{c[1]}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title={t.leadership} text={t.leadershipText} />
          <div className="leader-grid">
            {team.map((m, i) => (
              <Reveal key={m.name} className="leader-card" delay={i * 0.1}>
                <div className="leader-photo">
                  <img src={m.photo} alt={m.name} loading="lazy" width={448} height={576} />
                </div>
                <h3>{m.name}</h3>
                <p>{t.leaderRoles[i]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container relationship">
          <Workflow />
          <div>
            <h2>{t.relationshipTitle}</h2>
            <p>{t.relationshipText}</p>
            <a className="card-link" href={ARV_FREIGHT_URL} target="_blank" rel="noreferrer">
              {t.sisterLink}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <CallToAction />
    </main>
  );
}

export function PartnerPage() {
  const { t } = useLanguage();
  const [ready, setReady] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = ["name", "company", "country", "email", "phone", "type", "message"]
      .map((k, i) => `${t.fields[i]}: ${String(data.get(k) ?? "")}`)
      .join("\n\n");
    window.location.href = createInquiryEmail(String(data.get("company") ?? ""), body);
    setReady(true);
  }
  return (
    <main>
      <PageIntro
        label={t.partnerLabel}
        title={t.partnerTitle}
        intro={t.partnerIntro}
        text={t.partnerText}
      />
      <section className="section">
        <div className="container partner-layout">
          <div className="partner-types">
            {t.partnerTypes.map((p, i) => {
              const Icon = partnerGroupIcons[i] ?? Users;
              return (
                <Reveal key={p[0]} className="partner-type" delay={i * 0.08}>
                  <Icon />
                  <div>
                    <h3>{p[0]}</h3>
                    <p>{p[1]}</p>
                  </div>
                </Reveal>
              );
            })}
            <div className="direct-contact">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail size={17} />
                {CONTACT_EMAIL}
              </a>
              <Button asChild variant="outline">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  {t.whatsapp}
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
          <form className="inquiry-form spotlight" onSubmit={submit}>
            <h2>{t.formTitle}</h2>
            <p>{t.formText}</p>
            <div className="form-grid">
              {["name", "company", "country", "email", "phone"].map((key, i) => (
                <label key={key}>
                  {t.fields[i]}
                  <input
                    name={key}
                    type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                    required={key !== "phone"}
                    autoComplete={
                      key === "name"
                        ? "name"
                        : key === "company"
                          ? "organization"
                          : key === "country"
                            ? "country-name"
                            : key === "email"
                              ? "email"
                              : "tel"
                    }
                  />
                </label>
              ))}
              <label>
                {t.fields[5]}
                <select name="type" required defaultValue="">
                  <option value="" disabled>
                    {t.choose}
                  </option>
                  {t.partnerTypes.map((p) => (
                    <option key={p[0]}>{p[0]}</option>
                  ))}
                </select>
              </label>
              <label className="full-width">
                {t.fields[6]}
                <textarea name="message" rows={5} required placeholder={t.messagePlaceholder} />
              </label>
            </div>
            <Button size="lg" type="submit">
              {t.submit}
              <ArrowUpRight />
            </Button>
            <small>{t.formNote}</small>
            {ready && (
              <p role="status" className="form-success">
                <CheckCircle2 size={18} />
                {t.draftReady}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
