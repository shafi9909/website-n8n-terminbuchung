import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Camera,
  CarFront,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  MapPin,
  MessageCircle,
  Palette,
  Shield,
  Sparkles,
  Star,
  Sun,
  WandSparkles,
} from "lucide-react";
import Link from "next/link";

// Link zum n8n-Buchungsformular. Für die Live-Version in .env.local (NEXT_PUBLIC_BOOKING_URL) ändern.
const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ??
  "http://localhost:5678/form/d16e3d79-1902-4c4b-9a1b-47dcdc376417";
import type { ReactNode } from "react";
import { ComparisonSlider } from "@/components/comparison-slider";
import { ContactForm } from "@/components/contact-form";
import { PricingTabs } from "@/components/pricing-tabs";
import { Reveal } from "@/components/reveal";

// Edit these example details when you have the real business information.
const services = [
  {
    icon: CarFront,
    number: "01",
    title: "Vollfolierung",
    description:
      "Ein komplett neuer Look, ohne den Originallack dauerhaft zu verändern.",
  },
  {
    icon: WandSparkles,
    number: "02",
    title: "Teilfolierung",
    description:
      "Gezielte Akzente auf Dach, Motorhaube oder Spiegeln – ganz nach deinem Stil.",
  },
  {
    icon: Sun,
    number: "03",
    title: "Scheibentönung",
    description:
      "Weniger Sonne und neugierige Blicke, mehr Komfort und Privatsphäre.",
  },
  {
    icon: Shield,
    number: "04",
    title: "Lackschutzfolie",
    description:
      "Nahezu unsichtbarer Schutz vor Steinschlägen, Kratzern und Alltagsspuren.",
  },
  {
    icon: Sparkles,
    number: "05",
    title: "Werbebeschriftung",
    description:
      "Dein Unternehmen auf Tour – mit langlebigen Folien und einem starken Auftritt.",
  },
];

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Beratung",
    description: "Wir hören zu und finden heraus, was zu dir und deinem Auto passt.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Farbwahl",
    description: "Gemeinsam wählen wir Folie, Finish und Details ganz in Ruhe aus.",
  },
  {
    number: "03",
    icon: WandSparkles,
    title: "Folierung",
    description: "Mit Sorgfalt und Präzision bekommt dein Fahrzeug seinen neuen Look.",
  },
  {
    number: "04",
    icon: BadgeCheck,
    title: "Abholung",
    description: "Du nimmst dein fertiges Fahrzeug mit – inklusive Pflegehinweisen.",
  },
];

