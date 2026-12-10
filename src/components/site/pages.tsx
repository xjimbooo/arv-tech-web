import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Network,
  Cpu,
  Globe2,
  Layers3,
  Satellite,
  MapPin,
  Thermometer,
  ShieldCheck,
  Radio,
  FileText,
  BarChart3,
  Package,
  Users,
  Workflow,
  UserRound,
  Mail,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { TradeMap } from "./trade-map";
import { CallToAction, CONTACT_EMAIL, WHATSAPP_URL } from "./shell";
import { PageIntro, Reveal, SectionHeading } from "./sections";
import { createInquiryEmail } from "@/lib/contact";
const pillarIcons = [Layers3, Satellite, Globe2];
const pillarPaths = ["/platform", "/technology", "/ecosystem"] as const;
export function HomePage() {
  const { t } = useLanguage();
  return (
    <main>
      <section className="home-hero grid-texture">
        <div className="hero-map">
          <TradeMap />
        </div>
        <div className="container hero-content">
          <Reveal>
            <span className="eyebrow">
              <i />
              {t.tagline}
            </span>
            <h1>
              {t.heroTitle.map((line, i) => (
                <span key={line} className={i === 2 ? "accent-heading" : ""}>
                  {line}
                </span>
              ))}
            </h1>
            <p>{t.heroText}</p>
            <div className="hero-buttons">
              <Button asChild size="lg">
                <Link to="/partner">
                  {t.partner}
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/platform">
                  {t.explore}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-origin">
              <span className="origin-mark">MY</span>
              {t.based}
            </div>
          </Reveal>
        </div>
        <div className="container hero-bottom">
          <a href="#gaas">
            <ArrowDown size={15} />
            {t.scroll}
          </a>
          <span>
            <i />
            {t.mapLabel}
          </span>
        </div>
      </section>
      <section id="gaas" className="section gaas-section">
        <div className="container">
          <Reveal>
            <SectionHeading label={t.gaasLabel} title={t.gaasTitle} text={t.gaasText} />
          </Reveal>
          <div className="steps-grid">
            {t.steps.map((s, i) => {
              const Icon = [Network, Globe2, ArrowUpRight][i] ?? Network;
              return (
                <Reveal key={s[0]} className="step">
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
                <Reveal key={p[0]}>
                  <Link to={pillarPaths[i] ?? "/platform"} className="pillar-card">
                    <div className="pillar-top">
                      <Icon />
                      <span>0{i + 1}</span>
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
            <div key={s}>
              <strong>[X]</strong>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div className="stats-note">{t.statsNote}</div>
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
function Dashboard() {
  const { t } = useLanguage();
  return (
    <div className="dashboard">
      <aside>
        <strong>
          ARV<span> FREIGHT OS</span>
        </strong>
        {t.dashboardNav.map((n, i) => (
          <span key={n} className={i === 0 ? "selected" : ""}>
            {i === 0 ? <BarChart3 size={16} /> : <Layers3 size={16} />} {n}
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
              <div className="mini-chart" />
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
export function PlatformPage() {
  const { t } = useLanguage();
  const icons = [Package, MapPin, FileText, Users, BarChart3];
  return (
    <main>
      <PageIntro
        label={t.platformLabel}
        title={t.platformTitle}
        intro={t.platformIntro}
        text={t.platformText}
      />
      <section className="container dashboard-section">
        <Reveal>
          <Dashboard />
        </Reveal>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading label={t.modulesLabel} title={t.modulesTitle} />
          <div className="module-grid">
            {t.modules.map((m, i) => {
              const Icon = icons[i] ?? Package;
              return (
                <Reveal className="info-card" key={m[0]}>
                  <Icon />
                  <h3>{m[0]}</h3>
                  <p>{m[1]}</p>
                  <small>{t.editable}</small>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <SectionHeading title={t.how} />
          <div className="steps-grid">
            {t.platformSteps.map((s, i) => (
              <div className="step" key={s[0]}>
                <span className="step-number">0{i + 1}</span>
                <h3>{s[0]}</h3>
                <p>{s[1]}</p>
              </div>
            ))}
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
        <div className="container tech-grid">
          <Reveal className="tech-diagram">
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
              <span>ARV Freight OS</span>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">01 / IoT</span>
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
      </section>
      <section className="section alternate-band">
        <div className="container tech-grid">
          <Reveal>
            <span className="eyebrow">02 / sm4rtSeal</span>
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
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title={t.visionTitle} text={t.visionText} />
          <div className="flow-diagram">
            {t.diagram.map((d, i) => {
              const Icon = [Package, Radio, Cpu, BarChart3][i] ?? Cpu;
              return (
                <div key={d}>
                  <Icon />
                  <h3>{d}</h3>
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
              <Reveal key={r[0]} className="info-card">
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
          <div className="two-columns">
            {t.models.map((m) => (
              <div className="model-block" key={m[0]}>
                <Users />
                <h3>{m[0]}</h3>
                <p>{m[1]}</p>
              </div>
            ))}
          </div>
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
      <section className="section alternate-band">
        <div className="container two-columns">
          <Reveal className="mission-block">
            <span className="eyebrow">01 / ARV TECH</span>
            <h2>{t.mission}</h2>
            <p>{t.missionText}</p>
          </Reveal>
          <Reveal className="mission-block">
            <span className="eyebrow">02 / ARV TECH</span>
            <h2>{t.vision}</h2>
            <p>{t.visionAbout}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading title={t.valuesTitle} />
          <div className="steps-grid">
            {t.values.map((v, i) => {
              const Icon = [Network, Layers3, Users][i] ?? Users;
              return (
                <Reveal className="step" key={v[0]}>
                  <Icon />
                  <h3>{v[0]}</h3>
                  <p>{v[1]}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section alternate-band">
        <div className="container">
          <SectionHeading title={t.leadership} text={t.leadershipText} />
          <div className="leader-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="leader-card">
                <div className="leader-photo">
                  <UserRound size={54} />
                  <span>{t.photo}</span>
                </div>
                <h3>{t.leaderName}</h3>
                <p>{t.leaderRole}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container relationship">
          <Workflow />
          <div>
            <h2>{t.relationshipTitle}</h2>
            <p>{t.relationshipText}</p>
            <a
              className="card-link"
              href="https://www.arvfreight.com"
              target="_blank"
              rel="noreferrer"
            >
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
              const Icon = [Cpu, Globe2, Package, BarChart3][i] ?? Users;
              return (
                <Reveal key={p[0]} className="partner-type">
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
          <form className="inquiry-form" onSubmit={submit}>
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
