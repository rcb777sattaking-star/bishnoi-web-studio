import { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, Trophy, Flame } from 'lucide-react';

const COLORS = [
  { id: 'red', bg: 'bg-rose-500', border: 'border-rose-400', glow: 'shadow-rose-500/40' },
  { id: 'blue', bg: 'bg-sky-500', border: 'border-sky-400', glow: 'shadow-sky-500/40' },
  { id: 'green', bg: 'bg-emerald-500', border: 'border-emerald-400', glow: 'shadow-emerald-500/40' },
  { id: 'yellow', bg: 'bg-amber-400', border: 'border-amber-300', glow: 'shadow-amber-400/40' },
  { id: 'purple', bg: 'bg-purple-500', border: 'border-purple-400', glow: 'shadow-purple-500/40' },
];

const GRID_SIZE = 6;

function playSound(freq: number, type: OscillatorType = 'sine') {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {
    // Audio not allowed or unavailable
  }
}

export function ColorBlastDemo() {
  const [grid, setGrid] = useState<number[][]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(20);
  const [target] = useState(600);
  const [combo, setCombo] = useState(0);

  const initGrid = () => {
    const newGrid: number[][] = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row: number[] = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        row.push(Math.floor(Math.random() * COLORS.length));
      }
      newGrid.push(row);
    }
    setGrid(newGrid);
    setScore(0);
    setMoves(20);
    setCombo(0);
  };

  useEffect(() => {
    initGrid();
  }, []);

  const findConnected = (r: number, c: number, colorId: number, visited: Set<string>): [number, number][] => {
    const key = `${r},${c}`;
    if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return [];
    if (visited.has(key) || grid[r][c] !== colorId) return [];

    visited.add(key);
    const result: [number, number][] = [[r, c]];

    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    for (const [dr, dc] of dirs) {
      result.push(...findConnected(r + dr, c + dc, colorId, visited));
    }
    return result;
  };

  const handleTileClick = (r: number, c: number) => {
    if (moves <= 0) return;
    const colorId = grid[r][c];
    const visited = new Set<string>();
    const cluster = findConnected(r, c, colorId, visited);

    if (cluster.length >= 2) {
      playSound(280 + cluster.length * 40, 'triangle');
      const pts = cluster.length * 15 + combo * 10;
      setScore(s => s + pts);
      setMoves(m => m - 1);
      setCombo(cb => cb + 1);

      // Create new grid with blown pieces dropping
      const newGrid = grid.map(row => [...row]);
      for (const [cr, cc] of cluster) {
        newGrid[cr][cc] = -1; // marked empty
      }

      // Drop columns down
      for (let col = 0; col < GRID_SIZE; col++) {
        const remaining: number[] = [];
        for (let row = GRID_SIZE - 1; row >= 0; row--) {
          if (newGrid[row][col] !== -1) {
            remaining.push(newGrid[row][col]);
          }
        }
        // fill top with new random
        while (remaining.length < GRID_SIZE) {
          remaining.push(Math.floor(Math.random() * COLORS.length));
        }
        for (let row = GRID_SIZE - 1; row >= 0; row--) {
          newGrid[row][col] = remaining[GRID_SIZE - 1 - row];
        }
      }

      setGrid(newGrid);
    } else {
      playSound(150, 'sawtooth');
      setCombo(0);
    }
  };

  const isWon = score >= target;
  const isOver = moves <= 0 && !isWon;

  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">स्कोर (Score)</p>
          <p className="text-xl font-black text-amber-400">{score}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">टारगेट (Target)</p>
          <p className="text-xl font-black text-slate-200">{target}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium">बाकी चालें (Moves)</p>
          <p className={`text-xl font-black ${moves <= 5 ? 'text-rose-400 animate-pulse' : 'text-cyan-400'}`}>
            {moves}
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
          <p className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-400" /> कॉम्बो
          </p>
          <p className="text-xl font-black text-orange-400">{combo}x</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-2">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>प्रोग्रेस</span>
          <span>{Math.min(100, Math.round((score / target) * 100))}%</span>
        </div>
        <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${Math.min(100, (score / target) * 100)}%` }}
          />
        </div>
      </div>

      {/* Playfield */}
      <div className="relative bg-slate-950 p-3 rounded-xl border border-slate-800 max-w-sm mx-auto shadow-2xl">
        <div className="grid grid-cols-6 gap-2 aspect-square">
          {grid.map((row, r) =>
            row.map((colorIdx, c) => {
              const color = COLORS[colorIdx] || COLORS[0];
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleTileClick(r, c)}
                  disabled={moves <= 0}
                  className={`aspect-square rounded-lg ${color.bg} border-2 ${color.border} shadow-lg ${color.glow} hover:scale-105 active:scale-95 transition-transform flex items-center justify-center relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/40 shadow-inner" />
                </button>
              );
            })
          )}
        </div>

        {/* Win/Lose Overlay */}
        {(isWon || isOver) && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-6 text-center">
            {isWon ? (
              <>
                <Trophy className="w-14 h-14 text-amber-400 animate-bounce mb-2" />
                <h3 className="text-2xl font-black text-amber-300">शानदार जीत! (Victory)</h3>
                <p className="text-slate-300 text-sm mt-1">आपने {score} स्कोर बना कर टारगेट पूरा कर लिया!</p>
              </>
            ) : (
              <>
                <Sparkles className="w-12 h-12 text-rose-400 mb-2" />
                <h3 className="text-2xl font-black text-rose-400">चालें समाप्त!</h3>
                <p className="text-slate-300 text-sm mt-1">स्कोर: {score} / {target}</p>
              </>
            )}
            <button
              onClick={initGrid}
              className="mt-4 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-bold rounded-lg shadow-lg flex items-center gap-2 text-sm"
            >
              <RotateCcw className="w-4 h-4" /> पुनः खेलें (Play Again)
            </button>
          </div>
        )}
      </div>

      {/* Control Footer */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-lg p-3">
        <span>नियम: एक जैसे 2 या अधिक रंगों के ब्लॉक पर टैप करके ब्लास्ट करें।</span>
        <button
          onClick={initGrid}
          className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> रीसेट
        </button>
      </div>
    </div>
  );
}
