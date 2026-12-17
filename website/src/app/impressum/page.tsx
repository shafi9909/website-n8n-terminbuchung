import Link from "next/link";

export default function ImpressumPage() {
  return (
    <main className="legal-page container">
      <Link className="brand" href="/">
        <span className="brand-mark">W</span>
        <span>WRAPLINE<span className="brand-city">KREFELD</span></span>
      </Link>
      <p className="eyebrow">RECHTLICHES</p>
      <h1>Impressum</h1>
      <p className="legal-placeholder">Platzhalterseite – bitte vor dem Livegang mit den vollständigen Pflichtangaben ergänzen.</p>
      <Link className="legal-back" href="/">Zurück zur Startseite <span aria-hidden="true">→</span></Link>
    </main>
  );
}
