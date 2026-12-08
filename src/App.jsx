import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CakeGallery from './components/CakeGallery';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedCake, setSelectedCake] = useState(null);

  const handleOpenOrderModal = (cake = null) => {
    setSelectedCake(cake);
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col relative selection:bg-amber-100 selection:text-amber-900">
      {/* Brownie Point Header Bar & Navigation */}
      <Navbar onOpenOrderModal={handleOpenOrderModal} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Strawberry Specials & 3D Doll Cakes Sections (Exact Match to Screenshots) */}
        <Hero onOpenOrderModal={handleOpenOrderModal} />

        {/* 2. Best Sellers & Full Cake Gallery */}
        <CakeGallery onSelectCake={handleOpenOrderModal} />

        {/* 3. About Brownie Point */}
        <AboutUs />

        {/* 4. Store Locator & Contact Us */}
        <ContactUs />
      </main>

      {/* 5. Brownie Point Footer */}
      <Footer onOpenOrderModal={handleOpenOrderModal} />

      {/* 6. Order Cake Modal (Call, WhatsApp, Zomato/Swiggy) */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrderModal}
        selectedCake={selectedCake}
      />
    </div>
  );
}
