import React from 'react';
import { Tractor, LayoutDashboard, Calendar, Search, TrendingUp, Bell, UserCircle, LogOut, X, PlusCircle } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
  notificationCount: number;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'rentals', label: 'My Rentals', icon: Calendar },
  { id: 'browse', label: 'Browse', icon: Search },
  { id: 'list-equipment', label: 'List Equipment', icon: PlusCircle },
  { id: 'earnings', label: 'Earnings', icon: TrendingUp },
  { id: 'notifications', label: 'Alerts', icon: Bell },
  { id: 'profile', label: 'Profile', icon: UserCircle },
];

export default function Sidebar({ activeSection, onSectionChange, onLogout, notificationCount, mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 lg:hidden" onClick={onMobileClose} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-[240px] bg-[#0f1a12] z-50 flex flex-col transition-transform duration-300 ease-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#4caf50] rounded-lg flex items-center justify-center">
              <Tractor className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              AgriRent
            </span>
          </div>
          <button className="lg:hidden text-white/40 hover:text-white p-1 rounded-md transition-colors" onClick={onMobileClose}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-5 h-px bg-white/[0.06] mb-3" />

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          <p className="text-[9px] font-bold text-white/25 uppercase tracking-[0.2em] px-3 mb-2">Navigation</p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { onSectionChange(item.id); onMobileClose(); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-[#4caf50]/15 text-[#4caf50]'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/[0.04]'
                }`}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#4caf50]' : 'text-white/30 group-hover:text-white/60'}`} />
                <span className="truncate">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4caf50]" />}
                {item.id === 'notifications' && notificationCount > 0 && !isActive && (
                  <span className="ml-auto text-[10px] font-bold bg-red-500 text-white w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center leading-none">
                    {notificationCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 space-y-2">
          <div className="mx-2 h-px bg-white/[0.06] mb-2" />
          <div className="flex items-center gap-2.5 px-3 py-2 bg-white/[0.04] rounded-lg">
            <div className="w-7 h-7 bg-gradient-to-br from-[#4caf50] to-[#2e7d32] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[10px] font-bold">DS</span>
            </div>
            <div className="overflow-hidden flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-white/80 truncate">Divya Sharma</p>
              <p className="text-[10px] text-white/30 truncate">divya@farmer.com</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-medium text-white/30 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
