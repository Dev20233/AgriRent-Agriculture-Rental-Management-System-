import React, { useState } from 'react';
import { Search, X, Calendar, CheckCircle, Filter, MapPin, Phone, Star, Hash, Home, ChevronDown } from 'lucide-react';
import type { Rental } from './MyRentals';

export interface Address {
  street: string;
  landmark: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
}

export interface Equipment {
  id: number;
  name: string;
  description: string;
  image: string;
  pricePerDay: number;
  category: string;
  available: boolean;
  tag?: string;
  tagColor?: string;
  ownerName: string;
  ownerPhone: string;
  ownerRating: number;
  ownerReviews: number;
  address: Address;
}

const allEquipment: Equipment[] = [
  {
    id: 1, name: 'Modern Tractor',
    description: 'High-performance 50HP tractor with multiple attachments for versatile farming needs.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1SXrwJJmhrsJTHyBet28eA9uvIrO9tpAnl1sFMIc3IvZl90sIR_a9TbBSZB1AQdocHQ75pqzU20CLT6tsrjaDzxqfWV8Thcv15puLcjlcO4_vyDC0IJnxF_ySWQumZhNV0ymPtMZnoeivGWAjM3Tx63XC_eW9AK-IMqZ_u84wK-hQHLYOTXLYWW7cclVO7wPTbi1-ypI-aquqJje-sH5yRqOCld6oMb18he4_tQpCLC9VrjOZA5CBSWxRrLqGoRjaGGqYlaNOOU',
    pricePerDay: 2500, category: 'Tractors', available: true, tag: 'Available', tagColor: 'green',
    ownerName: 'Ramesh Yadav', ownerPhone: '+91 98765 43210', ownerRating: 4.8, ownerReviews: 32,
    address: { street: 'Village Kakori, Near Grain Market', landmark: 'Near Kakori Railway Station', city: 'Lucknow', district: 'Lucknow', state: 'Uttar Pradesh', pincode: '226101' },
  },
  {
    id: 2, name: 'Power Harvester',
    description: 'Efficient grain processing for large-scale harvests. Save time and reduce manual labor.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCctEwnUdzgp3ljLPiFZmb7MyY5ne5s0Qf4Qr_mpUa7mJAp-7fDUW9_ddcWmql2JTelzOSAD7sB9obhu-SuDN5_keg3z4weWisi1mc2WlMr_vWuPPrxH8J-7SJHyTKoGm1BTW4ghggSZqw3tL1y2gItFVVf5FfI0kkgIOSgJGNHJ-cbl03CYeTeWTY_14u-Fe9K_8FavTvLLelBIpaLa3kFSpAl7DCqBhdJMrsUHkmmLTkds2gOnJBgvg2K9KPxPJWysOpgHbvW0fY',
    pricePerDay: 8000, category: 'Harvesters', available: true, tag: 'Available', tagColor: 'green',
    ownerName: 'Suresh Gupta', ownerPhone: '+91 91234 56789', ownerRating: 4.5, ownerReviews: 18,
    address: { street: 'Armapur Estate, Plot No. 14', landmark: 'Behind Armapur Police Chowki', city: 'Kanpur', district: 'Kanpur Nagar', state: 'Uttar Pradesh', pincode: '208009' },
  },
  {
    id: 3, name: 'Rotary Tiller',
    description: 'Perfect for soil preparation, weed control, and ensuring your field is ready for planting.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHPMJsvqmAXzdpy3qb4YAKUhzRbL4rfwQ9EqpREuySleNq3asN2bJ0BqEr189DuFyHGP7xlOHXWIUFPhb4dwDNC7AqOUghdxjH-mOGdqW-UyrArFR-RsyooVBukJLufW9s5CHBPTl1guVb-TYmixL7H4XZ5jdfaqCyctTp6GTZHUZAyi-R4F01t3gswMrwII_ks92BBqhDv0duXan9Z1FdBF8XBCuXxniBuCb9qPW2scMjbYRFltQynBa-aze6_qSnkGxBPWzsok',
    pricePerDay: 1200, category: 'Tillers', available: true, tag: 'High Demand', tagColor: 'amber',
    ownerName: 'Mohan Singh', ownerPhone: '+91 87654 32109', ownerRating: 4.9, ownerReviews: 41,
    address: { street: 'Village Sarnath, Sector 3', landmark: 'Opposite Sarnath Museum Gate', city: 'Varanasi', district: 'Varanasi', state: 'Uttar Pradesh', pincode: '221007' },
  },
  {
    id: 4, name: 'Irrigation Pump',
    description: 'Powerful submersible pump ideal for field irrigation. Covers up to 5 acres per hour.',
    image: 'https://t4.ftcdn.net/jpg/02/52/14/07/360_F_252140768_SnGTcY8Bx66G0ueB7PfoBY0EfABHMxaD.jpg',
    pricePerDay: 800, category: 'Pumps', available: true, tag: 'Available', tagColor: 'green',
    ownerName: 'Ajay Kumar', ownerPhone: '+91 99887 76655', ownerRating: 4.3, ownerReviews: 12,
    address: { street: 'D-Block, Janakpuri', landmark: 'Near Janakpuri Bus Terminal', city: 'Delhi', district: 'West Delhi', state: 'Delhi', pincode: '110058' },
  },
  {
    id: 5, name: 'Seed Drill Machine',
    description: 'Precision seed placement for optimal germination and row spacing. Supports multiple crop types.',
    image: 'https://t4.ftcdn.net/jpg/02/74/74/42/360_F_274744235_dJAv1o4xIWjJMJtVxqbqsOJZGVQ4j7JB.jpg',
    pricePerDay: 1500, category: 'Seeders', available: true, tag: 'New Arrival', tagColor: 'blue',
    ownerName: 'Priya Tiwari', ownerPhone: '+91 93322 11445', ownerRating: 4.7, ownerReviews: 27,
    address: { street: 'Kamla Nagar Colony, Lane 5', landmark: 'Near Agra Cantt Railway Station', city: 'Agra', district: 'Agra', state: 'Uttar Pradesh', pincode: '282001' },
  },
  {
    id: 6, name: 'Mini Tractor',
    description: 'Compact and maneuverable for small to medium farms. Easy to operate with low fuel consumption.',
    image: 'https://t4.ftcdn.net/jpg/07/97/73/47/360_F_797734701_vwHACkQc2BjJEUAtVwsQ4taHEHCrovup.jpg',
    pricePerDay: 1800, category: 'Tractors', available: false, tag: 'Booked', tagColor: 'red',
    ownerName: 'Vikram Sharma', ownerPhone: '+91 88001 23456', ownerRating: 4.1, ownerReviews: 8,
    address: { street: 'Civil Lines, House No. 22B', landmark: 'Opposite District Court, Bareilly', city: 'Bareilly', district: 'Bareilly', state: 'Uttar Pradesh', pincode: '243001' },
  },
  {
    id: 7, name: 'Field Sprayer',
    description: 'Motorized boom sprayer for pesticides and fertilizers. Covers wide area efficiently.',
    image: 'https://t4.ftcdn.net/jpg/04/25/75/00/360_F_425750046_WD9YGhViRgHRxd6SdEonQEFjW2j24YZo.jpg',
    pricePerDay: 600, category: 'Sprayers', available: true, tag: 'Available', tagColor: 'green',
    ownerName: 'Deepak Verma', ownerPhone: '+91 77009 98877', ownerRating: 4.6, ownerReviews: 22,
    address: { street: 'Mumfordganj, Near Sangam Road', landmark: 'Near Triveni Sangam Allahabad', city: 'Prayagraj', district: 'Prayagraj', state: 'Uttar Pradesh', pincode: '211003' },
  },
  {
    id: 8, name: 'Combine Harvester',
    description: 'Industrial-grade combine harvester for wheat and rice. Maximum efficiency at scale.',
    image: 'https://t4.ftcdn.net/jpg/03/47/06/32/360_F_347063294_p9fsFO5SbBBV1vKFXHR1dBxSo5Y7pjvW.jpg',
    pricePerDay: 12000, category: 'Harvesters', available: true, tag: 'Premium', tagColor: 'purple',
    ownerName: 'Anil Mishra', ownerPhone: '+91 96543 21098', ownerRating: 4.9, ownerReviews: 55,
    address: { street: 'Village Hargaon, Block Road', landmark: 'Near Hargaon Sugar Mill', city: 'Sitapur', district: 'Sitapur', state: 'Uttar Pradesh', pincode: '261121' },
  },
  {
    id: 9, name: 'Disc Plough',
    description: 'Heavy-duty disc plough for deep tillage. Ideal for hard, dry soils and big fields.',
    image: 'https://t4.ftcdn.net/jpg/02/35/79/50/360_F_235795073_GcB7CQ0HB0mTzX2r61pWRwniJV6cBLQi.jpg',
    pricePerDay: 900, category: 'Tillers', available: true, tag: 'Available', tagColor: 'green',
    ownerName: 'Ravi Patel', ownerPhone: '+91 85412 36987', ownerRating: 4.4, ownerReviews: 15,
    address: { street: 'Ramghat Road, Mauja Koil', landmark: 'Near Koil Mela Ground', city: 'Aligarh', district: 'Aligarh', state: 'Uttar Pradesh', pincode: '202001' },
  },
];

