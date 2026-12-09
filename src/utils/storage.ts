import {
  BoxProduct,
  CurtainOrder,
  GameDemoItem,
  GattaOrder,
  StudioApp,
  StudioFeature,
  Worker,
} from '../types';
import {
  INITIAL_BOX_PRODUCTS,
  INITIAL_CURTAIN_ORDERS,
  INITIAL_FEATURES,
  INITIAL_GAMES_DEMOS,
  INITIAL_GATTA_ORDERS,
  INITIAL_STUDIO_APPS,
  INITIAL_WORKERS,
} from '../data/initialData';

const STORAGE_KEYS = {
  APPS: 'bishnoi_studio_apps_v3',
  GAMES: 'bishnoi_studio_games_v3',
  WORKERS: 'bishnoi_studio_workers_v2',
  CURTAINS: 'bishnoi_studio_curtains_v2',
  BOXES: 'bishnoi_studio_boxes_v2',
  GATTA_ORDERS: 'bishnoi_studio_gatta_orders_v2',
  FEATURES: 'bishnoi_studio_features_v3',
  ADMIN_AUTH: 'bishnoi_studio_admin_session_v2',
};

export const StorageService = {
  getApps: (): StudioApp[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APPS);
      return data ? JSON.parse(data) : INITIAL_STUDIO_APPS;
    } catch {
      return INITIAL_STUDIO_APPS;
    }
  },
  saveApps: (items: StudioApp[]) => {
    localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(items));
  },

  getGames: (): GameDemoItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GAMES);
      return data ? JSON.parse(data) : INITIAL_GAMES_DEMOS;
    } catch {
      return INITIAL_GAMES_DEMOS;
    }
  },
  saveGames: (items: GameDemoItem[]) => {
    localStorage.setItem(STORAGE_KEYS.GAMES, JSON.stringify(items));
  },

  getWorkers: (): Worker[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WORKERS);
      return data ? JSON.parse(data) : INITIAL_WORKERS;
    } catch {
      return INITIAL_WORKERS;
    }
  },
  saveWorkers: (items: Worker[]) => {
    localStorage.setItem(STORAGE_KEYS.WORKERS, JSON.stringify(items));
  },

  getCurtains: (): CurtainOrder[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURTAINS);
      return data ? JSON.parse(data) : INITIAL_CURTAIN_ORDERS;
    } catch {
      return INITIAL_CURTAIN_ORDERS;
    }
  },
  saveCurtains: (items: CurtainOrder[]) => {
    localStorage.setItem(STORAGE_KEYS.CURTAINS, JSON.stringify(items));
  },

  getBoxes: (): BoxProduct[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOXES);
      return data ? JSON.parse(data) : INITIAL_BOX_PRODUCTS;
    } catch {
      return INITIAL_BOX_PRODUCTS;
    }
  },
  saveBoxes: (items: BoxProduct[]) => {
    localStorage.setItem(STORAGE_KEYS.BOXES, JSON.stringify(items));
  },

  getGattaOrders: (): GattaOrder[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GATTA_ORDERS);
      return data ? JSON.parse(data) : INITIAL_GATTA_ORDERS;
    } catch {
      return INITIAL_GATTA_ORDERS;
    }
  },
  saveGattaOrders: (items: GattaOrder[]) => {
    localStorage.setItem(STORAGE_KEYS.GATTA_ORDERS, JSON.stringify(items));
  },

  getFeatures: (): StudioFeature[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FEATURES);
      return data ? JSON.parse(data) : INITIAL_FEATURES;
    } catch {
      return INITIAL_FEATURES;
    }
  },
  saveFeatures: (items: StudioFeature[]) => {
    localStorage.setItem(STORAGE_KEYS.FEATURES, JSON.stringify(items));
  },

  getAdminSession: (): boolean => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
    } catch {
      return false;
    }
  },
  setAdminSession: (isAuth: boolean) => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, isAuth ? 'true' : 'false');
  },

  exportFullBackup: () => {
    const backupData = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      apps: StorageService.getApps(),
      games: StorageService.getGames(),
      workers: StorageService.getWorkers(),
      curtains: StorageService.getCurtains(),
      boxes: StorageService.getBoxes(),
      gattaOrders: StorageService.getGattaOrders(),
      features: StorageService.getFeatures(),
    };
    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bishnoi_app_studio_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importBackup: (jsonContent: string): boolean => {
    try {
      const data = JSON.parse(jsonContent);
      if (data.apps) StorageService.saveApps(data.apps);
      if (data.games) StorageService.saveGames(data.games);
      if (data.workers) StorageService.saveWorkers(data.workers);
      if (data.curtains) StorageService.saveCurtains(data.curtains);
      if (data.boxes) StorageService.saveBoxes(data.boxes);
      if (data.gattaOrders) StorageService.saveGattaOrders(data.gattaOrders);
      if (data.features) StorageService.saveFeatures(data.features);
      return true;
    } catch (e) {
      console.error('Backup import error:', e);
      return false;
    }
  },

  resetToDefault: () => {
    StorageService.saveApps(INITIAL_STUDIO_APPS);
    StorageService.saveGames(INITIAL_GAMES_DEMOS);
    StorageService.saveWorkers(INITIAL_WORKERS);
    StorageService.saveCurtains(INITIAL_CURTAIN_ORDERS);
    StorageService.saveBoxes(INITIAL_BOX_PRODUCTS);
    StorageService.saveGattaOrders(INITIAL_GATTA_ORDERS);
    StorageService.saveFeatures(INITIAL_FEATURES);
  },
};
