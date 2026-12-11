import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emda Tours & Travels — Discover Untamed Kenya",
  description: "Bespoke safari and coastal journeys through Kenya, designed with intention.",
  metadataBase: new URL("https://emdatoursandtravels.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
