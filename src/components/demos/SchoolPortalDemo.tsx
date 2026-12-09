import { useState } from 'react';
import { GraduationCap, Award, Receipt, CheckCircle, Search } from 'lucide-react';

interface StudentRecord {
  id: string;
  rollNo: string;
  name: string;
  standard: string;
  parent: string;
  phone: string;
  feeStatus: 'paid' | 'pending' | 'partial';
  dueAmount: number;
}

const INITIAL_STUDENTS: StudentRecord[] = [
  { id: '1', rollNo: 'BS-101', name: 'राहुल बिश्नोई', standard: 'कक्षा 10वीं', parent: 'राजेन्द्र बिश्नोई', phone: '98290-12345', feeStatus: 'paid', dueAmount: 0 },
  { id: '2', rollNo: 'BS-102', name: 'अंजलि शर्मा', standard: 'कक्षा 12वीं (साइंस)', parent: 'सुरेश शर्मा', phone: '94140-54321', feeStatus: 'partial', dueAmount: 4500 },
  { id: '3', rollNo: 'BS-103', name: 'विक्रम पंवार', standard: 'कक्षा 8वीं', parent: 'हरीश पंवार', phone: '96720-98765', feeStatus: 'pending', dueAmount: 9200 },
  { id: '4', rollNo: 'BS-104', name: 'प्रिया चौधरी', standard: 'कक्षा 11वीं (कॉमर्स)', parent: 'रामलाल चौधरी', phone: '98288-11223', feeStatus: 'paid', dueAmount: 0 },
];

