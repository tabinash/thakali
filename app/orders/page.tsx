"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Order } from "@/lib/types";

const ORDERS_KEY = "dt_orders_v1";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { orders?: Order[] };
      setOrders(parsed.orders || []);
    } catch {}
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">Your Orders</h1>
          <Link href="/" className="text-sm font-medium text-rose-600 hover:text-rose-700">← Back to Home</Link>
        </div>

        {orders.length === 0 ? (
          <p className="text-neutral-600">No orders placed yet. Add some dishes and place an order from the cart.</p>
        ) : (
          <ul className="space-y-6">
            {orders.map((o) => (
              <li key={o.id} className="rounded-xl border p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm text-neutral-500">Order ID</div>
                    <div className="font-mono text-base font-semibold">{o.id}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-500">Status</div>
                    <div className="text-sm font-semibold capitalize">{o.status}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-500">Placed</div>
                    <div className="text-sm">{new Date(o.createdAt).toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-neutral-500">Subtotal</div>
                    <div className="text-sm font-semibold">${o.subtotal.toFixed(2)}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {o.items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 rounded-lg border p-3">
                      <div className="relative h-14 w-14 overflow-hidden rounded">
                        <Image src={it.image} alt={it.title} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">{it.title}</div>
                        <div className="text-xs text-neutral-500">Qty: {it.quantity}</div>
                      </div>
                      <div className="text-sm font-semibold">${(it.price * it.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
