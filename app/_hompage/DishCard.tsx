"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";

export type DishForCard = {
  id: string;
  title: string;
  category: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  badge?: string;
};

type Props = {
  dish: DishForCard;
  className?: string;
  onAddToCart?: (id: string) => void;
  onToggleWishlist?: (id: string) => void;
};

export default function DishCard({
  dish,
  className = "",
  onAddToCart,
  onToggleWishlist,
}: Props) {
  return (
    <article
      className={[
        "group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md",
        className,
      ].join(" ")}
    >
      {dish.badge && (
        <div className="absolute left-3 top-3 z-10 rounded-md bg-amber-400/90 px-2 py-1 text-xs font-semibold text-neutral-900">
          {dish.badge}
        </div>
      )}

      <button
        aria-label="Save"
        onClick={() => onToggleWishlist?.(dish.id)}
        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-neutral-600 shadow-sm backdrop-blur transition hover:text-rose-600"
      >
        <Heart className="h-4 w-4" />
      </button>

      <div className="relative">
        <Image
          src={dish.image}
          alt={dish.title}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="p-4">
        <p className="text-xs text-neutral-500">{dish.category}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-neutral-900">
          {dish.title}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <button
            onClick={() => onAddToCart?.(dish.id)}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-rose-500 hover:text-rose-600"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>

          <div className="flex items-center gap-3">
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
  );
}