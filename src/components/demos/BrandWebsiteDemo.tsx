import { useState } from 'react';
import { Crown, Sparkles, Send, CheckCircle2, ChevronRight, Edit3 } from 'lucide-react';

const SERVICES = [
  {
    id: '1',
    title: 'शाही कोठी व विला इंटीरियर',
    en: 'Royal Villa Interiors',
    desc: 'क्लासिक राजपुताना व मॉडर्न इटालियन लग्जरी इंटीरियर, सीलिंग वर्क और कस्टमाइज्ड आर्ट डेकोर।',
    icon: '🏰',
    rate: '₹1,450 / वर्ग फुट से',
  },
  {
    id: '2',
    title: 'प्रीमियम ऑटोमेटेड कर्टेन सिस्टम्स',
    en: 'Motorized Smart Drapery',
    desc: 'रिमोट व वॉइस-कंट्रोल्ड मोटराइज्ड ट्रैक्स, 100% ब्लैकआउट लिनन व वेलवेट फैब्रिक्स।',
    icon: '✨',
    rate: '₹35,000 / रूम पैकेज',
  },
  {
    id: '3',
    title: 'हेरिटेज वुडन व ब्रास फर्नीचर',
    en: 'Solid Sheesham & Teak Furniture',
    desc: 'हस्तनिर्मित शीशम व सागवान फर्नीचर, रॉयल कार्विंग और गोल्ड लीफ फिनिश।',
    icon: '🪑',
    rate: 'कस्टम कोटेशन अनुसार',
  },
];

export function BrandWebsiteDemo() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [selectedService, setSelectedService] = useState('शाही कोठी व विला इंटीरियर');
  const [isSent, setIsSent] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;
    setIsSent(true);
  };

  return (
    <div className="space-y-4">
      {/* Top CMS Switch Bar */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-slate-300 font-medium">लाइव वेबसाइट व सीएमएस एडमिन प्रीव्यू</span>
        </div>
        <button
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-colors ${
            isAdminMode
              ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
              : 'bg-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          {isAdminMode ? 'एडमिन CMS मोड सक्रिय' : 'क्लाइंट व्यू (सामान्य)'}
        </button>
      </div>

      {/* Royal Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-amber-950/40 via-slate-950 to-slate-950 border border-amber-500/30 p-6 sm:p-8 text-center shadow-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" /> बिश्नोई रॉयल क्रिएशंस • एस्टाब्लिश्ड 2002
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 tracking-tight">
          शाही कोठियों व आधुनिक विला का सबसे प्रतिष्ठित इंटीरियर ब्रांड
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mt-2 leading-relaxed">
          जोधपुर, जयपुर, बाड़मेर और बीकानेर के 450+ भव्य बंगलों और हेरिटेज होटलों की पहली पसंद।
        </p>

        {/* Brand Stats */}
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto mt-6 pt-4 border-t border-amber-500/20 text-center">
          <div>
            <span className="text-xl font-black text-amber-400">450+</span>
            <p className="text-[10px] text-slate-400">लग्जरी प्रोजेक्ट्स</p>
          </div>
          <div>
            <span className="text-xl font-black text-amber-400">24+</span>
            <p className="text-[10px] text-slate-400">वर्षों का विश्वास</p>
          </div>
          <div>
            <span className="text-xl font-black text-amber-400">100%</span>
            <p className="text-[10px] text-slate-400">ग्राहक संतुष्टि</p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SERVICES.map(srv => (
          <div
            key={srv.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 transition-all group relative"
          >
            {isAdminMode && (
              <span className="absolute top-2 right-2 text-[9px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.5 rounded cursor-pointer hover:bg-amber-300">
                ✏️ CMS Edit
              </span>
            )}
            <div className="text-2xl mb-2">{srv.icon}</div>
            <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
              {srv.title}
            </h4>
            <p className="text-[10px] text-amber-400/80 font-medium mb-1.5">{srv.en}</p>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">{srv.desc}</p>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-amber-400 font-semibold">{srv.rate}</span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {/* Inquiry Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
          त्वरित कोटेशन व विला विज़िट अनुरोध (Request Free Site Visit)
        </h4>

        {isSent ? (
          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-center space-y-1">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h5 className="text-sm font-bold text-white">अनुरोध दर्ज कर लिया गया है!</h5>
            <p className="text-xs text-slate-300">
              हमारे सीनियर इंटीरियर आर्किटेक्ट 2 घंटे के भीतर आपसे संपर्क करेंगे।
            </p>
            <button
              onClick={() => setIsSent(false)}
              className="text-xs text-amber-400 hover:underline pt-2 block mx-auto"
            >
              नया अनुरोध भेजें
            </button>
          </div>
        ) : (
          <form onSubmit={handleInquiry} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input
              type="text"
              required
              placeholder="आपका शुभ नाम *"
              value={inquiryName}
              onChange={e => setInquiryName(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
            <input
              type="tel"
              required
              placeholder="मोबाइल नंबर *"
              value={inquiryPhone}
              onChange={e => setInquiryPhone(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
            <select
              value={selectedService}
              onChange={e => setSelectedService(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
            >
              <option>शाही कोठी व विला इंटीरियर</option>
              <option>प्रीमियम ऑटोमेटेड कर्टेन सिस्टम्स</option>
              <option>हेरिटेज वुडन व ब्रास फर्नीचर</option>
            </select>
            <button
              type="submit"
              className="py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold rounded-lg shadow-lg flex items-center justify-center gap-1.5 transition-all"
            >
              <Send className="w-3.5 h-3.5" /> कोटेशन प्राप्त करें
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
