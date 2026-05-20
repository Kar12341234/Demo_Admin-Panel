import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Admin Panel Demo",
  description:
    "A responsive B2B admin dashboard demo for user management, analytics, orders, products, and settings.",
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
