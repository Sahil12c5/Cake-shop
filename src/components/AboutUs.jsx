import React from 'react';
import { Award, Clock, Heart, ShieldCheck } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

export default function AboutUs() {
  const highlights = [
    { title: "Founded in 1997", desc: "Over 25+ years of baking mastery across Mumbai, Delhi NCR, and major cities." },
    { title: "Pure Quality Ingredients", desc: "Finest Dutch cocoa, farm-fresh strawberries, and pure dairy cream." },
    { title: "Bespoke 3D Sculpting", desc: "Pioneering realistic 3D cakes, designer doll cakes, and themed celebration centerpieces." },
    { title: "Prompt Express Delivery", desc: "Available at all our retail outlets and delivered fresh through our partners." }
  ];

  return (
    <section id="about" className="py-16 bg-[#faf7f2] border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <h2 className="font-handwriting text-4xl sm:text-5xl font-bold text-zinc-900 mb-4 tracking-wide">
              About The Cakes
            </h2>
            <p className="text-zinc-700 text-base leading-relaxed mb-4">
              Since 2018, <strong>The Cakes</strong> has been a premier destination for luscious artisanal brownies, freshly whipped celebration cakes, and our signature 3D sculpted cake creations.
            </p>
            <p className="text-zinc-600 text-sm leading-relaxed mb-8">
              Whether you are celebrating with our seasonal Mahabaleshwar Strawberry Specials or dreaming up a custom 3D celebration centerpiece, our master bakers handcraft every sweet memory to perfection.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
                  <h4 className="font-bold text-zinc-900 text-sm mb-1">{h.title}</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-zinc-200">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
                alt="Brownie Point Kitchen"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
