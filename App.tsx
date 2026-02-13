
import React, { useState } from 'react';
import { AppState, PoemParams } from './types';
import HeartBackground from './components/HeartBackground';
import RunawayButton from './components/RunawayButton';
import { generateBestiePoem } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.INITIAL);
  const [params, setParams] = useState<PoemParams>({
    bestieName: '',
    reason: '',
    vibe: 'sweet'
  });
  const [generatedPoem, setGeneratedPoem] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (params.bestieName.trim()) {
      setState(AppState.ASKING);
    }
  };

  const handleAccepted = () => {
    setState(AppState.ACCEPTED);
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

      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 z-10 border border-pink-100 relative">
        {state === AppState.INITIAL && (
          <div className="space-y-6 text-center">
            <h1 className="text-4xl font-pacifico text-pink-500 mb-2">Dumbass Bestie 💖</h1>
            <p className="text-gray-600">Enter your bestie's details to ask for forgiveness in the cutest way possible!</p>
            
            <form onSubmit={handleStart} className="space-y-4 text-left">
              <div>
                <label className="block text-sm font-medium text-pink-400 ml-1">Bestie's Name</label>
                <input
                  type="text"
                  required
                  value={params.bestieName}
                  onChange={(e) => setParams({ ...params, bestieName: e.target.value })}
                  placeholder="e.g. Sarah"
                  className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-pink-400 ml-1">Why are you sorry?</label>
                <input
                  type="text"
                  required
                  value={params.reason}
                  onChange={(e) => setParams({ ...params, reason: e.target.value })}
                  placeholder="e.g. forgot to text back"
                  className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white/50"
                />
              </div>
              <div className="flex justify-between gap-2">
                {(['sweet', 'silly', 'dramatic'] as const).map((vibe) => (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => setParams({ ...params, vibe })}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                      params.vibe === vibe ? 'bg-pink-400 text-white shadow-inner' : 'bg-pink-50 text-pink-400 border border-pink-100'
                    }`}
                  >
                    {vibe.charAt(0).toUpperCase() + vibe.slice(1)}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-2xl shadow-lg hover:from-pink-500 hover:to-rose-500 transition-all transform hover:scale-[1.02]"
              >
                Let's Go! ✨
              </button>
            </form>
          </div>
        )}

        {state === AppState.ASKING && (
          <div className="text-center space-y-8 animate-in fade-in duration-500">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden bg-pink-50 flex items-center justify-center border-4 border-white shadow-lg">
              <img 
                src="https://picsum.photos/seed/cute-cat/400/400" 
                alt="Cute placeholder" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-gray-800">Forrest, {params.bestieName}?</h2>
              <p className="text-pink-500 font-medium">I'm so sorry I {params.reason}! 🥺</p>
              <p className="text-gray-500 text-sm italic">Will you forgive your dumbass bestie?</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={handleAccepted}
                className="px-12 py-3 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 transition-all transform hover:scale-110 active:scale-95"
              >
                YES! 🥰
              </button>
              <RunawayButton label="No. 😠" onClick={() => {}} />
            </div>
          </div>
        )}

        {state === AppState.ACCEPTED && (
          <div className="text-center space-y-8 animate-in zoom-in duration-700">
            <div className="text-8xl">🎉💖✨</div>
            <h2 className="text-3xl font-pacifico text-pink-500">YAAAAY!</h2>
            <p className="text-gray-600">I knew you loved me! Besties forever! 👯‍♀️</p>
            
            <div className="p-6 bg-pink-50 rounded-3xl border border-pink-100 shadow-inner">
              <p className="text-sm text-pink-400 mb-4">Wanna see a special letter I wrote for you?</p>
              <button
                onClick={handleGenerateLetter}
                className="px-8 py-3 bg-white text-pink-500 font-bold border-2 border-pink-200 rounded-full hover:bg-pink-400 hover:text-white transition-all shadow-sm"
              >
                Show me the letter! 💌
              </button>
            </div>
          </div>
        )}

        {state === AppState.GENERATING_LETTER && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-pacifico text-pink-500">My Special Note 🎀</h2>
            
            {isLoading ? (
              <div className="py-12 flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                <p className="text-pink-400 animate-pulse">Thinking of cute things to say...</p>
              </div>
            ) : (
              <div className="relative p-6 bg-amber-50 rounded-2xl border-2 border-dashed border-pink-200 shadow-md transform -rotate-1">
                <div className="absolute -top-4 -right-4 text-4xl transform rotate-12">🌹</div>
                <div className="absolute -bottom-4 -left-4 text-4xl transform -rotate-12">🦄</div>
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed font-medium italic">
                  "{generatedPoem}"
                </p>
                <div className="mt-6 pt-4 border-t border-pink-100 text-sm text-pink-300 text-right">
                  Love always, Your Fav Dumbass 💖
                </div>
              </div>
            )}

            {!isLoading && (
              <button
                onClick={() => setState(AppState.INITIAL)}
                className="text-pink-400 text-sm hover:underline"
              >
                Start Over
              </button>
            )}
          </div>
        )}
      </div>

      <footer className="fixed bottom-4 text-center text-pink-300 text-xs w-full pointer-events-none">
        Made with ❤️ for the bestie who never stays mad long.
      </footer>
    </div>
  );
};

export default App;
