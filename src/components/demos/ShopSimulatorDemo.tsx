import React, { useState, useEffect } from 'react';
import { Store, ShoppingBag, Plus, RotateCcw, Award, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';

interface ShelfItem {
  id: string;
  name: string;
  stock: number;
  wholesaleCost: number;
  retailPrice: number;
  icon: string;
}

interface Customer {
  id: string;
  name: string;
  requestedItemId: string;
  quantity: number;
  patience: number; // in seconds
}

export const ShopSimulatorDemo: React.FC = () => {
  const [cashRegister, setCashRegister] = useState(12500);
  const [dailyTurnover, setDailyTurnover] = useState(0);
  const [udhaarBalance, setUdhaarBalance] = useState(3400);
  const [customersServed, setCustomersServed] = useState(0);
  const [reputationRating, setReputationRating] = useState(4.8);

  const [inventory, setInventory] = useState<ShelfItem[]>([
    { id: 'item-1', name: 'Mustard Oil (5L Can)', stock: 8, wholesaleCost: 520, retailPrice: 650, icon: '🛢️' },
    { id: 'item-2', name: 'Basmati Rice (10kg Bag)', stock: 6, wholesaleCost: 680, retailPrice: 850, icon: '🌾' },
    { id: 'item-3', name: 'Corrugated Carton Bundle', stock: 12, wholesaleCost: 480, retailPrice: 620, icon: '📦' },
    { id: 'item-4', name: 'Curtain Brass Tiebacks (Pair)', stock: 5, wholesaleCost: 350, retailPrice: 500, icon: '🧵' },
    { id: 'item-5', name: 'Desi Ghee & Jaggery Tin', stock: 9, wholesaleCost: 400, retailPrice: 520, icon: '🍯' },
  ]);

  const [activeCustomer, setActiveCustomer] = useState<Customer>({
    id: 'cust-1',
    name: 'Chaudhary Raghuvir',
    requestedItemId: 'item-1',
    quantity: 2,
    patience: 15,
  });

  const [customerMessage, setCustomerMessage] = useState<string | null>(null);

  const getRequestedItem = (id: string) => inventory.find((i) => i.id === id);

  const generateNextCustomer = () => {
    const names = [
      'Subhash Bishnoi',
      'Er. Surender Kumar',
      'Dr. Amit Sharma',
      'Master Aslam',
      'Sardar Manpreet Singh',
      'Vikram Godara',
    ];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomItem = inventory[Math.floor(Math.random() * inventory.length)];
    const randomQty = Math.floor(Math.random() * 2) + 1;

    setActiveCustomer({
      id: `cust-${Date.now()}`,
      name: randomName,
      requestedItemId: randomItem.id,
      quantity: randomQty,
      patience: 15,
    });
  };

  const handleSell = (paymentMode: 'cash' | 'udhaar') => {
    const item = getRequestedItem(activeCustomer.requestedItemId);
    if (!item) return;

    if (item.stock < activeCustomer.quantity) {
      setCustomerMessage(`❌ Out of stock! Restock ${item.name} first.`);
      setTimeout(() => setCustomerMessage(null), 2500);
      return;
    }

    const saleAmount = item.retailPrice * activeCustomer.quantity;

    // Deduct stock
    setInventory((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, stock: i.stock - activeCustomer.quantity } : i
      )
    );

    if (paymentMode === 'cash') {
      setCashRegister((c) => c + saleAmount);
      setCustomerMessage(`✓ Cash Sale: +₹${saleAmount} received from ${activeCustomer.name}!`);
    } else {
      setUdhaarBalance((u) => u + saleAmount);
      setCustomerMessage(`✓ Udhaar Ledger: ₹${saleAmount} recorded for ${activeCustomer.name}.`);
    }

    setDailyTurnover((t) => t + saleAmount);
    setCustomersServed((cs) => cs + 1);
    setReputationRating((r) => Math.min(5.0, Number((r + 0.02).toFixed(2))));

    setTimeout(() => {
      setCustomerMessage(null);
      generateNextCustomer();
    }, 1500);
  };

  const handleRestock = (itemId: string) => {
    const item = getRequestedItem(itemId);
    if (!item) return;

    const restockQty = 5;
    const cost = item.wholesaleCost * restockQty;

    if (cashRegister < cost) {
      setCustomerMessage(`⚠️ Insufficient cash register funds to restock (need ₹${cost})`);
      setTimeout(() => setCustomerMessage(null), 2500);
      return;
    }

    setCashRegister((c) => c - cost);
    setInventory((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, stock: i.stock + restockQty } : i))
    );
    setCustomerMessage(`📦 Restocked +${restockQty} ${item.name} for ₹${cost}`);
    setTimeout(() => setCustomerMessage(null), 2000);
  };

  const currentReqItem = getRequestedItem(activeCustomer.requestedItemId);

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Shop & Retail Business Simulator</h3>
            <p className="text-xs text-slate-400">Manage daily retail counter, restocking & credit ledger</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono">
          Rate: ₹49/mo
        </span>
      </div>

      {/* KPI Ticker Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
          <div className="text-[10px] text-slate-400 uppercase">Cash Register</div>
          <div className="text-base font-bold font-mono text-emerald-400 tabular-nums">
            ₹{cashRegister.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
          <div className="text-[10px] text-slate-400 uppercase">Daily Turnover</div>
          <div className="text-base font-bold font-mono text-amber-400 tabular-nums">
            ₹{dailyTurnover.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
          <div className="text-[10px] text-slate-400 uppercase">Udhaar Balance</div>
          <div className="text-base font-bold font-mono text-slate-300 tabular-nums">
            ₹{udhaarBalance.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
          <div className="text-[10px] text-slate-400 uppercase">Store Rating</div>
          <div className="text-base font-bold font-mono text-yellow-400 tabular-nums">
            ⭐ {reputationRating}
          </div>
        </div>
      </div>

      {/* Current Customer Counter Stage */}
      <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4" /> Customer at Counter
          </span>
          <span className="text-xs text-slate-400 font-mono">Served: {customersServed}</span>
        </div>

        {currentReqItem && (
          <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>{currentReqItem.icon}</span>
                <span>{activeCustomer.name}</span>
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Wants: <strong className="text-amber-300">{activeCustomer.quantity} × {currentReqItem.name}</strong>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Total Bill: <strong className="text-emerald-400 font-mono">₹{currentReqItem.retailPrice * activeCustomer.quantity}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSell('cash')}
                disabled={currentReqItem.stock < activeCustomer.quantity}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow transition cursor-pointer active:scale-95"
              >
                💵 Bill Cash
              </button>
              <button
                onClick={() => handleSell('udhaar')}
                disabled={currentReqItem.stock < activeCustomer.quantity}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-amber-300 font-bold text-xs rounded-xl border border-amber-500/40 transition cursor-pointer active:scale-95"
              >
                📖 Udhaar
              </button>
            </div>
          </div>
        )}

        {customerMessage && (
          <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs font-semibold text-amber-300 text-center animate-fadeIn">
            {customerMessage}
          </div>
        )}
      </div>

      {/* Inventory Shelves Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase">
          <span>Store Shelf Inventory</span>
          <span className="text-slate-500 text-[11px] font-normal">Click '+ Restock' to order more</span>
        </div>

        <div className="space-y-2">
          {inventory.map((item) => (
            <div
              key={item.id}
              className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{item.icon}</span>
                <div>
                  <div className="font-bold text-slate-100">{item.name}</div>
                  <div className="text-slate-400 text-[11px]">
                    Cost: ₹{item.wholesaleCost} • Sell: ₹{item.retailPrice} • Profit: +₹{item.retailPrice - item.wholesaleCost}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div
                    className={`font-mono font-bold ${
                      item.stock <= 2 ? 'text-red-400' : 'text-slate-200'
                    }`}
                  >
                    {item.stock} in stock
                  </div>
                </div>

                <button
                  onClick={() => handleRestock(item.id)}
                  className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 active:bg-amber-600 text-white font-semibold rounded-lg text-xs cursor-pointer transition flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Restock (+5)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
