import { useState, useEffect } from "react";
import API from "../api";
import { login, getToken } from "../services/auth";
import { addGrocery, getGroceries, getSuggestions } from "../services/fridge";
import { getListings } from "../services/community";
import AddItem from "../components/AddItem";

export default function TestDashboard() {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password123");
  const [logs, setLogs] = useState([]);
  
  const log = (msg) => setLogs(prev => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`]);

  const handleRegister = async () => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name: "Test User" })
      });
      if (!res.ok) throw new Error(await res.text());
      log("✅ Register works");
    } catch (e) {
      log(`❌ Register failed: ${e.message}`);
    }
  };

  const handleLogin = async () => {
    try {
      await login(email, password);
      log("✅ Login works");
      const savedToken = getToken();
      if (savedToken) log("✅ Token saved in localStorage");
    } catch (e) {
      log(`❌ Login failed: ${e.message}`);
    }
  };

  const handleSuggestions = async () => {
    try {
      const data = await getSuggestions();
      log(`✅ Suggestions API works (${data.length} items)`);
    } catch (e) {
      log(`❌ Suggestions failed: ${e.message}`);
    }
  };

  const handleCommunity = async () => {
    try {
      const data = await getListings();
      log(`✅ Community fetch works (${data.length} listings)`);
    } catch (e) {
      log(`❌ Community fetch failed: ${e.message}`);
    }
  };

  return (
    <div className="p-8 text-on-surface">
      <h1 className="text-3xl font-bold mb-6 text-primary-container">Integration Testing Checklist</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4">1. Auth</h2>
            <input className="block w-full text-black mb-2 p-2" value={email} onChange={e => setEmail(e.target.value)} />
            <input className="block w-full text-black mb-4 p-2" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <div className="flex gap-2">
              <button onClick={handleRegister} className="px-4 py-2 bg-secondary text-black rounded font-bold">Register First</button>
              <button onClick={handleLogin} className="px-4 py-2 bg-primary-container text-black rounded font-bold">Login</button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4">2. Fridge Components (Add & Fetch)</h2>
            <div className="p-4 bg-surface-container-low rounded border border-white/10 text-on-surface">
                <AddItem />
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4">3. AI & Community APIs</h2>
            <div className="flex gap-2">
              <button onClick={handleSuggestions} className="px-4 py-2 bg-[#ecb2ff] text-black font-bold rounded">Test Suggestions</button>
              <button onClick={handleCommunity} className="px-4 py-2 bg-[#b1d199] text-black font-bold rounded">Test Community</button>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl h-[600px] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4">Execution Logs</h2>
          <div className="space-y-2">
            {logs.map((L, i) => <div key={i} className="text-sm font-mono">{L}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
