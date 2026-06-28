import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Datenschutzerklärung | ${site.name}`,
  robots: { index: false },
};

export default function Datenschutz() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-20">
      <h1 className="font-display text-4xl font-semibold text-navy-900">
        Datenschutzerklärung
      </h1>
      <div className="mt-4 h-0.5 w-16 rounded-full bg-gold-500" />

      <div className="mt-10 space-y-8 text-navy-700">
        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            1. Verantwortlicher
          </h2>
          <p className="mt-3 leading-relaxed">
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            <br />
            {site.address.name}
            <br />
            {site.address.street}
            <br />
            {site.address.city}
            <br />
            E-Mail:{" "}
            <a href={site.emailHref} className="text-gold-700 hover:underline">
              {site.email}
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            2. Erhebung und Verarbeitung personenbezogener Daten
          </h2>
          <p className="mt-3 leading-relaxed">
            Wir verarbeiten personenbezogene Daten nur, soweit dies zur
            Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte
            und Leistungen erforderlich ist. Beim Aufruf der Website werden durch
            den Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse,
            Datum und Uhrzeit des Zugriffs, Browsertyp) verarbeitet. Rechtsgrundlage
            ist Art. 6 Abs. 1 lit. f DSGVO.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            3. Kontaktformular und Kontaktaufnahme
          </h2>
          <p className="mt-3 leading-relaxed">
            Wenn Sie uns über das Kontaktformular, per E-Mail, Telefon oder
            WhatsApp kontaktieren, werden Ihre Angaben (z. B. Name, Telefonnummer,
            E-Mail-Adresse und Ihre Nachricht) zum Zweck der Bearbeitung Ihrer
            Anfrage gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und
            lit. f DSGVO. Der Versand des Kontaktformulars erfolgt technisch über
            den Dienstleister EmailJS. Wir geben diese Daten nicht ohne Ihre
            Einwilligung weiter und löschen sie, sobald sie für den Zweck der
            Verarbeitung nicht mehr erforderlich sind.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            4. Hosting
          </h2>
          <p className="mt-3 leading-relaxed">
            Diese Website wird bei Vercel Inc. gehostet. Der Anbieter verarbeitet
            dabei technisch notwendige Zugriffsdaten in unserem Auftrag. Mit dem
            Anbieter besteht ein Auftragsverarbeitungsvertrag gemäß Art. 28 DSGVO.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            5. Ihre Rechte
          </h2>
          <p className="mt-3 leading-relaxed">
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
            (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der
            Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO)
            sowie ein Widerspruchsrecht (Art. 21 DSGVO). Zudem haben Sie das Recht,
            sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
          </p>
        </section>

        <p className="text-sm text-navy-400">
          Hinweis: Diese Datenschutzerklärung dient als Grundlage und sollte vor
          Veröffentlichung rechtlich geprüft bzw. an die konkreten Gegebenheiten
          angepasst werden.
        </p>
      </div>
    </article>
  );
}
