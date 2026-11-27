import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Copie e cole isso dentro do seu layout.tsx no lugar do metadata antigo:
export const metadata: Metadata = {
  openGraph: { type: "website", locale: "pt_BR", siteName: "JL Tecnologia Integrada" },
  title: "JL Tecnologia Integrada | Infraestrutura de TI e Sistemas",
  description: "Mais de 10 anos de experiência garantindo estabilidade, segurança e automações inteligentes para a tecnologia da sua empresa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
