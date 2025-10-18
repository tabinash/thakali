import Link from "next/link";
import {
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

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

export default function RestaurantFooter() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 shadow-md">
                <CampfireIcon className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold tracking-tight">
                Sphiron Thakali
              </h2>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Authentic Nepali flavors delivered to your door.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <Link href="/menu" className="transition hover:text-rose-400">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-rose-400">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-rose-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-rose-400" />
                <a href="tel:+9779800000000" className="transition hover:text-rose-400">
                  +977 98XX XXX XXX
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-rose-400" />
                <a href="mailto:hello@Sphironthakali.com" className="transition hover:text-rose-400">
                  hello@Sphironthakali.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Kathmandu, Nepal</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Follow Us</h3>
            <div className="flex gap-3">
              <Link
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-rose-600"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-rose-600"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-rose-600"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-sm sm:flex-row sm:text-left">
            <p className="text-neutral-400">
              © {new Date().getFullYear()} <span className="font-semibold text-white">Sphiron Thakali</span>. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-neutral-500">
              <Link href="/privacy" className="transition hover:text-rose-400">
                Privacy
              </Link>
              <Link href="/terms" className="transition hover:text-rose-400">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}