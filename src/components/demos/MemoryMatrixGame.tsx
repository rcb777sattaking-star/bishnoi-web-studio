import React, { useState, useEffect } from 'react';
import { RotateCcw, Trophy, Sparkles } from 'lucide-react';

interface CardItem {
  id: number;
  icon: string;
  name: string;
  matched: boolean;
}

const SYMBOLS = [
  { icon: '📦', name: 'Corrugated Box' },
  { icon: '✂️', name: 'Tailor Shears' },
  { icon: '🧵', name: 'Curtain Thread' },
  { icon: '📐', name: 'Measuring Tape' },
  { icon: '🏭', name: 'Gatta Factory' },
  { icon: '🏰', name: 'Kothi Bungalow' },
  { icon: '🚚', name: 'Dispatch Truck' },
  { icon: '⚡', name: 'Smart Motor Track' },
];

export const MemoryMatrixGame: React.FC = () => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initGame = () => {
    const deck = [...SYMBOLS, ...SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        icon: item.icon,
        name: item.name,
        matched: false,
      }));
    setCards(deck);
    setFlipped([]);
    setMoves(0);
    setMatches(0);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || cards[index].matched || flipped.includes(index)) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (cards[firstIdx].icon === cards[secondIdx].icon) {
        // Match!
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, matched: true } : c
            )
          );
          setFlipped([]);
          setMatches((m) => {
            const next = m + 1;
            if (next === SYMBOLS.length) {
              setIsWon(true);
            }
            return next;
          });
        }, 500);
      } else {
        // Not match
        setTimeout(() => {
          setFlipped([]);
        }, 900);
      }
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-lg mx-auto shadow-xl border border-slate-800">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
        <div>
          <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> App Studio Memory Matrix
          </h4>
          <p className="text-xs text-slate-400">Match business studio tools and materials</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div>
            <span className="text-slate-400">Moves: </span>
            <span className="font-bold text-amber-400 tabular-nums">{moves}</span>
          </div>
          <div>
            <span className="text-slate-400">Pairs: </span>
            <span className="font-bold text-emerald-400 tabular-nums">
              {matches} / {SYMBOLS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Grid of 16 cards */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card, idx) => {
          const isCardFlipped = flipped.includes(idx) || card.matched;
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(idx)}
              className={`h-18 sm:h-20 rounded-xl flex flex-col items-center justify-center text-2xl transition-all duration-300 transform cursor-pointer border ${
                card.matched
                  ? 'bg-emerald-950/40 border-emerald-500/40 opacity-80 scale-95'
                  : isCardFlipped
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-lg scale-100'
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-750 text-slate-400'
              }`}
            >
              {isCardFlipped ? (
                <>
                  <span className="text-2xl sm:text-3xl">{card.icon}</span>
                  <span className="text-[9px] font-sans font-medium mt-1 truncate max-w-[65px] px-0.5 text-center leading-tight">
                    {card.name}
                  </span>
                </>
              ) : (
                <span className="text-slate-500 text-sm font-mono">?</span>
              )}
            </button>
          );
        })}
      </div>

      {isWon && (
        <div className="mt-4 p-4 rounded-xl bg-emerald-900/40 border border-emerald-500/40 text-center space-y-2">
          <Trophy className="w-8 h-8 text-amber-400 mx-auto" />
          <h5 className="font-bold text-white text-base">All Pairs Found in {moves} Moves!</h5>
          <button
            onClick={initGame}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Play Another Round
          </button>
        </div>
      )}

      {!isWon && (
        <div className="mt-4 text-center">
          <button
            onClick={initGame}
            className="text-xs text-slate-400 hover:text-slate-200 underline cursor-pointer"
          >
            Reset Board
          </button>
        </div>
      )}
    </div>
  );
};
