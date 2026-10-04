
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Store | Pizza",
  description: "Build your own pizza and order online.",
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