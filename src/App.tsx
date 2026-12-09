/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  BoxProduct,
  CurtainOrder,
  GameDemoItem,
  GattaOrder,
  StudioApp,
  StudioFeature,
  Worker,
} from './types';
import { StorageService } from './utils/storage';
import { PublicHome } from './components/public/PublicHome';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminLoginModal } from './components/auth/AdminLoginModal';

export default function App() {
  const [apps, setApps] = useState<StudioApp[]>([]);
  const [games, setGames] = useState<GameDemoItem[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [curtains, setCurtains] = useState<CurtainOrder[]>([]);
  const [boxes, setBoxes] = useState<BoxProduct[]>([]);
  const [gattaOrders, setGattaOrders] = useState<GattaOrder[]>([]);
  const [features, setFeatures] = useState<StudioFeature[]>([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load all persistent data on initial mount
  const loadAllData = () => {
    setApps(StorageService.getApps());
    setGames(StorageService.getGames());
    setWorkers(StorageService.getWorkers());
    setCurtains(StorageService.getCurtains());
    setBoxes(StorageService.getBoxes());
    setGattaOrders(StorageService.getGattaOrders());
    setFeatures(StorageService.getFeatures());
    setIsAdminLoggedIn(StorageService.getAdminSession());
    setIsLoaded(true);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Update handlers with persistent saving
  const handleUpdateApps = (newApps: StudioApp[]) => {
    setApps(newApps);
    StorageService.saveApps(newApps);
  };

  const handleUpdateGames = (newGames: GameDemoItem[]) => {
    setGames(newGames);
    StorageService.saveGames(newGames);
  };

  const handleUpdateWorkers = (newWorkers: Worker[]) => {
    setWorkers(newWorkers);
    StorageService.saveWorkers(newWorkers);
  };

  const handleUpdateCurtains = (newCurtains: CurtainOrder[]) => {
    setCurtains(newCurtains);
    StorageService.saveCurtains(newCurtains);
  };

  const handleUpdateBoxes = (newBoxes: BoxProduct[]) => {
    setBoxes(newBoxes);
    StorageService.saveBoxes(newBoxes);
  };

  const handleUpdateGattaOrders = (newOrders: GattaOrder[]) => {
    setGattaOrders(newOrders);
    StorageService.saveGattaOrders(newOrders);
  };

  const handleUpdateFeatures = (newFeatures: StudioFeature[]) => {
    setFeatures(newFeatures);
    StorageService.saveFeatures(newFeatures);
  };

  // Auth handlers
  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    StorageService.setAdminSession(true);
    setCurrentView('admin');
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    StorageService.setAdminSession(false);
    setCurrentView('public');
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-semibold text-slate-300">Loading Bishnoi App Studio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100">
      {currentView === 'admin' && isAdminLoggedIn ? (
        <AdminDashboard
          apps={apps}
          games={games}
          workers={workers}
          curtains={curtains}
          boxes={boxes}
          gattaOrders={gattaOrders}
          features={features}
          onUpdateApps={handleUpdateApps}
          onUpdateGames={handleUpdateGames}
          onUpdateWorkers={handleUpdateWorkers}
          onUpdateCurtains={handleUpdateCurtains}
          onUpdateBoxes={handleUpdateBoxes}
          onUpdateGattaOrders={handleUpdateGattaOrders}
          onUpdateFeatures={handleUpdateFeatures}
          onExitAdmin={() => setCurrentView('public')}
          onLogout={handleLogout}
          onDataReload={loadAllData}
        />
      ) : (
        <PublicHome
          apps={apps}
          games={games}
          workers={workers}
          curtains={curtains}
          boxes={boxes}
          gattaOrders={gattaOrders}
          onOpenAdminLogin={() => setIsLoginModalOpen(true)}
          isAdminLoggedIn={isAdminLoggedIn}
          onGoToAdminDashboard={() => setCurrentView('admin')}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
