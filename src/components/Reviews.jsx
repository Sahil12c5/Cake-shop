import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Sparkles, CheckCircle } from 'lucide-react';
import { REVIEWS } from '../data/shopData';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-bakery-gold/30 text-bakery-gold text-xs font-semibold tracking-widest uppercase mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-bakery-gold" />
            <span>Customer Love</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Words from Sweet <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-bakery-gold to-rose-300">Celebrations</span>
          </h2>

          <p className="text-sm sm:text-base text-bakery-cream/70 leading-relaxed font-light">
            Over 12,000 cakes delivered across the city. Read genuine experiences from our patrons and event organizers.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-7 rounded-3xl bg-gradient-to-b from-[#1c120c]/80 via-[#150b07]/80 to-[#0e0705]/90 border border-white/[0.08] hover:border-bakery-gold/30 shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex flex-col justify-between transition-all group"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-6 text-bakery-gold/15 group-hover:text-bakery-gold/25 transition-colors">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-bakery-cream/80 leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>

                {/* Cake Ordered Tag */}
                <div className="inline-block px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-bakery-gold mb-6">
                  Ordered: <span className="font-semibold text-white">{rev.cakeOrdered}</span>
                </div>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.08]">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border border-bakery-gold/40 shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    {rev.name}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                  <p className="text-xs text-bakery-cream/60">{rev.role} • {rev.date}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

