import React, { useState } from 'react';
import { AppCategory, ColorTheme, GameDemoType, StudioApp } from '../../types';
import { LiveDemoModal } from '../demos/LiveDemoModal';
import {
  AppWindow,
  Plus,
  Play,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Scissors,
  Package,
  Type,
  Keyboard,
  Store,
  Car,
  X,
  Check,
  Palette,
} from 'lucide-react';

interface AppModuleManagerProps {
  apps: StudioApp[];
  onUpdateApps: (apps: StudioApp[]) => void;
}

const COLOR_OPTIONS: { id: ColorTheme; label: string; bg: string; border: string; ring: string }[] = [
  { id: 'crimson', label: 'क्रिमसन / लाल (Crimson)', bg: 'bg-rose-500', border: 'border-t-rose-500', ring: 'ring-rose-500' },
  { id: 'gold', label: 'शाही गोल्ड (Gold)', bg: 'bg-amber-400', border: 'border-t-amber-400', ring: 'ring-amber-400' },
  { id: 'emerald', label: 'एमराल्ड हरा (Emerald)', bg: 'bg-emerald-500', border: 'border-t-emerald-500', ring: 'ring-emerald-500' },
  { id: 'indigo', label: 'इंडिगो नीला (Indigo)', bg: 'bg-indigo-500', border: 'border-t-indigo-500', ring: 'ring-indigo-500' },
  { id: 'pink', label: 'वाइब्रेंट पिंक (Pink)', bg: 'bg-pink-500', border: 'border-t-pink-500', ring: 'ring-pink-500' },
  { id: 'cyan', label: 'साइबर सियान (Cyan)', bg: 'bg-cyan-400', border: 'border-t-cyan-400', ring: 'ring-cyan-400' },
  { id: 'violet', label: 'रॉयल वॉयलेट (Violet)', bg: 'bg-violet-500', border: 'border-t-violet-500', ring: 'ring-violet-500' },
  { id: 'amber', label: 'डीप एम्बर (Amber)', bg: 'bg-amber-600', border: 'border-t-amber-600', ring: 'ring-amber-600' },
];

