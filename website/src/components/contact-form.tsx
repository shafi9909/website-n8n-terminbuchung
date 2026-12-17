"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { PACKAGE_SELECT_EVENT, allPackageOptions } from "@/data/packages";

// Auswahl für das Formular – Liste bei Bedarf erweitern
const carBrands = [
  "Audi", "BMW", "Mercedes-Benz", "Volkswagen", "Porsche", "Opel", "Ford", "Skoda",
  "Seat / Cupra", "Toyota", "Hyundai", "Kia", "Tesla", "Renault", "Peugeot", "Fiat",
  "Mazda", "Volvo", "Land Rover", "Mini",
];
const currentYear = new Date().getFullYear();
const buildYears = Array.from({ length: currentYear + 1 - 1990 }, (_, i) => String(currentYear + 1 - i));

type MessageLinks = {
  inquiryId: string;
  whatsapp: string;
  email: string;
};

export function ContactForm() {
  const [messageLinks, setMessageLinks] = useState<MessageLinks | null>(null);
  const [selectedPackage, setSelectedPackage] = useState("");

  // Wenn in der Preis-Sektion "Paket anfragen" geklickt wird, Paket hier vorauswählen
  useEffect(() => {
    function handleSelect(event: Event) {
      setSelectedPackage((event as CustomEvent<string>).detail);
    }
    window.addEventListener(PACKAGE_SELECT_EVENT, handleSelect);
    return () => window.removeEventListener(PACKAGE_SELECT_EVENT, handleSelect);
  }, []);

  function prepareMessages(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const year = new Date().getFullYear();
    const randomNumber = new Uint32Array(1);
    window.crypto.getRandomValues(randomNumber);
    const inquiryId = `WL-${year}-${randomNumber[0].toString(16).toUpperCase().padStart(8, "0")}`;
    const details = [
      `Anfrage-Nr.: ${inquiryId}`,
      `Name: ${formData.get("name")}`,
      `E-Mail: ${formData.get("email")}`,
      `Marke: ${formData.get("brand")}`,
      `Modell: ${formData.get("model")}`,
      `Baujahr: ${formData.get("year")}`,
      `Wunsch: ${formData.get("wish")}`,
      `Paket: ${formData.get("package") || "Kein bestimmtes Paket"}`,
      "",
      "Nachricht:",
      formData.get("message"),
    ].join("\n");

    setMessageLinks({
      inquiryId,
      whatsapp: `https://wa.me/4917684710562?text=${encodeURIComponent(details)}`,
      email: `mailto:shafiamiry9909@yahoo.com?subject=${encodeURIComponent(`WrapLine-Anfrage ${inquiryId}`)}&body=${encodeURIComponent(details)}`,
    });
  }

  return (
    <form className="contact-form" onSubmit={prepareMessages}>
      <div className="form-row">
        <label>Name<input name="name" type="text" placeholder="Dein Name" autoComplete="name" minLength={2} maxLength={100} required /></label>
        <label>E-Mail<input name="email" type="email" placeholder="du@beispiel.de" autoComplete="email" maxLength={254} required /></label>
      </div>
      <div className="form-row form-row-3">
        <label>Marke
          <select name="brand" defaultValue="" required>
            <option value="" disabled>Marke wählen</option>
            {carBrands.map((brand) => <option key={brand}>{brand}</option>)}
            <option>Andere Marke</option>
          </select>
        </label>
        <label>Modell<input name="model" type="text" placeholder="z. B. 3er Touring" minLength={1} maxLength={80} required /></label>
        <label>Baujahr
          <select name="year" defaultValue="" required>
            <option value="" disabled>Jahr</option>
            {buildYears.map((year) => <option key={year}>{year}</option>)}
            <option>Älter als 1990</option>
          </select>
        </label>
      </div>
      <label>Wunsch
        <select name="wish" defaultValue="" required>
          <option value="" disabled>Was hast du vor?</option>
          <option>Vollfolierung</option>
          <option>Teilfolierung</option>
          <option>Scheibentönung</option>
          <option>Lackschutzfolie (PPF)</option>
          <option>Werbebeschriftung</option>
          <option>Ich bin noch unsicher</option>
        </select>
      </label>
      <label>Paket (optional)
        <select name="package" value={selectedPackage} onChange={(event) => setSelectedPackage(event.target.value)}>
          <option value="">Kein bestimmtes Paket</option>
          {allPackageOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label>Nachricht<textarea name="message" rows={4} minLength={2} maxLength={900} placeholder="Erzähl uns kurz von deiner Idee ..." required /></label>
      <button className="button button-primary form-submit" type="submit">
        Weiter zu WhatsApp und E-Mail <ArrowRight size={16} />
      </button>
      <p className="form-note">Nach dem Absenden wählst du WhatsApp oder E-Mail. Die jeweilige App öffnet deine vorbereitete Nachricht; zum tatsächlichen Senden musst du dort noch auf „Senden“ tippen.</p>
      {messageLinks && (
        <div className="message-options" aria-live="polite">
          <p className="form-status">
            Deine Anfrage <strong>{messageLinks.inquiryId}</strong> ist vorbereitet. Wähle eine Versandart:
          </p>
          <div className="fallback-actions">
            <a className="button button-primary" href={messageLinks.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> Mit WhatsApp senden
            </a>
            <a className="button button-outline" href={messageLinks.email}>
              <Mail size={17} /> Mit E-Mail senden
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