const categories = ['All', 'Tractors', 'Harvesters', 'Tillers', 'Pumps', 'Seeders', 'Sprayers'];

interface BrowseEquipmentProps {
  onAddRental: (rental: Rental) => void;
}

interface BookingState {
  equipment: Equipment;
  startDate: string;
  endDate: string;
}

const tagColors: Record<string, string> = {
  green:  'bg-green-100 text-green-700',
  amber:  'bg-amber-100 text-amber-700',
  blue:   'bg-blue-100 text-blue-700',
  red:    'bg-red-100 text-red-600',
  purple: 'bg-purple-100 text-purple-700',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-sm ${i < Math.floor(rating) ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
      ))}
    </div>
  );
}

export default function BrowseEquipment({ onAddRental }: BrowseEquipmentProps) {
  const [pincode,  setPincode]  = useState('');
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('All');
  const [booking,  setBooking]  = useState<BookingState | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);

  // Primary filter: pincode exact match; fallback to search by name/description/city
  const displayed = allEquipment.filter(eq => {
    const matchesPincode  = pincode.length >= 3 ? eq.address.pincode.startsWith(pincode) : true;
    const matchesSearch   = search
      ? eq.name.toLowerCase().includes(search.toLowerCase()) ||
        eq.description.toLowerCase().includes(search.toLowerCase()) ||
        eq.address.city.toLowerCase().includes(search.toLowerCase()) ||
        eq.ownerName.toLowerCase().includes(search.toLowerCase())
      : true;
    const matchesCategory = category === 'All' || eq.category === category;
    return matchesPincode && matchesSearch && matchesCategory;
  });

  const handleConfirmBooking = () => {
    if (!booking || !booking.startDate || !booking.endDate) return;
    const start = new Date(booking.startDate);
    const end   = new Date(booking.endDate);
    const days  = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
    const fmt   = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    onAddRental({
      id: Date.now(),
      equipment: booking.equipment.name,
      image: booking.equipment.image,
      startDate: fmt(start),
      endDate: fmt(end),
      status: 'Upcoming',
      pricePerDay: booking.equipment.pricePerDay,
      days,
    });
    setBookingConfirmed(true);
    setTimeout(() => { setBooking(null); setBookingConfirmed(false); }, 2200);
  };

  const bookingDays = booking?.startDate && booking?.endDate
    ? Math.max(1, Math.ceil((new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) / (1000 * 60 * 60 * 24)))
    : 1;

  return (
    <>
      <div className="space-y-5">

        {/* ── Pincode Search (Primary) ── */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Search by Pincode</p>
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Pincode */}
            <div className="flex items-center gap-2 bg-gradient-to-r from-[#e8f5e9] to-[#f0fdf4] border-2 border-[#4caf50]/40 rounded-xl px-4 py-3 flex-1 max-w-xs focus-within:border-[#2e7d32] transition-all">
              <Hash className="w-4 h-4 text-[#2e7d32] flex-shrink-0" />
              <input
                value={pincode}
                onChange={e => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter pincode e.g. 226101"
                maxLength={6}
                className="bg-transparent text-sm font-bold text-[#1a1a1a] outline-none w-full placeholder:text-[#2e7d32]/40"
              />
              {pincode && (
                <button onClick={() => setPincode('')} className="text-[#2e7d32]/60 hover:text-[#2e7d32]">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Name / City search */}
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex-1 focus-within:border-[#2e7d32] transition-all">
              <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name, city or owner..."
                className="bg-transparent text-sm outline-none w-full text-slate-900 placeholder:text-slate-400"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-slate-400 hover:text-slate-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 flex-wrap mt-4 pt-4 border-t border-slate-100">
            <Filter className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <div className="flex flex-wrap gap-1.5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    category === cat
                      ? 'bg-[#2e7d32] text-white shadow-md shadow-[#2e7d32]/20'
                      : 'bg-slate-50 text-slate-500 border border-slate-200 hover:border-[#2e7d32] hover:text-[#2e7d32]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Results Header ── */}
        <div className="flex items-center justify-between px-1 flex-wrap gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm text-slate-500 font-medium">
              <span className="font-black text-slate-900">{displayed.length}</span> equipment found
              {pincode.length >= 3 && <span> near pincode <span className="font-black text-[#2e7d32]">{pincode}</span></span>}
            </p>
          </div>
          {(pincode || search || category !== 'All') && (
            <button
              onClick={() => { setPincode(''); setSearch(''); setCategory('All'); }}
              className="text-xs font-bold text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
            >
              <X className="w-3 h-3" /> Clear all filters
            </button>
          )}
        </div>

        {/* ── Equipment Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {displayed.map(eq => (
            <div
              key={eq.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group flex flex-col"
            >
              {/* Image */}
              <div className="h-44 relative overflow-hidden flex-shrink-0">
                {eq.tag && (
                  <span className={`absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/90 ${tagColors[eq.tagColor || 'green']}`}>
                    {eq.tag}
                  </span>
                )}
                <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-sm text-white">
                  <Hash className="w-2.5 h-2.5" /> {eq.address.pincode}
                </span>
                <img
                  src={eq.image}
                  alt={eq.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {!eq.available && (
                  <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-sm font-black text-red-500 bg-white px-4 py-2 rounded-xl shadow">Currently Unavailable</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col flex-grow">
                {/* Name + Price */}
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-black text-slate-900">{eq.name}</h3>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="block text-[#2e7d32] font-black text-lg">₹{eq.pricePerDay.toLocaleString()}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">per day</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed mb-3">{eq.description}</p>

                {/* Address (collapsed by default, expandable) */}
                <div className="bg-slate-50 rounded-xl p-3 mb-3 border border-slate-100">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#2e7d32] flex-shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate">{eq.address.street}</p>
                      <p className="text-xs text-slate-500">
                        {eq.address.landmark && <span className="text-[#2e7d32] font-semibold">{eq.address.landmark} · </span>}
                        {eq.address.city}, {eq.address.state}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200">
                    <span className="inline-flex items-center gap-1 bg-[#e8f5e9] text-[#2e7d32] text-[10px] font-black px-2 py-0.5 rounded-full">
                      <Hash className="w-2.5 h-2.5" /> {eq.address.pincode}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{eq.address.district} dist.</span>
                  </div>
                </div>

                {/* Owner Info */}
                <div
                  className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 mb-3 cursor-pointer hover:border-[#2e7d32]/30 transition-all"
                  onClick={() => setExpanded(expanded === eq.id ? null : eq.id)}
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-[#2e7d32] to-[#388e3c] rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-black shadow-sm">
                    {eq.ownerName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-slate-800 truncate">{eq.ownerName}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <StarRating rating={eq.ownerRating} />
                      <span className="text-[10px] text-slate-400 font-semibold">{eq.ownerRating} ({eq.ownerReviews})</span>
                    </div>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${expanded === eq.id ? 'rotate-180' : ''}`} />
                </div>

                {/* Expanded owner details */}
                {expanded === eq.id && (
                  <div className="bg-[#f0fdf4] border border-[#4caf50]/20 rounded-xl p-3 mb-3 space-y-1.5 text-xs animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-[#2e7d32]" />
                      <span className="font-bold text-[#2e7d32]">{eq.ownerPhone}</span>
                    </div>
                    <div className="flex items-start gap-2 text-slate-600">
                      <Home className="w-3.5 h-3.5 text-[#2e7d32] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">{eq.address.street}</p>
                        <p className="text-slate-500">{eq.address.landmark}</p>
                        <p className="text-slate-500">{eq.address.city}, {eq.address.district}</p>
                        <p className="font-bold text-[#2e7d32]">{eq.address.state} — {eq.address.pincode}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Rent Button */}
                <button
                  disabled={!eq.available}
                  onClick={() => setBooking({ equipment: eq, startDate: '', endDate: '' })}
                  className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-200 active:scale-95 mt-auto ${
                    eq.available
                      ? 'btn-primary bg-[#2e7d32] text-white hover:bg-[#1b5e20] shadow-md shadow-[#2e7d32]/20'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {eq.available ? 'Rent Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {displayed.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
            <Hash className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="font-bold text-slate-400">No equipment found</p>
            <p className="text-xs text-slate-300 mt-1">
              {pincode.length >= 3 ? `No listings near pincode ${pincode}` : 'Try a different pincode or category'}
            </p>
            <button onClick={() => { setPincode(''); setSearch(''); setCategory('All'); }} className="mt-4 text-sm font-bold text-[#2e7d32] hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* ── Booking Modal ── */}
      {booking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !bookingConfirmed && setBooking(null)} />
          <div className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl z-10 overflow-hidden">
            {bookingConfirmed ? (
              <div className="py-16 px-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-10 h-10 text-[#2e7d32]" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Booking Confirmed!</h3>
                <p className="text-slate-500 text-sm">Your rental has been added to <span className="font-bold text-[#2e7d32]">My Rentals</span>.</p>
              </div>
            ) : (
              <>
                <div className="h-40 relative">
                  <img src={booking.equipment.image} alt={booking.equipment.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <button onClick={() => setBooking(null)} className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-slate-700 hover:bg-white transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-5">
                    <h3 className="text-xl font-black text-white">{booking.equipment.name}</h3>
                    <p className="text-white/80 text-sm font-semibold">₹{booking.equipment.pricePerDay.toLocaleString()}/day</p>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Owner + Address summary in modal */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-[#2e7d32] rounded-full flex items-center justify-center text-white text-[10px] font-black flex-shrink-0">
                        {booking.equipment.ownerName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-800">{booking.equipment.ownerName}</p>
                        <p className="text-[10px] text-[#2e7d32] font-bold">{booking.equipment.ownerPhone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1.5 pl-1">
                      <MapPin className="w-3 h-3 text-[#2e7d32]" />
                      <span>{booking.equipment.address.street}, {booking.equipment.address.landmark}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[#2e7d32] pl-1">
                      <Hash className="w-3 h-3" />
                      <span>{booking.equipment.address.city}, {booking.equipment.address.state} — {booking.equipment.address.pincode}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#2e7d32]" /> Select Rental Dates
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">Start Date</label>
                      <input
                        type="date"
                        value={booking.startDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setBooking(b => b ? { ...b, startDate: e.target.value } : null)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">End Date</label>
                      <input
                        type="date"
                        value={booking.endDate}
                        min={booking.startDate || new Date().toISOString().split('T')[0]}
                        onChange={e => setBooking(b => b ? { ...b, endDate: e.target.value } : null)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4caf50]/30 focus:border-[#4caf50] transition-all"
                      />
                    </div>
                  </div>

                  {booking.startDate && booking.endDate && (
                    <div className="bg-green-50 border border-green-100 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600 font-medium">Duration</span>
                        <span className="font-bold text-slate-900">{bookingDays} day{bookingDays > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600 font-medium">Rate</span>
                        <span className="font-bold text-slate-900">₹{booking.equipment.pricePerDay.toLocaleString()}/day</span>
                      </div>
                      <div className="flex justify-between font-black border-t border-green-200 pt-2 mt-2">
                        <span className="text-slate-900">Total</span>
                        <span className="text-[#2e7d32] text-lg">₹{(booking.equipment.pricePerDay * bookingDays).toLocaleString()}</span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleConfirmBooking}
                    disabled={!booking.startDate || !booking.endDate}
                    className="btn-primary w-full bg-[#2e7d32] text-white font-black py-3.5 rounded-xl hover:bg-[#1b5e20] shadow-lg shadow-[#2e7d32]/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
