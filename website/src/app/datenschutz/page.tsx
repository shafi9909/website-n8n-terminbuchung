import Link from "next/link";

export default function DatenschutzPage() {
  return (
    <main className="legal-page container">
      <Link className="brand" href="/">
        <span className="brand-mark">W</span>
        <span>WRAPLINE<span className="brand-city">KREFELD</span></span>
      </Link>
      <p className="eyebrow">RECHTLICHES</p>
      <h1>Datenschutz</h1>
      <p className="legal-placeholder">Platzhalterseite – bitte vor dem Livegang durch eine passende Datenschutzerklärung ersetzen.</p>
      <Link className="legal-back" href="/">Zurück zur Startseite <span aria-hidden="true">→</span></Link>
    </main>
  );
}
