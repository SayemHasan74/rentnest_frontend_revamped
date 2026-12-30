// Import the stylesheet once so every page gets the same base styles.
import "./globals.css";

// Next.js wraps each page in this layout. The page content arrives as children.
// React.ReactNode is the TypeScript type for content that React can display.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The layout supplies the HTML document. On /, children displays HomePage.
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
