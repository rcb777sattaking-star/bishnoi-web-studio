import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, Send, Tag, Sparkles } from 'lucide-react';

interface GroceryItem {
  id: string;
  name: string;
  en: string;
  category: string;
  unit: string;
  price: number;
  emoji: string;
}

const PRODUCTS: GroceryItem[] = [
  { id: '1', name: 'देसी शरबती गेहूं आटा', en: 'Sharbati Wheat Flour', category: 'अनाज', unit: '10 kg', price: 420, emoji: '🌾' },
  { id: '2', name: 'बासमती टुकड़ा स्पेशल', en: 'Royal Basmati Rice', category: 'अनाज', unit: '5 kg', price: 380, emoji: '🍚' },
  { id: '3', name: 'देसी गाय का शुद्ध घी', en: 'Pure Desi Cow Ghee', category: 'घी-तेल', unit: '1 Litre', price: 720, emoji: '🧈' },
  { id: '4', name: 'कच्ची घानी सरसों तेल', en: 'Mustard Oil (Kachi Ghani)', category: 'घी-तेल', unit: '1 Litre', price: 155, emoji: '🛢️' },
  { id: '5', name: 'मूंग दाल मोगर (धुली)', en: 'Moong Dal Mogar', category: 'दालें', unit: '1 kg', price: 130, emoji: '🥣' },
  { id: '6', name: 'सांगरी देसी (केर-सांगरी)', en: 'Dried Sangri Organic', category: 'मसाले', unit: '500 gm', price: 550, emoji: '🌿' },
  { id: '7', name: 'मथानिया लाल मिर्च पाउडर', en: 'Mathania Red Chilli', category: 'मसाले', unit: '500 gm', price: 190, emoji: '🌶️' },
  { id: '8', name: 'काजू टुकड़ा प्रीमियम', en: 'Cashew Kernels (W320)', category: 'सूखे मेवे', unit: '500 gm', price: 440, emoji: '🥜' },
];

export function GroceryKiranaDemo() {
  const [cart, setCart] = useState<{ [id: string]: number }>({ '1': 1, '3': 1 });
  const [coupon, setCoupon] = useState('BISHNOI50');
  const [appliedDiscount, setAppliedDiscount] = useState(50);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id]--;
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const deleteFromCart = (id: string) => {
    setCart(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const cartItems = Object.keys(cart).map(id => {
    const product = PRODUCTS.find(p => p.id === id)!;
    return { ...product, qty: cart[id] };
  }).filter(Boolean);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = subtotal > 600 || subtotal === 0 ? 0 : 40;
  const grandTotal = Math.max(0, subtotal - appliedDiscount + deliveryCharge);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'BISHNOI50') {
      setAppliedDiscount(50);
    } else {
      setAppliedDiscount(0);
    }
  };

  const filteredProducts = categoryFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === categoryFilter);

  const getWhatsAppMessage = () => {
    const summary = cartItems.map(i => `${i.name} (${i.qty}x)`).join(', ');
    return `नमस्ते, मुझे किराना सामान ऑर्डर करना है:%0A- सामान: ${summary}%0A- कुल राशि: ₹${grandTotal}`;
  };

  return (
    <div className="space-y-4">
      {/* Grocery Banner */}
      <div className="bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-950 border border-emerald-600/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              स्मार्ट ग्रॉसरी व सुपर किराना स्टोर
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                15 मिनट डिलीवरी
              </span>
            </h3>
            <p className="text-xs text-slate-400">शुद्ध देसी राशन, केर-सांगरी, मसाले व ड्राई फ्रूट्स</p>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1 overflow-x-auto py-1">
          {['all', 'अनाज', 'घी-तेल', 'मसाले', 'दालें'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                categoryFilter === cat
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'सभी सामान' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Product Catalog (2 Cols) */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredProducts.map(p => (
            <div
              key={p.id}
              className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 bg-slate-950 rounded-lg border border-slate-800 group-hover:scale-105 transition-transform">
                  {p.emoji}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-[10px] text-slate-400">{p.unit} • {p.en}</p>
                  <p className="text-xs font-black text-amber-400 mt-1">₹{p.price}</p>
                </div>
              </div>

              <div>
                {cart[p.id] ? (
                  <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg p-1">
                    <button
                      onClick={() => removeFromCart(p.id)}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-xs text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-white w-4 text-center">{cart[p.id]}</span>
                    <button
                      onClick={() => addToCart(p.id)}
                      className="w-6 h-6 rounded bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center text-xs text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(p.id)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> जोड़ें
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Cart Drawer */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" /> कार्ट सारांश ({cartItems.length} उत्पाद)
              </h4>
            </div>

            {/* Cart List */}
            <div className="divide-y divide-slate-800 max-h-48 overflow-y-auto my-2">
              {cartItems.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">आपकी कार्ट अभी खाली है।</p>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-[10px] text-slate-400">₹{item.price} × {item.qty} = ₹{item.price * item.qty}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => deleteFromCart(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Coupon Code */}
            <form onSubmit={handleApplyCoupon} className="flex gap-1.5 pt-2 border-t border-slate-800">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="कूपन (BISHNOI50)"
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white uppercase placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 font-bold rounded-lg border border-slate-700"
              >
                लागू करें
              </button>
            </form>
          </div>

          {/* Pricing Breakdown */}
          <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-400">
            <div className="flex justify-between">
              <span>उप-कुल (Subtotal):</span>
              <span className="text-white">₹{subtotal}</span>
            </div>
            {appliedDiscount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>डिस्काउंट कूपन:</span>
                <span>-₹{appliedDiscount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>डिलीवरी शुल्क:</span>
              <span className={deliveryCharge === 0 ? 'text-emerald-400 font-bold' : 'text-white'}>
                {deliveryCharge === 0 ? 'मुफ़्त (Free)' : `₹${deliveryCharge}`}
              </span>
            </div>
            <div className="flex justify-between text-base font-black text-amber-400 border-t border-slate-800 pt-2">
              <span>अंतिम भुगतान राशि:</span>
              <span>₹{grandTotal}</span>
            </div>

            <a
              href={`https://wa.me/919829012345?text=${getWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-lg text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Send className="w-4 h-4" /> व्हाट्सएप पर 1-क्लिक ऑर्डर भेजें
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
