import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import MinimalLayout from "@/components/layout/MinimalLayout";
import { Analytics } from "@vercel/analytics/next";

const portfolioSans = localFont({src:"./fonts/FigtreeVariable.woff2", variable:"--font-portfolio",weight:"300 900",display:"swap"});
const manrope = localFont({src:"./fonts/ManropeVariable.woff2",variable:"--font-manrope",weight:"200 800",display:"swap"});
const devanagari = localFont({src:"./fonts/NotoSansDevanagari.woff2",variable:"--font-devanagari",display:"swap"});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sumitsharma.pro"),
  title: "Sumit Sharma · Design engineer",
  description:
    "Design engineer in India. I design and build product interfaces in React and Next.js, and make small, focused tools. Open to remote design engineer and founding engineer roles.",
  openGraph: {
    title: "Sumit Sharma · Design engineer",
    description:
      "Design engineer in India. I design and build product interfaces in React and Next.js, and make small, focused tools. Open to remote design engineer and founding engineer roles.",
    type: "website",
    url: "https://sumitsharma.pro",
    siteName: "Sumit Sharma",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sumitthq",
    creator: "@sumitthq",
    title: "Sumit Sharma · Design engineer",
    description:
      "Design engineer in India. I design and build product interfaces in React and Next.js, and make small, focused tools. Open to remote design engineer and founding engineer roles.",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${portfolioSans.variable} ${manrope.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <head>{/* Fonts are bundled locally to avoid external requests. */}</head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          themes={["light","blueprint","dark"]}
          defaultTheme="system"
          enableSystem
        >
          <MinimalLayout>{children}</MinimalLayout>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
