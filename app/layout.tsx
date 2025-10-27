import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Annuity Shop - Admin Configuration",
  description: "Admin configuration for Annuity Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
