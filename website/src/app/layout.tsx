import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "WrapLine Krefeld | Fahrzeugfolierung mit Charakter",
  description:
    "Premium-Fahrzeugfolierung, Scheibentönung und Lackschutzfolie in Krefeld. Dein Auto. Dein Statement.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
