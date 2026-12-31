// Import the stylesheet once so every page gets the same base styles.
import "./globals.css";

// Import the two components we want to reuse on every page.
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Next.js wraps each page in this layout. The page content arrives as children.
// React.ReactNode is the TypeScript type for content that React can display.

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The body fills the screen. The main area grows to push the footer down.
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        {/* The header stays at the top while the visitor scrolls. */}
        <header className="sticky top-0 border-b border-stone-300 bg-white">
          <Navbar />
        </header>

        {/* Next.js puts the current page here, between the shared components. */}
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
