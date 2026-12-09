import React, { useState, useEffect } from 'react';
import { Timer, Zap, CheckCircle2, XCircle, RotateCcw, Trophy, Award } from 'lucide-react';

interface Question {
  id: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: 'A client orders 40 bundles of 25 pieces each at ₹34.0 per box. How many total boxes are produced?',
    options: ['800 boxes', '1,000 boxes', '1,250 boxes', '1,400 boxes'],
    correctIndex: 1,
    explanation: '40 bundles × 25 pcs = 1,000 total boxes.',
  },
  {
    id: 2,
    prompt: 'Which ply structure is standard for fresh fruit shippers (e.g. Kinnow / Apple harvest)?',
    options: ['Single-face Kraft', '3-Ply Light Box', '5-Ply Fluted Master Shipper', '12-Ply Rigid Board'],
    correctIndex: 2,
    explanation: '5-Ply fluted corrugated board provides moisture resistance & stack stability.',
  },
  {
    id: 3,
    prompt: 'Invoice Total: ₹68,000. Client paid ₹40,000 advance in cash. What is the remaining balance due?',
    options: ['₹28,000', '₹32,000', '₹24,000', '₹18,000'],
    correctIndex: 0,
    explanation: '₹68,000 - ₹40,000 = ₹28,000 balance due.',
  },
  {
    id: 4,
    prompt: 'If 3-Ply Mithai boxes cost ₹11.2 per piece, what is the cost of 1 bundle containing 100 boxes?',
    options: ['₹840', '₹1,020', '₹1,120', '₹1,240'],
    correctIndex: 2,
    explanation: '100 pcs × ₹11.20 = ₹1,120 per bundle.',
  },
  {
    id: 5,
    prompt: 'Which tool is essential for checking high-burst-factor heavy duty corrugated board strength?',
    options: ['GSM Paper Scale & Bursting Tester', 'Sewing Machine', 'Curtain Draw Cord', 'Wood Chisel'],
    correctIndex: 0,
    explanation: 'Bursting Strength Tester (BF) determines board load endurance.',
  },
  {
    id: 6,
    prompt: 'Order: 6,000 courier cartons bundled in packs of 50. How many bundled straps will the dispatch truck carry?',
    options: ['60 bundles', '100 bundles', '120 bundles', '150 bundles'],
    correctIndex: 2,
    explanation: '6,000 / 50 = 120 strapped bundles.',
  },
  {
    id: 7,
    prompt: 'A 7-Ply industrial machine carton costs ₹96 per piece. An advance of 50% is required for 450 boxes (₹43,200 total). Advance amount?',
    options: ['₹20,000', '₹21,600', '₹23,200', '₹24,000'],
    correctIndex: 1,
    explanation: '50% of ₹43,200 = ₹21,600 advance.',
  },
];

export const BillingBlitzGame: React.FC = () => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const startGame = () => {
    setGameState('playing');
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(45);
    setSelectedOption(null);
    setFeedback(null);
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  const handleSelect = (optionIdx: number) => {
    if (selectedOption !== null || gameState !== 'playing') return;

    setSelectedOption(optionIdx);
    const q = QUESTIONS[currentIdx];
    const isCorrect = optionIdx === q.correctIndex;

    if (isCorrect) {
      const bonus = streak * 15;
      setScore((s) => s + 100 + bonus);
      setStreak((st) => st + 1);
      setFeedback('correct');
    } else {
      setStreak(0);
      setFeedback('wrong');
    }

    setTimeout(() => {
      setSelectedOption(null);
      setFeedback(null);
      if (currentIdx + 1 < QUESTIONS.length) {
        setCurrentIdx((i) => i + 1);
      } else {
        // loop or finish
        setGameState('ended');
      }
    }, 1200);
  };

  const currentQ = QUESTIONS[currentIdx];

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-xl mx-auto shadow-xl border border-slate-800">
      {/* Top Header & Timer */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-100">Gatta Factory Billing Speed Blitz</h4>
            <div className="text-xs text-slate-400">Warehouse Calculation Challenge</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 rounded-lg font-mono text-sm">
            <Timer className="w-4 h-4 text-amber-400" />
            <span className={timeLeft < 10 ? 'text-red-400 font-bold' : 'text-slate-200'}>
              {timeLeft}s
            </span>
          </div>

          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase">Score</div>
            <div className="text-lg font-bold font-mono text-amber-400 tabular-nums">{score}</div>
          </div>
        </div>
      </div>

      {gameState === 'idle' && (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Ready for Factory Math Blitz?</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
              Answer corrugated box bundle calculations, dimensions, and billing math within 45 seconds. Keep streaks for bonus points!
            </p>
          </div>
          <button
            onClick={startGame}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            Start Blitz
          </button>
        </div>
      )}

      {gameState === 'playing' && currentQ && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Question {currentIdx + 1} of {QUESTIONS.length}
            </span>
            {streak > 1 && (
              <span className="text-amber-400 font-bold animate-pulse">🔥 {streak}x Streak Combo!</span>
            )}
          </div>

          <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 min-h-[90px] flex items-center">
            <p className="text-sm sm:text-base font-medium text-slate-100 leading-snug">
              {currentQ.prompt}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentQ.options.map((option, idx) => {
              let btnStyle = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200';
              if (selectedOption !== null) {
                if (idx === currentQ.correctIndex) {
                  btnStyle = 'bg-emerald-900/60 border-emerald-500 text-emerald-200 font-bold';
                } else if (idx === selectedOption) {
                  btnStyle = 'bg-red-900/60 border-red-500 text-red-200';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selectedOption !== null}
                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition cursor-pointer flex items-center justify-between ${btnStyle}`}
                >
                  <span>{option}</span>
                  {selectedOption !== null && idx === currentQ.correctIndex && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {selectedOption === idx && idx !== currentQ.correctIndex && (
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`p-2.5 rounded-lg text-xs font-semibold text-center ${
                feedback === 'correct'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-300 border border-red-500/30'
              }`}
            >
              {feedback === 'correct' ? 'Correct! ' : 'Incorrect! '}
              {currentQ.explanation}
            </div>
          )}
        </div>
      )}

      {gameState === 'ended' && (
        <div className="py-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Time Up! Final Factory Score</h3>
            <div className="text-3xl font-bold font-mono text-amber-400 my-1">{score} Pts</div>
            <p className="text-xs text-slate-400">
              {score >= 500
                ? '🏆 Master Warehouse Manager Rank Achieved!'
                : score >= 300
                  ? '⭐ Senior Dispatcher Rank'
                  : '📦 Factory Apprentice - Try again to beat your record!'}
            </p>
          </div>
          <button
            onClick={startGame}
            className="flex items-center gap-2 mx-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
};
