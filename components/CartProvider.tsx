"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { CartContextValue, CartItem, Order } from "@/lib/types";
import { X, Minus, Plus, CheckCircle2 } from "lucide-react";

const STORAGE_KEY = "dt_cart_v1";
const ORDERS_KEY = "dt_orders_v1";

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { items?: CartItem[] };
    return Array.isArray(parsed.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, updatedAt: Date.now() }));
  } catch {}
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setView] = useState<"cart" | "orders">("cart");

  // hydrate from localStorage once on mount
  useEffect(() => {
    setItems(readCart());
    // hydrate orders
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { orders?: Order[] };
        setOrders(parsed.orders || []);
      }
    } catch {}
    setHydrated(true);
  }, []);

  // persist on change
  useEffect(() => {
    if (!hydrated) return;
    writeCart(items);
  }, [items, hydrated]);

  const count = useMemo(() => items.reduce((s, it) => s + it.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.quantity, 0), [items]);

  const value: CartContextValue = {
    items,
    count,
    subtotal,
    isOpen,
    orders,
    open: () => setOpen(true),
    close: () => setOpen(false),
    toggle: () => setOpen((v) => !v),
    addItem: (item, quantity = 1) => {
      setItems((prev) => {
        const i = prev.findIndex((p) => p.id === item.id);
        if (i >= 0) {
          const copy = [...prev];
          copy[i] = { ...copy[i], quantity: copy[i].quantity + quantity };
          return copy;
        }
        return [...prev, { ...item, quantity }];
      });
    },
    removeItem: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
    updateQty: (id, quantity) =>
      setItems((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: Math.max(1, quantity) } : p))),
    clear: () => setItems([]),
    placeOrder: (meta) => {
      if (items.length === 0) return null;
      const order: Order = {
        id: `ORD-${Date.now()}`,
        items: items.map((i) => ({ ...i })),
        subtotal,
        createdAt: Date.now(),
        status: "placed",
        name: meta?.name,
        phone: meta?.phone,
        notes: meta?.notes,
      };
      try {
        const nextOrders = [order, ...orders];
        localStorage.setItem(ORDERS_KEY, JSON.stringify({ orders: nextOrders, updatedAt: Date.now() }));
        setOrders(nextOrders);
        setLastOrder(order);
        setItems([]);
        setView("orders");
        return order;
      } catch {
        return null;
      }
    },
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartSheet
        view={view}
        setView={setView}
        lastOrder={lastOrder}
        clearLast={() => setLastOrder(null)}
      />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

function CartSheet({
  view,
  setView,
  lastOrder,
}: {
  view: "cart" | "orders";
  setView: (v: "cart" | "orders") => void;
  lastOrder: Order | null;
  clearLast: () => void;
}) {
  const { isOpen, close, items, subtotal, updateQty, removeItem, clear, placeOrder, orders } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "visible" : "invisible"}`}
      aria-hidden={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />

      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b px-4 py-4">
          <div className="flex items-center gap-3 font-semibold">
            <button
              className={`rounded-full px-3 py-1 text-sm ${view === "cart" ? "bg-rose-600 text-white" : " bg-black/50 text-white "}`}
              onClick={() => setView("cart")}
            >
              Cart
            </button>
            <button
              className={`rounded-full px-3 py-1 text-sm ${view === "orders" ? "bg-rose-600 text-white" : "bg-black/50 text-white"}`}
              onClick={() => setView("orders")}
            >
              Orders
            </button>
          </div>
          <button onClick={close} aria-label="Close cart" className="rounded p-2 hover:bg-neutral-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex h-[calc(100%-200px)] flex-col overflow-y-auto p-4">
          {view === "cart" && lastOrder && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-green-600" /> Order placed
              </div>
              <div className="mt-1">Show this ID at pickup: <span className="font-mono font-semibold">{lastOrder.id}</span></div>
              <div className="mt-1 text-xs text-green-700">Saved offline on this device.</div>
            </div>
          )}
          {view === "cart" ? (
            items.length === 0 ? (
              <p className="text-sm text-neutral-600">Your cart is empty.</p>
            ) : (
              <ul className="space-y-4">
                {items.map((it) => (
                  <li key={it.id} className="flex items-center gap-3">
                    <div className="relative h-16 w-16 overflow-hidden rounded border">
                      <Image src={it.image} alt={it.title} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{it.title}</div>
                      <div className="text-xs text-neutral-500">${it.price.toFixed(2)}</div>
                      <div className="mt-1 inline-flex items-center gap-2">
                        <button
                          className="rounded border px-2 py-1 text-sm hover:bg-neutral-50"
                          onClick={() => updateQty(it.id, it.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[2ch] text-center text-sm">{it.quantity}</span>
                        <button
                          className="rounded border px-2 py-1 text-sm hover:bg-neutral-50"
                          onClick={() => updateQty(it.id, it.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          className="ml-2 rounded border px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                          onClick={() => removeItem(it.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-sm font-semibold">${(it.price * it.quantity).toFixed(2)}</div>
                  </li>
                ))}
              </ul>
            )
          ) : (
            orders.length === 0 ? (
              <p className="text-sm text-neutral-600">No orders yet. Place an order from the cart.</p>
            ) : (
              <ul className="space-y-4">
                {orders.map((o) => (
                  <li key={o.id} className="rounded-lg border p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm text-neutral-500">Order ID</div>
                      <div className="font-mono text-sm font-semibold">{o.id}</div>
                      <div className="text-xs capitalize text-green-700">{o.status}</div>
                      <div className="text-xs text-neutral-600">{new Date(o.createdAt).toLocaleString()}</div>
                      <div className="text-sm font-semibold">${o.subtotal.toFixed(2)}</div>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {o.items.map((it) => (
                        <div key={it.id} className="flex items-center gap-2 rounded border p-2">
                          <div className="relative h-10 w-10 overflow-hidden rounded">
                            <Image src={it.image} alt={it.title} fill sizes="40px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-medium">{it.title}</div>
                            <div className="text-[11px] text-neutral-500">Qty: {it.quantity}</div>
                          </div>
                          <div className="text-xs font-semibold">${(it.price * it.quantity).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-4">
          {view === "cart" ? (
            <>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  className="flex-1 rounded-full bg-red-600 px-4 py-2 text-white hover:bg-rose-700 disabled:opacity-50"
                  onClick={() => {
                    const order = placeOrder();
                    if (order) {
                      // switched to orders view
                    }
                  }}
                  disabled={items.length === 0}
                >
                  Place Order
                </button>
                <button className="rounded-full border px-4 py-2 text-sm hover:bg-neutral-50" onClick={clear}>
                  Clear
                </button>
              </div>
              <p className="mt-2 text-[11px] text-neutral-500">
                MVP note: Orders are stored locally. Show this screen at the counter to complete your pickup.
              </p>
            </>
          ) : (
            <div className="flex items-center justify-between text-xs text-neutral-600">
              <span>Orders are stored on this device (local)</span>
              <button className="rounded-full border px-3 py-1 text-xs hover:bg-neutral-50" onClick={() => setView("cart")}>
                Back to Cart
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
