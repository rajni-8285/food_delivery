import Link from "next/link";

const features = [
  {
    icon: "🍕",
    title: "Fresh Pizza",
    description: "Freshly prepared pizzas with delicious toppings.",
  },
  {
    icon: "🧀",
    title: "Your Own Recipe",
    description: "Choose your base, sauce, cheese and vegetables.",
  },
  {
    icon: "🚚",
    title: "Easy Ordering",
    description: "Choose your pizza and review your order easily.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-orange-50 text-gray-900">
      <nav className="flex items-center justify-between px-6 py-5 md:px-12">
        <Link href="/landing" className="text-2xl font-extrabold text-orange-600">
          PizzaHub 🍕
        </Link>

        <Link
          href="/dashboard"
          className="rounded-full bg-orange-600 px-5 py-2.5 font-semibold text-white transition hover:bg-orange-700"
        >
          Order Now
        </Link>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
        <div>
          <p className="mb-4 font-bold uppercase tracking-widest text-orange-600">
            Welcome to PizzaHub
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Your Pizza.
            <span className="block text-orange-600">Your Way.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Discover your favourite flavours or create a pizza that matches
            your taste.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="rounded-xl bg-orange-600 px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-orange-700"
            >
              Explore Menu →
            </Link>

            <Link
              href="/ordering"
              className="rounded-xl border border-orange-300 bg-white px-7 py-3.5 font-bold text-orange-700 transition hover:bg-orange-100"
            >
              Build Your Pizza
            </Link>
          </div>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-linear-to-br from-orange-200 via-orange-100 to-yellow-100 p-8">
          <div className="text-center">
            <div className="text-9xl" role="img" aria-label="Pizza">
              🍕
            </div>
            <p className="mt-5 text-xl font-bold text-orange-800">
              Made for your cravings
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Why choose PizzaHub?
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-orange-100 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="mt-4 text-xl font-bold">{feature.title}</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-6 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PizzaHub. Made with ❤️ for pizza lovers.
      </footer>
    </main>
  );
}