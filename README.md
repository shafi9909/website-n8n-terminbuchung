# Website mit KI-Terminbuchung (n8n)

Eine Firmen-Website, auf der Kunden selbst online einen Termin buchen. Im Hintergrund läuft ein n8n-Workflow automatisch ab: Er prüft freie Zeiten, trägt den Termin in den Kalender ein, lässt eine KI die Bestätigungsmail schreiben und schickt 24 Stunden vorher eine Erinnerung.

> **Hinweis: Lernprojekt.** Ich habe dieses Projekt im November 2026 neben meinem Studium der Wirtschaftsinformatik an der Hochschule Niederrhein gebaut, um zu lernen, wie Websites, Automatisierungen, APIs und KI zusammenarbeiten. Es läuft nicht dauerhaft online. Die Firma „WrapLine Krefeld“ (Fahrzeugfolierung) ist erfunden. Getestet habe ich alles lokal auf meinem PC, die Bilder unten zeigen den echten Aufbau.

---

## Das Problem

Kleine Firmen vereinbaren Termine oft per Telefon oder WhatsApp. Das kostet Zeit, Termine werden doppelt vergeben und Kunden vergessen sie.

## Die Lösung

Der Kunde bucht selbst über die Website. Danach läuft alles automatisch, ohne dass ein Mitarbeiter etwas tun muss.

---

## Wie die Teile zusammenhängen

![Architektur](docs/bilder/architektur.png)

- **Website** (Next.js): Der Button „Termin buchen“ öffnet das Buchungsformular
- **n8n** (läuft in Docker): steuert den ganzen Ablauf
- **Google Calendar API** und **Gmail API**: Anmeldung per OAuth im Namen eines Google-Kontos
- **Gemini API**: schreibt die Bestätigungsmail, angebunden über einen API-Key

---

## Der Workflow in n8n

![n8n-Workflow](docs/bilder/n8n-workflow.png)

1. **Buchungsformular:** Der Kunde gibt Name, E-Mail, Wunschtag und Anliegen ein
2. **Termine an dem Tag holen:** n8n liest den Google Kalender
3. **Freie Zeiten berechnen:** Öffnungszeiten Mo–Fr 8–18 Uhr, Termine à 2 Stunden. Belegte und vergangene Zeiten fallen weg
4. **Freie Zeit vorhanden?** Wenn nicht, sieht der Kunde die Seite „Kein Termin frei“
5. **Uhrzeit wählen:** Der Kunde wählt nur aus den freien Uhrzeiten
6. **Termin in Kalender eintragen**, danach kommt die Danke-Seite
7. **KI (Gemini):** schreibt eine persönliche Bestätigung (Regel: keine Preise, keine Zusagen)
8. **Bestätigung senden**, dann **bis 24 h vorher warten**, dann **Erinnerung senden** (alles per Gmail)

So ist zum Beispiel der Kalender-Knoten eingestellt (alle Termine eines Tages holen):

<img src="docs/bilder/kalender-knoten.png" width="320" alt="Einstellung des Kalender-Knotens in n8n">

---

## Verwendete Tools

| Bereich | Tool |
|---|---|
| Website | Next.js, React, TypeScript, Tailwind CSS |
| Automatisierung | n8n (in Docker) |
| Kalender | Google Calendar API |
| E-Mail | Gmail API |
| KI | Google Gemini |
| Anmeldung | OAuth 2.0 (Google Cloud Console) |
| Entwicklung | VS Code, Claude Code (KI-Unterstützung beim Programmieren) |

---

## Was ich dabei gelernt habe

- Einen Geschäftsprozess in einzelne Schritte zerlegen und automatisieren
- APIs anbinden und OAuth einrichten
- Eine KI mit klaren Regeln in einen Prozess einbauen
- n8n mit Docker betreiben
- Zugangsdaten vom Code trennen (`.env`, nichts Geheimes im Repository)

## Was für den echten Einsatz noch fehlt

- n8n dauerhaft hosten (Server oder n8n Cloud)
- Eine bezahlte KI-Variante (die Gratis-Stufe ist nur für Tests)
- Datenschutz: DSGVO, Auftragsverarbeitung, Impressum
- Schutz gegen Doppelbuchung, wenn zwei Kunden gleichzeitig denselben Termin wählen

---

## Projekt-Struktur

```
website/        Code der Website (Next.js)
n8n/            n8n-Workflow
docs/bilder/    Bilder für diese Beschreibung
```

## Lokal starten

```bash
# Website
cd website
npm install
cp .env.example .env.local   # Link zum eigenen n8n-Formular eintragen
npm run dev                  # http://localhost:3000

# n8n
docker run -it --rm -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n
# Dann den Workflow aus n8n/ importieren und eigene Google-Zugänge eintragen
```
