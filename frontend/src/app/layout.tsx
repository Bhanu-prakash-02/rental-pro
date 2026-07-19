import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RentEase Pro | Premium Property Rental Management System",
  description: "Secure, smart property renting platform. Rent luxury villas, penthouses, apartments, creative studios, and marriage halls with AI features, real-time messaging, and smart agreements.",
  keywords: "rental management, luxury villa rentals, apartment rentals, marriage hall booking, smart rental contract, real-time owner chat, rent estimation",
  authors: [{ name: "RentEase Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col justify-between">
        <div>
          <Navbar />
          <main className="min-h-[70vh]">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
