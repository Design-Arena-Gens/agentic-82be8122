import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Social - Agentic",
  description: "A lightweight social feed",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <header className="border-b bg-white">
          <nav className="container h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold text-xl">Agentic</Link>
            <div className="flex items-center gap-4 text-sm">
              <Link className="hover:underline" href="/">Home</Link>
              <Link className="hover:underline" href="/profile">Profile</Link>
            </div>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="py-10 text-center text-xs text-gray-500">
          <p>Built for demo purposes. Data stored locally in your browser.</p>
        </footer>
      </body>
    </html>
  );
}
