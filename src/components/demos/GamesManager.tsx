import React, { useState } from 'react';
import { GameDemoItem, GameDemoType } from '../../types';
import { LiveDemoModal } from './LiveDemoModal';
import {
  Gamepad2,
  Plus,
  Play,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
} from 'lucide-react';

interface GamesManagerProps {
  games: GameDemoItem[];
  onUpdateGames: (newGames: GameDemoItem[]) => void;
}

export const GamesManager: React.FC<GamesManagerProps> = ({ games, onUpdateGames }) => {
  const [activeDemo, setActiveDemo] = useState<GameDemoItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GameDemoItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<GameDemoItem['category']>('Casual Game');
  const [formDesc, setFormDesc] = useState('');
  const [formRules, setFormRules] = useState('');
  const [formStatus, setFormStatus] = useState<'active' | 'draft'>('active');
  const [formDemoType, setFormDemoType] = useState<GameDemoType>('box_stacker');

  const openAddModal = () => {
    setEditingItem(null);
    setFormTitle('');
    setFormCategory('Casual Game');
    setFormDesc('');
    setFormRules('');
    setFormStatus('active');
    setFormDemoType('box_stacker');
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: GameDemoItem) => {
    setEditingItem(item);
    setFormTitle(item.title);
    setFormCategory(item.category);
    setFormDesc(item.description);
    setFormRules(item.rules);
    setFormStatus(item.status);
    setFormDemoType(item.demoType);
    setIsAddModalOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingItem) {
      const updated = games.map((g) =>
        g.id === editingItem.id
          ? {
              ...g,
              title: formTitle,
              category: formCategory,
              description: formDesc,
              rules: formRules,
              status: formStatus,
              demoType: formDemoType,
            }
          : g
      );
      onUpdateGames(updated);
    } else {
      const newItem: GameDemoItem = {
        id: `demo-${Date.now()}`,
        title: formTitle,
        category: formCategory,
        description: formDesc,
        rules: formRules,
        status: formStatus,
        demoType: formDemoType,
        author: 'Admin (Bishnoi Studio)',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      onUpdateGames([newItem, ...games]);
    }

    setIsAddModalOpen(false);
  };

  const handleToggleStatus = (id: string) => {
    const updated = games.map((g) =>
      g.id === id ? { ...g, status: (g.status === 'active' ? 'draft' : 'active') as 'active' | 'draft' } : g
    );
    onUpdateGames(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this game/demo from the studio?')) {
      onUpdateGames(games.filter((g) => g.id !== id));
    }
  };

  const filteredGames = games.filter((g) => {
    if (categoryFilter !== 'all' && g.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && g.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-amber-600" />
            Games & Interactive Demos Manager
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Create, configure and test playable game prototypes and interactive customer visualizers right inside the app.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add New Game / Demo
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs">
          {['all', 'Casual Game', 'Visualizer', 'Business Simulator', 'Interactive Tool'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        {/* Status tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs">
          {['all', 'active', 'draft'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg font-medium capitalize transition cursor-pointer ${
                statusFilter === st
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGames.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">{item.category}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-xs text-slate-500 font-mono">{item.createdAt}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">{item.title}</h3>
                </div>

                <button
                  onClick={() => handleToggleStatus(item.id)}
                  title="Click to toggle status"
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition ${
                    item.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {item.status === 'active' ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Active
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3 text-slate-400" /> Draft
                    </>
                  )}
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.description}</p>

              {/* Rules / settings preview */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-600 mb-4">
                <strong className="text-slate-800 block mb-0.5">Rules & Mechanics:</strong>
                <p className="line-clamp-2">{item.rules}</p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setActiveDemo(item)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Live Demo
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                  title="Edit details"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Delete game"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 p-6">
          <Gamepad2 className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-slate-800">No Games or Demos Match Filters</h4>
          <p className="text-xs text-slate-500 mt-1">
            Try switching category or status filters, or add a new interactive game demo.
          </p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {editingItem ? 'Edit Game / Demo' : 'Create New Game / Interactive Demo'}
            </h3>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bishnoi Pallet Stacker 2.0"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="Casual Game">Casual Game</option>
                    <option value="Visualizer">Visualizer</option>
                    <option value="Business Simulator">Business Simulator</option>
                    <option value="Interactive Tool">Interactive Tool</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Runner Engine</label>
                  <select
                    value={formDemoType}
                    onChange={(e) => setFormDemoType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="drift_racer">Street Drift Racer 2D Canvas</option>
                    <option value="color_blast">Color Blast Puzzle Arcade</option>
                    <option value="turbo_tap">Turbo Tap Action Game</option>
                    <option value="royal_ludo">Royal Ludo Champion Board</option>
                    <option value="car_driving">Car Driving Highway Simulator</option>
                    <option value="shop_simulator">Shop & Business Simulator</option>
                    <option value="box_stacker">Box Stacker Physics Engine</option>
                    <option value="curtain_visualizer">Curtain Pleat Visualizer</option>
                    <option value="billing_blitz">Billing Blitz Math Engine</option>
                    <option value="memory_matrix">Memory Matrix Grid Challenge</option>
                    <option value="online_test">Online Test & Notes Demo</option>
                    <option value="agro_store">Agro Store Demo</option>
                    <option value="clinic_token">Clinic OPD Token Demo</option>
                    <option value="school_portal">School Portal Demo</option>
                    <option value="rider_parcel">Rider Parcel Tracking Demo</option>
                    <option value="brand_website">Brand Website Showcase</option>
                    <option value="dairy_ledger">Dairy Milk Ledger Demo</option>
                    <option value="bus_tracker">Bus Sleeper Tracker Demo</option>
                    <option value="grocery_app">Grocery Kirana Store Demo</option>
                    <option value="stylish_text">Stylish Text Unicode Font</option>
                    <option value="keyboard_theme">Custom Keyboard Theme</option>
                    <option value="custom">Custom Prototype Simulator</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Explain what the user experiences in this demo..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Rules, Scoring & Mechanics
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Controls, scoring system, and instructions..."
                  value={formRules}
                  onChange={(e) => setFormRules(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Status</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={formStatus === 'active'}
                      onChange={() => setFormStatus('active')}
                      className="accent-amber-600"
                    />
                    Active (Visible to public)
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={formStatus === 'draft'}
                      onChange={() => setFormStatus('draft')}
                      className="accent-amber-600"
                    />
                    Draft (Admin only)
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs cursor-pointer"
                >
                  {editingItem ? 'Save Changes' : 'Create Game / Demo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Live Demo runner modal */}
      {activeDemo && (
        <LiveDemoModal demo={activeDemo} onClose={() => setActiveDemo(null)} />
      )}
    </div>
  );
};
