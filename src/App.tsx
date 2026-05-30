/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Search, ArrowLeft, Plus, Check, FileWarning, PlayCircle } from 'lucide-react';
import { mockAnimeData } from './data';
import { Anime } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'details' | 'watchlist'>('home');
  const [selectedId, setSelectedId] = useState<string>('aot');
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [playerFixed, setPlayerFixed] = useState(true);

  const selectedAnime = mockAnimeData.find(a => a.id === selectedId) || null;

  const toggleWatchlist = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWatchlistIds(prev => 
      prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-red-500/30">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 bg-black/90 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('home')}
            className="text-xl font-bold tracking-tight select-none flex gap-1"
          >
            <span className="text-red-500">𝗢𝗖𝗧𝗔𝗚𝗥𝗔𝗠</span>
            <span className="text-white">𝗦𝗧𝗥𝗘𝗔𝗠</span>
          </button>
          
          <div className="hidden md:flex items-center gap-4 text-sm font-medium ml-4">
            <button 
              onClick={() => setCurrentView('home')}
              className={`${currentView === 'home' ? 'text-white' : 'text-neutral-400 hover:text-white transition-colors'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentView('watchlist')}
              className={`flex items-center gap-1.5 ${currentView === 'watchlist' ? 'text-white' : 'text-neutral-400 hover:text-white transition-colors'}`}
            >
              <Heart size={16} className={currentView === 'watchlist' ? 'fill-red-500 text-red-500' : ''} />
              Watchlist
            </button>
          </div>
        </div>

        {/* Mobile Watchlist Link (matching screenshot) */}
        <div className="md:hidden flex items-center gap-4">
           <button 
              onClick={() => setCurrentView('home')}
              className={`text-sm ${currentView === 'home' ? 'text-white' : 'text-neutral-400'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentView('watchlist')}
              className="flex flex-col items-center justify-center text-xs text-neutral-400 hover:text-white transition-colors"
            >
              <Heart size={20} className={currentView === 'watchlist' ? 'fill-red-500 text-red-500' : 'text-red-500 fill-red-500'} />
              <span>Watchlist</span>
            </button>
        </div>

        <button className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-full px-4 py-2 text-sm text-neutral-400 hover:bg-neutral-800 transition-colors">
          <Search size={16} />
          <span className="hidden sm:inline">Search anime...</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 pb-24">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-500">
            <h1 className="text-xl font-bold mb-4 text-white">Trending Now</h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
              {mockAnimeData.map(anime => (
                <div 
                  key={anime.id} 
                  onClick={() => {
                    setSelectedId(anime.id);
                    setPlayerFixed(false);
                    setCurrentView('details');
                  }}
                  className="group relative flex flex-col gap-2 cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-900">
                    <img 
                      src={anime.imageUrl} 
                      alt={anime.title} 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                       <PlayCircle size={32} className="text-white drop-shadow-lg" />
                    </div>
                  </div>
                  <h3 className="font-medium text-sm line-clamp-1 group-hover:text-red-400 transition-colors">{anime.title}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentView === 'watchlist' && (
          <div className="animate-in fade-in duration-500">
             <h1 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
              <Heart className="fill-red-500 text-red-500" size={20} /> My Watchlist
            </h1>
            {watchlistIds.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-neutral-500">
                <Heart size={40} className="mb-4 opacity-50" />
                <p className="text-sm">Your watchlist is empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
                 {mockAnimeData.filter(a => watchlistIds.includes(a.id)).map(anime => (
                  <div 
                    key={anime.id} 
                    onClick={() => {
                      setSelectedId(anime.id);
                      setPlayerFixed(false);
                      setCurrentView('details');
                    }}
                    className="group relative flex flex-col gap-2 cursor-pointer"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-900">
                      <img 
                        src={anime.imageUrl} 
                        alt={anime.title} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                       <button 
                        onClick={(e) => toggleWatchlist(anime.id, e)}
                        className="absolute top-2 right-2 p-1.5 bg-black/60 backdrop-blur-md rounded-full text-red-500 hover:bg-black/80 transition-colors"
                      >
                         <Heart size={16} className="fill-red-500" />
                      </button>
                    </div>
                    <h3 className="font-medium text-sm line-clamp-1 group-hover:text-red-400 transition-colors">{anime.title}</h3>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentView === 'details' && selectedAnime && (
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
            {/* Back Button */}
            <button 
              onClick={() => setCurrentView('home')}
              className="mb-6 flex items-center gap-2 px-4 py-2 text-sm font-medium border border-neutral-800 rounded-lg hover:bg-neutral-800 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>

            {/* Video Player Placeholder */}
            <div className="w-full max-w-3xl mx-auto aspect-video bg-neutral-900 border border-neutral-800 rounded-xl flex flex-col items-center justify-center text-center select-none overflow-hidden relative shadow-lg shadow-black/50 mb-6 cursor-pointer group">
                 <div className="absolute inset-0 bg-black flex items-center justify-center flex-col">
                    <img src={selectedAnime.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm mix-blend-luminosity" alt="backdrop" />
                    <PlayCircle size={56} className="text-white/80 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300 z-10" />
                    <p className="mt-4 text-sm text-white/70 font-medium z-10">Start Episode 1</p>
                 </div>
            </div>

            {/* Anime Info */}
            <div className="max-w-3xl mx-auto">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {selectedAnime.title}
                </h1>
                
                <button 
                  onClick={() => toggleWatchlist(selectedAnime.id)}
                  className="shrink-0 flex items-center gap-2 px-3 py-2 bg-neutral-800/80 hover:bg-neutral-700/80 border border-neutral-700 rounded-lg text-sm transition-all active:scale-95"
                >
                  {watchlistIds.includes(selectedAnime.id) ? (
                    <>
                      <Check size={16} className="text-green-500" />
                      <span className="font-medium">Watchlisted</span>
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      <span className="font-medium">Watchlist</span>
                    </>
                  )}
                </button>
              </div>

              <div className="prose prose-invert max-w-none text-sm text-neutral-400">
                <p className="leading-relaxed">
                  {selectedAnime.synopsis}
                </p>
              </div>
              
              {/* Extra details (optional, but good for completion) */}
               <div className="mt-6 flex flex-wrap gap-2 text-xs">
                 {selectedAnime.genres.map(g => (
                   <span key={g} className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400">
                      {g}
                   </span>
                 ))}
                 <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400">
                    ★ {selectedAnime.score}
                 </span>
                 <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400">
                    {selectedAnime.episodes} Episodes
                 </span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 🚀 Powered by 𝙱𝙹𝙴 ~ Clan */}
      <footer className="py-8 text-center text-xs text-neutral-600 font-medium select-none">
        Powered by <span className="text-red-500/80">𝙱𝙹𝙴 ~ Clan</span>
      </footer>
    </div>
  );
}
