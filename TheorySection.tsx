import { useState } from 'react';
import { THEORY_LESSONS } from './data';
import { Search, BookOpen, Info, CheckCircle2, AlertCircle } from 'lucide-react';

export default function TheorySection() {
  const [activeTab, setActiveTab] = useState<string>("intro");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Filter lessons based on search query
  const filteredLessons = THEORY_LESSONS.filter(lesson => 
    lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lesson.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lesson.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lesson.sections.some(s => 
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.examples.some(ex => 
        ex.spanish.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ex.armenian.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  );

  const currentLesson = THEORY_LESSONS.find(l => l.id === activeTab) || THEORY_LESSONS[0];

  return (
    <div id="theory_section_container" className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar - Chapter Navigation */}
      <div id="theory_sidebar" className="lg:col-span-1 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col gap-4">
        <h3 className="font-sans font-bold text-slate-800 text-lg flex items-center gap-2 pb-2.5 border-b border-slate-100 mb-0.5">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          Բաժիններ
        </h3>
        
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            id="search_theory_input"
            placeholder="Որոնել..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 focus:border-indigo-400 bg-slate-50/50 focus:bg-white rounded-xl text-sm font-semibold focus:outline-none transition-all text-slate-800 placeholder:text-slate-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
        </div>

        {/* Lesson List */}
        <div id="theory_lessons_list" className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-1">
          {filteredLessons.length > 0 ? (
            filteredLessons.map((lesson) => {
              const isActive = lesson.id === activeTab;
              return (
                <button
                  key={lesson.id}
                  id={`lesson_tab_${lesson.id}`}
                  onClick={() => setActiveTab(lesson.id)}
                  className={`w-full text-left p-3 rounded-lg text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" 
                      : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50 border border-slate-100/50 bg-white"
                  }`}
                >
                  <p className="truncate font-bold">{lesson.title}</p>
                  <p className={`text-[10px] truncate mt-0.5 ${isActive ? "text-white/80 font-medium" : "text-slate-400 font-semibold"}`}>{lesson.subtitle}</p>
                </button>
              );
            })
          ) : (
            <p className="text-xs text-slate-400 font-semibold py-4 text-center">Ոչինչ չի գտնվել</p>
          )}
        </div>
      </div>

      {/* Main Content - Current Lesson Chapter */}
      <div id="theory_content_panel" className="lg:col-span-3 bg-white p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-md flex flex-col gap-6">
        {currentLesson ? (
          <div>
            {/* Header */}
            <div className="border-b border-slate-100 pb-5 mb-6">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                Իսպաներենի Ուսումնական Նյութ (A1)
              </span>
              <h2 className="font-sans font-extrabold text-slate-900 text-2xl md:text-3xl mt-4 tracking-tight">
                {currentLesson.title}
              </h2>
              <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">
                {currentLesson.subtitle}
              </p>
            </div>

            {/* Description / Introduction */}
            <div className="bg-indigo-50/40 p-5 rounded-xl border border-indigo-100/50 mb-6 flex gap-3 items-start">
              <Info className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap font-medium font-sans">
                {currentLesson.description}
              </p>
            </div>

            {/* Sections and Examples */}
            <div className="flex flex-col gap-6 font-semibold">
              {currentLesson.sections.map((sec, sIdx) => (
                <div key={sIdx} className="border border-slate-100 rounded-xl p-5 bg-slate-50/50">
                  <h4 className="font-extrabold text-slate-800 mb-4 text-xs tracking-wider uppercase border-b border-slate-200/60 pb-2 flex items-center justify-between">
                    <span>{sec.title}</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sec.examples.map((ex, eIdx) => {
                      // Detect if it is marked as error/wrong in text
                      const isWrong = ex.spanish.includes("ՍԽԱԼ") || ex.spanish.includes("(Սխալ)") || ex.spanish.includes("(ՍԽԱԼ)");
                      const isRight = ex.spanish.includes("ՃԻՇՏ") || ex.spanish.includes("(Ճիշտ)") || ex.spanish.includes("(ՃԻՇՏ)");
                      
                      return (
                        <div
                          key={eIdx}
                          className={`p-4 rounded-xl border flex flex-col justify-between transition-all bg-white shadow-xs ${
                            isWrong
                              ? "bg-rose-50/40 border-rose-100 text-rose-950"
                              : isRight
                              ? "bg-emerald-50/40 border-emerald-100 text-teal-950"
                              : "border-slate-100 hover:border-slate-200"
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-mono font-bold text-base tracking-wide text-indigo-600">
                              {ex.spanish}
                            </span>
                            {isWrong ? (
                              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                            ) : isRight ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            ) : null}
                          </div>
                          
                          <div className="mt-2 text-slate-700 text-sm font-medium">
                            {ex.armenian}
                          </div>

                          {ex.note && (
                            <div className={`mt-2.5 pt-2 border-t border-dashed text-xs leading-relaxed ${
                              isWrong ? "border-rose-200/60 text-rose-800" : isRight ? "border-emerald-200/60 text-emerald-800" : "border-slate-100 text-slate-400"
                            }`}>
                              <span className="font-bold block mb-0.5">Բացատրություն:</span>
                              {ex.note}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Grammar Tip Callout representing Section 14/15/16 */}
            <div className="mt-8 bg-gradient-to-r from-amber-50 via-orange-50/10 to-amber-50 p-6 rounded-xl border border-amber-150 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="font-sans font-bold text-slate-800 text-base">💡 Գիտեի՞ք արդյոք։</h4>
                <p className="text-xs text-slate-650 font-medium mt-1 leading-relaxed max-w-xl">
                  Իսպաներենում <b>el agua</b> (ջուրը) բառը եզակի թվով ստանում է արական <b>el</b> հոդը, բայց այն իրականում իգական սեռի է: Դրա համար «սառը ջուրը» թարգմանվում է <b>el agua fría</b> (իգական ածականով):
                </p>
              </div>
              <button 
                onClick={() => setActiveTab("el_agua_special")} 
                className="text-xs font-bold text-amber-800 bg-white hover:bg-amber-50/50 border border-amber-200 px-4 py-2.5 rounded-xl shrink-0 transition-all cursor-pointer shadow-xs"
              >
                Կարդալ ավելին
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400 font-semibold">
            Ընտրեք որևէ բաժին ձախակողմյան ցանկից։
          </div>
        )}
      </div>
    </div>
  );
}
