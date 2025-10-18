"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Category = {
  id: string;
  name: string;
  image: string;
  href: string;
};

const categories: Category[] = [
  {
    id: "soft-menu",
    name: "Soft Menu",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=soft-menu",
  },
  {
    id: "soup",
    name: "Hot Soup",
    image:
      "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=soup",
  },
  {
    id: "burger",
    name: "Burger",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=burger",
  },
  {
    id: "biryani",
    name: "Biryani",
    image:
      "https://images.unsplash.com/photo-1604908176997-431225dc2b67?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=biryani",
  },
  {
    id: "drinks",
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=drinks",
  },
  {
    id: "pizza",
    name: "Pizza",
    image:
      "https://images.unsplash.com/photo-1548365328-9f547fb095c2?q=80&w=320&h=320&fit=crop&auto=format",
    href: "/menu?category=pizza",
  },
];

export default function FoodCategories() {
  const [active, setActive] = useState<string | null>(categories[0]?.id ?? null);

  return (
    <section className="py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            Browse by Category
          </h2>
          <Link
            href="/menu"
            className="text-sm font-medium text-rose-600 hover:text-rose-700"
          >
            See All
          </Link>
        </div>

        {/* Horizontal scroll on mobile, 6-up on lg */}
        <div className="-mx-2 overflow-x-auto pb-2">
          <ul className="mx-2 grid grid-flow-col auto-cols-[minmax(120px,1fr)] gap-4 sm:gap-6 lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-6">
            {categories.map((c) => {
              const isActive = active === c.id;
              return (
                <li key={c.id} className="flex justify-center">
                  <Link
                    href={c.href}
                    onMouseEnter={() => setActive(c.id)}
                    onFocus={() => setActive(c.id)}
                    className="group flex w-full max-w-[160px] flex-col items-center gap-3"
                    aria-label={c.name}
                  >
                   <div
  className={[
    "relative flex h-28 w-28 items-center justify-center rounded-full bg-neutral-100 shadow-sm transition",
    "ring-1 ring-neutral-200",
    "group-hover:scale-105 group-hover:ring-rose-400",
    isActive ? "ring-rose-500" : "",
  ].join(" ")}
>
  <Image
    src={c.image}
    alt={c.name}
    fill
    sizes="112px"
    className="rounded-full object-cover"
    priority={false}
  />
</div>

                    <span className="text-sm font-semibold text-neutral-800">
                      {c.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}