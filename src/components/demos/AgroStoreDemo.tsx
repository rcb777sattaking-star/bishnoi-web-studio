import React, { useState } from 'react';
import { Sprout, ShoppingCart, Plus, Minus, CheckCircle2, MessageSquare, Phone, Truck } from 'lucide-react';

interface AgroProduct {
  id: string;
  nameHi: string;
  nameEn: string;
  category: 'Fertilizer' | 'Seed' | 'Pesticide' | 'Bio';
  packing: string;
  price: number;
  icon: string;
  inStock: boolean;
}

const AGRO_PRODUCTS: AgroProduct[] = [
  { id: 'p1', nameHi: 'नीम लेपित यूरिया (Urea 46% N)', nameEn: 'Neem Coated Urea', category: 'Fertilizer', packing: '45 Kg Bag', price: 266, icon: '🌾', inStock: true },
  { id: 'p2', nameHi: 'डीएपी खाद (DAP 18:46:0)', nameEn: 'IFFCO DAP Fertilizer', category: 'Fertilizer', packing: '50 Kg Bag', price: 1350, icon: '🌱', inStock: true },
  { id: 'p3', nameHi: 'प्रमाणित सरसों बीज (RH-725 / RH-749)', nameEn: 'Certified Mustard Seed', category: 'Seed', packing: '5 Kg Pack', price: 480, icon: '🌻', inStock: true },
  { id: 'p4', nameHi: 'हाइब्रिड बीटी कॉटन / नरमा बीज', nameEn: 'Hybrid Cotton Seed', category: 'Seed', packing: '475 Grams', price: 860, icon: '☁️', inStock: true },
  { id: 'p5', nameHi: 'जिंक सल्फेट 33% मोनोहाइड्रेट', nameEn: 'Zinc Sulfate 33%', category: 'Bio', packing: '5 Kg Bag', price: 340, icon: '⚡', inStock: true },
  { id: 'p6', nameHi: 'कीटनाशक स्प्रे (क्लोरोपायरीफॉस + साइपर)', nameEn: 'Agro Pest Spray', category: 'Pesticide', packing: '1 Liter', price: 520, icon: '🛡️', inStock: true },
];

export const AgroStoreDemo: React.FC = () => {
  const [cart, setCart] = useState<{ [key: string]: number }>({ p1: 4, p2: 2, p3: 1 });
  const [farmerVillage, setFarmerVillage] = useState('Balsamand Road, Hisar');
  const [farmerName, setFarmerName] = useState('Chaudhary Rajesh Bishnoi');
  const [orderSent, setOrderSent] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const calculateTotal = () => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const prod = AGRO_PRODUCTS.find((p) => p.id === id);
      return sum + (prod ? prod.price * qty : 0);
    }, 0);
  };

  const totalBill = calculateTotal();
  const totalBags = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleWhatsAppOrder = () => {
    const itemsList = Object.entries(cart)
      .map(([id, qty]) => {
        const prod = AGRO_PRODUCTS.find((p) => p.id === id);
        return `• ${prod?.nameHi} (${prod?.packing}) x ${qty} = ₹${(prod ? prod.price * qty : 0).toLocaleString('en-IN')}`;
      })
      .join('\n');

    const message = `Namaste Bishnoi Agro Store!
Farmer Name: ${farmerName}
Village/Location: ${farmerVillage}
Order Items:
${itemsList}
Total Bill: ₹${totalBill.toLocaleString('en-IN')}
Please confirm delivery timing.`;

    window.open(`https://wa.me/919034742555?text=${encodeURIComponent(message)}`, '_blank');
    setOrderSent(true);
    setTimeout(() => setOrderSent(false), 5000);
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">सीड, खाद व एग्रो स्टोर (Agro Store App)</h3>
            <p className="text-xs text-slate-400">यूरिया, डीएपी, प्रमाणित बीज व कीटनाशक डिजिटल ऑर्डरिंग</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Cart:</span>
          <span className="font-bold text-emerald-400">{totalBags} Items</span>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
        {AGRO_PRODUCTS.map((prod) => {
          const inCartQty = cart[prod.id] || 0;
          return (
            <div key={prod.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-1">
                  <div className="text-base sm:text-lg">{prod.icon}</div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono">
                    ₹{prod.price}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 mt-1 leading-snug">{prod.nameHi}</h4>
                <div className="text-[11px] text-slate-400 mt-0.5">{prod.packing}</div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-mono">
                  {inCartQty > 0 ? `Subtotal: ₹${inCartQty * prod.price}` : 'Available'}
                </span>

                <div className="flex items-center gap-1.5">
                  {inCartQty > 0 && (
                    <>
                      <button
                        onClick={() => updateQty(prod.id, -1)}
                        className="w-6 h-6 rounded bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-xs font-bold px-1">{inCartQty}</span>
                    </>
                  )}
                  <button
                    onClick={() => updateQty(prod.id, 1)}
                    className="w-6 h-6 rounded bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bill & Farmer Delivery Details */}
      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">किसान का नाम (Farmer Name)</label>
            <input
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">गांव व डिलीवरी पता (Village / Address)</label>
            <input
              type="text"
              value={farmerVillage}
              onChange={(e) => setFarmerVillage(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400">Total Farmer Order Amount:</div>
            <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
              ₹{totalBill.toLocaleString('en-IN')}
            </div>
          </div>

          <button
            onClick={handleWhatsAppOrder}
            disabled={totalBill === 0}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Order via WhatsApp</span>
          </button>
        </div>

        {orderSent && (
          <div className="p-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs rounded-lg text-center">
            ✓ Order ticket generated! Opening WhatsApp with quotation.
          </div>
        )}
      </div>
    </div>
  );
};
