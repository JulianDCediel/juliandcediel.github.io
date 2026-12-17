import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Julián Cediel · Desarrollador backend y full stack",
  description:
    "Portafolio de Julián Cediel, desarrollador backend y full stack en Bogotá. Python, FastAPI, Django, Next.js y PostgreSQL.",
  openGraph: {
    title: "Julián Cediel · Desarrollador backend y full stack",
    description: "Proyectos, habilidades y hoja de vida.",
    url: "https://juliandcediel.github.io/",
    images: ["/img/tienda-inicio.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-white text-zinc-800 antialiased dark:bg-zinc-950 dark:text-zinc-300 font-sans">
        {children}
      </body>
    </html>
  );
}
