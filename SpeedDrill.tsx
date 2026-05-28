import { useState, useEffect, useRef } from 'react';
import { GAME4_NOUNS } from './data';
import { ArticleType } from './types';
import { RotateCcw, Award, Zap, Timer, Check, X } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

const SECONDS_LIMIT = 8;

export default function SpeedDrill({ onGameComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_LIMIT);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; selected: ArticleType } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalQuestions = GAME4_NOUNS.length;
  const currentItem = GAME4_NOUNS[currentIndex];

  // Manage ticking timer
  useEffect(() => {
    if (isGameOver || feedback) return;

    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev - 0.1);
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft, isGameOver, feedback]);

  const handleTimeout = () => {
    // Treat timeout as incorrect
    moveToNext(false);
  };

  const handleOptionClick = (selectedArt: ArticleType) => {
    if (feedback) return; // Prevent double clicking during feedback delay
    
    // Check answer
    const isCorrect = selectedArt === currentItem.article;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setFeedback({
      isCorrect,
      selected: selectedArt
    });

    if (timerRef.current) clearInterval(timerRef.current);

    setTimeout(() => {
      moveToNext(isCorrect);
    }, 1000);
  };

  const moveToNext = (wasCorrect: boolean) => {
    setFeedback(null);
    setTimeLeft(SECONDS_LIMIT);

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsGameOver(true);
      onGameComplete(score + (wasCorrect ? 1 : 0));
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setTimeLeft(SECONDS_LIMIT);
    setScore(0);
    setIsGameOver(false);
    setFeedback(null);
  };

  return (
    <div id="game4_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-indigo-500 fill-indigo-100 shrink-0" />
          <div>
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full uppercase">
              Խաղ 4. Արագ Կողմնորոշում
            </span>
            <h3 className="font-sans font-bold text-slate-800 text-sm md:text-base mt-2 tracking-tight">Արագագործության մարտահրավեր</h3>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold">Բառ {currentIndex + 1} / {totalQuestions}</p>
          <p className="font-mono text-sm font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded-lg mt-1 inline-block">Միավոր՝ {score}</p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-5 font-semibold">
          {/* Progress Bar of Timer */}
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div 
              id="speed_progress_bar"
              className={`h-full transition-all duration-100 ${
                timeLeft < 3 ? 'bg-rose-500' : 'bg-indigo-600'
              }`}
              style={{ width: `${(timeLeft / SECONDS_LIMIT) * 100}%` }}
            ></div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 justify-center">
            <Timer className="w-4 h-4 text-indigo-500" />
            <span>Մնացած ժամանակը՝ <b className="text-slate-700 font-bold">{Math.max(0, Math.ceil(timeLeft))}</b> վայրկյան</span>
          </div>

          {/* Current Word Display */}
          <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100/80 flex flex-col items-center justify-center min-h-[150px] relative overflow-hidden">
            
            {/* Feedback screen overlay */}
            {feedback && (
              <div 
                className={`absolute inset-0 flex flex-col items-center justify-center ${
                  feedback.isCorrect ? 'bg-emerald-500/5' : 'bg-rose-500/5'
                } animate-fade-in`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md ${
                  feedback.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
                }`}>
                  {feedback.isCorrect ? <Check className="w-8 h-8 stroke-[3]" /> : <X className="w-8 h-8 stroke-[3]" />}
                </div>
                <span className={`text-sm font-bold mt-2.5 ${feedback.isCorrect ? 'text-emerald-700' : 'text-rose-750'}`}>
                  {feedback.isCorrect ? 'Ճիշտ է՛' : `Սխալ է! Ճիշտը՝ ${currentItem.article}`}
                </span>
              </div>
            )}

            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Ինչպե՞ս կլինի «{currentItem.armenian}»
            </span>
            <span className="text-3xl md:text-4xl font-extrabold text-slate-800 mt-2.5 tracking-wide font-sans">
              {currentItem.nounOnly}
            </span>
          </div>

          {/* Sorter Option Click Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(['el', 'la', 'los', 'las'] as ArticleType[]).map((art) => {
              const isSelectedFeedback = feedback?.selected === art;
              const isCorrectTarget = currentItem.article === art;

              let btnStyle = "bg-white border border-slate-200 text-slate-805 hover:bg-slate-50 hover:border-slate-350 shadow-xs";
              if (feedback) {
                if (isCorrectTarget) {
                  btnStyle = "bg-emerald-500 border-transparent text-white font-bold shadow-md shadow-emerald-100";
                } else if (isSelectedFeedback) {
                  btnStyle = "bg-rose-500 border-transparent text-white font-bold shadow-md shadow-rose-100";
                } else {
                  btnStyle = "bg-slate-50 border border-slate-100/60 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={art}
                  id={`speed_option_${art}`}
                  onClick={() => handleOptionClick(art)}
                  disabled={feedback !== null}
                  className={`py-4 px-3 rounded-xl text-base font-bold font-sans text-center transition-all cursor-pointer ${btnStyle}`}
                >
                  {art}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center mb-5 text-indigo-500 shadow-xs">
            <Award className="w-12 h-12" />
          </div>
          <h4 className="font-bold text-slate-900 text-xl">Կայծակնային արագություն!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-3 font-medium leading-relaxed">
            Դուք հաջողությամբ ավարտեցիք <b>Արագ Կողմնորոշում</b> բառամարտը:
          </p>

          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 w-full max-w-xs my-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Ճիշտ պատասխաններ</p>
              <p className="font-sans font-bold text-slate-800 text-lg mt-1">{score} / {totalQuestions}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Ճշտություն</p>
              <p className="font-sans font-bold text-slate-800 text-lg mt-1">
                {Math.round((score / totalQuestions) * 100)} %
              </p>
            </div>
          </div>

          <div className="flex gap-3 font-semibold">
            <button
              onClick={resetGame}
              className="px-6 py-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-xs font-bold text-white shadow-md shadow-indigo-100 transition-all cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Խաղալ նորից
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
