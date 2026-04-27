import React from 'react';
import { Users, Brain, Leaf, ArrowRight } from 'lucide-react';

interface CommunityProps {
  onOpenSignup: () => void;
}

export default function Community({ onOpenSignup }: CommunityProps) {
  return (
    <section className="py-24 bg-white dark:bg-background-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video">
              <img 
                alt="Farmers working together in a lush field" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnrC9V6y8V9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y9y"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                <div className="glass-effect px-6 py-3 rounded-full flex items-center gap-3">
                  <div className="flex -space-x-3">
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-300"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-400"></div>
                  </div>
                  <span className="text-sm font-bold text-white">Join 500+ local cooperatives</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <h2 className="text-4xl font-black text-agri-green dark:text-white mb-6 leading-tight">Harvesting Success Through Community</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">We believe that agriculture is strongest when we work together. Our platform connects you with regional farming communities, sharing tools and knowledge for a better yield.</p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <Users className="text-primary font-bold w-6 h-6" />
                <span className="font-semibold text-slate-700 dark:text-slate-200">Community tool-sharing programs</span>
              </li>
              <li className="flex items-center gap-3">
                <Brain className="text-primary font-bold w-6 h-6" />
                <span className="font-semibold text-slate-700 dark:text-slate-200">Peer-to-peer farming expertise</span>
              </li>
              <li className="flex items-center gap-3">
                <Leaf className="text-primary font-bold w-6 h-6" />
                <span className="font-semibold text-slate-700 dark:text-slate-200">Sustainable collective practices</span>
              </li>
            </ul>
            <button 
              onClick={onOpenSignup}
              className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
            >
              Join Our Community <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
