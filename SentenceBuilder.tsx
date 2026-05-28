import { useState, useEffect } from 'react';
import { GAME5_QUESTIONS } from './data';
import { SentenceBuildQuestion } from './types';
import { RotateCcw, Award, Check, X, ArrowRight } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

export default function SentenceBuilder({ onGameComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedWords, setPlacedWords] = useState<string[]>([]);
  const [remainingPool, setRemainingPool] = useState<string[]>([]);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isSentenceCorrect, setIsSentenceCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQuestion: SentenceBuildQuestion = GAME5_QUESTIONS[currentIndex];

  useEffect(() => {
    if (currentQuestion) {
      // Shuffle the words pool from dataset
      setPlacedWords([]);
      const shuffled = [...currentQuestion.wordsPool].sort(() => Math.random() - 0.5);
      setRemainingPool(shuffled);
      setIsAnswerChecked(false);
    }
  }, [currentIndex, currentQuestion]);

  const handleWordSelect = (word: string) => {
    if (isAnswerChecked) return;

    setPlacedWords(prev => [...prev, word]);
    
    // Remove one instance of the word from the remaining pool
    setRemainingPool(prev => {
      const idx = prev.indexOf(word);
      if (idx > -1) {
        const copy = [...prev];
        copy.splice(idx, 1);
        return copy;
      }
      return prev;
    });
  };

  const handleWordRemove = (word: string, index: number) => {
    if (isAnswerChecked) return;

    // Remove word from placed
    setPlacedWords(prev => prev.filter((_, idx) => idx !== index));
    // Add back to remaining pool
    setRemainingPool(prev => [...prev, word].sort(() => Math.random() - 0.5));
  };

  const checkSentence = () => {
    const userPhrase = placedWords.join(" ").trim().toLowerCase();
    const correctPhrase = currentQuestion.correctSentence.trim().toLowerCase();
    
    const correct = userPhrase === correctPhrase;
    setIsSentenceCorrect(correct);
    setIsAnswerChecked(true);

    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < GAME5_QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsGameOver(true);
      onGameComplete(score);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsGameOver(false);
    // Trigger reset list
    setPlacedWords([]);
    const shuffled = [...GAME5_QUESTIONS[0].wordsPool].sort(() => Math.random() - 0.5);
    setRemainingPool(shuffled);
    setIsAnswerChecked(false);
  };

  const totalQuestions = GAME5_QUESTIONS.length;

  return (
    <div id="game5_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
        <div>
          <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full uppercase">
            Խաղ 5. Նախադասության Կառուցող
          </span>
          <h3 className="font-sans font-bold text-slate-800 text-lg mt-2 tracking-tight">Կազմիր նախադասությունը</h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold">Նախադասություն {currentIndex + 1} / {totalQuestions}</p>
          <p className="font-mono text-sm font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded-lg mt-1 inline-block">Միավոր՝ {score}</p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-6 font-semibold">
          {/* Goal Armenian Instruction Card */}
          <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100/80 text-center">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-1">
              Ինչպե՞ս կթարգմանեք՝
            </span>
            <p className="text-base md:text-lg font-bold text-slate-850">
              « {currentQuestion.armenian} »
            </p>
          </div>

          {/* Placed Words Board (Slot area) */}
          <div id="placed_words_board" className="min-h-[100px] border border-dashed border-slate-250 rounded-2xl p-5 bg-slate-50/20 flex flex-wrap gap-2.5 items-center justify-center relative shadow-inner">
            {placedWords.length === 0 && (
              <span className="text-xs font-semibold text-slate-400">
                Մատնանշեք ստորև բերված բառերը՝ նախադասությունը կազմելու համար
              </span>
            )}
            
            {placedWords.map((word, index) => {
              let tagStyle = "bg-white border border-slate-200 text-slate-800 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 shadow-xs";
              if (isAnswerChecked) {
                tagStyle = isSentenceCorrect 
                  ? "bg-emerald-500 border-transparent text-white font-bold cursor-default shadow shadow-emerald-100" 
                  : "bg-rose-500 border-transparent text-white font-bold cursor-default shadow shadow-rose-100 animate-shake";
              }

              return (
                <button
                  key={index}
                  id={`placed_word_${index}`}
                  onClick={() => handleWordRemove(word, index)}
                  disabled={isAnswerChecked}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 font-sans ${tagStyle}`}
                >
                  {word}
                </button>
              );
            })}
          </div>

          {/* Remaining Word Pool */}
          {!isAnswerChecked && (
            <div id="words_pool" className="flex flex-wrap gap-2.5 justify-center py-2.5">
              {remainingPool.map((word, idx) => (
                <button
                  key={idx}
                  id={`pool_word_${idx}`}
                  onClick={() => handleWordSelect(word)}
                  className="px-4 py-2 bg-slate-50 border border-slate-200/80 text-slate-800 font-bold rounded-xl text-sm hover:bg-indigo-50 hover:border-indigo-400 hover:text-indigo-650 transition-all cursor-pointer font-sans shadow-xs"
                >
                  {word}
                </button>
              ))}
            </div>
          )}

          {/* Control Actions / Validation Screen */}
          <div className="flex justify-between items-center mt-3">
            <button
              onClick={() => {
                // Clear state
                if (!isAnswerChecked) {
                  setPlacedWords([]);
                  setRemainingPool([...currentQuestion.wordsPool].sort(() => Math.random() - 0.5));
                }
              }}
              disabled={placedWords.length === 0 || isAnswerChecked}
              className="px-4 py-2 border border-slate-200 text-slate-400 font-bold md:text-sm text-xs bg-white hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Մաքրել տախտակը
            </button>

            {!isAnswerChecked ? (
              <button
                onClick={checkSentence}
                disabled={placedWords.length === 0}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400 rounded-xl text-sm font-bold shadow-md shadow-indigo-100 transition-all cursor-pointer"
              >
                Ստուգել
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-100 transition-all cursor-pointer flex items-center gap-2"
              >
                Հաջորդը
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Explanation Banner */}
          {isAnswerChecked && (
            <div className={`p-4 rounded-xl border text-sm flex gap-3 items-start animate-fade-in shadow-xs ${
              isSentenceCorrect 
                ? "bg-emerald-50 border-emerald-100 text-emerald-950" 
                : "bg-rose-50 border-rose-100 text-rose-950"
            }`}>
              <div className="shrink-0 mt-0.5">
                {isSentenceCorrect ? <Check className="w-5 h-5 text-emerald-605 stroke-[3]" /> : <X className="w-5 h-5 text-rose-500 stroke-[3]" />}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold">
                  {isSentenceCorrect ? "Միանգամայն ճիշտ է՛" : "Սխալ տարբերակ"}
                </span>
                <p className="text-xs font-sans font-medium leading-relaxed">
                  Ճիշտ նախադասությունն է՝ <strong className="font-bold">"{currentQuestion.correctSentence}"</strong>
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center mb-5 text-indigo-500 shadow-xs">
            <Award className="w-12 h-12" />
          </div>
          <h4 className="font-bold text-slate-900 text-xl">Կատարյալ արդյունք!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-3 font-medium leading-relaxed">
            Դուք յուրացրեցիք իսպաներեն նախադասությունների հոդակապակցման շարահյուսությունը:
          </p>

          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 w-full max-w-xs my-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Կազմված նախադասություններ</p>
              <p className="font-sans font-bold text-slate-800 text-lg mt-1">{score} / {totalQuestions}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold font-sans">Ճշտություն</p>
              <p className="font-sans font-bold text-slate-850 text-lg mt-1">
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
              Խաղալ կրկին
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
