import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/auth';

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        const { userId } = await login(email, password);
        setSuccess(`Logged in! Your User ID: ${userId}`);
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        const data = await register(email, password, name || 'New Agent');
        setSuccess(`Registered! Your User ID: ${data.user_id} — Now log in.`);
        setIsLogin(true);
      }
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Something went wrong';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }

    setLoading(false);
  };

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <nav className="bg-[#101414] fixed top-0 w-full z-50 border-b border-[#00FF9F]/10">
        <div className="flex justify-between items-center w-full px-8 py-6 max-w-[1440px] mx-auto">
          <div className="text-2xl font-black text-[#00FF9F] tracking-widest font-headline uppercase italic">
            NIBL
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsLogin(true)}
              className="text-slate-400 font-medium hover:text-[#00FF9F] transition-colors duration-300 font-headline uppercase tracking-tighter font-bold scale-95 active:duration-100"
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className="bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-fixed px-6 py-2.5 rounded-full font-bold font-headline uppercase tracking-tight hover:scale-105 transition-transform active:scale-95"
            >
              Create Profile
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center overflow-hidden px-8 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            <div className="lg:col-span-6 z-10">
              <h1 className="text-6xl md:text-8xl font-headline font-black text-primary leading-[0.9] tracking-tighter mb-6">
                TERMINATE SURPLUS. <br />
                <span className="text-secondary italic">MASTER</span> YOUR <br />
                CONSUMPTION.
              </h1>
              <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl mb-10 font-light leading-relaxed">
                The AI-powered ecosystem that predicts, prevents, and redistributes waste in real-time. Because letting spinach die is a tactical failure.
              </p>
            </div>

            {/* Modern Login/Signup Interface */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end" id="auth-container">
              <div className="w-full max-w-md bg-surface-container-highest/60 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-outline-variant/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-3xl"></div>
                
                <div className="flex gap-8 mb-8 border-b border-outline-variant/20">
                  <button
                    onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }}
                    className={`pb-4 font-headline font-bold uppercase tracking-widest text-sm transition-all ${
                      isLogin ? 'text-primary-container border-b-2 border-primary-container' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }}
                    className={`pb-4 font-headline font-bold uppercase tracking-widest text-sm transition-all ${
                      !isLogin ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleAuth} className="space-y-6 form-transition">
                  {!isLogin && (
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Identity Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface placeholder:text-outline/50 outline-none transition-all focus:ring-1 ring-primary-container focus:border-primary-container"
                        placeholder="New Agent"
                        required={!isLogin}
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Email Identifier</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface placeholder:text-outline/50 outline-none transition-all focus:ring-1 ring-primary-container focus:border-primary-container"
                      placeholder="agent@nibl.net"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Secure Protocol</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface placeholder:text-outline/50 outline-none transition-all focus:ring-1 ring-primary-container focus:border-primary-container"
                      minLength="6"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  {error && (
                    <div className="bg-error/10 border border-error/30 text-error text-xs p-3 rounded-lg">
                      ❌ {error}
                    </div>
                  )}

                  {success && (
                    <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-xs p-3 rounded-lg">
                      ✅ {success}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-5 rounded-xl font-headline font-black uppercase tracking-tighter text-lg hover:scale-[1.02] hover:brightness-110 transition-all active:scale-95 flex items-center justify-center ${
                      isLogin
                        ? 'bg-primary-container text-on-primary-container shadow-[0_0_20px_rgba(0,255,159,0.2)]'
                        : 'bg-secondary text-on-secondary shadow-[0_0_20px_rgba(236,178,255,0.2)]'
                    }`}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2 text-sm justify-center">
                        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span> Connecting...
                      </span>
                    ) : isLogin ? (
                      'Enter NIBL'
                    ) : (
                      'Initialize Agent'
                    )}
                  </button>
                  
                  {isLogin && (
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-outline">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-outline-variant bg-transparent text-primary-container focus:ring-0 cursor-pointer" />
                        <span className="group-hover:text-on-surface transition-colors">Stay Logged In</span>
                      </label>
                      <button type="button" className="hover:text-primary-container transition-colors">Emergency Reset</button>
                    </div>
                  )}
                  {!isLogin && (
                    <div className="flex justify-center text-[10px] font-bold uppercase tracking-widest text-outline">
                      <a href="#terms" className="hover:text-secondary transition-colors">Review Service Protocols</a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 px-8 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-8 border-l border-outline-variant/30">
              <div className="text-5xl font-headline font-black text-primary mb-2">1.3B</div>
              <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Tons Wasted Annually</div>
            </div>
            <div className="p-8 border-l border-outline-variant/30 mt-12">
              <div className="text-5xl font-headline font-black text-primary-container mb-2">0.0kg</div>
              <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Your Target Waste</div>
            </div>
            <div className="p-8 border-l border-outline-variant/30">
              <div className="text-5xl font-headline font-black text-secondary mb-2">24/7</div>
              <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Predictive Guard</div>
            </div>
            <div className="p-8 border-l border-outline-variant/30 mt-12">
              <div className="text-5xl font-headline font-black text-tertiary-fixed-dim mb-2">∞</div>
              <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Ecosystem Synergy</div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-32 px-8 max-w-[1440px] mx-auto text-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <span className="text-[25vw] font-black text-primary leading-none uppercase">NIBL</span>
          </div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-headline font-black text-primary mb-8 tracking-tighter uppercase italic">Ready to stop failing your groceries?</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
              <button
                onClick={() => {
                  document.getElementById('auth-container').scrollIntoView({ behavior: 'smooth' });
                  setIsLogin(false);
                }}
                className="w-full md:w-auto px-12 py-6 bg-primary-container text-on-primary-container rounded-full font-headline font-extrabold text-2xl uppercase tracking-tighter hover:scale-110 transition-transform shadow-[0_0_50px_rgba(0,255,159,0.4)]"
              >
                Initialize Protocol
              </button>
              <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest max-w-[200px] text-left border-l border-outline-variant pl-6 hidden md:block">
                Join 50,000+ Agents who have already terminated waste.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#101414] w-full px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-[#00FF9F]/10">
        <div className="text-lg font-bold text-[#00FF9F] font-headline tracking-widest uppercase italic">
          NIBL
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a href="#privacy" className="text-slate-600 hover:text-[#ecb2ff] transition-all duration-200 font-body text-xs tracking-widest uppercase">Privacy Protocol</a>
          <a href="#terms" className="text-slate-600 hover:text-[#ecb2ff] transition-all duration-200 font-body text-xs tracking-widest uppercase">Terms of Waste</a>
          <a href="#docs" className="text-slate-600 hover:text-[#ecb2ff] transition-all duration-200 font-body text-xs tracking-widest uppercase">API Docs</a>
          <a href="#support" className="text-slate-600 hover:text-[#ecb2ff] transition-all duration-200 font-body text-xs tracking-widest uppercase">Contact Support</a>
        </div>
        <div className="text-slate-500 font-body text-[10px] tracking-widest uppercase opacity-80">
          © 2024 NIBL. THE SURPLUS TERMINATED.
        </div>
      </footer>
    </div>
  );
}
