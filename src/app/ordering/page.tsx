"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart, type CartItem } from "../../lib/cart";

const bases = [
  { name: "Classic Hand Tossed", price: 50 },
  { name: "Thin Crust", price: 60 },
  { name: "Cheese Burst", price: 90 },
  { name: "Wheat Base", price: 70 },
  { name: "Pan Base", price: 65 },
];

const sauces = [
  { name: "Classic Tomato", price: 20 },
  { name: "Spicy Red", price: 25 },
  { name: "Pesto", price: 40 },
  { name: "Barbecue", price: 30 },
  { name: "Creamy Garlic", price: 35 },
];

const vegetables = [
  { name: "Onion", price: 15 },
  { name: "Capsicum", price: 20 },
  { name: "Sweet Corn", price: 25 },
  { name: "Olives", price: 30 },
  { name: "Mushroom", price: 30 },
];

export default function OrderingPage() {
  const [cart, setCart] = useCart();
  const [base, setBase] = useState(bases[0].name);
  const [sauce, setSauce] = useState(sauces[0].name);
  const [cheese, setCheese] = useState(true);
  const [selectedVegetables, setSelectedVegetables] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const customPizzaPrice = useMemo(() => {
    const basePrice = bases.find((item) => item.name === base)?.price ?? 0;
    const saucePrice =
      sauces.find((item) => item.name === sauce)?.price ?? 0;

    const vegetablesPrice = selectedVegetables.reduce((total, name) => {
      return total + (vegetables.find((item) => item.name === name)?.price ?? 0);
    }, 0);

    return basePrice + saucePrice + vegetablesPrice + (cheese ? 50 : 0);
  }, [base, sauce, cheese, selectedVegetables]);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function toggleVegetable(name: string) {
    setSelectedVegetables((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  function addCustomPizza() {
    const details = [
      base,
      sauce,
      cheese ? "Extra cheese" : "No extra cheese",
      ...selectedVegetables,
    ].join(", ");

    const item: CartItem = {
      id: `custom-${Date.now()}`,
      name: "Custom Pizza",
      price: customPizzaPrice,
      quantity: 1,
      description: details,
    };

    setCart((current) => [...current, item]);
    setMessage("Your custom pizza has been added to the cart.");
  }

  function changeQuantity(id: string, change: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/landing" className="text-2xl font-extrabold text-orange-600">
            PizzaHub 🍕
          </Link>

          <Link
            href="/dashboard"
            className="font-semibold text-orange-700 hover:text-orange-900"
          >
            ← Back to Menu
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <p className="font-bold uppercase tracking-widest text-orange-600">
            Make it yours
          </p>

          <h1 className="mt-2 text-3xl font-black">Build Your Pizza</h1>

          <p className="mt-2 text-gray-600">
            Select your favourite ingredients.
          </p>

          {message && (
            <p role="status" className="mt-5 rounded-lg bg-green-50 p-3 text-green-800">
              {message}
            </p>
          )}

          <div className="mt-7">
            <label htmlFor="base" className="mb-2 block font-bold">
              1. Choose your base
            </label>

            <select
              id="base"
              value={base}
              onChange={(event) => setBase(event.target.value)}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500"
            >
              {bases.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name} — ₹{item.price}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            <label htmlFor="sauce" className="mb-2 block font-bold">
              2. Choose your sauce
            </label>

            <select
              id="sauce"
              value={sauce}
              onChange={(event) => setSauce(event.target.value)}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500"
            >
              {sauces.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name} — ₹{item.price}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 font-bold">3. Cheese</legend>

            <label className="flex items-center gap-3 rounded-xl border border-gray-200 p-4">
              <input
                type="checkbox"
                checked={cheese}
                onChange={(event) => setCheese(event.target.checked)}
                className="h-5 w-5 accent-orange-600"
              />
              <span className="flex-1">Extra cheese</span>
              <span className="font-semibold">₹50</span>
            </label>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="mb-3 font-bold">4. Choose vegetables</legend>

            <div className="space-y-3">
              {vegetables.map((item) => (
                <label
                  key={item.name}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 p-4"
                >
                  <input
                    type="checkbox"
                    checked={selectedVegetables.includes(item.name)}
                    onChange={() => toggleVegetable(item.name)}
                    className="h-5 w-5 accent-orange-600"
                  />
                  <span className="flex-1">{item.name}</span>
                  <span className="font-semibold">₹{item.price}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 rounded-xl bg-orange-50 p-5">
            <p className="text-gray-600">Your custom pizza price</p>
            <p className="mt-1 text-3xl font-black text-orange-700">
              ₹{customPizzaPrice}
            </p>

            <button
              type="button"
              onClick={addCustomPizza}
              className="mt-4 w-full rounded-xl bg-orange-600 px-5 py-3 font-bold text-white transition hover:bg-orange-700"
            >
              Add Custom Pizza to Cart
            </button>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-extrabold">Your Cart</h2>
          <p className="mt-1 text-gray-500">{cartCount} item(s)</p>

          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-5xl">🛒</p>
              <p className="mt-4 font-bold">Your cart is empty</p>
              <p className="mt-2 text-sm text-gray-500">
                Add a pizza from the menu or build your own.
              </p>

              <Link
                href="/dashboard"
                className="mt-5 inline-block rounded-xl bg-orange-600 px-5 py-3 font-bold text-white hover:bg-orange-700"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <>
              <div className="mt-5 space-y-5">
                {cart.map((item) => (
                  <article
                    key={item.id}
                    className="border-b border-gray-100 pb-5 last:border-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{item.name}</h3>
                        {item.description && (
                          <p className="mt-1 text-sm leading-5 text-gray-500">
                            {item.description}
                          </p>
                        )}
                        <p className="mt-2 font-semibold">
                          ₹{item.price} each
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-sm font-semibold text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="h-9 w-9 rounded-lg border border-gray-300 font-bold hover:bg-gray-100"
                        >
                          −
                        </button>

                        <span className="min-w-5 text-center font-bold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="h-9 w-9 rounded-lg border border-gray-300 font-bold hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-extrabold">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t pt-5">
                <span className="text-lg font-bold">Subtotal</span>
                <span className="text-2xl font-black">₹{cartTotal}</span>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Delivery charges and applicable taxes are not included.
              </p>

              <Link
                href="/payment"
                className="mt-5 block rounded-xl bg-orange-600 px-5 py-3.5 text-center font-bold text-white transition hover:bg-orange-700"
              >
                Proceed to Checkout →
              </Link>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}