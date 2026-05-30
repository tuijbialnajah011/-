/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Heart, Search, ArrowLeft, Plus, Check, FileWarning, PlayCircle, Loader2 } from 'lucide-react';
import { mockAnimeData } from './data';
import { Anime } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'details' | 'watchlist'>('home');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [playerFixed, setPlayerFixed] = useState(false);
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch('https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=25')
      .then(res => res.json())
      .then(data => {
        const formatted = data.data.map((item: any) => ({
          id: item.mal_id.toString(),
          title: item.title_english || item.title,
          japaneseTitle: item.title_japanese,
          synopsis: item.synopsis || "No synopsis available.",
          imageUrl: item.images.webp.large_image_url,
          episodes: item.episodes || 0,
          status: item.status,
          score: item.score || 0,
          genres: item.genres.map((g: any) => g.name),
          youtubeId: item.trailer?.youtube_id
        }));
        setAnimeList(formatted);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Error fetching anime:", err);
        setAnimeList(mockAnimeData);
        setIsLoading(false);
      });
  }, []);

  const selectedAnime = animeList.find(a => a.id === selectedId) || null;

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
      <main className="max-w-[1400px] w-full mx-auto p-4 sm:p-6 lg:p-8 pb-24">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-500">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-neutral-500">
                <Loader2 className="animate-spin text-red-500 mb-4" size={40} />
                <p className="text-sm">Fetching live anime data...</p>
              </div>
            ) : (
            <>
              {/* Premium Hero Section for Home */}
              {animeList.length > 0 && (
                <div className="relative w-full aspect-[21/9] sm:aspect-[21/7] rounded-2xl overflow-hidden mb-12 shadow-2xl group cursor-pointer"
                  onClick={() => {
                    setSelectedId(animeList[0].id);
                    setPlayerFixed(false);
                    setCurrentView('details');
                  }}
                >
                  <img src={animeList[0].imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity transform group-hover:scale-105 transition-transform duration-700" alt="Hero anime backdrop" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/40 to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 p-6 sm:p-10 lg:p-14 w-full flex flex-col md:w-2/3">
                    <span className="text-red-500 font-bold tracking-wider text-xs sm:text-sm mb-2 sm:mb-4 uppercase">#1 Trending</span>
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg line-clamp-2">
                       {animeList[0].title}
                    </h1>
                    <p className="hidden sm:block text-neutral-300 text-sm sm:text-base mb-6 line-clamp-3 max-w-2xl text-shadow-md">
                      {animeList[0].synopsis}
                    </p>
                    <div className="flex gap-4">
                      <button className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg shadow-red-500/30">
                        <PlayCircle size={20} />
                        Watch Trailer
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <h2 className="text-2xl font-bold mb-6 text-white border-l-4 border-red-500 pl-3">Popular This Season</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4 sm:gap-5">
                {animeList.map(anime => (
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
            </>
            )}
          </div>
        )}

        {currentView === 'watchlist' && (
          <div className="animate-in fade-in duration-500">
             <h1 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
              <Heart className="fill-red-500 text-red-500" size={20} /> My Watchlist
            </h1>
            {watchlistIds.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-neutral-500 bg-neutral-900/30 rounded-2xl border border-neutral-800/50">
                <Heart size={48} className="mb-6 opacity-40 text-red-500" />
                <p className="text-lg font-medium">Your watchlist is completely empty.</p>
                <p className="text-sm mt-2">Find some great anime to track!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 sm:gap-5">
                 {animeList.filter(a => watchlistIds.includes(a.id)).map(anime => (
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
          <div className="animate-in fade-in duration-500">
            {/* Absolute Backdrop for Premium Feel */}
            <div className="absolute top-0 left-0 w-full h-[60vh] -z-10 pointer-events-none overflow-hidden">
               <img src={selectedAnime.imageUrl} className="w-full h-full object-cover opacity-10 blur-xl mix-blend-screen transform scale-110" alt="backdrop blur" />
               <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/20"></div>
            </div>

            {/* Back Button */}
            <button 
              onClick={() => setCurrentView('home')}
              className="mb-8 flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-full hover:bg-neutral-800 hover:text-white transition-colors w-fit"
            >
              <ArrowLeft size={16} />
              <span>Back to Browse</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 xl:gap-12 items-start">
              {/* Left Column: Player & Overview */}
              <div className="w-full">
                {/* Video Player Placeholder / YouTube Trailer */}
                <div 
                  className="w-full aspect-video bg-black rounded-2xl flex flex-col items-center justify-center text-center select-none overflow-hidden relative shadow-2xl shadow-black/80 ring-1 ring-white/10 mb-8 cursor-pointer group"
                  onClick={() => setPlayerFixed(true)}
                >
                  {playerFixed ? (
                    selectedAnime.youtubeId ? (
                      <iframe
                        className="absolute inset-0 w-full h-full animate-in fade-in"
                        src={`https://www.youtube.com/embed/${selectedAnime.youtubeId}?autoplay=1`}
                        title={`${selectedAnime.title} Trailer`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center flex-col animate-in fade-in">
                        <FileWarning size={48} className="mb-4 text-neutral-600" />
                        <p className="text-neutral-500">No video stream available</p>
                      </div>
                    )
                  ) : (
                    <div className="absolute inset-0 bg-black flex items-center justify-center flex-col">
                      <img src={selectedAnime.imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-30 transform group-hover:scale-105 transition-transform duration-700" alt="backdrop" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center backdrop-blur-md group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300 z-10 shadow-xl shadow-red-900/30">
                         <PlayCircle size={40} className="text-white ml-1" fill="currentColor" />
                      </div>
                      <p className="mt-6 text-sm text-white/90 font-medium z-10 tracking-widest uppercase">Play Stream Trailer</p>
                    </div>
                  )}
                </div>

                {/* Anime Info Main */}
                <div className="max-w-4xl">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6">
                    <div>
                      <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-2 drop-shadow-sm">
                        {selectedAnime.title}
                      </h1>
                      {selectedAnime.japaneseTitle && (
                         <p className="text-neutral-400 font-medium text-lg blur-[0.2px]">{selectedAnime.japaneseTitle}</p>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => toggleWatchlist(selectedAnime.id)}
                      className="shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-neutral-800/80 hover:bg-neutral-700/80 border border-neutral-700 rounded-xl font-bold transition-all active:scale-95 text-white w-full sm:w-auto"
                    >
                      {watchlistIds.includes(selectedAnime.id) ? (
                        <>
                          <Check size={18} className="text-green-400" />
                          <span>In Watchlist</span>
                        </>
                      ) : (
                        <>
                          <Plus size={18} />
                          <span>Add to Watchlist</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="prose prose-invert max-w-none text-base sm:text-lg text-neutral-300">
                    <p className="leading-relaxed whitespace-pre-wrap">
                      {selectedAnime.synopsis}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Poster & Metadata Sidebar */}
              <div className="w-full bg-neutral-900/40 border border-neutral-800/60 rounded-2xl p-6 backdrop-blur-xl shrink-0 sticky top-24">
                <div className="aspect-[3/4] w-full max-w-[200px] lg:max-w-full mx-auto rounded-xl overflow-hidden mb-6 shadow-2xl relative">
                  <img src={selectedAnime.imageUrl} alt={selectedAnime.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 px-2.5 py-1 bg-red-600 text-white font-bold text-xs rounded-md shadow-lg backdrop-blur-md">
                    ★ {selectedAnime.score}
                  </div>
                </div>
                
                <h3 className="text-white font-bold text-lg mb-4 border-b border-neutral-800 pb-2">Information</h3>
                
                <div className="flex flex-col gap-3 text-sm">
                   <div className="flex justify-between">
                     <span className="text-neutral-500">Status</span>
                     <span className="text-white font-medium">{selectedAnime.status}</span>
                   </div>
                   <div className="flex justify-between">
                     <span className="text-neutral-500">Episodes</span>
                     <span className="text-white font-medium">{selectedAnime.episodes > 0 ? selectedAnime.episodes : 'Ongoing'}</span>
                   </div>
                   <div className="flex justify-between items-start">
                     <span className="text-neutral-500 mt-1 shrink-0">Genres</span>
                     <div className="flex flex-wrap gap-1.5 justify-end pl-4">
                       {selectedAnime.genres.map(g => (
                         <span key={g} className="px-2 py-0.5 bg-neutral-800 text-neutral-300 rounded text-xs border border-neutral-700/50">
                            {g}
                         </span>
                       ))}
                     </div>
                   </div>
                </div>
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
