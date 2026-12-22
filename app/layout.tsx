
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THINORA | Rooted in Heritage",
  description:
    "Discover timeless Indian craftsmanship, heritage textiles, handcrafted objects and artisan stories.",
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
