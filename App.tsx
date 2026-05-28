import { useState, useEffect } from 'react';
import TheorySection from './TheorySection';
import ArticleSorter from './ArticleSorter';
import WordMatcher from './WordMatcher';
import FillBlanks from './FillBlanks';
import SpeedDrill from './SpeedDrill';
import SentenceBuilder from './SentenceBuilder';
import MasteryQuiz from './MasteryQuiz';

import { 
  BookOpen, 
  Gamepad2, 
  Trophy, 
  Zap, 
  Sparkles, 
  ChevronRight, 
  CheckCircle, 
  Award, 
  Star, 
  Compass, 
  GraduationCap
} from 'lucide-react';

interface GameInfo {
  id: string;
  number: number;
  title: string;
  description: string;
  difficulty: "A1 Սկսնակ" | "A1 Կայուն";
  duration: string;
  points: number;
}

const GAMES_LIST: GameInfo[] = [
  {
    id: "sorter",
    number: 1,
    title: "Որոշյալ Հոդերի Կարգավորիչ",
    description: "Տեղադրեք իսպաներեն հիմնական և բացառիկ գոյականները ճիշտ որոշյալ հոդերի սյունակներում (el, la, los, las)։",
    difficulty: "A1 Սկսնակ",
    duration: "2-3 րոպե",
    points: 12
  },
  {
    id: "matcher",
    number: 2,
    title: "Բառախաղ (Word Pair Matcher)",
    description: "Գտեք և միացրեք համապատասխան իսպաներեն և հայերեն բառակապակցություններն ու արտահայտությունները։",
    difficulty: "A1 Սկսնակ",
    duration: "2 րոպե",
    points: 80
  },
  {
    id: "blanks",
    number: 3,
    title: "Լրացրու Բացթողումները",
    description: "Կիրառեք ճիշտ որոշյալ հոդերը և պատկանելության կամ ուղղության կրճատ հոդերը (al, del) նախադասություններում։",
    difficulty: "A1 Կայուն",
    duration: "3-4 րոպե",
    points: 8
  },
  {
    id: "speed",
    number: 4,
    title: "Արագ Կողմնորոշում",
    description: "Կայծակնային արագությամբ որոշեք ճիշտ հոդը, քանի դեռ ժամանակաչափի սանդղակը չի սպառվել։",
    difficulty: "A1 Սկսնակ",
    duration: "1 րոպե",
    points: 12
  },
  {
    id: "builder",
    number: 5,
    title: "Նախադասության Կառուցող",
    description: "Կազմեք ճիշտ իսպաներեն նախադասություններ՝ տրված խառնված բառերի բլոկներից՝ ըստ հայերեն թարգմանության ուղեցույցի։",
    difficulty: "A1 Կայուն",
    duration: "3 րոպե",
    points: 6
  },
  {
    id: "quiz",
    number: 6,
    title: "Բացառությունների և Հատուկ Դեպքերի Վիկտորինա",
    description: "Մանրակրկիտ ստուգեք ձեր գիտելիքները բացառիկ բառերի (el agua, la mano, el problema, al/del) կանոնների վերաբերյալ։",
    difficulty: "A1 Կայուն",
    duration: "4-5 րոպե",
    points: 10
  }
];

