import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus AI — Intelligent AI Gateway",
  description: "One endpoint. Multiple providers. Smart auto-fallback. Built for developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-[#0a0a0f] text-slate-100">
        {children}
      </body>
    </html>
  );
}
