// Next.js displays this page inside RootLayout when someone visits /help.
export default function HelpPage() {
  // Each question is a heading followed by its answer.
  return (
    <section>
      <h1 className="text-4xl font-bold">Rental help</h1>

      {/* Explain what a tenant needs before requesting a home. */}
      <h2 className="mt-8 text-xl font-bold">What goes in a rental request?</h2>
      <p className="mt-2">
        Choose a move-in date and a rental period of 1 to 60 months.
        You can also include a message for the landlord.
      </p>

      {/* Explain the order of approval and payment. */}
      <h2 className="mt-8 text-xl font-bold">When do I pay?</h2>
      <p className="mt-2">
        Wait for the landlord to approve your request. You can then pay
        through Stripe. Your rental becomes active once payment is confirmed.
      </p>
    </section>
  );
}
