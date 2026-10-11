"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart, type CartItem } from "../../lib/cart";

type Pizza = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Veg" | "Non-Veg";
  emoji: string;
};

const pizzas: Pizza[] = [
  {
    id: "margherita",
    name: "Margherita",
    description: "Classic cheese, tomato sauce and herbs.",
    price: 199,
    category: "Veg",
    emoji: "🍕",
  },
  {
    id: "farmhouse",
    name: "Farmhouse",
    description: "Onion, capsicum, tomato and cheese.",
    price: 299,
    category: "Veg",
    emoji: "🍕",
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    description: "Paneer tikka, capsicum and spicy sauce.",
    price: 329,
    category: "Veg",
    emoji: "🧀",
  },
  {
    id: "corn-cheese",
    name: "Corn Cheese",
    description: "Sweet corn with creamy melted cheese.",
    price: 249,
    category: "Veg",
    emoji: "🌽",
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    description: "Chicken tikka with a smoky flavour.",
    price: 379,
    category: "Non-Veg",
    emoji: "🍗",
  },
  {
    id: "pepperoni",
    name: "Pepperoni Pizza",
    description: "Pepperoni, cheese and rich tomato sauce.",
    price: 399,
    category: "Non-Veg",
    emoji: "🍕",
  },
];

const categories = ["All", "Veg", "Non-Veg"] as const;

export default function DashboardPage() {
  const [cart, setCart] = useCart();
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All");
  const [message, setMessage] = useState("");

  const filteredPizzas = useMemo(() => {
    return pizzas.filter((pizza) => {
      const matchesSearch =
        pizza.name.toLowerCase().includes(search.toLowerCase()) ||
        pizza.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || pizza.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(pizza: Pizza) {
    const item: CartItem = {
      id: pizza.id,
      name: pizza.name,
      price: pizza.price,
      quantity: 1,
      description: pizza.description,
    };

    setCart((current) => {
      const existing = current.find((entry) => entry.id === pizza.id);

      if (existing) {
        return current.map((entry) =>
          entry.id === pizza.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }

      return [...current, item];
    });

    setMessage(`${pizza.name} added to your cart.`);
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 border-b bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/landing" className="text-2xl font-extrabold text-orange-600">
            PizzaHub 🍕
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/ordering"
              className="hidden rounded-lg px-3 py-2 font-semibold text-gray-700 hover:bg-orange-50 sm:block"
            >
              Custom Pizza
            </Link>

            <Link
              href="/ordering"
              className="rounded-xl bg-orange-600 px-4 py-2.5 font-bold text-white hover:bg-orange-700"
            >
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-linear-to-r from-orange-600 to-red-500 px-5 py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold uppercase tracking-widest text-orange-100">
            Freshly made for you
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            Find your favourite pizza
          </h1>

          <p className="mt-4 max-w-xl text-orange-50">
            Choose from our menu or make your own pizza.
          </p>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search pizza..."
            aria-label="Search pizzas"
            className="mt-7 w-full max-w-lg rounded-xl border border-white/40 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-4 focus:ring-orange-200"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold">Our Menu</h2>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  category === item
                    ? "bg-orange-600 text-white"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {message && (
          <p
            role="status"
            className="mb-5 rounded-lg bg-green-50 p-3 text-green-800"
          >
            {message}
          </p>
        )}

        {filteredPizzas.length === 0 ? (
          <p className="rounded-xl bg-white p-8 text-center text-gray-600">
            No pizzas found. Try another search.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPizzas.map((pizza) => (
              <article
                key={pizza.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-44 items-center justify-center bg-orange-100 text-8xl">
                  {pizza.emoji}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-extrabold">{pizza.name}</h3>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                      {pizza.category}
                    </span>
                  </div>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                    {pizza.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xl font-extrabold">
                      ₹{pizza.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => addToCart(pizza)}
                      className="rounded-xl bg-orange-600 px-4 py-2.5 font-bold text-white hover:bg-orange-700"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="fixed inset-x-0 bottom-0 border-t bg-white p-4 shadow-lg sm:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500">{cartCount} item(s)</p>
            <p className="font-extrabold">₹{cartTotal}</p>
          </div>

          <Link
            href="/ordering"
            className="rounded-xl bg-orange-600 px-5 py-3 font-bold text-white"
          >
            View Cart →
          </Link>
        </div>
      </div>

      <footer className="px-5 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PizzaHub
      </footer>
    </main>
  );
}