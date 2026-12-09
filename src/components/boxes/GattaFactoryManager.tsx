import React, { useState } from 'react';
import { BoxPly, BoxProduct, GattaOrder, GattaOrderStatus } from '../../types';
import {
  Package,
  Calculator,
  Truck,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Search,
  Receipt,
  Printer,
  X,
  Share2,
  Layers,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

interface GattaFactoryManagerProps {
  products: BoxProduct[];
  orders: GattaOrder[];
  onUpdateProducts: (products: BoxProduct[]) => void;
  onUpdateOrders: (orders: GattaOrder[]) => void;
  isAdmin?: boolean;
}

export const GattaFactoryManager: React.FC<GattaFactoryManagerProps> = ({
  products,
  orders,
  onUpdateProducts,
  onUpdateOrders,
  isAdmin = true,
}) => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'catalogue' | 'orders'>('calculator');
  const [plyFilter, setPlyFilter] = useState<string>('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<BoxProduct | null>(null);
  const [editingOrder, setEditingOrder] = useState<GattaOrder | null>(null);
  const [viewInvoiceOrder, setViewInvoiceOrder] = useState<GattaOrder | null>(null);

  // Calculator State
  const [calcLength, setCalcLength] = useState(14);
  const [calcWidth, setCalcWidth] = useState(10);
  const [calcHeight, setCalcHeight] = useState(8);
  const [calcPly, setCalcPly] = useState<BoxPly>('3-Ply');
  const [calcGsm, setCalcGsm] = useState('140 GSM Kraft');
  const [calcPiecesPerBundle, setCalcPiecesPerBundle] = useState(50);
  const [calcBundlesCount, setCalcBundlesCount] = useState(20);

  // Calculator Math:
  // Sheet area calculation in square inches:
  // Cutting sheet length = 2 * (L + W) + 2 (joint tongue)
  // Cutting sheet width = W + H + 1 (top and bottom flaps)
  const sheetLengthInches = 2 * (calcLength + calcWidth) + 2;
  const sheetWidthInches = calcWidth + calcHeight + 1.25;
  const sheetAreaSqInches = sheetLengthInches * sheetWidthInches;

  // Weight & cost multiplier by ply & gsm
  const plyMultiplier = calcPly === '7-Ply' ? 2.5 : calcPly === '5-Ply' ? 1.7 : 1.0;
  const gsmRateMultiplier =
    calcGsm.includes('220') ? 1.3 : calcGsm.includes('180') ? 1.15 : calcGsm.includes('140') ? 1.0 : 0.9;

  // Base price per box formula calibrated for Indian corrugated industry
  const baseBoxPrice = Math.max(
    8.5,
    Math.round(((sheetAreaSqInches * 0.024 * plyMultiplier * gsmRateMultiplier) + Number.EPSILON) * 10) / 10
  );
  const totalBoxesCalculated = calcBundlesCount * calcPiecesPerBundle;
  const bundlePriceCalculated = Math.round(baseBoxPrice * calcPiecesPerBundle);
  const subtotalAmount = Math.round(baseBoxPrice * totalBoxesCalculated);
  const bulkDiscountPercent = calcBundlesCount >= 100 ? 10 : calcBundlesCount >= 50 ? 5 : 0;
  const discountAmount = Math.round((subtotalAmount * bulkDiscountPercent) / 100);
  const netTotalCalculated = subtotalAmount - discountAmount;

  // Add Product Form State
  const [productForm, setProductForm] = useState<Partial<BoxProduct>>({
    name: '',
    ply: '3-Ply',
    category: 'E-Commerce',
    lengthInches: 12,
    widthInches: 10,
    heightInches: 6,
    piecesPerBundle: 50,
    pricePerPiece: 18,
    pricePerBundle: 900,
    stockBundles: 100,
    inStock: true,
    paperGsm: '140 GSM Kraft',
  });

  // Add Order Form State
  const [orderForm, setOrderForm] = useState<Partial<GattaOrder>>({
    clientName: '',
    companyOrFarm: '',
    phone: '',
    boxName: products[0]?.name || 'Custom Corrugated Box',
    ply: '3-Ply',
    bundlesCount: 20,
    piecesPerBundle: 50,
    totalPieces: 1000,
    ratePerPiece: 18,
    totalAmount: 18000,
    advancePaid: 10000,
    balanceDue: 8000,
    status: 'Pending',
    orderDate: new Date().toISOString().slice(0, 10),
    deliveryDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    destination: 'Hisar Industrial Area',
  });

  // Handlers for Products
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      ply: '3-Ply',
      category: 'E-Commerce',
      lengthInches: 12,
      widthInches: 10,
      heightInches: 6,
      piecesPerBundle: 50,
      pricePerPiece: 18,
      pricePerBundle: 900,
      stockBundles: 100,
      inStock: true,
      paperGsm: '140 GSM Kraft',
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: BoxProduct) => {
    setEditingProduct(prod);
    setProductForm(prod);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const ppp = Number(productForm.pricePerPiece) || 10;
    const ppb = Number(productForm.piecesPerBundle) || 50;
    const bundlePrice = Math.round(ppp * ppb);

    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? ({
              ...editingProduct,
              ...productForm,
              pricePerPiece: ppp,
              piecesPerBundle: ppb,
              pricePerBundle: bundlePrice,
            } as BoxProduct)
          : p
      );
      onUpdateProducts(updated);
    } else {
      const newProd: BoxProduct = {
        id: `box-${Date.now()}`,
        name: productForm.name || 'Standard Corrugated Box',
        ply: (productForm.ply as BoxPly) || '3-Ply',
        category: productForm.category || 'Industrial',
        lengthInches: Number(productForm.lengthInches) || 10,
        widthInches: Number(productForm.widthInches) || 8,
        heightInches: Number(productForm.heightInches) || 4,
        piecesPerBundle: ppb,
        pricePerPiece: ppp,
        pricePerBundle: bundlePrice,
        stockBundles: Number(productForm.stockBundles) || 50,
        inStock: productForm.inStock ?? true,
        paperGsm: productForm.paperGsm || '140 GSM Kraft',
      };
      onUpdateProducts([...products, newProd]);
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Delete this box from the factory catalogue?')) {
      onUpdateProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleAdjustStock = (id: string, delta: number) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, stockBundles: Math.max(0, p.stockBundles + delta) } : p
    );
    onUpdateProducts(updated);
  };

  // Handlers for Orders
  const handleOpenAddOrderFromCalculator = () => {
    setEditingOrder(null);
    setOrderForm({
      clientName: '',
      companyOrFarm: '',
      phone: '',
      boxName: `Custom ${calcLength}x${calcWidth}x${calcHeight}" (${calcPly})`,
      ply: calcPly,
      bundlesCount: calcBundlesCount,
      piecesPerBundle: calcPiecesPerBundle,
      totalPieces: totalBoxesCalculated,
      ratePerPiece: baseBoxPrice,
      totalAmount: netTotalCalculated,
      advancePaid: Math.round(netTotalCalculated * 0.4),
      balanceDue: Math.round(netTotalCalculated * 0.6),
      status: 'Pending',
      orderDate: new Date().toISOString().slice(0, 10),
      deliveryDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      destination: 'Hisar Mandi Bypass',
    });
    setIsOrderModalOpen(true);
  };

  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Number(orderForm.totalAmount) || 0;
    const advance = Number(orderForm.advancePaid) || 0;
    const balance = Math.max(0, total - advance);

    if (editingOrder) {
      const updated = orders.map((o) =>
        o.id === editingOrder.id
          ? ({
              ...editingOrder,
              ...orderForm,
              totalAmount: total,
              advancePaid: advance,
              balanceDue: balance,
            } as GattaOrder)
          : o
      );
      onUpdateOrders(updated);
    } else {
      const newOrder: GattaOrder = {
        id: `gatta-${Date.now()}`,
        orderNumber: `GF-2026-${Math.floor(100 + Math.random() * 900)}`,
        clientName: orderForm.clientName || 'Valued Buyer',
        companyOrFarm: orderForm.companyOrFarm || 'Commercial Packing Unit',
        phone: orderForm.phone || '+91 90000-00000',
        boxName: orderForm.boxName || 'Corrugated Boxes',
        ply: orderForm.ply || '3-Ply',
        bundlesCount: Number(orderForm.bundlesCount) || 10,
        piecesPerBundle: Number(orderForm.piecesPerBundle) || 50,
        totalPieces: Number(orderForm.totalPieces) || 500,
        ratePerPiece: Number(orderForm.ratePerPiece) || 15,
        totalAmount: total,
        advancePaid: advance,
        balanceDue: balance,
        status: (orderForm.status as GattaOrderStatus) || 'Pending',
        orderDate: orderForm.orderDate || new Date().toISOString().slice(0, 10),
        deliveryDate: orderForm.deliveryDate || '',
        destination: orderForm.destination || 'Factory Dispatch Gate',
      };
      onUpdateOrders([newOrder, ...orders]);
    }
    setIsOrderModalOpen(false);
  };

  const handleDeleteOrder = (id: string) => {
    if (confirm('Delete this corrugated box order?')) {
      onUpdateOrders(orders.filter((o) => o.id !== id));
    }
  };

  const handleUpdateOrderStatus = (id: string, status: GattaOrderStatus) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    onUpdateOrders(updated);
  };

  // WhatsApp Quote generator for calculator
  const generateWhatsAppQuote = () => {
    const text = `Namaste! Bishnoi Gatta Factory Quotation:
Box Size: ${calcLength}" x ${calcWidth}" x ${calcHeight}"
Structure: ${calcPly} (${calcGsm})
Bundles: ${calcBundlesCount} (${calcPiecesPerBundle} pcs/bundle = ${totalBoxesCalculated} total boxes)
Rate: ₹${baseBoxPrice}/box (₹${bundlePriceCalculated}/bundle)
Total Value: ₹${netTotalCalculated.toLocaleString('en-IN')}
Call/WhatsApp: +91 90347-42555`;
    window.open(`https://wa.me/919034742555?text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredProducts = products.filter((p) => {
    if (plyFilter !== 'all' && p.ply !== plyFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-amber-400" />
            Corrugated Box & Bundle Order System (Gatta Factory)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage 3-Ply, 5-Ply, 7-Ply cartons, rolls, bundle rates, custom sizing calculator, and factory dispatch tracking.
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            {activeTab === 'catalogue' && (
              <button
                onClick={handleOpenAddProduct}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold shadow-md transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" /> Add Box to Catalogue
              </button>
            )}
            {activeTab === 'orders' && (
              <button
                onClick={() => {
                  setEditingOrder(null);
                  setOrderForm({
                    clientName: '',
                    companyOrFarm: '',
                    phone: '',
                    boxName: products[0]?.name || 'Standard Carton',
                    ply: '5-Ply',
                    bundlesCount: 20,
                    piecesPerBundle: 25,
                    totalPieces: 500,
                    ratePerPiece: 34,
                    totalAmount: 17000,
                    advancePaid: 10000,
                    balanceDue: 7000,
                    status: 'Pending',
                    orderDate: new Date().toISOString().slice(0, 10),
                    deliveryDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
                    destination: 'Sirsa Road Industrial Gate',
                  });
                  setIsOrderModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold shadow-md transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" /> New Factory Order
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'calculator'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calculator className="w-4 h-4" />
            Bundle & Size Price Calculator
          </button>

          <button
            onClick={() => setActiveTab('catalogue')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'catalogue'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            Box & Roll Catalogue ({products.length})
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Truck className="w-4 h-4" />
            Dispatch & Balance Ledger ({orders.length})
          </button>
        </div>
      </div>

      {/* TAB 1: BUNDLE & SIZE CALCULATOR */}
      {activeTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Form: Dimension & Ply Inputs (7 cols) */}
          <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-600" />
                Custom Carton & Bundle Sizing Parameters
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Calculate accurate sheet cutting area, fluting board weight, and wholesale bundle pricing.
              </p>
            </div>

            {/* Dimensions (L x W x H) */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Box Dimensions (Inches - Outer Size)
              </label>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <span className="text-[11px] text-slate-500">Length (L)</span>
                  <div className="relative mt-0.5">
                    <input
                      type="number"
                      min="4"
                      max="60"
                      value={calcLength}
                      onChange={(e) => setCalcLength(Math.max(4, Number(e.target.value)))}
                      className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-lg pr-7"
                    />
                    <span className="absolute right-2.5 top-2 text-[11px] text-slate-400">in</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-slate-500">Width (W)</span>
                  <div className="relative mt-0.5">
                    <input
                      type="number"
                      min="4"
                      max="48"
                      value={calcWidth}
                      onChange={(e) => setCalcWidth(Math.max(4, Number(e.target.value)))}
                      className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-lg pr-7"
                    />
                    <span className="absolute right-2.5 top-2 text-[11px] text-slate-400">in</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-slate-500">Height (H)</span>
                  <div className="relative mt-0.5">
                    <input
                      type="number"
                      min="2"
                      max="48"
                      value={calcHeight}
                      onChange={(e) => setCalcHeight(Math.max(2, Number(e.target.value)))}
                      className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-lg pr-7"
                    />
                    <span className="absolute right-2.5 top-2 text-[11px] text-slate-400">in</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ply Selection */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Corrugation Ply Structure
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: '3-Ply', name: '3-Ply (Single Wall)', desc: 'E-commerce, bakery, shirts' },
                  { id: '5-Ply', name: '5-Ply (Double Wall)', desc: 'Kinnow fruit, garments, appliances' },
                  { id: '7-Ply', name: '7-Ply (Triple Wall)', desc: 'Heavy machinery, export crates' },
                ].map((ply) => (
                  <button
                    key={ply.id}
                    type="button"
                    onClick={() => setCalcPly(ply.id as BoxPly)}
                    className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer ${
                      calcPly === ply.id
                        ? 'border-amber-500 bg-amber-50/70 text-slate-900 font-semibold ring-1 ring-amber-500'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="font-bold text-slate-900">{ply.name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{ply.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Paper GSM & Bundle Pack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Paper Board GSM Quality
                </label>
                <select
                  value={calcGsm}
                  onChange={(e) => setCalcGsm(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="120 GSM Semi-Kraft">120 GSM Semi-Kraft (Standard)</option>
                  <option value="140 GSM Kraft">140 GSM High BF Kraft</option>
                  <option value="180 GSM Virgin Kraft">180 GSM Virgin Kraft (Moisture Safe)</option>
                  <option value="220 GSM High BF Board">220 GSM Heavy Duty Export Board</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Pieces Per Bundle
                </label>
                <select
                  value={calcPiecesPerBundle}
                  onChange={(e) => setCalcPiecesPerBundle(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value={10}>10 Pcs (Heavy Export 7-Ply)</option>
                  <option value={15}>15 Pcs (Automobile Parts)</option>
                  <option value={20}>20 Pcs (Textile Master Cartons)</option>
                  <option value={25}>25 Pcs (Fruit / Kinnow Cartons)</option>
                  <option value={50}>50 Pcs (Standard E-Commerce)</option>
                  <option value={100}>100 Pcs (Mithai / Bakery Boxes)</option>
                </select>
              </div>
            </div>

            {/* Number of Bundles */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1">
                <span>Number of Bundles Required</span>
                <span className="font-mono text-amber-700">
                  {calcBundlesCount} Bundles ({totalBoxesCalculated} Boxes)
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="250"
                step="5"
                value={calcBundlesCount}
                onChange={(e) => setCalcBundlesCount(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5 Bundles (Min)</span>
                <span>50 Bundles (5% Bulk Off)</span>
                <span>100+ Bundles (10% Tier)</span>
              </div>
            </div>
          </div>

          {/* Right Summary Card: Cost Calculation (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-5 rounded-2xl shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs uppercase font-bold text-amber-400">
                  Live Quotation Engine
                </span>
                <span className="text-xs text-slate-400 font-mono">Bishnoi Gatta Factory</span>
              </div>

              {/* Specs Breakdown */}
              <div className="py-3 space-y-2 text-xs text-slate-300 border-b border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-400">Dimensions:</span>
                  <span className="font-mono font-bold text-white">
                    {calcLength}" × {calcWidth}" × {calcHeight}"
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sheet Cutting Area:</span>
                  <span className="font-mono text-slate-200">{Math.round(sheetAreaSqInches)} sq. in</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ply & Quality:</span>
                  <span className="text-slate-200">{calcPly} • {calcGsm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bundle Packaging:</span>
                  <span className="font-mono text-slate-200">
                    {calcBundlesCount} bundles × {calcPiecesPerBundle} pcs
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Quantity:</span>
                  <span className="font-mono font-bold text-amber-300">
                    {totalBoxesCalculated.toLocaleString('en-IN')} pieces
                  </span>
                </div>
              </div>

              {/* Price Calculation Numbers */}
              <div className="py-3 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Price per Box:</span>
                  <span className="font-mono font-bold text-white text-sm">
                    ₹{baseBoxPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Price per Bundle ({calcPiecesPerBundle} pcs):</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    ₹{bundlePriceCalculated.toLocaleString('en-IN')}
                  </span>
                </div>

                {bulkDiscountPercent > 0 && (
                  <div className="flex justify-between items-center text-emerald-400">
                    <span>Bulk Factory Discount ({bulkDiscountPercent}%):</span>
                    <span className="font-mono">-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Total Estimated Value:</span>
                  <span className="text-2xl font-bold font-mono text-amber-400 tabular-nums">
                    ₹{netTotalCalculated.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <button
                onClick={handleOpenAddOrderFromCalculator}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition active:scale-98 cursor-pointer flex items-center justify-center gap-2 shadow-lg"
              >
                <span>📦 Create Factory Dispatch Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={generateWhatsAppQuote}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5" /> Send Quote to WhatsApp (+91 90347-42555)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOX & ROLL CATALOGUE */}
      {activeTab === 'catalogue' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search box name, carton ply, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              {['all', '3-Ply', '5-Ply', '7-Ply', 'Roll'].map((ply) => (
                <button
                  key={ply}
                  onClick={() => setPlyFilter(ply)}
                  className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                    plyFilter === ply
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ply}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-amber-700 uppercase">
                        {prod.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{prod.name}</h3>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 shrink-0 font-mono">
                      {prod.ply}
                    </span>
                  </div>

                  <div className="mt-3 p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs text-slate-600 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Dimensions:</span>
                      <strong className="text-slate-800 font-mono">
                        {prod.lengthInches}" × {prod.widthInches}" × {prod.heightInches}"
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Bundle Packaging:</span>
                      <strong className="text-slate-800 font-mono">
                        {prod.piecesPerBundle} pcs / bundle
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Board Spec:</span>
                      <span className="text-slate-700">{prod.paperGsm}</span>
                    </div>
                  </div>

                  {/* Pricing & Stock */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 bg-amber-50/60 rounded border border-amber-200/40">
                      <div className="text-[10px] text-slate-500 uppercase">Per Box</div>
                      <div className="font-bold text-sm font-mono text-slate-900">
                        ₹{prod.pricePerPiece.toFixed(2)}
                      </div>
                    </div>
                    <div className="p-2 bg-amber-50/60 rounded border border-amber-200/40">
                      <div className="text-[10px] text-slate-500 uppercase">Per Bundle</div>
                      <div className="font-bold text-sm font-mono text-amber-700">
                        ₹{prod.pricePerBundle.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Stock count */}
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      Warehouse Stock: <strong className="text-slate-800 font-mono">{prod.stockBundles} bundles</strong>
                    </span>

                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleAdjustStock(prod.id, -5)}
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700 cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleAdjustStock(prod.id, 5)}
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {isAdmin && (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-1 mt-4">
                    <button
                      onClick={() => handleOpenEditProduct(prod)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: DISPATCH & ORDER BALANCE LEDGER */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {/* Order Status Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              {[
                'all',
                'Pending',
                'Cutting & Fluting',
                'Printing',
                'Bundling',
                'Dispatched',
                'Delivered',
              ].map((st) => (
                <button
                  key={st}
                  onClick={() => setOrderStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                    orderStatusFilter === st
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-slate-500">
              Total Order Ledger: <strong className="text-slate-900">₹{orders.reduce((acc, o) => acc + o.totalAmount, 0).toLocaleString('en-IN')}</strong>
            </div>
          </div>

          {/* Orders List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredOrders.map((order) => {
              const isCleared = order.balanceDue === 0;

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  {/* Left: Client & Box Specs */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-900">
                        {order.orderNumber}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800">
                        {order.status}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-xs text-slate-400 font-mono">
                        Delivery: {order.deliveryDate || 'TBD'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {order.clientName} <span className="text-slate-400 font-normal">({order.companyOrFarm})</span>
                    </h3>

                    <div className="text-xs text-slate-600">
                      <span>
                        Box: <strong>{order.boxName}</strong> ({order.ply})
                      </span>
                      <span className="mx-2">·</span>
                      <span>
                        Bundles: <strong>{order.bundlesCount}</strong> ({order.totalPieces.toLocaleString('en-IN')} pcs total)
                      </span>
                    </div>

                    <div className="text-xs text-slate-500">
                      <span>Destination: <strong>{order.destination}</strong></span>
                      <span className="mx-2">·</span>
                      <span>Contact: <strong>{order.phone}</strong></span>
                    </div>
                  </div>

                  {/* Middle: Billing Ledger */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 min-w-[200px] text-right space-y-1">
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>Total Invoice:</span>
                      <span className="font-mono font-bold text-slate-900">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>Advance Received:</span>
                      <span className="font-mono text-emerald-600">
                        ₹{order.advancePaid.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="pt-1 border-t border-slate-200 flex justify-between items-center text-xs font-bold">
                      <span>Balance Due:</span>
                      <span
                        className={`font-mono text-sm tabular-nums ${
                          isCleared ? 'text-emerald-600' : 'text-amber-700'
                        }`}
                      >
                        {isCleared ? '✓ Cleared' : `₹${order.balanceDue.toLocaleString('en-IN')}`}
                      </span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex lg:flex-col items-center justify-end gap-2 shrink-0">
                    <button
                      onClick={() => setViewInvoiceOrder(order)}
                      className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition cursor-pointer"
                    >
                      <Receipt className="w-3.5 h-3.5" /> Dispatch Slip
                    </button>

                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value as GattaOrderStatus)
                          }
                          className="px-2 py-1 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Cutting & Fluting">Cutting & Fluting</option>
                          <option value="Printing">Printing</option>
                          <option value="Bundling">Bundling</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Delivered">Delivered</option>
                        </select>

                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT PRODUCT */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {editingProduct ? 'Edit Catalogue Box' : 'Add Box to Catalogue'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. 5-Ply Fresh Kinnow Master Shipper"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Ply Structure</label>
                  <select
                    value={productForm.ply}
                    onChange={(e) => setProductForm({ ...productForm, ply: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="3-Ply">3-Ply</option>
                    <option value="5-Ply">5-Ply</option>
                    <option value="7-Ply">7-Ply</option>
                    <option value="Roll">Roll</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({ ...productForm, category: e.target.value as any })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="Sweet / Bakery">Sweet / Bakery</option>
                    <option value="Fruit & Vegetable">Fruit & Vegetable</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Garments">Garments</option>
                    <option value="Kraft Roll">Kraft Roll</option>
                  </select>
                </div>
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">L (in)</label>
                  <input
                    type="number"
                    value={productForm.lengthInches}
                    onChange={(e) =>
                      setProductForm({ ...productForm, lengthInches: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">W (in)</label>
                  <input
                    type="number"
                    value={productForm.widthInches}
                    onChange={(e) =>
                      setProductForm({ ...productForm, widthInches: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">H (in)</label>
                  <input
                    type="number"
                    value={productForm.heightInches}
                    onChange={(e) =>
                      setProductForm({ ...productForm, heightInches: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Pieces / Bundle
                  </label>
                  <input
                    type="number"
                    value={productForm.piecesPerBundle}
                    onChange={(e) =>
                      setProductForm({ ...productForm, piecesPerBundle: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Price / Piece (₹)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={productForm.pricePerPiece}
                    onChange={(e) =>
                      setProductForm({ ...productForm, pricePerPiece: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs cursor-pointer"
                >
                  Save Box Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT FACTORY ORDER */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {editingOrder ? 'Edit Factory Order' : 'Create Factory Dispatch Order'}
            </h3>

            <form onSubmit={handleSaveOrder} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Client Name</label>
                  <input
                    type="text"
                    required
                    value={orderForm.clientName}
                    onChange={(e) => setOrderForm({ ...orderForm, clientName: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. Kisan Agro"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phone</label>
                  <input
                    type="text"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="+91 94160-XXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Company / Farm</label>
                <input
                  type="text"
                  value={orderForm.companyOrFarm}
                  onChange={(e) => setOrderForm({ ...orderForm, companyOrFarm: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Sirsa Cold Storage"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Bundles Count</label>
                  <input
                    type="number"
                    value={orderForm.bundlesCount}
                    onChange={(e) => {
                      const bCount = Number(e.target.value);
                      const pCount = Number(orderForm.piecesPerBundle) || 25;
                      const rPiece = Number(orderForm.ratePerPiece) || 30;
                      const tot = bCount * pCount * rPiece;
                      setOrderForm({
                        ...orderForm,
                        bundlesCount: bCount,
                        totalPieces: bCount * pCount,
                        totalAmount: tot,
                        balanceDue: Math.max(0, tot - (Number(orderForm.advancePaid) || 0)),
                      });
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Advance Paid (₹)</label>
                  <input
                    type="number"
                    value={orderForm.advancePaid}
                    onChange={(e) => {
                      const adv = Number(e.target.value);
                      const tot = Number(orderForm.totalAmount) || 0;
                      setOrderForm({
                        ...orderForm,
                        advancePaid: adv,
                        balanceDue: Math.max(0, tot - adv),
                      });
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Destination Address</label>
                <input
                  type="text"
                  value={orderForm.destination}
                  onChange={(e) => setOrderForm({ ...orderForm, destination: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Sirsa Mandi Bypass"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsOrderModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs cursor-pointer"
                >
                  Confirm Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: DISPATCH SLIP */}
      {viewInvoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <div className="text-xs font-bold uppercase text-amber-600">Bishnoi Gatta Factory</div>
                <h3 className="text-base font-bold text-slate-900">Carton Dispatch Slip</h3>
              </div>
              <button
                onClick={() => setViewInvoiceOrder(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1">
                <div><strong>Order No:</strong> {viewInvoiceOrder.orderNumber}</div>
                <div><strong>Client:</strong> {viewInvoiceOrder.clientName} ({viewInvoiceOrder.companyOrFarm})</div>
                <div><strong>Phone:</strong> {viewInvoiceOrder.phone}</div>
                <div><strong>Destination:</strong> {viewInvoiceOrder.destination}</div>
              </div>

              <div className="p-2 border border-slate-100 rounded space-y-1">
                <div><strong>Box Spec:</strong> {viewInvoiceOrder.boxName} ({viewInvoiceOrder.ply})</div>
                <div><strong>Quantity:</strong> {viewInvoiceOrder.bundlesCount} Bundles ({viewInvoiceOrder.totalPieces.toLocaleString('en-IN')} Pcs)</div>
              </div>

              <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200/60 space-y-1">
                <div className="flex justify-between">
                  <span>Total Bill:</span>
                  <strong className="font-mono">₹{viewInvoiceOrder.totalAmount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Advance Received:</span>
                  <strong className="font-mono">₹{viewInvoiceOrder.advancePaid.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between border-t border-amber-200/60 pt-1 text-slate-900 font-bold">
                  <span>Balance Due on Delivery:</span>
                  <span className="font-mono text-amber-800">
                    ₹{viewInvoiceOrder.balanceDue.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print Dispatch Slip
              </button>
              <button
                onClick={() => setViewInvoiceOrder(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
