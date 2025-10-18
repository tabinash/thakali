"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  ctaHref: string;
  bgImage: string;
  tag: string;
  productName: string;
  price: string;
  rating: number;
  productImage: string;
};

const slides: Slide[] = [
  {
    id: "s1",
    title: "The Perfect Space to",
    subtitle: "Enjoy Fantastic Food",
    ctaHref: "/menu?cuisine=nepali",
    bgImage:
      "https://daurathakali.com/wp-content/uploads/2024/07/pulchowk.png",
    tag: "Weekly Special",
    productName: "Chicken Momo",
    price: "$12.50",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=60",
  },
  {
    id: "s2",
    title: "Authentic Nepali Taste",
    subtitle: "Thakali Khana Set",
    ctaHref: "/menu?cuisine=nepali&category=Traditional%20Meal",
    bgImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8h8gy7gImtxYfsNk5oeJzTNmQCXutaKjwg&s",
    tag: "Chef’s Choice",
    productName: "Thakali Set",
    price: "$19.90",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1640706176089-4b14da2f9b18?auto=format&fit=crop&w=300&q=60",
  },
  {
    id: "s3",
    title: "Grilled To Perfection",
    subtitle: "Buff Sekuwa",
    ctaHref: "/menu?cuisine=nepali&category=Grill",
    bgImage:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=2000&q=70",
    tag: "Hot Today",
    productName: "Buff Sekuwa",
    price: "$14.75",
    rating: 5,
    productImage:
      "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=300&q=60",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const length = slides.length;
  const idRef = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % length);
  const prev = () => setIndex((i) => (i - 1 + length) % length);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    idRef.current = window.setInterval(next, 6000);
    return () => {
      if (idRef.current) window.clearInterval(idRef.current);
    };
  }, [paused]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const current = useMemo(() => slides[index], [index]);

  return (
    <section
      className="relative ratio-[16/12] isolate overflow-hidden bg-neutral-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background slides (fade) */}
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === index ? "opacity-100" : "opacity-0"
              }`}
            aria-hidden={i !== index}
          >
            <div className="relative w-full h-full">
              <img
                src={s.bgImage}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading={i === index ? "eager" : "lazy"}
              />
            </div>

            {/* Subtle theme gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-950/80 via-neutral-900/50 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_10%_10%,rgba(244,63,94,0.18),transparent)]" />
          </div>
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:items-center lg:gap-12 lg:py-24">
        {/* Left copy */}
        <div>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {current.title}
            <br className="hidden sm:block" />
            {current.subtitle}
          </h1>
          <p className="mt-4 max-w-xl text-sm text-neutral-300 sm:text-base">
            Festive dining with the very best Nepali produce and flavors.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <Link
              href={current.ctaHref}
              className="inline-flex items-center rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-rose-700"
            >
              See Our Menus
            </Link>
            
          </div>

          {/* Dots */}
          <div className="mt-8 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${i === index ? "bg-white" : "bg-white/40 hover:bg-white/60"
                  }`}
              />
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}