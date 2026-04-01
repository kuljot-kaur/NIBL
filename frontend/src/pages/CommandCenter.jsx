import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getGroceries } from '../services/fridge';
import { getListings } from '../services/community';
import { getRecipes } from '../services/smart';

export default function CommandCenter() {
  const [expiringItems, setExpiringItems] = useState([]);
  const [communityItems, setCommunityItems] = useState([]);
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const loadFridge = async () => {
      try {
        const res = await getGroceries();
        const items = res.items || res.data || [];
        const withDays = items.map(i => ({
          ...i,
          daysLeft: Math.ceil((new Date(i.expiry_date) - new Date()) / 86400000)
        })).sort((a, b) => a.daysLeft - b.daysLeft);
        setExpiringItems(withDays.slice(0, 3));
      } catch (err) { console.error("Fridge fetch failed:", err); }
    };
    const loadCommunity = async () => {
      try {
        const res = await getListings();
        const items = res.data ? res.data : res;
        setCommunityItems((items || []).slice(0, 4));
      } catch (err) { console.error("Community fetch failed:", err); }
    };
    const loadRecipes = async () => {
      try {
        const res = await getRecipes();
        setRecipes(res.recipes || []);
      } catch (err) { console.error("Recipes fetch failed:", err); }
    };

    loadFridge();
    loadCommunity();
    loadRecipes();
  }, []);

  const topItem = expiringItems[0];
  const secondItem = expiringItems[1];
  const totalWaste = expiringItems.reduce((acc, i) => acc + (i.daysLeft <= 2 ? 40 : 0), 0);



  return (
    <main className="pt-24 pb-12 md:pl-72 px-6 pr-6 lg:pr-[380px] min-h-screen">
      {/* Hero Sarcastic Intro */}
      <section className="mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface mb-2">
          COMMAND <span className="text-primary-container">CENTER</span>
        </h1>
        <p className="text-on-surface-variant font-medium italic">
          "You're about to waste ₹{totalWaste || 120}. <span className="text-secondary">Chill, we got you.</span>"
        </p>
      </section>

      {/* Expiring Soon */}
      <section className="mb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-headline text-2xl font-bold text-primary-container tracking-tight">EXPIRING SOON</h2>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant opacity-60">Tick-tock, human.</p>
          </div>
          <Link to="/fridge" className="text-primary-container text-xs font-bold uppercase tracking-widest border-b border-primary-container/30 pb-1 hover:border-primary-container transition-colors">View Full Inventory</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Countdown Card */}
          {topItem ? (
            <div className="md:col-span-2 glass-card rounded-xl p-8 neon-border-error relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <span className="text-xs font-headline font-black text-error px-3 py-1 bg-error-container/20 rounded-full">
                  {topItem.daysLeft <= 0 ? "EXPIRED" : topItem.daysLeft <= 1 ? "CRITICAL" : "WARNING"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-32 h-32 md:w-48 md:h-48 shrink-0 overflow-hidden rounded-full border-4 border-error/20">
                  <div className="absolute inset-0 bg-error/10 animate-pulse"></div>
                  <div className="w-full h-full bg-surface-container flex items-center justify-center relative z-10 text-error">
                    <span className="material-symbols-outlined text-6xl">warning</span>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-headline text-4xl font-extrabold text-on-surface tracking-tighter mb-2">{topItem.name.toUpperCase()}</h3>
                  <div className="flex items-baseline gap-2 justify-center md:justify-start">
                    <span className="font-headline text-7xl font-black text-error">{Math.max(0, topItem.daysLeft * 24).toString().padStart(2, '0')}</span>
                    <span className="font-headline text-2xl font-bold text-error/60">HRS</span>
                  </div>
                  <p className="text-on-surface-variant text-sm mt-4 max-w-xs">
                    {topItem.daysLeft <= 0 ? "This item has expired! Share it on the Community Market or discard it." 
                     : topItem.daysLeft <= 1 ? "Use it today or share with neighbors before it goes to waste!"
                     : `${topItem.daysLeft} days left. Plan a recipe to use it up.`}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="md:col-span-2 glass-card rounded-xl p-8 border border-outline-variant/20 flex items-center justify-center">
              <p className="text-on-surface-variant">Login to see your expiring items</p>
            </div>
          )}
          {/* Small Countdown Card */}
          {secondItem ? (
            <div className="glass-card rounded-xl p-6 border border-white/5 flex flex-col justify-between hover:bg-surface-container-highest/80 transition-all group">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden border border-white/5">
                    <div className="w-full h-full flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-2xl">eco</span>
                    </div>
                </div>
                <div className="text-right">
                  <span className="font-headline text-3xl font-bold text-error">{Math.max(0, secondItem.daysLeft * 24).toString().padStart(2, '0')}</span>
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Hours</p>
                </div>
              </div>
              <div>
                <h4 className="font-headline text-xl font-bold text-on-surface">{secondItem.name}</h4>
                <p className="text-xs text-on-surface-variant mb-4">{secondItem.category || "Needs attention"}</p>
                <Link to="/fridge" className="w-full py-2 bg-surface-container-low border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:border-primary-container transition-colors group-hover:text-primary-container block text-center">Fix It Now</Link>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-xl p-6 border border-white/5 flex items-center justify-center">
              <p className="text-on-surface-variant text-sm">No other items expiring</p>
            </div>
          )}
        </div>
      </section>

      {/* AI Recipe Suggestions — FROM API */}
      <section className="mb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-headline text-2xl font-bold text-[#ecb2ff] tracking-tight">AI RESCUE RECIPES</h2>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant opacity-60">Cook these or face the guilt.</p>
          </div>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {recipes.map((recipe, i) => (
            <div key={i} className="min-w-[300px] w-[300px] flex-shrink-0 group">
              <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-surface-container flex items-center justify-center">
                <span className="material-symbols-outlined text-8xl text-secondary/30">{recipe.icon || "restaurant"}</span>
                <div className="absolute bottom-3 left-3 flex gap-2">
                  {recipe.match_count > 0 && (
                    <span className="bg-primary-container/20 backdrop-blur-md text-primary-container text-[10px] font-black px-2 py-0.5 rounded border border-primary-container/30">
                      USES {recipe.match_count} OF YOUR ITEMS
                    </span>
                  )}
                  <span className="bg-secondary/20 backdrop-blur-md text-secondary text-[10px] font-black px-2 py-0.5 rounded border border-secondary/30">
                    {recipe.prep_time}
                  </span>
                </div>
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface mb-1">{recipe.name}</h3>
              <p className="text-xs text-on-surface-variant mb-2 line-clamp-2">{recipe.description}</p>
              {recipe.matched_items && recipe.matched_items.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {recipe.matched_items.map((m, j) => (
                    <span key={j} className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                      m.urgency === "critical" ? "bg-error/20 text-error" 
                      : m.urgency === "warning" ? "bg-orange-500/20 text-orange-400" 
                      : "bg-primary-container/20 text-primary-container"
                    }`}>
                      {m.name} {m.count > 1 ? `x${m.count}` : ""} ({m.days_left}d)
                    </span>
                  ))}
                </div>
              )}
              <button className="flex items-center gap-2 text-primary-container font-headline font-bold text-sm tracking-tighter uppercase group-hover:translate-x-2 transition-transform">
                Start Cooking <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Neighborhood Pulse - FROM COMMUNITY DB */}
      <section className="mb-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-headline text-2xl font-bold text-tertiary-fixed-dim tracking-tight">NEIGHBORHOOD PULSE</h2>
          <Link to="/community" className="text-tertiary-fixed-dim text-xs font-bold uppercase tracking-widest border-b border-tertiary-fixed-dim/30 pb-1">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {communityItems.length > 0 ? communityItems.map((item, i) => (
            <Link to="/community" key={item.id || i} className="glass-card p-4 rounded-xl flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-tertiary-fixed-dim">{item.urgency === "HIGH" ? "priority_high" : "location_on"}</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-headline font-bold text-on-surface">{item.name}</h4>
                  <span className={`font-headline font-bold ${item.urgency === "HIGH" ? "text-error" : "text-primary-container"}`}>
                    {item.expiry || "FREE"}
                  </span>
                </div>
                <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">
                  {item.urgency} urgency • Available now
                </p>
              </div>
            </Link>
          )) : (
            <>
              <div className="glass-card p-4 rounded-xl flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center border border-white/5">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim">location_on</span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-headline font-bold text-on-surface">No community items yet</h4>
                    <span className="text-primary-container font-headline font-bold">—</span>
                  </div>
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Be the first to share!</p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Smart Cart Summary */}
      <aside className="hidden lg:flex fixed right-6 top-24 bottom-6 w-[340px] flex-col glass-card border border-white/5 rounded-2xl p-6 overflow-hidden">
        <div className="mb-8">
          <h3 className="font-headline text-xl font-bold text-on-surface flex items-center justify-between">
            SMART CART
            <span className="material-symbols-outlined text-on-surface-variant">shopping_bag</span>
          </h3>
          <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mt-1">Pre-built surplus optimization</p>
        </div>
        <div className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar">
          {expiringItems.filter(i => i.daysLeft <= 3).map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low/50">
              <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">kitchen</span>
              </div>
              <div className="flex-grow">
                <p className="text-sm font-bold">{item.name}</p>
                <p className="text-[10px] text-on-surface-variant">{item.daysLeft <= 0 ? "Expired!" : `${item.daysLeft} day(s) left`}</p>
              </div>
              <p className="text-sm font-headline font-bold text-error">⚠️</p>
            </div>
          ))}
          {expiringItems.filter(i => i.daysLeft <= 3).length === 0 && (
            <p className="text-sm text-on-surface-variant">No urgent items in your cart.</p>
          )}
        </div>
        <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
          <div className="bg-primary-container/10 p-4 rounded-xl text-center col-span-2">
            <p className="text-primary-container font-headline text-xl font-black">₹{totalWaste > 0 ? totalWaste : 240}</p>
            <p className="text-[9px] font-label uppercase font-bold text-primary-container/80 tracking-widest">ESTIMATED WASTE PREVENTED</p>
          </div>
        </div>
      </aside>
    </main>
  );
}