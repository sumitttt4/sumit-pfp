import type { Metadata } from "next";
import localFont from "next/font/local";
import DesignEngineerPage from "./DesignEngineerPage";

const handwritten = localFont({
  src: "../fonts/ReenieBeanie.woff2",
  weight: "400",
  variable: "--font-handwritten",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumit Sharma · Design Engineer",
  description: "hello my name is sumit and i am a design engineer.",
  alternates: {
    canonical: "/designengineer",
  },
  openGraph: {
    title: "Sumit Sharma · Design Engineer",
    description: "hello my name is sumit and i am a design engineer.",
    url: "https://sumitsharma.pro/designengineer",
    siteName: "Sumit Sharma",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sumitthq",
    creator: "@sumitthq",
    title: "Sumit Sharma · Design Engineer",
    description: "hello my name is sumit and i am a design engineer.",
  },
};

export default function Page() {
  return <DesignEngineerPage handwrittenClassName={handwritten.variable} />;
}
