import { useState, useEffect, useRef } from 'react';
import { Zap, RotateCcw, Trophy, Flame } from 'lucide-react';

function playTapSound(freq = 440) {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch {
    // Ignore audio errors
  }
}

export function TurboTapDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [taps, setTaps] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('bishnoi_turbo_tap_high') || '0', 10);
  });
  const [frenzy, setFrenzy] = useState(false);
  const [recentHits, setRecentHits] = useState<number[]>([]);
  const tapIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    let timer: number | null = null;
    if (isPlaying && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            setIsPlaying(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, timeLeft]);

  useEffect(() => {
    if (!isPlaying && timeLeft === 0) {
      if (taps > highScore) {
        setHighScore(taps);
        localStorage.setItem('bishnoi_turbo_tap_high', taps.toString());
      }
    }
  }, [isPlaying, timeLeft, taps, highScore]);

  const startGame = () => {
    setTaps(0);
    setTimeLeft(20);
    setIsPlaying(true);
    setFrenzy(false);
    setRecentHits([]);
  };

  const handleTap = () => {
    if (!isPlaying) {
      startGame();
    }

    const now = Date.now();
    setRecentHits(prev => [...prev.filter(t => now - t < 1000), now]);
    const currentCps = recentHits.length + 1;

    const isCrit = Math.random() < 0.15;
    const increment = isCrit ? (frenzy ? 4 : 2) : (frenzy ? 2 : 1);

    setTaps(prev => prev + increment);

    if (currentCps >= 8) {
      setFrenzy(true);
      playTapSound(680 + Math.random() * 120);
    } else {
      playTapSound(380 + Math.random() * 100);
    }
  };

  const cps = (recentHits.length).toFixed(1);

  return (
    <div className="space-y-4">
      {/* Top Indicators */}
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">टैप स्कोर (Score)</p>
          <p className="text-xl font-black text-rose-400">{taps}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">समय (Time)</p>
          <p className={`text-xl font-black ${timeLeft <= 5 ? 'text-amber-400 animate-pulse' : 'text-slate-200'}`}>
            {timeLeft}s
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">स्पीड (CPS)</p>
          <p className="text-xl font-black text-cyan-400">{cps}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">हाई रिकॉर्ड</p>
          <p className="text-xl font-black text-amber-400 flex items-center justify-center gap-1">
            <Trophy className="w-3.5 h-3.5" /> {highScore}
          </p>
        </div>
      </div>

      {/* Turbo Frenzy Banner */}
      <div className={`p-2 rounded-lg text-center font-bold text-xs flex items-center justify-center gap-2 transition-all ${
        frenzy
          ? 'bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 text-white animate-pulse shadow-lg shadow-rose-500/20'
          : 'bg-slate-900 border border-slate-800 text-slate-400'
      }`}>
        <Flame className={`w-4 h-4 ${frenzy ? 'text-amber-200 animate-spin' : 'text-slate-500'}`} />
        <span>{frenzy ? '🔥 टर्बो फ्रेंजी एक्टिव! (2X - 4X पॉइंट्स)' : '8+ टैप/सेकंड की गति बनाएं फ्रेंजी मोड अनलॉक करने के लिए!'}</span>
      </div>

      {/* Tap Pad Area */}
      <div className="flex flex-col items-center justify-center py-6">
        <button
          onClick={handleTap}
          disabled={!isPlaying && timeLeft === 0}
          className={`w-48 h-48 rounded-full border-4 flex flex-col items-center justify-center select-none cursor-pointer transition-transform active:scale-90 shadow-2xl relative overflow-hidden group ${
            frenzy
              ? 'bg-gradient-to-tr from-rose-600 via-amber-500 to-rose-500 border-amber-300 shadow-rose-500/50'
              : 'bg-gradient-to-tr from-indigo-600 to-rose-600 border-indigo-400 shadow-indigo-500/30'
          }`}
        >
          <Zap className="w-12 h-12 text-white mb-1 animate-pulse" />
          <span className="text-xl font-black text-white tracking-wider">
            {isPlaying ? 'TAP FAST!' : timeLeft === 0 ? 'TIME UP!' : 'START!'}
          </span>
          <span className="text-[11px] text-white/80 font-medium mt-1">
            {isPlaying ? 'जितनी तेज हो सके टैप करें' : 'टैप करके शुरू करें'}
          </span>
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-lg p-3">
        <span>20 सेकंड में अधिकतम टैप करके नया हाई स्कोर बनाएं।</span>
        <button
          onClick={startGame}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-semibold flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> रीस्टार्ट
        </button>
      </div>
    </div>
  );
}
