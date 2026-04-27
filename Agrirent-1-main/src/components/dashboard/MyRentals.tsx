import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock, AlertCircle, XCircle, Eye, X } from 'lucide-react';

export interface Rental {
  id: number;
  equipment: string;
  image: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Returning Today' | 'Upcoming' | 'Completed' | 'Cancelled';
  pricePerDay: number;
  days: number;
}

const statusConfig: Record<string, { label: string; class: string; dotClass: string; icon: React.FC<any> }> = {
  'Active': { label: 'Active', class: 'bg-green-100 text-green-700', dotClass: 'bg-green-500', icon: CheckCircle },
  'Returning Today': { label: 'Returning Today', class: 'bg-amber-100 text-amber-700', dotClass: 'bg-amber-500', icon: AlertCircle },
  'Upcoming': { label: 'Upcoming', class: 'bg-blue-100 text-blue-700', dotClass: 'bg-blue-500', icon: Clock },
  'Completed': { label: 'Completed', class: 'bg-slate-100 text-slate-600', dotClass: 'bg-slate-400', icon: CheckCircle },
  'Cancelled': { label: 'Cancelled', class: 'bg-red-100 text-red-600', dotClass: 'bg-red-400', icon: XCircle },
};

interface MyRentalsProps {
  rentals: Rental[];
  onCancel: (id: number) => void;
  compact?: boolean;
}

export default function MyRentals({ rentals, onCancel, compact = false }: MyRentalsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');
  const [detailRental, setDetailRental] = useState<Rental | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<number | null>(null);

  const filtered = rentals.filter(r => {
    if (r.status === 'Cancelled') return false;
    if (compact) return r.status !== 'Completed';
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return r.status === 'Active' || r.status === 'Returning Today';
    if (activeTab === 'upcoming') return r.status === 'Upcoming';
    if (activeTab === 'completed') return r.status === 'Completed';
    return true;
  });

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-5 border-b border-slate-100 gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#2e7d32]" />
            <h2 className="text-lg font-black text-slate-900">{compact ? 'Recent Rentals' : 'My Rentals'}</h2>
            <span className="bg-slate-100 text-slate-600 text-xs font-black px-2 py-0.5 rounded-full">{filtered.length}</span>
          </div>
          {!compact && (
            <div className="flex bg-slate-50 rounded-xl p-1 gap-1 border border-slate-200">
              {(['all', 'active', 'upcoming', 'completed'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    activeTab === tab ? 'bg-white text-[#2e7d32] shadow-sm' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="font-bold text-slate-400">No rentals found</p>
            <p className="text-xs text-slate-300 mt-1">Rentals will appear here once you book equipment</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs font-black text-slate-400 uppercase tracking-wider bg-slate-50/80 border-b border-slate-100">
                  <th className="text-left px-6 py-3">Equipment</th>
                  <th className="text-left px-6 py-3">Rental Period</th>
                  <th className="text-left px-6 py-3">Total Cost</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(rental => {
                  const config = statusConfig[rental.status];
                  const StatusIcon = config.icon;
                  const totalCost = rental.pricePerDay * rental.days;
                  return (
                    <tr key={rental.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={rental.image} alt={rental.equipment} className="w-12 h-12 rounded-xl object-cover border border-slate-100" />
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{rental.equipment}</p>
                            <p className="text-xs text-slate-400 mt-0.5">₹{rental.pricePerDay.toLocaleString()}/day</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-700">{rental.startDate}</p>
                        <p className="text-xs text-slate-400 mt-0.5">to {rental.endDate} · {rental.days}d</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-black text-slate-900">₹{totalCost.toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${config.class}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} />
                          {config.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setDetailRental(rental)}
                            className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#2e7d32] hover:bg-green-50 px-2.5 py-1.5 rounded-lg transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </button>
                          {(rental.status === 'Active' || rental.status === 'Upcoming') && (
                            <button
                              onClick={() => setConfirmCancelId(rental.id)}
                              className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-all"
                            >
                              <X className="w-3.5 h-3.5" /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {detailRental && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDetailRental(null)} />
          <div className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl z-10 overflow-hidden">
            <div className="h-48 relative">
              <img src={detailRental.image} alt={detailRental.equipment} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setDetailRental(null)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 p-2 rounded-full hover:bg-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5">
                <h3 className="text-xl font-black text-white">{detailRental.equipment}</h3>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold mt-1 ${statusConfig[detailRental.status].class}`}>
                  {detailRental.status}
                </span>
              </div>
            </div>
            <div className="p-6 space-y-3">
              {[
                { label: 'Start Date', value: detailRental.startDate },
                { label: 'End Date', value: detailRental.endDate },
                { label: 'Duration', value: `${detailRental.days} days` },
                { label: 'Daily Rate', value: `₹${detailRental.pricePerDay.toLocaleString()}` },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-sm text-slate-500 font-medium">{row.label}</span>
                  <span className="text-sm font-bold text-slate-900">{row.value}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <span className="text-base font-black text-slate-900">Total Cost</span>
                <span className="text-xl font-black text-[#2e7d32]">₹{(detailRental.pricePerDay * detailRental.days).toLocaleString()}</span>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={() => setDetailRental(null)}
                className="w-full bg-[#2e7d32] text-white font-bold py-3 rounded-xl hover:bg-[#1b5e20] transition-colors active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirm Modal */}
      {confirmCancelId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setConfirmCancelId(null)} />
          <div className="relative bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl z-10 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Cancel Rental?</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">Are you sure you want to cancel this rental? This cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmCancelId(null)}
                className="flex-1 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Keep It
              </button>
              <button
                onClick={() => { onCancel(confirmCancelId); setConfirmCancelId(null); }}
                className="flex-1 bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors active:scale-95"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
