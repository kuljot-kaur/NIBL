import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout } from '../services/auth';
import { getAlerts } from '../services/smart';
import { useState, useEffect, useRef } from 'react';

const Header = () => {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const [alerts, setAlerts] = useState([]);
  const [alertCount, setAlertCount] = useState(0);
  const [showAlerts, setShowAlerts] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAlerts();
        setAlerts(res.alerts || []);
        setAlertCount(res.count || 0);
      } catch { setAlertCount(0); }
    };
    load();
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClick = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setShowAlerts(false); };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const severityColor = { critical: "text-error", warning: "text-orange-400", info: "text-primary-container" };

  return (
  <header className="fixed top-0 w-full flex justify-between items-center px-6 py-4 max-w-full bg-[#101414]/80 backdrop-blur-xl z-50 shadow-[0_0_15px_rgba(0,255,159,0.08)]">
    <div className="flex items-center gap-4">
      <Link to="/dashboard" className="text-[#00FF9F] font-black italic tracking-tighter text-2xl font-headline hover:brightness-110 transition-all">NIBL</Link>
    </div>
    <div className="flex items-center gap-6">
      {/* ALERTS BELL — REAL DATA */}
      <div className="relative" ref={panelRef}>
        <button onClick={() => setShowAlerts(!showAlerts)} className="relative group">
          <span className="material-symbols-outlined text-on-surface group-hover:text-primary-container transition-colors">notifications</span>
          {alertCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-error text-[10px] items-center justify-center font-bold">{alertCount > 9 ? "9+" : alertCount}</span>
            </span>
          )}
        </button>
        {showAlerts && (
          <div className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto bg-[#0b0f0f] rounded-xl border border-[#00FF9F]/20 shadow-2xl z-50">
            <div className="p-4 border-b border-[#00FF9F]/10">
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest">Alerts <span className="text-on-surface-variant">({alertCount})</span></h3>
            </div>
            {alerts.length > 0 ? alerts.map((a, i) => (
              <Link key={i} to={`/${a.action || "dashboard"}`} onClick={() => setShowAlerts(false)}
                className="flex gap-3 p-3 hover:bg-surface-container-high transition-colors border-b border-white/5 last:border-none">
                <span className={`material-symbols-outlined ${severityColor[a.severity] || "text-on-surface-variant"}`}>{a.icon}</span>
                <div>
                  <p className="text-sm font-bold">{a.title}</p>
                  <p className="text-[10px] text-on-surface-variant">{a.message}</p>
                </div>
              </Link>
            )) : (
              <div className="p-4 text-center text-on-surface-variant text-sm">No alerts right now 🎉</div>
            )}
          </div>
        )}
      </div>
      {loggedIn ? (
        <button onClick={handleLogout} className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-on-surface group-hover:text-error transition-colors">logout</span>
          <span className="hidden md:block font-headline font-bold text-sm tracking-tight text-[#00FF9F]">Logout</span>
        </button>
      ) : (
        <Link to="/" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-on-surface group-hover:text-primary-container transition-colors">login</span>
          <span className="hidden md:block font-headline font-bold text-sm tracking-tight text-[#00FF9F]">Login</span>
        </Link>
      )}
    </div>
  </header>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path === '/dashboard' && location.pathname === '/');

  const NavLink = ({ to, icon, label }) => {
    const active = isActive(to);
    return (
      <Link to={to} className={`flex items-center gap-3 pl-4 py-3 font-headline uppercase tracking-widest text-xs font-semibold transition-all duration-200 ${
        active 
          ? 'text-[#00FF9F] border-l-4 border-[#00FF9F] bg-gradient-to-r from-[#00FF9F]/10 to-transparent' 
          : 'text-gray-400 hover:text-[#ecb2ff] hover:bg-[#1c2222] hover:translate-x-1'
      }`}>
        <span className="material-symbols-outlined">{icon}</span> {label}
      </Link>
    );
  };

  return (
    <nav className="fixed left-0 top-0 h-full flex flex-col pt-20 pb-8 z-40 bg-[#101414] w-64 hidden md:flex">
      <div className="px-6 mb-8">
        <div className="space-y-1">
          <NavLink to="/dashboard" icon="home" label="Home" />
          <NavLink to="/fridge" icon="kitchen" label="AI Fridge" />
          <NavLink to="/shop" icon="shopping_bag" label="Shop" />
          <NavLink to="/community" icon="group" label="Community" />
        </div>
      </div>
      <div className="mt-auto px-6 space-y-1">
        <button className="w-full bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-fixed font-headline font-bold py-3 rounded-full text-xs uppercase tracking-tighter mb-6 shadow-[0_0_20px_rgba(0,255,159,0.2)] hover:brightness-110 transition-all">
            Log Fresh Intake
        </button>
        <Link className="flex items-center gap-3 text-gray-400 pl-4 py-3 hover:text-primary-container transition-all font-headline uppercase tracking-widest text-xs font-semibold" to="#">
          <span className="material-symbols-outlined">settings</span> Settings
        </Link>
        <Link className="flex items-center gap-3 text-gray-400 pl-4 py-3 hover:text-primary-container transition-all font-headline uppercase tracking-widest text-xs font-semibold" to="#">
          <span className="material-symbols-outlined">help_outline</span> Support
        </Link>
      </div>
    </nav>
  );
};

const MobileNav = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path === '/dashboard' && location.pathname === '/');

  const MobileLink = ({ to, icon, label }) => {
    const active = isActive(to);
    return (
      <Link to={to} className={`flex flex-col items-center gap-1 ${active ? 'text-[#00FF9F]' : 'text-gray-500'}`}>
        <span className="material-symbols-outlined">{icon}</span>
        <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      </Link>
    );
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#101414]/90 backdrop-blur-xl border-t border-white/5 flex justify-around items-center py-4 z-50">
      <MobileLink to="/dashboard" icon="home" label="Home" />
      <MobileLink to="/fridge" icon="kitchen" label="Fridge" />
      <MobileLink to="/shop" icon="shopping_bag" label="Shop" />
      <MobileLink to="/community" icon="group" label="Comm" />
    </nav>
  );
};

export default function Layout() {
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <Outlet />
      <MobileNav />
    </div>
  );
}
