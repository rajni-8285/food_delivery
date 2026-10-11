"use client";

import Link from "next/link";
import { useLastOrder } from "../../lib/cart";

export default function SuccessPage() {
  const order = useLastOrder();

  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 px-5 py-12 text-gray-900">
      <section className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-lg md:p-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
          ✓
        </div>

        <p className="mt-6 font-bold uppercase tracking-widest text-green-700">
          Order Confirmation
        </p>

        <h1 className="mt-3 text-3xl font-black md:text-4xl">
          Thank you!
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          {order
            ? `Your demo order has been placed, ${order.customer.name}.`
            : "Your order confirmation will appear here after you place an order."}
        </p>

        {order && (
          <div className="mt-7 rounded-2xl bg-gray-50 p-5 text-left">
            <div className="flex justify-between gap-4 border-b pb-3">
              <span className="text-gray-500">Order ID</span>
              <span className="font-bold">{order.orderId}</span>
            </div>

            <div className="flex justify-between gap-4 border-b py-3">
              <span className="text-gray-500">Items</span>
              <span className="font-bold">
                {order.items.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="flex justify-between gap-4 pt-3">
              <span className="text-gray-500">Total</span>
              <span className="text-xl font-black text-orange-700">
                ₹{order.total}
              </span>
            </div>
          </div>
        )}

        <p className="mt-6 text-sm leading-6 text-gray-500">
          This is a frontend demo. No real payment has been taken, and the
          order has not been sent to a backend or restaurant.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="rounded-xl bg-orange-600 px-6 py-3 font-bold text-white hover:bg-orange-700"
          >
            Order More Pizza
          </Link>

          <Link
            href="/landing"
            className="rounded-xl border border-gray-300 px-6 py-3 font-bold hover:bg-gray-50"
          >
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}