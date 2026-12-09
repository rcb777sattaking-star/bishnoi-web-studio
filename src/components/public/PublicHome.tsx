import React, { useState } from 'react';
import {
  BoxProduct,
  ColorTheme,
  CurtainOrder,
  GameDemoItem,
  GattaOrder,
  StudioApp,
  Worker,
} from '../../types';
import { LiveDemoModal } from '../demos/LiveDemoModal';
import { CurtainVisualizer } from '../demos/CurtainVisualizer';
import { GattaFactoryManager } from '../boxes/GattaFactoryManager';
import {
  Phone,
  MessageSquare,
  Lock,
  Gamepad2,
  Scissors,
  Package,
  Sparkles,
  Search,
  CheckCircle2,
  ShieldCheck,
  Send,
  MapPin,
  Home,
  AppWindow,
  Type,
  Keyboard,
  Store,
  Car,
  Check,
  Play,
  Globe,
  Grid,
  Zap,
} from 'lucide-react';

interface PublicHomeProps {
  apps: StudioApp[];
  games: GameDemoItem[];
  workers: Worker[];
  curtains: CurtainOrder[];
  boxes: BoxProduct[];
  gattaOrders: GattaOrder[];
  onOpenAdminLogin: () => void;
  isAdminLoggedIn: boolean;
  onGoToAdminDashboard: () => void;
}

