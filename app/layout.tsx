import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AquaGloss Premium Car Wash | Book Your Shine Online",
  description: "Experience the ultimate car detailing service. Book online, manage your appointments, and get the royal treatment for your vehicle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.className} antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-white`}>
        {children}
      </body>
    </html>
  );
}
