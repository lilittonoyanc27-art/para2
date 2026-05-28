import { useState, useEffect } from 'react';
import { GAME2_PAIRS } from './data';
import { Award, RotateCcw, HelpCircle } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

interface CardItem {
  id: string; // original pair id
  uniqueId: string; // for state mapping
  text: string;
  lang: 'es' | 'hy';
}

export default function WordMatcher({ onGameComplete }: GameProps) {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedEs, setSelectedEs] = useState<CardItem | null>(null);
  const [selectedHy, setSelectedHy] = useState<CardItem | null>(null);
  const [matches, setMatches] = useState<string[]>([]); // holds matched pair ids
  const [mismatches, setMismatches] = useState<string[]>([]); // hold uniqueIds of bad selections to show red
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // Generate Spanish cards and Armenian cards separately, then shuffle
    const esCards: CardItem[] = GAME2_PAIRS.map(p => ({
      id: p.id,
      uniqueId: `es_${p.id}`,
      text: p.spanish,
      lang: 'es'
    }));

    const hyCards: CardItem[] = GAME2_PAIRS.map(p => ({
      id: p.id,
      uniqueId: `hy_${p.id}`,
      text: p.armenian,
      lang: 'hy'
    }));

    // Shuffle
    const combined = [...esCards, ...hyCards].sort(() => Math.random() - 0.5);
    setCards(combined);
    setSelectedEs(null);
    setSelectedHy(null);
    setMatches([]);
    setMismatches([]);
    setScore(0);
    setAttempts(0);
    setIsGameOver(false);
  };

  const handleCardClick = (card: CardItem) => {
    // Ignore clicked cards if they are already matched
    if (matches.includes(card.id)) return;
    if (mismatches.includes(card.uniqueId)) return;

    if (card.lang === 'es') {
      if (selectedEs?.uniqueId === card.uniqueId) {
         setSelectedEs(null); // Deselect
      } else {
        setSelectedEs(card);
      }
    } else {
      if (selectedHy?.uniqueId === card.uniqueId) {
        setSelectedHy(null); // Deselect
      } else {
        setSelectedHy(card);
      }
    }
  };

  // Evaluate matches when both are selected
  useEffect(() => {
    if (selectedEs && selectedHy) {
      setAttempts(prev => prev + 1);
      const isMatch = selectedEs.id === selectedHy.id;

      if (isMatch) {
        const matchedPairId = selectedEs.id;
        const nextMatches = [...matches, matchedPairId];
        setMatches(nextMatches);
        setScore(prev => prev + 10);
        setSelectedEs(null);
        setSelectedHy(null);

        // Check if game complete
        if (nextMatches.length === GAME2_PAIRS.length) {
          setTimeout(() => {
            setIsGameOver(true);
            onGameComplete(totalScoreCalc(score + 10, attempts + 1));
          }, 800);
        }
      } else {
        // Bad match
        const uniqueIds = [selectedEs.uniqueId, selectedHy.uniqueId];
        setMismatches(uniqueIds);
        setSelectedEs(null);
        setSelectedHy(null);

        // Remove red errors after a brief delay
        setTimeout(() => {
          setMismatches(prev => prev.filter(uid => !uniqueIds.includes(uid)));
        }, 1000);
      }
    }
  }, [selectedEs, selectedHy, matches, score, attempts, onGameComplete]);

  const totalScoreCalc = (pts: number, atts: number) => {
    const accuracy = GAME2_PAIRS.length / atts;
    return Math.max(10, Math.round(pts * accuracy));
  };

  return (
    <div id="game2_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-slate-100 pb-4 mb-6 gap-3">
        <div>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full uppercase">
            Խաղ 2. Բառահամընկնում
          </span>
          <h3 className="font-sans font-bold text-slate-800 text-lg mt-2 tracking-tight">Բառազույգերի Միացում</h3>
        </div>
        <div className="flex gap-4 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-150 px-3.5 py-2 rounded-xl">
          <p>Փորձեր՝ <span className="text-slate-850 font-bold">{attempts}</span></p>
          <p>Համընկնումներ՝ <span className="text-indigo-600 font-bold">{matches.length} / {GAME2_PAIRS.length}</span></p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-6 font-semibold">
          <div className="bg-indigo-50/40 border border-indigo-100/50 rounded-xl p-4 flex gap-2.5 items-center text-xs text-slate-650">
            <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>Ընտրեք մեկ իսպաներեն թեմատիկ բառակապակցություն և համապատասխան հայերեն թարգմանությունը:</span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {cards.map((card) => {
              const isMatched = matches.includes(card.id);
              const isMismatched = mismatches.includes(card.uniqueId);
              const isSelected = selectedEs?.uniqueId === card.uniqueId || selectedHy?.uniqueId === card.uniqueId;

              return (
                <button
                  key={card.uniqueId}
                  id={`match_card_${card.uniqueId}`}
                  onClick={() => handleCardClick(card)}
                  disabled={isMatched}
                  className={`p-4 rounded-xl text-center text-xs md:text-sm transition-all duration-200 cursor-pointer min-h-[72px] flex items-center justify-center ${
                    isMatched
                      ? "bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold opacity-75 cursor-default"
                      : isMismatched
                      ? "bg-rose-50 border border-rose-200 text-rose-800 font-bold animate-shake"
                      : isSelected
                      ? "bg-indigo-600 border border-transparent text-white shadow-md shadow-indigo-100 font-bold scale-[0.98]"
                      : card.lang === 'es'
                      ? "bg-slate-50 border border-slate-150/80 text-slate-850 hover:bg-indigo-50/30 hover:border-indigo-300 shadow-xs"
                      : "bg-white border border-slate-200 text-slate-850 hover:bg-slate-50 hover:border-slate-350 shadow-xs"
                  }`}
                >
                  <span className={card.lang === 'es' ? 'font-sans font-bold' : 'font-medium'}>
                    {card.text}
                  </span>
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
          <h4 className="font-bold text-slate-900 text-xl">Հիասքանչ է!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-3 font-medium leading-relaxed">
            Դուք ամբողջությամբ միացրեցիք բոլոր {GAME2_PAIRS.length} բառազույգերը:
          </p>

          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 w-full max-w-xs my-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Ընդհանուր փորձեր</p>
              <p className="font-sans font-bold text-slate-800 text-lg mt-1">{attempts}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Ճշտության տոկոս</p>
              <p className="font-sans font-bold text-slate-800 text-lg mt-1">
                {Math.round((GAME2_PAIRS.length / Math.max(1, attempts)) * 100)} %
              </p>
            </div>
          </div>

          <div className="flex gap-3 font-semibold">
            <button
              onClick={initializeGame}
              className="px-6 py-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-xs font-bold text-white shadow-md shadow-indigo-100 transition-all cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Խաղալ կրկին
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
