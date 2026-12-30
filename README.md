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
