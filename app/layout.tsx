
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VAH – Visual Art Hub | Your Ideas. Our Personal Touch.",
  description:
    "Personalized gifting, academic products and business branding solutions. Because Every Moment Matters.",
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
