// The menu reacts to clicks in the browser, so this is a Client Component.
"use client";

// Link handles navigation. useState lets React remember whether the menu is open.
import Link from "next/link";
import { useState } from "react";

// RootLayout displays this component above every page.
export default function Navbar() {
  // Start with the mobile menu closed. false means closed, true means open.
  const [isOpen, setIsOpen] = useState(false);

  // The Menu button calls this function each time you click it.
  function toggleMenu() {
    // 🔥 ACTION — Flip the value. React runs Navbar again with the new value.
    setIsOpen(!isOpen);
  }

  // Each link calls this function when clicked.
  function closeMenu() {
    // 🔥 ACTION — Hide the mobile menu after a choice.
    setIsOpen(false);
  }

  // On phones, show or hide the links. On wider screens, sm:flex keeps them visible.
  const mobileDisplay = isOpen ? "flex" : "hidden";

  // The brand, button and links share one row until the phone menu opens.
  return (
    <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-6 py-4">
      {/* 🟢 TRIGGER — Clicking the brand returns to the home page. */}
      <Link href="/" onClick={closeMenu} className="text-xl font-bold text-emerald-800">
        RentNest
      </Link>

      {/* 🟢 TRIGGER — React calls toggleMenu on click. sm:hidden hides this button on wider screens. */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-controls="page-links"
        className="rounded-md border px-4 py-2 sm:hidden"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      {/* 🟢 TRIGGER — Each href tells Next.js which page to open. */}
      <div id="page-links" className={`${mobileDisplay} w-full flex-col sm:flex sm:w-auto sm:flex-row sm:gap-6`}>
        <Link href="/" onClick={closeMenu}>Home</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link href="/help" onClick={closeMenu}>Help</Link>
      </div>
    </nav>
  );
}
