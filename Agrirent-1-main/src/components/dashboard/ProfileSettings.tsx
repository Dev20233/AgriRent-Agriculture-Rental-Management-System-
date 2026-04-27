import React, { useState } from 'react';
import { UserCircle, Save, CheckCircle, Camera, MapPin, Phone, Mail, Tractor } from 'lucide-react';

export default function ProfileSettings() {
  const [form, setForm] = useState({
    name: 'Divya Sharma',
    email: 'divya@farmer.com',
    phone: '+91 98765 43210',
    location: 'Pune, Maharashtra',
    farmSize: '12 Acres',
    cropTypes: 'Wheat, Soybean, Cotton',
    bio: 'Experienced farmer with 10+ years of cultivating wheat and soybean. Looking for reliable equipment to boost productivity each season.',
  });
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'personal' | 'farm' | 'security'>('personal');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2e7d32] to-[#4caf50] rounded-2xl flex items-center justify-center shadow-lg shadow-[#2e7d32]/20">
              <span className="text-white text-2xl font-black">DS</span>
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center shadow-sm hover:border-[#2e7d32] transition-colors">
              <Camera className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">{form.name}</h2>
            <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5" /> {form.location}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#2e7d32] bg-green-50 px-2.5 py-1 rounded-full">
              <Tractor className="w-3 h-3" /> Verified Farmer
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border border-slate-100 rounded-2xl p-1.5 shadow-sm gap-1">
        {(['personal', 'farm', 'security'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold capitalize transition-all ${
              activeTab === tab
                ? 'bg-[#2e7d32] text-white shadow-md'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab === 'personal' ? 'Personal Info' : tab === 'farm' ? 'Farm Details' : 'Security'}
          </button>
        ))}
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        {activeTab === 'personal' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-slate-900 mb-5">Personal Information</h3>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Location
              </label>
              <input
                value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
          </div>
        )}

        {activeTab === 'farm' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-slate-900 mb-5">Farm Details</h3>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Farm Size</label>
              <input
                value={form.farmSize}
                onChange={e => setForm(f => ({ ...f, farmSize: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Crop Types</label>
              <input
                value={form.cropTypes}
                onChange={e => setForm(f => ({ ...f, cropTypes: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Bio / About You</label>
              <textarea
                rows={4}
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all resize-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-slate-900 mb-5">Security Settings</h3>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
              />
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-[#2e7d32] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#1b5e20] transition-colors shadow-lg shadow-[#2e7d32]/20 active:scale-95"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          {saved && (
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2e7d32] animate-in fade-in slide-in-from-left-2">
              <CheckCircle className="w-4 h-4" />
              Changes saved successfully!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
