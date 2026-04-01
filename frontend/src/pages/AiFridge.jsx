import React, { useEffect, useState } from "react";
import { getGroceries, addGrocery, deleteGrocery } from "../services/fridge";
import { isLoggedIn } from "../services/auth";
import { useNavigate } from "react-router-dom";

// Finalized deletion logic with market synchronization
export default function AiFridge() {
  const [items, setItems] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", category: "Produce", quantity: 1, unit: "pcs", expiry_date: "" });
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/auth");
      return;
    }
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const res = await getGroceries();
      const data = res.items || res.data || [];
      setItems(data);
    } catch (err) {
      console.error("Error fetching groceries:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.expiry_date) return;
    setAdding(true);
    try {
      await addGrocery(newItem);
      setNewItem({ name: "", category: "Produce", quantity: 1, unit: "pcs", expiry_date: "" });
      setShowAdd(false);
      await loadItems();
    } catch (err) {
      console.error("Add item failed:", err);
    }
    setAdding(false);
  };

  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDelete = async (id) => {
    if (deleteConfirm !== id) {
      setDeleteConfirm(id);
      // Auto-reset after 3 seconds if not confirmed
      setTimeout(() => setDeleteConfirm(null), 3000);
      return;
    }

    try {
      await deleteGrocery(id);
      setDeleteConfirm(null);
      await loadItems();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };



  return (
    <main className="pt-24 px-8 md:pl-72 pb-12 w-full">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 pt-4">
        <div className="max-w-2xl">
          <h1 className="font-headline font-black text-6xl text-primary-container tracking-tighter leading-none mb-4">
            AI FRIDGE <span className="text-secondary italic">TWIN</span>
          </h1>
          <p className="text-on-surface-variant text-lg">
            Your digital inventory is synchronized. {items.length} items tracked.
          </p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-primary-container text-on-primary-container px-6 py-3 rounded-xl font-headline font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Item
        </button>
      </div>

      {/* ADD ITEM FORM */}
      {showAdd && (
        <div className="glass-card rounded-2xl p-6 border border-primary-container/20 mb-8 relative">
          <button 
            onClick={() => setShowAdd(false)}
            className="absolute top-4 right-4 text-on-surface-variant hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <h3 className="font-headline font-bold text-lg mb-4 uppercase tracking-tight">Initialize New Item Protocol</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Name</label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="e.g. Milk"
                required
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20 focus:border-primary-container/50"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Category</label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20"
              >
                <option>Dairy</option>
                <option>Produce</option>
                <option>Meat</option>
                <option>Grains</option>
                <option>Bakery</option>
                <option>Beverages</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Qty</label>
              <input
                type="number"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
                min="1"
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">Expiry Date</label>
              <input
                type="date"
                value={newItem.expiry_date}
                onChange={(e) => setNewItem({ ...newItem, expiry_date: e.target.value })}
                required
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20"
              />
            </div>
            <button
              type="submit"
              disabled={adding}
              className="bg-primary-container text-on-primary-container py-3 rounded-xl font-headline font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all disabled:opacity-50"
            >
              {adding ? "Adding..." : "Save"}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-12 gap-8">
        {/* INVENTORY GRID */}
        <div className="col-span-12 lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {items.map((item) => {
              const today = new Date();
              const expiry = new Date(item.expiry_date);
              const diff = Math.ceil(
                (expiry - today) / (1000 * 60 * 60 * 24)
              );

              const borderColor =
                diff <= 1
                  ? "border-error/30"
                  : diff <= 3
                    ? "border-orange-500/30"
                    : "border-outline-variant/20";

              const textColor =
                diff <= 1
                  ? "text-error"
                  : diff <= 3
                    ? "text-orange-500"
                    : "text-primary-container";

              const getCategoryIcon = (category) => {
                switch (category) {
                  case 'Dairy': return 'egg_alt';
                  case 'Produce': return 'eco';
                  case 'Meat': return 'kebab_dining';
                  case 'Bakery':
                  case 'Grains': return 'bakery_dining';
                  case 'Beverages': return 'local_drink';
                  default: return 'inventory_2';
                }
              };

              return (
                <div
                  key={item.id}
                  className={`glass-card rounded-xl p-5 border relative group ${borderColor}`}
                >
                  {/* ITEM HEADER */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-lg bg-surface-container-lowest flex items-center justify-center border border-outline-variant/30 overflow-hidden text-primary-container">
                      <span className="material-symbols-outlined text-3xl">{getCategoryIcon(item.category)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-headline font-bold text-xl text-on-surface">
                          {item.name.replace('[ON THE WAY] ', '')}
                        </h3>
                        {item.name.includes('[ON THE WAY]') && (
                          <span className="flex items-center gap-1 bg-[#00FF9C]/20 text-[#00FF9C] text-[8px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded border border-[#00FF9C]/30 animate-pulse mb-1 w-fit">
                            <span className="w-1 h-1 bg-[#00FF9C] rounded-full"></span>
                            ON THE WAY
                          </span>
                        )}
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className={`transition-all ${
                            deleteConfirm === item.id 
                              ? "bg-error text-on-error px-2 py-1 rounded text-[10px] font-black animate-bounce opacity-100" 
                              : "text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          {deleteConfirm === item.id ? (
                            "CONFIRM"
                          ) : (
                            <span className="material-symbols-outlined text-base">delete</span>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-on-surface-variant">
                        {item.category || "Uncategorized"} • {item.quantity} {item.unit}
                      </p>
                    </div>
                  </div>

                  {/* EXPIRY BAR */}
                  <div className="mb-6">
                    <div className="flex justify-between items-end mb-1">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${textColor}`}>
                        Expiry Status
                      </span>
                      <span className={`font-headline font-bold ${textColor}`}>
                        {diff > 0 ? `${diff} days left` : "Expired"}
                      </span>
                    </div>

                    <div className="h-1.5 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-container to-orange-400"
                        style={{
                          width: `${Math.max(10, Math.min(100, diff * 10))}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* ADD ITEM CARD */}
            <button
              onClick={() => setShowAdd(true)}
              className="rounded-xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center p-8 group hover:border-primary-container/50 transition-all"
            >
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary-container transition-colors">
                add_circle
              </span>
              <span className="mt-4 font-headline uppercase tracking-widest text-xs font-bold text-on-surface-variant group-hover:text-on-surface">
                Add Item
              </span>
            </button>
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="col-span-12 lg:col-span-4">
          <div className="glass-card rounded-2xl p-6 border border-primary-container/10 h-full sticky top-24">
            <h2 className="font-headline font-black text-2xl mb-8">
              CONSUMPTION INTEL
            </h2>
            
            {items.length > 0 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant text-sm">Total Items</span>
                  <span className="font-headline font-bold text-primary-container text-xl">{items.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant text-sm">Expiring Today</span>
                  <span className="font-headline font-bold text-error text-xl">
                    {items.filter(i => {
                      const d = Math.ceil((new Date(i.expiry_date) - new Date()) / 86400000);
                      return d <= 1;
                    }).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant text-sm">Safe (5+ days)</span>
                  <span className="font-headline font-bold text-primary-container text-xl">
                    {items.filter(i => {
                      const d = Math.ceil((new Date(i.expiry_date) - new Date()) / 86400000);
                      return d > 5;
                    }).length}
                  </span>
                </div>
                <hr className="border-outline-variant/10" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-2">AI Suggestion</p>
                  <p className="text-sm text-secondary">
                    {items.filter(i => Math.ceil((new Date(i.expiry_date) - new Date()) / 86400000) <= 1).length > 0
                      ? `You have ${items.filter(i => Math.ceil((new Date(i.expiry_date) - new Date()) / 86400000) <= 1).length} items expiring soon. Consider sharing them on the Community Market!`
                      : "All items are fresh. Great job managing your fridge!"
                    }
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-on-surface-variant text-sm">
                No items yet. Add groceries to start tracking.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}