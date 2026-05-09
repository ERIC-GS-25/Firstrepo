import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Food Rescue Hub",
  description: "Connect surplus food with those in need.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <nav className="bg-green-600 p-4 text-white flex justify-between items-center">
            <div className="font-bold text-xl"><Link href="/">Food Rescue Hub</Link></div>
            <div className="space-x-4">
              <Link href="/listings" className="hover:underline">Listings</Link>
              <Link href="/dashboard" className="hover:underline">Dashboard</Link>
              <Link href="/login" className="hover:underline">Login</Link>
              <Link href="/register" className="hover:underline">Register</Link>
            </div>
          </nav>
          <main className="min-h-screen p-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
