import type { Metadata } from "next";
import CartProvider from "@/components/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market One — Votre marché en un clic",
  description:
    "Découvrez une sélection de tenues et pièces choisies avec soin, livrées chez vous.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
