import React, { useState } from 'react';
import { Sun, Moon, Sliders, Scissors, Check, Sparkles } from 'lucide-react';

interface FabricOption {
  id: string;
  name: string;
  colorHex: string;
  gradient: string;
  texturePattern: string;
  ratePerMeter: number;
}

const FABRICS: FabricOption[] = [
  {
    id: 'velvet-emerald',
    name: 'Royal Velvet (Emerald Green)',
    colorHex: '#064e3b',
    gradient: 'from-emerald-950 via-emerald-800 to-emerald-950',
    texturePattern: 'opacity-90 shadow-2xl',
    ratePerMeter: 680,
  },
  {
    id: 'linen-champagne',
    name: 'Sheer Italian Linen (Champagne)',
    colorHex: '#d97706',
    gradient: 'from-amber-100 via-amber-50 to-amber-200',
    texturePattern: 'opacity-75 shadow-md',
    ratePerMeter: 420,
  },
  {
    id: 'blackout-slate',
    name: '100% Thermal Blackout (Slate Charcoal)',
    colorHex: '#1e293b',
    gradient: 'from-slate-900 via-slate-800 to-slate-950',
    texturePattern: 'opacity-95 shadow-2xl',
    ratePerMeter: 550,
  },
  {
    id: 'jacquard-gold',
    name: 'Jacquard Brocade (Antique Gold)',
    colorHex: '#b45309',
    gradient: 'from-amber-700 via-yellow-600 to-amber-800',
    texturePattern: 'opacity-90 shadow-xl',
    ratePerMeter: 790,
  },
];

const PLEAT_STYLES = [
  { id: 'pinch', name: 'Triple Pinch Pleat', fullness: 2.8, stitchingRate: 240 },
  { id: 'eyelet', name: 'Modern Eyelet Rings', fullness: 2.2, stitchingRate: 190 },
  { id: 'wave', name: 'American Ripple Wave', fullness: 2.5, stitchingRate: 220 },
  { id: 'box', name: 'Tailored Box Pleat', fullness: 2.6, stitchingRate: 230 },
];

const ROD_FINISHES = [
  { id: 'brass', name: 'Antique Gold Brass Rod', color: '#b45309', ringColor: '#d97706' },
  { id: 'black', name: 'Matte Black Wrought Iron', color: '#09090b', ringColor: '#27272a' },
  { id: 'steel', name: 'Polished Stainless Steel', color: '#94a3b8', ringColor: '#cbd5e1' },
  { id: 'track', name: 'Motorized Concealed Channel', color: '#475569', ringColor: '#64748b' },
];

