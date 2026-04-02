import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Cafe Tesu — Coffee & Eatery | New Delhi",
  description:
    "European-inspired café in the heart of New Delhi. Artisanal coffee, Mediterranean cuisine, Japanese delicacies, and freshly baked goods. Since 2017.",
  keywords: [
    "Cafe Tesu",
    "New Delhi café",
    "European café",
    "artisanal coffee",
    "Mediterranean food",
    "Sri Aurobindo Marg",
    "breakfast Delhi",
    "brunch Delhi",
  ],
  openGraph: {
    title: "Cafe Tesu — Coffee & Eatery",
    description:
      "European-inspired café in the heart of New Delhi. Artisanal coffee, global cuisine, and a cozy co-working space.",
    type: "website",
    locale: "en_IN",
    siteName: "Cafe Tesu",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="overflow-x-hidden relative cursor-none">
        <CustomCursor>
          {children}
        </CustomCursor>
      </body>
    </html>
  );
}
