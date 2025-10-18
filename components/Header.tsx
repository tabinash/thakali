"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {  ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

const Header = () => {
  const isMenuOpen =false;
  const [scrolled, setScrolled] = useState(false);



  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const { count, open } = useCart();

  return (
    <>
      <header className={`bg-white shadow-sm border-b border-neutral-100 sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-20">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight text-neutral-900">
                  Sphiron Thakali
                </span>
                <span className="text-[9px] sm:text-[10px] lg:text-xs text-neutral-500 -mt-0.5 lg:-mt-1">Authentic Nepali Cuisine</span>
              </div>
            </Link>

            {/* Right Section - Cart & Order Button */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Cart button */}
              <button
                onClick={open}
                className="relative rounded-full border border-neutral-200 p-2 lg:p-2.5 hover:bg-neutral-50 transition-all duration-300 shadow-sm"
                aria-label="Open cart"
              >
                <ShoppingCart className="h-5 w-5 text-neutral-700" />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-600 px-1 text-xs font-semibold text-white">
                    {count}
                  </span>
                )}
              </button>

            
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;