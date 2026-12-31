// RootLayout places this footer below every page.
export default function Footer() {
  // The links stack on phones and sit side by side on wider screens.
  return (
    <footer className="bg-stone-950 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 sm:flex-row sm:justify-between">
        <p>RentNest · Dhaka, Bangladesh</p>

        {/* 🟢 TRIGGER — mailto opens the visitor's email app with the address filled in. */}
        <a href="mailto:sayemhasan4700@gmail.com">Email support</a>

        {/* 🟢 TRIGGER — A regular link opens this project's GitHub repository. */}
        <a href="https://github.com/SayemHasan74/rentnest_frontend_revamped">Frontend source</a>
      </div>
    </footer>
  );
}
