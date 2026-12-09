import { useState } from 'react';
import { Bus, Navigation, Ticket, CheckCircle2, User } from 'lucide-react';

interface Seat {
  id: string;
  number: string;
  type: 'sleeper' | 'seater';
  deck: 'lower' | 'upper';
  price: number;
  status: 'available' | 'booked';
}

const INITIAL_SEATS: Seat[] = [
  // Lower Deck
  { id: 'L1', number: 'L1', type: 'sleeper', deck: 'lower', price: 950, status: 'available' },
  { id: 'L2', number: 'L2', type: 'sleeper', deck: 'lower', price: 950, status: 'booked' },
  { id: 'L3', number: 'L3', type: 'sleeper', deck: 'lower', price: 950, status: 'available' },
  { id: 'L4', number: 'L4', type: 'sleeper', deck: 'lower', price: 950, status: 'available' },
  { id: 'L5', number: 'L5', type: 'sleeper', deck: 'lower', price: 950, status: 'booked' },
  { id: 'L6', number: 'L6', type: 'sleeper', deck: 'lower', price: 950, status: 'available' },

  // Upper Deck
  { id: 'U1', number: 'U1', type: 'sleeper', deck: 'upper', price: 850, status: 'available' },
  { id: 'U2', number: 'U2', type: 'sleeper', deck: 'upper', price: 850, status: 'available' },
  { id: 'U3', number: 'U3', type: 'sleeper', deck: 'upper', price: 850, status: 'booked' },
  { id: 'U4', number: 'U4', type: 'sleeper', deck: 'upper', price: 850, status: 'available' },
  { id: 'U5', number: 'U5', type: 'sleeper', deck: 'upper', price: 850, status: 'available' },
  { id: 'U6', number: 'U6', type: 'sleeper', deck: 'upper', price: 850, status: 'booked' },
];