export const CurtainVisualizer: React.FC = () => {
  const [selectedFabric, setSelectedFabric] = useState(FABRICS[0]);
  const [selectedPleat, setSelectedPleat] = useState(PLEAT_STYLES[0]);
  const [selectedRod, setSelectedRod] = useState(ROD_FINISHES[0]);
  const [drawProgress, setDrawProgress] = useState(65); // 0 = fully open, 100 = fully closed
  const [isNight, setIsNight] = useState(false);
  const [windowWidthFt, setWindowWidthFt] = useState(8);
  const [windowHeightFt, setWindowHeightFt] = useState(9);

  // Calculations
  const curtainWidthFeet = windowWidthFt * selectedPleat.fullness;
  const fabricMetersNeeded = Math.ceil((curtainWidthFeet * (windowHeightFt + 1.5)) / 10.76);
  const fabricCost = fabricMetersNeeded * selectedFabric.ratePerMeter;
  const panelsEstimated = Math.ceil(windowWidthFt / 2.5) * 2;
  const stitchingCost = panelsEstimated * selectedPleat.stitchingRate;
  const rodCost = windowWidthFt * 280;
  const estimatedTotal = fabricCost + stitchingCost + rodCost;

  // Visual width for left and right curtain panels
  // when drawProgress is 100, each curtain covers 50%
  // when drawProgress is 0, each curtain covers ~15% (bunched up at sides)
  const panelWidthPercent = 14 + (drawProgress / 100) * 36;

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-950/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="text-lg font-bold text-white">
              Curtain & Drapery Pleat Studio
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time interactive luxury window visualizer for bungalows, kothis, and residences.
          </p>
        </div>

        <button
          onClick={() => setIsNight(!isNight)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 shadow-xs cursor-pointer transition"
        >
          {isNight ? (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-400" />
              <span>Evening Bungalow View</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Daylight Garden View</span>
            </>
          )}
        </button>
      </div>

      {/* Main Interactive Stage */}
      <div className="p-4 sm:p-6 bg-slate-950 flex justify-center">
        {/* Wall & Room Mockup */}
        <div
          className={`relative w-full max-w-2xl h-[340px] sm:h-[400px] rounded-xl overflow-hidden border border-slate-300 shadow-inner flex flex-col justify-end transition-colors duration-500 ${
            isNight ? 'bg-slate-800' : 'bg-stone-200'
          }`}
        >
          {/* Room Baseboard & Floor */}
          <div className="absolute bottom-0 inset-x-0 h-10 bg-amber-950/80 border-t border-amber-900 shadow"></div>
          <div className="absolute bottom-0 inset-x-0 h-4 bg-amber-900/60"></div>

          {/* Window Frame in Center */}
          <div className="absolute inset-x-12 sm:inset-x-20 top-10 bottom-12 rounded-lg border-8 border-stone-100 bg-white shadow-2xl overflow-hidden flex flex-col">
            {/* Outside Landscape */}
            <div
              className={`flex-1 relative overflow-hidden transition-all duration-700 ${
                isNight
                  ? 'bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-900'
                  : 'bg-gradient-to-b from-sky-300 via-sky-100 to-amber-100'
              }`}
            >
              {/* Sun or Moon */}
              <div
                className={`absolute top-4 right-8 w-12 h-12 rounded-full transition-all duration-500 ${
                  isNight
                    ? 'bg-amber-100 shadow-[0_0_20px_rgba(254,240,138,0.5)]'
                    : 'bg-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.8)]'
                }`}
              />
              {/* Garden Trees/Sill Silhouettes */}
              <div className="absolute -bottom-6 inset-x-0 flex justify-around opacity-60">
                <div className="w-24 h-24 rounded-full bg-emerald-700/60 blur-xs"></div>
                <div className="w-32 h-28 rounded-full bg-emerald-800/70 blur-xs"></div>
                <div className="w-28 h-24 rounded-full bg-emerald-600/60 blur-xs"></div>
              </div>
            </div>

            {/* Window Pane Muntin Bars */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none border border-stone-300">
              <div className="border-r border-b border-stone-200/90"></div>
              <div className="border-b border-stone-200/90"></div>
              <div className="border-r border-stone-200/90"></div>
              <div></div>
            </div>
          </div>

          {/* Curtain Rod Top */}
          <div className="absolute inset-x-8 sm:inset-x-14 top-7 z-20">
            {/* Finials at ends */}
            <div
              className="absolute -left-3 top-0.5 w-4 h-4 rounded-full shadow"
              style={{ backgroundColor: selectedRod.color }}
            />
            <div
              className="absolute -right-3 top-0.5 w-4 h-4 rounded-full shadow"
              style={{ backgroundColor: selectedRod.color }}
            />
            {/* Rod bar */}
            <div
              className="h-2 rounded-full shadow-md"
              style={{ backgroundColor: selectedRod.color }}
            />
          </div>

          {/* Left Curtain Drape */}
          <div
            className={`absolute left-9 sm:left-16 top-9 bottom-11 z-10 transition-all duration-200 flex overflow-hidden rounded-bl-sm shadow-2xl bg-gradient-to-r ${selectedFabric.gradient}`}
            style={{
              width: `${panelWidthPercent}%`,
              boxShadow: '4px 8px 24px rgba(0,0,0,0.3)',
            }}
          >
            {/* Realistic vertical pleat ripples */}
            <div className="w-full h-full flex opacity-90">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-full border-r border-black/20 bg-gradient-to-r from-white/10 to-black/20"
                />
              ))}
            </div>
            {/* Pleat Header Tape visual at top */}
            <div className="absolute top-0 inset-x-0 h-4 bg-black/25 border-b border-white/20"></div>
          </div>

          {/* Right Curtain Drape */}
          <div
            className={`absolute right-9 sm:right-16 top-9 bottom-11 z-10 transition-all duration-200 flex overflow-hidden rounded-br-sm shadow-2xl bg-gradient-to-l ${selectedFabric.gradient}`}
            style={{
              width: `${panelWidthPercent}%`,
              boxShadow: '-4px 8px 24px rgba(0,0,0,0.3)',
            }}
          >
            {/* Realistic vertical pleat ripples */}
            <div className="w-full h-full flex opacity-90">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-full border-l border-black/20 bg-gradient-to-l from-white/10 to-black/20"
                />
              ))}
            </div>
            {/* Pleat Header Tape visual at top */}
            <div className="absolute top-0 inset-x-0 h-4 bg-black/25 border-b border-white/20"></div>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Slider */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Draw Slider */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-amber-600" /> Draw Curtains
            </span>
            <span className="font-mono text-slate-900">
              {drawProgress === 0
                ? 'Fully Open (Bunched)'
                : drawProgress === 100
                  ? 'Fully Closed (Privacy)'
                  : `${drawProgress}% Drawn`}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={drawProgress}
            onChange={(e) => setDrawProgress(Number(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[11px] text-slate-600 mt-1">
            <span>Open (Maximum Light)</span>
            <span>Half Drawn</span>
            <span>Closed (Full Shading)</span>
          </div>
        </div>

        {/* 3-Column Configuration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Column 1: Fabric Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              1. Fabric Material
            </label>
            <div className="space-y-1.5">
              {FABRICS.map((fabric) => (
                <button
                  key={fabric.id}
                  onClick={() => setSelectedFabric(fabric)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left text-xs transition cursor-pointer ${
                    selectedFabric.id === fabric.id
                      ? 'border-amber-400 bg-amber-500/15 text-white font-semibold ring-1 ring-amber-400'
                      : 'border-slate-800 hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: fabric.colorHex }}
                    />
                    <span className="truncate">{fabric.name}</span>
                  </div>
                  <span className="font-mono text-amber-400 shrink-0">₹{fabric.ratePerMeter}/m</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Pleat Style */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              2. Tailoring Pleat Style
            </label>
            <div className="space-y-1.5">
              {PLEAT_STYLES.map((pleat) => (
                <button
                  key={pleat.id}
                  onClick={() => setSelectedPleat(pleat)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left text-xs transition cursor-pointer ${
                    selectedPleat.id === pleat.id
                      ? 'border-amber-400 bg-amber-500/15 text-white font-semibold ring-1 ring-amber-400'
                      : 'border-slate-800 hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {selectedPleat.id === pleat.id ? (
                      <Check className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Scissors className="w-3.5 h-3.5 text-slate-500" />
                    )}
                    <span>{pleat.name}</span>
                  </div>
                  <span className="font-mono text-slate-400">₹{pleat.stitchingRate}/p</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Rod & Sizing */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              3. Window Dimensions (Ft)
            </label>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div>
                <span className="text-[11px] text-slate-400">Width (Feet)</span>
                <input
                  type="number"
                  min="4"
                  max="24"
                  value={windowWidthFt}
                  onChange={(e) => setWindowWidthFt(Math.max(4, Number(e.target.value)))}
                  className="w-full mt-0.5 px-2.5 py-1.5 text-xs font-mono border border-slate-800 rounded-lg bg-slate-950 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-400">Height (Feet)</span>
                <input
                  type="number"
                  min="5"
                  max="18"
                  value={windowHeightFt}
                  onChange={(e) => setWindowHeightFt(Math.max(5, Number(e.target.value)))}
                  className="w-full mt-0.5 px-2.5 py-1.5 text-xs font-mono border border-slate-800 rounded-lg bg-slate-950 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mt-3">
              Rod / Track Finish
            </label>
            <select
              value={selectedRod.id}
              onChange={(e) => {
                const found = ROD_FINISHES.find((r) => r.id === e.target.value);
                if (found) setSelectedRod(found);
              }}
              className="w-full px-2.5 py-2 text-xs border border-slate-800 rounded-lg bg-slate-950 text-white focus:outline-none focus:border-amber-400"
            >
              {ROD_FINISHES.map((rod) => (
                <option key={rod.id} value={rod.id}>
                  {rod.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Estimation Slip */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-amber-300 font-semibold">
              Live Tailoring & Fabric Requirement Slip
            </div>
            <div className="text-xs text-slate-400">
              Window: {windowWidthFt}ft × {windowHeightFt}ft • Fullness: {selectedPleat.fullness}x • Fabric: ~{fabricMetersNeeded} meters • Panels: {panelsEstimated}
            </div>
          </div>

          <div className="text-right">
            <div className="text-[11px] text-slate-400 uppercase font-medium">Estimated Kothi Cost</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-400">
              ₹{estimatedTotal.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
