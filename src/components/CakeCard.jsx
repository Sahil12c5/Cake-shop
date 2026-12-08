import React from 'react';
import { Star } from 'lucide-react';

export default function CakeCard({ cake, onSelectCake }) {
  return (
    <div
      onClick={() => onSelectCake(cake)}
      className="group bg-white rounded-[22px] border border-zinc-300/80 hover:border-zinc-400 p-4 transition-all duration-200 flex flex-col justify-between hover:shadow-card-hover cursor-pointer"
    >
      {/* Product Image on Clean Light Plate */}
      <div className="w-full h-56 rounded-xl overflow-hidden bg-[#fafafa] flex items-center justify-center mb-4">
        <img
          src={cake.image}
          alt={cake.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = "/images/ferrero-chocolate-cake.jpg"; }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Meta & Title */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-handwriting text-2xl font-bold text-zinc-900 group-hover:text-amber-800 transition-colors leading-snug">
            {cake.name}
          </h3>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">
            {cake.weight || '500G'}
          </p>
          {cake.shortDescription && (
            <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
              {cake.shortDescription}
            </p>
          )}
        </div>

        {/* Pricing & Order Button */}
        <div className="mt-4 pt-3 flex items-center justify-between border-t border-zinc-100">
          <span className="font-semibold text-base text-zinc-900">
            {cake.price}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectCake(cake);
            }}
            className="px-4 py-1.5 rounded-full bg-brownie-yellow hover:bg-brownie-yellowHover text-brownie-header font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Order Cake
          </button>
        </div>
      </div>
    </div>
  );
}