export const AppModuleManager: React.FC<AppModuleManagerProps> = ({ apps, onUpdateApps }) => {
  const [selectedDemoApp, setSelectedDemoApp] = useState<StudioApp | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<StudioApp | null>(null);

  // Filter state
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [formName, setFormName] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formAppType, setFormAppType] = useState('App + Admin');
  const [formCategory, setFormCategory] = useState<AppCategory>('Business Tool');
  const [formDescription, setFormDescription] = useState('');
  const [formPriceRate, setFormPriceRate] = useState('₹19/mo');
  const [formPricingType, setFormPricingType] = useState<StudioApp['pricingType']>('Subscription');
  const [formColorTheme, setFormColorTheme] = useState<ColorTheme>('gold');
  const [formStatus, setFormStatus] = useState<'active' | 'draft'>('active');
  const [formDemoType, setFormDemoType] = useState<GameDemoType>('stylish_text');
  const [formFeatures, setFormFeatures] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState('');

  const getAppIcon = (name: string, category: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('curtain') || lower.includes('tailor') || lower.includes('पर्दा')) return <Scissors className="w-5 h-5 text-amber-400" />;
    if (lower.includes('box') || lower.includes('gatta') || lower.includes('गत्ता')) return <Package className="w-5 h-5 text-amber-400" />;
    if (lower.includes('font') || lower.includes('text') || lower.includes('स्टाइलिश')) return <Type className="w-5 h-5 text-amber-400" />;
    if (lower.includes('keyboard') || lower.includes('कीबोर्ड')) return <Keyboard className="w-5 h-5 text-amber-400" />;
    if (lower.includes('shop') || lower.includes('store') || lower.includes('किराना')) return <Store className="w-5 h-5 text-amber-400" />;
    if (lower.includes('car') || lower.includes('driving') || lower.includes('रेसर')) return <Car className="w-5 h-5 text-amber-400" />;
    return <AppWindow className="w-5 h-5 text-amber-400" />;
  };

  const getThemeClasses = (theme?: ColorTheme) => {
    switch (theme) {
      case 'crimson':
        return 'border-t-4 border-t-rose-500 shadow-[0_-4px_16px_rgba(244,63,94,0.15)]';
      case 'emerald':
        return 'border-t-4 border-t-emerald-500 shadow-[0_-4px_16px_rgba(16,185,129,0.15)]';
      case 'indigo':
        return 'border-t-4 border-t-indigo-500 shadow-[0_-4px_16px_rgba(99,102,241,0.15)]';
      case 'pink':
        return 'border-t-4 border-t-pink-500 shadow-[0_-4px_16px_rgba(236,72,153,0.15)]';
      case 'cyan':
        return 'border-t-4 border-t-cyan-400 shadow-[0_-4px_16px_rgba(34,211,238,0.15)]';
      case 'violet':
        return 'border-t-4 border-t-violet-500 shadow-[0_-4px_16px_rgba(139,92,246,0.15)]';
      case 'amber':
        return 'border-t-4 border-t-amber-500 shadow-[0_-4px_16px_rgba(245,158,11,0.15)]';
      case 'gold':
      default:
        return 'border-t-4 border-t-amber-400 shadow-[0_-4px_16px_rgba(251,191,36,0.15)]';
    }
  };

  const handleOpenAddModal = () => {
    setEditingApp(null);
    setFormName('');
    setFormNameEn('');
    setFormAppType('App + Admin');
    setFormCategory('Business Tool');
    setFormDescription('');
    setFormPriceRate('₹19/mo');
    setFormPricingType('Subscription');
    setFormColorTheme('gold');
    setFormStatus('active');
    setFormDemoType('stylish_text');
    setFormFeatures([
      'स्मार्ट मोबाइल व डेस्कटॉप रिस्पॉन्सिव यूआई',
      'लोकल स्टोरेज रियल-टाइम डेटा परसिस्टेंस',
      'इंटरएक्टिव लाइव रनर व एडमिन पैनल',
    ]);
    setNewFeatureInput('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (app: StudioApp) => {
    setEditingApp(app);
    setFormName(app.name);
    setFormNameEn(app.nameEn || '');
    setFormAppType(app.appType || 'App + Admin');
    setFormCategory(app.category);
    setFormDescription(app.description);
    setFormPriceRate(app.priceRate);
    setFormPricingType(app.pricingType);
    setFormColorTheme(app.colorTheme || 'gold');
    setFormStatus(app.status);
    setFormDemoType(app.demoType);
    setFormFeatures([...app.features]);
    setNewFeatureInput('');
    setIsModalOpen(true);
  };

  const handleAddFeatureItem = () => {
    if (!newFeatureInput.trim()) return;
    setFormFeatures([...formFeatures, newFeatureInput.trim()]);
    setNewFeatureInput('');
  };

  const handleRemoveFeatureItem = (idx: number) => {
    setFormFeatures(formFeatures.filter((_, i) => i !== idx));
  };

  const handleSaveApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingApp) {
      const updated = apps.map((a) =>
        a.id === editingApp.id
          ? {
              ...editingApp,
              name: formName.trim(),
              nameEn: formNameEn.trim() || undefined,
              appType: formAppType.trim() || undefined,
              category: formCategory,
              description: formDescription.trim(),
              priceRate: formPriceRate.trim(),
              pricingType: formPricingType,
              colorTheme: formColorTheme,
              status: formStatus,
              demoType: formDemoType,
              features: formFeatures,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : a
      );
      onUpdateApps(updated);
    } else {
      const newApp: StudioApp = {
        id: `app-${Date.now()}`,
        name: formName.trim(),
        nameEn: formNameEn.trim() || undefined,
        appType: formAppType.trim() || undefined,
        category: formCategory,
        description: formDescription.trim(),
        priceRate: formPriceRate.trim(),
        pricingType: formPricingType,
        colorTheme: formColorTheme,
        status: formStatus,
        demoType: formDemoType,
        features: formFeatures.length ? formFeatures : ['Core responsive module', 'Live interactive runner'],
        iconName: 'AppWindow',
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      onUpdateApps([newApp, ...apps]);
    }

    setIsModalOpen(false);
  };

  const handleToggleStatus = (id: string) => {
    const updated = apps.map((a) =>
      a.id === id ? { ...a, status: (a.status === 'active' ? 'draft' : 'active') as 'active' | 'draft' } : a
    );
    onUpdateApps(updated);
  };

  const handleDeleteApp = (id: string) => {
    if (confirm('Delete this app/module from Bishnoi App Studio?')) {
      onUpdateApps(apps.filter((a) => a.id !== id));
    }
  };

  const filteredApps = apps.filter((app) => {
    if (categoryFilter !== 'all' && app.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = app.name.toLowerCase().includes(q);
      const matchNameEn = app.nameEn ? app.nameEn.toLowerCase().includes(q) : false;
      const matchDesc = app.description.toLowerCase().includes(q);
      const matchFeat = app.features.some((f) => f.toLowerCase().includes(q));
      if (!matchName && !matchNameEn && !matchDesc && !matchFeat) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <AppWindow className="w-6 h-6 text-amber-400" />
            App & Module Manager (Name, Features & Rates)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Full control over every app in the studio: edit Hindi/English titles, feature bullet lists, pricing rates (e.g. ₹19/mo, ₹25,000), color theme glow, and test with live demo runners.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 transition active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add New App
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg text-xs overflow-x-auto">
          {['all', 'Business Tool', 'Utility & Personalization', 'Simulation & Game', 'E-Commerce & Orders'].map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap transition cursor-pointer ${
                categoryFilter === c
                  ? 'bg-amber-400 text-slate-950 shadow-xs font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {c === 'all' ? 'All Categories' : c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search by name, feature..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />

          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg text-xs">
            {['all', 'active', 'draft'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-md font-medium capitalize transition cursor-pointer ${
                  statusFilter === s
                    ? 'bg-amber-400 text-slate-950 shadow-xs font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-mono">
            <strong>{filteredApps.length}</strong> / {apps.length} Apps
          </span>
        </div>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className={`bg-slate-900 rounded-2xl border border-slate-800 p-5 transition flex flex-col justify-between ${getThemeClasses(app.colorTheme)}`}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    {getAppIcon(app.name, app.category)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        {app.category}
                      </span>
                      {app.appType && (
                        <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {app.appType}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug mt-0.5">{app.name}</h3>
                    {app.nameEn && (
                      <p className="text-[11px] text-slate-400 font-medium">{app.nameEn}</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleToggleStatus(app.id)}
                  title="Click to toggle status"
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 transition cursor-pointer flex items-center gap-1 ${
                    app.status === 'active'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {app.status === 'active' ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Active
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3 text-slate-400" /> Draft
                    </>
                  )}
                </button>
              </div>

              {/* Price / Rate Pill */}
              <div className="my-2.5 flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Rate / Plan:</span>
                <span className="text-xs font-mono font-bold text-amber-400">
                  {app.priceRate}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed mb-3 line-clamp-2">
                {app.description}
              </p>

              {/* Features List */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80 mb-4">
                <span className="text-[11px] font-bold text-slate-400 block">
                  Features Included ({app.features.length}):
                </span>
                <ul className="space-y-1">
                  {app.features.slice(0, 4).map((feat, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedDemoApp(app)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Live Demo
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEditModal(app)}
                  className="flex items-center gap-1 px-2.5 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
                  title="Edit App Name, Features & Rates"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDeleteApp(app.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition cursor-pointer"
                  title="Delete app"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApps.length === 0 && (
        <div className="text-center py-12 bg-slate-900 rounded-xl border border-dashed border-slate-800 p-6">
          <AppWindow className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-slate-300">No Apps Match Selected Filters</h4>
          <p className="text-xs text-slate-500 mt-1">
            Try switching category or status filters, or add a new studio app.
          </p>
        </div>
      )}

      {/* MODAL: ADD / EDIT APP & MODULE */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl max-w-xl w-full p-6 space-y-4 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {editingApp ? 'Edit App / Module Details' : 'Add New Studio App / Module'}
                </h3>
                <p className="text-xs text-slate-400">
                  Update Hindi/English name, pricing rates, color theme glow, features checklist, and live runner engine.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveApp} className="space-y-4">
              {/* App Names (Hindi & English) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    ऐप नाम (Hindi Title) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. ऑनलाइन टेस्ट व नोट्स ऐप..."
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    English Subtitle / Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Online Test & Notes Portal"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* App Type & Color Theme */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    App Type Badge
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. App + Test + Admin, Racing Game + Admin"
                    value={formAppType}
                    onChange={(e) => setFormAppType(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    कार्ड कलर थीम (Glowing Top Accent)
                  </label>
                  <select
                    value={formColorTheme}
                    onChange={(e) => setFormColorTheme(e.target.value as ColorTheme)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  >
                    {COLOR_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category & Demo Engine */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as AppCategory)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Business Tool">Business Tool</option>
                    <option value="Utility & Personalization">Utility & Personalization</option>
                    <option value="Simulation & Game">Simulation & Game</option>
                    <option value="E-Commerce & Orders">E-Commerce & Orders</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    Live Demo Runner Engine
                  </label>
                  <select
                    value={formDemoType}
                    onChange={(e) => setFormDemoType(e.target.value as GameDemoType)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="online_test">ऑनलाइन टेस्ट व नोट्स (Online Test & Quiz)</option>
                    <option value="agro_store">सीड, खाद व एग्रो स्टोर (Agro Store)</option>
                    <option value="drift_racer">स्ट्रीट ड्रिफ्ट रेसर (Street Drift Racer 2D)</option>
                    <option value="tour_travel">टूर व ट्रैवल पैकेज (Tour & Travel Calculator)</option>
                    <option value="color_blast">कलर ब्लास्ट पज़ल (Color Blast Arcade)</option>
                    <option value="turbo_tap">टर्बो टैप आर्केड (Turbo Tap Reflex)</option>
                    <option value="clinic_token">क्लीनिक व टोकन सिस्टम (Clinic OPD Token)</option>
                    <option value="school_portal">स्मार्ट स्कूल व एडमिशन पोर्टल (School Portal)</option>
                    <option value="rider_parcel">फ़ास्ट पार्सल व राइडर ट्रैकर (Rider Parcel)</option>
                    <option value="brand_website">रॉयल बिज़नेस वेबसाइट (Brand Website Showcase)</option>
                    <option value="dairy_ledger">डेयरी व दूध हिसाब रजिस्टर (Dairy Milk Ledger)</option>
                    <option value="bus_tracker">स्लीपर बस व सीट बुकिंग (Bus Sleeper Tracker)</option>
                    <option value="grocery_app">स्मार्ट ग्रॉसरी व किराना स्टोर (Grocery App)</option>
                    <option value="royal_ludo">रॉयल लूडो चैंपियन (Royal Ludo Board)</option>
                    <option value="stylish_text">स्टाइलिश टेक्स्ट फॉन्ट (Stylish Text Unicode)</option>
                    <option value="keyboard_theme">कस्टम कीबोर्ड थीम (Custom Keyboard Theme)</option>
                    <option value="shop_simulator">शॉप व बिज़नेस सिम्युलेटर (Shop Simulator)</option>
                    <option value="car_driving">कार ड्राइविंग हाईवे सिम्युलेटर (Car Driving)</option>
                    <option value="box_stacker">गत्ता बॉक्स स्टेकर (Box Stacker Physics)</option>
                    <option value="curtain_visualizer">कर्टेन प्लीट विजुअलाइज़र (Curtain Visualizer)</option>
                    <option value="billing_blitz">बिलिंग ब्लिट्ज मैथ (Billing Blitz Game)</option>
                    <option value="memory_matrix">मेमोरी कार्ड चैलेंज (Memory Matrix Grid)</option>
                    <option value="custom">कस्टम प्रोटोटाइप सिमुलेटर</option>
                  </select>
                </div>
              </div>

              {/* Price / Rate & Pricing Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    Price / Rate Amount *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹19/mo, ₹29/mo, ₹25,000, Free / Bundled"
                    value={formPriceRate}
                    onChange={(e) => setFormPriceRate(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono font-bold bg-slate-950 border border-slate-800 rounded-lg text-amber-400 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    Billing Structure
                  </label>
                  <select
                    value={formPricingType}
                    onChange={(e) => setFormPricingType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Subscription">Monthly Subscription (/mo)</option>
                    <option value="One-Time">One-Time License</option>
                    <option value="Per-Order">Per-Order / Usage</option>
                    <option value="Free">Free / Bundled in Studio</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Explain what this app or module provides..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Features List Editor */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span>App Features Checklist ({formFeatures.length})</span>
                  <span className="text-[11px] text-slate-500 font-normal">Add or remove bullet points</span>
                </div>

                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {formFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 text-slate-300"
                    >
                      <span className="truncate flex-1 pr-2">
                        • {feat}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeatureItem(idx)}
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                        title="Remove feature"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add new feature input */}
                <div className="flex gap-1.5 pt-1">
                  <input
                    type="text"
                    placeholder="Add new feature bullet..."
                    value={newFeatureInput}
                    onChange={(e) => setNewFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddFeatureItem();
                      }
                    }}
                    className="flex-1 px-2.5 py-1 text-xs bg-slate-900 border border-slate-800 text-white rounded focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeatureItem}
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Visibility Status</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="radio"
                      name="app_status"
                      checked={formStatus === 'active'}
                      onChange={() => setFormStatus('active')}
                      className="accent-amber-400"
                    />
                    Active (Visible on public studio & pricing showcase)
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="radio"
                      name="app_status"
                      checked={formStatus === 'draft'}
                      onChange={() => setFormStatus('draft')}
                      className="accent-amber-400"
                    />
                    Draft (Admin console only)
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg cursor-pointer"
                >
                  {editingApp ? 'Save App Changes' : 'Create App'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Live Demo Modal */}
      {selectedDemoApp && (
        <LiveDemoModal
          demo={selectedDemoApp}
          onClose={() => setSelectedDemoApp(null)}
        />
      )}
    </div>
  );
};
