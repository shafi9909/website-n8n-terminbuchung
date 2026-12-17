# TODO – website-mit-ki (WrapLine Krefeld + KI-Terminbuchung)

Kunde: noch keiner – Demo-Website zum Zeigen an Folierer
Abgabe bis: –
Preis: 590 € einmalig (Einstieg 490 €) + Wartung 39 €/Monat oder 50 €/Std.
Live-Link: noch keiner (Kopie von erste-website, NICHT mit dem alten Vercel-Projekt verbunden)
Buchung: n8n-Workflow „Terminbuchung mit KI“ – Link in `.env.local` (NEXT_PUBLIC_BOOKING_URL)

Status-Zeichen: [ ] offen · [x] erledigt

---

## 1. Projekt-Aufgaben
### KI-Terminbuchung (neu)
- [x] Kopie von erste-website angelegt (ohne node_modules, .next, .vercel)
- [x] Menüpunkt „Termin“, Buttons „Termin buchen“, Bereich „Termin online buchen“ (#termin)
- [x] Buchungslink über `.env.local` einstellbar
- [ ] Lokal testen: `npm install`, dann `npm run dev` → http://localhost:3000 → „Jetzt Termin buchen“ (Docker/n8n muss laufen)
- [x] n8n-Texte auf „WrapLine Krefeld“ und „du“ anpassen
- [ ] Optional: n8n-Formular farblich an die Website anpassen (Akzent #c9f31d, dunkel)
- [ ] Für echte Kunden: n8n online hosten (VPS oder n8n Cloud) und Link in `.env.local` bzw. Vercel ersetzen
- [ ] Für echte Kunden: bezahlte KI (Claude oder Gemini mit Billing), Kalender + Gmail auf Konto des Kunden
- [ ] Datenschutzerklärung um Terminbuchung (n8n, Google Kalender, Gmail, KI) ergänzen
- [ ] Reel aufnehmen: Website → Termin buchen → freie Zeiten → Bestätigungsmail

### Von der alten Website übernommen
- [ ] WICHTIG: Private Handynummer und Yahoo-Adresse in `src/app/page.tsx` (Kontaktbereich) und `src/components/contact-form.tsx` durch Platzhalter ersetzen – die Seite ist öffentlich
- [ ] Häkchen "Ich akzeptiere die Datenschutzerklärung" beim Kontaktformular ergänzen
- [ ] Vorher/Nachher-Bild ist ein Platzhalter – echte Fotos einfügen, sobald ein Kunde da ist
- [ ] "EST. KREFELD" im Startbereich: Gründungsjahr ergänzen oder Text ändern
- [ ] Optional: Projektordner später in "wrapline-krefeld" umbenennen
- [x] Preis-Pakete mit Tabs (Folierung, Lackschutz, Scheibentönung) – Daten in `src/data/packages.ts`
- [x] Kontaktformular: Marke, Modell, Baujahr und Paket-Auswahl („Paket anfragen“ wählt das Paket vor)
- [x] Lackschutz-Pakete: gleiches Musterfahrzeug mit je Paket hervorgehobenen Schutzflächen
- [x] Folierungs-Pakete: gleiches Musterfahrzeug mit je Paket hervorgehobenen Folienflächen
- [ ] Neue Funktionen lokal testen (Tabs, „Paket anfragen“, Handy-Ansicht) und hochladen (Commit → Synchronisieren)

---

## 2. Abgabe-Checkliste (bei JEDEM Projekt)

### Inhalt
- [ ] Alle Texte vom Kunden eingefügt (keine Platzhalter mehr)
- [ ] Echte Bilder und Logo vom Kunden (Rechte an den Bildern geklärt)
- [ ] Echte Kontaktdaten: Telefon, E-Mail, Adresse, Öffnungszeiten
- [ ] Preise vom Kunden bestätigt
- [ ] Kundenstimmen nur echte – sonst Abschnitt entfernen
- [ ] Hinweis "Platzhalter-/Demo-Website" entfernt

### Technik
- [ ] Auf dem Handy getestet (F12 -> Strg + Shift + M)
- [ ] Alle Buttons und Links angeklickt
- [ ] Kontaktformular getestet – kommt die Nachricht an?
- [ ] Seitentitel und Beschreibung für Google gesetzt (SEO)
- [ ] Favicon (kleines Logo im Browser-Tab) gesetzt
- [ ] Lädt schnell (Bilder nicht zu groß)

### Recht (Deutschland)
- [ ] Impressum mit den echten Daten des Kunden
- [ ] Datenschutzerklärung (z. B. mit einem Datenschutz-Generator erstellt)
- [ ] Häkchen beim Formular: "Ich akzeptiere die Datenschutzerklärung"
- [ ] Cookie-Banner, falls Google Maps, Analytics o. Ä. eingebunden sind

### Domain und Hosting
- [ ] Eigene Domain gekauft (.de oder .com) – am besten auf den Namen des Kunden
- [ ] Domain in Vercel verbunden (Settings -> Domains) und DNS beim Anbieter eingetragen
- [ ] Website läuft unter der Domain mit https (Schloss-Symbol)
- [ ] Hosting für gewerbliche Nutzung geklärt (Vercel Hobby ist nur privat)
- [ ] Optional: E-Mail-Adresse mit der Domain (z. B. info@firma.de)

### Abgabe an den Kunden
- [ ] Kunde hat die Website angesehen und schriftlich abgenommen
- [ ] Rechnung geschrieben
- [ ] Wartungsvertrag angeboten
- [ ] Zugangsdaten (Domain, Hosting) an den Kunden übergeben
- [ ] Um Bewertung / Referenz gebeten

### Für mich
- [ ] Screenshots und Video für Portfolio und Insta/TikTok gemacht
- [ ] Logbuch im Dokument "Mein Weg zum KI-Freelancer" aktualisiert
