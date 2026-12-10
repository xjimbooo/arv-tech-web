import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X, MessageCircle, Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
export const paths = [
  "/",
  "/solutions",
  "/platform",
  "/technology",
  "/ecosystem",
  "/about",
] as const;
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact";
export { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="ARV Tech home">
      <span className="brand-symbol">
        <i />
        <i />
        <i />
      </span>
      <span>
        ARV<span className="brand-tech"> TECH</span>
        <small>GLOBAL ACCESS. CONNECTED.</small>
      </span>
    </Link>
  );
}
export function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Brand />
        <nav className="desktop-nav">
          {paths.map((p, i) => (
            <Link key={p} to={p} className={pathname === p ? "nav-link active" : "nav-link"}>
              {t.nav[i]}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="language-switch" aria-label="Language">
            <Button
              size="sm"
              variant="ghost"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </Button>
            <span>/</span>
            <Button
              size="sm"
              variant="ghost"
              aria-pressed={language === "ms"}
              onClick={() => setLanguage("ms")}
            >
              BM
            </Button>
          </div>
          <Button asChild className="nav-cta">
            <Link to="/partner">
              {t.partner}
              <ArrowUpRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav">
          {paths.map((p, i) => (
            <Link key={p} to={p} onClick={() => setOpen(false)}>
              {t.nav[i]}
            </Link>
          ))}
          <Link to="/partner" onClick={() => setOpen(false)}>
            {t.partner}
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const { t } = useLanguage();
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Brand />
            <p className="preserve-lines">{t.footerText}</p>
            <a
              className="external-link"
              href="https://www.arvfreight.com"
              target="_blank"
              rel="noreferrer"
            >
              {t.sisterLink}
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div>
            <h4>{t.quick}</h4>
            {paths.slice(1).map((p, i) => (
              <Link key={p} to={p}>
                {t.nav[i + 1]}
              </Link>
            ))}
            <Link to="/partner">{t.partner}</Link>
          </div>
          <div>
            <h4>{t.contact}</h4>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <p className="preserve-lines">{t.address}</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              +60 17-266 1633
            </a>
            <span className="social-placeholder" title={t.linkedIn}>
              <Linkedin size={17} />
              <span>{t.linkedIn}</span>
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 ARV Tech Sdn Bhd. {t.rights}</span>
          <span>{t.registration}</span>
          <span className="footer-location">
            <i /> Kuala Lumpur, Malaysia
          </span>
        </div>
      </footer>
      <Button asChild size="icon" className="floating-whatsapp">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label={t.whatsapp}
          title={t.whatsapp}
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
export function CallToAction() {
  const { t } = useLanguage();
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">ARV TECH · {t.tagline}</span>
          <h2 className="preserve-lines">{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
        </div>
        <Button asChild size="lg">
          <Link to="/partner">
            {t.partner}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
