import React, { useState } from 'react';
import { Keyboard, Palette, Volume2, VolumeX, Smartphone, Delete, CornerDownLeft, Sparkles } from 'lucide-react';

interface KeyboardTheme {
  id: string;
  name: string;
  bgGradient: string;
  keyBg: string;
  keyText: string;
  keyBorder: string;
  accentGlow: string;
  spaceBg: string;
}

const THEMES: KeyboardTheme[] = [
  {
    id: 'amber-gold',
    name: 'Bishnoi Gold & Amber',
    bgGradient: 'from-slate-950 via-amber-950 to-slate-950',
    keyBg: 'bg-amber-900/60 hover:bg-amber-800/80 active:bg-amber-600',
    keyText: 'text-amber-200',
    keyBorder: 'border-amber-600/40 shadow-[0_2px_8px_rgba(245,158,11,0.2)]',
    accentGlow: 'bg-amber-500 text-slate-950',
    spaceBg: 'bg-amber-800/50',
  },
  {
    id: 'cyber-neon',
    name: 'Cyberpunk Cyan Glow',
    bgGradient: 'from-slate-950 via-purple-950 to-slate-950',
    keyBg: 'bg-indigo-950/70 hover:bg-indigo-900/80 active:bg-cyan-500 active:text-slate-950',
    keyText: 'text-cyan-300',
    keyBorder: 'border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]',
    accentGlow: 'bg-cyan-400 text-slate-950',
    spaceBg: 'bg-indigo-900/50',
  },
  {
    id: 'emerald-luxury',
    name: 'Emerald Velvet Suite',
    bgGradient: 'from-slate-950 via-emerald-950 to-slate-950',
    keyBg: 'bg-emerald-950/70 hover:bg-emerald-900/80 active:bg-emerald-500 active:text-slate-950',
    keyText: 'text-emerald-200',
    keyBorder: 'border-emerald-600/40 shadow-[0_2px_8px_rgba(16,185,129,0.2)]',
    accentGlow: 'bg-emerald-500 text-slate-950',
    spaceBg: 'bg-emerald-900/50',
  },
  {
    id: 'stealth-carbon',
    name: 'Stealth Matte Slate',
    bgGradient: 'from-slate-950 via-slate-900 to-slate-950',
    keyBg: 'bg-slate-800/90 hover:bg-slate-700 active:bg-white active:text-slate-900',
    keyText: 'text-slate-100',
    keyBorder: 'border-slate-700 shadow-sm',
    accentGlow: 'bg-slate-200 text-slate-900',
    spaceBg: 'bg-slate-800/80',
  },
];

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const KeyboardThemeDemo: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [typedMessage, setTypedMessage] = useState('Bishnoi Studio Pro');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastKeyPressed, setLastKeyPressed] = useState<string | null>(null);

  // Mechanical click sound generator with Web Audio API
  const playKeySound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.04);
    } catch {
      // AudioContext unavailable
    }
  };

  const handleKeyPress = (char: string) => {
    playKeySound();
    setLastKeyPressed(char);
    setTypedMessage((prev) => prev + char);
    setTimeout(() => setLastKeyPressed(null), 150);
  };

  const handleBackspace = () => {
    playKeySound();
    setTypedMessage((prev) => prev.slice(0, -1));
  };

  const handleSpace = () => {
    playKeySound();
    setTypedMessage((prev) => prev + ' ');
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            <Keyboard className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Custom Mobile Keyboard Theme</h3>
            <p className="text-xs text-slate-400">Interactive keypad styler with neon glow & click sound</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              soundEnabled ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
            }`}
            title="Toggle key click audio"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound ON' : 'Muted'}</span>
          </button>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono">
            Rate: ₹29/mo
          </span>
        </div>
      </div>

      {/* Theme Selector Tabs */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
          Select Keyboard Skin Theme:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme)}
              className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition cursor-pointer flex flex-col justify-between ${
                selectedTheme.id === theme.id
                  ? 'border-amber-500 bg-amber-500/10 text-white ring-1 ring-amber-500'
                  : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-750'
              }`}
            >
              <span>{theme.name}</span>
              <span className="text-[10px] text-slate-400 font-normal mt-1">Live Theme</span>
            </button>
          ))}
        </div>
      </div>

      {/* Simulated Smartphone Screen */}
      <div className="bg-slate-950 p-4 sm:p-5 rounded-2xl border-2 border-slate-700 max-w-md mx-auto shadow-2xl space-y-4">
        {/* Simulated Phone Top Notch & Chat Bar */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-slate-800">
          <span className="font-mono">9:41 AM</span>
          <span className="w-16 h-3 rounded-full bg-slate-800"></span>
          <span>100% ⚡</span>
        </div>

        {/* Chat message output box */}
        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 min-h-[64px] flex items-center justify-between gap-2">
          <div className="text-sm font-medium text-slate-100 break-all select-all flex-1">
            {typedMessage || <span className="text-slate-500 italic">Tap keys below to type...</span>}
            <span className="inline-block w-1.5 h-4 ml-0.5 bg-amber-400 animate-pulse align-middle"></span>
          </div>

          {typedMessage && (
            <button
              onClick={() => setTypedMessage('')}
              className="text-xs text-slate-400 hover:text-red-400 shrink-0 cursor-pointer"
              title="Clear text"
            >
              Clear
            </button>
          )}
        </div>

        {/* Live Styled Keyboard Container */}
        <div
          className={`p-3 rounded-2xl border bg-gradient-to-b ${selectedTheme.bgGradient} ${selectedTheme.keyBorder} select-none`}
        >
          {/* Row 1 */}
          <div className="flex justify-center gap-1 sm:gap-1.5 mb-1.5">
            {KEYBOARD_ROWS[0].map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className={`flex-1 h-10 sm:h-11 rounded-lg border font-bold text-xs sm:text-sm transition-all duration-100 flex items-center justify-center cursor-pointer ${
                  selectedTheme.keyBg
                } ${selectedTheme.keyText} ${selectedTheme.keyBorder} ${
                  lastKeyPressed === key ? 'scale-90 brightness-150' : ''
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex justify-center gap-1 sm:gap-1.5 px-3 mb-1.5">
            {KEYBOARD_ROWS[1].map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className={`flex-1 h-10 sm:h-11 rounded-lg border font-bold text-xs sm:text-sm transition-all duration-100 flex items-center justify-center cursor-pointer ${
                  selectedTheme.keyBg
                } ${selectedTheme.keyText} ${selectedTheme.keyBorder} ${
                  lastKeyPressed === key ? 'scale-90 brightness-150' : ''
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          {/* Row 3 (Shift, Keys, Backspace) */}
          <div className="flex justify-center gap-1 sm:gap-1.5 mb-2">
            <button
              onClick={() => playKeySound()}
              className={`w-10 sm:w-12 h-10 sm:h-11 rounded-lg border text-xs font-semibold flex items-center justify-center ${selectedTheme.keyBg} ${selectedTheme.keyText} ${selectedTheme.keyBorder}`}
            >
              ⇧
            </button>

            {KEYBOARD_ROWS[2].map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className={`flex-1 h-10 sm:h-11 rounded-lg border font-bold text-xs sm:text-sm transition-all duration-100 flex items-center justify-center cursor-pointer ${
                  selectedTheme.keyBg
                } ${selectedTheme.keyText} ${selectedTheme.keyBorder} ${
                  lastKeyPressed === key ? 'scale-90 brightness-150' : ''
                }`}
              >
                {key}
              </button>
            ))}

            <button
              onClick={handleBackspace}
              className={`w-10 sm:w-12 h-10 sm:h-11 rounded-lg border text-xs font-semibold flex items-center justify-center cursor-pointer ${selectedTheme.keyBg} ${selectedTheme.keyText} ${selectedTheme.keyBorder}`}
              title="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>

          {/* Row 4 (Spacebar, Return) */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleKeyPress('?')}
              className={`w-12 h-10 rounded-lg border text-xs font-bold ${selectedTheme.keyBg} ${selectedTheme.keyText} ${selectedTheme.keyBorder}`}
            >
              123
            </button>

            <button
              onClick={handleSpace}
              className={`flex-1 h-10 rounded-lg border text-xs font-medium cursor-pointer transition active:scale-98 ${selectedTheme.spaceBg} ${selectedTheme.keyText} ${selectedTheme.keyBorder}`}
            >
              Bishnoi Space
            </button>

            <button
              onClick={() => handleKeyPress('!')}
              className={`w-12 h-10 rounded-lg border text-xs font-bold ${selectedTheme.keyBg} ${selectedTheme.keyText} ${selectedTheme.keyBorder}`}
            >
              !
            </button>

            <button
              onClick={() => {
                playKeySound();
                alert(`Message sent: "${typedMessage}"`);
              }}
              className={`w-14 h-10 rounded-lg font-bold text-xs flex items-center justify-center shadow-lg cursor-pointer ${selectedTheme.accentGlow}`}
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
