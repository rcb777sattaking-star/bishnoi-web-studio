import React, { useState } from 'react';
import { FeatureModuleTarget, StudioFeature } from '../../types';
import { StorageService } from '../../utils/storage';
import {
  Sparkles,
  Layers,
  CheckSquare,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  FileCode2,
} from 'lucide-react';

interface FeatureBuilderProps {
  features: StudioFeature[];
  onUpdateFeatures: (features: StudioFeature[]) => void;
  onDataReload?: () => void;
}

export const FeatureBuilder: React.FC<FeatureBuilderProps> = ({
  features,
  onUpdateFeatures,
  onDataReload,
}) => {
  const [title, setTitle] = useState('');
  const [targetModule, setTargetModule] = useState<FeatureModuleTarget>('Curtain & Tailoring');
  const [priority, setPriority] = useState<'Normal' | 'High' | 'Urgent'>('High');
  const [description, setDescription] = useState('');
  const [customTasks, setCustomTasks] = useState<string[]>([
    'Design user-facing UI layout and responsive touch controls',
    'Update domain data model and local storage persistence',
    'Verify calculations and prevent overwriting existing sections',
  ]);
  const [newTaskInput, setNewTaskInput] = useState('');

  // Filtering
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  // Dynamic preview generator based on target module & title
  const generateAutoChecklist = (
    mod: FeatureModuleTarget,
    reqTitle: string
  ): string[] => {
    switch (mod) {
      case 'Curtain & Tailoring':
        return [
          `Build responsive UI for "${reqTitle || 'Curtain Fitting Feature'}" in Kothi tracker`,
          'Bind staff assignment to measuring staff, tailors, and installers',
          'Audit fabric rate, panel stitching cost, advance paid, and balance due math',
          'Test mobile view on bungalow client screen and verify work slip print layout',
        ];
      case 'Gatta Factory':
        return [
          `Implement "${reqTitle || 'Corrugated Box Feature'}" in Gatta Factory manager`,
          'Verify ply structures (3-Ply, 5-Ply, 7-Ply) and bundle sheet area formulas',
          'Update warehouse stock counts, bundle pricing, and dispatch pipeline',
          'Generate WhatsApp quote link and test delivery ledger balance check',
        ];
      case 'Stylish Text Font':
        return [
          `Add custom font transformations for "${reqTitle || 'Stylish Text Feature'}"`,
          'Verify Unicode glyph rendering across Android, iOS and desktop browsers',
          'Optimize 1-click clipboard copy and social media caption formatting',
          'Ensure instant character counter sync without input delay',
        ];
      case 'Custom Keyboard Theme':
        return [
          `Design new keyboard styling skin for "${reqTitle || 'Keyboard Theme Feature'}"`,
          'Synthesize custom audio click waveform and neon keycap glow effects',
          'Test mobile simulated keypad responsiveness and backspace ergonomics',
          'Verify bilingual Hindi & English character mapping',
        ];
      case 'Shop & Business Simulator':
        return [
          `Implement store management mechanics for "${reqTitle || 'Shop Simulator Feature'}"`,
          'Configure inventory stock levels, wholesale reorder cost, and retail margins',
          'Connect customer queue flow with patience timers and Udhaar ledger',
          'Audit daily turnover and reputation rating calculations',
        ];
      case 'Car Driving Simulator':
        return [
          `Tune 2D physics and collision detection for "${reqTitle || 'Car Simulator Feature'}"`,
          'Add dynamic road hazards, traffic obstacles, and speed boost mechanics',
          'Optimize 60fps canvas rendering and mobile touch steering buttons',
          'Record and persist player high scores in local storage',
        ];
      case 'Games & Demos':
        return [
          `Configure interactive game mechanics for "${reqTitle || 'Live Demo Runner'}"`,
          'Implement 60fps canvas loop or reactive UI controls with smooth settling curves',
          'Connect live demo test launcher modal with active/draft toggle',
          'Verify touch controls on mobile and high-score ranking persistence',
        ];
      case 'Whole Studio':
      default:
        return [
          `Architect unified interface update for "${reqTitle || 'Studio Enhancement'}"`,
          'Preserve all pre-existing sections (Curtain, Gatta Factory, Games, Admin Panel)',
          'Ensure zero-pill discipline and domain-native business styling',
          'Verify full JSON backup export & restore integrity without data loss',
        ];
    }
  };

  const handleModuleChange = (mod: FeatureModuleTarget) => {
    setTargetModule(mod);
    setCustomTasks(generateAutoChecklist(mod, title));
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (!customTasks.length || customTasks[0].includes('Build responsive') || customTasks[0].includes('Implement') || customTasks[0].includes('Configure') || customTasks[0].includes('Architect')) {
      setCustomTasks(generateAutoChecklist(targetModule, newTitle));
    }
  };

  const handleAddTask = () => {
    if (!newTaskInput.trim()) return;
    setCustomTasks([...customTasks, newTaskInput.trim()]);
    setNewTaskInput('');
  };

  const handleRemoveTask = (index: number) => {
    setCustomTasks(customTasks.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newFeature: StudioFeature = {
      id: `feat-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || `Enhancement for ${targetModule}`,
      targetModule,
      priority,
      status: 'Planned',
      checklist: customTasks.map((t, idx) => ({
        id: `chk-${Date.now()}-${idx}`,
        text: t,
        done: false,
      })),
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onUpdateFeatures([newFeature, ...features]);
    setTitle('');
    setDescription('');
    setCustomTasks(generateAutoChecklist(targetModule, ''));
    setBackupMessage('✓ Feature added to persistent changelog queue!');
    setTimeout(() => setBackupMessage(null), 3500);
  };

  const handleToggleTaskDone = (featureId: string, taskId: string) => {
    const updated = features.map((f) => {
      if (f.id !== featureId) return f;
      const updatedChecklist = f.checklist.map((c) =>
        c.id === taskId ? { ...c, done: !c.done } : c
      );
      const allDone = updatedChecklist.every((c) => c.done);
      return {
        ...f,
        checklist: updatedChecklist,
        status: allDone ? ('Implemented' as const) : ('In Progress' as const),
        updatedAt: new Date().toISOString().slice(0, 10),
      };
    });
    onUpdateFeatures(updated);
  };

  const handleUpdateStatus = (
    featureId: string,
    status: 'Planned' | 'In Progress' | 'Implemented'
  ) => {
    const updated = features.map((f) =>
      f.id === featureId
        ? {
            ...f,
            status,
            updatedAt: new Date().toISOString().slice(0, 10),
          }
        : f
    );
    onUpdateFeatures(updated);
  };

  const handleDeleteFeature = (id: string) => {
    if (confirm('Delete this feature request from the changelog?')) {
      onUpdateFeatures(features.filter((f) => f.id !== id));
    }
  };

  // Backup & Import
  const handleExportBackup = () => {
    StorageService.exportFullBackup();
    setBackupMessage('✓ Full Studio backup JSON exported successfully.');
    setTimeout(() => setBackupMessage(null), 4000);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = StorageService.importBackup(content);
      if (success) {
        setBackupMessage('✓ Studio state restored from backup file.');
        if (onDataReload) onDataReload();
      } else {
        alert('Invalid backup file. Could not parse JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    if (
      confirm(
        'Reset all studio data to initial factory state? Any new orders or features added will be reset.'
      )
    ) {
      StorageService.resetToDefault();
      if (onDataReload) onDataReload();
      setBackupMessage('✓ Reset to default factory state.');
      setTimeout(() => setBackupMessage(null), 3000);
    }
  };

  const filteredFeatures = features.filter((f) => {
    if (moduleFilter !== 'all' && f.targetModule !== moduleFilter) return false;
    if (statusFilter !== 'all' && f.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileCode2 className="w-6 h-6 text-amber-600" />
            App Studio Feature & Design Builder
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Write new feature requests, generate implementation checklists, and maintain a preserved changelog so work is never lost.
          </p>
        </div>

        {/* Backup & Safety Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportBackup}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition"
            title="Download complete JSON backup"
          >
            <Download className="w-3.5 h-3.5" /> Backup JSON
          </button>

          <label className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer transition">
            <Upload className="w-3.5 h-3.5" /> Restore
            <input
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetDefaults}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
            title="Reset to factory demo state"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {backupMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center justify-between animate-fadeIn">
          <span>{backupMessage}</span>
        </div>
      )}

      {/* Main 2-Column Split: Builder Form (Left) & Live Queue / Changelog (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Feature Request Composer (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Compose New Feature or UI Request
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Specify your enhancement and preview the generated implementation plan.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Feature / Design Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. WhatsApp Auto-Dispatch message with QR code"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Target Module *
                </label>
                <select
                  value={targetModule}
                  onChange={(e) => handleModuleChange(e.target.value as FeatureModuleTarget)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Curtain & Tailoring">Curtain & Tailoring</option>
                  <option value="Gatta Factory">Gatta Factory</option>
                  <option value="Stylish Text Font">Stylish Text Font</option>
                  <option value="Custom Keyboard Theme">Custom Keyboard Theme</option>
                  <option value="Shop & Business Simulator">Shop & Business Simulator</option>
                  <option value="Car Driving Simulator">Car Driving Simulator</option>
                  <option value="Games & Demos">Games & Demos</option>
                  <option value="Whole Studio">Whole Studio</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Description & UI Specifications
              </label>
              <textarea
                rows={3}
                placeholder="Describe how the interface should behave, what fields are needed, and business rules..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Generated Implementation Checklist Preview */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span className="flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-amber-600" />
                  Implementation Checklist Preview
                </span>
                <span className="text-[10px] text-slate-400 font-normal">
                  {customTasks.length} steps
                </span>
              </div>

              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {customTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs bg-white px-2.5 py-1.5 rounded border border-slate-200 text-slate-700"
                  >
                    <span className="truncate flex-1 pr-2">
                      {idx + 1}. {task}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTask(idx)}
                      className="text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add custom step input */}
              <div className="flex gap-1.5 pt-1">
                <input
                  type="text"
                  placeholder="Add custom task item..."
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTask();
                    }
                  }}
                  className="flex-1 px-2.5 py-1 text-xs bg-white border border-slate-200 rounded"
                />
                <button
                  type="button"
                  onClick={handleAddTask}
                  className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 rounded text-xs font-semibold cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> Save Feature to Studio Changelog
            </button>
          </form>
        </div>

        {/* Right Column: Persistent Feature Queue & Changelog (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              {['all', 'Curtain & Tailoring', 'Gatta Factory', 'Games & Demos', 'Whole Studio'].map(
                (m) => (
                  <button
                    key={m}
                    onClick={() => setModuleFilter(m)}
                    className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                      moduleFilter === m
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m === 'all' ? 'All Modules' : m}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              {['all', 'Planned', 'In Progress', 'Implemented'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-3">
            {filteredFeatures.map((feat) => {
              const completedTasks = feat.checklist.filter((c) => c.done).length;
              const percentDone =
                feat.checklist.length > 0
                  ? Math.round((completedTasks / feat.checklist.length) * 100)
                  : 100;

              return (
                <div
                  key={feat.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3 hover:border-slate-300 transition"
                >
                  {/* Item Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-amber-700">
                          {feat.targetModule}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            feat.priority === 'Urgent'
                              ? 'bg-red-50 text-red-700'
                              : feat.priority === 'High'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {feat.priority}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-xs text-slate-400 font-mono">{feat.createdAt}</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 mt-1">{feat.title}</h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={feat.status}
                        onChange={(e) => handleUpdateStatus(feat.id, e.target.value as any)}
                        className={`text-xs px-2 py-1 rounded-lg border font-semibold ${
                          feat.status === 'Implemented'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : feat.status === 'In Progress'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        <option value="Planned">Planned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Implemented">Implemented</option>
                      </select>

                      <button
                        onClick={() => handleDeleteFeature(feat.id)}
                        className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600">{feat.description}</p>

                  {/* Checklist Items */}
                  <div className="space-y-1.5 pt-1 border-t border-slate-100">
                    <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                      <span>Implementation Tasks ({completedTasks}/{feat.checklist.length}):</span>
                      <span className="font-mono text-slate-700">{percentDone}% Complete</span>
                    </div>

                    <div className="space-y-1">
                      {feat.checklist.map((item) => (
                        <label
                          key={item.id}
                          className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer p-1.5 rounded hover:bg-slate-50"
                        >
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => handleToggleTaskDone(feat.id, item.id)}
                            className="accent-emerald-600 rounded cursor-pointer"
                          />
                          <span className={item.done ? 'line-through text-slate-400' : ''}>
                            {item.text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredFeatures.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 p-6">
                <FileCode2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-slate-800">No Features in this View</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Compose a new feature on the left or switch filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
