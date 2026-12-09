import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Екатерина Бабушкина — AI-маркетолог и проектный менеджер | маркетинг, нейросети и процессы",
  description:
    "Помогаю бизнесу выстраивать маркетинг и процессы: AI-маркетинг и нейросети, контент-планы и креативы, CRM и аналитика, регламенты и обучение команды. Нижний Новгород · удалённо, гибрид и проектная работа.",
  keywords: [
    "Екатерина Бабушкина",
    "AI-маркетолог",
    "маркетолог",
    "проектный менеджер",
    "нейросети в маркетинге",
    "amoCRM",
    "Нижний Новгород",
  ],
  authors: [{ name: "Екатерина Бабушкина" }],
  openGraph: {
    title: "Екатерина Бабушкина — AI-маркетолог и проектный менеджер",
    description:
      "Маркетинг, который работает системно. ИИ — чтобы быстрее и эффективнее. AI-маркетинг, процессы, контент, аналитика.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#8a2f57",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
