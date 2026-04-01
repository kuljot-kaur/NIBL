import React, { useEffect, useState } from 'react';
import { getAutoBasket } from '../services/smart';

export default function SmartShop() {
  const [basket, setBasket] = useState({ items: [], summary: '', total_price: 0, total_savings: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAutoBasket();
        setBasket(res);
      } catch (err) { console.error('Basket fetch failed:', err); }
    };
    load();
  }, []);
  return (
    <main className="md:pl-72 pt-24 min-h-screen flex w-full">
      {/* Content Area */}
      <div className="flex-1 px-8 pb-12 overflow-y-auto">
        {/* Hero Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-5xl font-headline font-black tracking-tighter text-primary">SMART SHOP</h1>
            <p className="text-secondary font-label font-medium mt-1">Hurry up, these rebels are expiring soon.</p>
          </div>
          <div className="flex gap-4">
            <div className="glass-card px-6 py-3 rounded-xl border border-primary-container/20">
              <span className="block text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Total Savings</span>
              <span className="text-2xl font-headline font-bold text-primary-container">₹2,450.00</span>
            </div>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex gap-8 mb-12 border-b border-outline-variant/10">
          <button className="pb-4 border-b-2 border-primary-container text-primary font-headline font-bold text-sm uppercase tracking-widest">Expiring Deals</button>
          <button className="pb-4 text-on-surface-variant hover:text-secondary transition-colors font-headline font-bold text-sm uppercase tracking-widest">Smart Bundles</button>
          <button className="pb-4 text-on-surface-variant hover:text-secondary transition-colors font-headline font-bold text-sm uppercase tracking-widest">AI Picks For You</button>
        </div>

        {/* Section 1: Expiring Deals */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-headline font-bold tracking-tight">FLASH DEALS <span className="text-error text-sm ml-2 font-normal">Ending in 4h 22m</span></h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            
            {/* Product Card 1 */}
            <div className="glass-card rounded-2xl p-4 group relative overflow-hidden transition-all duration-300 hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-primary-container/5">
              <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-surface-container flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-6xl">eco</span>
                <div className="absolute top-3 left-3 bg-error text-on-error px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter">70% OFF</div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                  <span className="bg-primary-container/20 backdrop-blur-md text-primary-container border border-primary-container/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Freshness: 82%</span>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-headline font-bold">Organic Heritage Carrots</h3>
                  <div className="text-right">
                    <span className="text-on-surface-variant line-through text-xs block">₹80</span>
                    <span className="text-xl font-headline font-black text-primary-container">₹24</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg mb-4 border border-outline-variant/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-secondary text-xs">restaurant</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Best used in</span>
                  </div>
                  <p className="text-sm font-medium text-secondary">Honey Glazed Roast or Carrot Soup</p>
                </div>
                <button className="w-full bg-surface-container-highest hover:bg-primary-container hover:text-on-primary-container transition-all py-3 rounded-xl font-headline font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  Add to Rebel Basket
                </button>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="glass-card rounded-2xl p-4 group relative overflow-hidden transition-all duration-300 hover:translate-y-[-4px]">
              <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-surface-container flex items-center justify-center text-error">
                <span className="material-symbols-outlined text-6xl">avocado</span>
                <div className="absolute top-3 left-3 bg-error text-on-error px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter">50% OFF</div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                  <span className="bg-error-container/20 backdrop-blur-md text-error border border-error/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Freshness: 45% (Hurry!)</span>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-headline font-bold">Premium Hass Avocado</h3>
                  <div className="text-right">
                    <span className="text-on-surface-variant line-through text-xs block">₹120</span>
                    <span className="text-xl font-headline font-black text-primary-container">₹60</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg mb-4 border border-outline-variant/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-secondary text-xs">restaurant</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Best used in</span>
                  </div>
                  <p className="text-sm font-medium text-secondary">Guacamole or Avocado Toast</p>
                </div>
                <button className="w-full bg-surface-container-highest hover:bg-primary-container hover:text-on-primary-container transition-all py-3 rounded-xl font-headline font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  Add to Rebel Basket
                </button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="glass-card rounded-2xl p-4 group relative overflow-hidden transition-all duration-300 hover:translate-y-[-4px]">
              <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-surface-container flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-6xl">potted_plant</span>
                <div className="absolute top-3 left-3 bg-error text-on-error px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter">40% OFF</div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                  <span className="bg-primary-container/20 backdrop-blur-md text-primary-container border border-primary-container/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Freshness: 68%</span>
                </div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-headline font-bold">Mixed Bell Peppers (3pk)</h3>
                  <div className="text-right">
                    <span className="text-on-surface-variant line-through text-xs block">₹150</span>
                    <span className="text-xl font-headline font-black text-primary-container">₹90</span>
                  </div>
                </div>
                <div className="bg-surface-container-low p-3 rounded-lg mb-4 border border-outline-variant/10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-secondary text-xs">restaurant</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Best used in</span>
                  </div>
                  <p className="text-sm font-medium text-secondary">Fajitas or Stir-fry</p>
                </div>
                <button className="w-full bg-surface-container-highest hover:bg-primary-container hover:text-on-primary-container transition-all py-3 rounded-xl font-headline font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  Add to Rebel Basket
                </button>
              </div>
            </div>
            
          </div>
        </section>

        {/* Section 2: Smart Bundles */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-headline font-bold tracking-tight uppercase">Smart Bundles <span className="text-secondary text-xs ml-4 uppercase tracking-[0.2em]">Crafted for your fridge</span></h2>
          </div>
          <div className="grid grid-cols-12 gap-6">
            
            {/* Bundle 1 */}
            <div className="col-span-12 lg:col-span-8 glass-card rounded-3xl p-8 border border-secondary/10 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-secondary text-on-secondary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">SAVED ₹120</span>
              </div>
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden bg-surface-container h-64 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-8xl">dinner_dining</span>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-3xl font-headline font-black mb-2 text-primary tracking-tighter">PASTA NIGHT KIT</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-surface-container-highest text-on-surface text-[10px] rounded-full font-bold">Tomatoes (2)</span>
                  <span className="px-3 py-1 bg-surface-container-highest text-on-surface text-[10px] rounded-full font-bold">Organic Pasta</span>
                  <span className="px-3 py-1 bg-surface-container-highest text-on-surface text-[10px] rounded-full font-bold">Garlic Bulb</span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-on-surface-variant line-through text-sm">₹450</span>
                    <span className="text-3xl font-headline font-black text-primary-container block leading-none">₹330</span>
                  </div>
                  <button className="bg-primary-container text-on-primary-container px-8 py-3 rounded-full font-headline font-bold text-xs uppercase tracking-widest neon-glow-primary hover:scale-105 active:scale-95 transition-all">
                    GRAB BUNDLE
                  </button>
                </div>
              </div>
            </div>

            {/* Bundle 2 (Small) */}
            <div className="col-span-12 lg:col-span-4 glass-card rounded-3xl p-6 border border-tertiary-fixed-dim/10 relative group overflow-hidden">
              <div className="flex flex-col h-full">
                <div className="relative h-40 rounded-xl overflow-hidden mb-4 bg-surface-container flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-6xl">spa</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  <span className="absolute bottom-3 left-3 text-tertiary font-headline font-bold">MORNING KICK KIT</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-on-surface-variant mb-4 font-medium italic">"Because your spinach is lonely in the drawer."</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-headline font-black text-primary-container">₹180 <span className="text-xs text-on-surface-variant line-through ml-2">₹240</span></span>
                    <button className="bg-surface-container-highest text-on-surface p-2 rounded-full hover:bg-secondary hover:text-on-secondary transition-all active:scale-90">
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Sidebar: Auto-Basket — DYNAMIC FROM API */}
      <aside className="hidden xl:flex w-80 bg-surface-container-low border-l border-outline-variant/10 p-6 flex-col sticky top-24 h-[calc(100vh-6rem)]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-headline font-bold tracking-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container">bolt</span>
            AUTO-BASKET
          </h2>
          <span className="bg-surface-container-highest text-[10px] font-bold px-2 py-1 rounded text-on-surface-variant">AI Optimized</span>
        </div>
        
        <div className="bg-[#101414] rounded-2xl p-4 mb-6 border border-primary-container/20">
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-2">Inventory Insight</p>
          <p className="text-sm font-medium leading-relaxed text-on-surface-variant">
            {basket.summary || "Loading your personalized basket..."}
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
          {basket.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/20">
                <span className="material-symbols-outlined text-primary-container">shopping_basket</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold font-headline leading-tight">{item.name}</h4>
                <p className="text-[10px] text-secondary">{item.reason}</p>
              </div>
              <div className="text-right">
                <span className="text-on-surface-variant line-through text-[10px] block">₹{item.original_price}</span>
                <span className="text-xs font-bold text-primary-container">₹{item.price}</span>
              </div>
            </div>
          ))}
          {basket.items.length === 0 && (
            <p className="text-sm text-on-surface-variant text-center">Login to see personalized items</p>
          )}
        </div>

        <div className="pt-6 border-t border-outline-variant/20 mt-4">
          <div className="flex justify-between items-end">
            <span className="text-on-surface-variant font-headline font-bold text-xs uppercase tracking-widest">Total Savings</span>
            <div className="text-right">
              <span className="text-2xl font-headline font-black text-primary">₹{basket.total_savings}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* FAB for Quick Actions (Mobile Only) */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-primary-container text-on-primary-container rounded-full shadow-2xl flex items-center justify-center z-50 neon-glow-primary">
        <span className="material-symbols-outlined">shopping_cart</span>
      </button>
    </main>
  );
}
