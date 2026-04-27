import React, { useEffect, useRef, useState } from 'react';
import type { Equipment } from './BrowseEquipment';

interface EquipmentMapProps {
  equipment: Equipment[];
  onRent: (eq: Equipment) => void;
  focusCity?: string | null;
}

// Haversine formula — returns distance in km
function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// City centre coordinates for known cities
const CITY_CENTERS: Record<string, [number, number]> = {
  Lucknow:    [26.8467, 80.9462],
  Kanpur:     [26.4499, 80.3319],
  Varanasi:   [25.3176, 82.9739],
  Delhi:      [28.6139, 77.2090],
  Agra:       [27.1767, 78.0081],
  Bareilly:   [28.3670, 79.4304],
  Prayagraj:  [25.4484, 81.8422],
  Sitapur:    [27.5706, 80.0982],
  Aligarh:    [27.8974, 78.0880],
};

// Owner mock data per equipment id
const OWNER_DATA: Record<number, { name: string; phone: string; rating: number; reviews: number }> = {
  1: { name: 'Ramesh Yadav',   phone: '+91 98765 43210', rating: 4.8, reviews: 32 },
  2: { name: 'Suresh Gupta',   phone: '+91 91234 56789', rating: 4.5, reviews: 18 },
  3: { name: 'Mohan Singh',    phone: '+91 87654 32109', rating: 4.9, reviews: 41 },
  4: { name: 'Ajay Kumar',     phone: '+91 99887 76655', rating: 4.3, reviews: 12 },
  5: { name: 'Priya Tiwari',   phone: '+91 93322 11445', rating: 4.7, reviews: 27 },
  6: { name: 'Vikram Sharma',  phone: '+91 88001 23456', rating: 4.1, reviews: 8  },
  7: { name: 'Deepak Verma',   phone: '+91 77009 98877', rating: 4.6, reviews: 22 },
  8: { name: 'Anil Mishra',    phone: '+91 96543 21098', rating: 4.9, reviews: 55 },
  9: { name: 'Ravi Patel',     phone: '+91 85412 36987', rating: 4.4, reviews: 15 },
};

function starHtml(rating: number): string {
  return Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(rating);
    const half   = !filled && i < rating;
    return `<span style="color:${filled || half ? '#f59e0b' : '#d1d5db'};font-size:13px;">★</span>`;
  }).join('');
}

