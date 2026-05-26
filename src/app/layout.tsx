import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mianwale Cafe | Best Tea, Coffee & Fast Food in Jaranwala",
  description:
    "Enjoy fresh doodh patti, Kashmiri chai, espresso, and delicious fast food at Mianwale Cafe, West Canal Road, Jaranwala. Open daily 7 AM - 11 PM.",
  keywords: [
    "cafe Jaranwala",
    "tea Jaranwala",
    "coffee Jaranwala",
    "fast food Jaranwala",
    "doodh patti",
    "Kashmiri chai",
    "Mianwale Cafe",
    "restaurant Jaranwala",
  ],
  openGraph: {
    title: "Mianwale Cafe | Best Tea, Coffee & Fast Food in Jaranwala",
    description:
      "Your favorite spot for fresh tea, aromatic coffee & delicious fast food.",
    type: "website",
    locale: "en_US",
    siteName: "Mianwale Cafe",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <FloatingActions />
        <Footer />
      </body>
    </html>
  );
}
