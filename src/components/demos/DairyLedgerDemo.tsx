import { useState } from 'react';
import { Milk, Plus, Printer, CheckCircle2, Calendar } from 'lucide-react';

interface MilkEntry {
  id: string;
  farmerName: string;
  shift: 'morning' | 'evening';
  milkType: 'cow' | 'buffalo';
  liters: number;
  fat: number;
  snf: number;
  ratePerLiter: number;
  totalAmount: number;
  time: string;
}

const INITIAL_ENTRIES: MilkEntry[] = [
  { id: '1', farmerName: 'सुखराम बिश्नोई (खाता #12)', shift: 'morning', milkType: 'buffalo', liters: 18.5, fat: 6.8, snf: 9.0, ratePerLiter: 58.4, totalAmount: 1080.4, time: '06:45 AM' },
  { id: '2', farmerName: 'रामनिवास जाखड़ (खाता #05)', shift: 'morning', milkType: 'cow', liters: 24.0, fat: 4.2, snf: 8.5, ratePerLiter: 42.5, totalAmount: 1020.0, time: '07:10 AM' },
  { id: '3', farmerName: 'किशनलाल सींवर (खाता #23)', shift: 'morning', milkType: 'buffalo', liters: 12.0, fat: 7.1, snf: 9.2, ratePerLiter: 61.2, totalAmount: 734.4, time: '07:35 AM' },
];

