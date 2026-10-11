"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { saveLastOrder, useCart } from "../../lib/cart";

export default function PaymentPage() {
  const router = useRouter();
  const [cart, setCart] = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryCharge;

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty. Please add a pizza first.");
      return;
    }

    const order = {
      orderId: `PZ-${Date.now()}`,
      customer: { name, email, phone, address },
      items: cart,
      total,
      createdAt: new Date().toISOString(),
    };

    saveLastOrder(order);
    setCart([]);
    router.push("/success");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <Link href="/dashboard" className="font-bold text-orange-700 hover:text-orange-900">
          ← Continue Shopping
        </Link>

        <h1 className="mt-5 text-3xl font-black md:text-4xl">
          Checkout
        </h1>

        <p className="mt-2 text-gray-600">
          Enter your delivery details to place your demo order.
        </p>

        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-red-700">
            {error}
          </p>
        )}

        {cart.length === 0 && (
          <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-5">
            <p className="font-semibold">Your cart is currently empty.</p>
            <Link
              href="/dashboard"
              className="mt-2 inline-block font-bold text-orange-700 underline"
            >
              Go to menu
            </Link>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <form
            onSubmit={placeOrder}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8"
          >
            <h2 className="text-xl font-extrabold">Delivery Details</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block font-semibold">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-semibold">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block font-semibold">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="address" className="mb-2 block font-semibold">
                  Delivery address
                </label>
                <textarea
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  required
                  minLength={8}
                  rows={4}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="House number, street, sector, city and PIN code"
                  className="w-full resize-y rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="mt-7 w-full rounded-xl bg-orange-600 px-5 py-3.5 font-bold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Place Demo Order · ₹{total}
            </button>

            <p className="mt-3 text-xs leading-5 text-gray-500">
              Demo only: this button does not charge money or process a real
              payment.
            </p>
          </form>

          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-extrabold">Order Summary</h2>

            {cart.length === 0 ? (
              <p className="mt-5 text-gray-500">No items in your cart.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 space-y-3 border-t pt-5">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>₹{deliveryCharge}</span>
              </div>

              <div className="flex justify-between border-t pt-4 text-lg font-extrabold">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}