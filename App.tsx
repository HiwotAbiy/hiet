
import React, { useState, useEffect } from 'react';
import { AppState, PoemParams } from './types.ts';
import HeartBackground from './components/HeartBackground.tsx';
import RunawayButton from './components/RunawayButton.tsx';
import { generateBestiePoem } from './services/geminiService.ts';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.INITIAL);
  const [params, setParams] = useState<PoemParams>({
    bestieName: '',
    reason: '',
    vibe: 'sweet'
  });
  const [generatedPoem, setGeneratedPoem] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [yesButtonSize, setYesButtonSize] = useState(1);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (params.bestieName.trim() && params.reason.trim()) {
      setState(AppState.ASKING);
    }
  };

  const handleAccepted = () => {
    setState(AppState.ACCEPTED);
  };

  const handleNoHover = () => {
    setYesButtonSize(prev => prev + 0.15);
  };

  const handleGenerateLetter = async () => {
    setIsLoading(true);
    setState(AppState.GENERATING_LETTER);
    const poem = await generateBestiePoem(params);
    setGeneratedPoem(poem);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <HeartBackground />

      <div className="max-w-md w-full bg-white/90 backdrop-blur-lg rounded-[2.5rem] shadow-[0_20px_50px_rgba(255,182,193,0.3)] p-8 z-10 border border-pink-100 relative transition-all duration-500">
        
        {state === AppState.INITIAL && (
          <div className="space-y-6 text-center animate-in fade-in zoom-in duration-500">
            <div className="mb-4">
               <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHY5Mmtwdnk4ZW04dzBwOHM4NHN6emQxdG8yeW9rdjF3eXNqZzdpMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/8mNOf87w462j3jW4XW/giphy.gif" alt="Cute Bear" className="w-32 h-32 mx-auto" />
            </div>
            <h1 className="text-4xl font-pacifico text-pink-500 mb-2">Dumbass Bestie 💖</h1>
            <p className="text-gray-500 text-sm">Oopsie! Did you mess up again? Let's make it right!</p>
            
            <form onSubmit={handleStart} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-pink-400 uppercase tracking-wider ml-1">Bestie's Name</label>
                <input
                  type="text"
                  required
                  value={params.bestieName}
                  onChange={(e) => setParams({ ...params, bestieName: e.target.value })}
                  placeholder="Who is the lucky one?"
                  className="w-full px-5 py-3 rounded-2xl border-2 border-pink-50 focus:border-pink-300 focus:outline-none bg-pink-50/30 transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-pink-400 uppercase tracking-wider ml-1">Why are you sorry?</label>
                <textarea
                  required
                  value={params.reason}
                  onChange={(e) => setParams({ ...params, reason: e.target.value })}
                  placeholder="I forgot to buy snacks..."
                  className="w-full px-5 py-3 rounded-2xl border-2 border-pink-50 focus:border-pink-300 focus:outline-none bg-pink-50/30 transition-all resize-none"
                  rows={2}
                />
              </div>
              <div className="flex justify-between gap-2">
                {(['sweet', 'silly', 'dramatic'] as const).map((vibe) => (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => setParams({ ...params, vibe })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      params.vibe === vibe ? 'bg-pink-400 text-white shadow-lg scale-105' : 'bg-white text-pink-400 border border-pink-100'
                    }`}
                  >
                    {vibe.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-black rounded-2xl shadow-[0_10px_20px_rgba(244,114,182,0.4)] hover:shadow-pink-300/60 transition-all transform active:scale-95"
              >
                ASK FORGIVENESS ✨
              </button>
            </form>
          </div>
        )}

        {state === AppState.ASKING && (
          <div className="text-center space-y-6 animate-in fade-in duration-500">
            <div className="w-full max-w-[200px] mx-auto mb-4">
              <img 
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbXN6cmxxc2Z4ZHh4ZHRxbzhxZHFxeGRxeGRxeGRxeGRxeGRxeGRxZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif" 
                alt="Sad cute cat" 
                className="w-full h-auto rounded-3xl"
              />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-800 leading-tight">
                Hey {params.bestieName}, please don't be mad! 🥺
              </h2>
              <div className="bubble text-pink-600 font-medium italic">
                "I'm really sorry I {params.reason}. I'm a dumbass!"
              </div>
              <p className="text-gray-400 text-sm mt-4">Do you forgive me?</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 relative min-h-[100px]">
              <button
                onClick={handleAccepted}
                style={{ transform: `scale(${yesButtonSize})` }}
                className="px-10 py-3 bg-green-400 text-white font-black rounded-full shadow-xl hover:bg-green-500 transition-all z-20"
              >
                YES! 🥰
              </button>
              <div onMouseEnter={handleNoHover}>
                <RunawayButton label="No. 😠" onClick={handleNoHover} />
              </div>
            </div>
          </div>
        )}

        {state === AppState.ACCEPTED && (
          <div className="text-center space-y-8 animate-in zoom-in duration-700">
            <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNndxczRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/H762N7I75R8P0l5x6O/giphy.gif" alt="Happy dance" className="w-48 h-48 mx-auto" />
            <h2 className="text-4xl font-pacifico text-pink-500">I LOVE YOU!</h2>
            <p className="text-gray-500 italic">I promise to be (slightly) less of a dumbass from now on! 🤝</p>
            
            <div className="p-1 bg-gradient-to-tr from-pink-200 via-rose-200 to-pink-100 rounded-[2rem] shadow-inner">
              <div className="bg-white rounded-[1.8rem] p-6">
                <p className="text-sm text-gray-400 mb-4 font-bold">I also wrote this just for you...</p>
                <button
                  onClick={handleGenerateLetter}
                  className="w-full py-3 bg-pink-500 text-white font-black rounded-2xl hover:bg-pink-600 transition-all shadow-md"
                >
                  READ MY CONFESSION 💌
                </button>
              </div>
            </div>
          </div>
        )}

        {state === AppState.GENERATING_LETTER && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-pacifico text-pink-500">A Special Note 🎀</h2>
            
            {isLoading ? (
              <div className="py-12 flex flex-col items-center gap-4">
                <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExenoxNndxczRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeGRxeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/l0HlT278CqSgR7I6A/giphy.gif" alt="Writing" className="w-24 h-24" />
                <p className="text-pink-400 animate-pulse font-bold">Pouring my heart out...</p>
              </div>
            ) : (
              <div className="relative p-8 bg-[#fffcf5] rounded-3xl border-2 border-dashed border-pink-200 shadow-lg transform hover:rotate-0 transition-transform -rotate-1">
                <div className="absolute -top-6 -left-6 text-5xl">🧸</div>
                <div className="absolute -bottom-6 -right-6 text-5xl">✨</div>
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed font-medium font-serif italic text-lg">
                  {generatedPoem}
                </p>
                <div className="mt-8 pt-4 border-t-2 border-pink-50 text-pink-400 font-pacifico text-right text-xl">
                  Yours always, Dumbass 💖
                </div>
              </div>
            )}

            {!isLoading && (
              <button
                onClick={() => {
                  setState(AppState.INITIAL);
                  setYesButtonSize(1);
                }}
                className="px-6 py-2 bg-pink-50 text-pink-400 rounded-full text-xs font-bold hover:bg-pink-100 transition-colors"
              >
                I want to apologize again! 🔄
              </button>
            )}
          </div>
        )}
      </div>

      <footer className="fixed bottom-6 text-center text-pink-300 text-[10px] font-bold uppercase tracking-widest w-full pointer-events-none opacity-60">
        Bestie System v2.0 • Forgiveness Priority
      </footer>
    </div>
  );
};

export default App;
