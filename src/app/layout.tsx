import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white min-h-screen font-sans">
        {/* Navbar */}
        <header className="bg-black/80 backdrop-blur-md sticky top-0 z-50">
          <nav className="flex justify-between items-center px-8 py-4">
            <h1 className="text-2xl font-bold tracking-wide text-pink-400">LensCraft</h1>
            <ul className="flex gap-6 text-lg font-medium">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="px-8 py-12">{children}</main>

        {/* Footer */}
        <footer className="bg-black text-center py-6 mt-12">
          <p className="text-gray-400">© 2025 LensCraft Photography. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
