import { useState } from 'react';
import { GAME6_QUESTIONS } from './data';
import { QuizQuestion } from './types';
import { RotateCcw, Award, CheckCircle, XCircle, ArrowRight, Lightbulb } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

export default function MasteryQuiz({ onGameComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQuestion: QuizQuestion = GAME6_QUESTIONS[currentIndex];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;

    setSelectedIdx(idx);
    setIsAnswered(true);

    const correct = idx === currentQuestion.correctIndex;
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedIdx(null);
    setIsAnswered(false);

    if (currentIndex + 1 < GAME6_QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsGameOver(true);
      onGameComplete(score);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedIdx(null);
    setIsAnswered(false);
    setScore(0);
    setIsGameOver(false);
  };

  const totalQuestions = GAME6_QUESTIONS.length;

  return (
    <div id="game6_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
        <div>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full uppercase">
            Խաղ 6. Մաստեր Վիկտորինա
          </span>
          <h3 className="font-sans font-bold text-slate-800 text-lg mt-2 tracking-tight">Բացառությունների և Կառույցների Թեստ</h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold">Հարց {currentIndex + 1} / {totalQuestions}</p>
          <p className="font-mono text-sm font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded-lg mt-1 inline-block">Միավոր՝ {score}</p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-5 font-semibold">
          {/* Category Chip */}
          <span className="self-start text-[10px] font-bold text-slate-600 bg-slate-50 border border-slate-150 px-3 py-1 rounded-full">
            Բաժին՝ {currentQuestion.category}
          </span>

          {/* Question Text */}
          <h4 className="text-base md:text-lg font-bold text-slate-800 leading-relaxed">
            {currentQuestion.question}
          </h4>

          {/* Options List */}
          <div className="flex flex-col gap-3 mt-1.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isCorrectTarget = idx === currentQuestion.correctIndex;

              let btnClass = "bg-white border border-slate-200 text-slate-850 hover:bg-slate-50 hover:border-slate-350 shadow-xs";
              if (isAnswered) {
                if (isCorrectTarget) {
                  btnClass = "bg-emerald-500 border-transparent text-white font-bold shadow-md shadow-emerald-100";
                } else if (isSelected) {
                  btnClass = "bg-rose-500 border-transparent text-white font-bold shadow-md shadow-rose-100 animate-shake";
                } else {
                  btnClass = "bg-slate-50 border border-slate-100/60 text-slate-400 opacity-65";
                }
              }

              return (
                <button
                  key={idx}
                  id={`quiz_option_${idx}`}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border text-sm font-bold transition-all cursor-pointer flex justify-between items-center ${btnClass}`}
                >
                  <span className={opt.match(/^[A-Za-z\s.,!¡]+$/) ? 'font-sans' : 'font-bold'}>{opt}</span>
                  {isAnswered && isCorrectTarget && <CheckCircle className="w-5 h-5 text-white shrink-0 ml-2 stroke-[3]" />}
                  {isAnswered && isSelected && !isCorrectTarget && <XCircle className="w-5 h-5 text-white shrink-0 ml-2 stroke-[3]" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Alert after replying */}
          {isAnswered && (
            <div className="mt-2 bg-slate-50/50 border border-slate-150 p-5 rounded-xl flex flex-col gap-2.5 animate-fade-in text-xs shadow-xs">
              <div className="flex gap-2 items-center">
                <Lightbulb className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className="font-bold text-slate-800 text-sm">Բացատրություն (Armenian Rule).</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-sans font-medium mt-0.5">
                {currentQuestion.explanation}
              </p>

              <button
                onClick={handleNext}
                className="mt-2.5 px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 self-end transition-all cursor-pointer shadow-md shadow-indigo-100 font-sans"
              >
                Շարունակել
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center mb-5 text-indigo-500 shadow-xs">
            <Award className="w-12 h-12" />
          </div>
          <h4 className="font-bold text-slate-900 text-xl">Վարպետության Վկայական!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-3 font-medium leading-relaxed">
            Շնորհավորո՛ւմ ենք: Դուք ավարտեցիք բոլոր {totalQuestions} մաստեր հարցերը և պատրաստ եք իսպաներենի կայուն A1 մակարդակին:
          </p>

          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 w-full max-w-xs my-6 grid grid-cols-2 gap-4 animate-fade-in">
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
              Խաղալ կրկին
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
