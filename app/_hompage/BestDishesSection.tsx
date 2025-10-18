"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, ArrowRight, Heart, Zap, Clock } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { useState, useEffect } from "react";

type Dish = {
  id: string;
  title: string;
  category: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  badge?: string;
  discount?: number;
};

const dishes: Dish[] = [
  {
    id: "1",
    title: "Grilled chicken with vegetables",
    category: "Original Vegetable",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    price: 64,
    originalPrice: 80,
    rating: 4.9,
    discount: 20,
  },
  {
    id: "2",
    title: "Vegetable salad on white plate",
    category: "Original Vegetable",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
    price: 64,
    originalPrice: 80,
    rating: 4.8,
    discount: 20,
  },
  {
    id: "3",
    title: "Vegetable Original in Sea Food",
    category: "Original Vegetable",
    image:
      "https://images.unsplash.com/photo-1546069901-eacef0df6022?q=80&w=1200&auto=format&fit=crop",
    price: 64,
    originalPrice: 80,
    rating: 4.8,
    discount: 20,
  },
  {
    id: "4",
    title: "Vegetable Original in Sea Food",
    category: "Original Vegetable",
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1200&auto=format&fit=crop",
    price: 64,
    originalPrice: 80,
    rating: 4.8,
    discount: 20,
  },
];

export default function FlashSaleSection() {
  const { addItem } = useCart();
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-gradient-to-br from-rose-50 via-white to-orange-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6">
        {/* Header with Flash Sale Theme */}
        <div className="mb-6 sm:mb-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
             
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  Flash Sale
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 font-medium">Limited Time Offer!</p>
              </div>
            </div>
            
            <Link
              href="/menu?sale=flash"
              className="inline-flex items-center gap-2 text-sm font-medium text-rose-600 hover:text-rose-700 w-fit"
            >
              See All Deals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-3 bg-white rounded-xl p-3 sm:p-4 shadow-md border border-rose-100 w-fit">
            <Clock className="h-5 w-5 text-rose-600" />
            <span className="text-sm font-semibold text-neutral-700">Ends in:</span>
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-lg px-2 py-1 min-w-[2.5rem]">
                <span className="text-lg sm:text-xl font-bold leading-none">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase">hrs</span>
              </div>
              <span className="text-rose-600 font-bold">:</span>
              <div className="flex flex-col items-center bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-lg px-2 py-1 min-w-[2.5rem]">
                <span className="text-lg sm:text-xl font-bold leading-none">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase">min</span>
              </div>
              <span className="text-rose-600 font-bold">:</span>
              <div className="flex flex-col items-center bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-lg px-2 py-1 min-w-[2.5rem]">
                <span className="text-lg sm:text-xl font-bold leading-none">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase">sec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid: 2 columns on mobile, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
          {dishes.map((dish) => (
            <article
              key={dish.id}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl border-2 border-rose-200 bg-white shadow-md transition hover:shadow-xl hover:border-rose-300"
            >
              {/* Discount Badge */}
              {dish.discount && (
                <div className="absolute left-2 top-2 sm:left-3 sm:top-3 z-10 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 px-2 py-1 shadow-lg">
                  <div className="flex items-center gap-1">
                    <Zap className="h-3 w-3 text-white fill-white" />
                    <span className="text-xs font-bold text-white">{dish.discount}% OFF</span>
                  </div>
                </div>
              )}

              {/* Wishlist icon */}
              <button
                aria-label="Save"
                className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 rounded-full bg-white/90 p-2 text-neutral-600 shadow-md backdrop-blur transition hover:text-rose-600 hover:scale-110"
              >
                <Heart className="h-4 w-4" />
              </button>

              {/* Image */}
              <div className="relative">
                <Image
                  src={dish.image}
                  alt={dish.title}
                  width={800}
                  height={600}
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  className="h-32 sm:h-40 md:h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                  priority={false}
                />
                {/* Flash Sale Ribbon */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                  <div className="flex items-center gap-1">
                    <Zap className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] sm:text-xs font-bold text-white">FLASH DEAL</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-2 sm:p-3 md:p-4">
                <p className="text-xs text-neutral-500">
                  {dish.category}
                </p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-neutral-900 leading-tight">
                  {dish.title}
                </h3>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  {/* Add to Cart Button */}
                  <button
                    onClick={() =>
                      addItem({ id: dish.id, image: dish.image, price: dish.price, title: dish.title }, 1)
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-2.5 py-1.5 sm:px-3 text-xs font-bold text-white transition hover:from-rose-600 hover:to-orange-600 hover:shadow-lg w-full sm:w-auto"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>

                  {/* Price + Rating */}
                  <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
                    {/* Rating */}
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="h-4 w-4 fill-amber-400" />
                      <span className="text-xs font-semibold text-neutral-700">
                        {dish.rating.toFixed(1)}
                      </span>
                    </div>
                    
                    {/* Price */}
                    <div className="text-right">
                      {dish.originalPrice && (
                        <div className="text-[11px] text-neutral-400 line-through">
                          ${dish.originalPrice.toFixed(2)}
                        </div>
                      )}
                      <div className="text-sm font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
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