export const PublicHome: React.FC<PublicHomeProps> = ({
  apps,
  games,
  curtains,
  boxes,
  gattaOrders,
  onOpenAdminLogin,
  isAdminLoggedIn,
  onGoToAdminDashboard,
}) => {
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'apps' | 'games' | 'websites'>('all');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [showStatusCheck, setShowStatusCheck] = useState(false);
  const [kothiSearch, setKothiSearch] = useState('');
  const [activeDemoModal, setActiveDemoModal] = useState<GameDemoItem | StudioApp | null>(null);

  // Contact form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryService, setInquiryService] = useState('Curtain Fitting (Kothi)');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Namaste Bishnoi App Studio!
Name: ${inquiryName}
Phone: ${inquiryPhone}
Service: ${inquiryService}
Message: ${inquiryMessage || 'I would like to inquire about your services.'}`;
    window.open(`https://wa.me/919034742555?text=${encodeURIComponent(text)}`, '_blank');
    setInquirySubmitted(true);
    setTimeout(() => setInquirySubmitted(false), 5000);
  };

  const getThemeClasses = (theme?: ColorTheme) => {
    switch (theme) {
      case 'crimson':
        return {
          card: 'border-t-4 border-t-rose-500 shadow-[0_-4px_24px_rgba(244,63,94,0.22)] hover:shadow-[0_-4px_32px_rgba(244,63,94,0.38)]',
          badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
          btn: 'bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white shadow-rose-600/30',
          accent: 'text-rose-400',
        };
      case 'emerald':
        return {
          card: 'border-t-4 border-t-emerald-400 shadow-[0_-4px_24px_rgba(52,211,153,0.22)] hover:shadow-[0_-4px_32px_rgba(52,211,153,0.38)]',
          badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
          btn: 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-600/30',
          accent: 'text-emerald-400',
        };
      case 'indigo':
        return {
          card: 'border-t-4 border-t-indigo-400 shadow-[0_-4px_24px_rgba(129,140,248,0.22)] hover:shadow-[0_-4px_32px_rgba(129,140,248,0.38)]',
          badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
          btn: 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-indigo-600/30',
          accent: 'text-indigo-400',
        };
      case 'pink':
        return {
          card: 'border-t-4 border-t-pink-500 shadow-[0_-4px_24px_rgba(236,72,153,0.22)] hover:shadow-[0_-4px_32px_rgba(236,72,153,0.38)]',
          badge: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
          btn: 'bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 text-white shadow-pink-600/30',
          accent: 'text-pink-400',
        };
      case 'cyan':
        return {
          card: 'border-t-4 border-t-cyan-400 shadow-[0_-4px_24px_rgba(34,211,238,0.22)] hover:shadow-[0_-4px_32px_rgba(34,211,238,0.38)]',
          badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
          btn: 'bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-slate-950 shadow-cyan-500/30',
          accent: 'text-cyan-400',
        };
      case 'violet':
        return {
          card: 'border-t-4 border-t-violet-400 shadow-[0_-4px_24px_rgba(167,139,250,0.22)] hover:shadow-[0_-4px_32px_rgba(167,139,250,0.38)]',
          badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
          btn: 'bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-500 hover:to-purple-400 text-white shadow-violet-600/30',
          accent: 'text-violet-400',
        };
      case 'amber':
        return {
          card: 'border-t-4 border-t-amber-500 shadow-[0_-4px_24px_rgba(245,158,11,0.22)] hover:shadow-[0_-4px_32px_rgba(245,158,11,0.38)]',
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          btn: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/30',
          accent: 'text-amber-400',
        };
      case 'gold':
      default:
        return {
          card: 'border-t-4 border-t-amber-400 shadow-[0_-4px_24px_rgba(251,191,36,0.22)] hover:shadow-[0_-4px_32px_rgba(251,191,36,0.38)]',
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          btn: 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-amber-400/30',
          accent: 'text-amber-400',
        };
    }
  };

  const getAppIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('curtain') || lower.includes('tailor') || lower.includes('पर्दा')) return <Scissors className="w-5 h-5 text-amber-400" />;
    if (lower.includes('box') || lower.includes('gatta') || lower.includes('गत्ता')) return <Package className="w-5 h-5 text-amber-400" />;
    if (lower.includes('font') || lower.includes('text') || lower.includes('स्टाइलिश')) return <Type className="w-5 h-5 text-pink-400" />;
    if (lower.includes('keyboard') || lower.includes('कीबोर्ड')) return <Keyboard className="w-5 h-5 text-indigo-400" />;
    if (lower.includes('shop') || lower.includes('store') || lower.includes('किराना') || lower.includes('ग्रॉसरी') || lower.includes('एग्रो')) return <Store className="w-5 h-5 text-emerald-400" />;
    if (lower.includes('car') || lower.includes('driving') || lower.includes('रेसर') || lower.includes('ड्रिफ्ट')) return <Car className="w-5 h-5 text-rose-400" />;
    if (lower.includes('game') || lower.includes('लूडो') || lower.includes('पज़ल') || lower.includes('टैप') || lower.includes('ब्लास्ट')) return <Gamepad2 className="w-5 h-5 text-violet-400" />;
    if (lower.includes('web') || lower.includes('वेबसाइट') || lower.includes('पोर्टल') || lower.includes('टूर')) return <Globe className="w-5 h-5 text-cyan-400" />;
    return <AppWindow className="w-5 h-5 text-amber-400" />;
  };

  // Filter Catalog
  const filteredApps = apps.filter((app) => {
    // Category tabs
    if (catalogFilter === 'apps') {
      const isGame = app.category === 'Simulation & Game' ||
        (app.appType && (app.appType.includes('Game') || app.appType.includes('Arcade') || app.appType.includes('Racing')));
      const isWebsite = app.appType && (app.appType.includes('Web') || app.appType.includes('Website')) && !app.appType.includes('App +');
      if (isGame || isWebsite) return false;
    } else if (catalogFilter === 'games') {
      const isGame = app.category === 'Simulation & Game' ||
        (app.appType && (app.appType.includes('Game') || app.appType.includes('Arcade') || app.appType.includes('Racing') || app.appType.includes('Simulator')));
      if (!isGame) return false;
    } else if (catalogFilter === 'websites') {
      const isWebsite = (app.appType && (app.appType.includes('Web') || app.appType.includes('Website') || app.appType.includes('Portal'))) ||
        app.name.includes('वेबसाइट') || app.name.includes('पोर्टल');
      if (!isWebsite) return false;
    }

    // Search query
    if (catalogSearch.trim()) {
      const q = catalogSearch.toLowerCase();
      const matchName = app.name.toLowerCase().includes(q);
      const matchNameEn = app.nameEn ? app.nameEn.toLowerCase().includes(q) : false;
      const matchDesc = app.description.toLowerCase().includes(q);
      const matchFeat = app.features.some((f) => f.toLowerCase().includes(q));
      if (!matchName && !matchNameEn && !matchDesc && !matchFeat) return false;
    }
    return true;
  });

  // Client Kothi search
  const searchedOrders = curtains.filter((c) => {
    if (!kothiSearch.trim()) return true;
    const term = kothiSearch.toLowerCase();
    return (
      c.clientName.toLowerCase().includes(term) ||
      c.locationName.toLowerCase().includes(term) ||
      c.phone.includes(term) ||
      c.cityVillage.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#070b14] flex flex-col font-sans text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* 1. TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 bg-[#0a0f1d]/90 backdrop-blur-md text-white shadow-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Wordmark */}
          <a
            href="/"
            className="flex items-center gap-3 text-base sm:text-lg font-black tracking-tight text-white whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-black flex items-center justify-center text-base shadow-lg shadow-amber-500/30 group-hover:scale-105 transition-transform">
              B
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-white">
                  Bishnoi App Studio
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 hidden sm:inline">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-normal">वेब, ऐप्स व बिज़नेस स्टूडियो</p>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-semibold text-slate-300">
            <a href="#hero" className="hover:text-amber-400 transition-colors">
              होम (Home)
            </a>
            <a href="#catalog-section" className="hover:text-amber-400 transition-colors text-amber-300">
              ऐप्स व गेम्स (Catalog)
            </a>
            <a href="#curtain-section" className="hover:text-amber-400 transition-colors">
              पर्दा फिटिंग (Curtains)
            </a>
            <a href="#gatta-section" className="hover:text-amber-400 transition-colors">
              गत्ता फैक्ट्री (Boxes)
            </a>
            <a href="#services-section" className="hover:text-amber-400 transition-colors">
              डिजिटल सर्विसेज
            </a>
            <a href="#contact-section" className="hover:text-amber-400 transition-colors">
              संपर्क
            </a>
          </nav>

          {/* Zone 3: Primary Action: Working Admin Panel Button */}
          <div className="flex items-center gap-2 shrink-0">
            {isAdminLoggedIn ? (
              <button
                onClick={onGoToAdminDashboard}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition shadow-lg shadow-amber-500/20 cursor-pointer active:scale-95"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-700 hover:border-amber-400 text-xs font-bold transition shadow-md cursor-pointer active:scale-95"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Panel</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-12">
        {/* 2. HERO SECTION */}
        <section
          id="hero"
          className="relative rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-[#0b101e] border border-slate-800 p-6 sm:p-10 shadow-2xl overflow-hidden"
        >
          {/* Subtle background glow circles */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                BISHNOI WEB DESIGN & APP STUDIO
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-400">हरियाणा, पंजाब व राजस्थान हब</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              व्यवसाय, दुकान, स्कूल व इंडस्ट्री के लिए{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-cyan-300">
                डिजिटल ऐप व वेब समाधान
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              आसान, तेज़ और मोबाइल-फ्रेंडली ऐप्स, 2D गेम्स, कोठी व विलेज पर्दा फिटिंग मैनेजमेंट (Curtain Work), गत्ता फैक्ट्री कोरुगेटेड बॉक्स ऑर्डर सिस्टम, और 1-क्लिक लाइव इंटरएक्टिव प्रोटोटाइप्स।
            </p>

            {/* Quick Contact Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#catalog-section"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-amber-500/25 transition active:scale-95 cursor-pointer"
              >
                <Grid className="w-4 h-4" />
                <span>कैटलॉग देखें (21+ उत्पाद)</span>
              </a>

              <a
                href="https://wa.me/919034742555?text=Namaste%20Bishnoi%20App%20Studio%2C%20mujhe%20services%20ke%20baare%20mein%20jaankari%20chahiye."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-emerald-600/25 transition active:scale-95 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp पर चैट करें</span>
              </a>

              <a
                href="tel:+919034742555"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold rounded-xl border border-slate-700 hover:border-amber-400 transition active:scale-95 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+91 90347-42555</span>
              </a>

              <button
                onClick={() => setShowStatusCheck(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs rounded-xl border border-slate-700 transition cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>पेज स्टेटस</span>
              </button>
            </div>

            {/* Status Check Result Banner */}
            {showStatusCheck && (
              <div className="mt-3 p-3.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-xs font-semibold text-cyan-300 flex items-center justify-between animate-fadeIn">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    बढ़िया! यह अपडेटेड वेबसाइट व ऐप स्टूडियो पेज बिल्कुल सही चल रहा है। (Bishnoi App Studio v3.0 Live • 21+ Apps, Games & Websites Saved)
                  </span>
                </div>
                <button
                  onClick={() => setShowStatusCheck(false)}
                  className="text-cyan-400 hover:text-white text-xs cursor-pointer font-bold ml-2"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. CATALOG & FILTER BAR (18+ ITEMS: ऐप्स, गेम्स, वेबसाइट) */}
        <section id="catalog-section" className="space-y-6 pt-2">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> सम्पूर्ण ऐप, गेम व वेबसाइट संग्रह
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                स्टूडियो प्रोडक्ट्स व लाइव डेमो रनर
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                सभी ऐप्स, 2D गेम्स और वेबसाइट्स के लिए 'डेमो खोलें' (Live Demo) पर क्लिक करके तुरंत टेस्ट करें। सभी डेटा आपके ब्राउज़र में सुरक्षित रहता है।
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono">
                {filteredApps.length} / {apps.length} उत्पाद उपलब्ध
              </span>
            </div>
          </div>

          {/* Interactive Filter Bar & Live Search */}
          <div className="bg-slate-900 border border-slate-800 p-3 sm:p-4 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-lg">
            {/* 4 Tabs: सभी, ऐप्स, गेम्स, वेबसाइट */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
              <button
                onClick={() => setCatalogFilter('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  catalogFilter === 'all'
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                सभी (All) ({apps.length})
              </button>
              <button
                onClick={() => setCatalogFilter('apps')}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  catalogFilter === 'apps'
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                ऐप्स (Apps)
              </button>
              <button
                onClick={() => setCatalogFilter('games')}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  catalogFilter === 'games'
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                गेम्स (Games)
              </button>
              <button
                onClick={() => setCatalogFilter('websites')}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  catalogFilter === 'websites'
                    ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                वेबसाइट (Websites)
              </button>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="नाम, प्रकार या फीचर से खोजें..."
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 shadow-inner"
              />
            </div>
          </div>

          {/* Catalog Cards Grid (Vibrant Glowing Multi-Accent Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredApps.map((app) => {
              const theme = getThemeClasses(app.colorTheme);
              return (
                <div
                  key={app.id}
                  className={`bg-slate-900/90 rounded-2xl border border-slate-800 p-5 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${theme.card}`}
                >
                  <div>
                    {/* Header: Icon, Badges & Rate */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          {getAppIcon(app.name)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {app.category}
                            </span>
                            {app.appType && (
                              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${theme.badge}`}>
                                {app.appType}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors mt-0.5 leading-snug">
                            {app.name}
                          </h3>
                          {app.nameEn && (
                            <p className="text-[11px] text-slate-400 font-medium">{app.nameEn}</p>
                          )}
                        </div>
                      </div>

                      {/* Price / Rate Badge */}
                      <span className="text-xs font-black font-mono px-2.5 py-1 rounded-lg bg-slate-950 text-amber-400 border border-amber-400/40 shrink-0 shadow-inner">
                        {app.priceRate}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed mb-3 line-clamp-2">
                      {app.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-1.5 pt-2.5 border-t border-slate-800/80 mb-4">
                      <span className="text-[11px] font-bold text-slate-400 block">
                        प्रमुख विशेषताएँ (Features):
                      </span>
                      <ul className="space-y-1">
                        {app.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                            <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.accent}`} />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions: Demo Button & WhatsApp */}
                  <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => setActiveDemoModal(app)}
                      className={`flex-1 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${theme.btn}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>डेमो खोलें (Live Demo)</span>
                    </button>

                    <a
                      href={`https://wa.me/919034742555?text=${encodeURIComponent(
                        `नमस्ते, मुझे "${app.name}" (${app.priceRate}) के बारे में जानकारी चाहिए।`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition flex items-center justify-center gap-1"
                    >
                      <span>पूछताछ</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredApps.length === 0 && (
            <div className="text-center py-12 bg-slate-900 rounded-2xl border border-dashed border-slate-800 p-8">
              <Search className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-slate-300">कोई ऐप या गेम नहीं मिला</h4>
              <p className="text-xs text-slate-500 mt-1">
                कृपया फिल्टर बदलकर देखें या दूसरा कीवर्ड टाइप करें।
              </p>
            </div>
          )}
        </section>

        {/* 4. CURTAIN & TAILORING WORK MANAGER */}
        <section id="curtain-section" className="space-y-6 pt-4">
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase text-amber-400">
                कस्टम टेलरिंग व पर्दा इंस्टालेशन
              </span>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                Curtain & Tailoring Work Manager (कोठी व गांव ट्रैकर)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                हिसार, सिरसा, फतेहाबाद, अबोहर व आसपास के गांवों की कोठियों के लिए पर्दा फिटिंग, फैब्रिक, रोड/ट्रैक व कारीगर आवंटन।
              </p>
            </div>

            {/* Client Kothi Search Bar */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="ग्राहक नाम, कोठी या फोन नंबर से खोजें..."
                value={kothiSearch}
                onChange={(e) => setKothiSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Interactive Curtain Visualizer Preview */}
          <div className="mb-6">
            <CurtainVisualizer />
          </div>

          {/* Live Kothi Order Tracker Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Home className="w-4 h-4 text-amber-400" />
              लाइव कोठी इंस्टालेशन स्टेटस बोर्ड ({searchedOrders.length} स्थान)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {searchedOrders.slice(0, 4).map((order) => (
                <div
                  key={order.id}
                  className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2.5 hover:border-amber-500/40 transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-amber-400">
                          {order.propertyType}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="text-xs text-slate-400">{order.cityVillage}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-0.5">
                        {order.clientName}
                      </h4>
                    </div>

                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        order.status === 'Completed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : order.status === 'In Progress'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="truncate">{order.locationName}</span>
                  </div>

                  <div className="p-2.5 bg-slate-950 rounded-lg text-xs text-slate-300 space-y-1 border border-slate-800/80">
                    <div className="flex justify-between">
                      <span className="text-slate-400">फैब्रिक:</span>
                      <strong className="text-white truncate max-w-[200px]">{order.fabricType}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">ट्रैक सिस्टम:</span>
                      <span className="text-slate-200">{order.trackType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">आवंटित कारीगर:</span>
                      <span className="text-amber-400">{order.assignedTailor}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-slate-400 font-mono">
                      टारगेट: {order.targetDeliveryDate || 'Scheduled'}
                    </span>
                    <span className="font-mono font-bold text-amber-400">
                      बकाया राशि: {order.balanceDue === 0 ? '✓ पूर्ण भुगतान' : `₹${order.balanceDue.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CORRUGATED BOX & BUNDLE ORDER SYSTEM */}
        <section id="gatta-section" className="space-y-6 pt-4">
          <div className="border-t border-slate-800 pt-8">
            <span className="text-xs font-bold uppercase text-amber-400">
              कोरुगेटेड पैकेजिंग व बॉक्स निर्माण
            </span>
            <h2 className="text-2xl font-bold text-white mt-0.5">
              Corrugated Box & Bundle Order System (गत्ता फैक्ट्री)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              3-प्लाई, 5-प्लाई, 7-प्लाई कार्टन, ई-कॉमर्स बॉक्स, बेकरी डिब्बे, किन्नू फ्रूट बॉक्स व इंडस्ट्रियल रोल्स के लिए लाइव बंडल व प्राइस कैलकुलेटर।
            </p>
          </div>

          <GattaFactoryManager
            products={boxes}
            orders={gattaOrders}
            onUpdateProducts={() => {}}
            onUpdateOrders={() => {}}
            isAdmin={false}
          />
        </section>

        {/* 6. ORIGINAL DIGITAL SERVICES */}
        <section id="services-section" className="space-y-6 pt-4">
          <div className="border-t border-slate-800 pt-8">
            <span className="text-xs font-bold uppercase text-amber-400">
              Bishnoi Web Design
            </span>
            <h2 className="text-2xl font-bold text-white mt-0.5">हमारी मुख्य डिजिटल व वेब सर्विसेज</h2>
            <p className="text-xs text-slate-400 mt-1">
              आसान, तेज़ और मोबाइल-फ्रेंडली वेबसाइट व वेब पेज डिज़ाइन सेवाएँ।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-amber-500/50 transition">
              <h3 className="font-bold text-base text-white mb-1.5">बिजनेस वेबसाइट</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                दुकान, कृषि, रिटेल और लोकल बिज़नेस के लिए साफ़ और तेज़ वेबसाइट पेज।
              </p>
              <a
                href="https://wa.me/919034742555?text=Namaste%2C%20mujhe%20Business%20Website%20ke%20baare%20mein%20baat%20karni%20hai."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                विवरण देखें →
              </a>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-amber-500/50 transition">
              <h3 className="font-bold text-base text-white mb-1.5">स्कूल और संस्थान पोर्टल</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                सूचना, कोर्स, एडमिशन और संपर्क जानकारी के लिए सरल वेब लेआउट।
              </p>
              <a
                href="https://wa.me/919034742555?text=Namaste%2C%20mujhe%20School%2FInstitute%20Page%20ke%20baare%20mein%20baat%20karni%20hai."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                विवरण देखें →
              </a>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-amber-500/50 transition">
              <h3 className="font-bold text-base text-white mb-1.5">डिलीवरी व राइडर पेज</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                ऑर्डर, पूछताछ और WhatsApp लीड के लिए मोबाइल-रेडी पेज डिज़ाइन।
              </p>
              <a
                href="https://wa.me/919034742555?text=Namaste%2C%20mujhe%20Delivery%20Page%20ke%20baare%20mein%20baat%20karni%20hai."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                विवरण देखें →
              </a>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-amber-500/50 transition">
              <h3 className="font-bold text-base text-white mb-1.5">संपर्क और सपोर्ट</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                सीधे WhatsApp लिंक, फ़ोन बटन और पूछताछ विकल्प के साथ तुरंत कनेक्ट करें।
              </p>
              <a
                href="tel:+919034742555"
                className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                कॉल सपोर्ट खोलें →
              </a>
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section
          id="contact-section"
          className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase text-amber-400">Get in Touch</span>
              <h3 className="text-2xl font-bold text-white">तुरंत संपर्क करें</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                अपनी वेबसाइट, कोठी पर्दा फिटिंग (Curtain Work), या गत्ता फैक्ट्री कार्टन ऑर्डर के बारे में बात करने के लिए नीचे दिए गए बटन का उपयोग करें या सीधे WhatsApp पर संदेश भेजें।
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://wa.me/919034742555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp खोलें</span>
                </a>

                <a
                  href="tel:+919034742555"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl border border-slate-700 hover:border-amber-400 transition cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>फ़ोन मिलाएँ: +91 90347-42555</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
                <div>📍 <strong>Workshop & Unit:</strong> Hisar, Haryana • Coverage: Sirsa, Fatehabad, Abohar, Sri Ganganagar</div>
                <div>🕒 <strong>Timings:</strong> 8:00 AM - 8:30 PM (Mon - Sun)</div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-950 p-5 rounded-xl border border-slate-800">
              <h4 className="text-sm font-bold text-white mb-2">
                सीधा संदेश / पूछताछ फॉर्म
              </h4>

              {inquirySubmitted && (
                <div className="mb-3 p-3 bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-300 rounded-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  संदेश WhatsApp (+91 90347-42555) पर तैयार हो गया है!
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-0.5">
                      आपका शुभ नाम
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="उदा. प्रवीण बिश्नोई"
                      className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-0.5">
                      मोबाइल नंबर
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="+91 98XXX-XXXXX"
                      className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-0.5">
                    सर्विस / ऐप चयन
                  </label>
                  <select
                    value={inquiryService}
                    onChange={(e) => setInquiryService(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none focus:border-amber-400"
                  >
                    <option value="Curtain Fitting (Kothi & Bungalows)">
                      Curtain Fitting (Kothi & Bungalows)
                    </option>
                    <option value="Corrugated Box Orders (Gatta Factory)">
                      Corrugated Box Orders (Gatta Factory)
                    </option>
                    <option value="Online Test & Notes App">
                      ऑनलाइन टेस्ट व नोट्स ऐप
                    </option>
                    <option value="Agro Store App">
                      सीड, खाद व एग्रो स्टोर ऐप
                    </option>
                    <option value="Street Drift Racer Game">
                      स्ट्रीट ड्रिफ्ट रेसर गेम
                    </option>
                    <option value="Tour & Travel Package Website">
                      टूर व ट्रैवल पैकेज वेबसाइट
                    </option>
                    <option value="Clinic OPD Token App">
                      क्लीनिक व अपॉइंटमेंट ऐप
                    </option>
                    <option value="School Admission Portal">
                      स्मार्ट स्कूल व एडमिशन पोर्टल
                    </option>
                    <option value="Dairy Milk Ledger App">
                      डेयरी व दूध हिसाब ऐप
                    </option>
                    <option value="Sleeper Bus Booking App">
                      स्लीपर बस व रूट ट्रैकर ऐप
                    </option>
                    <option value="Smart Grocery Kirana App">
                      स्मार्ट ग्रॉसरी व किराना ऐप
                    </option>
                    <option value="Royal Ludo Game">
                      रॉयल लूडो चैंपियन गेम
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-0.5">
                    विवरण / संदेश
                  </label>
                  <textarea
                    rows={2}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="अपनी आवश्यकता या कोठी का स्थान बताएं..."
                    className="w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-lg transition shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> WhatsApp पर भेजें
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-bold text-slate-200">
              Bishnoi App Studio • Bishnoi Web Design
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              संपर्क: +91 90347-42555 • हिसार, सिरसा, फतेहाबाद, अबोहर
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#hero" className="hover:text-amber-400 transition">
              होम
            </a>
            <span>·</span>
            <a href="#catalog-section" className="hover:text-amber-400 transition">
              कैटलॉग
            </a>
            <span>·</span>
            <a href="#curtain-section" className="hover:text-amber-400 transition">
              पर्दा फिटिंग
            </a>
            <span>·</span>
            <a href="#gatta-section" className="hover:text-amber-400 transition">
              गत्ता फैक्ट्री
            </a>
            <span>·</span>
            <button
              onClick={isAdminLoggedIn ? onGoToAdminDashboard : onOpenAdminLogin}
              className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
            >
              Admin Panel
            </button>
          </div>
        </div>
      </footer>

      {/* Live Demo Modal */}
      {activeDemoModal && (
        <LiveDemoModal
          demo={activeDemoModal}
          onClose={() => setActiveDemoModal(null)}
        />
      )}
    </div>
  );
};
