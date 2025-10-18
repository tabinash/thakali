import Image from "next/image";
import Link from "next/link";

function CampfireIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <path d="M29 6c-6 8-2 13 2 17 4-1 9-5 9-11 0-6-4-9-8-6-1-2-6-3-3 0z" className="fill-rose-500" />
      <g className="stroke-rose-400" strokeWidth="2" strokeLinecap="round">
        <path d="M14 50l36 10M50 50L14 60" />
      </g>
    </svg>
  );
}

export default function Intro() {
  return (
    <section className="relative bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 ring-1 ring-rose-200">
            <CampfireIcon className="h-8 w-8 drop-shadow" />
          </div>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
            <span className="mx-1">Sphiron</span>
            <span className="mx-2 text-neutral-400">|</span>
            <span className="text-rose-600">THAKALI</span>
          </h2>

          <p className="mt-2 text-xs uppercase tracking-wider text-neutral-600 sm:text-sm">
            Authentic Nepali Cuisine
          </p>
        </div>

        {/* Content */}
        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-sm leading-relaxed text-neutral-700 sm:text-base">
          <p>
            Welcome to Sphiron Thakali, where authentic Mustang flavors meet modern convenience. 
            We bring traditional Nepali cuisine straight to your table with the perfect blend 
            of taste and quality.
          </p>
          <p>
            Experience the true essence of Nepal&apos;s rich culinary heritage with our signature 
            Thakali khana set—a perfect harmony of flavors that transports you to the Himalayas.
          </p>
          <Link
            href="/menu?cuisine=nepali&category=Traditional%20Meal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600 transition hover:text-rose-700"
          >
            Explore Our Menu →
          </Link>
        </div>

        {/* Restaurant Image */}
        <div className="mx-auto mt-10 max-w-5xl">
          <figure className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-neutral-200 sm:h-80 md:h-96">
            <Image
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2000&auto=format&fit=crop"
              alt="Our restaurant interior"
              fill
              sizes="(min-width:1024px) 1000px, 100vw"
              className="object-cover"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/20 to-transparent" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-900 shadow backdrop-blur">
              Our dining space
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}