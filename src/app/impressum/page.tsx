import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Impressum | ${site.name}`,
  robots: { index: false },
};

export default function Impressum() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-20">
      <h1 className="font-display text-4xl font-semibold text-navy-900">Impressum</h1>
      <div className="mt-4 h-0.5 w-16 rounded-full bg-gold-500" />

      <div className="mt-10 space-y-8 text-navy-700">
        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            Angaben gemäß § 5 DDG
          </h2>
          <p className="mt-3 leading-relaxed">
            {site.address.name}
            <br />
            {site.name}
            <br />
            {site.address.street}
            <br />
            {site.address.city}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">Kontakt</h2>
          <p className="mt-3 leading-relaxed">
            Telefon:{" "}
            <a href={site.phoneHref} className="text-gold-700 hover:underline">
              {site.phone}
            </a>
            <br />
            E-Mail:{" "}
            <a href={site.emailHref} className="text-gold-700 hover:underline">
              {site.email}
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="mt-3 leading-relaxed">
            {site.address.name}
            <br />
            {site.address.street}
            <br />
            {site.address.city}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            Haftung für Inhalte
          </h2>
          <p className="mt-3 leading-relaxed">
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte
            auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
            §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
            Tätigkeit hinweisen.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            Haftung für Links
          </h2>
          <p className="mt-3 leading-relaxed">
            Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf
            deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese
            fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
            verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
            Seiten verantwortlich.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-navy-900">
            Urheberrecht
          </h2>
          <p className="mt-3 leading-relaxed">
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen
            Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind
            als solche gekennzeichnet. Die Vervielfältigung, Bearbeitung,
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
            Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen
            Autors bzw. Erstellers.
          </p>
        </section>
      </div>
    </article>
  );
}
