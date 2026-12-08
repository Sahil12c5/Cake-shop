import React, { useState } from 'react';
import { Phone, MessageCircle, ShoppingBag, X, ExternalLink, Sparkles, Cake as CakeIcon } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

export default function OrderModal({ isOpen, onClose, selectedCake }) {
  const [showDeliveryOptions, setShowDeliveryOptions] = useState(false);

  if (!isOpen) return null;

  const cakeName = selectedCake ? selectedCake.name : "Celebration Cake";
  const cakePrice = selectedCake ? selectedCake.price : "";

  // WhatsApp Pre-filled message URL
  const whatsappText = encodeURIComponent(
    `Hi ${SHOP_INFO.name}! 🎂\n\nI want to order the *${cakeName}*${cakePrice ? ` (${cakePrice})` : ''}.\n\nPlease let me know availability and delivery time!`
  );
  const whatsappUrl = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Window */}
      <div className="relative w-full max-w-lg bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-zinc-900 z-10 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Quick Order Desk
          </div>
          <h3 className="font-handwriting text-3xl sm:text-4xl font-bold text-zinc-900">
            Order with The Cakes
          </h3>
          <p className="text-zinc-600 text-xs sm:text-sm mt-1">
            Choose your preferred order channel below for instant confirmation.
          </p>
        </div>

        {/* Selected Cake Card Preview */}
        <div className="mb-6 p-3.5 rounded-2xl bg-[#faf7f2] border border-zinc-200 flex items-center gap-3.5">
          {selectedCake?.image ? (
            <img
              src={selectedCake.image}
              alt={cakeName}
              className="w-14 h-14 rounded-xl object-cover border border-zinc-200 shadow-sm"
            />
          ) : (
            <div className="w-14 h-14 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-800">
              <CakeIcon className="w-7 h-7" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-amber-800 font-bold">Selected Item</p>
            <h4 className="text-sm sm:text-base font-bold text-zinc-900 truncate">
              {cakeName}
            </h4>
            {cakePrice && (
              <span className="text-xs font-bold text-rose-600">{cakePrice}</span>
            )}
          </div>
        </div>

        {/* 3 Large 3D-Style Action Buttons */}
        <div className="space-y-3.5">
          {/* OPTION 1: Order via Call */}
          <a
            href={`tel:${SHOP_INFO.phoneDial}`}
            className="group block w-full text-left bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border border-amber-200 hover:border-amber-400 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-sm hover:shadow transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#3b2219] flex items-center justify-center text-white shadow">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h5 className="font-bold text-base sm:text-lg text-zinc-900">
                  1. Order via Call
                </h5>
                <p className="text-xs text-zinc-600">
                  Direct call to our nearest bakery outlet ({SHOP_INFO.phoneDisplay})
                </p>
              </div>
            </div>
            <ExternalLink className="w-5 h-5 text-amber-700 shrink-0" />
          </a>

          {/* OPTION 2: Order via WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full text-left bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-400 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-sm hover:shadow transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h5 className="font-bold text-base sm:text-lg text-zinc-900">
                  2. Order via WhatsApp
                </h5>
                <p className="text-xs text-emerald-800">
                  Instant chat with pre-filled cake details: "{cakeName}"
                </p>
              </div>
            </div>
            <ExternalLink className="w-5 h-5 text-emerald-700 shrink-0" />
          </a>

          {/* OPTION 3: Order via Zomato / Swiggy */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDeliveryOptions(!showDeliveryOptions)}
              className="w-full text-left bg-rose-50 hover:bg-rose-100 border border-rose-200 hover:border-rose-400 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-base sm:text-lg text-zinc-900">
                    3. Order via Zomato / Swiggy
                  </h5>
                  <p className="text-xs text-rose-800">
                    Doorstep delivery via delivery partners
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-200 text-rose-900">
                {showDeliveryOptions ? "Hide Apps" : "View Apps"}
              </span>
            </button>

            {/* Sub-buttons for Zomato & Swiggy */}
            {showDeliveryOptions && (
              <div className="mt-2.5 space-y-2 pt-1">
                {/* Zomato Sub-button */}
                <a
                  href={SHOP_INFO.deliveryPartners.zomato.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full p-3.5 rounded-xl bg-[#E23744]/10 hover:bg-[#E23744]/20 border border-[#E23744]/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#E23744] text-white flex items-center justify-center font-black text-sm shadow">
                      Z
                    </span>
                    <div>
                      <p className="font-bold text-sm text-[#E23744]">Order on Zomato</p>
                      <p className="text-[11px] text-zinc-600">{SHOP_INFO.deliveryPartners.zomato.tagline}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#E23744]" />
                </a>

                {/* Swiggy Sub-button */}
                <a
                  href={SHOP_INFO.deliveryPartners.swiggy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full p-3.5 rounded-xl bg-[#FC8019]/10 hover:bg-[#FC8019]/20 border border-[#FC8019]/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#FC8019] text-white flex items-center justify-center font-black text-sm shadow">
                      S
                    </span>
                    <div>
                      <p className="font-bold text-sm text-[#FC8019]">Order on Swiggy</p>
                      <p className="text-[11px] text-zinc-600">{SHOP_INFO.deliveryPartners.swiggy.tagline}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#FC8019]" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-zinc-100 text-center">
          <p className="text-xs text-zinc-500">
            Available across all outlets • Customized messages and eggless options available
          </p>
        </div>
      </div>
    </div>
  );
}