export function BusTrackerDemo() {
  const [route, setRoute] = useState('जोधपुर ➔ जयपुर ➔ दिल्ली');
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>(['L1']);
  const [passengerName, setPassengerName] = useState('सुनील बिश्नोई');
  const [passengerPhone, setPassengerPhone] = useState('98290-99887');
  const [confirmedTicket, setConfirmedTicket] = useState<any>(null);

  const toggleSeat = (seat: Seat) => {
    if (seat.status === 'booked') return;
    if (selectedSeatIds.includes(seat.id)) {
      setSelectedSeatIds(prev => prev.filter(id => id !== seat.id));
    } else {
      setSelectedSeatIds(prev => [...prev, seat.id]);
    }
  };

  const selectedSeats = INITIAL_SEATS.filter(s => selectedSeatIds.includes(s.id));
  const totalFare = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSeatIds.length === 0 || !passengerName.trim()) return;

    setConfirmedTicket({
      pnr: `BNR-${Math.floor(100000 + Math.random() * 900000)}`,
      route,
      passenger: passengerName,
      phone: passengerPhone,
      seats: selectedSeats.map(s => s.number).join(', '),
      total: totalFare,
      time: 'रात 09:30 PM (आज)',
    });
  };

  return (
    <div className="space-y-4">
      {/* Bus Header */}
      <div className="bg-gradient-to-r from-violet-950/70 via-slate-900 to-slate-950 border border-violet-600/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
            <Bus className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              बिश्नोई ट्रेवल्स 2+1 AC वोल्वो स्लीपर
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                GPS लाइव ट्रैकर
              </span>
            </h3>
            <p className="text-xs text-slate-400">रूट: {route} • दैनिक नॉन-स्टॉप एक्सप्रेस</p>
          </div>
        </div>

        <div>
          <select
            value={route}
            onChange={e => setRoute(e.target.value)}
            className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-violet-500"
          >
            <option>जोधपुर ➔ जयपुर ➔ दिल्ली</option>
            <option>बीकानेर ➔ बालोतरा ➔ अहमदाबाद</option>
            <option>जोधपुर ➔ उदयपुर ➔ सूरत</option>
          </select>
        </div>
      </div>

      {/* Interactive Deck Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sleeper Layout */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-violet-300 uppercase tracking-wide">
              सीट व स्लीपर बर्थ चुनें
            </h4>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-3 h-3 rounded bg-slate-800 border border-slate-700 inline-block" /> उपलब्ध
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> चुनी गई
              </span>
              <span className="flex items-center gap-1 text-rose-400">
                <span className="w-3 h-3 rounded bg-rose-900 border border-rose-700 inline-block" /> बुक
              </span>
            </div>
          </div>

          {/* Lower Deck */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 mb-2">निचला डेक (Lower Deck - ₹950)</p>
            <div className="grid grid-cols-3 gap-2">
              {INITIAL_SEATS.filter(s => s.deck === 'lower').map(s => {
                const isSelected = selectedSeatIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSeat(s)}
                    disabled={s.status === 'booked'}
                    className={`py-3 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                      s.status === 'booked'
                        ? 'bg-rose-950/40 border-rose-900/40 text-rose-500 cursor-not-allowed opacity-60'
                        : isSelected
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-violet-500'
                    }`}
                  >
                    <span className="text-xs font-bold">{s.number}</span>
                    <span className="text-[10px] opacity-80">स्लीपर</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upper Deck */}
          <div>
            <p className="text-[11px] font-semibold text-slate-400 mb-2">ऊपरी डेक (Upper Deck - ₹850)</p>
            <div className="grid grid-cols-3 gap-2">
              {INITIAL_SEATS.filter(s => s.deck === 'upper').map(s => {
                const isSelected = selectedSeatIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSeat(s)}
                    disabled={s.status === 'booked'}
                    className={`py-3 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                      s.status === 'booked'
                        ? 'bg-rose-950/40 border-rose-900/40 text-rose-500 cursor-not-allowed opacity-60'
                        : isSelected
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-violet-500'
                    }`}
                  >
                    <span className="text-xs font-bold">{s.number}</span>
                    <span className="text-[10px] opacity-80">अपर स्लीपर</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Passenger Booking & Ticket Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <form onSubmit={handleBook} className="space-y-3">
            <h4 className="text-xs font-bold text-violet-300 uppercase tracking-wide">
              यात्री विवरण व टिकट बुकिंग
            </h4>
            <div>
              <label className="text-[11px] text-slate-400 mb-1 block">यात्री का नाम</label>
              <input
                type="text"
                required
                value={passengerName}
                onChange={e => setPassengerName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 mb-1 block">मोबाइल नंबर</label>
              <input
                type="tel"
                required
                value={passengerPhone}
                onChange={e => setPassengerPhone(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>चुनी गई सीटें:</span>
                <span className="text-white font-bold">{selectedSeats.map(s => s.number).join(', ') || 'कोई नहीं'}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>सीटों की संख्या:</span>
                <span className="text-white">{selectedSeats.length}</span>
              </div>
              <div className="flex justify-between text-amber-400 font-bold border-t border-slate-800 pt-1.5 text-sm">
                <span>कुल किराया (Fare):</span>
                <span>₹{totalFare.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={selectedSeats.length === 0}
              className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-lg shadow-lg text-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <Ticket className="w-4 h-4" /> ई-टिकट बुक करें (Confirm Booking)
            </button>
          </form>

          {/* Ticket Confirmation View */}
          {confirmedTicket && (
            <div className="mt-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-3 text-xs space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-bold">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> टिकट बुक हो गया!</span>
                <span className="font-mono text-[11px]">{confirmedTicket.pnr}</span>
              </div>
              <p className="text-slate-300">यात्री: {confirmedTicket.passenger} ({confirmedTicket.seats})</p>
              <p className="text-slate-400 text-[11px]">{confirmedTicket.route} • {confirmedTicket.time}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
