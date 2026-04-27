import React, { useState } from 'react';
import { PlusCircle, Tractor, CheckCircle, Upload, MapPin, Tag, IndianRupee, AlignLeft, X, Calendar } from 'lucide-react';

interface ListedItem {
  id: number;
  name: string;
  category: string;
  pricePerDay: number;
  city: string;
  description: string;
  availableDays: number;
  status: 'Active' | 'Pending' | 'Paused';
}

const categories = ['Tractors', 'Harvesters', 'Tillers', 'Pumps', 'Seeders', 'Sprayers', 'Other'];

const statusColors: Record<string, string> = {
  Active: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Paused: 'bg-slate-100 text-slate-500',
};

export default function ListEquipment() {
  const [listings, setListings] = useState<ListedItem[]>([
    { id: 1, name: 'Old Power Tiller', category: 'Tillers', pricePerDay: 700, city: 'Lucknow', description: 'Good condition tiller for small farms.', availableDays: 30, status: 'Active' },
    { id: 2, name: 'Water Pump Set', category: 'Pumps', pricePerDay: 500, city: 'Kanpur', description: '3HP diesel pump for irrigation.', availableDays: 15, status: 'Pending' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', category: 'Tractors', pricePerDay: '', city: '', description: '', availableFrom: '', availableUntil: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.pricePerDay || !form.city || !form.description || !form.availableFrom || !form.availableUntil) return;
    const days = Math.max(1, Math.ceil((new Date(form.availableUntil).getTime() - new Date(form.availableFrom).getTime()) / (1000 * 60 * 60 * 24)));
    const newItem: ListedItem = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      pricePerDay: Number(form.pricePerDay),
      city: form.city,
      description: form.description,
      availableDays: days,
      status: 'Pending',
    };
    setListings(prev => [newItem, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setForm({ name: '', category: 'Tractors', pricePerDay: '', city: '', description: '', availableFrom: '', availableUntil: '' });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">List Equipment</h2>
          <p className="text-slate-500 text-sm mt-1">Add your equipment to rent it out to nearby farmers</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#2e7d32] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#2e7d32]/25 hover:bg-[#1b5e20] transition-all active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          Add Equipment
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Listed', value: listings.length, color: 'bg-[#2e7d32]' },
          { label: 'Active', value: listings.filter(l => l.status === 'Active').length, color: 'bg-green-500' },
          { label: 'Pending Review', value: listings.filter(l => l.status === 'Pending').length, color: 'bg-amber-500' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
            <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
              <Tractor className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500 font-semibold">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Listings Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-black text-slate-900">Your Listings</h3>
        </div>
        {listings.length === 0 ? (
          <div className="py-16 text-center">
            <Tractor className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="font-bold text-slate-400">No equipment listed yet</p>
            <p className="text-xs text-slate-300 mt-1">Click "Add Equipment" to get started</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {listings.map(item => (
              <div key={item.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/70 transition-colors">
                <div className="w-10 h-10 bg-[#4caf50]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Tractor className="w-5 h-5 text-[#2e7d32]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm truncate">{item.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-400 font-medium">{item.category}</span>
                    <span className="text-slate-200">•</span>
                    <span className="text-xs text-slate-400 flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />{item.city}
                    </span>
                    <span className="text-slate-200">•</span>
                    <span className="text-xs text-slate-400 flex items-center gap-0.5">
                      <Calendar className="w-2.5 h-2.5" />{item.availableDays} days
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-[#2e7d32] text-sm">₹{item.pricePerDay.toLocaleString()}/day</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{item.availableDays} day{item.availableDays > 1 ? 's' : ''} available</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full flex-shrink-0 ${statusColors[item.status]}`}>
                  {item.status}
                </span>
                <button
                  onClick={() => setListings(prev => prev.filter(l => l.id !== item.id))}
                  className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Equipment Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !submitted && setShowForm(false)} />
          <div className="relative bg-white rounded-2xl w-full max-w-lg shadow-2xl z-10 overflow-hidden">
            {submitted ? (
              <div className="py-16 px-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-10 h-10 text-[#2e7d32]" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Equipment Listed!</h3>
                <p className="text-slate-500 text-sm">Your listing is under review and will go live shortly.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-black text-slate-900">List Your Equipment</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Fill in the details to start renting out</p>
                  </div>
                  <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 bg-slate-50 p-2 rounded-xl transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  {/* Equipment Name */}
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                      <Tractor className="inline w-3 h-3 mr-1" />Equipment Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mahindra 575 DI Tractor"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all placeholder:text-slate-300"
                      required
                    />
                  </div>

                  {/* Category + Price */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                        <Tag className="inline w-3 h-3 mr-1" />Category *
                      </label>
                      <select
                        value={form.category}
                        onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
                      >
                        {categories.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                        <IndianRupee className="inline w-3 h-3 mr-1" />Price / Day (₹) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        placeholder="e.g. 2500"
                        value={form.pricePerDay}
                        onChange={e => setForm(f => ({ ...f, pricePerDay: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all placeholder:text-slate-300"
                        required
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                      <MapPin className="inline w-3 h-3 mr-1" />Your City / Area *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lucknow, Uttar Pradesh"
                      value={form.city}
                      onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all placeholder:text-slate-300"
                      required
                    />
                  </div>

                  {/* Availability Duration */}
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                      <Calendar className="inline w-3 h-3 mr-1" />Availability Period *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">From</span>
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={form.availableFrom || ''}
                          onChange={e => setForm(f => ({ ...f, availableFrom: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
                          required
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Until</span>
                        <input
                          type="date"
                          min={form.availableFrom || new Date().toISOString().split('T')[0]}
                          value={form.availableUntil || ''}
                          onChange={e => setForm(f => ({ ...f, availableUntil: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
                          required
                        />
                      </div>
                    </div>
                    {form.availableFrom && form.availableUntil && (
                      <div className="mt-2 bg-[#e8f5e9] rounded-lg px-3 py-2 flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#2e7d32]" />
                        <span className="text-xs font-bold text-[#2e7d32]">
                          Available for {Math.max(1, Math.ceil((new Date(form.availableUntil).getTime() - new Date(form.availableFrom).getTime()) / (1000 * 60 * 60 * 24)))} days
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                      <AlignLeft className="inline w-3 h-3 mr-1" />Description *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe the condition, year, attachments included..."
                      value={form.description}
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all resize-none placeholder:text-slate-300"
                      required
                    />
                  </div>

                  {/* Photo Upload (UI only) */}
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-5 text-center hover:border-[#4caf50] transition-colors cursor-pointer">
                    <Upload className="w-6 h-6 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-400">Click to upload equipment photos</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">JPG, PNG up to 10MB</p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#2e7d32] text-white font-black py-3.5 rounded-xl hover:bg-[#1b5e20] transition-colors shadow-lg shadow-[#2e7d32]/20 active:scale-95"
                  >
                    Submit Listing
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
