import React, { useState } from 'react';
import { Lock, KeyRound, ShieldCheck, X, ArrowRight, Zap } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default passcodes accepted: 'bishnoi2026', 'admin123', 'admin', 'bishnoi'
    const trimmed = passcode.trim().toLowerCase();
    if (
      trimmed === 'bishnoi2026' ||
      trimmed === 'admin123' ||
      trimmed === 'admin' ||
      trimmed === 'bishnoi'
    ) {
      onLoginSuccess();
      onClose();
    } else {
      setErrorMsg('Invalid passcode. Use demo passcode "bishnoi2026" or click Quick Login below.');
    }
  };

  const handleQuickLogin = () => {
    onLoginSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Admin Panel Access</h3>
            <p className="text-xs text-slate-400">Bishnoi App Studio Management Console</p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Admin Passcode
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter passcode (e.g. bishnoi2026)"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setErrorMsg(null);
                }}
                className="w-full pl-9 pr-3 py-2.5 text-xs font-mono bg-slate-950 border border-slate-800 text-white rounded-xl focus:outline-none focus:border-amber-400"
                autoFocus
              />
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex justify-between">
              <span>Standard passcode: <strong className="text-amber-400">bishnoi2026</strong></span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-xs rounded-xl shadow-md transition active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Verify & Enter Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* 1-Click Demo Login */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <div className="text-center mb-2 text-[11px] text-slate-400">
            Evaluating or testing without typing?
          </div>
          <button
            type="button"
            onClick={handleQuickLogin}
            className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>1-Click Instant Demo Login</span>
          </button>
        </div>
      </div>
    </div>
  );
};
