import { useState } from 'react';
import { Trophy, Coins, RotateCcw, Dices, Award } from 'lucide-react';

function playRollSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300 + Math.random() * 200, ctx.currentTime + i * 0.05);
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.05 + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.05);
      osc.stop(ctx.currentTime + i * 0.05 + 0.12);
    }
  } catch {
    // Ignore audio errors
  }
}

export function RoyalLudoDemo() {
  const [diceValue, setDiceValue] = useState<number>(6);
  const [isRolling, setIsRolling] = useState(false);
  const [coins, setCoins] = useState(2450);
  const [activePlayer, setActivePlayer] = useState<'red' | 'yellow'>('red');
  const [redTokens, setRedTokens] = useState<number[]>([0, 0, 0, 0]); // 0: home, 1-56: steps
  const [yellowTokens, setYellowTokens] = useState<number[]>([0, 0, 0, 0]);
  const [log, setLog] = useState<string[]>(['गेम शुरू हुआ! लाल प्लेयर की पहली चाल।']);

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    playRollSound();

    let rollCount = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      if (rollCount >= 8) {
        clearInterval(interval);
        const finalDice = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalDice);
        setIsRolling(false);

        // Advance tokens
        if (activePlayer === 'red') {
          setRedTokens(prev => {
            const copy = [...prev];
            // find token in yard or track
            const yardIdx = copy.findIndex(pos => pos === 0);
            if (finalDice === 6 && yardIdx !== -1) {
              copy[yardIdx] = 1; // out of yard
              setLog(l => [`लाल गोटी यार्ड से बाहर निकली! (पासा: 6)`, ...l.slice(0, 4)]);
              setCoins(c => c + 50);
            } else {
              const activeIdx = copy.findIndex(pos => pos > 0 && pos + finalDice <= 56);
              if (activeIdx !== -1) {
                copy[activeIdx] += finalDice;
                setLog(l => [`लाल गोटी ${finalDice} कदम आगे बढ़ी!`, ...l.slice(0, 4)]);
              } else {
                setLog(l => [`चाल संभव नहीं (पासा: ${finalDice})`, ...l.slice(0, 4)]);
              }
            }
            return copy;
          });

          if (finalDice !== 6) {
            setActivePlayer('yellow');
            // Trigger AI yellow roll after short delay
            setTimeout(() => {
              const aiRoll = Math.floor(Math.random() * 6) + 1;
              setDiceValue(aiRoll);
              setYellowTokens(prevY => {
                const copyY = [...prevY];
                if (aiRoll === 6 && copyY.includes(0)) {
                  copyY[copyY.indexOf(0)] = 1;
                  setLog(l => [`पीली गोटी बाहर निकली (AI पासा: 6)`, ...l.slice(0, 4)]);
                } else {
                  const actY = copyY.findIndex(p => p > 0 && p + aiRoll <= 56);
                  if (actY !== -1) copyY[actY] += aiRoll;
                  setLog(l => [`AI पीली गोटी ${aiRoll} कदम चली`, ...l.slice(0, 4)]);
                }
                return copyY;
              });
              setActivePlayer('red');
            }, 1000);
          }
        }
      }
    }, 60);
  };

  const resetGame = () => {
    setRedTokens([0, 0, 0, 0]);
    setYellowTokens([0, 0, 0, 0]);
    setActivePlayer('red');
    setDiceValue(6);
    setLog(['गेम रीसेट हुआ।']);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-center">
          <p className="text-[11px] text-slate-400 font-medium">सक्रिय बारी (Turn)</p>
          <p className={`text-base font-black ${activePlayer === 'red' ? 'text-rose-400' : 'text-amber-400'}`}>
            {activePlayer === 'red' ? 'आपकी बारी (लाल)' : 'कंप्यूटर (पीला)'}
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-center">
          <p className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
            <Coins className="w-3.5 h-3.5 text-amber-400" /> गोल्ड कॉइन्स
          </p>
          <p className="text-xl font-black text-amber-400">{coins}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-center">
          <p className="text-[11px] text-slate-400 font-medium">स्टेक प्राइज</p>
          <p className="text-xl font-black text-emerald-400">₹500</p>
        </div>
      </div>

      {/* Ludo Playfield Arena */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 max-w-sm mx-auto shadow-2xl">
        {/* Simplified Royal Board */}
        <div className="aspect-square bg-slate-900 rounded-lg border-2 border-slate-800 grid grid-cols-3 grid-rows-3 gap-1 p-1">
          {/* Top Left: Red Base */}
          <div className="bg-rose-950/60 border border-rose-500/40 rounded-lg p-2 flex flex-col justify-between">
            <span className="text-[9px] font-bold text-rose-400 uppercase">रेड हाउस (आप)</span>
            <div className="grid grid-cols-2 gap-2">
              {redTokens.map((pos, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-full flex items-center justify-center text-[10px] font-black border ${
                    pos === 0
                      ? 'bg-rose-600 border-rose-300 text-white shadow-lg shadow-rose-500/40'
                      : 'bg-slate-900 border-slate-700 text-slate-600'
                  }`}
                >
                  {pos === 0 ? 'R' : `+${pos}`}
                </div>
              ))}
            </div>
          </div>

          {/* Top Center: Track */}
          <div className="bg-slate-950 border border-slate-800 rounded flex flex-col items-center justify-around p-1 text-[10px] text-slate-500 font-bold">
            <span className="w-5 h-5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">★</span>
            <span>⬇</span>
            <span className="text-emerald-400">सुरक्षित</span>
          </div>

          {/* Top Right: Green Base */}
          <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-2 flex flex-col justify-between opacity-50">
            <span className="text-[9px] font-bold text-emerald-400 uppercase">ग्रीन हाउस</span>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-full bg-emerald-800/40 border border-emerald-700/40" />
              ))}
            </div>
          </div>

          {/* Mid Left: Track */}
          <div className="bg-slate-950 border border-slate-800 rounded flex items-center justify-around p-1 text-[10px] text-slate-500 font-bold">
            <span className="w-5 h-5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">★</span>
            <span>➡</span>
          </div>

          {/* Center Trophy / Home */}
          <div className="bg-gradient-to-tr from-amber-600 via-rose-600 to-indigo-600 rounded-lg flex flex-col items-center justify-center text-white shadow-inner">
            <Trophy className="w-6 h-6 text-amber-300 animate-bounce" />
            <span className="text-[9px] font-black tracking-wider uppercase">होम</span>
          </div>

          {/* Mid Right: Track */}
          <div className="bg-slate-950 border border-slate-800 rounded flex items-center justify-around p-1 text-[10px] text-slate-500 font-bold">
            <span>⬅</span>
            <span className="w-5 h-5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">★</span>
          </div>

          {/* Bottom Left: Blue Base */}
          <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-lg p-2 flex flex-col justify-between opacity-50">
            <span className="text-[9px] font-bold text-indigo-400 uppercase">ब्लू हाउस</span>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-full bg-indigo-800/40 border border-indigo-700/40" />
              ))}
            </div>
          </div>

          {/* Bottom Center: Track */}
          <div className="bg-slate-950 border border-slate-800 rounded flex flex-col items-center justify-around p-1 text-[10px] text-slate-500 font-bold">
            <span>⬆</span>
            <span className="w-5 h-5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">★</span>
          </div>

          {/* Bottom Right: Yellow Base (AI) */}
          <div className="bg-amber-950/60 border border-amber-500/40 rounded-lg p-2 flex flex-col justify-between">
            <span className="text-[9px] font-bold text-amber-400 uppercase">येलो हाउस (AI)</span>
            <div className="grid grid-cols-2 gap-2">
              {yellowTokens.map((pos, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-full flex items-center justify-center text-[10px] font-black border ${
                    pos === 0
                      ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-lg shadow-amber-500/40'
                      : 'bg-slate-900 border-slate-700 text-slate-600'
                  }`}
                >
                  {pos === 0 ? 'Y' : `+${pos}`}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dice & Roll Button */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <div className={`w-14 h-14 rounded-xl bg-slate-900 border-2 border-amber-400 shadow-xl flex items-center justify-center text-3xl font-black text-amber-300 transition-transform ${
            isRolling ? 'rotate-180 scale-110' : ''
          }`}>
            {diceValue}
          </div>

          <button
            onClick={rollDice}
            disabled={isRolling || activePlayer !== 'red'}
            className="px-6 py-3 bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 hover:from-rose-500 hover:to-amber-400 text-white font-black text-sm rounded-xl shadow-lg shadow-rose-600/30 flex items-center gap-2 active:scale-95 transition-all disabled:opacity-50"
          >
            <Dices className={`w-5 h-5 ${isRolling ? 'animate-spin' : ''}`} />
            {isRolling ? 'पासा घूम रहा है...' : 'पासा फेंकें (Roll Dice)'}
          </button>
        </div>
      </div>

      {/* Game Logs & Rules */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs text-slate-400">
        <div>
          <span className="text-amber-400 font-bold block mb-0.5">लाइव कमेंट्री:</span>
          <span>{log[0] || '6 आने पर गोटी बाहर निकलेगी!'}</span>
        </div>
        <button
          onClick={resetGame}
          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-semibold flex items-center gap-1 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> रीसेट
        </button>
      </div>
    </div>
  );
}
