import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HandiTalents",
  description: "Plateforme de recrutement inclusif et de verification des comptes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
