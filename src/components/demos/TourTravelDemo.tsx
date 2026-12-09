import React, { useState } from 'react';
import { Compass, Calendar, Users, MapPin, CheckCircle2, MessageSquare, Star, ArrowRight } from 'lucide-react';

interface TourPackage {
  id: string;
  titleHi: string;
  titleEn: string;
  duration: string;
  pricePerPerson: number;
  locations: string[];
  inclusions: string[];
  bannerGradient: string;
}

const PACKAGES: TourPackage[] = [
  {
    id: 'raj-royal',
    titleHi: 'रॉयल राजस्थान हेरिटेज टूर (जयपुर - जोधपुर - उदयपुर)',
    titleEn: 'Royal Rajasthan Heritage Explorer',
    duration: '5 Nights / 6 Days',
    pricePerPerson: 14500,
    locations: ['Jaipur (Hawa Mahal)', 'Jodhpur (Mehrangarh)', 'Udaipur (Lake Pichola)'],
    inclusions: ['4-Star Heritage Haveli Stay', 'AC Innova Cab Transport', 'Breakfast & Rajasthani Thali', 'Guide & Fort Entry Passes'],
    bannerGradient: 'from-amber-950 via-amber-900 to-slate-950',
  },
  {
    id: 'shimla-manali',
    titleHi: 'हिमाचल स्नो पैराडाइज (शिमला - कुल्लू - मनाली - रोहतांग)',
    titleEn: 'Himachal Snow Valley Tour',
    duration: '6 Nights / 7 Days',
    pricePerPerson: 16800,
    locations: ['Shimla Mall Road', 'Kullu River Rafting', 'Manali Solang Valley', 'Atal Tunnel'],
    inclusions: ['Mountain View Resort Stay', 'Private Cab from Chandigarh/Hisar', 'Daily Breakfast & Dinner', 'Campfire & DJ Night'],
    bannerGradient: 'from-sky-950 via-indigo-950 to-slate-950',
  },
  {
    id: 'khatu-salasar',
    titleHi: 'दिव्य तीर्थ यात्रा (खाटू श्याम जी - सालासर बालाजी)',
    titleEn: 'Divine Pilgrim Darshan Yatra',
    duration: '2 Nights / 3 Days',
    pricePerPerson: 4200,
    locations: ['Khatu Shyam Ji Temple', 'Salasar Balaji Dham', 'Jeend Mata Mandir'],
    inclusions: ['Dharamshala / AC Room Stay', 'VIP Darshan Coordination', 'Pure Desi Ghee Prasad', 'AC Bus / Traveler Transport'],
    bannerGradient: 'from-yellow-950 via-orange-950 to-slate-950',
  },
];

export const TourTravelDemo: React.FC = () => {
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[0]);
  const [passengers, setPassengers] = useState(4);
  const [travelDate, setTravelDate] = useState('2026-04-10');
  const [pickupCity, setPickupCity] = useState('Hisar');
  const [clientName, setClientName] = useState('Subhash Bishnoi');

  const totalCost = selectedPkg.pricePerPerson * passengers;

  const handleWhatsAppBooking = () => {
    const message = `Namaste Bishnoi Tour & Travels!
I want to book this tour package:
Package: ${selectedPkg.titleHi} (${selectedPkg.duration})
Name: ${clientName}
Passengers: ${passengers} Persons
Travel Date: ${travelDate}
Pickup City: ${pickupCity}
Calculated Quote: ₹${totalCost.toLocaleString('en-IN')}
Please share detailed itinerary & booking token.`;

    window.open(`https://wa.me/919034742555?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">टूर व ट्रैवल पैकेज वेबसाइट (Tour & Travel Web)</h3>
            <p className="text-xs text-slate-400">राजस्थान, हिमाचल टूर पैकेज, कैब व होटल बुकिंग</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono">
          Rate: ₹14,999 One-Time
        </span>
      </div>

      {/* Package Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {PACKAGES.map((pkg) => (
          <button
            key={pkg.id}
            onClick={() => setSelectedPkg(pkg)}
            className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer flex flex-col justify-between ${
              selectedPkg.id === pkg.id
                ? 'border-amber-500 bg-amber-500/15 text-white ring-1 ring-amber-500'
                : 'border-slate-800 bg-slate-800/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div>
              <span className="text-[10px] font-mono text-amber-400 block">{pkg.duration}</span>
              <h4 className="font-bold text-xs sm:text-sm mt-0.5 line-clamp-2">{pkg.titleHi}</h4>
            </div>
            <div className="mt-2 text-xs font-mono font-bold text-amber-300">
              ₹{pkg.pricePerPerson.toLocaleString('en-IN')} / person
            </div>
          </button>
        ))}
      </div>

      {/* Selected Package Details Banner */}
      <div className={`p-4 rounded-xl border border-slate-700 bg-gradient-to-r ${selectedPkg.bannerGradient} space-y-2`}>
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Selected Itinerary ({selectedPkg.duration})
            </span>
            <h4 className="text-base font-bold text-white">{selectedPkg.titleHi}</h4>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-black/40 text-amber-300 font-mono">
            ₹{selectedPkg.pricePerPerson}/Pax
          </span>
        </div>

        <div className="text-xs text-slate-300 flex flex-wrap gap-2 pt-1">
          {selectedPkg.locations.map((loc, i) => (
            <span key={i} className="px-2 py-0.5 rounded bg-white/10 text-[11px] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-400" /> {loc}
            </span>
          ))}
        </div>

        <div className="text-[11px] text-slate-300 pt-1 space-y-0.5">
          <strong>पैकेज में शामिल (Inclusions):</strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
            {selectedPkg.inclusions.map((inc, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>{inc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Booking Calculator */}
      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">यात्री नाम (Name)</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">यात्री (Persons)</label>
            <input
              type="number"
              min="1"
              max="40"
              value={passengers}
              onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
            />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">यात्रा दिनांक (Date)</label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
            />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">पिकअप शहर (Pickup)</label>
            <select
              value={pickupCity}
              onChange={(e) => setPickupCity(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            >
              <option value="Hisar">Hisar</option>
              <option value="Sirsa">Sirsa</option>
              <option value="Fatehabad">Fatehabad</option>
              <option value="Delhi Airport">Delhi Airport</option>
              <option value="Chandigarh">Chandigarh</option>
            </select>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400">Total Package Quotation:</div>
            <div className="text-xl font-bold font-mono text-amber-400 tabular-nums">
              ₹{totalCost.toLocaleString('en-IN')} ({passengers} Pax)
            </div>
          </div>

          <button
            onClick={handleWhatsAppBooking}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Book Tour on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
