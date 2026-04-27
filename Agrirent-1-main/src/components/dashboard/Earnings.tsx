import React, { useState } from 'react';
import { TrendingUp, IndianRupee, ArrowUpRight, Download, BarChart3, Activity } from 'lucide-react';

const monthlySummary = [
  { month: 'March 2026', rentals: 3, saved: 12200, status: 'Current' },
  { month: 'February 2026', rentals: 5, saved: 24500, status: 'Completed' },
  { month: 'January 2026', rentals: 4, saved: 18000, status: 'Completed' },
  { month: 'December 2025', rentals: 2, saved: 9600, status: 'Completed' },
  { month: 'November 2025', rentals: 6, saved: 31500, status: 'Completed' },
  { month: 'October 2025', rentals: 3, saved: 14200, status: 'Completed' },
];

const topEquipment = [
  { name: 'Power Harvester', rentals: 5, totalSpent: 40000, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCctEwnUdzgp3ljLPiFZmb7MyY5ne5s0Qf4Qr_mpUa7mJAp-7fDUW9_ddcWmql2JTelzOSAD7sB9obhu-SuDN5_keg3z4weWisi1mc2WlMr_vWuPPrxH8J-7SJHyTKoGm1BTW4ghggSZqw3tL1y2gItFVVf5FfI0kkgIOSgJGNHJ-cbl03CYeTeWTY_14u-Fe9K_8FavTvLLelBIpaLa3kFSpAl7DCqBhdJMrsUHkmmLTkds2gOnJBgvg2K9KPxPJWysOpgHbvW0fY' },
  { name: 'Modern Tractor', rentals: 8, totalSpent: 20000, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU' },
  { name: 'Rotary Tiller', rentals: 6, totalSpent: 7200, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHPMJsvqmAXzdpy3qb4YAKUhzRbL4rfwQ9EqpREuySleNq3asN2bJ0BqEr189DuFyHGP7xlOHXWIUFPhb4dwDNC7AqOUghdxjH-mOGdqW-UyrArFR-RsyooVBukJLufW9s5CHBPTl1guVb-TYmixL7H4XZ5jdfaqCyctTp6GTZHUZAyi-R4F01t3gswMrwII_ks92BBqhDv0duXan9Z1FdBF8XBCuXxniBuCb9qPW2scMjbYRFltQynBa-aze6_qSnkGxBPWzsok' },
];

const maxSpend = Math.max(...monthlySummary.map(m => m.saved));

export default function Earnings() {
  const [activeYear, setActiveYear] = useState('2026');
  const totalSpent = monthlySummary.reduce((a, m) => a + m.saved, 0);
  const totalRentals = monthlySummary.reduce((a, m) => a + m.rentals, 0);

  return (
    <div className="space-y-5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Hero card */}
        <div className="rounded-xl p-5 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1b5e20, #2e7d32 60%, #388e3c)' }}>
          <div className="absolute right-3 top-3 w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center">
            <IndianRupee className="w-4 h-4 text-white" />
          </div>
          <p className="text-green-300/70 text-[11px] font-medium mb-1">Total Spent (Season)</p>
          <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            ₹{totalSpent.toLocaleString()}
          </p>
          <div className="flex items-center gap-1 text-green-300/70 text-[11px] font-medium">
            <ArrowUpRight className="w-3 h-3" />
            12% more efficient vs last season
          </div>
        </div>

        <div className="rounded-xl p-5 bg-white border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-[11px] font-medium">Total Rentals</p>
            <div className="w-7 h-7 bg-green-50 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5 text-[#2e7d32]" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{totalRentals}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Across all types</p>
        </div>

        <div className="rounded-xl p-5 bg-white border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-[11px] font-medium">Avg. Cost / Rental</p>
            <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            ₹{Math.round(totalSpent / totalRentals).toLocaleString()}
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">Per booking</p>
        </div>
      </div>

      {/* Mini bar chart (visual) */}
      <div className="bg-white rounded-xl border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Monthly Overview</h2>
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-50 border border-slate-200 rounded-lg p-0.5">
              {['2025', '2026'].map(yr => (
                <button
                  key={yr}
                  onClick={() => setActiveYear(yr)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${activeYear === yr ? 'bg-white text-[#2e7d32] shadow-sm' : 'text-slate-400'}`}
                >
                  {yr}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-[#2e7d32] border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors">
              <Download className="w-3 h-3" /> Export
            </button>
          </div>
        </div>

        {/* Visual bar chart */}
        <div className="flex items-end gap-2 h-28 mb-4">
          {monthlySummary.map((m, i) => {
            const pct = (m.saved / maxSpend) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-bold text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  ₹{(m.saved / 1000).toFixed(0)}k
                </span>
                <div className="w-full bg-slate-50 rounded-md overflow-hidden" style={{ height: '80px' }}>
                  <div
                    className={`w-full rounded-md transition-all duration-500 ${m.status === 'Current' ? 'bg-[#4caf50]' : 'bg-[#2e7d32]/60'}`}
                    style={{ height: `${pct}%`, marginTop: `${100 - pct}%` }}
                  />
                </div>
                <span className="text-[9px] text-slate-400 font-medium">{m.month.slice(0, 3)}</span>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto border-t border-slate-50 pt-3">
          <table className="w-full">
            <thead>
              <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="text-left px-3 py-2">Month</th>
                <th className="text-left px-3 py-2">Rentals</th>
                <th className="text-left px-3 py-2">Amount</th>
                <th className="text-left px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {monthlySummary.map(row => (
                <tr key={row.month} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-3 py-2.5">
                    <p className="text-[12px] font-semibold text-slate-900">{row.month}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-[12px] font-medium text-slate-600">{row.rentals}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-[12px] font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      ₹{row.saved.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      row.status === 'Current' ? 'bg-green-100 text-[#2e7d32]' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Equipment */}
      <div className="bg-white rounded-xl border border-slate-100 p-5">
        <h2 className="text-sm font-bold text-slate-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Most Rented Equipment</h2>
        <div className="space-y-3">
          {topEquipment.map((eq, i) => (
            <div key={eq.name} className="flex items-center gap-3 group hover:bg-slate-50 rounded-lg px-2 py-1.5 -mx-2 transition-colors">
              <span className="text-[14px] font-bold text-slate-300 w-5 text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {i + 1}
              </span>
              <img src={eq.image} alt={eq.name} className="w-9 h-9 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-900 truncate">{eq.name}</p>
                <p className="text-[10px] text-slate-400">{eq.rentals} rentals</p>
              </div>
              <p className="text-[13px] font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                ₹{eq.totalSpent.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
