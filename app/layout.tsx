import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.siavashmehrpouya.com"),

  title: "Siavash Mehrpouya | Technical Project Manager",

  description:
    "PMP-certified Technical Project Manager with 8+ years of project management experience, including 6+ years in software delivery, cross-team coordination, enterprise systems, and digital platforms.",

  keywords: [
    "Siavash Mehrpouya",
    "Technical Project Manager",
    "IT Project Manager",
    "Software Delivery",
    "Cross-Team Coordination",
    "Dependency Management",
    "Release Management",
    "Enterprise Systems",
    "Digital Platforms",
    "Agile",
    "PMP",
    "Vancouver",
    "Canada",
  ],

  authors: [
    {
      name: "Siavash Mehrpouya",
    },
  ],

  openGraph: {
    title: "Siavash Mehrpouya | Technical Project Manager",

    description:
      "PMP-certified Technical Project Manager specializing in software delivery, cross-team coordination, enterprise systems, and digital platforms.",

    url: "https://www.siavashmehrpouya.com",

    siteName: "Siavash Mehrpouya",

    locale: "en_CA",

    type: "website",
  },

  twitter: {
    card: "summary",

    title: "Siavash Mehrpouya | Technical Project Manager",

    description:
      "PMP-certified Technical Project Manager | Cross-Team Coordination, Software Delivery & Digital Platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 text-zinc-900`}>
        {children}
      </body>
    </html>
  );
}