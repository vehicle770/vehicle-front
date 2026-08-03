import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drive Market",
  description: "Premium Automobile Marketplace",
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