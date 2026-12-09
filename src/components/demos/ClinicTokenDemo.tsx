import { useState } from 'react';
import { Activity, Clock, CheckCircle2, Plus, Volume2 } from 'lucide-react';

interface Patient {
  id: string;
  tokenNo: number;
  name: string;
  age: number;
  phone: string;
  problem: string;
  status: 'consulting' | 'waiting' | 'done';
  time: string;
}

const INITIAL_QUEUE: Patient[] = [
  { id: '1', tokenNo: 12, name: 'रमेश कुमार पटेल', age: 46, phone: '98290-11223', problem: 'ब्लड प्रेशर व शुगर चेकअप', status: 'done', time: '10:00 AM' },
  { id: '2', tokenNo: 13, name: 'सुनीता देवी', age: 34, phone: '94140-55667', problem: 'माइग्रेन व सरदर्द', status: 'done', time: '10:15 AM' },
  { id: '3', tokenNo: 14, name: 'ओमप्रकाश जांगिड़', age: 52, phone: '96720-33441', problem: 'जोड़ों का दर्द व गठिया', status: 'consulting', time: '10:30 AM' },
  { id: '4', tokenNo: 15, name: 'कविता बिश्नोई', age: 28, phone: '98288-44552', problem: 'सीज़नल फीवर व खांसी', status: 'waiting', time: '10:45 AM' },
  { id: '5', tokenNo: 16, name: 'मुकेश गर्ग', age: 41, phone: '94600-88990', problem: 'पेट में दर्द व गैस', status: 'waiting', time: '11:00 AM' },
];

function playChime() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(freq, now + idx * 0.15);
      gain.gain.setValueAtTime(0.12, now + idx * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.15 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.15);
      osc.stop(now + idx * 0.15 + 0.4);
    });
  } catch {
    // Ignore audio errors
  }
}

