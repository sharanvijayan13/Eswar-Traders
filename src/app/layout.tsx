import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Eswar Traders – Premium Plywood & Doors Supplier | Chennai",
  description:
    "Eswar Traders is a trusted wholesale and retail supplier of premium plywood, PVC doors, WPC doors, and membrane doors in Chennai. Quality materials at competitive prices for contractors, builders, and interior designers.",
  keywords: "plywood, doors, PVC doors, WPC doors, membrane doors, wholesale, Chennai, construction materials",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
