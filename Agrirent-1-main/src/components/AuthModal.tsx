import React, { useState } from 'react';
import { X, Tractor, ChevronDown } from 'lucide-react';

interface AuthModalProps {
  initialView: 'login' | 'signup';
  onClose: () => void;
  onSwitchView: (view: 'login' | 'signup') => void;
  onSuccess?: () => void;
}

const indianStates = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Ladakh','Jammu & Kashmir',
];

export default function AuthModal({ initialView, onClose, onSwitchView, onSuccess }: AuthModalProps) {
  const [step, setStep] = useState<1 | 2>(1);

  if (initialView === 'signup') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
        <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300 z-10 max-h-[90vh] overflow-y-auto">
          <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100 p-2 rounded-full z-10">
            <X className="w-4 h-4" />
          </button>

          <div className="p-7 md:p-9">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6 justify-center">
              <Tractor className="text-[#2e7d32] w-7 h-7" />
              <span className="text-xl font-black tracking-tight text-[#2e7d32]">AgriRent</span>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-6 justify-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${step >= 1 ? 'bg-[#2e7d32] text-white' : 'bg-slate-100 text-slate-400'}`}>1</div>
              <div className={`flex-1 h-0.5 max-w-[40px] transition-all ${step >= 2 ? 'bg-[#2e7d32]' : 'bg-slate-200'}`} />
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${step === 2 ? 'bg-[#2e7d32] text-white' : 'bg-slate-100 text-slate-400'}`}>2</div>
            </div>

            <h2 className="text-2xl font-black text-center mb-1 text-slate-900">
              {step === 1 ? 'Create Account' : 'Your Address'}
            </h2>
            <p className="text-slate-500 text-center mb-6 text-sm">
              {step === 1 ? 'Step 1 of 2 — Basic details' : 'Step 2 of 2 — Where are you located?'}
            </p>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (step === 1) { setStep(2); return; }
              onSuccess?.();
            }}>
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Full Name</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="e.g. Divya Sharma" type="text" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Email Address</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="name@example.com" type="email" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Phone Number</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="+91 00000 00000" type="tel" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Password</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="Min. 8 characters" type="password" required />
                  </div>
                  <button className="btn-primary w-full bg-[#2e7d32] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-[#2e7d32]/20 hover:bg-[#1b5e20] mt-2" type="submit">
                    Continue to Address →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  {/* Village / Street */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Village / Street / Colony</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="e.g. Village Kakori, Near Grain Market" type="text" required />
                  </div>

                  {/* Landmark */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Landmark</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="e.g. Near Railway Station / School / Chowk" type="text" />
                  </div>

                  {/* City + District in a row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">City / Town</label>
                      <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="e.g. Lucknow" type="text" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">District</label>
                      <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm" placeholder="e.g. Lucknow" type="text" required />
                    </div>
                  </div>

                  {/* State + Pincode in a row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">State</label>
                      <div className="relative">
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all text-slate-900 outline-none text-sm appearance-none pr-8" required defaultValue="">
                          <option value="" disabled>Select state</option>
                          {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                        Pincode <span className="text-[#2e7d32]">*</span>
                      </label>
                      <input
                        className="w-full bg-[#f0fdf4] border-2 border-[#4caf50]/40 rounded-xl px-4 py-3 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm font-bold tracking-widest"
                        placeholder="6-digit pincode"
                        type="text"
                        maxLength={6}
                        pattern="\d{6}"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-3.5 rounded-xl font-bold text-sm border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      ← Back
                    </button>
                    <button className="btn-primary flex-1 bg-[#2e7d32] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-[#2e7d32]/20 hover:bg-[#1b5e20]" type="submit">
                      Create Account ✓
                    </button>
                  </div>
                </div>
              )}
            </form>

            <p className="text-center mt-6 text-sm text-slate-600">
              Already have an account?{' '}
              <button onClick={() => onSwitchView('login')} className="btn-nav text-[#2e7d32] font-bold hover:underline">Login</button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Login View — Split Panel ──
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl animate-in fade-in zoom-in duration-300 z-10 overflow-hidden flex flex-col md:flex-row max-h-[92vh]">

        {/* ── Left: Marketing Panel ── */}
        <div className="hidden md:flex md:w-[48%] flex-col justify-between relative overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #1b5e20 0%, #2e7d32 40%, #388e3c 100%)' }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/5 rounded-full" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/[0.03] rounded-full" />

          <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-10">
              <Tractor className="text-white/90 w-7 h-7" />
              <span className="text-xl font-black tracking-tight text-white">AgriRent</span>
            </div>

            {/* Headline */}
            <div className="mb-8">
              <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-3">
                Rent Smarter,<br />Farm Better.
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                India's trusted marketplace for renting agricultural equipment. Save money, access premium machinery, and grow your harvest.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { num: '10K+',  label: 'Farmers' },
                { num: '5,000+', label: 'Equipment' },
                { num: '200+',  label: 'Cities' },
              ].map(s => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10">
                  <div className="text-white font-black text-lg lg:text-xl">{s.num}</div>
                  <div className="text-white/60 text-[10px] font-bold uppercase tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Value Props */}
            <div className="space-y-3 mb-8">
              {[
                { icon: '🔍', text: 'Search by pincode — find equipment near you' },
                { icon: '🛡️', text: 'Verified owners with ratings & reviews' },
                { icon: '💰', text: 'Transparent pricing, no hidden fees' },
              ].map(p => (
                <div key={p.text} className="flex items-center gap-3">
                  <span className="text-lg">{p.icon}</span>
                  <span className="text-white/80 text-xs font-semibold">{p.text}</span>
                </div>
              ))}
            </div>

            {/* Testimonial (pushed to bottom) */}
            <div className="mt-auto bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
              <p className="text-white/90 text-sm italic leading-relaxed mb-3">
                "AgriRent saved me ₹40,000 this season. Instead of buying a harvester, I rented one for 3 days. Brilliant!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white text-xs font-black">RY</div>
                <div>
                  <p className="text-white font-bold text-xs">Ramesh Yadav</p>
                  <p className="text-white/50 text-[10px] font-semibold">Farmer · Lucknow, UP</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[1,2,3,4,5].map(i => <span key={i} className="text-amber-300 text-xs">★</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Login Form ── */}
        <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center relative overflow-y-auto">
          <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100 p-2 rounded-full">
            <X className="w-4 h-4" />
          </button>

          {/* Mobile-only logo */}
          <div className="flex items-center gap-2 mb-6 md:hidden justify-center">
            <Tractor className="text-[#2e7d32] w-7 h-7" />
            <span className="text-xl font-black tracking-tight text-[#2e7d32]">AgriRent</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 mt-2 font-medium text-sm">Log in to manage your rentals, browse equipment, and more.</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onSuccess?.(); }}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1" htmlFor="login-email">Email Address</label>
              <input
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm"
                id="login-email"
                placeholder="farmer@example.com"
                type="email"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 ml-1" htmlFor="login-password">Password</label>
              <input
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:bg-white focus:ring-2 focus:ring-[#4caf50]/20 focus:border-[#4caf50] transition-all placeholder:text-slate-400 text-slate-900 outline-none text-sm"
                id="login-password"
                placeholder="••••••••"
                type="password"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input className="rounded border-slate-300 text-[#2e7d32] focus:ring-[#2e7d32]" type="checkbox" />
                <span className="text-sm font-semibold text-slate-600 group-hover:text-[#2e7d32] transition-colors">Remember Me</span>
              </label>
              <a className="text-sm font-bold text-[#2e7d32] hover:text-[#1b5e20] transition-colors" href="#">Forgot?</a>
            </div>
            <button className="btn-primary w-full bg-[#2e7d32] text-white py-3.5 rounded-xl font-black text-base shadow-lg shadow-[#2e7d32]/20 hover:bg-[#1b5e20] mt-2" type="submit">
              Login
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm font-medium">
              New to AgriRent?{' '}
              <button onClick={() => onSwitchView('signup')} className="btn-nav text-[#2e7d32] font-black hover:underline decoration-2 underline-offset-4 ml-1">Create an Account</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
