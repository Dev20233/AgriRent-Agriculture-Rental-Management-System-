import React, { useState } from 'react';
import { Calendar, Tractor, Clock, IndianRupee, ArrowRight, TrendingUp, Bell, Search, Menu, Zap, ChevronRight, Sparkles } from 'lucide-react';
import type { Rental } from '../components/dashboard/MyRentals';
import Sidebar from '../components/dashboard/Sidebar';
import MyRentals from '../components/dashboard/MyRentals';
import BrowseEquipment from '../components/dashboard/BrowseEquipment';
import Earnings from '../components/dashboard/Earnings';
import Notifications, { type Notification } from '../components/dashboard/Notifications';
import ProfileSettings from '../components/dashboard/ProfileSettings';
import ListEquipment from '../components/dashboard/ListEquipment';

const initialRentals: Rental[] = [
  { id: 1, equipment: 'Modern Tractor', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU', startDate: 'Mar 12, 2026', endDate: 'Mar 15, 2026', status: 'Active', pricePerDay: 2500, days: 3 },
  { id: 2, equipment: 'Power Harvester', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCctEwnUdzgp3ljLPiFZmb7MyY5ne5s0Qf4Qr_mpUa7mJAp-7fDUW9_ddcWmql2JTelzOSAD7sB9obhu-SuDN5_keg3z4weWisi1mc2WlMr_vWuPPrxH8J-7SJHyTKoGm1BTW4ghggSZqw3tL1y2gItFVVf5FfI0kkgIOSgJGNHJ-cbl03CYeTeWTY_14u-Fe9K_8FavTvLLelBIpaLa3kFSpAl7DCqBhdJMrsUHkmmLTkds2gOnJBgvg2K9KPxPJWysOpgHbvW0fY', startDate: 'Mar 10, 2026', endDate: 'Mar 13, 2026', status: 'Returning Today', pricePerDay: 8000, days: 3 },
  { id: 3, equipment: 'Rotary Tiller', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHPMJsvqmAXzdpy3qb4YAKUhzRbL4rfwQ9EqpREuySleNq3asN2bJ0BqEr189DuFyHGP7xlOHXWIUFPhb4dwDNC7AqOUghdxjH-mOGdqW-UyrArFR-RsyooVBukJLufW9s5CHBPTl1guVb-TYmixL7H4XZ5jdfaqCyctTp6GTZHUZAyi-R4F01t3gswMrwII_ks92BBqhDv0duXan9Z1FdBF8XBCuXxniBuCb9qPW2scMjbYRFltQynBa-aze6_qSnkGxBPWzsok', startDate: 'Mar 16, 2026', endDate: 'Mar 20, 2026', status: 'Upcoming', pricePerDay: 1200, days: 4 },
  { id: 4, equipment: 'Modern Tractor', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU', startDate: 'Feb 20, 2026', endDate: 'Feb 23, 2026', status: 'Completed', pricePerDay: 2500, days: 3 },
];

const initialNotifications: Notification[] = [
  { id: 1, title: 'Rental Confirmed', message: 'Your booking for Modern Tractor (Mar 12–15) has been confirmed.', time: '2h ago', read: false, type: 'booking' },
  { id: 2, title: 'Return Reminder', message: 'Power Harvester is due for return today.', time: '5h ago', read: false, type: 'reminder' },
  { id: 3, title: 'Payment Processed', message: '₹7,500 payment for Rotary Tiller has been processed.', time: '1d ago', read: false, type: 'payment' },
  { id: 4, title: 'New Equipment Listed', message: '3 new tractors are now available near you.', time: '2d ago', read: true, type: 'info' },
  { id: 5, title: 'Season Offer', message: 'Get 15% off on any harvester this March!', time: '3d ago', read: true, type: 'info' },
];

/* ── Stat card (compact) ── */
function StatCard({ label, value, sub, icon: Icon, accent, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl p-4 border transition-all duration-150 ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
      style={{
        background: `linear-gradient(135deg, ${accent}08, ${accent}04)`,
        borderColor: `${accent}18`,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${accent}15` }}>
          <Icon className="w-4 h-4" style={{ color: accent }} />
        </div>
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-2xl font-bold text-slate-900 leading-none mb-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        {value}
      </p>
      <p className="text-[11px] text-slate-400">{sub}</p>
    </div>
  );
}

/* ── Recommended strip ── */
const recommended = [
  { name: 'Modern Tractor', price: 2500, tag: 'Popular', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU' },
  { name: 'Irrigation Pump', price: 800, tag: 'Budget', img: 'https://t4.ftcdn.net/jpg/02/52/14/07/360_F_252140768_SnGTcY8Bx66G0ueB7PfoBY0EfABHMxaD.jpg' },
  { name: 'Field Sprayer', price: 600, tag: 'New', img: 'https://t4.ftcdn.net/jpg/04/25/75/00/360_F_425750046_WD9YGhViRgHRxd6SdEonQEFjW2j24YZo.jpg' },
];

/* ── Overview Section ── */
function OverviewSection({ rentals, onCancelRental, onNavigate, activeRentals, pendingCount, unreadCount }: {
  rentals: Rental[]; onCancelRental: (id: number) => void; onNavigate: (s: string) => void;
  activeRentals: number; pendingCount: number; unreadCount: number;
}) {
  const totalSpent = rentals.reduce((a, r) => a + r.pricePerDay * r.days, 0);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-xl p-5" style={{ background: 'linear-gradient(135deg, #1b5e20, #2e7d32 60%, #388e3c)' }}>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.06]">
          <Tractor className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <p className="text-green-300/80 text-[12px] font-medium mb-0.5">{greeting} 🌾</p>
          <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Welcome back, Divya
          </h2>
          <p className="text-green-200/70 text-[12px]">
            <span className="text-white font-semibold">{activeRentals}</span> active rental{activeRentals !== 1 ? 's' : ''} · 
            <span className="text-white font-semibold"> {unreadCount}</span> unread alert{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <StatCard label="Active" value={activeRentals} sub="Currently renting" icon={Zap} accent="#2e7d32" onClick={() => onNavigate('rentals')} />
        <StatCard label="Pending" value={pendingCount} sub="Awaiting confirm" icon={Clock} accent="#f59e0b" onClick={() => onNavigate('rentals')} />
        <StatCard label="Spent" value={`₹${totalSpent.toLocaleString()}`} sub="This season" icon={IndianRupee} accent="#3b82f6" onClick={() => onNavigate('earnings')} />
        <StatCard label="Available" value="47" sub="Near your area" icon={TrendingUp} accent="#2e7d32" onClick={() => onNavigate('browse')} />
      </div>

      {/* Two-column: Recent + Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Recent Rentals (2/3 width) */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Recent Rentals</h3>
            <button onClick={() => onNavigate('rentals')} className="text-[11px] font-semibold text-[#2e7d32] hover:underline flex items-center gap-0.5">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <MyRentals rentals={rentals} onCancel={onCancelRental} compact />
        </div>

        {/* Quick Actions (1/3 width) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Quick Actions</h3>
          {[
            { label: 'Browse Equipment', desc: 'Find nearby machinery', icon: Search, section: 'browse', color: '#2e7d32' },
            { label: 'List Your Equipment', desc: 'Start earning today', icon: Sparkles, section: 'list-equipment', color: '#7c3aed' },
            { label: 'View Earnings', desc: 'Track your spending', icon: TrendingUp, section: 'earnings', color: '#3b82f6' },
          ].map(a => (
            <button
              key={a.label}
              onClick={() => onNavigate(a.section)}
              className="w-full flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 text-left group"
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${a.color}10` }}>
                <a.icon className="w-4 h-4" style={{ color: a.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-slate-900">{a.label}</p>
                <p className="text-[11px] text-slate-400">{a.desc}</p>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Recommended</h3>
          <button onClick={() => onNavigate('browse')} className="text-[11px] font-semibold text-[#2e7d32] hover:underline flex items-center gap-0.5">
            See all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recommended.map(eq => (
            <div key={eq.name} className="bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group">
              <div className="h-28 overflow-hidden relative">
                <span className="absolute top-2 left-2 z-10 text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/90 backdrop-blur text-[#2e7d32]">{eq.tag}</span>
                <img src={eq.img} alt={eq.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-semibold text-slate-900">{eq.name}</p>
                  <p className="text-[12px] font-bold text-[#2e7d32]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    ₹{eq.price.toLocaleString()}<span className="text-slate-400 font-normal text-[10px]">/day</span>
                  </p>
                </div>
                <button onClick={() => onNavigate('browse')} className="bg-[#2e7d32] text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg hover:bg-[#1b5e20] active:scale-95 transition-all">
                  Rent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Section Titles ── */
const sectionTitles: Record<string, string> = {
  overview: 'Dashboard',
  rentals: 'My Rentals',
  browse: 'Browse Equipment',
  'list-equipment': 'List Equipment',
  earnings: 'Earnings',
  notifications: 'Notifications',
  profile: 'Profile Settings',
};

/* ── Main Dashboard ── */
interface DashboardProps { onLogout: () => void; }

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [rentals, setRentals] = useState<Rental[]>(initialRentals);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;
  const activeRentals = rentals.filter(r => r.status === 'Active' || r.status === 'Returning Today').length;
  const pendingCount = rentals.filter(r => r.status === 'Upcoming').length;

  const handleCancelRental = (id: number) => setRentals(prev => prev.map(r => r.id === id ? { ...r, status: 'Cancelled' as const } : r));
  const handleAddRental = (rental: Rental) => { setRentals(prev => [...prev, rental]); setTimeout(() => setActiveSection('rentals'), 2200); };
  const handleMarkAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const handleMarkRead = (id: number) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const handleHeaderSearch = (e: React.FormEvent) => { e.preventDefault(); if (headerSearch.trim()) setActiveSection('browse'); };

  return (
    <div className="flex h-screen bg-[#f7f8fa] overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={onLogout}
        notificationCount={unreadCount}
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100/80 px-5 py-2.5 flex items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-[15px] font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {sectionTitles[activeSection]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <form onSubmit={handleHeaderSearch} className="hidden md:flex items-center gap-2 bg-slate-50/80 border border-slate-200/80 rounded-lg px-2.5 py-1.5">
              <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <input
                value={headerSearch}
                onChange={e => setHeaderSearch(e.target.value)}
                placeholder="Search..."
                className="bg-transparent text-[12px] outline-none w-32 text-slate-900 placeholder:text-slate-400"
              />
            </form>

            {/* Bell */}
            <button
              onClick={() => setActiveSection('notifications')}
              className="relative p-2 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200/80"
            >
              <Bell className="w-4 h-4 text-slate-500" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Avatar */}
            <button
              onClick={() => setActiveSection('profile')}
              className="flex items-center gap-2 hover:bg-slate-50 rounded-lg px-2 py-1.5 transition-colors"
            >
              <div className="w-7 h-7 bg-gradient-to-br from-[#4caf50] to-[#2e7d32] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-[10px] font-bold">DS</span>
              </div>
              <span className="text-[12px] font-semibold text-slate-700 hidden sm:block">Divya</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-5">
          {activeSection === 'overview' && (
            <OverviewSection
              rentals={rentals}
              onCancelRental={handleCancelRental}
              onNavigate={setActiveSection}
              activeRentals={activeRentals}
              pendingCount={pendingCount}
              unreadCount={unreadCount}
            />
          )}
          {activeSection === 'rentals' && <MyRentals rentals={rentals} onCancel={handleCancelRental} />}
          {activeSection === 'browse' && <BrowseEquipment onAddRental={handleAddRental} />}
          {activeSection === 'earnings' && <Earnings />}
          {activeSection === 'notifications' && <Notifications notifications={notifications} onMarkAllRead={handleMarkAllRead} onMarkRead={handleMarkRead} />}
          {activeSection === 'profile' && <ProfileSettings />}
          {activeSection === 'list-equipment' && <ListEquipment />}
        </main>
      </div>
    </div>
  );
}
