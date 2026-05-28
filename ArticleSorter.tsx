import { useState } from 'react';
import { GAME1_NOUNS } from './data';
import { SortableNoun, ArticleType } from './types';
import { Check, X, RotateCcw, Award, Lightbulb, CheckCircle2, Info } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

export default function ArticleSorter({ onGameComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedArticles, setSelectedArticles] = useState<Record<string, ArticleType>>({});
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; show: boolean } | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentItem: SortableNoun = GAME1_NOUNS[currentIndex];

  const handleOptionClick = (article: ArticleType) => {
    if (feedback?.show) return; // Prevent double clicking during feedback

    const isCorrect = currentItem.correctArticle === article;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setSelectedArticles({
      ...selectedArticles,
      [currentItem.id]: article
    });

    setFeedback({
      isCorrect,
      show: true
    });

    // Automatically advance or show explanation if exception
    const delay = currentItem.isException ? 2200 : 1200;
    if (currentItem.isException) {
      setShowExplanation(true);
    }

    setTimeout(() => {
      setFeedback(null);
      setShowExplanation(false);
      if (currentIndex + 1 < GAME1_NOUNS.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setIsGameOver(true);
        onGameComplete(score + (isCorrect ? 1 : 0));
      }
    }, delay);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedArticles({});
    setFeedback(null);
    setShowExplanation(false);
    setScore(0);
    setIsGameOver(false);
  };

  const getExceptionTip = (noun: string) => {
    if (noun === 'mano' || noun === 'manos') return "⚠️ 'Mano'-ն վերջանում է -o-ով, բայց այն իգական սեռի է (la mano, las manos)։";
    if (noun === 'problema' || noun === 'sistema') return "⚠️ -ma-ով վերջացող հունական ստուգաբանության բառերը արական են (el problema, el sistema)։";
    if (noun === 'día') return "⚠️ 'Día' (օր) բառը վերջանում է -a-ով, բայց այն արական է (el día, los días)։";
    return null;
  };

  // Calculate stats
  const totalQuestions = GAME1_NOUNS.length;

  return (
    <div id="game1_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
        <div>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full uppercase">
            Խաղ 1. Կարգավորիչ
          </span>
          <h3 className="font-sans font-bold text-slate-800 text-lg mt-2 tracking-tight">Որոշյալ Հոդերի Տեղադրում</h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold">Հարց {currentIndex + 1} / {totalQuestions}</p>
          <p className="font-mono text-sm font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded-lg mt-1 inline-block">Միավոր՝ {score}</p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-6 font-semibold">
          {/* Target Noun Card */}
          <div className="bg-slate-50/50 rounded-2xl p-8 border border-slate-100/80 flex flex-col items-center justify-center relative min-h-[160px] overflow-hidden">
            {/* Feedback overlay */}
            {feedback?.show && (
              <div 
                className={`absolute inset-0 flex flex-col items-center justify-center animate-fade-in ${
                  feedback.isCorrect ? 'bg-emerald-500/5' : 'bg-rose-500/5'
                }`}
              >
                <div 
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md ${
                    feedback.isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                  }`}
                >
                  {feedback.isCorrect ? <Check className="w-8 h-8 stroke-[3]" /> : <X className="w-8 h-8 stroke-[3]" />}
                </div>
                <span className={`text-sm font-bold mt-2.5 ${feedback.isCorrect ? 'text-emerald-700' : 'text-rose-750'}`}>
                  {feedback.isCorrect ? 'Ճիշտ է՛' : 'Սխալ է'}
                </span>
              </div>
            )}

            <span className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-wide font-sans">
              {currentItem.spanishNounOnly}
            </span>
            <span className="text-xs font-semibold text-slate-400 mt-3 block">
              թարգմանություն՝ <strong className="text-slate-700 font-bold">{currentItem.armenian}</strong>
            </span>

            {currentItem.isException && (
              <span className="absolute top-3 right-3 text-[9px] font-extrabold text-amber-705 bg-amber-50 px-2.5 py-0.5 border border-amber-100 rounded-full">
                ԲԱՑԱՌՈՒԹՅՈՒՆ
              </span>
            )}
          </div>

          {/* Explanation Alert for strict exceptions */}
          {showExplanation && getExceptionTip(currentItem.spanishNounOnly) && (
            <div className="bg-amber-50/60 border border-amber-150 p-4 rounded-xl text-xs text-amber-900 flex gap-2 items-start shadow-xs">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{getExceptionTip(currentItem.spanishNounOnly)}</span>
            </div>
          )}

          {/* Article selection options */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
            {(['el', 'la', 'los', 'las'] as ArticleType[]).map((art) => (
              <button
                key={art}
                id={`game1_option_${art}`}
                onClick={() => handleOptionClick(art)}
                disabled={feedback?.show}
                className="py-4 px-3 rounded-xl border border-slate-200 bg-white text-lg font-bold text-slate-800 hover:border-indigo-400 hover:text-indigo-650 hover:bg-indigo-50/20 shadow-xs active:scale-[0.98] transition-all cursor-pointer font-sans text-center shrink-0"
              >
                {art}
              </button>
            ))}
          </div>

          <div className="text-center text-xs text-slate-450 mt-2 flex gap-1.5 items-center justify-center font-semibold">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Ընտրեք ճիշտ որոշյալ հոդը ներկայացված գոյականի համար:</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center mb-5 text-indigo-500 shadow-xs">
            <Award className="w-12 h-12" />
          </div>
          <h4 className="font-bold text-slate-900 text-xl">Գերազանց աշխատանք!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-2 font-medium leading-relaxed">
            Դուք հաջողությամբ ավարտեցիք <b>Որոշյալ հոդերի կարգավորիչ</b> խաղը:
          </p>

          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 w-full max-w-xs my-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 font-bold">Ճիշտ պատասխաններ</p>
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
              Կրկնել խաղը
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
