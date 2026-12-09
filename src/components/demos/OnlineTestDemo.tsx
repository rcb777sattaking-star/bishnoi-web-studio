import React, { useState, useEffect } from 'react';
import { GraduationCap, Timer, CheckCircle2, XCircle, RotateCcw, BookOpen, Award, FileText } from 'lucide-react';

interface Question {
  id: number;
  questionHi: string;
  questionEn: string;
  options: string[];
  correct: number;
  explanation: string;
}

const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    questionHi: 'हरियाणा का कौन सा शहर "स्टील सिटी" के नाम से जाना जाता है?',
    questionEn: 'Which city of Haryana is known as the "Steel City"?',
    options: ['रोहतक (Rohtak)', 'हिसार (Hisar)', 'पानीपत (Panipat)', 'करनाल (Karnal)'],
    correct: 1,
    explanation: 'हिसar को जिंदल स्टील और मेटल पाइप्स उद्योग के कारण स्टील सिटी कहा जाता है।',
  },
  {
    id: 2,
    questionHi: 'कोरुगेटेड बॉक्स निर्माण में "BF" का पूरा नाम क्या है?',
    questionEn: 'What does "BF" stand for in corrugated box manufacturing?',
    options: ['Bursting Factor', 'Box Flute', 'Base Fiber', 'Board Folding'],
    correct: 0,
    explanation: 'BF stands for Bursting Factor, which measures the strength of kraft paper board.',
  },
  {
    id: 3,
    questionHi: 'पर्दा सिलाई में ट्रिपल पिंच प्लीट (Triple Pinch Pleat) का फुलनेस रेशियो क्या माना जाता है?',
    questionEn: 'What is the standard fullness ratio for Triple Pinch Pleat curtains?',
    options: ['1.5x Fullness', '2.0x Fullness', '2.8x - 3.0x Fullness', '4.5x Fullness'],
    correct: 2,
    explanation: 'Triple Pinch Pleats typically use 2.8x to 3.0x fabric fullness for luxury depth.',
  },
  {
    id: 4,
    questionHi: 'कृषि में यूरिया (Urea 46% N) का मुख्य पोषक तत्व क्या होता है?',
    questionEn: 'What is the primary nutrient present in Urea (46% N)?',
    options: ['फॉस्फोरस (Phosphorus)', 'नाइट्रोजन (Nitrogen)', 'पोटाश (Potash)', 'सल्फर (Sulfur)'],
    correct: 1,
    explanation: 'यूरिया में 46% नाइट्रोजन होता है जो पौधों के वानस्पतिक विकास के लिए आवश्यक है।',
  },
];

