import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-gold-300">
              {site.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-300">
              {site.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              Kontakt
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 hover:text-gold-300 transition-colors"
                >
                  <PhoneIcon className="h-4 w-4 text-gold-400" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-2.5 hover:text-gold-300 transition-colors break-all"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-gold-400" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              Betreuungsgebiet
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-navy-300">
              {site.area}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-gold-300 transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-gold-300 transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
