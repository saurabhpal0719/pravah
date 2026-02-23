import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Navi Mumbai House Price Predictor | AI-Powered Real Estate Insights",
  description:
    "Get instant, AI-powered house price predictions for Navi Mumbai. Powered by a Gradient Boosting ML model trained on 2,450 Navi Mumbai properties with 87% accuracy.",
  keywords: [
    "Navi Mumbai",
    "house price prediction",
    "real estate",
    "machine learning",
    "property valuation",
    "Kharghar",
    "Vashi",
    "Nerul",
  ],
  openGraph: {
    title: "Navi Mumbai House Price Predictor",
    description: "AI-powered real estate price predictions for Navi Mumbai",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-gray-950 text-gray-100 antialiased min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
