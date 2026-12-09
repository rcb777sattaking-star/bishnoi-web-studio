import React, { useState } from 'react';
import {
  BoxProduct,
  CurtainOrder,
  GameDemoItem,
  GattaOrder,
  StudioApp,
  StudioFeature,
  Worker,
} from '../../types';
import { AppModuleManager } from '../apps/AppModuleManager';
import { GamesManager } from '../demos/GamesManager';
import { CurtainManager } from '../curtains/CurtainManager';
import { GattaFactoryManager } from '../boxes/GattaFactoryManager';
import { FeatureBuilder } from '../features/FeatureBuilder';
import {
  LayoutDashboard,
  AppWindow,
  Gamepad2,
  Scissors,
  Package,
  FileCode2,
  ExternalLink,
  LogOut,
  TrendingUp,
  Clock,
  CheckCircle2,
  Users,
  Shield,
  Layers,
  ArrowRight,
  Receipt,
  Plus,
} from 'lucide-react';

interface AdminDashboardProps {
  apps: StudioApp[];
  games: GameDemoItem[];
  workers: Worker[];
  curtains: CurtainOrder[];
  boxes: BoxProduct[];
  gattaOrders: GattaOrder[];
  features: StudioFeature[];
  onUpdateApps: (apps: StudioApp[]) => void;
  onUpdateGames: (games: GameDemoItem[]) => void;
  onUpdateWorkers: (workers: Worker[]) => void;
  onUpdateCurtains: (curtains: CurtainOrder[]) => void;
  onUpdateBoxes: (boxes: BoxProduct[]) => void;
  onUpdateGattaOrders: (orders: GattaOrder[]) => void;
  onUpdateFeatures: (features: StudioFeature[]) => void;
  onExitAdmin: () => void;
  onLogout: () => void;
  onDataReload: () => void;
}

