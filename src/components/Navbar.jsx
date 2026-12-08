import React, { useState } from 'react';
import { Search, User, ShoppingBag, Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

export default function Navbar({ onOpenOrderModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#3b2219] text-white shadow-md">
      {/* Main Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Search Bar / Icon */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('cakes');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-2 text-white/90 hover:text-brownie-yellow transition-colors cursor-pointer"
              aria-label="Search cakes"
            >
              <Search className="w-5 h-5 stroke-[2]" />
            </button>
            <span className="hidden lg:inline text-xs text-white/60 tracking-wider">
              {SHOP_INFO.outlets}
            </span>
          </div>

          {/* Center: Brand Name & Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            {/* Custom Multi-Tier Artisan Cake Logo */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2a170f] to-[#4e2c1f] border border-brownie-yellow/40 flex items-center justify-center p-1.5 shadow-sm group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Plate */}
                <ellipse cx="18" cy="30" rx="14" ry="2.5" fill="#f5b335" />
                {/* Bottom Cake Tier */}
                <path d="M7 21C7 20 8 19 9 19H27C28 19 29 20 29 21V28C29 28.5 28.5 29 28 29H8C7.5 29 7 28.5 7 28V21Z" fill="#faf7f2" />
                {/* Frosting drips */}
                <path d="M7 22C9 24 11 24 13 22C15 24 17 24 19 22C21 24 23 24 25 22C27 24 29 23 29 22" stroke="#f5b335" strokeWidth="2" strokeLinecap="round" />
                {/* Top Tier */}
                <path d="M11 12C11 11 12 10 13 10H23C24 10 25 11 25 12V19H11V12Z" fill="#f5b335" />
                <path d="M11 14C13 16 15 16 17 14C19 16 21 16 23 14C24 15 25 14.5 25 14" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                {/* Candle flame */}
                <path d="M18 3C18 3 16.5 5 16.5 6.5C16.5 7.3 17.2 8 18 8C18.8 8 19.5 7.3 19.5 6.5C19.5 5 18 3 18 3Z" fill="#ff6b6b" />
              </svg>
            </div>

            <div className="flex flex-col text-left">
              <div className="flex items-start">
                <span className="font-sans font-extrabold text-lg sm:text-xl tracking-[0.18em] text-white leading-none uppercase">
                  THE CAKES
                </span>
                <span className="text-[9px] text-brownie-yellow font-bold ml-1 -mt-0.5">✦</span>
              </div>
              <span className="font-sans font-medium text-[10px] sm:text-xs tracking-[0.28em] text-brownie-yellow leading-tight uppercase font-semibold">
                ARTISAN BAKERY
              </span>
            </div>
          </a>

          {/* Right: Account, Shopping Bag & "Order Cake" */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenOrderModal(null)}
              className="hidden sm:flex items-center gap-1.5 text-xs text-white/90 hover:text-brownie-yellow transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Login</span>
            </button>

            <button
              onClick={() => onOpenOrderModal(null)}
              className="relative p-2 text-white/90 hover:text-brownie-yellow transition-colors cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[2]" />
              <span className="absolute top-1.5 right-1 w-2 h-2 rounded-full bg-brownie-yellow" />
            </button>

            <button
              onClick={() => onOpenOrderModal(null)}
              className="px-4 py-2 rounded-full bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              Order Cake
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Sub-Navbar Navigation Row */}
        <nav className="hidden md:flex items-center justify-center gap-10 pb-4 pt-1 border-t border-white/10 text-xs tracking-wider uppercase font-medium text-white/85">
          <a href="#about" className="hover:text-brownie-yellow transition-colors">
            About
          </a>

          {/* Menu with dropdown arrow */}
          <div className="relative">
            <button
              onClick={() => setMenuDropdownOpen(!menuDropdownOpen)}
              className="flex items-center gap-1 hover:text-brownie-yellow transition-colors uppercase cursor-pointer"
            >
              <span>Menu</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {menuDropdownOpen && (
              <div
                onMouseLeave={() => setMenuDropdownOpen(false)}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white text-zinc-900 rounded-xl shadow-xl py-2 border border-zinc-200 z-50 text-left normal-case text-xs"
              >
                <a href="#strawberry-specials" onClick={() => setMenuDropdownOpen(false)} className="block px-4 py-2 hover:bg-amber-50">🍓 Strawberry Specials</a>
                <a href="#3d-cakes" onClick={() => setMenuDropdownOpen(false)} className="block px-4 py-2 hover:bg-amber-50">✨ 3D Sculpted Cakes</a>
                <a href="#cakes" onClick={() => setMenuDropdownOpen(false)} className="block px-4 py-2 hover:bg-amber-50">🍫 Chocolate Truffles</a>
                <a href="#cakes" onClick={() => setMenuDropdownOpen(false)} className="block px-4 py-2 hover:bg-amber-50">🎂 Birthday Cakes</a>
              </div>
            )}
          </div>

          <a href="#contact" className="hover:text-brownie-yellow transition-colors">
            Store Locator
          </a>

          <a href="#contact" className="hover:text-brownie-yellow transition-colors">
            Contact
          </a>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2d180f] border-t border-white/10 px-5 py-5 space-y-3 text-sm">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brownie-yellow">About</a>
          <a href="#strawberry-specials" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brownie-yellow">Strawberry Specials</a>
          <a href="#3d-cakes" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brownie-yellow">3D Cakes</a>
          <a href="#cakes" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brownie-yellow">Full Menu</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-brownie-yellow">Store Locator & Contact</a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrderModal(null);
            }}
            className="w-full mt-2 py-2.5 rounded-full bg-brownie-yellow text-brownie-header font-bold text-xs uppercase"
          >
            Order Cake Now
          </button>
        </div>
      )}
    </header>
  );
}
