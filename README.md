# Eigentümer- & Immobilienservice Starnberg

Marketing-Website für den persönlichen Eigentümer- & Immobilienservice in
Starnberg und Umgebung. Ziel: Vertrauen aufbauen und unverbindliche Anfragen
generieren.

Design (Marine-Blau + Gold, Serifen-Überschriften) und Bildmaterial sind dem
Print-Flyer entnommen.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript
- [EmailJS](https://www.emailjs.com/) für den Versand des Kontaktformulars
- Deployment auf [Vercel](https://vercel.com/)

## Lokale Entwicklung

```bash
npm install
cp .env.local.example .env.local   # Werte eintragen (siehe unten)
npm run dev                         # http://localhost:3000
```

Weitere Skripte: `npm run build`, `npm run start`, `npm run lint`.

## Kontaktformular (EmailJS)

Das Formular nutzt EmailJS. Lege unter https://dashboard.emailjs.com einen
Service + ein Template an und trage die folgenden Variablen in `.env.local`
(lokal) bzw. in den Vercel-Projekteinstellungen (Production) ein:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

Das Template sollte die Felder `from_name`, `from_phone`, `from_email` und
`message` verwenden. Ohne gesetzte Variablen zeigt das Formular eine
Fehlermeldung an, statt etwas zu versenden.

## Deployment auf Vercel

1. Repository in Vercel importieren (Framework wird automatisch als „Next.js“
   erkannt).
2. Unter **Settings → Environment Variables** die drei `NEXT_PUBLIC_EMAILJS_*`
   Variablen hinterlegen.
3. Deploy. Anschließend die Domain `immobilienservice-schottenhaml.de`
   verbinden.

## Inhalte pflegen

- Kontaktdaten zentral in [`src/lib/site.ts`](src/lib/site.ts).
- Texte/Sektionen in [`src/app/page.tsx`](src/app/page.tsx).
- Bilder in [`public/images/`](public/images/).
- Rechtstexte: [`src/app/impressum/page.tsx`](src/app/impressum/page.tsx) und
  [`src/app/datenschutz/page.tsx`](src/app/datenschutz/page.tsx).
  Die Datenschutzerklärung ist eine Vorlage und sollte vor dem Livegang
  rechtlich geprüft werden.
