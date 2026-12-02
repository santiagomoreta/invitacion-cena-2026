import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./lib.theme-provider";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://longospuercos.com";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_DESCRIPTION = "Cena Anual - Una noche especial en Madrid • 19 de diciembre • 20:00";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Longos Puercos 2026 | Cena Anual",
  description: "Una noche para brindar, reencontrarnos y crear nuevos recuerdos",
  keywords: ["cena", "2026", "invitación", "evento", "madrid"],
  openGraph: {
    title: "Longos Puercos 2026",
    description: OG_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    locale: "es_ES",
    siteName: "Longos Puercos 2026",
    images: [
      {
        url: OG_IMAGE,
        width: 600,
        height: 900,
        alt: "Longos Puercos 2026 - Flyer del evento",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Longos Puercos 2026",
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
