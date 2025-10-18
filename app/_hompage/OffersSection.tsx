import Image from "next/image";
import Link from "next/link";

type Offer = {
  id: string;
  title: string;
  ctaHref: string;
  ctaText?: string;
  footnoteLabel: string;
  footnoteValue: string;
  image: string;
  bg: string; // Tailwind classes for background color/gradient
};

const offers: Offer[] = [
  {
    id: "pizza",
    title: "Amazing Buy 2 Pizza Get 1",
    ctaHref: "/menu?category=pizza",
    ctaText: "Order Now",
    footnoteLabel: "Start from",
    footnoteValue: "$299.00",
    image:
      "https://images.unsplash.com/photo-1548365328-9f547fb095c2?q=80&w=900&auto=format&fit=crop",
    bg: "bg-gradient-to-br from-amber-200 to-yellow-200",
  },
  {
    id: "burger",
    title: "Delicious Burger The Weekend",
    ctaHref: "/menu?category=burger",
    ctaText: "Order Now",
    footnoteLabel: "Up to",
    footnoteValue: "50% off",
    image:
      "https://images.unsplash.com/photo-1551782450-17144c3a5217?q=80&w=900&auto=format&fit=crop",
    bg: "bg-gradient-to-br from-cyan-200 to-teal-200",
  },
  {
    id: "pasta",
    title: "Try our Delicious Italian Food",
    ctaHref: "/menu?category=pasta",
    ctaText: "Order Now",
    footnoteLabel: "Up to",
    footnoteValue: "10% off",
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=900&auto=format&fit=crop",
    bg: "bg-gradient-to-br from-orange-200 to-rose-200",
  },
];

export default function OffersSection() {
  return (
    <section className="bg-muddy-paper py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            Hot Deals & Offers
          </h2>
          <Link
            href="/menu"
            className="text-sm font-medium text-rose-600 hover:text-rose-700"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <article
              key={o.id}
              className={`${o.bg} relative overflow-hidden rounded-3xl p-6 sm:p-8`}
            >
              {/* Decorative blobs */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -bottom-12 h-40 w-40 rounded-full bg-white/40 blur-2xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 top-1/3 h-56 w-56 rounded-full bg-white/30 blur-3xl"
              />

              {/* Text */}
              <div className="relative z-10 max-w-[60%]">
                <h3 className="text-lg font-extrabold leading-snug text-neutral-900 sm:text-xl">
                  {o.title}
                </h3>

                <Link
                  href={o.ctaHref}
                  className="mt-3 inline-flex items-center text-sm font-semibold text-neutral-800 hover:underline"
                >
                  {o.ctaText ?? "Order Now"} →
                </Link>

                <div className="mt-8 text-sm text-neutral-700">
                  <div className="opacity-70">{o.footnoteLabel}</div>
                  <div className="text-2xl font-extrabold">{o.footnoteValue}</div>
                </div>
              </div>

              {/* Food image */}
              <div className="pointer-events-none absolute -right-2 bottom-0 w-[48%] sm:w-[46%]">
                <Image
                  src={o.image}
                  alt={o.title}
                  width={640}
                  height={640}
                  className="h-auto w-full select-none drop-shadow-xl"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  priority={false}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}