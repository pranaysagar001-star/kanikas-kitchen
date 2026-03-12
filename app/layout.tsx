import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanikas Kitchen From Delhi",
  description:
    "Premium restaurant website for Kanikas Kitchen From Delhi in Hyderabad serving North Indian, Chinese, Kebab and Mughlai cuisine."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}