export default function EquipmentMap({ equipment, onRent, focusCity }: EquipmentMapProps) {
  const mapRef         = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef     = useRef<any[]>([]);
  const userMarkerRef  = useRef<any>(null);
  const rangeCircleRef = useRef<any>(null);

  const [userLocation,   setUserLocation]   = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'loading' | 'found' | 'denied' | 'idle'>('idle');

  // ── Init map once ──────────────────────────────────────────────
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      const L = (await import('leaflet')).default;

      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      // Default centre: Lucknow (or first focusCity)
      const defaultCenter: [number, number] = focusCity && CITY_CENTERS[focusCity]
        ? CITY_CENTERS[focusCity]
        : [26.8467, 80.9462];

      const map = L.map(mapRef.current!, {
        center: defaultCenter,
        zoom: focusCity ? 12 : 7,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;

      // Try GPS
      setLocationStatus('loading');
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            setUserLocation({ lat: latitude, lng: longitude });
            setLocationStatus('found');

            if (!focusCity) map.setView([latitude, longitude], 12);

            const userIcon = L.divIcon({
              className: '',
              html: `<div style="width:18px;height:18px;background:#2563eb;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(37,99,235,0.5);"></div>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9],
            });
            userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
              .addTo(map)
              .bindPopup('<b style="color:#2563eb">📍 You are here</b>');

            rangeCircleRef.current = L.circle([latitude, longitude], {
              radius: 20_000,
              color: '#2e7d32',
              fillColor: '#4caf50',
              fillOpacity: 0.06,
              weight: 2,
              dashArray: '6 4',
            }).addTo(map);
          },
          () => setLocationStatus('denied'),
        );
      } else {
        setLocationStatus('denied');
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // eslint-disable-line

  // ── Fly to city when focusCity changes ────────────────────────
  useEffect(() => {
    if (!mapInstanceRef.current || !focusCity) return;
    const center = CITY_CENTERS[focusCity];
    if (center) {
      mapInstanceRef.current.flyTo(center, 13, { duration: 1.2 });
    }
  }, [focusCity]);

  // ── Update markers whenever equipment / city changes ──────────
  useEffect(() => {
    const updateMarkers = async () => {
      if (!mapInstanceRef.current) return;
      const L = (await import('leaflet')).default;

      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      const list = equipment.filter(eq => eq.lat && eq.lng);

      list.forEach((eq) => {
        const owner    = OWNER_DATA[eq.id];
        const distKm   = userLocation
          ? getDistanceKm(userLocation.lat, userLocation.lng, eq.lat!, eq.lng!).toFixed(1)
          : null;

        const color  = eq.available ? '#16a34a' : '#dc2626';
        const pulseA = eq.available ? 'rgba(22,163,74,0.4)' : 'rgba(220,38,38,0.3)';

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;width:42px;height:42px;">
              <div style="
                position:absolute;inset:0;
                background:${pulseA};
                border-radius:50%;
                animation:pulse-map 2s ease-out infinite;
              "></div>
              <div style="
                position:absolute;inset:4px;
                background:${color};
                color:white;
                border:2.5px solid white;
                border-radius:50% 50% 50% 0;
                display:flex;align-items:center;justify-content:center;
                font-size:15px;
                box-shadow:0 4px 14px rgba(0,0,0,0.25);
                transform:rotate(-45deg);
              ">
                <span style="transform:rotate(45deg)">🚜</span>
              </div>
            </div>
          `,
          iconSize:     [42, 42],
          iconAnchor:   [21, 42],
          popupAnchor:  [0, -46],
        });

        const popup = L.popup({ maxWidth: 290, className: 'agri-popup' }).setContent(`
          <div style="font-family:system-ui,sans-serif;min-width:260px;">
            <div style="position:relative;height:120px;border-radius:10px;overflow:hidden;margin-bottom:10px;">
              <img src="${eq.image}" alt="${eq.name}"
                style="width:100%;height:100%;object-fit:cover;" />
              <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 60%);" />
              <div style="position:absolute;bottom:8px;left:10px;">
                <div style="font-size:14px;font-weight:900;color:white;">${eq.name}</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.8);">📍 ${eq.city || ''}</div>
              </div>
              ${eq.tag ? `<div style="position:absolute;top:8px;right:8px;background:${eq.available ? '#dcfce7' : '#fee2e2'};color:${eq.available ? '#15803d' : '#dc2626'};padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;">${eq.tag}</div>` : ''}
            </div>

            ${owner ? `
            <div style="background:#f8fafc;border-radius:10px;padding:10px 12px;margin-bottom:10px;border:1px solid #e2e8f0;">
              <div style="font-size:11px;color:#64748b;font-weight:700;letter-spacing:.05em;text-transform:uppercase;margin-bottom:6px;">Owner Info</div>
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:36px;height:36px;background:#2e7d32;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:900;font-size:13px;flex-shrink:0;">
                  ${owner.name.split(' ').map((n: string) => n[0]).join('').slice(0,2)}
                </div>
                <div>
                  <div style="font-weight:800;font-size:13px;color:#111;">${owner.name}</div>
                  <div style="font-size:11px;color:#2563eb;margin-top:1px;">📞 ${owner.phone}</div>
                  <div style="margin-top:2px;">${starHtml(owner.rating)} <span style="font-size:11px;color:#6b7280;">(${owner.reviews} reviews)</span></div>
                </div>
              </div>
            </div>
            ` : ''}

            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <div>
                <span style="font-size:20px;font-weight:900;color:#15803d;">₹${eq.pricePerDay.toLocaleString()}</span>
                <span style="font-size:11px;color:#9ca3af;">/day</span>
              </div>
              ${distKm ? `<div style="font-size:11px;background:#eff6ff;color:#2563eb;font-weight:700;padding:3px 8px;border-radius:8px;">📍 ${distKm} km away</div>` : ''}
            </div>

            <p style="font-size:12px;color:#6b7280;margin:0 0 12px;line-height:1.5;">${eq.description.slice(0, 90)}...</p>

            ${eq.available
              ? `<button onclick="window.__agrirentRent(${eq.id})" style="width:100%;background:linear-gradient(135deg,#2e7d32,#388e3c);color:white;border:none;padding:10px;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer;letter-spacing:.02em;">🌾 Rent Now</button>`
              : `<div style="width:100%;background:#fee2e2;color:#dc2626;padding:10px;border-radius:10px;text-align:center;font-weight:700;font-size:13px;">Currently Unavailable</div>`
            }
          </div>
        `);

        const marker = L.marker([eq.lat!, eq.lng!], { icon }).addTo(mapInstanceRef.current).bindPopup(popup);
        markersRef.current.push(marker);
      });

      // Auto-open first marker if city filtered and there's only one
      if (focusCity && list.length === 1 && markersRef.current[0]) {
        setTimeout(() => markersRef.current[0]?.openPopup(), 800);
      }
    };

    updateMarkers();
  }, [equipment, userLocation, focusCity]);

  // ── Global rent callback ──────────────────────────────────────
  useEffect(() => {
    (window as any).__agrirentRent = (id: number) => {
      const eq = equipment.find(e => e.id === id);
      if (eq) onRent(eq);
    };
    return () => { delete (window as any).__agrirentRent; };
  }, [equipment, onRent]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md" style={{ height: '540px' }}>
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />

      {/* Pulse keyframe injected inline */}
      <style>{`
        @keyframes pulse-map {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0;   }
        }
        .agri-popup .leaflet-popup-content-wrapper {
          border-radius: 14px !important;
          padding: 0 !important;
          box-shadow: 0 20px 60px rgba(0,0,0,0.18) !important;
          border: 1px solid #e2e8f0 !important;
        }
        .agri-popup .leaflet-popup-content {
          margin: 12px !important;
        }
        .agri-popup .leaflet-popup-tip-container {
          display: none;
        }
      `}</style>

      {/* Status badge */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none">
        {locationStatus === 'loading' && (
          <div className="bg-white/95 backdrop-blur-sm text-slate-700 text-xs font-semibold px-4 py-2 rounded-full shadow-md flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-[#2e7d32] border-t-transparent rounded-full animate-spin" />
            Detecting your location...
          </div>
        )}
        {locationStatus === 'found' && (
          <div className="bg-white/95 backdrop-blur-sm text-green-700 text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse" />
            GPS active — showing nearby equipment
          </div>
        )}
        {locationStatus === 'denied' && !focusCity && (
          <div className="bg-white/95 backdrop-blur-sm text-amber-700 text-xs font-bold px-4 py-2 rounded-full shadow-md">
            📍 Location denied — showing all equipment
          </div>
        )}
        {focusCity && (
          <div className="bg-[#2e7d32]/90 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5">
            📍 Showing equipment in <span className="font-black ml-1">{focusCity}</span>
          </div>
        )}
      </div>

      {/* Count badge */}
      <div className="absolute top-3 right-3 z-[1000] bg-white/90 backdrop-blur-sm text-[#2e7d32] text-xs font-black px-3 py-1.5 rounded-full shadow-md border border-green-100">
        {equipment.filter(e => e.lat && e.lng).length} on map
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 right-3 z-[1000] bg-white/95 backdrop-blur-sm rounded-xl shadow-md p-3 space-y-1.5 text-xs font-semibold">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-[#16a34a] rounded-full border-2 border-white shadow-sm" />
          <span className="text-slate-600">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-[#dc2626] rounded-full border-2 border-white shadow-sm" />
          <span className="text-slate-600">Unavailable</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-[#2563eb] rounded-full border-2 border-white shadow-sm" />
          <span className="text-slate-600">You</span>
        </div>
      </div>

      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
