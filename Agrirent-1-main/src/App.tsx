/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Tractor, Search, Headset, ShieldCheck, Truck, ArrowRight, Send, Instagram, Github, Menu, X } from 'lucide-react';
import AuthModal from './components/AuthModal';
import HowItWorks from './pages/HowItWorks';
import Dashboard from './pages/Dashboard';
import LanguageSwitcher from './components/LanguageSwitcher';
import { I18nProvider, useI18n } from './i18n';

/* ─── Parallax hook: shifts Y by a factor of scroll ─── */
function useParallax(speed = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  const onScroll = useCallback(() => {
    if (!ticking.current) {
      ticking.current = true;
      requestAnimationFrame(() => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const offset = rect.top;
          ref.current.style.transform = `translateY(${offset * speed}px)`;
        }
        ticking.current = false;
      });
    }
  }, [speed]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  return ref;
}

/* ─── Scroll-reveal hook: fade/slide children in view ─── */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Navbar({ onOpenLogin, onOpenSignup, currentRoute, onNavigate }: { onOpenLogin: () => void, onOpenSignup: () => void, currentRoute: string, onNavigate: (route: string) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useI18n();

  const navItems = [
    { id: 'home',         label: t('nav.home') },
    { id: 'how-it-works', label: t('nav.howItWorks') },
    { id: 'browse',       label: t('nav.browseEquipment') },
    { id: 'list',         label: t('nav.listEquipment') },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'browse') {
      if (currentRoute !== 'home') { onNavigate('home'); setTimeout(() => document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth' }), 100); }
      else { document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth' }); }
    } else if (id === 'list') {
      onOpenSignup();
    } else {
      onNavigate(id);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <Tractor className="text-[#2e7d32] w-8 h-8" />
            <span className="text-2xl font-black tracking-tight text-[#2e7d32]">AgriRent</span>
          </div>
          
          {/* Desktop Nav — sliding active pill */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 border border-slate-200 rounded-full px-2 py-1.5 relative">
            {navItems.map(item => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`btn-nav relative px-4 py-2 rounded-full text-sm font-semibold z-10 transition-colors duration-200 ${
                    isActive ? 'text-[#2e7d32]' : 'text-slate-600 hover:text-[#2e7d32]'
                  }`}
                  style={{ isolation: 'isolate' }}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 bg-white rounded-full shadow-sm"
                      style={{
                        animation: 'pill-slide-in 0.25s cubic-bezier(0.34,1.4,0.64,1) both',
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            <button onClick={onOpenLogin} className="btn-nav text-sm font-bold text-slate-700 hover:text-[#2e7d32] transition-colors">
              {t('nav.login')}
            </button>
            <button 
              onClick={onOpenSignup}
              className="btn-primary bg-[#2e7d32] text-white px-6 py-2 rounded-full font-bold text-sm shadow-md hover:bg-[#1b5e20]"
            >
              {t('nav.signup')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button className="p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4">
          {navItems.map(item => (
            <button key={item.id} onClick={() => handleNavClick(item.id)} className="block w-full text-left text-sm font-semibold text-slate-700">{item.label}</button>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <button onClick={() => { onOpenLogin(); setIsMobileMenuOpen(false); }} className="w-full text-center py-2 text-sm font-bold text-slate-700 border border-slate-200 rounded-full">{t('nav.login')}</button>
            <button onClick={() => { onOpenSignup(); setIsMobileMenuOpen(false); }} className="w-full text-center py-2 bg-[#2e7d32] text-white rounded-full font-bold text-sm">{t('nav.signup')}</button>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ onOpenSignup, onNavigate }: { onOpenSignup: () => void, onNavigate: (route: string) => void }) {
  const { t } = useI18n();
  const bgRef = useParallax(0.35);
  const { ref: textRef, visible: textVisible } = useScrollReveal(0.1);

  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <div className="absolute inset-0 z-0" style={{ top: '-15%', bottom: '-15%' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent z-10" />
        <div ref={bgRef} className="w-full h-full will-change-transform">
          <img 
            alt="Lush green farm landscape at sunrise" 
            className="w-full h-full object-cover scale-110" 
            src="https://t4.ftcdn.net/jpg/07/97/73/47/360_F_797734701_vwHACkQc2BjJEUAtVwsQ4taHEHCrovup.jpg"
          />
        </div>
      </div>
      <div
        ref={textRef}
        className={`relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full transition-all duration-1000 ease-out ${
          textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium text-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-[#4caf50]" />
            {t('hero.badge')}
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tight">
            {t('hero.title1')}<span className="text-[#4caf50]">{t('hero.title2')}</span>
          </h1>
          <p className="text-lg md:text-xl font-medium mb-10 text-slate-200 leading-relaxed max-w-xl">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={onOpenSignup} className="btn-primary bg-[#2e7d32] text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-[#2e7d32]/30 hover:bg-[#1b5e20] flex items-center justify-center gap-2">
              {t('hero.cta1')} <ArrowRight className="w-5 h-5 icon-nudge" />
            </button>
            <button onClick={() => onNavigate('how-it-works')} className="btn-ghost bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20">
              {t('hero.cta2')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const { t } = useI18n();
  const { ref: leftRef,  visible: leftVis }  = useScrollReveal(0.12);
  const { ref: rightRef, visible: rightVis } = useScrollReveal(0.12);
  const imgParallax = useParallax(0.15);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            ref={leftRef}
            className={`transition-all duration-700 ease-out ${
              leftVis ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">{t('features.title1')}<span className="text-[#2e7d32]">{t('features.title2')}</span></h2>
            <p className="text-slate-600 mb-12 text-lg leading-relaxed">
              {t('features.subtitle')}
            </p>
            <div className="space-y-6">
              {[
                { icon: <Headset className="text-[#2e7d32] group-hover:text-white transition-colors w-8 h-8" />, title: t('features.support.title'), desc: t('features.support.desc') },
                { icon: <ShieldCheck className="text-[#2e7d32] group-hover:text-white transition-colors w-8 h-8" />, title: t('features.verified.title'), desc: t('features.verified.desc') },
                { icon: <Truck className="text-[#2e7d32] group-hover:text-white transition-colors w-8 h-8" />, title: t('features.delivery.title'), desc: t('features.delivery.desc') },
              ].map((f, i) => (
                <div
                  key={i}
                  className={`flex gap-6 group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
                    leftVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: leftVis ? `${i * 150}ms` : '0ms' }}
                >
                  <div className="shrink-0 w-16 h-16 bg-[#4caf50]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#2e7d32] transition-colors duration-300">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">{f.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            ref={rightRef}
            className={`relative transition-all duration-700 ease-out delay-200 ${
              rightVis ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#4caf50]/20 to-transparent rounded-[2.5rem] blur-2xl -z-10" />
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <div ref={imgParallax} className="w-full h-[120%] -mt-[10%] will-change-transform">
                <img 
                  alt="Farmers renting and inspecting agricultural equipment" 
                  className="w-full h-full object-cover" 
                  src="https://www.shutterstock.com/shutterstock/photos/2015317226/display_1500/stock-photo-happy-indian-village-farmer-man-and-bank-employee-negotiating-terms-and-conditions-of-bank-2015317226.jpg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Equipment({ onOpenSignup }: { onOpenSignup: () => void }) {
  const { t } = useI18n();
  const { ref: headerRef, visible: headerVis } = useScrollReveal(0.1);
  const { ref: cardsRef,  visible: cardsVis }  = useScrollReveal(0.08);

  const cards = [
    { name: t('equipment.tractor.name'), desc: t('equipment.tractor.desc'), price: '₹2,500', badge: t('equipment.available'), badgeColor: 'text-[#2e7d32]', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU' },
    { name: t('equipment.harvester.name'), desc: t('equipment.harvester.desc'), price: '₹8,000', badge: t('equipment.available'), badgeColor: 'text-[#2e7d32]', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCctEwnUdzgp3ljLPiFZmb7MyY5ne5s0Qf4Qr_mpUa7mJAp-7fDUW9_ddcWmql2JTelzOSAD7sB9obhu-SuDN5_keg3z4weWisi1mc2WlMr_vWuPPrxH8J-7SJHyTKoGm1BTW4ghggSZqw3tL1y2gItFVVf5FfI0kkgIOSgJGNHJ-cbl03CYeTeWTY_14u-Fe9K_8FavTvLLelBIpaLa3kFSpAl7DCqBhdJMrsUHkmmLTkds2gOnJBgvg2K9KPxPJWysOpgHbvW0fY' },
    { name: t('equipment.tiller.name'), desc: t('equipment.tiller.desc'), price: '₹1,200', badge: t('equipment.highDemand'), badgeColor: 'text-amber-600', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHPMJsvqmAXzdpy3qb4YAKUhzRbL4rfwQ9EqpREuySleNq3asN2bJ0BqEr189DuFyHGP7xlOHXWIUFPhb4dwDNC7AqOUghdxjH-mOGdqW-UyrArFR-RsyooVBukJLufW9s5CHBPTl1guVb-TYmixL7H4XZ5jdfaqCyctTp6GTZHUZAyi-R4F01t3gswMrwII_ks92BBqhDv0duXan9Z1FdBF8XBCuXxniBuCb9qPW2scMjbYRFltQynBa-aze6_qSnkGxBPWzsok' },
  ];

  return (
    <section id="equipment" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row justify-between items-end mb-12 gap-4 transition-all duration-700 ease-out ${
            headerVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">{t('equipment.title')}</h2>
            <p className="text-slate-600 text-lg">{t('equipment.subtitle')}</p>
          </div>
          <button onClick={onOpenSignup} className="btn-white text-[#2e7d32] font-bold flex items-center gap-2 bg-[#4caf50]/10 px-6 py-3 rounded-full hover:bg-[#4caf50]/20">
            {t('equipment.viewAll')} <ArrowRight className="w-5 h-5 icon-nudge" />
          </button>
        </div>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <div
              key={i}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group flex flex-col ${
                cardsVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
              }`}
              style={{ transitionDelay: cardsVis ? `${i * 150}ms` : '0ms' }}
            >
              <div className="h-64 overflow-hidden relative">
                <div className={`absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold ${c.badgeColor} shadow-sm`}>
                  {c.badge}
                </div>
                <img alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={c.img} />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">{c.name}</h3>
                  <div className="text-right">
                    <span className="block text-[#2e7d32] font-black text-xl">{c.price}</span>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{t('equipment.perDay')}</span>
                  </div>
                </div>
                <p className="text-slate-600 mb-8 flex-grow">{c.desc}</p>
                <button onClick={onOpenSignup} className="btn-white w-full bg-slate-50 border border-slate-200 text-slate-900 py-4 rounded-2xl font-bold hover:bg-[#2e7d32] hover:text-white hover:border-[#2e7d32] transition-all duration-300 active:scale-95">
                  {t('equipment.rentNow')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ onOpenSignup }: { onOpenSignup: () => void }) {
  const { t } = useI18n();
  const bgRef = useParallax(0.2);
  const { ref: contentRef, visible: contentVis } = useScrollReveal(0.15);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[3rem] bg-slate-900 overflow-hidden relative min-h-[450px] flex items-center shadow-2xl">
          <div className="absolute inset-0" style={{ top: '-20%', bottom: '-20%' }}>
            <div ref={bgRef} className="w-full h-full will-change-transform">
              <img 
                alt="Farmers in a golden wheat field" 
                className="w-full h-full object-cover opacity-40 mix-blend-overlay scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcXjQ2WMDubWfLGPgHvSPECpTg75DJqBj_17xG-1oSrrd1CDmLR5uPiRDuF3jTzGK7gZJvjtpDUSgrlkWWo2LOyFKrjvk7dC70PCi6GdsC1M56528K9q886GpGbVOtKHNAuANfJ1WNsOh_HPgBQqZ_r4tGh6TD5sN10xuQJIAraIBNESSmM9nfGFzs0OJ7st22DKqQrlLnOHz2mZiAcwCDRiDMZX3GqGByGoEleez32zg5fRpCkfL3efmisY4Fqvt_FP1NhcYR0Ok"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2e7d32]/80 to-transparent" />
          <div
            ref={contentRef}
            className={`relative z-10 p-12 md:p-20 max-w-3xl transition-all duration-800 ease-out ${
              contentVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight">{t('cta.title')}</h2>
            <p className="text-white/90 text-xl mb-10 leading-relaxed font-medium">{t('cta.subtitle')}</p>
            <button 
              onClick={onOpenSignup}
              className="btn-cta bg-white text-[#2e7d32] px-10 py-5 rounded-full font-black text-lg shadow-xl hover:bg-slate-50 flex items-center gap-2"
            >
              {t('cta.button')} <ArrowRight className="w-6 h-6 icon-nudge" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  const { ref: footerRef, visible: footerVis } = useScrollReveal(0.1);

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 overflow-hidden">
      <div
        ref={footerRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          footerVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <Tractor className="text-[#4caf50] w-8 h-8" />
            <span className="text-2xl font-black tracking-tight text-white">AgriRent</span>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-300 hover:text-white transition-colors" href="#">{t('footer.about')}</a>
            <a className="text-slate-300 hover:text-white transition-colors" href="#">{t('footer.contact')}</a>
            <a className="text-slate-300 hover:text-white transition-colors" href="#">{t('footer.faq')}</a>
          </div>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2e7d32] transition-colors" href="https://www.instagram.com/agrirent.pvt?utm_source=qr&igsh=MWN1cXdueTlvOWd4cw==" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-5 h-5" />
            </a>
            <a className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2e7d32] transition-colors" href="#">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}

/* Route order for direction-aware slides */
const routeOrder: Record<string, number> = { home: 0, 'how-it-works': 1 };

function AppContent() {
  const [authModalState, setAuthModalState] = useState<'closed' | 'login' | 'signup'>('closed');
  const [currentRoute, setCurrentRoute] = useState<'home' | 'how-it-works' | 'dashboard'>('home');
  const [slideDir, setSlideDir] = useState<'right' | 'left'>('right');

  const handleNavigate = (route: string) => {
    const from = routeOrder[currentRoute] ?? 0;
    const to   = routeOrder[route]        ?? 0;
    setSlideDir(to >= from ? 'right' : 'left');
    setCurrentRoute(route as any);
  };

  const handleLoginSuccess = () => {
    setAuthModalState('closed');
    setCurrentRoute('dashboard');
  };

  if (currentRoute === 'dashboard') {
    return <Dashboard onLogout={() => handleNavigate('home')} />;
  }

  return (
    <div className="bg-white font-display text-slate-900 antialiased min-h-screen flex flex-col">
      <Navbar 
        onOpenLogin={() => setAuthModalState('login')} 
        onOpenSignup={() => setAuthModalState('signup')}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
      />
      
      <main
        key={currentRoute}
        className={`flex-grow ${slideDir === 'right' ? 'page-slide-right' : 'page-slide-left'}`}
      >
        {currentRoute === 'home' ? (
          <>
            <Hero onOpenSignup={() => setAuthModalState('signup')} onNavigate={handleNavigate} />
            <Features />
            <Equipment onOpenSignup={() => setAuthModalState('signup')} />
            <CTA onOpenSignup={() => setAuthModalState('signup')} />
          </>
        ) : (
          <HowItWorks onOpenSignup={() => setAuthModalState('signup')} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer />
      
      {authModalState !== 'closed' && (
        <AuthModal 
          initialView={authModalState} 
          onClose={() => setAuthModalState('closed')} 
          onSwitchView={(view) => setAuthModalState(view)}
          onSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
