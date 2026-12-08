import React, { useState } from 'react';
import { CATEGORIES, CAKES } from '../data/shopData';
import CakeCard from './CakeCard';

export default function CakeGallery({ onSelectCake }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCakes = activeCategory === "all"
    ? CAKES
    : CAKES.filter((cake) => cake.category === activeCategory);

  return (
    <section id="cakes" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-100">
      
      {/* Section Header with Handwriting Title "Best Sellers" as in Screenshot 2 */}
      <div className="mb-8">
        <h2 className="font-handwriting text-4xl sm:text-5xl font-bold text-zinc-900 tracking-wide">
          Best Sellers & All Menu
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base mt-2 font-normal">
          Explore our complete range of handcrafted celebration cakes, brownies, and seasonal pastries.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#3b2219] text-white shadow'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Responsive Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCakes.map((cake) => (
          <CakeCard
            key={cake.id}
            cake={cake}
            onSelectCake={onSelectCake}
          />
        ))}
      </div>

      {/* Custom 3D Cake Consultation Banner */}
      <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#faf7f2] to-[#f4eee6] border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-handwriting text-3xl font-bold text-zinc-900 mb-1">
            Looking for a themed 3D custom cake?
          </h3>
          <p className="text-sm text-zinc-600">
            From Barbie doll cakes to customized superhero and luxury wedding tiers, we sculpt your dreams to perfection.
          </p>
        </div>
        <button
          onClick={() => onSelectCake({ name: "Custom 3D Cake Request", price: "Custom Quote", weight: "Custom Size", image: null })}
          className="whitespace-nowrap px-6 py-3 rounded-full bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-sm tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer"
        >
          Inquire 3D Custom Cake
        </button>
      </div>

    </section>
  );
}
