import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mohammad Fauzan Alhafizh — Advanced IT Teacher & Full-Stack Engineer",
    template: "%s | ruangzen.site",
  },
  description:
    "Portfolio profesional Mohammad Fauzan Alhafizh — Advanced IT Teacher di Koding Next Cilegon & Full-Stack Engineer dengan 5+ tahun pengalaman di pengembangan web dan mobile.",
  keywords: [
    "Mohammad Fauzan Alhafizh",
    "Full Stack Developer",
    "Backend Engineer",
    "IT Teacher",
    "NestJS",
    "Next.js",
    "Laravel",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Fauzan Alhafizh" }],
  creator: "Mohammad Fauzan Alhafizh",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://ruangzen.site",
    siteName: "ruangzen.site",
    title: "Mohammad Fauzan Alhafizh — Advanced IT Teacher & Full-Stack Engineer",
    description:
      "Portfolio profesional Mohammad Fauzan Alhafizh — Advanced IT Teacher & Full-Stack Engineer dengan 5+ tahun pengalaman.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Fauzan Alhafizh — Advanced IT Teacher & Full-Stack Engineer",
    description:
      "Portfolio profesional Mohammad Fauzan Alhafizh — Advanced IT Teacher & Full-Stack Engineer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${sora.variable} ${plusJakarta.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (!theme) {
                  theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
                }
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-body antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
