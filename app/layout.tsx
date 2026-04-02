import type { Metadata } from "next";
import { Josefin_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["700", "800", "900"],
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HH Barber | Barbería premium para hombre",
  description:
    "Landing page de barbería con estética oscura, video de fondo, servicios destacados y diseño premium.",
  openGraph: {
    title: "HH Barber | El arte del corte",
    description:
      "Experiencia de barbería premium con hero cinematográfico, visuales oscuros y servicios con precio claro.",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "HH Barber cinematic interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Barber | El arte del corte",
    description: "Web de barbería premium con estilo oscuro y cinematográfico.",
    images: [
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${josefin.variable} bg-[#0a0a0a] font-sans text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
