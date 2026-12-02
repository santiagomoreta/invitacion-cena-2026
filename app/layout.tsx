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

export async function generateMetadata(): Promise<Metadata> {
  // Determine the base URL based on where it's being accessed from
  let baseUrl = "https://longospuercos.es";
  
  // If in production on Vercel, use the Vercel domain while testing
  if (process.env.VERCEL_URL) {
    baseUrl = `https://${process.env.VERCEL_URL}`;
  }
  
  // Use direct URL to static image with cache-busting
  // Add timestamp to force Facebook to re-fetch
  const timestamp = Math.floor(Date.now() / 1000);
  const flyer = `${baseUrl}/flyer.png?v=${timestamp}`;

  return {
    title: "Longos Puercos 2026 | Cena Anual",
    description: "Una noche para brindar, reencontrarnos y crear nuevos recuerdos",
    keywords: ["cena", "2026", "invitación", "evento", "madrid"],
    viewport: "width=device-width, initial-scale=1, maximum-scale=1",
    openGraph: {
      title: "Longos Puercos 2026",
      description: "Cena Anual - Una noche especial en Madrid • 19 de diciembre • 20:00",
      type: "website",
      url: baseUrl,
      locale: "es_ES",
      siteName: "Longos Puercos 2026",
      images: [
        {
          url: flyer, // Direct URL to static image with cache-busting
          width: 720,
          height: 1080,
          alt: "Longos Puercos 2026 - Flyer del evento",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Longos Puercos 2026",
      description: "Cena Anual - Una noche especial en Madrid • 19 de diciembre • 20:00",
      images: [flyer], // Direct URL to static image with cache-busting
    },
  };
}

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
