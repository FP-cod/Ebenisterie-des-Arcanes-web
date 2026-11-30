import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "L'Ébénisterie des Arcanes",
  description: "Meubles à secret. Savoir-faire discret. L'art de ce qui se cache.",
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}