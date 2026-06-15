import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import CodeCard from '../components/CodeCard';
import { LanguageTopic } from '../types/index';
import { useFavorites } from '../hooks/useFavorites';
import { LANGUAGE_TOPICS } from '../data/homeTopics';

const DATA_STREAMS = [
  { cls: 'data-stream',      style: { left: '5%',  animationDelay: '0s'   }, text: 'JAVASCRIPT' },
  { cls: 'data-stream',      style: { left: '15%', animationDelay: '3s'   }, text: 'PYTHON'     },
  { cls: 'data-stream',      style: { left: '28%', animationDelay: '6s'   }, text: 'REACT'      },
  { cls: 'data-stream',      style: { left: '40%', animationDelay: '1s'   }, text: 'TYPESCRIPT' },
  { cls: 'data-stream',      style: { left: '55%', animationDelay: '4s'   }, text: 'HTML'       },
  { cls: 'data-stream',      style: { left: '68%', animationDelay: '2s'   }, text: 'CSS'        },
  { cls: 'data-stream',      style: { left: '80%', animationDelay: '5s'   }, text: 'GIT'        },
  { cls: 'data-stream',      style: { left: '92%', animationDelay: '1.5s' }, text: 'NODE'       },
  { cls: 'data-stream-alt',  style: { left: '10%', animationDelay: '2s'   }, text: 'FUNCTION'   },
  { cls: 'data-stream-alt',  style: { left: '48%', animationDelay: '5s'   }, text: 'ASYNC/AWAIT'},
  { cls: 'data-stream-slow', style: { left: '22%', animationDelay: '3s'   }, text: 'IMPORT'     },
  { cls: 'data-stream-slow', style: { left: '75%', animationDelay: '7s'   }, text: 'EXPORT'     },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { favorites, toggleFavorite, isFavorite, isLoaded } = useFavorites();

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(LANGUAGE_TOPICS.map(t => t.category)))],
    []
  );

  const categoryStats = useMemo(
    () => LANGUAGE_TOPICS.reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + 1; return acc; }, {} as Record<string, number>),
    []
  );

  const filteredTopics = useMemo(() => LANGUAGE_TOPICS.filter(topic => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch = searchTerm === '' ||
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.topics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  }), [selectedCategory, searchTerm]);

  const handleCardClick = (topic: LanguageTopic) => {
    const route = topic.route ?? LANGUAGE_TOPICS.find(t => t.id === topic.id)?.route;
    if (route) navigate(route);
  };

  const categoryCount = categories.length - 1;

  return (
    <div className="min-h-screen bg-black">
      {/* Fixed background layer — persists as you scroll */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-25"><div className="matrix-rain" /></div>
        <div className="absolute inset-0 opacity-15"><div className="scanlines" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
        <div className="absolute inset-0 overflow-hidden">
          {DATA_STREAMS.map((s, i) => (
            <div key={i} className={s.cls} style={s.style}>{s.text}</div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="relative z-50 bg-black/80 backdrop-blur-sm border-b border-green-500/30 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-3xl font-mono font-bold text-green-400 matrix-glow">
              <span className="text-green-300">[</span>
              <span className="glitch-text" data-text="CodeBank">CodeBank</span>
              <span className="text-green-300">]</span>
            </h1>
            <div className="flex items-center gap-2 text-xs text-green-400/70 bg-black/50 px-3 py-1.5 rounded border border-green-500/20 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Personal Code Database
            </div>
          </div>
        </div>
      </header>

      {/* HERO — fills remaining viewport */}
      <section
        className="relative z-10 flex items-center justify-center px-4 py-8"
        style={{ minHeight: 'calc(100vh - 64px)' }}
      >
        <div className="w-full max-w-2xl">
          <div className="terminal-window">
            {/* Chrome bar */}
            <div className="terminal-chrome">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70 block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
              </div>
              <span className="text-green-500/50 text-xs font-mono ml-2 select-none">
                codebank@system — bash — 80×24
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-8 md:p-10">
              {/* Boot sequence */}
              <div className="font-mono text-sm mb-8 space-y-1">
                <div>
                  <span className="text-green-400">$</span>{' '}
                  <span className="text-green-300/80">./codebank --init</span>
                </div>
                <div className="text-green-500/50 pl-2">
                  Loading {LANGUAGE_TOPICS.length} entries across {categoryCount} categories...
                </div>
                <div className="text-green-400/80 pl-2">
                  Access granted.{' '}
                  <span className="text-green-300">Welcome back.</span>
                </div>
              </div>

              {/* Big title */}
              <h2 className="text-6xl sm:text-7xl md:text-8xl font-mono font-black leading-none tracking-tight mb-4 hero-title-glow text-green-400">
                Code<span className="text-green-200">Bank</span>
              </h2>

              <p className="text-green-300/60 font-mono text-base mb-8">
                Programming snippets, guides, and solutions — always accessible.
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-6 flex-wrap font-mono text-sm mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-green-500/50">entries</span>
                  <span className="text-xl font-bold text-green-400">{LANGUAGE_TOPICS.length}</span>
                </div>
                <div className="w-px h-5 bg-green-500/25" />
                <div className="flex items-center gap-2">
                  <span className="text-green-500/50">categories</span>
                  <span className="text-xl font-bold text-green-400">{categoryCount}</span>
                </div>
                <div className="w-px h-5 bg-green-500/25" />
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-300/80">system online</span>
                </div>
              </div>

              {/* Cursor line */}
              <div className="font-mono text-green-400/50 text-sm">
                <span className="text-green-400">$</span>{' '}
                <span className="cursor-blink">█</span>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="text-center mt-6">
            <p className="font-mono text-xs text-green-500/35 animate-bounce">
              ↓ scroll to explore
            </p>
          </div>
        </div>
      </section>

      {/* Content below fold */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Stats / category grid */}
        <div className="mb-12">
          <div className="bg-black/60 backdrop-blur-sm rounded-xl border border-green-500/25 p-8">
            <h3 className="text-lg font-mono font-bold text-center mb-8 text-green-400/80 uppercase tracking-widest text-sm">
              — Database Statistics —
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(categoryStats).map(([category, count], index) => (
                <div
                  key={category}
                  className="group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => {
                    setSelectedCategory(category);
                    setSearchTerm('');
                    const el = document.getElementById('filtered-content');
                    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                  }}
                >
                  <div className="bg-black/80 border border-green-500/30 rounded-lg p-4 hover:border-green-400 transition-all duration-200 hover:-translate-y-0.5 text-center group-hover:shadow-[0_0_20px_rgba(0,255,0,0.15)]">
                    <div className="text-3xl font-mono font-black text-green-400 mb-1 group-hover:text-green-300 transition-colors">
                      {count}
                    </div>
                    <div className="text-xs font-mono text-green-500/60 uppercase tracking-wide leading-tight">
                      {category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/70 border border-green-500/25 rounded font-mono text-sm">
                <span className="text-green-500/60">total:</span>
                <span className="font-bold text-green-400">{LANGUAGE_TOPICS.length} entries</span>
              </span>
            </div>
          </div>
        </div>

        {/* Favorites */}
        {isLoaded && favorites.length > 0 && (
          <div className="mb-12">
            <h3 className="text-sm font-mono font-bold text-center mb-6 text-green-400/60 uppercase tracking-widest">
              — Your Favorites —
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((topic, index) => (
                <div key={topic.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-fade-in">
                  <CodeCard
                    topic={topic}
                    to={topic.route ?? LANGUAGE_TOPICS.find(t => t.id === topic.id)?.route}
                    onClick={() => handleCardClick(topic)}
                    isFavorite={isFavorite(topic.id)}
                    onToggleFavorite={isLoaded ? toggleFavorite : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search & Filter */}
        <div className="mb-10 space-y-5" id="filtered-content">
          <div className="relative max-w-2xl mx-auto">
            <div className="flex items-center bg-black/90 border border-green-500/40 rounded-lg overflow-hidden focus-within:border-green-400 focus-within:shadow-[0_0_20px_rgba(0,255,0,0.15)] transition-all duration-200">
              <span className="px-4 text-green-500/60 font-mono text-sm select-none border-r border-green-500/25 py-3.5">$</span>
              <input
                type="text"
                placeholder="search topics..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3.5 bg-transparent border-none outline-none text-green-300 font-mono text-sm placeholder-green-500/35"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="px-3 text-green-500/50 hover:text-green-300 font-mono text-sm transition-colors"
                >×</button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-150 ${
                  selectedCategory === category
                    ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(0,255,0,0.4)]'
                    : 'bg-black/70 text-green-400/70 border border-green-500/30 hover:border-green-400 hover:text-green-200'
                }`}
              >
                {category === 'all' ? 'ALL' : category}
              </button>
            ))}
          </div>

          <div className="text-center font-mono text-xs text-green-500/50">
            {filteredTopics.length} of {LANGUAGE_TOPICS.length} entries
          </div>
        </div>

        {/* Cards */}
        <div className="mb-8">
          {filteredTopics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredTopics.map((topic, index) => (
                <div key={topic.id} style={{ animationDelay: `${index * 40}ms` }} className="animate-fade-in">
                  <CodeCard
                    topic={topic}
                    to={topic.route ?? LANGUAGE_TOPICS.find(t => t.id === topic.id)?.route}
                    onClick={() => handleCardClick(topic)}
                    isFavorite={isFavorite(topic.id)}
                    onToggleFavorite={isLoaded ? toggleFavorite : undefined}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-mono text-green-400/60 mb-2">No results found</h3>
              <p className="text-green-500/40 font-mono text-sm">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HomePage;
