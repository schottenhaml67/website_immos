import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import {
  CheckIcon,
  WrenchIcon,
  SearchIcon,
  HomeIcon,
  UsersIcon,
  KeyIcon,
  ShieldIcon,
  ClockIcon,
  ChatIcon,
  CalendarIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const services = [
  {
    icon: WrenchIcon,
    title: "Handwerkerkoordination",
    text: "Organisation von Terminen, Kommunikation mit Handwerkern und Nachverfolgung von Aufträgen.",
  },
  {
    icon: SearchIcon,
    title: "Objektkontrollen",
    text: "Regelmäßige Kontrollen von Häusern, Wohnungen und Grundstücken inklusive Fotodokumentation.",
  },
  {
    icon: HomeIcon,
    title: "Renovierungsbegleitung",
    text: "Unterstützung bei kleineren Renovierungs- und Instandhaltungsmaßnahmen.",
  },
  {
    icon: CalendarIcon,
    title: "Dienstleistermanagement",
    text: "Organisation von Reinigung, Gartenpflege, Entrümpelung, Winterdienst und weiteren Dienstleistungen.",
  },
  {
    icon: ShieldIcon,
    title: "Betreuung von Zweitwohnsitzen",
    text: "Regelmäßige Kontrolle und Betreuung von Immobilien, die nicht dauerhaft genutzt werden.",
  },
  {
    icon: KeyIcon,
    title: "Unterstützung für Vermieter",
    text: "Wohnungsübergaben, Objektkontrollen und organisatorische Unterstützung.",
  },
];

const audience = [
  "Hausbesitzer",
  "Wohnungseigentümer",
  "Vermieter",
  "Senioren",
  "Erbengemeinschaften",
  "Zweitwohnsitzbesitzer",
  "Beruflich stark eingespannte Eigentümer",
  "Eigentümer, die nicht vor Ort wohnen",
];

const benefits = [
  { icon: UsersIcon, text: "Ein Ansprechpartner für alles rund um die Immobilie" },
  { icon: HomeIcon, text: "Persönliche Betreuung" },
  { icon: ChatIcon, text: "Schnelle Kommunikation" },
  { icon: MapPinIcon, text: "Regionale Erreichbarkeit" },
  { icon: CheckIcon, text: "Zuverlässige Organisation" },
  { icon: SearchIcon, text: "Transparente Dokumentation" },
  { icon: ClockIcon, text: "Entlastung und Zeitersparnis" },
  { icon: ShieldIcon, text: "Vertrauensvolle Zusammenarbeit" },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-900">
        <Image
          src="/images/haus.jpg"
          alt="Landhaus in den bayerischen Alpen"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/40" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 pb-16">
          <div className="max-w-2xl">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                Organisation. Kontrolle. Koordination.
              </p>
              <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl">
                Ihr persönlicher Ansprechpartner rund um Ihre Immobilie.
              </h1>
              <p className="mt-6 text-lg text-navy-100">
                Wir organisieren, koordinieren und betreuen – damit Sie sich um
                nichts kümmern müssen.
              </p>
              <p className="mt-4 font-display text-xl text-gold-200">
                Ein Ansprechpartner. Alles geregelt. Kein Stress.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#kontakt"
                  className="rounded-lg bg-gold-500 px-7 py-3.5 text-center font-semibold text-navy-900 hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/25 transition-all"
                >
                  Jetzt anfragen
                </Link>
                <Link
                  href="/#kontakt"
                  className="rounded-lg border border-white/30 bg-white/5 px-7 py-3.5 text-center font-semibold text-white backdrop-blur-sm hover:bg-white/10 transition-all"
                >
                  Kostenloses Erstgespräch
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== POSITIONING BOX ===== */}
      <section className="bg-navy-800">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <FadeIn>
            <div className="rounded-2xl border border-gold-500/40 bg-navy-700/40 px-7 py-8 text-center shadow-lg sm:px-12 sm:py-10">
              <p className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                Keine Hausverwaltung. Kein Hausmeisterservice.
                <br className="hidden sm:block" />{" "}
                <span className="text-gold-300">
                  Ihr persönlicher Ansprechpartner für alles rund um Ihre
                  Immobilie.
                </span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== WAS WIR MACHEN ===== */}
      <section id="was-wir-machen" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading eyebrow="Was wir machen" title="Alles aus einer Hand" />
              <p className="mt-6 text-lg leading-relaxed text-navy-600">
                Sie besitzen eine Immobilie in Starnberg oder Umgebung und möchten
                sich nicht selbst um Handwerker, Termine, Objektkontrollen oder die
                Organisation verschiedener Dienstleister kümmern?
              </p>
              <p className="mt-4 text-lg leading-relaxed text-navy-600">
                Wir unterstützen Eigentümer, Vermieter und Immobilienbesitzer bei
                allen organisatorischen Aufgaben rund um Haus, Wohnung und
                Grundstück. Unser Ziel ist es, Ihnen Zeit, Aufwand und Stress
                abzunehmen.
              </p>
              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {[
                  "Handwerkerkoordination",
                  "Objektkontrollen",
                  "Renovierungsbegleitung",
                  "Organisation von Dienstleistern",
                  "Betreuung von Zweitwohnsitzen",
                  "Unterstützung für Vermieter",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-navy-700">
                    <CheckIcon className="h-5 w-5 shrink-0 text-gold-500" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/starnberg-see.jpg"
                  alt="Starnberger See mit Blick auf die Region"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== LEISTUNGEN ===== */}
      <section id="leistungen" className="bg-navy-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <FadeIn>
            <SectionHeading
              eyebrow="Unsere Leistungen"
              title="Unsere Leistungen im Überblick"
              className="max-w-2xl"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600 transition-colors group-hover:bg-gold-500 group-hover:text-white">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-600">
                    {service.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== UNTERSCHIED ===== */}
      <section id="unterschied" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <FadeIn>
            <SectionHeading
              eyebrow="Der Unterschied"
              title="Wir verwalten keine Immobilien – wir entlasten Eigentümer."
              className="max-w-3xl"
            />
            <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-navy-600">
              <p>
                Hausverwaltungen kümmern sich hauptsächlich um Verwaltungsaufgaben,
                Abrechnungen und die Betreuung von Eigentümergemeinschaften.
              </p>
              <p>
                Wir unterstützen Eigentümer persönlich bei den organisatorischen
                Aufgaben rund um ihre Immobilie. Wir koordinieren Dienstleister,
                organisieren Termine, kontrollieren Arbeiten und kümmern uns darum,
                dass Dinge erledigt werden. Sie haben einen festen Ansprechpartner,
                der sich zuverlässig kümmert.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <FadeIn>
              <div className="h-full rounded-2xl border border-navy-200 bg-navy-50 p-8">
                <h3 className="font-display text-xl font-semibold text-navy-700">
                  Hausverwaltung
                </h3>
                <ul className="mt-5 space-y-3">
                  {[
                    "Verwaltung und Abrechnung",
                    "Betreuung von Eigentümergemeinschaften",
                    "Fokus auf Verwaltungsaufgaben",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-500">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <div className="h-full rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-navy-800 to-navy-900 p-8 shadow-xl">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  Eigentümer- &amp; Immobilienservice
                </h3>
                <ul className="mt-5 space-y-3">
                  {[
                    "Persönliche Betreuung",
                    "Organisation und Koordination",
                    "Entlastung im Alltag",
                    "Unterstützung auch bei Einzelaufträgen",
                    "Ein Ansprechpartner für alle Anliegen rund um die Immobilie",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-100">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== FÜR WEN ===== */}
      <section id="fuer-wen" className="relative overflow-hidden bg-navy-900">
        <Image
          src="/images/interieur.jpg"
          alt="Hochwertiges Wohnambiente"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-900/70" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <FadeIn>
            <SectionHeading
              eyebrow="Für wen"
              title="Für wen ist unser Service?"
              light
              className="max-w-2xl"
            />
            <p className="mt-6 max-w-2xl text-lg text-navy-100">
              Unser Angebot richtet sich insbesondere an:
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map((item, i) => (
              <FadeIn key={item} delay={i * 60}>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <CheckIcon className="h-5 w-5 shrink-0 text-gold-300" />
                  <span className="text-sm font-medium text-white">{item}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WARUM WIR ===== */}
      <section id="warum-wir" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <FadeIn>
            <SectionHeading
              eyebrow="Warum wir"
              title="Ihre Vorteile auf einen Blick"
              className="max-w-2xl"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, i) => (
              <FadeIn key={benefit.text} delay={i * 60}>
                <div className="h-full rounded-2xl bg-navy-50 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-white">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-navy-700">
                    {benefit.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ÜBER UNS ===== */}
      <section id="ueber-uns" className="bg-navy-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/wohnen.jpg"
                  alt="Gepflegtes Wohnambiente in einer betreuten Immobilie"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <SectionHeading eyebrow="Über uns" title="Persönlich. Verlässlich. Vor Ort." />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-600">
                <p>
                  Mit dem Eigentümer- &amp; Immobilienservice Starnberg unterstützen
                  wir Eigentümer bei allen organisatorischen Aufgaben rund um ihre
                  Immobilie.
                </p>
                <p>
                  Unser Ziel ist es, Ihnen Zeit, Aufwand und Stress abzunehmen und
                  dafür zu sorgen, dass Ihre Immobilie zuverlässig betreut wird.
                </p>
                <p>
                  Persönliche Betreuung, Verlässlichkeit und klare Kommunikation
                  stehen dabei im Mittelpunkt.
                </p>
              </div>
              <div className="mt-7 rounded-xl border-l-4 border-gold-500 bg-white px-6 py-4 shadow-sm">
                <p className="font-display text-lg text-navy-800">
                  Ihr Ansprechpartner:{" "}
                  <span className="font-semibold text-navy-900">{site.owner}</span>
                </p>
                <p className="mt-1 text-sm text-navy-500">{site.tagline}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== KONTAKT ===== */}
      <section id="kontakt" className="bg-navy-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn className="min-w-0">
              <SectionHeading
                eyebrow="Kontakt"
                title="Kontaktieren Sie uns unverbindlich."
                light
              />
              <p className="mt-6 text-lg text-navy-100">
                Jede Immobilie und jede Anforderung ist unterschiedlich. Gerne
                erstellen wir Ihnen ein individuelles Angebot.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500 text-navy-900">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-navy-300">
                      Telefon
                    </span>
                    <span className="text-base font-semibold text-white">
                      {site.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500 text-navy-900">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-navy-300">
                      WhatsApp
                    </span>
                    <span className="text-base font-semibold text-white">
                      Direkt schreiben
                    </span>
                  </span>
                </a>

                <a
                  href={site.emailHref}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500 text-navy-900">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-widest text-navy-300">
                      E-Mail
                    </span>
                    <span className="block break-all text-base font-semibold text-white">
                      {site.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500 text-navy-900">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-navy-300">
                      Betreuungsgebiet
                    </span>
                    <span className="text-sm font-medium text-white">
                      {site.area}
                    </span>
                  </span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={150} className="min-w-0">
              <div className="rounded-2xl bg-white p-7 shadow-2xl sm:p-9">
                <h3 className="font-display text-2xl font-semibold text-navy-900">
                  Kontaktformular
                </h3>
                <p className="mt-1.5 text-sm text-navy-500">
                  Wir melden uns zeitnah bei Ihnen zurück.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
