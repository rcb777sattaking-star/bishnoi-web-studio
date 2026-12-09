import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Award, Gauge, ArrowLeft, ArrowRight, Zap } from 'lucide-react';

export const CarDrivingDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('bishnoi_driving_high_score') || '0', 10);
  });
  const [distanceKm, setDistanceKm] = useState(0);
  const [speedKmh, setSpeedKmh] = useState(75);

  const CANVAS_WIDTH = 380;
  const CANVAS_HEIGHT = 440;
  const LANE_WIDTH = 90;
  const ROAD_LEFT = (CANVAS_WIDTH - LANE_WIDTH * 3) / 2;

  // Refs for animation loop
  const playerXRef = useRef(ROAD_LEFT + LANE_WIDTH + 20);
  const playerLaneRef = useRef(1); // 0 = left, 1 = middle, 2 = right
  const roadOffsetRef = useRef(0);
  const obstaclesRef = useRef<
    { x: number; y: number; width: number; height: number; type: 'car' | 'cone'; color: string }[]
  >([]);
  const animFrameRef = useRef<number | null>(null);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setDistanceKm(0);
    setSpeedKmh(75);
    playerLaneRef.current = 1;
    playerXRef.current = ROAD_LEFT + LANE_WIDTH + 20;
    roadOffsetRef.current = 0;
    obstaclesRef.current = [
      { x: ROAD_LEFT + 25, y: -100, width: 40, height: 65, type: 'car', color: '#3b82f6' },
      { x: ROAD_LEFT + LANE_WIDTH * 2 + 30, y: -280, width: 30, height: 30, type: 'cone', color: '#f97316' },
    ];
  };

  const steerLeft = () => {
    if (gameState !== 'playing') return;
    if (playerLaneRef.current > 0) {
      playerLaneRef.current -= 1;
      playerXRef.current = ROAD_LEFT + playerLaneRef.current * LANE_WIDTH + 20;
    }
  };

  const steerRight = () => {
    if (gameState !== 'playing') return;
    if (playerLaneRef.current < 2) {
      playerLaneRef.current += 1;
      playerXRef.current = ROAD_LEFT + playerLaneRef.current * LANE_WIDTH + 20;
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        steerLeft();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        steerRight();
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (gameState !== 'playing') startGame();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Main game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Grass roadside borders
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Asphalt Road
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(ROAD_LEFT, 0, LANE_WIDTH * 3, CANVAS_HEIGHT);

      // Road shoulder curbing (white & red stripes)
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(ROAD_LEFT - 6, 0, 6, CANVAS_HEIGHT);
      ctx.fillRect(ROAD_LEFT + LANE_WIDTH * 3, 0, 6, CANVAS_HEIGHT);

      // Moving road dashed lane lines
      if (gameState === 'playing') {
        roadOffsetRef.current = (roadOffsetRef.current + 7) % 40;
      }

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.setLineDash([20, 20]);
      ctx.lineDashOffset = -roadOffsetRef.current;

      // Lane line 1
      ctx.beginPath();
      ctx.moveTo(ROAD_LEFT + LANE_WIDTH, 0);
      ctx.lineTo(ROAD_LEFT + LANE_WIDTH, CANVAS_HEIGHT);
      ctx.stroke();

      // Lane line 2
      ctx.beginPath();
      ctx.moveTo(ROAD_LEFT + LANE_WIDTH * 2, 0);
      ctx.lineTo(ROAD_LEFT + LANE_WIDTH * 2, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.setLineDash([]);

      // Update & Render Obstacles
      if (gameState === 'playing') {
        obstaclesRef.current.forEach((obs) => {
          obs.y += 5.5;

          // Check collision with player car
          const playerY = CANVAS_HEIGHT - 95;
          const playerW = 44;
          const playerH = 75;

          const collides =
            playerXRef.current < obs.x + obs.width &&
            playerXRef.current + playerW > obs.x &&
            playerY < obs.y + obs.height &&
            playerY + playerH > obs.y;

          if (collides) {
            setGameState('gameover');
            setScore((s) => {
              if (s > highScore) {
                setHighScore(s);
                localStorage.setItem('bishnoi_driving_high_score', s.toString());
              }
              return s;
            });
          }
        });

        // Recycle obstacles that drove off bottom
        obstaclesRef.current = obstaclesRef.current.filter((obs) => obs.y < CANVAS_HEIGHT + 50);

        if (obstaclesRef.current.length < 3 && Math.random() < 0.035) {
          const randomLane = Math.floor(Math.random() * 3);
          const isCar = Math.random() > 0.4;
          const colors = ['#2563eb', '#dc2626', '#16a34a', '#9333ea'];
          obstaclesRef.current.push({
            x: ROAD_LEFT + randomLane * LANE_WIDTH + (isCar ? 25 : 35),
            y: -100,
            width: isCar ? 40 : 24,
            height: isCar ? 65 : 24,
            type: isCar ? 'car' : 'cone',
            color: isCar ? colors[Math.floor(Math.random() * colors.length)] : '#f97316',
          });
        }

        // Increment score & distance
        setScore((s) => s + 1);
        setDistanceKm((d) => Number((d + 0.015).toFixed(2)));
      }

      // Draw Obstacles
      obstaclesRef.current.forEach((obs) => {
        if (obs.type === 'car') {
          ctx.fillStyle = obs.color;
          ctx.beginPath();
          ctx.roundRect(obs.x, obs.y, obs.width, obs.height, 6);
          ctx.fill();

          // Windshield
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(obs.x + 5, obs.y + 16, obs.width - 10, 14);

          // Headlights
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(obs.x + 4, obs.y + obs.height - 4, 8, 4);
          ctx.fillRect(obs.x + obs.width - 12, obs.y + obs.height - 4, 8, 4);
        } else {
          // Traffic Cone
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.arc(obs.x + obs.width / 2, obs.y + obs.height / 2, obs.width / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(obs.x + obs.width / 2, obs.y + obs.height / 2, obs.width / 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw Player Delivery Truck
      const px = playerXRef.current;
      const py = CANVAS_HEIGHT - 95;

      // Truck Body
      ctx.fillStyle = '#d97706'; // Amber truck
      ctx.beginPath();
      ctx.roundRect(px, py, 44, 75, 8);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Windshield & Roof
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px + 6, py + 18, 32, 16);

      // Cargo boxes on back
      ctx.fillStyle = '#92400e';
      ctx.fillRect(px + 4, py + 40, 36, 28);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 8, py + 44, 12, 10);
      ctx.strokeRect(px + 24, py + 44, 12, 10);

      // Headlight Beams
      ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
      ctx.beginPath();
      ctx.moveTo(px + 8, py);
      ctx.lineTo(px - 10, py - 90);
      ctx.lineTo(px + 54, py - 90);
      ctx.lineTo(px + 36, py);
      ctx.fill();

      // Taillights
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(px + 4, py + 71, 8, 4);
      ctx.fillRect(px + 32, py + 71, 8, 4);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [gameState]);

  return (
    <div className="flex flex-col items-center select-none bg-slate-900 rounded-2xl p-4 text-white shadow-xl max-w-lg mx-auto">
      {/* Top Status & Speedometer */}
      <div className="w-full flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-xs text-slate-400">Score</div>
            <div className="text-lg font-bold font-mono text-amber-400 tabular-nums">{score}</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 rounded-lg text-xs font-mono">
          <Gauge className="w-4 h-4 text-emerald-400" />
          <span>{speedKmh} km/h</span>
          <span className="text-slate-400">·</span>
          <span>{distanceKm} km</span>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="text-xs text-slate-400">Record</div>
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
            <h4 className="text-xl font-bold text-white mb-2">Highway Car Driving Simulator</h4>
            <p className="text-xs text-slate-300 max-w-xs mb-5">
              Steer your Bishnoi delivery truck, dodge oncoming cars and road cones. Use Left/Right buttons or arrow keys!
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Start Driving
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center">
            <h4 className="text-xl font-bold text-red-400 mb-1">Crash on Highway!</h4>
            <div className="text-2xl font-bold font-mono text-amber-400 mb-1">{score} Pts</div>
            <p className="text-xs text-slate-300 mb-4">
              Distance covered: {distanceKm} km
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Drive Again
            </button>
          </div>
        )}
      </div>

      {/* Steering Buttons for mobile touch controls */}
      <div className="w-full mt-3 flex gap-3">
        <button
          onClick={steerLeft}
          className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-white font-bold text-sm rounded-xl border border-slate-700 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" /> Steer Left
        </button>

        <button
          onClick={steerRight}
          className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 active:bg-amber-500 active:text-slate-950 text-white font-bold text-sm rounded-xl border border-slate-700 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          Steer Right <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
