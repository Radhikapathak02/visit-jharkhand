import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visit Jharkhand",
  description: "Discover the beauty, culture and landscapes of Jharkhand.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
