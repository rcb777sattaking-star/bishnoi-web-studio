import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Award } from 'lucide-react';

interface BoxStackerGameProps {
  onGameOver?: (score: number) => void;
}

interface PlacedBox {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export const BoxStackerGame: React.FC<BoxStackerGameProps> = ({ onGameOver }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('bishnoi_stacker_high_score') || '0', 10);
  });
  const [combo, setCombo] = useState(0);
  const [message, setMessage] = useState('Tap or Spacebar to Drop Carton');

  // Game loop references
  const craneXRef = useRef(100);
  const craneSpeedRef = useRef(3.5);
  const craneDirRef = useRef(1);
  const currentBoxRef = useRef({
    width: 90,
    height: 38,
    color: '#d97706',
  });
  const placedBoxesRef = useRef<PlacedBox[]>([]);
  const animFrameRef = useRef<number | null>(null);

  const CANVAS_WIDTH = 420;
  const CANVAS_HEIGHT = 480;
  const BASE_Y = 430;
  const PALLET_WIDTH = 180;
  const PALLET_X = (CANVAS_WIDTH - PALLET_WIDTH) / 2;

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setCombo(0);
    setMessage('Drop cartons onto the pallet!');
    craneXRef.current = 60;
    craneSpeedRef.current = 3.5;
    craneDirRef.current = 1;
    currentBoxRef.current = { width: 90, height: 38, color: '#d97706' };
    placedBoxesRef.current = [
      {
        x: PALLET_X,
        y: BASE_Y,
        width: PALLET_WIDTH,
        height: 20,
        color: '#78350f', // wooden pallet
      },
    ];
  };

  const dropBox = () => {
    if (gameState !== 'playing') return;

    const topBox = placedBoxesRef.current[placedBoxesRef.current.length - 1];
    const boxX = craneXRef.current;
    const boxW = currentBoxRef.current.width;
    const boxH = currentBoxRef.current.height;
    const targetY = topBox.y - boxH;

    // Check overlap with the box immediately below
    const leftOverlap = Math.max(boxX, topBox.x);
    const rightOverlap = Math.min(boxX + boxW, topBox.x + topBox.width);
    const overlapWidth = rightOverlap - leftOverlap;

    if (overlapWidth <= 6) {
      // Complete miss or topple!
      setGameState('gameover');
      setMessage('Carton fell off! Stack toppled.');
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('bishnoi_stacker_high_score', score.toString());
      }
      if (onGameOver) onGameOver(score);
      return;
    }

    // Check for near-perfect alignment bonus
    const isPerfect = Math.abs(boxX - topBox.x) < 4;
    let newCombo = combo;
    if (isPerfect) {
      newCombo = combo + 1;
      setCombo(newCombo);
      setMessage(`PERFECT DROP! x${newCombo} Combo!`);
    } else {
      newCombo = 0;
      setCombo(0);
      setMessage('Good drop! Keep stacking.');
    }

    // Trim overhanging edge for realistic stacking or keep trimmed width
    const trimmedWidth = Math.max(26, overlapWidth);
    const newBoxX = boxX < topBox.x ? topBox.x : boxX;

    placedBoxesRef.current.push({
      x: newBoxX,
      y: targetY,
      width: trimmedWidth,
      height: boxH,
      color: placedBoxesRef.current.length % 2 === 0 ? '#b45309' : '#d97706',
    });

    const newScore = score + 10 + newCombo * 5;
    setScore(newScore);

    // Speed up slightly as stack climbs
    craneSpeedRef.current = Math.min(7.5, 3.5 + placedBoxesRef.current.length * 0.25);
    currentBoxRef.current.width = trimmedWidth;

    // Camera shift if stack exceeds halfway up
    if (targetY < 160) {
      const shiftY = 38;
      placedBoxesRef.current.forEach((b) => (b.y += shiftY));
    }
  };

  // Keyboard control
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (gameState === 'playing') {
          dropBox();
        } else {
          startGame();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, score, combo]);

  // Main canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Warehouse background wall & floor
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Subtle warehouse grid lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_WIDTH; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
      }

      // Warehouse ground floor
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, BASE_Y + 20, CANVAS_WIDTH, CANVAS_HEIGHT - (BASE_Y + 20));

      // Crane girder top bar
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 20, CANVAS_WIDTH, 14);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, 22, CANVAS_WIDTH, 2);

      // Draw all placed boxes
      placedBoxesRef.current.forEach((b, index) => {
        if (index === 0) {
          // Pallet
          ctx.fillStyle = '#92400e';
          ctx.fillRect(b.x, b.y, b.width, b.height);
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 2;
          ctx.strokeRect(b.x, b.y, b.width, b.height);
          // Pallet slats
          ctx.fillStyle = '#451a03';
          ctx.fillRect(b.x + 12, b.y + 6, b.width - 24, 8);
        } else {
          // Corrugated Carton box
          ctx.fillStyle = b.color;
          ctx.fillRect(b.x, b.y, b.width, b.height);

          // Box borders & ply tape
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(b.x, b.y, b.width, b.height);

          // Bishnoi tape stripe down the middle
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(b.x + b.width / 2 - 4, b.y, 8, b.height);

          // Fragile / Arrow icon marker
          if (b.width > 40) {
            ctx.fillStyle = '#451a03';
            ctx.font = '9px monospace';
            ctx.fillText('↑ BISHNOI', b.x + 6, b.y + b.height / 2 + 3);
          }
        }
      });

      // Update and draw moving crane and active box
      if (gameState === 'playing') {
        craneXRef.current += craneSpeedRef.current * craneDirRef.current;
        const boxW = currentBoxRef.current.width;
        if (craneXRef.current + boxW >= CANVAS_WIDTH - 20) {
          craneDirRef.current = -1;
        } else if (craneXRef.current <= 20) {
          craneDirRef.current = 1;
        }

        const boxX = craneXRef.current;
        const boxY = 65;

        // Crane cable
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(boxX + boxW / 2, 34);
        ctx.lineTo(boxX + boxW / 2, boxY);
        ctx.stroke();

        // Crane hook trolley
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(boxX + boxW / 2 - 12, 28, 24, 10);

        // Active swinging box
        ctx.fillStyle = currentBoxRef.current.color;
        ctx.fillRect(boxX, boxY, boxW, currentBoxRef.current.height);
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2;
        ctx.strokeRect(boxX, boxY, boxW, currentBoxRef.current.height);

        // Active box tape
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(boxX + boxW / 2 - 4, boxY, 8, currentBoxRef.current.height);

        // Guide shadow line
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.2)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(boxX + boxW / 2, boxY + currentBoxRef.current.height);
        ctx.lineTo(boxX + boxW / 2, CANVAS_HEIGHT);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [gameState]);

  return (
    <div className="flex flex-col items-center select-none bg-slate-900 rounded-2xl p-4 text-white shadow-xl max-w-lg mx-auto">
      {/* Top Status & Scoreboard */}
      <div className="w-full flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-xs text-slate-400">Score</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-400">
              {score}
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="text-xs text-slate-400">Stack Height</div>
          <div className="text-base font-semibold font-mono tabular-nums text-slate-200">
            {placedBoxesRef.current.length > 0 ? placedBoxesRef.current.length - 1 : 0} Boxes
          </div>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="text-xs text-slate-400">High Score</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
              {highScore}
            </div>
          </div>
          <Trophy className="w-5 h-5 text-emerald-400" />
        </div>
      </div>

      {/* Main Game Canvas */}
      <div
        className="relative rounded-xl overflow-hidden cursor-pointer border border-slate-700 bg-slate-950 shadow-inner"
        onClick={() => {
          if (gameState === 'playing') dropBox();
          else startGame();
        }}
      >
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="block w-full max-w-[420px] h-[380px] sm:h-[440px] touch-none"
        />

        {/* Message banner */}
        <div className="absolute top-12 left-0 right-0 text-center pointer-events-none">
          <span className="bg-slate-900/80 backdrop-blur-sm text-xs font-medium text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 shadow">
            {message}
          </span>
        </div>

        {/* Overlay screens */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h4 className="text-xl font-bold text-white mb-2">Bishnoi Box Stacker</h4>
            <p className="text-xs text-slate-300 max-w-xs mb-5">
              Stack heavy-duty corrugated cartons onto the pallet without dropping them. Tap or press Space to drop!
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Start Game
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mb-2">
              <Trophy className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-1">Stack Toppled!</h4>
            <div className="text-2xl font-bold font-mono text-amber-400 mb-1">{score} Pts</div>
            <p className="text-xs text-slate-300 mb-4">
              Height achieved: {placedBoxesRef.current.length - 1} cartons
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>

      {/* Touch action button for mobile users */}
      <div className="w-full mt-3 flex gap-2">
        {gameState === 'playing' ? (
          <button
            onClick={dropBox}
            className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold text-base rounded-xl shadow transition active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>📦 DROP CARTON NOW</span>
          </button>
        ) : (
          <button
            onClick={startGame}
            className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-base rounded-xl shadow transition active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" /> Start Stacking
          </button>
        )}
      </div>
    </div>
  );
};