export function SchoolPortalDemo() {
  const [activeTab, setActiveTab] = useState<'admission' | 'fees' | 'directory'>('admission');
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState('');

  // Admission Form State
  const [admName, setAdmName] = useState('');
  const [admClass, setAdmClass] = useState('कक्षा 9वीं');
  const [admParent, setAdmParent] = useState('');
  const [admPhone, setAdmPhone] = useState('');
  const [submittedApp, setSubmittedApp] = useState<string | null>(null);

  // Fee Calculator State
  const [calcClass, setCalcClass] = useState('10');
  const [hasTransport, setHasTransport] = useState(true);
  const [hasLab, setHasLab] = useState(true);
  const [discountPercent, setDiscountPercent] = useState('10');
  const [generatedReceipt, setGeneratedReceipt] = useState<any>(null);

  const baseTuition = parseInt(calcClass, 10) * 1200 + 4000;
  const transportFee = hasTransport ? 1800 : 0;
  const labFee = hasLab ? 1500 : 0;
  const subtotal = baseTuition + transportFee + labFee;
  const discountAmt = Math.round((subtotal * (parseFloat(discountPercent) || 0)) / 100);
  const finalTotal = subtotal - discountAmt;

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admName.trim() || !admParent.trim()) return;

    const appNo = `ADM-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedApp(appNo);

    const newRec: StudentRecord = {
      id: Date.now().toString(),
      rollNo: `BS-${students.length + 105}`,
      name: admName.trim(),
      standard: admClass,
      parent: admParent.trim(),
      phone: admPhone.trim() || '98290-XXXXX',
      feeStatus: 'pending',
      dueAmount: finalTotal,
    };
    setStudents(prev => [newRec, ...prev]);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
    s.standard.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* School Header */}
      <div className="bg-gradient-to-r from-indigo-950/70 via-slate-900 to-slate-950 border border-indigo-700/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              आदर्श बिश्नोई सीनियर सेकेंडरी स्कूल
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                सीबीएसई संबद्ध
              </span>
            </h3>
            <p className="text-xs text-slate-400">सत्र 2026-27 प्रवेश खुला • इंग्लिश व हिंदी मीडियम</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('admission')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'admission' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            ऑनलाइन एडमिशन
          </button>
          <button
            onClick={() => setActiveTab('fees')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'fees' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            फीस कैलकुलेटर
          </button>
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'directory' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            छात्र डायरेक्टरी
          </button>
        </div>
      </div>

      {/* Tab 1: Admission Form */}
      {activeTab === 'admission' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h4 className="text-sm font-bold text-indigo-300 mb-3 flex items-center gap-2">
            <Award className="w-4 h-4" /> छात्र नवीन प्रवेश पंजीकरण फॉर्म (New Admission)
          </h4>

          {submittedApp ? (
            <div className="bg-indigo-950/40 border border-indigo-500/40 rounded-xl p-5 text-center space-y-2">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
              <h5 className="text-lg font-bold text-white">आवेदन सफलतापूर्वक दर्ज हुआ!</h5>
              <p className="text-xs text-slate-300">
                आवेदन संख्या: <strong className="text-amber-400 text-sm">{submittedApp}</strong>
              </p>
              <p className="text-xs text-slate-400">
                विद्यार्थी: {admName} ({admClass}) • अभिभावक: {admParent}
              </p>
              <button
                onClick={() => {
                  setSubmittedApp(null);
                  setAdmName('');
                  setAdmParent('');
                  setAdmPhone('');
                }}
                className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow"
              >
                दूसरा आवेदन भरें
              </button>
            </div>
          ) : (
            <form onSubmit={handleAdmissionSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 block">छात्र / छात्रा का नाम *</label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. राहुल बिश्नोई"
                    value={admName}
                    onChange={e => setAdmName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 block">प्रवेश कक्षा *</label>
                  <select
                    value={admClass}
                    onChange={e => setAdmClass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option>कक्षा 1ली</option>
                    <option>कक्षा 5वीं</option>
                    <option>कक्षा 8वीं</option>
                    <option>कक्षा 9वीं</option>
                    <option>कक्षा 10वीं</option>
                    <option>कक्षा 11वीं (साइंस)</option>
                    <option>कक्षा 11वीं (कॉमर्स / आर्ट्स)</option>
                    <option>कक्षा 12वीं (साइंस / मैथ)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 block">माता / पिता का नाम *</label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. श्री राजेन्द्र बिश्नोई"
                    value={admParent}
                    onChange={e => setAdmParent(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-slate-400 mb-1 block">अभिभावक मोबाइल नंबर *</label>
                  <input
                    type="tel"
                    required
                    placeholder="उदा. 98290-XXXXX"
                    value={admPhone}
                    onChange={e => setAdmPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold rounded-lg shadow-lg"
                >
                  आवेदन सबमिट करें (Submit Application)
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Tab 2: Fee Calculator */}
      {activeTab === 'fees' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wide">सत्र फीस गणना प्रणाली</h4>
            <div>
              <label className="text-[11px] font-medium text-slate-400 mb-1 block">कक्षा चुनें</label>
              <select
                value={calcClass}
                onChange={e => setCalcClass(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
              >
                <option value="6">कक्षा 6वीं</option>
                <option value="8">कक्षा 8वीं</option>
                <option value="10">कक्षा 10वीं</option>
                <option value="11">कक्षा 11वीं</option>
                <option value="12">कक्षा 12वीं</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasTransport}
                  onChange={e => setHasTransport(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                स्कूल बस / ट्रांसपोर्ट सुविधा (+₹1,800/माह)
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasLab}
                  onChange={e => setHasLab(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                कंप्यूटर व साइंस लैब चार्ज (+₹1,500/सत्र)
              </label>
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400 mb-1 block">स्कॉलरशिप / छूट डिस्काउंट (%)</label>
              <input
                type="number"
                value={discountPercent}
                onChange={e => setDiscountPercent(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
              />
            </div>
            <button
              onClick={() => {
                setGeneratedReceipt({
                  receiptNo: `FEE-${Math.floor(1000 + Math.random() * 9000)}`,
                  tuition: baseTuition,
                  transport: transportFee,
                  lab: labFee,
                  discount: discountAmt,
                  total: finalTotal,
                  date: new Date().toLocaleDateString('hi-IN'),
                });
              }}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow flex items-center justify-center gap-2"
            >
              <Receipt className="w-4 h-4" /> रसीद जनरेट करें
            </button>
          </div>

          {/* Receipt View */}
          <div className="bg-slate-950 border-2 border-indigo-500/40 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="border-b border-slate-800 pb-3 mb-3 text-center">
                <h5 className="font-bold text-white text-sm">आदर्श बिश्नोई स्कूल - फीस पावती</h5>
                <p className="text-[10px] text-slate-400">रसीद क्र.: {generatedReceipt?.receiptNo || 'FEE-2026-DEMO'} • दिनांक: आज</p>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>ट्यूशन फीस (कक्षा {calcClass}):</span>
                  <span>₹{baseTuition.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>स्कूल बस ट्रांसपोर्ट:</span>
                  <span>₹{transportFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>लैब व डिजिटल क्लासरूम:</span>
                  <span>₹{labFee.toLocaleString('en-IN')}</span>
                </div>
                {discountAmt > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>मेरिट डिस्काउंट ({discountPercent}%):</span>
                    <span>-₹{discountAmt.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="border-t border-slate-800 pt-2 flex justify-between font-black text-sm text-amber-400">
                  <span>कुल देय राशि:</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-4">
              * यह कंप्यूटर जनरेटेड पावती है, हस्ताक्षर की आवश्यकता नहीं है।
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Student Directory */}
      {activeTab === 'directory' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="नाम, रोल नंबर या कक्षा से खोजें..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none flex-1"
            />
          </div>
          <div className="divide-y divide-slate-800 max-h-56 overflow-y-auto">
            {filteredStudents.map(st => (
              <div key={st.id} className="p-3 flex items-center justify-between text-xs hover:bg-slate-800/40">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{st.name}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                      {st.rollNo}
                    </span>
                    <span className="text-[11px] text-indigo-400 font-medium">{st.standard}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    पिता: {st.parent} • फोन: {st.phone}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    st.feeStatus === 'paid'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : st.feeStatus === 'partial'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}>
                    {st.feeStatus === 'paid' ? 'फीस जमा' : st.feeStatus === 'partial' ? `बाकी ₹${st.dueAmount}` : `बकाया ₹${st.dueAmount}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