export function DairyLedgerDemo() {
  const [entries, setEntries] = useState<MilkEntry[]>(INITIAL_ENTRIES);
  const [shift, setShift] = useState<'morning' | 'evening'>('morning');
  const [milkType, setMilkType] = useState<'cow' | 'buffalo'>('buffalo');
  const [farmerName, setFarmerName] = useState('');
  const [liters, setLiters] = useState('15');
  const [fat, setFat] = useState('6.5');
  const [snf, setSnf] = useState('8.8');
  const [lastSlip, setLastSlip] = useState<MilkEntry | null>(null);

  // Auto calculate rate per liter based on Fat and SNF
  const numLiters = parseFloat(liters) || 0;
  const numFat = parseFloat(fat) || 0;
  const numSnf = parseFloat(snf) || 0;

  const calculatedRate = milkType === 'buffalo'
    ? Math.round((numFat * 7.5 + numSnf * 2.8) * 10) / 10
    : Math.round((numFat * 8.2 + numSnf * 1.5) * 10) / 10;

  const totalCalculated = Math.round(numLiters * calculatedRate * 10) / 10;

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerName.trim() || numLiters <= 0) return;

    const newEntry: MilkEntry = {
      id: Date.now().toString(),
      farmerName: farmerName.trim(),
      shift,
      milkType,
      liters: numLiters,
      fat: numFat,
      snf: numSnf,
      ratePerLiter: calculatedRate,
      totalAmount: totalCalculated,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setEntries(prev => [newEntry, ...prev]);
    setLastSlip(newEntry);
    setFarmerName('');
  };

  const totalLiters = entries.reduce((sum, e) => sum + e.liters, 0);
  const totalRupees = entries.reduce((sum, e) => sum + e.totalAmount, 0);
  const avgFat = entries.length > 0 ? (entries.reduce((sum, e) => sum + e.fat, 0) / entries.length).toFixed(1) : '0.0';

  return (
    <div className="space-y-4">
      {/* Top Ledger Header */}
      <div className="bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-950 border border-emerald-600/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Milk className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              बिश्नोई डेयरी व दुग्ध संकलन केंद्र
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                डिजिटल हिसाब
              </span>
            </h3>
            <p className="text-xs text-slate-400">दैनिक दुग्ध संकलन, फैट-एसएनएफ भाव व किसान पर्ची</p>
          </div>
        </div>

        {/* Shift selector */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setShift('morning')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              shift === 'morning' ? 'bg-amber-500 text-slate-950 shadow font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            ☀️ सुबह (Morning)
          </button>
          <button
            onClick={() => setShift('evening')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              shift === 'evening' ? 'bg-indigo-600 text-white shadow font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            🌙 शाम (Evening)
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
          <p className="text-[11px] text-slate-400 font-medium">कुल संकलन (Liters)</p>
          <p className="text-xl font-black text-emerald-400">{totalLiters.toFixed(1)} L</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
          <p className="text-[11px] text-slate-400 font-medium">औसत फैट (Avg Fat)</p>
          <p className="text-xl font-black text-amber-400">{avgFat}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
          <p className="text-[11px] text-slate-400 font-medium">कुल देय राशि</p>
          <p className="text-xl font-black text-cyan-400">₹{totalRupees.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Entry Form */}
      <form onSubmit={handleAddEntry} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> नई दूध संकलन प्रविष्टि (New Milk Entry)
          </h4>
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => setMilkType('buffalo')}
              className={`px-2.5 py-1 rounded text-xs font-bold ${
                milkType === 'buffalo' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              भैंस का दूध
            </button>
            <button
              type="button"
              onClick={() => setMilkType('cow')}
              className={`px-2.5 py-1 rounded text-xs font-bold ${
                milkType === 'cow' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              गाय का दूध
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <div>
            <label className="text-[11px] text-slate-400 mb-1 block">किसान / सदस्य का नाम *</label>
            <input
              type="text"
              required
              placeholder="उदा. भंवरलाल बिश्नोई (खाता #15)"
              value={farmerName}
              onChange={e => setFarmerName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 mb-1 block">दूध मात्रा (लीटर)</label>
            <input
              type="number"
              step="0.5"
              value={liters}
              onChange={e => setLiters(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500 font-bold"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 mb-1 block">फैट % (FAT)</label>
            <input
              type="number"
              step="0.1"
              value={fat}
              onChange={e => setFat(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500 font-bold"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 mb-1 block">एस.एन.एफ % (SNF)</label>
            <input
              type="number"
              step="0.1"
              value={snf}
              onChange={e => setSnf(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500 font-bold"
            />
          </div>
        </div>

        {/* Calculated Banner */}
        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex gap-4">
            <span className="text-slate-400">
              लागू भाव: <strong className="text-amber-400">₹{calculatedRate.toFixed(2)}</strong> /लीटर
            </span>
            <span className="text-slate-400">
              कुल देय: <strong className="text-emerald-400 font-bold">₹{totalCalculated.toFixed(2)}</strong>
            </span>
          </div>
          <button
            type="submit"
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow text-xs flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> पर्ची दर्ज करें
          </button>
        </div>
      </form>

      {/* Last Generated Farmer Slip */}
      {lastSlip && (
        <div className="bg-emerald-950/40 border border-emerald-600/50 rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">
                पर्ची जारी: {lastSlip.farmerName} • {lastSlip.liters} लीटर @ ₹{lastSlip.ratePerLiter} = ₹{lastSlip.totalAmount}
              </p>
              <p className="text-[11px] text-emerald-300">
                फैट: {lastSlip.fat}% • एसएनएफ: {lastSlip.snf}% • शिफ्ट: {lastSlip.shift === 'morning' ? 'सुबह' : 'शाम'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setLastSlip(null)}
            className="text-xs text-slate-400 hover:text-white underline"
          >
            हटाएं
          </button>
        </div>
      )}

      {/* Entries Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" /> आज का दुग्ध संकलन रजिस्टर
          </span>
          <span className="text-[11px] text-slate-400">कुल किसान: {entries.length}</span>
        </div>
        <div className="divide-y divide-slate-800 max-h-56 overflow-y-auto">
          {entries.map(e => (
            <div key={e.id} className="p-3 flex items-center justify-between text-xs hover:bg-slate-800/40">
              <div>
                <p className="font-bold text-white">{e.farmerName}</p>
                <p className="text-[11px] text-slate-400">
                  {e.liters} लीटर ({e.milkType === 'buffalo' ? 'भैंस' : 'गाय'}) • फैट {e.fat}% • भाव ₹{e.ratePerLiter}/L
                </p>
              </div>
              <div className="text-right">
                <span className="font-black text-emerald-400 text-sm">₹{e.totalAmount}</span>
                <p className="text-[10px] text-slate-500">{e.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
