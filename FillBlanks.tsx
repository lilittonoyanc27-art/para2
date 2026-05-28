import { useState } from 'react';
import { GAME3_QUESTIONS } from './data';
import { FillBlankQuestion } from './types';
import { RotateCcw, Award, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

interface GameProps {
  onGameComplete: (score: number) => void;
}

export default function FillBlanks({ onGameComplete }: GameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQuestion: FillBlankQuestion = GAME3_QUESTIONS[currentIndex];

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;

    setSelectedOption(option);
    setIsAnswered(true);

    const correct = option === currentQuestion.correctAnswer;
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < GAME3_QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsGameOver(true);
      onGameComplete(score);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsGameOver(false);
  };

  const totalQuestions = GAME3_QUESTIONS.length;

  return (
    <div id="game3_card" className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
        <div>
          <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full uppercase">
            Խաղ 3. Բացթողումներ
          </span>
          <h3 className="font-sans font-bold text-slate-800 text-lg mt-2 tracking-tight">Լրացրու նախադասությունները</h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-semibold">Հարց {currentIndex + 1} / {totalQuestions}</p>
          <p className="font-mono text-sm font-bold text-indigo-650 bg-indigo-50 px-2.5 py-0.5 rounded-lg mt-1 inline-block">Միավոր՝ {score}</p>
        </div>
      </div>

      {!isGameOver ? (
        <div className="flex flex-col gap-6 font-semibold">
          {/* Sentence Display Section */}
          <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100/80 flex flex-col items-center justify-center min-h-[140px] text-center">
            {/* Armenian Hint */}
            <span className="text-xs font-semibold bg-white border border-slate-150 px-3 py-1 rounded-full text-slate-600 mb-4 block shadow-xs">
              Հայերեն՝ {currentQuestion.armenianTranslation}
            </span>

            {/* Sentence with Blank */}
            <p className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-wide leading-relaxed font-sans mt-1">
              {currentQuestion.sentenceBefore}
              <span className={`px-4 py-0.5 mx-2 rounded-lg border font-bold ${
                isAnswered 
                  ? selectedOption === currentQuestion.correctAnswer
                    ? "bg-emerald-50 border-emerald-300 text-emerald-700 font-sans"
                    : "bg-rose-50 border-rose-300 text-rose-750 font-sans"
                  : "bg-white border-slate-350 border-dashed text-transparent w-20 inline-block text-center"
              }`}>
                {isAnswered ? selectedOption : "___"}
              </span>
              {currentQuestion.sentenceAfter}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectTarget = opt === currentQuestion.correctAnswer;
              
              let btnClass = "bg-white border border-slate-200 text-slate-850 hover:bg-slate-50 hover:border-slate-300 shadow-xs";
              if (isAnswered) {
                if (isCorrectTarget) {
                  btnClass = "bg-emerald-500 border-transparent text-white font-bold shadow-md shadow-emerald-100";
                } else if (isSelected) {
                  btnClass = "bg-rose-500 border-transparent text-white font-bold shadow-md shadow-rose-100";
                } else {
                  btnClass = "bg-slate-50 border border-slate-100/60 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={idx}
                  id={`game3_option_${idx}`}
                  onClick={() => handleOptionSelect(opt)}
                  disabled={isAnswered}
                  className={`py-3.5 px-4 rounded-xl text-sm font-bold text-center transition-all cursor-pointer font-sans ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation Alert after replying */}
          {isAnswered && (
            <div className="mt-2 bg-slate-50/50 p-5 border border-slate-100 rounded-xl flex flex-col gap-2.5 animate-fade-in shadow-xs">
              <div className="flex gap-2 items-center text-sm">
                {selectedOption === currentQuestion.correctAnswer ? (
                  <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                    <CheckCircle className="w-5 h-5 text-emerald-555" />
                    Կատարյալ է
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-rose-750 font-bold">
                    <XCircle className="w-5 h-5 text-rose-500" />
                    Սխալ պատասխան
                  </span>
                )}
                <span className="text-slate-400 font-bold">| Իսպաներենի կանոններ.</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                {currentQuestion.explanation}
              </p>

              <button
                onClick={handleNext}
                className="mt-2 px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 self-end transition-all cursor-pointer shadow-md shadow-indigo-100"
              >
                Հաջորդ հարցը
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
          <h4 className="font-bold text-slate-900 text-xl">Հիանալի արդյունք!</h4>
          <p className="text-slate-500 text-sm max-w-sm mt-3 font-medium leading-relaxed">
            Դուք ավարտեցիք <b>Լրացրու բացթողումները</b> խաղը և յուրացրեցիք նախդիրների համակարգը:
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
              Խաղալ կրկին
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
