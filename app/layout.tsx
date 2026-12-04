import "./globals.css";

export const metadata = {
  title: "Pizza Hub",
  description: "Fresh pizza ordering application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}