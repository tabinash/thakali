"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star, ArrowRight } from "lucide-react";
import { useCart } from "@/components/CartProvider";

type Dish = {
  id: string;
  title: string;
  cuisine: string;
  category: string; // Nepali categories
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  badge?: string;
};

const npCategories = [
  "All",
  "Dumpling",
  "Traditional Meal",
  "Grill",
  "Cultural Meal",
  "Curry",
  "Breakfast",
  "Salad",
  "Snack",
  "Dessert",
  "Soup",
] as const;

const nepaliDishes: Dish[] = [
  {
    id: "np-1",
    title: "Chicken Momo Platter",
    cuisine: "Nepali Cuisine",
    category: "Dumpling",
    image:
      "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1200&auto=format&fit=crop",
    price: 42,
    originalPrice: 54,
    rating: 4.8,
    badge: "Best Seller",
  },
  {
    id: "np-2",
    title: "Thakali Khana Set",
    cuisine: "Nepali Cuisine",
    category: "Traditional Meal",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1200&auto=format&fit=crop",
    price: 69,
    originalPrice: 85,
    rating: 4.9,
  },
  {
    id: "np-3",
    title: "Buff Sekuwa",
    cuisine: "Nepali Cuisine",
    category: "Grill",
    image:
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200&auto=format&fit=crop",
    price: 58,
    originalPrice: 72,
    rating: 4.7,
  },
  {
    id: "np-4",
    title: "Newari Khaja Set",
    cuisine: "Nepali Cuisine",
    category: "Cultural Meal",
    image:
      "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200&auto=format&fit=crop",
    price: 66,
    originalPrice: 82,
    rating: 4.8,
  },
  {
    id: "np-5",
    title: "Aloo Tama Bodi Curry",
    cuisine: "Nepali Cuisine",
    category: "Curry",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    price: 48,
    originalPrice: 59,
    rating: 4.6,
  },
  {
    id: "np-6",
    title: "Sel Roti with Achar",
    cuisine: "Nepali Cuisine",
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=1200&auto=format&fit=crop",
    price: 36,
    originalPrice: 45,
    rating: 4.7,
  },
  {
    id: "np-7",
    title: "Gundruk Sadeko",
    cuisine: "Nepali Cuisine",
    category: "Salad",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
    price: 38,
    originalPrice: 47,
    rating: 4.5,
  },
  {
    id: "np-8",
    title: "Chatamari",
    cuisine: "Nepali Cuisine",
    category: "Snack",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop",
    price: 44,
    originalPrice: 55,
    rating: 4.6,
  },
  {
    id: "np-9",
    title: "Yomari",
    cuisine: "Nepali Cuisine",
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop",
    price: 39,
    originalPrice: 48,
    rating: 4.8,
  },
  {
    id: "np-10",
    title: "Kwati (Mixed Bean Soup)",
    cuisine: "Nepali Cuisine",
    category: "Soup",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop",
    price: 46,
    originalPrice: 58,
    rating: 4.7,
  },
];

export default function RegularFoodSection() {
  const { addItem } = useCart();
  const [active, setActive] = useState<(typeof npCategories)[number]>("All");

  const items = useMemo(() => {
    if (active === "All") return nepaliDishes;
    return nepaliDishes.filter((d) => d.category === active);
  }, [active]);

  return (
    <section className="py-8 sm:py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6">
        {/* Heading + See all */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900">
            Nepali Regular Food
          </h2>
          <Link
            href="/menu?cuisine=nepali"
            className="inline-flex items-center gap-2 text-sm font-medium text-rose-600 hover:text-rose-700 w-fit"
          >
            See All Product <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tabs: Nepali categories only - larger text on mobile */}
        <div className="-mx-2 mb-6 sm:mb-8 overflow-x-auto pb-2">
          <div className="mx-2 inline-flex gap-3">
            {npCategories.map((c) => {
              const isActive = c === active;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={[
                    "rounded-full px-4 py-2 text-sm font-semibold transition shadow-sm whitespace-nowrap",
                    "border",
                    isActive
                      ? "border-rose-500 bg-rose-500 text-white"
                      : "border-neutral-200 bg-neutral-100 text-neutral-700 hover:border-neutral-300",
                  ].join(" ")}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards: 2 on mobile, 3 on md, 4 on lg - consistent sizing */}
        <div className=" mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
          {items.map((dish) => (
            <article
              key={dish.id}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {dish.badge && (
                <div className="absolute left-2 top-2 sm:left-3 sm:top-3 z-10 rounded-md bg-amber-400/90 px-2 py-1 text-xs font-semibold text-neutral-900">
                  {dish.badge}
                </div>
              )}

              <button
                aria-label="Save"
                className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 rounded-full bg-white/90 p-2 text-neutral-600 shadow-sm backdrop-blur transition hover:text-rose-600"
              >
                <Heart className="h-4 w-4" />
              </button>

              <div className="relative">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  width={800}
                  height={600}
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  className="h-32 sm:h-40 md:h-48 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  priority={false}
                />
              </div>

              <div className="p-2 sm:p-3 md:p-4">
                <p className="text-xs text-neutral-500">{dish.category}</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-neutral-900 leading-tight">
                  {dish.title}
                </h3>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    onClick={() =>
                      addItem({ id: dish.id, image: dish.image, price: dish.price, title: dish.title }, 1)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-300 px-2.5 py-1.5 sm:px-3 text-xs font-medium text-neutral-700 transition hover:border-rose-500 hover:text-rose-600 w-full sm:w-auto"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>

                  <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="h-4 w-4 fill-amber-400" />
                      <span className="text-xs font-semibold text-neutral-700">
                        {dish.rating.toFixed(1)}
                      </span>
                    </div>
                    <div className="text-right">
                      {dish.originalPrice && (
                        <div className="text-[11px] text-neutral-400 line-through">
                          ${dish.originalPrice.toFixed(2)}
                        </div>
                      )}
                      <div className="text-sm font-bold text-neutral-900">
                        ${dish.price.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}