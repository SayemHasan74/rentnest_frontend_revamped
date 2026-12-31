// Next.js displays this page inside RootLayout when someone visits /about.
export default function AboutPage() {
  // The layout already provides the navigation, spacing and footer.
  return (
    <section>
      <h1 className="text-4xl font-bold">About RentNest</h1>
      <p className="mt-4 text-lg">
        RentNest connects tenants looking for a home in Dhaka with landlords
        who have a property to rent.
      </p>
      <p className="mt-4 text-lg">
        Tenants can compare listings and propose a move-in date. Landlords
        review each request before the tenant pays.
      </p>
    </section>
  );
}
