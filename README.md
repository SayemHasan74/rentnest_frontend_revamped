# RentNest · Part 1

**Goal** — Explain how the word “Dhaka” gets from TypeScript to your browser.

Open a terminal in this folder and run `npm run dev` if the server is stopped.
Open the Local URL printed in the terminal. Press Ctrl+C to stop the server.
This page works without the backend.

## Start with the screen

1. Open [page.tsx](src/app/page.tsx). Read `HomePage` like any TypeScript function.
   `export default` makes it the main export of this file. Next.js finds it because
   the file is named `page.tsx` inside `src/app`. This page lives at `/`.
2. Look at `return`. The HTML-like part is **JSX**. A `.tsx` file lets TypeScript
   and JSX live together. `main` holds the main content, `h1` is the main heading,
   and each `p` is a paragraph. The braces in `{city}` read a TypeScript value.
3. Open [layout.tsx](src/app/layout.tsx). Next.js supplies the page as the
   `children` input. The layout places it inside the document's body.
   You never need to call HomePage() yourself.
4. Follow the import to [globals.css](src/app/globals.css).
   The body sets the background and default text color. Tailwind provides small
   CSS classes. For example, `mt-5` adds space above the heading and
   `font-bold` makes the letters thicker.

## Try it

Change only "Dhaka" to "Sylhet" in page.tsx. Predict which line on screen
will change, then save and look. Change it back. Next, remove `font-bold`
from the heading, save, observe the difference and undo the edit.

## Setup files for later

- `package.json` lists packages and commands. Running `npm run dev` starts `next dev`.
- `postcss.config.mjs` connects Tailwind to Next.js. `tsconfig.json` configures TypeScript.
- npm generates `package-lock.json`. Next.js generates `next-env.d.ts` and `.next`.
  You can skip reading generated files.
- `.gitignore` excludes generated output, installed packages and local settings.

## Viva practice

**What is a React component?** A function like HomePage that describes what to display.

**How does Next.js know which page to show?** It matches the URL to the folders
under src/app. The page.tsx directly inside src/app handles the root URL.

**Why have a layout?** It wraps the page. In Part 2 we can add navigation once
in the layout and share it across pages.

## Part 2 · One layout, three pages

Open [layout.tsx](src/app/layout.tsx). Read the three pieces in screen order.
The navbar and footer stay in place. Only `children` changes when you choose
Home, About or Help. For example, `href="/help"` opens [help/page.tsx](src/app/help/page.tsx).

### Trace one click

Narrow the browser window until you see Menu. In [Navbar.tsx](src/components/Navbar.tsx),
follow these steps.

1. **Before the click**, `useState(false)` starts the menu closed. React remembers
   the value in `isOpen` between renders.
2. **Click Menu.** The button's `onClick={toggleMenu}` tells React which function
   to call. There are no parentheses because we want React to wait for the click.
3. **Find the action.** `setIsOpen(!isOpen)` asks React to change false to true,
   or true to false. The `!` works like Python's `not`.
4. **Watch the result.** React runs Navbar again. When `isOpen` is true,
   `mobileDisplay` becomes `"flex"` and the links appear. Choose Help.
   The link opens /help and `closeMenu` sets the menu back to false.

On larger screens, Tailwind's `sm:flex` keeps links visible and `sm:hidden`
hides the button. Try resizing the window to see this change.

### Viva practice

**Why does only Navbar need "use client"?** Its button responds to clicks and
remembers a value. The footer only displays ordinary links.

**Why put the navbar in the layout?** One edit updates the navigation on all three pages.
