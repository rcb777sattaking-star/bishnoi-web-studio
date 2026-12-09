export type GameDemoType =
  | 'box_stacker'
  | 'curtain_visualizer'
  | 'billing_blitz'
  | 'memory_matrix'
  | 'stylish_text'
  | 'keyboard_theme'
  | 'shop_simulator'
  | 'car_driving'
  | 'online_test'
  | 'agro_store'
  | 'drift_racer'
  | 'tour_travel'
  | 'color_blast'
  | 'turbo_tap'
  | 'clinic_token'
  | 'school_portal'
  | 'rider_parcel'
  | 'brand_website'
  | 'dairy_ledger'
  | 'bus_tracker'
  | 'grocery_app'
  | 'royal_ludo'
  | 'custom';

export type AppCategory =
  | 'apps'
  | 'games'
  | 'websites'
  | 'Business Tool'
  | 'Utility & Personalization'
  | 'Simulation & Game'
  | 'E-Commerce & Orders';

export type ColorTheme =
  | 'crimson'
  | 'gold'
  | 'emerald'
  | 'indigo'
  | 'pink'
  | 'cyan'
  | 'violet'
  | 'amber';

export interface StudioApp {
  id: string;
  name: string;
  nameEn?: string;
  category: AppCategory;
  appType?: string; // e.g. "App + Test + Admin", "Racing Game + Admin", "Booking Web + Admin"
  description: string;
  features: string[];
  priceRate: string;
  pricingType: 'Subscription' | 'One-Time' | 'Per-Order' | 'Free';
  colorTheme: ColorTheme;
  status: 'active' | 'draft';
  demoType: GameDemoType;
  iconName: string;
  badgeText?: string;
  updatedAt: string;
}

export interface GameDemoItem {
  id: string;
  title: string;
  category: 'Casual Game' | 'Business Simulator' | 'Interactive Tool' | 'Visualizer';
  description: string;
  rules: string;
  status: 'active' | 'draft';
  demoType: GameDemoType;
  colorTheme?: ColorTheme;
  badgeText?: string;
  author: string;
  createdAt: string;
}

export type WorkerRole = 'Measuring Staff' | 'Curtain Installer' | 'Stitching Tailor';

export interface Worker {
  id: string;
  name: string;
  role: WorkerRole;
  phone: string;
  city: string;
  activeLocationsCount: number;
  workloadStatus: 'Available' | 'Active' | 'High Load';
}

export type OrderStatus = 'Pending' | 'In Progress' | 'Completed';

export interface CurtainOrder {
  id: string;
  clientName: string;
  phone: string;
  propertyType: 'Kothi (Bungalow)' | 'Farmhouse' | 'Apartment' | 'Commercial';
  locationName: string;
  cityVillage: string;
  status: OrderStatus;
  windowsCount: number;
  doorsCount: number;
  fabricType: string;
  trackType: string;
  fittingsIncluded: boolean;
  stitchingRatePerPanel: number;
  panelsTotal: number;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  assignedMeasuringStaff: string;
  assignedTailor: string;
  assignedInstaller: string;
  orderDate: string;
  targetDeliveryDate: string;
  notes: string;
}

export type BoxPly = '3-Ply' | '5-Ply' | '7-Ply' | 'Roll';

export interface BoxProduct {
  id: string;
  name: string;
  ply: BoxPly;
  category: 'E-Commerce' | 'Sweet / Bakery' | 'Fruit & Vegetable' | 'Industrial' | 'Garments' | 'Kraft Roll';
  lengthInches: number;
  widthInches: number;
  heightInches: number;
  piecesPerBundle: number;
  pricePerPiece: number;
  pricePerBundle: number;
  stockBundles: number;
  inStock: boolean;
  paperGsm: string;
}

export type GattaOrderStatus =
  | 'Pending'
  | 'Cutting & Fluting'
  | 'Printing'
  | 'Bundling'
  | 'Dispatched'
  | 'Delivered';

export interface GattaOrder {
  id: string;
  orderNumber: string;
  clientName: string;
  companyOrFarm: string;
  phone: string;
  boxName: string;
  ply: string;
  bundlesCount: number;
  piecesPerBundle: number;
  totalPieces: number;
  ratePerPiece: number;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  status: GattaOrderStatus;
  orderDate: string;
  deliveryDate: string;
  destination: string;
}

export type FeatureModuleTarget =
  | 'Curtain & Tailoring'
  | 'Gatta Factory'
  | 'Games & Demos'
  | 'Whole Studio'
  | 'Stylish Text Font'
  | 'Custom Keyboard Theme'
  | 'Shop & Business Simulator'
  | 'Car Driving Simulator'
  | 'Online Test App'
  | 'Agro Store App'
  | 'Street Drift Racer'
  | 'Tour & Travel Web'
  | 'Clinic App'
  | 'School Portal'
  | 'Dairy Ledger App'
  | 'Sleeper Bus App'
  | 'Grocery Kirana App'
  | 'Royal Ludo Champion';

export interface FeatureChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface StudioFeature {
  id: string;
  title: string;
  description: string;
  targetModule: FeatureModuleTarget;
  priority: 'Normal' | 'High' | 'Urgent';
  status: 'Planned' | 'In Progress' | 'Implemented';
  checklist: FeatureChecklistItem[];
  createdAt: string;
  updatedAt: string;
}