export type AdminTab =
  | 'overview'
  | 'apps'
  | 'games'
  | 'curtains'
  | 'boxes'
  | 'features';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  apps,
  games,
  workers,
  curtains,
  boxes,
  gattaOrders,
  features,
  onUpdateApps,
  onUpdateGames,
  onUpdateWorkers,
  onUpdateCurtains,
  onUpdateBoxes,
  onUpdateGattaOrders,
  onUpdateFeatures,
  onExitAdmin,
  onLogout,
  onDataReload,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // KPI calculations
  const activeCurtainOrders = curtains.filter((c) => c.status !== 'Completed').length;
  const pendingGattaDispatches = gattaOrders.filter((o) => o.status !== 'Delivered').length;
  const totalCurtainBalanceDue = curtains.reduce((acc, c) => acc + c.balanceDue, 0);
  const totalGattaBalanceDue = gattaOrders.reduce((acc, g) => acc + g.balanceDue, 0);
  const activeGamesCount = games.filter((g) => g.status === 'active').length;
  const activeAppsCount = apps.filter((a) => a.status === 'active').length;
  const implementedFeaturesCount = features.filter((f) => f.status === 'Implemented').length;

  return (
    <div className="min-h-screen bg-[#070b14] flex flex-col font-sans text-slate-100">
      {/* Top Admin Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center text-sm shadow">
              B
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-tight">
                  Bishnoi App Studio
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  ADMIN CONSOLE
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Curtain & Box Hub • Control Panel</p>
            </div>
          </div>

          {/* Navigation Links in Admin Bar */}
          <nav className="hidden lg:flex items-center gap-1 text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Overview
            </button>
            <button
              onClick={() => setActiveTab('apps')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'apps'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <AppWindow className="w-3.5 h-3.5" /> Apps & Modules
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'games'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" /> Games & Demos
            </button>
            <button
              onClick={() => setActiveTab('curtains')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'curtains'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" /> Curtain & Kothis
            </button>
            <button
              onClick={() => setActiveTab('boxes')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'boxes'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Package className="w-3.5 h-3.5" /> Gatta Factory
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'features'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" /> Feature Builder
            </button>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onExitAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow-xs cursor-pointer active:scale-95"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Live Public Site</span>
              <span className="sm:hidden">Public Site</span>
            </button>

            <button
              onClick={onLogout}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              title="Logout from Admin"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center gap-1 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'overview' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('apps')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'apps' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Apps & Modules ({apps.length})
        </button>
        <button
          onClick={() => setActiveTab('games')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'games' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Games & Demos
        </button>
        <button
          onClick={() => setActiveTab('curtains')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'curtains' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Curtain Work
        </button>
        <button
          onClick={() => setActiveTab('boxes')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'boxes' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Gatta Factory
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${
            activeTab === 'features' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          Feature Builder
        </button>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* TAB 1: OVERVIEW PULSE */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Welcome Banner */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase text-amber-400">
                  Real-time Business Command Console
                </span>
                <h2 className="text-2xl font-bold text-white mt-0.5">
                  Welcome to Bishnoi App Studio
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Your unified workspace for curtain fitting across Kothis, corrugated box production at Gatta Factory, custom apps & module editor with rates and features, and runnable playable demos.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('apps')}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-xl text-xs font-bold cursor-pointer transition shadow-md flex items-center gap-1.5"
                >
                  <AppWindow className="w-4 h-4" />
                  <span>Edit Apps & Rates</span>
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-xl text-xs font-semibold cursor-pointer transition shadow-xs flex items-center gap-1.5"
                >
                  <FileCode2 className="w-4 h-4 text-amber-400" />
                  <span>Feature Builder</span>
                </button>
              </div>
            </div>

            {/* 5 Metric KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Card 1: Studio Apps */}
              <div
                onClick={() => setActiveTab('apps')}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md hover:border-amber-400/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Studio Apps & Modules</span>
                  <AppWindow className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {apps.length} Apps
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center justify-between">
                  <span>{activeAppsCount} Active</span>
                  <span className="font-semibold text-emerald-400">Editable Rates</span>
                </div>
              </div>

              {/* Card 2: Kothi Curtains */}
              <div
                onClick={() => setActiveTab('curtains')}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md hover:border-amber-400/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Kothi Curtain Orders</span>
                  <Scissors className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {curtains.length} Orders
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center justify-between">
                  <span>{activeCurtainOrders} In Progress</span>
                  <span className="font-mono text-amber-400">₹{totalCurtainBalanceDue.toLocaleString('en-IN')} Due</span>
                </div>
              </div>

              {/* Card 3: Gatta Factory */}
              <div
                onClick={() => setActiveTab('boxes')}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md hover:border-amber-400/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Gatta Factory Orders</span>
                  <Package className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {gattaOrders.length} Orders
                </div>
                <div className="text-xs text-slate-400 mt-1 flex items-center justify-between">
                  <span>{pendingGattaDispatches} In Pipeline</span>
                  <span className="font-mono text-amber-400">₹{totalGattaBalanceDue.toLocaleString('en-IN')} Due</span>
                </div>
              </div>

              {/* Card 4: Games & Demos */}
              <div
                onClick={() => setActiveTab('games')}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md hover:border-amber-400/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Games & Demos</span>
                  <Gamepad2 className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {games.length} Demos
                </div>
                <div className="text-xs text-emerald-400 mt-1 flex items-center justify-between">
                  <span>{activeGamesCount} Live Demos</span>
                  <span>Playable</span>
                </div>
              </div>

              {/* Card 5: Feature Queue */}
              <div
                onClick={() => setActiveTab('features')}
                className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md hover:border-amber-400/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Changelog Features</span>
                  <FileCode2 className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {features.length} Features
                </div>
                <div className="text-xs text-emerald-400 mt-1 flex items-center justify-between">
                  <span>{implementedFeaturesCount} Completed</span>
                  <span>100% Retained</span>
                </div>
              </div>
            </div>

            {/* Quick Action Hubs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Hub 1: Studio Apps & Modules */}
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <AppWindow className="w-4 h-4 text-amber-400" />
                      Studio Apps & Rates
                    </h3>
                    <button
                      onClick={() => setActiveTab('apps')}
                      className="text-xs text-amber-400 hover:underline font-semibold cursor-pointer"
                    >
                      Manage All ({apps.length}) →
                    </button>
                  </div>

                  <div className="space-y-2">
                    {apps.slice(0, 4).map((a) => (
                      <div
                        key={a.id}
                        className="p-2.5 bg-slate-950 rounded-lg text-xs flex justify-between items-center border border-slate-800/80"
                      >
                        <div>
                          <div className="font-bold text-white truncate max-w-[170px]">{a.name}</div>
                          <div className="text-slate-400 text-[11px]">{a.category}</div>
                        </div>
                        <span className="font-mono font-bold text-amber-400 text-xs">
                          {a.priceRate}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('apps')}
                  className="w-full mt-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold rounded-lg transition shadow-md cursor-pointer"
                >
                  Open App & Module Manager
                </button>
              </div>

              {/* Hub 2: Curtain Work Highlights */}
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-amber-400" />
                      Recent Kothi Work
                    </h3>
                    <button
                      onClick={() => setActiveTab('curtains')}
                      className="text-xs text-amber-400 hover:underline font-semibold cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {curtains.slice(0, 3).map((c) => (
                      <div
                        key={c.id}
                        className="p-2.5 bg-slate-950 rounded-lg text-xs flex justify-between items-center border border-slate-800/80"
                      >
                        <div>
                          <div className="font-bold text-white">{c.clientName}</div>
                          <div className="text-slate-400 text-[11px] truncate max-w-[170px]">
                            {c.locationName}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {c.status}
                          </span>
                          <div className="text-amber-400 font-mono text-[11px] mt-0.5">
                            ₹{c.balanceDue.toLocaleString('en-IN')} Due
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('curtains')}
                  className="w-full mt-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer"
                >
                  Manage Kothis & Workers
                </button>
              </div>

              {/* Hub 3: Gatta Factory Dispatches */}
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Package className="w-4 h-4 text-amber-400" />
                      Gatta Factory Dispatches
                    </h3>
                    <button
                      onClick={() => setActiveTab('boxes')}
                      className="text-xs text-amber-400 hover:underline font-semibold cursor-pointer"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {gattaOrders.slice(0, 3).map((g) => (
                      <div
                        key={g.id}
                        className="p-2.5 bg-slate-950 rounded-lg text-xs flex justify-between items-center border border-slate-800/80"
                      >
                        <div>
                          <div className="font-bold text-white">{g.clientName}</div>
                          <div className="text-slate-400 text-[11px] truncate max-w-[170px]">
                            {g.boxName}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                            {g.status}
                          </span>
                          <div className="text-slate-300 font-mono text-[11px] mt-0.5">
                            {g.bundlesCount} Bundles
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('boxes')}
                  className="w-full mt-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer"
                >
                  Open Bundle Calculator & Catalogue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPS & MODULES MANAGER */}
        {activeTab === 'apps' && (
          <div className="animate-fadeIn">
            <AppModuleManager apps={apps} onUpdateApps={onUpdateApps} />
          </div>
        )}

        {/* TAB 3: GAMES & DEMOS */}
        {activeTab === 'games' && (
          <div className="animate-fadeIn">
            <GamesManager games={games} onUpdateGames={onUpdateGames} />
          </div>
        )}

        {/* TAB 4: CURTAIN WORK */}
        {activeTab === 'curtains' && (
          <div className="animate-fadeIn">
            <CurtainManager
              orders={curtains}
              workers={workers}
              onUpdateOrders={onUpdateCurtains}
              onUpdateWorkers={onUpdateWorkers}
              isAdmin={true}
            />
          </div>
        )}

        {/* TAB 5: GATTA FACTORY */}
        {activeTab === 'boxes' && (
          <div className="animate-fadeIn">
            <GattaFactoryManager
              products={boxes}
              orders={gattaOrders}
              onUpdateProducts={onUpdateBoxes}
              onUpdateOrders={onUpdateGattaOrders}
              isAdmin={true}
            />
          </div>
        )}

        {/* TAB 6: FEATURE BUILDER */}
        {activeTab === 'features' && (
          <div className="animate-fadeIn">
            <FeatureBuilder
              features={features}
              onUpdateFeatures={onUpdateFeatures}
              onDataReload={onDataReload}
            />
          </div>
        )}
      </main>

      {/* Admin Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 border-t border-slate-800 text-center">
        Bishnoi App Studio • Admin Panel Console • Contact: +91 90347-42555 • Hisar, Haryana
      </footer>
    </div>
  );
};