export function ClinicTokenDemo() {
  const [queue, setQueue] = useState<Patient[]>(INITIAL_QUEUE);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newProblem, setNewProblem] = useState('सामान्य बुखार / वायरल');
  const [lastBookedToken, setLastBookedToken] = useState<Patient | null>(null);

  const currentPatient = queue.find(p => p.status === 'consulting') || null;
  const waitingPatients = queue.filter(p => p.status === 'waiting');

  const handleNextToken = () => {
    playChime();
    setQueue(prev => {
      let foundNext = false;
      return prev.map(p => {
        if (p.status === 'consulting') {
          return { ...p, status: 'done' };
        }
        if (!foundNext && p.status === 'waiting') {
          foundNext = true;
          return { ...p, status: 'consulting' };
        }
        return p;
      });
    });
  };

  const handleBookToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const maxToken = queue.reduce((max, p) => Math.max(max, p.tokenNo), 10);
    const newPatient: Patient = {
      id: Date.now().toString(),
      tokenNo: maxToken + 1,
      name: newName.trim(),
      age: parseInt(newAge, 10) || 30,
      phone: newPhone.trim() || '98765-XXXXX',
      problem: newProblem,
      status: 'waiting',
      time: '11:15 AM',
    };

    setQueue(prev => [...prev, newPatient]);
    setLastBookedToken(newPatient);
    setNewName('');
    setNewAge('');
    setNewPhone('');
    setShowAddForm(false);
    playChime();
  };

  return (
    <div className="space-y-4">
      {/* Clinic & Doctor Banner */}
      <div className="bg-gradient-to-r from-teal-950/60 to-slate-900 border border-teal-800/50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              डॉ. एस. के. बिश्नोई (M.D. मेडिसिन)
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                ओपीडी एक्टिव
              </span>
            </h3>
            <p className="text-xs text-slate-400">बिश्नोई लाइफ केयर पॉलीक्लीनिक व रिसर्च सेंटर, जोधपुर</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleNextToken}
            disabled={waitingPatients.length === 0}
            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs font-bold rounded-lg shadow-lg flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Volume2 className="w-4 h-4" />
            अगला टोकन बुलाएं (Next Call)
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4 text-teal-400" />
            नया टोकन काटें
          </button>
        </div>
      </div>

      {/* Big Live Token Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Currently Consulting */}
        <div className="bg-slate-900 border-2 border-teal-500/60 rounded-xl p-4 shadow-xl shadow-teal-500/10 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400">अभी डॉक्टर के पास (Current)</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-black text-white">#{currentPatient ? currentPatient.tokenNo : '--'}</span>
              <span className="text-xs text-slate-300 font-medium truncate max-w-[150px]">
                {currentPatient ? currentPatient.name : 'कोई मरीज नहीं'}
              </span>
            </div>
            {currentPatient && (
              <p className="text-[11px] text-teal-300/80 mt-1 truncate">समस्या: {currentPatient.problem}</p>
            )}
          </div>
          <div className="w-14 h-14 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 animate-pulse">
            <Activity className="w-7 h-7" />
          </div>
        </div>

        {/* Next in Queue */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">अगला टोकन (Next Up)</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-black text-amber-400">
                #{waitingPatients[0] ? waitingPatients[0].tokenNo : '--'}
              </span>
              <span className="text-xs text-slate-300 font-medium truncate max-w-[150px]">
                {waitingPatients[0] ? waitingPatients[0].name : 'कतार खाली है'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">कतार में कुल मरीज: {waitingPatients.length}</p>
          </div>
          <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Clock className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Booked Token Slip Dialog / Preview */}
      {lastBookedToken && (
        <div className="bg-emerald-950/40 border border-emerald-600/50 rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">
                नया टोकन जारी: #{lastBookedToken.tokenNo} - {lastBookedToken.name}
              </p>
              <p className="text-[11px] text-emerald-300">समय: {lastBookedToken.time} • शुल्क: ₹300 (ओपीडी फीस)</p>
            </div>
          </div>
          <button
            onClick={() => setLastBookedToken(null)}
            className="text-xs text-slate-400 hover:text-white underline"
          >
            बंद करें
          </button>
        </div>
      )}

      {/* Add Token Form Modal / Dropdown */}
      {showAddForm && (
        <form onSubmit={handleBookToken} className="bg-slate-900 border border-teal-600/50 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wide">मरीज का नया टोकन बनाएं</h4>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-white text-xs"
            >
              रद्द करें ✕
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="मरीज का नाम *"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              required
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
            <input
              type="number"
              placeholder="उम्र (Age)"
              value={newAge}
              onChange={e => setNewAge(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
            <input
              type="tel"
              placeholder="मोबाइल नंबर"
              value={newPhone}
              onChange={e => setNewPhone(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="समस्या / बीमारी विवरण"
              value={newProblem}
              onChange={e => setNewProblem(e.target.value)}
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-lg shadow"
            >
              टोकन पर्ची बनाएं
            </button>
          </div>
        </form>
      )}

      {/* Patient Queue Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300">ओपीडी मरीज कतार (Live OPD Queue)</span>
          <span className="text-[11px] text-slate-400">कुल टोकन: {queue.length}</span>
        </div>
        <div className="divide-y divide-slate-800 max-h-56 overflow-y-auto">
          {queue.map(p => (
            <div key={p.id} className="p-3 flex items-center justify-between hover:bg-slate-800/40 text-xs">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                  p.status === 'consulting'
                    ? 'bg-teal-500/20 text-teal-400 border border-teal-500/40'
                    : p.status === 'done'
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}>
                  #{p.tokenNo}
                </span>
                <div>
                  <p className="font-semibold text-white">{p.name} ({p.age} वर्ष)</p>
                  <p className="text-[11px] text-slate-400">{p.problem} • मो: {p.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  p.status === 'consulting'
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 animate-pulse'
                    : p.status === 'done'
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {p.status === 'consulting' ? 'कंसल्टिंग' : p.status === 'done' ? 'हो चुका' : 'प्रतीक्षारत'}
                </span>
                <span className="text-[10px] text-slate-500">{p.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