export default function App() {
  const [activeSegment, setActiveSegment] = useState<"theory" | "games">("theory");
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  
  // Stats state (Persisted in localStorage)
  const [score, setScore] = useState<number>(() => {
    return Number(localStorage.getItem('es_learn_score') || '0');
  });
  const [streak, setStreak] = useState<number>(3); // simulated starting streak
  const [completedGames, setCompletedGames] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('es_learn_completed_games');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist scores
  useEffect(() => {
    localStorage.setItem('es_learn_score', score.toString());
  }, [score]);

  useEffect(() => {
    localStorage.setItem('es_learn_completed_games', JSON.stringify(completedGames));
  }, [completedGames]);

  const handleGameComplete = (gameId: string, gainedPoints: number) => {
    // Award 50 points flat for completing a game, plus interactive score elements
    const bonus = gainedPoints * 5;
    setScore(prev => prev + bonus + 50);

    // Track completed game
    if (!completedGames.includes(gameId)) {
      setCompletedGames(prev => [...prev, gameId]);
    }
  };

  const handleResetScores = () => {
    if (confirm("Ցանկանո՞ւմ եք զրոյացնել ձեր բոլոր միավորներն ու առաջընթացը:")) {
      setScore(0);
      setCompletedGames([]);
      localStorage.removeItem('es_learn_score');
      localStorage.removeItem('es_learn_completed_games');
    }
  };

  return (
    <div id="application_root" className="min-h-screen bg-slate-50/50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Header Banner - Polished Modern Theme */}
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-b border-indigo-900/30 py-8 px-4 md:px-8 relative overflow-hidden rounded-b-[2rem] shadow-xl">
        {/* Subtle Decorative abstract glowing accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          
          {/* Logo Title and Flags */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl shrink-0 shadow-lg animate-float">
              🇪🇸
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full border border-indigo-400/20">
                  Արմ ➔ Իսպ
                </span>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-200 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                  <span>🇦🇲 Հայերենից</span>
                  <span className="text-indigo-400">➔</span>
                  <span>🇪🇸 Իսպաներեն</span>
                </div>
              </div>
              <h1 className="font-sans font-extrabold text-white text-2xl md:text-3xl tracking-tight mt-2.5 drop-shadow-sm">
                Aprende Español: Իսպաներենի Ուսուցում
              </h1>
              <p className="text-xs text-slate-300 max-w-2xl mt-1.5 leading-relaxed opacity-90">
                Իսպաներենի որոշյալ հոդերի 18-մասանոց տեսություն և 6 ինտերակտիվ խաղեր A1 մակարդակի համար:
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap gap-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 shrink-0 w-full md:w-auto justify-around shadow-lg">
            {/* Score */}
            <div className="text-center px-2 flex flex-col items-center">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                Ընդհանուր Միավոր
              </span>
              <span className="text-sm font-extrabold text-white font-mono mt-1.5 flex items-center justify-center gap-1.5 bg-indigo-500/20 border border-indigo-500/30 px-3 py-1 rounded-full">
                <Trophy className="w-4 h-4 text-indigo-400 fill-indigo-400 shrink-0" />
                {score} XP
              </span>
            </div>

            <div className="w-px bg-white/10 self-stretch hidden sm:block"></div>

            {/* Streak */}
            <div className="text-center px-2 flex flex-col items-center">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                Օրերի Շարք
              </span>
              <span className="text-sm font-extrabold text-rose-300 font-mono mt-1.5 flex items-center justify-center gap-1.5 bg-rose-500/20 border border-rose-500/30 px-3 py-1 rounded-full">
                <Zap className="w-4 h-4 text-rose-400 fill-rose-400 shrink-0" />
                {streak} օր
              </span>
            </div>

            <div className="w-px bg-white/10 self-stretch hidden sm:block"></div>

            {/* Completed */}
            <div className="text-center px-2 flex flex-col items-center">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                Խաղացված
              </span>
              <span className="text-sm font-extrabold text-emerald-300 font-mono mt-1.5 flex items-center justify-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 rounded-full">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                {completedGames.length} / 6
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* Primary Segment Button Toggles - Textbook (Theory) VS Games */}
      <section className="bg-slate-50/80 backdrop-blur-md border-b border-slate-200 py-3.5 px-4 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex bg-slate-200/50 p-1 rounded-xl w-full sm:w-auto">
            <button
              onClick={() => {
                setActiveSegment("theory");
                setSelectedGameId(null);
              }}
              className={`flex-1 sm:flex-initial px-6 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeSegment === "theory" && !selectedGameId
                  ? "bg-white text-indigo-600 shadow-md shadow-slate-200/80"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Տեսություն և Կանոններ
            </button>
            <button
              onClick={() => setActiveSegment("games")}
              className={`flex-1 sm:flex-initial px-6 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeSegment === "games" || selectedGameId
                  ? "bg-white text-indigo-600 shadow-md shadow-slate-200/80"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              Գործնական 6 Խաղեր
            </button>
          </div>

          <div className="flex gap-3">
            {completedGames.length > 0 && (
              <button
                onClick={handleResetScores}
                className="text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-100 px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                Զրոյացնել առաջընթացը
              </button>
            )}
            
            <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Մակարդակը՝ <b className="text-slate-900">A1</b></span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main id="main_layout_body" className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        
        {/* Render Segment 1: Theory */}
        {activeSegment === "theory" && !selectedGameId && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Quick dashboard overview cards */}
            <div className="bg-gradient-to-r from-indigo-50 to-sky-50 rounded-2xl border border-indigo-100/50 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-indigo-600 text-white rounded-xl shrink-0 mt-0.5 shadow-md shadow-indigo-200">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base md:text-lg">Ինչպես սովորել այս թեման.</h3>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1.5 max-w-xl">
                    Ուսումնասիրեք ձախ կողմում ներկայացված տեսական <b className="text-indigo-600 font-semibold">18 բաժինները</b>, որտեղ տրված են իսպաներեն որոշյալ հոդերի սեռն ու թիվը, բացառությունները (ինչպես <i>el problema</i> կամ <i>la mano</i>) և օգտագործման կանոնները: Այնուհետև անցեք <b className="text-indigo-600 font-semibold">Գործնական խաղերին</b>՝ գիտելիքներն ամրապնդելու համար։
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveSegment("games")}
                className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transition-all shrink-0 cursor-pointer"
              >
                Անցնել Խաղերին ➔
              </button>
            </div>

            <TheorySection />
          </div>
        )}

        {/* Render Segment 2: Games Catalog or Selected Active Game View */}
        {(activeSegment === "games" || selectedGameId) && (
          <div className="animate-fade-in flex flex-col gap-6">

            {/* Back to Games Catalog Button if inside a specific game */}
            {selectedGameId && (
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setSelectedGameId(null)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 bg-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  ◀ Վերադառնալ բոլոր խաղերին
                </button>
                <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
                  <span className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider">Խաղն Ընթացքի մեջ է</span>
                </div>
              </div>
            )}

            {/* If no game is selected, show general Games catalog */}
            {!selectedGameId ? (
              <div>
                <div className="mb-6">
                  <h2 className="font-sans font-extrabold text-slate-900 text-xl md:text-2xl tracking-tight">
                    Ինտերակտիվ Ուսուցողական Խաղեր (A1)
                  </h2>
                  <p className="text-sm text-slate-500 font-medium mt-1.5">
                    Յուրաքանչյուր խաղ կենտրոնանում է որոշակի դասի վրա։ Խաղալով դուք վաստակում եք XP միավորներ և բարելավում ձեր իսպաներենը:
                  </p>
                </div>

                {/* Grid of 6 Games */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {GAMES_LIST.map((game) => {
                    const isCompleted = completedGames.includes(game.id);
                    return (
                      <div
                        key={game.id}
                        id={`game_card_element_${game.id}`}
                        className={`bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between shadow-xs relative overflow-hidden group transition-all duration-300 hover:shadow-xl hover:shadow-indigo-100/40 hover:-translate-y-1 ${
                          isCompleted 
                            ? "bg-gradient-to-b from-white to-emerald-50/10 border-emerald-100/40" 
                            : "bg-white"
                        }`}
                      >
                        {/* Completed Check badge */}
                        {isCompleted && (
                          <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-600 p-1.5 rounded-full flex items-center justify-center border border-emerald-100" title="Ավարտված է">
                            <CheckCircle className="w-4 h-4" />
                          </div>
                        )}

                        <div>
                          {/* Card Top Level */}
                          <div className="flex items-center gap-2 mb-3.5">
                            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 font-sans font-bold text-xs flex items-center justify-center">
                              {game.number}
                            </span>
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-100 px-20 py-0.5 rounded-md">
                              {game.difficulty}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="font-sans font-bold text-slate-900 text-base tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">
                            {game.title}
                          </h4>

                          {/* Description */}
                          <p className="text-xs text-slate-500 font-medium leading-relaxed min-h-[48px]">
                            {game.description}
                          </p>
                        </div>

                        {/* Card bottom info */}
                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2.5">
                          <div className="flex gap-3 text-[10px] text-slate-400 font-bold">
                            <span>⏱️ {game.duration}</span>
                            <span className="text-indigo-600">🎯 +{game.points * 5 + 50} XP</span>
                          </div>
                          <button
                            onClick={() => setSelectedGameId(game.id)}
                            className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer ${
                              isCompleted 
                                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-100"
                            }`}
                          >
                            {isCompleted ? "Կրկնել խաղը" : "Խաղալ ➔"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* If a game is active, render the respective game component wrapper */
              <div className="mt-2 text-slate-800">
                {selectedGameId === "sorter" && (
                  <ArticleSorter onGameComplete={(score) => handleGameComplete("sorter", score)} />
                )}
                {selectedGameId === "matcher" && (
                  <WordMatcher onGameComplete={(score) => handleGameComplete("matcher", score)} />
                )}
                {selectedGameId === "blanks" && (
                  <FillBlanks onGameComplete={(score) => handleGameComplete("blanks", score)} />
                )}
                {selectedGameId === "speed" && (
                  <SpeedDrill onGameComplete={(score) => handleGameComplete("speed", score)} />
                )}
                {selectedGameId === "builder" && (
                  <SentenceBuilder onGameComplete={(score) => handleGameComplete("builder", score)} />
                )}
                {selectedGameId === "quiz" && (
                  <MasteryQuiz onGameComplete={(score) => handleGameComplete("quiz", score)} />
                )}
              </div>
            )}

          </div>
        )}

      </main>

      {/* Modern footer */}
      <footer className="mt-auto bg-slate-900 border-t border-slate-800 py-8 text-center text-xs text-slate-400 font-medium">
        <p>Aprende Español (Իսպաներենի որոշյալ հոդերի ուսուցում) • A1 Level Mastery Module</p>
        <p className="mt-1.5 font-sans text-indigo-400">🇦🇲 Ստեղծված է հատուկ հայախոսների համար 🇪🇸</p>
      </footer>

    </div>
  );
}
