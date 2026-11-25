import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default:
      "Inmobiliaria en el Corredor del Henares | Vende tu piso · Rehobot",
    template: "%s · Rehobot Real Estate",
  },
  description:
    "Inmobiliaria del Corredor del Henares: Alcalá de Henares, Torrejón de Ardoz, Coslada, San Fernando y alrededores. Te ayudamos a vender tu piso al precio correcto, con trato directo y sin sorpresas.",
  applicationName: "Rehobot Real Estate",
  authors: [{ name: "Rehobot Real Estate" }],
  openGraph: {
    title: "Rehobot Real Estate · Inmobiliaria en el Corredor del Henares",
    description:
      "Vende tu piso en Alcalá, Torrejón, Coslada y el resto del Corredor del Henares con trato directo y sin sorpresas.",
    type: "website",
    locale: "es_ES",
    siteName: "Rehobot Real Estate",
    url: APP_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Rehobot Real Estate · Corredor del Henares",
    description:
      "Vende tu piso en Alcalá, Torrejón, Coslada y el resto del Corredor del Henares.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
