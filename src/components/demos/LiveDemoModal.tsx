import React from 'react';
import { GameDemoItem, GameDemoType, StudioApp } from '../../types';
import { BoxStackerGame } from './BoxStackerGame';
import { CurtainVisualizer } from './CurtainVisualizer';
import { BillingBlitzGame } from './BillingBlitzGame';
import { MemoryMatrixGame } from './MemoryMatrixGame';
import { StylishTextDemo } from './StylishTextDemo';
import { KeyboardThemeDemo } from './KeyboardThemeDemo';
import { ShopSimulatorDemo } from './ShopSimulatorDemo';
import { CarDrivingDemo } from './CarDrivingDemo';
import { OnlineTestDemo } from './OnlineTestDemo';
import { AgroStoreDemo } from './AgroStoreDemo';
import { DriftRacerDemo } from './DriftRacerDemo';
import { TourTravelDemo } from './TourTravelDemo';
import { ColorBlastDemo } from './ColorBlastDemo';
import { TurboTapDemo } from './TurboTapDemo';
import { ClinicTokenDemo } from './ClinicTokenDemo';
import { SchoolPortalDemo } from './SchoolPortalDemo';
import { RiderParcelDemo } from './RiderParcelDemo';
import { BrandWebsiteDemo } from './BrandWebsiteDemo';
import { DairyLedgerDemo } from './DairyLedgerDemo';
import { BusTrackerDemo } from './BusTrackerDemo';
import { GroceryKiranaDemo } from './GroceryKiranaDemo';
import { RoyalLudoDemo } from './RoyalLudoDemo';
import { X, Play, Info } from 'lucide-react';

export interface LiveDemoPayload {
  title: string;
  category: string;
  description: string;
  rules?: string;
  features?: string[];
  priceRate?: string;
  status: 'active' | 'draft';
  demoType: GameDemoType;
  author?: string;
}

interface LiveDemoModalProps {
  demo: GameDemoItem | StudioApp | LiveDemoPayload | null;
  onClose: () => void;
}

export const LiveDemoModal: React.FC<LiveDemoModalProps> = ({ demo, onClose }) => {
  if (!demo) return null;

  const title = 'title' in demo ? demo.title : demo.name;
  const description = demo.description;
  const category = demo.category;
  const status = demo.status;
  const demoType = demo.demoType;
  const author = 'author' in demo ? demo.author : 'Bishnoi App Studio';
  const priceRate = 'priceRate' in demo ? demo.priceRate : undefined;

  const renderGameContent = () => {
    switch (demoType) {
      case 'box_stacker':
        return <BoxStackerGame />;
      case 'curtain_visualizer':
        return <CurtainVisualizer />;
      case 'billing_blitz':
        return <BillingBlitzGame />;
      case 'memory_matrix':
        return <MemoryMatrixGame />;
      case 'stylish_text':
        return <StylishTextDemo />;
      case 'keyboard_theme':
        return <KeyboardThemeDemo />;
      case 'shop_simulator':
        return <ShopSimulatorDemo />;
      case 'car_driving':
        return <CarDrivingDemo />;
      case 'online_test':
        return <OnlineTestDemo />;
      case 'agro_store':
        return <AgroStoreDemo />;
      case 'drift_racer':
        return <DriftRacerDemo />;
      case 'tour_travel':
        return <TourTravelDemo />;
      case 'color_blast':
        return <ColorBlastDemo />;
      case 'turbo_tap':
        return <TurboTapDemo />;
      case 'clinic_token':
        return <ClinicTokenDemo />;
      case 'school_portal':
        return <SchoolPortalDemo />;
      case 'rider_parcel':
        return <RiderParcelDemo />;
      case 'brand_website':
        return <BrandWebsiteDemo />;
      case 'dairy_ledger':
        return <DairyLedgerDemo />;
      case 'bus_tracker':
        return <BusTrackerDemo />;
      case 'grocery_app':
        return <GroceryKiranaDemo />;
      case 'royal_ludo':
        return <RoyalLudoDemo />;
      default:
        return (
          <div className="bg-slate-900 text-white rounded-2xl p-6 max-w-xl mx-auto border border-slate-800 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <Play className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-bold">{title}</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">{description}</p>
            </div>
            {'rules' in demo && demo.rules && (
              <div className="p-4 bg-slate-800/80 rounded-xl text-left border border-slate-700">
                <div className="text-xs font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" /> Demo Rules & Configuration:
                </div>
                <p className="text-xs text-slate-300 whitespace-pre-wrap">{demo.rules}</p>
              </div>
            )}
            {'features' in demo && demo.features && (
              <div className="p-4 bg-slate-800/80 rounded-xl text-left border border-slate-700">
                <div className="text-xs font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" /> Module Features:
                </div>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {demo.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="p-3 bg-amber-500/10 text-amber-300 text-xs rounded-xl border border-amber-500/30">
              ✓ Custom Prototype Simulator Active • Verified by Bishnoi App Studio
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  {title}
                </h3>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                  {category}
                </span>
                {priceRate && (
                  <span className="text-[11px] font-mono text-amber-400">
                    {priceRate}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 line-clamp-1">{description}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            title="Close Live Demo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Interactive Stage */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-slate-900/60 flex-1 flex flex-col justify-center">
          {renderGameContent()}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-900 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Author: {author}</span>
            <span>·</span>
            <span>
              Status: <strong className="text-emerald-400 capitalize">{status}</strong>
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition"
          >
            Close Demo
          </button>
        </div>
      </div>
    </div>
  );
};
