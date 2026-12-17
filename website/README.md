# WrapLine Krefeld

Eine responsive Beispiel-Website für eine Fahrzeugfolierungs-Firma. Erstellt mit Next.js, TypeScript und Tailwind CSS; das Design nutzt zusätzliche CSS-Klassen für Farben, Layout und Animationen.

## Lokal starten

1. Installiere [Node.js](https://nodejs.org/) (LTS).
2. Öffne diesen Projektordner im Terminal.
3. Installiere die Projektpakete:

   ```bash
   npm install
   ```

4. Starte die Website im Entwicklungsmodus:

   ```bash
   npm run dev
   ```

5. Öffne [http://localhost:3000](http://localhost:3000). Änderungen an den Dateien werden automatisch im Browser angezeigt.

## Was du anpassen kannst

- **Texte und Preise:** `src/app/page.tsx` – hier liegen die Leistungen, Ablauf-Schritte und Beispielpreise.
- **Bilder:** Ebenfalls `src/app/page.tsx` und `src/components/comparison-slider.tsx`. Tausche dort die `images.unsplash.com`-Adressen gegen deine eigenen Bildpfade oder Bild-URLs aus. Eigene Dateien legst du am besten in `public/images/` ab.
- **Farben, Abstände und Mobilansicht:** `src/app/globals.css`. Die Akzentfarbe ist `--accent` ganz oben in der Datei.
- **Name, Seitentitel und Suchmaschinenbeschreibung:** `src/app/layout.tsx`.
- **Kontaktformular:** `src/components/contact-form.tsx`. Nach dem Ausfüllen wird eine Anfrage-Nummer erstellt und es erscheinen zwei Versandoptionen. WhatsApp öffnet einen vorgefüllten Chat an die WrapLine-Nummer; E-Mail öffnet einen vorausgefüllten Entwurf an die WrapLine-Adresse. Der Kunde wählt eine der beiden Apps und muss die Nachricht dort selbst absenden. Es werden keine Formulardaten an einen Server geschickt; eine automatische Eingangsbestätigung gibt es bei diesem Ablauf nicht.
- **Kontaktdaten und Karte:** Telefonnummer und E-Mail stehen in `src/components/contact-form.tsx` sowie `src/app/page.tsx`. Wenn sich die Kontaktdaten ändern, aktualisiere sie an beiden Stellen.
- **Impressum und Datenschutz:** `src/app/impressum/page.tsx` und `src/app/datenschutz/page.tsx` sind Startpunkte ohne echte Rechtstexte. Bitte vor einer Veröffentlichung fachgerecht vervollständigen lassen.
- **Bewegungen:** `src/components/reveal.tsx` steuert das sanfte Einblenden beim Scrollen. Die Animation wird bei aktivierter Betriebssystem-Einstellung „Bewegung reduzieren“ deaktiviert.

## Vor der Veröffentlichung

Ersetze alle Beispieltexte, Preise und Bilder. Ergänze Impressum und Datenschutzhinweise vor der Veröffentlichung.
