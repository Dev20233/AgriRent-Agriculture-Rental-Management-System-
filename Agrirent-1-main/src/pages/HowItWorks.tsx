import React from 'react';
import { MapPin, Search, Calendar, Handshake, Tractor, DollarSign, TrendingUp, CheckCircle } from 'lucide-react';

function StepCard({ icon: Icon, title, description, stepNumber, children }: any) {
  return (
    <div className="relative bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
      <div className="absolute -top-5 -left-5 w-10 h-10 bg-[#2e7d32] text-white rounded-full flex items-center justify-center font-black text-lg shadow-lg border-4 border-slate-50 z-10">
        {stepNumber}
      </div>
      <div className="w-16 h-16 bg-[#4caf50]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#2e7d32] transition-colors duration-300">
        <Icon className="text-[#2e7d32] group-hover:text-white transition-colors w-8 h-8" />
      </div>
      <h3 className="text-2xl font-bold mb-3 text-slate-900 tracking-tight">{title}</h3>
      <p className="text-slate-600 text-base mb-8 flex-grow leading-relaxed">{description}</p>
      {children && <div className="mt-auto space-y-3">{children}</div>}
    </div>
  );
}

export default function HowItWorks({ onOpenSignup, onNavigate }: { onOpenSignup: () => void, onNavigate: (route: string) => void }) {
  return (
    <div className="bg-slate-50 min-h-screen pb-12 font-sans">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8f5e9]/50 to-transparent -z-10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-[#4caf50]/20 text-[#2e7d32] font-bold text-sm mb-6 tracking-wide uppercase">
            Simple Process
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            How <span className="text-[#2e7d32]">AgriRent</span> Works
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Find and rent farm equipment near you in a few simple steps. We make it easy to get the tools you need.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-12 px-4 max-w-7xl mx-auto relative">
        {/* Connecting Line (Desktop only) */}
        <div className="hidden lg:block absolute top-[140px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#4caf50]/10 via-[#4caf50]/40 to-[#4caf50]/10 z-0"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          <StepCard 
            stepNumber="1"
            icon={MapPin} 
            title="Enter Location" 
            description="Enter your city or enable GPS. Our system fetches the best equipment listings nearby."
          >
            <input 
              type="text" 
              placeholder="Enter your city or zip code" 
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4caf50] focus:ring-2 focus:ring-[#4caf50]/20 transition-all"
            />
            <button className="btn-primary w-full bg-[#e8f5e9] text-[#2e7d32] font-bold py-3 rounded-xl text-sm hover:bg-[#c8e6c9] flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" /> Use My Location
            </button>
          </StepCard>

          <StepCard 
            stepNumber="2"
            icon={Search} 
            title="Browse Gear" 
            description="Explore available tractors, harvesters, and tools. Compare prices, distance, and availability."
          />

          <StepCard 
            stepNumber="3"
            icon={Calendar} 
            title="Book Instantly" 
            description="Select your dates and confirm the booking. Enjoy clear, upfront pricing with no hidden fees."
          />

          <StepCard 
            stepNumber="4"
            icon={Handshake} 
            title="Use & Return" 
            description="Meet the owner, inspect the equipment, get your work done, and return it safely."
          />
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-24 mt-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Earn from Your <span className="text-[#2e7d32]">Equipment</span></h2>
            <p className="text-lg text-slate-600 leading-relaxed">Turn your idle machinery into a steady stream of income. Join our community of equipment owners today.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Tractor className="text-[#4caf50] w-10 h-10" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-slate-900">List Machinery</h4>
              <p className="text-slate-500 text-sm leading-relaxed">Add photos, specs, and availability to your listing.</p>
            </div>
            <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="text-[#4caf50] w-10 h-10" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-slate-900">Set Your Price</h4>
              <p className="text-slate-500 text-sm leading-relaxed">You have full control over your daily or weekly rates.</p>
            </div>
            <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="text-[#4caf50] w-10 h-10" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-slate-900">Get Bookings</h4>
              <p className="text-slate-500 text-sm leading-relaxed">Receive requests from verified local farmers.</p>
            </div>
            <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-[2rem] border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="text-[#4caf50] w-10 h-10" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-slate-900">Earn Income</h4>
              <p className="text-slate-500 text-sm leading-relaxed">Get paid securely and on time for every rental.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 mt-12 bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] text-white text-center px-4 rounded-[3rem] max-w-7xl mx-auto shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Ready to transform your farming?</h2>
          <p className="text-xl text-white/90 mb-12 font-medium">Join thousands of farmers who are already saving money and earning more with AgriRent.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={() => onNavigate('home')} className="btn-cta bg-white text-[#2e7d32] px-10 py-5 rounded-full font-black text-lg hover:bg-slate-50 shadow-xl">
              Browse Equipment
            </button>
            <button onClick={onOpenSignup} className="btn-ghost bg-transparent border-2 border-white/30 backdrop-blur-sm text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 hover:border-white/50">
              List Your Equipment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
