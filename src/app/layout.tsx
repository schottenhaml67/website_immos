import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Ihr persönlicher Ansprechpartner rund um Ihre Immobilie`,
  description:
    "Wir organisieren, koordinieren und betreuen Immobilien für Eigentümer, Vermieter und Zweitwohnsitzbesitzer in Starnberg und Umgebung. Ein Ansprechpartner. Alles geregelt. Kein Stress.",
  keywords: [
    "Immobilienservice Starnberg",
    "Eigentümerservice",
    "Hausbetreuung Starnberg",
    "Objektkontrolle",
    "Handwerkerkoordination",
    "Zweitwohnsitz Betreuung",
    "Tutzing",
    "Pöcking",
    "Berg",
  ],
  openGraph: {
    title: `${site.name}`,
    description:
      "Ein Ansprechpartner für alles rund um Ihre Immobilie in Starnberg und Umgebung.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
