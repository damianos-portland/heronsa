import type { Metadata } from "next";
import { Space_Grotesk, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const sans = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://heronsa.gr"),
  title: {
    default: "HERON S.A. — Building The Future Since 1991",
    template: "%s · HERON S.A.",
  },
  description:
    "HERON Construction S.A. — 30+ years engineering Greece's roads, infrastructure, industrial facilities, buildings and renewable energy. Public & private works. ISO 9001/14001/45001/39001.",
  keywords: [
    "κατασκευαστική εταιρεία",
    "οδοποιία",
    "βιομηχανικά κτίρια",
    "μεταλλικές κατασκευές",
    "φωτοβολταϊκά",
    "zero energy home",
    "HERON construction",
  ],
  openGraph: {
    title: "HERON S.A. — Building The Future",
    description:
      "A cinematic journey through 30+ years of Greek engineering excellence.",
    type: "website",
    locale: "el_GR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="el"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased grain">{children}</body>
    </html>
  );
}
