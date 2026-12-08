import React from 'react';
import { SHOP_INFO } from '../data/shopData';

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
      <polygon points="10 15 15 12 10 9 10 15"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#3b2219] text-white pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-sans font-extrabold text-lg tracking-[0.18em] text-white uppercase">
                THE CAKES
              </span>
              <span className="font-sans font-medium text-xs tracking-[0.25em] text-brownie-yellow uppercase font-bold">
                ✦
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Curating sweet memories and celebration centerpieces. Known for artisanal brownies, fresh fruit cakes, and customized 3D sculpted specials.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={SHOP_INFO.social.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-brownie-yellow hover:text-[#3b2219] flex items-center justify-center transition-colors">
                <InstagramIcon />
              </a>
              <a href={SHOP_INFO.social.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-brownie-yellow hover:text-[#3b2219] flex items-center justify-center transition-colors">
                <FacebookIcon />
              </a>
              <a href={SHOP_INFO.social.youtube} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-brownie-yellow hover:text-[#3b2219] flex items-center justify-center transition-colors">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-brownie-yellow mb-3">Our Specialties</h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li><a href="#strawberry-specials" className="hover:text-brownie-yellow">🍓 Strawberry Specials</a></li>
              <li><a href="#3d-cakes" className="hover:text-brownie-yellow">✨ 3D Sculpted Cakes</a></li>
              <li><a href="#cakes" className="hover:text-brownie-yellow">🍫 Chocolate Truffle Cakes</a></li>
              <li><a href="#cakes" className="hover:text-brownie-yellow">🥧 Walnut Fudge Brownies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-brownie-yellow mb-3">Quick Links</h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li><a href="#home" className="hover:text-brownie-yellow">Home</a></li>
              <li><a href="#about" className="hover:text-brownie-yellow">About The Cakes</a></li>
              <li><a href="#cakes" className="hover:text-brownie-yellow">Complete Menu</a></li>
              <li><a href="#contact" className="hover:text-brownie-yellow">Store Locator & Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-brownie-yellow mb-3">Outlets & Delivery</h4>
            <p className="text-xs text-white/70 leading-relaxed mb-3">
              Serving Mumbai, Pune, Delhi NCR & Bengaluru. Also available on Zomato and Swiggy.
            </p>
            <p className="text-xs text-white/90 font-semibold">
              Helpline: {SHOP_INFO.phoneDisplay}
            </p>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-3">
          <p>© {new Date().getFullYear()} {SHOP_INFO.name}. All rights reserved.</p>
          <p>Freshly baked with love & pure ingredients.</p>
        </div>
      </div>
    </footer>
  );
}