// Pakete und Preise stehen jetzt in src/data/packages.ts

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading ${align === "center" ? "text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="#start" aria-label="WrapLine Startseite">
            <span className="brand-mark">W</span>
            <span>WRAPLINE<span className="brand-city">KREFELD</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Hauptnavigation">
            <a href="#leistungen">Leistungen</a>
            <a href="#galerie">Galerie</a>
            <a href="#ablauf">Ablauf</a>
            <a href="#preise">Preise</a>
            <a href="#termin">Termin</a>
          </nav>
          <a className="header-cta" href="#termin">
            Termin buchen <ArrowRight size={15} />
          </a>
          <a className="mobile-menu" href="#termin">
            Termin <ArrowRight size={15} />
          </a>
        </div>
      </header>

      <section className="hero" id="start">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <Reveal>
            <p className="eyebrow hero-eyebrow"><span /> FAHRZEUGFOLIERUNG · KREFELD</p>
            <h1>Dein Auto.<br /><span>Dein Statement.</span></h1>
            <p className="hero-copy">
              Premium-Folierung, die aus deinem Fahrzeug etwas ganz Eigenes macht.
              Mit Liebe zum Detail – direkt in Krefeld.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#termin">
                Termin online buchen <ArrowRight size={17} />
              </a>
              <a className="button button-quiet" href="#galerie">Arbeiten entdecken <ArrowDown size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> FOLIE MIT HALTUNG. HANDWERK MIT ANSPRUCH.</div>
          </Reveal>
        </div>
        <div className="hero-side-label">WRAP YOUR WAY — EST. KREFELD</div>
      </section>

      <div className="trust-strip">
        <div className="container trust-inner">
          <span><Check size={15} /> Hochwertige Markenfolien</span>
          <span><Check size={15} /> Präzise Handarbeit</span>
          <span><Check size={15} /> Persönliche Beratung</span>
          <span className="trust-location"><MapPin size={15} /> Krefeld & Umgebung</span>
        </div>
      </div>

      <section className="section services-section" id="leistungen">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="WAS WIR MACHEN"
              title={<>Dein Look. <span>Deine Regeln.</span></>}
              copy="Von dezentem Upgrade bis zum kompletten Farbwechsel: Wir verwandeln deine Idee in ein Ergebnis, das sich sehen lässt."
            />
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 70}>
                  <article className="service-card">
                    <div className="service-top">
                      <span className="service-icon"><Icon size={22} strokeWidth={1.6} /></span>
                      <span className="service-number">{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#kontakt" aria-label={`${service.title} anfragen`}><ChevronRight size={18} /></a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="galerie">
        <div className="container">
          <Reveal>
            <div className="gallery-heading">
              <SectionHeading
                eyebrow="VORHER. NACHHER. WOW."
                title={<>Ein neuer Look<br /><span>in Bewegung.</span></>}
              />
              <p className="section-copy">Zieh den Regler und entdecke den Unterschied. Das Bild dient als Platzhalter und kann später durch dein eigenes Projekt ersetzt werden.</p>
            </div>
          </Reveal>
          <Reveal>
            <ComparisonSlider />
          </Reveal>
        </div>
      </section>

      <section className="section process-section" id="ablauf">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="SO LÄUFT'S"
              title={<>Von der Idee<br /><span>bis zur ersten Fahrt.</span></>}
              copy="Einfach, transparent und ohne Überraschungen. Wir begleiten dich bei jedem Schritt."
            />
          </Reveal>
          <div className="steps-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 90}>
                  <article className="step-card">
                    <div className="step-top"><span>{step.number}</span><Icon size={22} /></div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="preise">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="TRANSPARENT STARTEN"
              title={<>Eine Idee vom Preis.<br /><span>Dein Angebot ist individuell.</span></>}
              copy="Diese Beispielpreise geben dir eine erste Orientierung. Der genaue Preis hängt von Fahrzeug, Folie und Umfang ab."
              align="center"
            />
          </Reveal>
          <PricingTabs />
          <p className="price-disclaimer"><CircleHelp size={15} /> Alle Preise sind unverbindliche Beispielpreise. Ein individuelles Angebot erhältst du nach persönlicher Beratung.</p>
        </div>
      </section>

      <section className="section booking-section" id="termin">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="TERMIN ONLINE BUCHEN"
              title={<>Freien Termin wählen.<br /><span>In unter einer Minute.</span></>}
              copy="Du siehst nur Zeiten, die wirklich frei sind. Die Bestätigung kommt sofort per E-Mail – und einen Tag vorher erinnern wir dich."
            />
          </Reveal>
          <div className="booking-grid">
            {[
              { icon: Clock3, title: "Nur freie Zeiten", text: "Unser Kalender wird live geprüft. Mo–Fr, 8–18 Uhr, Termine à 2 Stunden." },
              { icon: BadgeCheck, title: "Sofort bestätigt", text: "Du bekommst direkt eine persönliche Bestätigung per E-Mail." },
              { icon: Sparkles, title: "Erinnerung inklusive", text: "24 Stunden vor deinem Termin schicken wir dir eine Erinnerung." },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 90}>
                  <article className="step-card">
                    <div className="step-top"><span>0{index + 1}</span><Icon size={22} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="booking-actions">
            <a className="button button-primary" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Jetzt Termin buchen <ArrowRight size={17} />
            </a>
            <a className="button button-quiet" href="#kontakt">Lieber erst eine Frage stellen <ArrowDown size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="STIMMEN, DIE NOCH KOMMEN"
              title={<>Gute Arbeit spricht<br /><span>sich herum.</span></>}
              copy="Hier findest du bald echte Rückmeldungen unserer Kundinnen und Kunden."
              align="center"
            />
          </Reveal>
          <div className="testimonial-grid">
            {[1, 2, 3].map((item) => (
              <Reveal key={item} delay={item * 80}>
                <article className="testimonial-card">
                  <div className="stars" aria-label="Noch keine Bewertung"><Star /><Star /><Star /><Star /><Star /></div>
                  <p className="testimonial-placeholder">Deine Erfahrung könnte hier stehen.</p>
                  <span className="example-tag">BEISPIEL · PLATZHALTER</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="kontakt">
        <div className="container contact-layout">
          <Reveal>
            <div className="contact-intro">
              <p className="eyebrow">DEIN PROJEKT BEGINNT HIER</p>
              <h2>Bereit für<br /><span>deinen neuen Look?</span></h2>
              <p>Erzähl uns, was du vorhast. Wir melden uns persönlich mit den nächsten Schritten bei dir.</p>
              <a className="whatsapp-link" href="https://wa.me/4917684710562?text=Hallo%20WrapLine%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Folierung." target="_blank" rel="noreferrer">
                <MessageCircle size={19} /> Schreib uns auf WhatsApp <ArrowRight size={16} />
              </a>
              <p className="contact-small"><a href="tel:+4917684710562">+49 176 84710562</a> · <a href="mailto:shafiamiry9909@yahoo.com">shafiamiry9909@yahoo.com</a></p>
              <div className="contact-detail"><MapPin size={17} /><span><strong>WrapLine Krefeld</strong><br />Ostwallstraße 12, Krefeld</span></div>
              <div className="contact-detail"><Clock3 size={17} /><span><strong>Nachricht statt Warteschleife</strong><br />Wir melden uns schnellstmöglich zurück.</span></div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="contact-form-panel">
              <h3>Erzähl uns von deinem Vorhaben.</h3>
              <p>Ein paar Details helfen uns bei der ersten Einschätzung.</p>
              <ContactForm />
            </div>
          </Reveal>
          <Reveal>
            <div className="map-placeholder">
              <div className="map-grid" aria-hidden="true" />
              <span className="map-pin"><MapPin size={21} /></span>
              <span className="map-label">KREFELD, DE</span>
              <a href="https://maps.google.com/?q=Ostwallstra%C3%9Fe+12%2C+Krefeld" target="_blank" rel="noreferrer">Ostwallstraße 12 auf der Karte <ArrowRight size={14} /></a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <Link className="brand" href="#start">
            <span className="brand-mark">W</span><span>WRAPLINE<span className="brand-city">KREFELD</span></span>
          </Link>
          <p>Dein Auto. Deine Regeln. Dein Wrap.</p>
          <div className="footer-social"><a href="#kontakt" aria-label="Instagram-Link Platzhalter"><Camera size={18} /></a></div>
        </div>
        <div className="container footer-bottom">
          <span>© WrapLine Krefeld · Platzhalter-Website</span>
          <div><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></div>
          <span className="footer-credit">MIT LIEBE ZUM DETAIL <span>✳</span></span>
        </div>
      </footer>
    </main>
  );
}
