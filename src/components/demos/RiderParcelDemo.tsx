import { useState } from 'react';
import { Truck, CheckCircle2, Phone, ShieldCheck, MapPin, Navigation } from 'lucide-react';

export function RiderParcelDemo() {
  const [trackingId, setTrackingId] = useState('BISH-8921-RJ');
  const [statusStep, setStatusStep] = useState<number>(3); // 1: Booked, 2: Hub, 3: Out for Delivery, 4: Delivered
  const [otpInput, setOtpInput] = useState('');
  const [isOtpSuccess, setIsOtpSuccess] = useState(false);
  const [otpError, setOtpError] = useState('');

  const secretOtp = '5824';

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === secretOtp) {
      setStatusStep(4);
      setIsOtpSuccess(true);
      setOtpError('');
    } else {
      setOtpError('गलत OTP! कृपया पार्सल पर दिया गया सही 4-अंकीय कोड (5824) दर्ज करें।');
    }
  };

  const steps = [
    { id: 1, title: 'ऑर्डर बुक हुआ', time: 'सुबह 09:15 AM', location: 'जोधपुर मुख्य गोदाम', done: statusStep >= 1 },
    { id: 2, title: 'सॉर्टिंग हब पर तैयार', time: 'दोपहर 12:40 PM', location: 'पाल रोड डिस्ट्रीब्यूशन सेंटर', done: statusStep >= 2 },
    { id: 3, title: 'राइडर डिलीवरी हेतु निकला', time: 'दोपहर 02:20 PM', location: 'रास्ते में (वार्ड क्र. 14)', done: statusStep >= 3 },
    { id: 4, title: 'सफलतापूर्वक सुपुर्द (Delivered)', time: statusStep === 4 ? 'अभी' : 'प्रतीक्षारत', location: 'ग्राहक का पता', done: statusStep >= 4 },
  ];

  return (
    <div className="space-y-4">
      {/* Tracking Search & Status */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-wide">{trackingId}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                statusStep === 4
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 animate-pulse'
              }`}>
                {statusStep === 4 ? 'डिलीवर हो गया' : 'आउट फॉर डिलीवरी'}
              </span>
            </div>
            <p className="text-xs text-slate-400">पार्सल: प्रीमियम कॉटन पर्दा फैब्रिक पार्सल (2.4 किग्रा)</p>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => {
              setStatusStep(3);
              setIsOtpSuccess(false);
              setOtpInput('');
            }}
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 bg-slate-800 rounded border border-slate-700"
          >
            रीसेट ट्रैकिंग
          </button>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Navigation className="w-4 h-4" /> लाइव पार्सल स्थिति (Live Timeline)
        </h4>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
          {steps.map(step => (
            <div key={step.id} className="relative">
              <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] ${
                step.done
                  ? 'bg-cyan-500 border-cyan-300 text-slate-950 font-black'
                  : 'bg-slate-900 border-slate-700 text-slate-500'
              }`}>
                {step.done ? '✓' : step.id}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h5 className={`text-xs font-bold ${step.done ? 'text-white' : 'text-slate-500'}`}>
                    {step.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cyan-400" /> {step.location}
                  </p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{step.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rider Information & OTP Verification */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Rider Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">राइडर विवरण (Assigned Rider)</span>
            <div className="flex items-center gap-3 mt-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-cyan-500/50 flex items-center justify-center text-cyan-400 font-bold text-lg">
                SB
              </div>
              <div>
                <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
                  सुरेश बिश्नोई <span className="text-amber-400 text-xs">★ 4.9</span>
                </h5>
                <p className="text-[11px] text-slate-400">बाइक: RJ 19 SB 4040 • 1,240+ सफल डिलीवरी</p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
            <a
              href="tel:9829012345"
              className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" /> कॉल करें
            </a>
            <span className="text-[11px] text-cyan-400 font-medium px-2 py-1 bg-cyan-950/60 rounded border border-cyan-800/40">
              दूरी: 1.2 किमी दूर
            </span>
          </div>
        </div>

        {/* OTP Delivery Simulator */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">डिलीवरी सत्यापन OTP</span>
          {isOtpSuccess ? (
            <div className="mt-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h5 className="text-sm font-bold text-white">सफलतापूर्वक डिलीवर हुआ!</h5>
              <p className="text-xs text-slate-300">OTP कोड सही पाया गया। ग्राहक को पावती एसएमएस भेजा गया।</p>
            </div>
          ) : (
            <form onSubmit={handleVerifyOtp} className="mt-3 space-y-3">
              <p className="text-xs text-slate-300">
                सुरक्षित सुपुर्दगी हेतु ग्राहक से 4-अंकीय OTP पूछें।
                (डेमो OTP: <strong className="text-amber-400 font-mono">{secretOtp}</strong>)
              </p>
              <div>
                <input
                  type="text"
                  maxLength={4}
                  placeholder="OTP दर्ज करें (उदा. 5824)"
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-center text-lg font-mono tracking-widest text-white focus:outline-none focus:border-cyan-500"
                />
                {otpError && <p className="text-[11px] text-rose-400 mt-1">{otpError}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold rounded-lg shadow flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" /> OTP सत्यापित कर डिलीवरी पूर्ण करें
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
