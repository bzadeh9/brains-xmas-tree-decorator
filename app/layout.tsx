import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brain's Christmas Tree",
  description: "Pick a decoration and let's make a merry Christmas tree together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
