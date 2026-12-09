import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Award, Flame, ArrowLeft, ArrowRight, Zap } from 'lucide-react';

export const DriftRacerDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('bishnoi_drift_high_score') || '0', 10);
  });
  const [driftMultiplier, setDriftMultiplier] = useState(1);
  const [speedKmh, setSpeedKmh] = useState(110);
  const [nitroAvailable, setNitroAvailable] = useState(3);

  const CANVAS_WIDTH = 380;
  const CANVAS_HEIGHT = 440;
  const ROAD_WIDTH = 260;
  const ROAD_X = (CANVAS_WIDTH - ROAD_WIDTH) / 2;

  // Refs for game loop
  const carXRef = useRef(CANVAS_WIDTH / 2);
  const carAngleRef = useRef(0);
  const roadCurveRef = useRef(0);
  const curveTimerRef = useRef(0);
  const isDriftingRef = useRef(false);
  const coinsRef = useRef<{ x: number; y: number }[]>([]);
  const skidsRef = useRef<{ x: number; y: number; angle: number }[]>([]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setDriftMultiplier(1);
    setSpeedKmh(110);
    setNitroAvailable(3);
    carXRef.current = CANVAS_WIDTH / 2;
    carAngleRef.current = 0;
    roadCurveRef.current = 0;
    coinsRef.current = [
      { x: CANVAS_WIDTH / 2, y: -60 },
      { x: CANVAS_WIDTH / 2 - 40, y: -180 },
      { x: CANVAS_WIDTH / 2 + 50, y: -300 },
    ];
    skidsRef.current = [];
  };

  const steer = (dir: number) => {
    if (gameState !== 'playing') return;
    carXRef.current += dir * 18;
    carAngleRef.current = dir * 0.28;
    isDriftingRef.current = true;
    setTimeout(() => {
      isDriftingRef.current = false;
      carAngleRef.current = 0;
    }, 250);
  };

  const triggerNitro = () => {
    if (nitroAvailable <= 0 || gameState !== 'playing') return;
    setNitroAvailable((n) => n - 1);
    setSpeedKmh(165);
    setScore((s) => s + 50);
    setTimeout(() => setSpeedKmh(110), 1200);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault();
        steer(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault();
        steer(1);
      } else if (e.code === 'Space' || e.key === 'Shift') {
        e.preventDefault();
        if (gameState === 'playing') triggerNitro();
        else startGame();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameState, nitroAvailable]);

  // Main canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Grass curbs
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Curve drift shift
      curveTimerRef.current += 0.02;
      const roadOffset = Math.sin(curveTimerRef.current) * 35;

      // Asphalt track
      ctx.fillStyle = '#1e1b4b'; // Deep violet/asphalt night street
      ctx.fillRect(ROAD_X + roadOffset, 0, ROAD_WIDTH, CANVAS_HEIGHT);

      // Curbs red/white stripes
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(ROAD_X + roadOffset - 8, 0, 8, CANVAS_HEIGHT);
      ctx.fillRect(ROAD_X + roadOffset + ROAD_WIDTH, 0, 8, CANVAS_HEIGHT);

      // Draw Skid marks
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      skidsRef.current.forEach((s) => {
        ctx.fillRect(s.x, s.y, 6, 12);
        s.y += 6;
      });
      skidsRef.current = skidsRef.current.filter((s) => s.y < CANVAS_HEIGHT + 30);

      // Moving road center dashed line
      ctx.strokeStyle = '#f43f5e'; // Crimson neon line
      ctx.lineWidth = 3;
      ctx.setLineDash([25, 20]);
      ctx.lineDashOffset = -(Date.now() / 15);
      ctx.beginPath();
      ctx.moveTo(ROAD_X + roadOffset + ROAD_WIDTH / 2, 0);
      ctx.lineTo(ROAD_X + roadOffset + ROAD_WIDTH / 2, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.setLineDash([]);

      // Update & Render Coins
      if (gameState === 'playing') {
        coinsRef.current.forEach((coin) => {
          coin.y += 6;

          // Check pickup
          const dx = Math.abs(carXRef.current - coin.x);
          const dy = Math.abs(CANVAS_HEIGHT - 90 - coin.y);
          if (dx < 30 && dy < 30) {
            setScore((s) => s + 10 * driftMultiplier);
            coin.y = -80;
            coin.x = ROAD_X + roadOffset + 40 + Math.random() * (ROAD_WIDTH - 80);
          }
        });

        // Check if car fell off road curbs
        const currentRoadLeft = ROAD_X + roadOffset;
        const currentRoadRight = currentRoadLeft + ROAD_WIDTH;
        if (carXRef.current < currentRoadLeft + 15 || carXRef.current > currentRoadRight - 15) {
          setGameState('gameover');
          setScore((s) => {
            if (s > highScore) {
              setHighScore(s);
              localStorage.setItem('bishnoi_drift_high_score', s.toString());
            }
            return s;
          });
        }

        // Add skids if drifting
        if (isDriftingRef.current) {
          skidsRef.current.push({
            x: carXRef.current - 14,
            y: CANVAS_HEIGHT - 70,
            angle: carAngleRef.current,
          });
          skidsRef.current.push({
            x: carXRef.current + 14,
            y: CANVAS_HEIGHT - 70,
            angle: carAngleRef.current,
          });
        }
      }

      // Draw Coins
      coinsRef.current.forEach((coin) => {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(coin.x, coin.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('$', coin.x - 3, coin.y + 3);
      });

      // Draw Drift Sports Car
      const carX = carXRef.current;
      const carY = CANVAS_HEIGHT - 90;

      ctx.save();
      ctx.translate(carX, carY);
      ctx.rotate(carAngleRef.current);

      // Car body (Crimson / Red Racer)
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.roundRect(-18, -32, 36, 64, 8);
      ctx.fill();
      ctx.strokeStyle = '#881337';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Black windshield
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-14, -14, 28, 16);

      // Racing Stripes
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3, -32, 6, 64);

      // Rear Spoiler
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-18, 22, 36, 6);

      // Headlight Beams
      ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.beginPath();
      ctx.moveTo(-10, -32);
      ctx.lineTo(-24, -110);
      ctx.lineTo(24, -110);
      ctx.lineTo(10, -32);
      ctx.fill();

      // Taillights
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-14, 28, 6, 3);
      ctx.fillRect(8, 28, 6, 3);

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [gameState, driftMultiplier]);

  return (
    <div className="flex flex-col items-center select-none bg-slate-900 rounded-2xl p-4 text-white shadow-xl max-w-lg mx-auto">
      {/* Top Status */}
      <div className="w-full flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-rose-400" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase">Drift Score</div>
            <div className="text-lg font-bold font-mono text-rose-400 tabular-nums">{score}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-lg text-xs font-mono">
          <span className="text-amber-400 font-bold">{speedKmh} KM/H</span>
          <span className="text-slate-500">·</span>
          <span className="text-cyan-400 font-bold">⚡ x{nitroAvailable} Nitro</span>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="text-[10px] text-slate-400 uppercase">High Score</div>
            <div className="text-lg font-bold font-mono text-emerald-400 tabular-nums">
              {highScore}
            </div>
          </div>
          <Trophy className="w-5 h-5 text-emerald-400" />
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-inner">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="block w-full max-w-[380px] h-[360px] sm:h-[400px] touch-none"
        />

        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-2">
              <Flame className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-1">स्ट्रीट ड्रिफ्ट रेसर (Street Drift)</h4>
            <p className="text-xs text-slate-300 max-w-xs mb-4">
              Steer through highway curves, drift cleanly inside curbs and collect coins. Tap Nitro for speed bursts!
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer text-xs"
            >
              <Play className="w-4 h-4 fill-current" /> Start Drift Race
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h4 className="text-xl font-bold text-rose-400 mb-1">Off-Track Drift Crash!</h4>
            <div className="text-2xl font-bold font-mono text-amber-400 mb-1">{score} Pts</div>
            <p className="text-xs text-slate-300 mb-4">You drifted into the roadside barrier!</p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer text-xs"
            >
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}
      </div>

      {/* Touch Buttons */}
      <div className="w-full mt-3 grid grid-cols-3 gap-2">
        <button
          onClick={() => steer(-1)}
          className="py-3 bg-slate-800 hover:bg-slate-700 active:bg-rose-600 text-white font-bold text-xs rounded-xl border border-slate-700 transition flex items-center justify-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Drift Left
        </button>

        <button
          onClick={triggerNitro}
          disabled={nitroAvailable <= 0}
          className="py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
        >
          <Zap className="w-4 h-4" /> Nitro ({nitroAvailable})
        </button>

        <button
          onClick={() => steer(1)}
          className="py-3 bg-slate-800 hover:bg-slate-700 active:bg-rose-600 text-white font-bold text-xs rounded-xl border border-slate-700 transition flex items-center justify-center gap-1 cursor-pointer"
        >
          Drift Right <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
