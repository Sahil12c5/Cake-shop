import React from 'react';
import { motion } from 'framer-motion';
import { STRAWBERRY_SPECIALS } from '../data/shopData';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ onOpenOrderModal }) {
  const barbieCake = {
    id: "3d-barbie-princess-cake",
    name: "3D Barbie Doll Princess Cake",
    weight: "1.5 KG / 2 KG",
    price: "Rs. 1,450.00",
    image: "/images/barbie-3d-cake.jpg",
    shortDescription: "Custom handcrafted 3D doll gown cake with edible royal purple & baby pink ruffles and vanilla cream sponge."
  };

  return (
    <div id="home" className="w-full bg-white text-zinc-900">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: "🍓 Strawberry Time!" (Exact Replica of Screenshot 1)
         ───────────────────────────────────────────────────────────── */}
      <section id="strawberry-specials" className="pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="font-handwriting text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-wide flex items-center gap-2">
            <span>🍓 Strawberry Time!</span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2 font-normal">
            Specially curated & delicately crafted strawberry specials. Available across all outlets.
          </p>
        </div>

        {/* 4 Cards Grid - Clean Rounded Border Cards from Screenshot 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRAWBERRY_SPECIALS.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-[22px] border border-zinc-300/80 hover:border-zinc-400/90 p-4 transition-all duration-200 flex flex-col justify-between hover:shadow-card-hover cursor-pointer"
              onClick={() => onOpenOrderModal(item)}
            >
              {/* Image Container on Light White Background */}
              <div className="w-full h-56 rounded-xl overflow-hidden bg-[#fafafa] flex items-center justify-center mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => { e.currentTarget.src = "/images/biscoff-cake.jpg"; }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Card Meta & Title */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-handwriting text-2xl font-bold text-zinc-900 group-hover:text-amber-800 transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">
                    {item.weight}
                  </p>
                </div>

                <div className="mt-3 pt-2 flex items-center justify-between border-t border-zinc-100">
                  <span className="font-medium text-sm sm:text-base text-zinc-900">
                    {item.price}
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenOrderModal(item);
                    }}
                    className="text-[11px] font-bold text-brownie-header hover:text-amber-700 uppercase tracking-wider bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-md transition-colors"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Center Pill Button "View all" (Screenshot 1) */}
        <div className="mt-10 flex justify-center">
          <a
            href="#cakes"
            className="px-8 py-2.5 rounded-full bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-sm tracking-wide transition-all shadow-sm hover:scale-105 active:scale-95"
          >
            View all
          </a>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: "Is it real or a cake? 3D Cakes" (Exact Replica of Screenshot 2)
         ───────────────────────────────────────────────────────────── */}
      <section id="3d-cakes" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Big 3D Sculpted Doll Cake Showcase Card */}
          <div className="lg:col-span-6">
            <div
              className="relative w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#f8f6f4] via-[#f1eeea] to-[#e8e4df] border border-zinc-200/90 shadow-sm flex items-center justify-center p-4 cursor-pointer group"
              onClick={() => onOpenOrderModal(barbieCake)}
            >
              {/* Realistic 3D Sculpted Cake Photo */}
              <img
                src={barbieCake.image}
                alt="3D Barbie Princess Cake"
                onError={(e) => { e.currentTarget.src = "/images/unicorn-3d-cake.jpg"; }}
                className="w-full h-full object-contain filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />

              {/* Tag overlay */}
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold text-brownie-header shadow border border-zinc-200">
                ✨ Handcrafted 3D Sugar Artistry
              </div>
            </div>
          </div>

          {/* Right Column: Title, Subtitle, and Pill Button */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h2 className="font-handwriting text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight mb-4 tracking-wide">
              Is it real or a cake? 3D Cakes with The Cakes!
            </h2>

            <p className="text-zinc-600 text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-light">
              Make every occassion even more special with our perfectly crafted 3D cakes. Made to order, made to perfection!
            </p>

            {/* Dark Chocolate Pill Button "See Cakes" */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#cakes"
                className="px-7 py-3 rounded-full bg-[#3b2219] hover:bg-[#2d180f] text-white font-medium text-sm tracking-wide transition-all shadow-sm hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <span>See Cakes</span>
              </a>

              <button
                onClick={() => onOpenOrderModal(barbieCake)}
                className="px-7 py-3 rounded-full bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-sm tracking-wide transition-all shadow-sm hover:scale-105 active:scale-95"
              >
                Order 3D Cake
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
