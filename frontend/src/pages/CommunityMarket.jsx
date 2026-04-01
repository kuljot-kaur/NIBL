import React, { useEffect, useState } from "react";
import { getListings, addListing, claimItem } from "../services/community";

export default function CommunityMarket() {
  const [listings, setListings] = useState([]);
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Chennai");
  const [seller, setSeller] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchListings();
    
    // 🔥 LIVE UPDATES: Fetch every 3 seconds
    const interval = setInterval(fetchListings, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchListings = async () => {
    try {
      const resp = await getListings();
      const items = resp.data ? resp.data : resp;
      setListings(items || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async () => {
    if (!itemName) return;
    setLoading(true);
    try {
      await addListing({
        name: itemName,
        description: description,
        location: location,
        seller_info: seller || "Verified User"
      });

      setItemName("");
      setDescription("");
      setSeller("");
      setShowAddModal(false);
      fetchListings();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleClaim = async (id) => {
    try {
      const res = await claimItem(id);
      if (res.error) {
          alert(res.error);
      } else {
          // Success Feedback
          alert("CLAIM PROTOCOL SUCCESS: Item is now being routed to your AI Fridge.");
          fetchListings();
      }
    } catch (err) {
      console.error(err);
    }
  };



  return (
    <main className="flex-1 md:ml-64 px-4 pb-24 md:pb-6 lg:px-6 flex flex-col lg:flex-row gap-6 h-screen pt-[88px] overflow-hidden">

      {/* LEFT SIDE */}
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 glass-card rounded-2xl border border-primary-container/10">
          <h2 className="font-headline text-xl text-primary-container font-black flex items-center gap-3">
            🌍 Community Feed
            <span className="text-green-500 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Live Updates Enabled
            </span>
          </h2>
          <span className="text-xs text-on-surface-variant">
            {listings.length} live items
          </span>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-2 bg-primary-container text-on-primary-container rounded-xl text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            List New Item
          </button>
        </div>

        {/* ADD MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-lg p-8 rounded-3xl border border-primary-container/30 relative">
              <button onClick={() => setShowAddModal(false)} className="absolute top-6 right-6 text-on-surface-variant hover:text-error transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
              <h3 className="font-headline text-2xl font-black text-primary-container mb-6 uppercase tracking-tight italic">Broadcast Surplus</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Food Item Name</label>
                  <input value={itemName} onChange={e => setItemName(e.target.value)} placeholder="e.g. Sourdough Bread" className="w-full p-4 rounded-xl bg-surface-container-lowest border border-white/5 outline-none text-on-surface" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Condition, why sharing etc." className="w-full p-4 h-24 rounded-xl bg-surface-container-lowest border border-white/5 outline-none resize-none text-on-surface" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Location</label>
                    <input value={location} onChange={e => setLocation(e.target.value)} className="w-full p-4 rounded-xl bg-surface-container-lowest border border-white/5 outline-none text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Seller Identity</label>
                    <input value={seller} onChange={e => setSeller(e.target.value)} placeholder="Anonymous" className="w-full p-4 rounded-xl bg-surface-container-lowest border border-white/5 outline-none text-on-surface" />
                  </div>
                </div>
                <button 
                  onClick={handleAdd}
                  disabled={loading}
                  className="w-full py-4 mt-4 bg-primary-container text-on-primary-container rounded-2xl font-headline font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
                >
                  {loading ? "Initializing Broadcast..." : "Start Broadcast"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LISTINGS */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar pb-12">
          {listings.length === 0 ? (
            <p className="text-center text-on-surface-variant py-12">
              No active surplus protocols detected.
            </p>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {listings.map((item) => {
                const getPhoto = (name = "") => {
                  const lower = name.toLowerCase();
                  if (lower.includes("bread") || lower.includes("sourdough")) return "https://images.unsplash.com/photo-1585478259715-876a6a81faf2?q=80&w=600";
                  if (lower.includes("milk")) return "https://images.unsplash.com/photo-1550583724-125581fe2996?q=80&w=600";
                  if (lower.includes("tomato")) return "https://images.unsplash.com/photo-1518977676601-b53f02bad67b?q=80&w=600";
                  if (lower.includes("chicken") || lower.includes("meat")) return "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=600";
                  if (lower.includes("yogurt") || lower.includes("dairy")) return "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600";
                  if (lower.includes("veg") || lower.includes("spinach")) return "https://images.unsplash.com/photo-1566385101042-1a0aa0c12330?q=80&w=600";
                  return "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=600";
                };

                return (
                  <div key={item.id} className="glass-card rounded-3xl border border-outline-variant/10 overflow-hidden group hover:border-primary-container/30 transition-all duration-500 hover:translate-y-[-4px] flex flex-col h-fit">
                    {/* Visual Header */}
                    <div className="relative h-56 w-full overflow-hidden shrink-0">
                      <img src={getPhoto(item.name)} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      
                      {/* Floating Urgency Badge */}
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${item.urgency === "HIGH" ? "bg-error text-white shadow-lg shadow-error/20" : "bg-primary-container text-on-primary-container"}`}>
                          {item.urgency === "HIGH" ? "EXPIRES TODAY" : "STABLE PROTOCOL"}
                        </span>
                      </div>

                      {/* Seller Info Overlay */}
                      <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center border border-white/20">
                          <span className="material-symbols-outlined text-xs">person</span>
                        </div>
                        <span className="text-white text-[10px] font-bold tracking-tight bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 uppercase">
                          {item.seller_info || "Verified User"}
                        </span>
                      </div>

                      {/* Price/Free Indicator */}
                      <div className="absolute bottom-4 right-4">
                        <span className="bg-[#00FF9C] text-black px-3 py-1 rounded-lg font-black text-xs uppercase tracking-tighter shadow-lg shadow-[#00FF9C]/20">
                          {item.price ? `₹${item.price}` : "FREE"}
                        </span>
                      </div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="mb-4">
                        <h4 className="font-headline font-black text-2xl text-on-surface tracking-tight mb-1 group-hover:text-primary-container transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant flex items-center gap-2">
                          <span className="text-secondary italic">Claiming Protocol</span>
                          <span className="opacity-30">•</span>
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[10px]">location_on</span>
                            200m away
                          </span>
                        </p>
                      </div>

                      <p className="text-on-surface-variant text-sm line-clamp-2 mb-6 opacity-80 leading-relaxed font-medium">
                        {item.description || "Active surplus listing. Quality verified by Protocol NIBL."}
                      </p>

                      <div className="mt-auto flex gap-3">
                        <button
                          onClick={() => handleClaim(item.id)}
                          className="flex-1 py-4 bg-[#00FF9C] text-black rounded-2xl font-headline font-black uppercase tracking-widest text-xs hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#00FF9C]/10"
                        >
                          CLAIM NOW
                        </button>
                        <button className="p-4 bg-surface-container-highest rounded-2xl text-on-surface-variant hover:text-primary-container transition-colors border border-white/5 shadow-sm">
                          <span className="material-symbols-outlined text-sm">chat_bubble</span>
                        </button>
                        <button className="p-4 bg-surface-container-highest rounded-2xl text-on-surface-variant hover:text-primary-container transition-colors border border-white/5 shadow-sm">
                          <span className="material-symbols-outlined text-sm">near_me</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <aside className="hidden lg:flex w-[320px] flex-col gap-4 glass-card p-6 rounded-2xl border border-primary-container/10 h-fit">
        <h3 className="font-headline text-lg font-bold text-primary-container italic">
          📊 Live Stats
        </h3>

        <p className="text-sm text-on-surface-variant">
          Total Listings: {listings.length}
        </p>

        <p className="text-sm text-on-surface-variant">
          Waste Prevented: ~{(listings.length * 0.7).toFixed(1)} kg
        </p>

        <p className="text-sm text-on-surface-variant">
          High Urgency Items:{" "}
          {listings.filter((i) => i.urgency === "HIGH").length}
        </p>
      </aside>
    </main>
  );
}