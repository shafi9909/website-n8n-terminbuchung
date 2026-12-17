// Pakete und Beispielpreise – hier ändern, wenn echte Kundenpreise vorliegen.
// Wird von der Preis-Sektion (Tabs) und vom Kontaktformular (Paket-Auswahl) genutzt.

export type PricePackage = {
  name: string;
  detail: string;
  price: string;
  items: string[];
  coverage?: "front" | "extended" | "full";
  wrapCoverage?: "accent" | "partial" | "full";
  featured?: boolean;
};

export type PackageCategory = {
  id: string;
  label: string;
  packages: PricePackage[];
};

export const packageCategories: PackageCategory[] = [
  {
    id: "folierung",
    label: "Folierung",
    packages: [
      {
        name: "Akzent",
        detail: "Für kleine Veränderungen mit großer Wirkung.",
        price: "ab 249 €",
        items: ["Eine Akzentfläche, z. B. Tür, Dach oder Spiegel", "Individuelle Folienauswahl", "Persönliche Beratung"],
        wrapCoverage: "accent",
      },
      {
        name: "Teilfolierung",
        detail: "Einzelne Bauteile gezielt in Szene setzen.",
        price: "ab 590 €",
        items: ["Motorhaube, Dach oder Seiten", "Matt, glänzend oder Carbon", "Saubere Kantenverarbeitung"],
        wrapCoverage: "partial",
      },
      {
        name: "Komplett",
        detail: "Ein neuer Look für dein gesamtes Fahrzeug.",
        price: "ab 1.990 €",
        items: ["Komplette Fahrzeugfolierung", "Große Farb- und Finish-Auswahl", "Sorgfältige Verarbeitung"],
        wrapCoverage: "full",
        featured: true,
      },
    ],
  },
  {
    id: "lackschutz",
    label: "Lackschutz (PPF)",
    packages: [
      {
        name: "Front-Schutz",
        detail: "Schutz dort, wo Steinschläge am häufigsten treffen.",
        price: "ab 990 €",
        items: ["Frontstoßstange", "Motorhaube und vordere Kotflügel", "Spiegelkappen"],
        coverage: "front",
      },
      {
        name: "Front-Plus",
        detail: "Frontschutz plus zusätzliche, stark beanspruchte Bereiche.",
        price: "ab 1.690 €",
        items: ["Komplette Fahrzeugfront", "Spiegel und A-Säulen", "Einstiege oder Schweller nach Bedarf"],
        coverage: "extended",
        featured: true,
      },
      {
        name: "Rundum",
        detail: "Maximaler Schutz für alle lackierten Flächen.",
        price: "ab 4.490 €",
        items: ["Alle lackierten Flächen", "Kanten sauber umgeschlagen", "Ideal für Neuwagen und Leasing"],
        coverage: "full",
      },
    ],
  },
  {
    id: "toenung",
    label: "Scheibentönung",
    packages: [
      {
        name: "Heck",
        detail: "Mehr Privatsphäre im hinteren Bereich.",
        price: "ab 199 €",
        items: ["Heckscheibe und hintere Seitenscheiben", "Verschiedene Tönungsstufen", "Mit ABG / Prüfzeichen"],
        featured: true,
      },
      {
        name: "Heck + Dreiecke",
        detail: "Durchgehend getönt ab der B-Säule.",
        price: "ab 249 €",
        items: ["Alles aus „Heck“", "Zusätzlich hintere Dreiecksfenster", "Kratzfeste Folie"],
      },
      {
        name: "Sonnenstreifen",
        detail: "Blendschutz oben an der Frontscheibe.",
        price: "ab 79 €",
        items: ["Streifen oben an der Frontscheibe", "Verschiedene Farben", "Schnell erledigt"],
      },
    ],
  },
];

// Alle Paketnamen mit Kategorie, z. B. "Lackschutz (PPF) – Front-Plus"
export const allPackageOptions = packageCategories.flatMap((category) =>
  category.packages.map((pkg) => `${category.label} – ${pkg.name}`),
);

// Event, mit dem ein Klick auf "Paket anfragen" das Kontaktformular vorausfüllt
export const PACKAGE_SELECT_EVENT = "wrapline:select-package";