export const OnlineTestDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'test' | 'notes'>('test');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    if (isSubmitted || activeTab !== 'test') return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsSubmitted(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted, activeTab]);

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers({ ...selectedAnswers, [qIdx]: optIdx });
  };

  const calculateScore = () => {
    let score = 0;
    MOCK_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) score += 4;
      else if (selectedAnswers[idx] !== undefined) score -= 1; // Negative marking
    });
    return score;
  };

  const currentQ = MOCK_QUESTIONS[currentIdx];
  const totalScore = calculateScore();
  const maxScore = MOCK_QUESTIONS.length * 4;

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto shadow-2xl border border-slate-800 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">ऑनलाइन टेस्ट व नोट्स ऐप (Online Test Series)</h3>
            <p className="text-xs text-slate-400">Mock MCQ Test • Timer • Negative Marking • Notes</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('test')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              activeTab === 'test' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            Live Test
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition flex items-center gap-1 ${
              activeTab === 'notes' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Notes Reader
          </button>
        </div>
      </div>

      {activeTab === 'test' && !isSubmitted && (
        <div className="space-y-4">
          {/* Top Ticker: Timer & Progress */}
          <div className="flex items-center justify-between text-xs bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700">
            <span className="font-mono text-slate-300">
              Question {currentIdx + 1} of {MOCK_QUESTIONS.length}
            </span>
            <div className="flex items-center gap-1.5 font-mono font-bold text-amber-400">
              <Timer className="w-4 h-4" />
              <span>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')} min</span>
            </div>
          </div>

          {/* Question Card */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <div className="text-sm sm:text-base font-bold text-slate-100">
              Q{currentIdx + 1}. {currentQ.questionHi}
            </div>
            <div className="text-xs text-slate-400 italic">
              {currentQ.questionEn}
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2">
            {currentQ.options.map((opt, oIdx) => {
              const isSelected = selectedAnswers[currentIdx] === oIdx;
              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelectOption(currentIdx, oIdx)}
                  className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-950/70 text-indigo-200 ring-1 ring-indigo-500'
                      : 'border-slate-800 bg-slate-800/60 hover:bg-slate-800 text-slate-200'
                  }`}
                >
                  <span>{opt}</span>
                  <span className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[10px]">
                    {isSelected ? '●' : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
              disabled={currentIdx === 0}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold cursor-pointer"
            >
              Previous
            </button>

            {currentIdx < MOCK_QUESTIONS.length - 1 ? (
              <button
                onClick={() => setCurrentIdx(currentIdx + 1)}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold cursor-pointer"
              >
                Next Question →
              </button>
            ) : (
              <button
                onClick={() => setIsSubmitted(true)}
                className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold text-xs cursor-pointer shadow-lg"
              >
                Submit Test Slips
              </button>
            )}
          </div>
        </div>
      )}

      {/* Submitted Result Scorecard */}
      {activeTab === 'test' && isSubmitted && (
        <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-white">Test Completed! आपका रिजल्ट</h4>
            <div className="text-3xl font-bold font-mono text-indigo-400 my-1 tabular-nums">
              {totalScore} / {maxScore} Marks
            </div>
            <p className="text-xs text-slate-400">
              Marks scheme: +4 for correct, -1 for wrong answers.
            </p>
          </div>

          {/* Detailed Question Review */}
          <div className="space-y-2 text-left pt-2 max-h-56 overflow-y-auto pr-1">
            {MOCK_QUESTIONS.map((q, idx) => {
              const userAns = selectedAnswers[idx];
              const isCorrect = userAns === q.correct;
              return (
                <div key={q.id} className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-1">
                  <div className="font-semibold text-slate-200">
                    Q{idx + 1}. {q.questionHi}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Your Answer:</span>
                    <strong className={isCorrect ? 'text-emerald-400' : 'text-red-400'}>
                      {userAns !== undefined ? q.options[userAns] : 'Not Answered'}
                    </strong>
                    {isCorrect ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-red-400" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400 bg-slate-950 p-2 rounded">
                    <strong>व्याख्या:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentIdx(0);
              setSelectedAnswers({});
              setTimeLeft(120);
            }}
            className="flex items-center gap-2 mx-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 font-bold text-xs rounded-xl shadow-lg cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Re-attempt Mock Test
          </button>
        </div>
      )}

      {/* Notes Reader Tab */}
      {activeTab === 'notes' && (
        <div className="space-y-3">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            डिजिटल ई-नोट्स व पीडीएफ़ बुलेटिन (Chapter Notes)
          </div>
          <div className="space-y-2">
            {[
              { title: 'हरियाणा सामान्य ज्ञान (GK & Districts Guide 2026)', pages: '42 Pages PDF', badge: 'High Priority' },
              { title: 'कोरुगेटेड बॉक्स निर्माण व पेपर क्वालिटी (GSM & BF Guide)', pages: '28 Pages PDF', badge: 'Industrial' },
              { title: 'पर्दा ड्रेपरी व होम डेकोर मास्टर टेलरिंग मैनुअल', pages: '36 Pages PDF', badge: 'Craft' },
              { title: 'कृषि उर्वरक, खाद व बीज प्रयोग चार्ट (Rabi/Kharif)', pages: '18 Pages PDF', badge: 'Agro' },
            ].map((n, i) => (
              <div key={i} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <div>
                    <div className="font-bold text-slate-100">{n.title}</div>
                    <div className="text-[11px] text-slate-400">{n.pages} • Free for enrolled students</div>
                  </div>
                </div>
                <button
                  onClick={() => alert(`Downloading "${n.title}"...`)}
                  className="px-3 py-1.5 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer transition"
                >
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
