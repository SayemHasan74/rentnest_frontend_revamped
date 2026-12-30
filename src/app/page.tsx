// Next.js uses this function when someone visits the home address (/).
// A React component is a function that returns what to show on the screen.
export default function HomePage() {
  // This is an ordinary TypeScript variable. JSX can display it using {city}.
  const city = "Dhaka";

  // The HTML-like code below is JSX. Next.js puts it inside layout.tsx.
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      {/* className applies Tailwind styles to the text. */}
      <p className="font-bold text-emerald-800">RentNest</p>

      {/* The heading reads the city from the variable above. */}
      <h1 className="mt-5 text-5xl font-bold tracking-tight">
        Find a home in {city}.
      </h1>

      {/* This paragraph explains what visitors can do on RentNest. */}
      <p className="mt-4 text-lg text-stone-600">
        Compare monthly rent, explore neighborhoods and contact landlords.
      </p>
    </main>
  );
}
