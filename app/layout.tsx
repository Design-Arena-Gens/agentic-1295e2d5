import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liquid Transitions Showcase",
  description: "A gallery of premium liquid transition patterns with demos and code snippets."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[radial-gradient(circle_at_15%_20%,rgba(160,124,255,0.15),transparent_60%),radial-gradient(circle_at_80%_10%,rgba(77,139,255,0.2),transparent_55%),#050510]">
        {children}
      </body>
    </html>
  );
}
