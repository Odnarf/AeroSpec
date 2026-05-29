/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Cpu, 
  Bike, 
  Zap, 
  Lightbulb, 
  ChevronRight, 
  CheckCircle2, 
  ArrowLeft,
  Info,
  Settings,
  Phone,
  LayoutGrid,
  Filter,
  Maximize2,
  Package,
  Settings2,
  AlertTriangle,
  Share2,
  MapPin,
  Moon,
  Bell
} from 'lucide-react';
import { CATEGORIES, PARTS, MECHANICS } from './data';
import { Part } from './types';

// Types for routing
type View = 'splash' | 'dashboard' | 'catalog' | 'details' | 'compatibility' | 'system';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [view, setView] = useState<View>('splash');
  const [previousView, setPreviousView] = useState<View>('dashboard');
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Part[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-low' | 'price-high' | 'name'>('relevance');

  useEffect(() => {
    if (view === 'splash') {
      const timer = setTimeout(() => setView('dashboard'), 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // Handle suggestions
  useEffect(() => {
    if (searchQuery.length > 1) {
      const filtered = PARTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 8);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  // Handle theme changes on body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const navigateToDetails = (part: Part) => {
    setPreviousView(view);
    setSelectedPart(part);
    setView('details');
  };

  const handleShare = (part: Part) => {
    const shareData = {
      title: `AeroSPEC - ${part.name}`,
      text: `Check out this ${part.brand} ${part.name} for Yamaha Aerox V3! Verified compatibility.`,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch((err) => console.log('Error sharing:', err));
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const dashboardStats = {
    verified: PARTS.length,
    brands: new Set(PARTS.map(p => p.brand)).size,
    unit: 'V3'
  };

  const categoryCounts = PARTS.reduce((acc, part) => {
    const cat = part.category.toLowerCase();
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const filteredParts = PARTS.filter(p => {
    const matchesSearch = !searchQuery || (
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subCategory.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesCategory = !activeCategory || p.category.toLowerCase() === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0; // Default: relevance (original data order)
  });

  // --- RENDERING FUNCTIONS ---

  const renderSplash = () => (
    <div className={`fixed inset-0 flex flex-col items-center justify-center z-50 ${isDarkMode ? 'bg-[#0A0A0A] text-white' : 'bg-[#F5F5F7] text-black'}`}>
      <div className="relative mb-8 text-center animate-in fade-in zoom-in duration-1000">
        <div className={`w-32 h-32 rounded-3xl flex items-center justify-center p-6 mb-6 mx-auto ${isDarkMode ? 'bg-white shadow-[0_0_50px_rgba(255,255,255,0.1)]' : 'bg-white shadow-xl'}`}>
          <Bike className="w-full h-full text-black" />
        </div>
        <h1 className="text-5xl font-black tracking-tighter mb-1 italic">
          <span className={isDarkMode ? 'text-white' : 'text-black'}>Aero</span>
          <span className="text-[#00D1FF]">SPEC</span>
        </h1>
        <p className="text-xs text-[#00D1FF] tracking-[0.4em] font-black italic">VERIFIED V3 COMPATIBILITY</p>
      </div>
      
      <div className={`w-48 h-1 rounded-full overflow-hidden mb-4 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full bg-[#00D1FF]"
        />
      </div>
      <p className="text-[10px] text-gray-500 font-mono tracking-widest">INITIALIZING V3 DATA...</p>
      
      <div className="mt-auto pb-12 text-center">
        <p className={`text-[8px] uppercase tracking-[0.3em] mb-1 ${isDarkMode ? 'text-gray-700' : 'text-gray-400'}`}>BATANGAS REGION • VERSION 1.0.0</p>
        <p className="text-[8px] text-[#00D1FF] font-mono">system.status === "ready"</p>
      </div>
    </div>
  );

  const renderHeader = (title: string, showBack = false, rightContent?: ReactNode) => (
    <header className={`sticky top-0 z-40 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b ${isDarkMode ? 'bg-[#0A0A0A]/80 border-white/5' : 'bg-white/80 border-black/5'}`}>
      <div className="flex items-center gap-4 flex-1">
        {showBack && !isSearchActive && (
          <button onClick={() => {
            if (view === 'details') {
              setView(previousView);
            } else if (view === 'catalog' || view === 'compatibility' || view === 'system') {
              setView('dashboard');
              setSearchQuery('');
              setActiveCategory(null);
            } else {
              setView('dashboard');
            }
          }} className={`p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}>
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        
        {isSearchActive ? (
          <div className="relative flex items-center gap-3 w-full animate-in fade-in slide-in-from-right-4 duration-300">
            <Search className="w-5 h-5 text-[#00D1FF]" />
            <input 
              autoFocus
              type="text"
              placeholder="Search V3 parts..."
              className={`bg-transparent border-none text-sm focus:outline-none w-full py-1 ${isDarkMode ? 'text-white placeholder:text-gray-500' : 'text-black placeholder:text-gray-400'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              onClick={() => {
                setIsSearchActive(false);
                setSearchQuery('');
                setSuggestions([]);
              }}
              className="text-[10px] font-black text-gray-500 uppercase tracking-widest"
            >
              CLOSE
            </button>

            {/* Header Search Suggestions */}
            <AnimatePresence>
              {suggestions.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute top-full left-[-2rem] right-[-1.5rem] mt-4 rounded-b-2xl border shadow-2xl overflow-hidden z-[100] ${isDarkMode ? 'bg-[#1A1A1A] border-white/10 shadow-black' : 'bg-white border-black/5 shadow-black/10'}`}
                >
                  {suggestions.map((part) => (
                    <button 
                      key={part.id}
                      onClick={() => {
                        navigateToDetails(part);
                        setIsSearchActive(false);
                        setSearchQuery('');
                        setSuggestions([]);
                      }}
                      className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors border-b last:border-none ${isDarkMode ? 'hover:bg-white/5 border-white/5' : 'hover:bg-gray-50 border-black/5'}`}
                    >
                      <div className="w-8 h-8 rounded bg-gray-800 overflow-hidden flex-shrink-0">
                        <img src={part.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-bold truncate ${isDarkMode ? 'text-white' : 'text-black'}`}>{part.name}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-600" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg ${isDarkMode ? 'bg-[#00D1FF]/10' : 'bg-black/5'}`}>
              <Bike className="w-5 h-5 text-[#00D1FF]" />
            </div>
            <div>
              <h2 className="text-xl font-black leading-none tracking-tight">
                <span className={isDarkMode ? 'text-white' : 'text-black'}>Aero</span>
                <span className="text-[#00D1FF]">SPEC</span>
              </h2>
              <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">BATANGAS V3 CATALOG</p>
            </div>
          </div>
        )}
      </div>
      {!isSearchActive && (
        <div className="flex items-center gap-1">
          {view === 'catalog' && (
            <button onClick={() => setIsSearchActive(true)} className={`p-2 rounded-full hover:bg-white/5 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              {/* SVG REMOVED PER REQUEST */}
            </button>
          )}
          {rightContent}
        </div>
      )}
    </header>
  );

  const renderDashboard = () => (
    <div className={`min-h-screen pb-24 ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F7]'}`}>
      {renderHeader("AeroSPEC")}
      
      <div className="px-6 py-4">
        {/* Search Bar */}
        <div className="relative mb-8 z-50">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
          <input 
            type="text" 
            placeholder="Search V3 parts (e.g. YSS Shocks)"
            className={`w-full border rounded-xl py-4 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#00D1FF]/50 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5 text-white' : 'bg-white border-black/5 text-black'}`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchQuery) {
                setView('catalog');
                setIsSearchActive(true);
                setSuggestions([]);
              }
            }}
          />
          <button 
            onClick={() => setView('catalog')}
            className="absolute inset-y-0 right-4 flex items-center"
          >
            {/* SVG REMOVED PER REQUEST */}
          </button>

          {/* Shopee-style Suggestions */}
          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`absolute top-full left-0 right-0 mt-2 rounded-xl border shadow-2xl overflow-hidden z-[100] ${isDarkMode ? 'bg-[#1A1A1A] border-white/10 shadow-black' : 'bg-white border-black/5 shadow-black/10'}`}
              >
                {suggestions.map((part) => (
                  <button 
                    key={part.id}
                    onClick={() => {
                      navigateToDetails(part);
                      setSearchQuery('');
                      setSuggestions([]);
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3 text-left transition-colors border-b last:border-none ${isDarkMode ? 'hover:bg-white/5 border-white/5' : 'hover:bg-gray-50 border-black/5'}`}
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-800">
                      <img src={part.imageUrl} alt="" className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${isDarkMode ? 'text-white' : 'text-black'}`}>{part.name}</p>
                      <p className="text-[10px] text-gray-500">{part.brand} • ₱{part.price.toLocaleString()}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                ))}
                <button 
                  onClick={() => {
                    setView('catalog');
                    setIsSearchActive(true);
                    setSuggestions([]);
                  }}
                  className={`w-full py-3 text-center text-[10px] font-bold tracking-widest ${isDarkMode ? 'bg-[#252525] text-[#00D1FF]' : 'bg-gray-50 text-[#00D1FF]'}`}
                >
                  SEE ALL RESULTS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: 'VERIFIED', value: dashboardStats.verified.toLocaleString(), color: 'text-[#00D1FF]' },
            { label: 'BRANDS', value: dashboardStats.brands.toString(), color: 'text-purple-400' },
            { label: 'UNIT', value: dashboardStats.unit, color: 'text-green-400' },
          ].map((stat, i) => (
            <div key={i} className={`rounded-xl p-4 border text-center ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className={`text-xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-[8px] text-gray-500 tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-10">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">CATEGORIES</h3>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon === 'Cpu' ? Cpu : cat.icon === 'Bike' ? Bike : cat.icon === 'Zap' ? Zap : Lightbulb;
              return (
                <button 
                  key={cat.id} 
                  onClick={() => { setActiveCategory(cat.id); setView('catalog'); }}
                  className={`border rounded-2xl p-6 text-left hover:border-[#00D1FF]/50 transition-all group ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00D1FF]/10 flex items-center justify-center mb-4 text-[#00D1FF] group-hover:bg-[#00D1FF] group-hover:text-black transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className={`font-bold text-lg mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>{cat.name}</h4>
                  <p className="text-[10px] text-gray-500">{categoryCounts[cat.id] || 0} Items</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recently Verified */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">RECENTLY VERIFIED</h3>
            <button onClick={() => setView('catalog')} className="text-xs font-bold text-[#00D1FF]">SEE ALL</button>
          </div>
          <div className="space-y-4">
            {PARTS.slice(0, 4).map((part) => (
              <button 
                key={part.id} 
                onClick={() => navigateToDetails(part)}
                className={`w-full flex gap-4 border rounded-2xl p-4 text-left hover:border-[#00D1FF]/50 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}
              >
                <div className="w-20 h-20 bg-[#2A2A2A] rounded-xl overflow-hidden flex-shrink-0">
                  <img src={part.imageUrl} alt={part.name} className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                    <span className="text-[8px] font-bold text-green-400 uppercase tracking-wider">V3 COMPATIBLE</span>
                  </div>
                  <h4 className={`font-bold text-sm truncate mb-0.5 ${isDarkMode ? 'text-white' : 'text-black'}`}>{part.name}</h4>
                  <p className="text-[10px] text-gray-500">{part.brand}</p>
                </div>
                <div className="flex flex-col items-end justify-center">
                  <div className={`text-sm font-bold mb-0.5 ${isDarkMode ? 'text-white' : 'text-black'}`}>₱{part.price.toLocaleString()}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Warning Toast */}
        <div className={`border rounded-xl p-4 flex gap-4 mt-8 ${isDarkMode ? 'bg-[#1A0F05] border-orange-900/30' : 'bg-orange-50 border-orange-200'}`}>
          <AlertTriangle className="w-6 h-6 text-orange-500 flex-shrink-0" />
          <p className={`text-[10px] leading-relaxed ${isDarkMode ? 'text-orange-200/70' : 'text-orange-800'}`}>
            V1/V2 parts often have different bolt patterns. Always check the V3 Verified badge before purchasing.
          </p>
        </div>
      </div>
    </div>
  );

  const renderCatalog = () => (
    <div className={`min-h-screen pb-48 ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F7]'}`}>
      {renderHeader(activeCategory ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1) : "Catalog", true)}
      
      <div className="px-6 py-4">
        {/* filter chips */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-6 px-6 no-scrollbar">
          {['ALL PARTS', 'BODY', 'ENGINE', 'ACCESSORIES'].map((tab) => (
            <button 
              key={tab}
              onClick={() => {
                const cat = tab === 'ALL PARTS' ? null : tab.toLowerCase();
                setActiveCategory(cat);
                if (tab === 'ALL PARTS') {
                  setSearchQuery('');
                  setIsSearchActive(false);
                }
              }}
              className={`px-6 py-2.5 rounded-lg text-[10px] font-bold tracking-widest transition-all ${
                (activeCategory === null && tab === 'ALL PARTS') || (activeCategory === tab.toLowerCase())
                  ? 'bg-white text-black' 
                  : (isDarkMode ? 'bg-[#1A1A1A] text-gray-400 border border-white/5' : 'bg-gray-200 text-gray-500 border border-black/5')
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={`flex items-center gap-1 mb-8 rounded-xl p-1.5 ${isDarkMode ? 'bg-[#1A1A1A] border border-white/5' : 'bg-white border border-black/5 shadow-sm'}`}>
          <p className={`px-4 text-[10px] font-bold border-r pr-4 mr-2 ${isDarkMode ? 'text-gray-500 border-white/10' : 'text-gray-400 border-black/10'}`}>
            SORT
          </p>
          <button 
            onClick={() => setSortBy('relevance')}
            className={`flex-1 py-2.5 text-[10px] font-bold rounded-lg transition-all ${sortBy === 'relevance' ? 'bg-[#00D1FF] text-black' : (isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-black')}`}
          >
            RELEVANCE
          </button>
          <button 
            onClick={() => setSortBy('name')}
            className={`flex-1 py-2.5 text-[10px] font-bold rounded-lg transition-all ${sortBy === 'name' ? 'bg-[#00D1FF] text-black' : (isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-black')}`}
          >
            NAME
          </button>
          <button 
            onClick={() => {
              if (sortBy === 'price-low') setSortBy('price-high');
              else if (sortBy === 'price-high') setSortBy('price-low');
              else setSortBy('price-low');
            }}
            className={`flex-1 py-2.5 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${sortBy.startsWith('price') ? 'bg-[#00D1FF] text-black' : (isDarkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-black')}`}
          >
            PRICE {sortBy === 'price-low' ? '▲' : sortBy === 'price-high' ? '▼' : '↕'}
          </button>
        </div>

        {searchQuery && (
          <p className={`text-[10px] font-bold mb-6 tracking-widest ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            FOUND {filteredParts.length} ITEMS FOR "{searchQuery.toUpperCase()}"
          </p>
        )}

        <div className="grid grid-cols-2 gap-4">
          {filteredParts.map((part) => (
            <button 
              key={part.id} 
              onClick={() => navigateToDetails(part)}
              className={`border rounded-2xl p-3 text-left hover:border-[#00D1FF]/50 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}
            >
              <div className="relative aspect-square bg-[#2A2A2A] rounded-xl overflow-hidden mb-4">
                <img src={part.imageUrl} alt={part.name} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white">
                  ₱{part.price > 1000 ? `${(part.price/1000).toFixed(1)}k` : part.price}
                </div>
              </div>
              <h4 className={`font-bold text-sm mb-1 leading-snug line-clamp-2 min-h-[2.5rem] ${isDarkMode ? 'text-white' : 'text-black'}`}>{part.name}</h4>
              <p className="text-[10px] text-gray-500 mb-3 text-ellipsis overflow-hidden whitespace-nowrap">{part.brand}</p>
              <div className={`flex items-center gap-1.5 pt-3 border-t ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                <div className="w-3.5 h-3.5 rounded-full bg-green-400/20 flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 text-green-400" />
                </div>
                <span className="text-[8px] font-bold text-green-400 uppercase tracking-wider">V3 COMPATIBLE</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="fixed bottom-24 left-6 right-6">
        <button 
          onClick={() => setView('compatibility')} 
          className={`w-full border rounded-xl py-4 flex items-center justify-center gap-3 text-[10px] font-bold tracking-[0.2em] shadow-lg active:scale-95 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-[#00D1FF]/30 shadow-black/80' : 'bg-white border-black/10 shadow-black/10'}`}
        >
          <CheckCircle2 className="w-4 h-4 text-[#00D1FF]" />
          COMPATIBILITY CHECKER
        </button>
      </div>
    </div>
  );

  const renderDetails = () => {
    if (!selectedPart) return null;
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-[#0A0A0A] text-white' : 'bg-[#F5F5F7] text-black'}`}>
        <div className="relative h-[45vh]">
          <img src={selectedPart.imageUrl} alt={selectedPart.name} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${isDarkMode ? 'from-[#0A0A0A] via-transparent to-[#0A0A0A]/40' : 'from-[#F5F5F7] via-transparent to-transparent'}`} />
          
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
            <button onClick={() => setView(previousView)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              <button 
                onClick={() => handleShare(selectedPart)}
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="absolute bottom-6 left-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-green-400 px-3 py-1 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                <span className="text-[10px] font-black text-black uppercase tracking-wider">VERIFIED V3 COMPATIBLE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 -mt-4 relative z-10">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-black tracking-tight flex-1">{selectedPart.name}</h1>
          </div>
          <div className="flex items-center justify-between mb-8">
            <p className="text-2xl font-bold text-[#00D1FF]">₱{selectedPart.price.toLocaleString()}.00</p>
            <div className={`border rounded px-2 py-1 flex items-center gap-2 ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5'}`}>
              <span className="text-[8px] text-gray-500 font-mono tracking-widest">SKU:</span>
              <span className={`text-[10px] font-mono ${isDarkMode ? 'text-white' : 'text-black'}`}>{selectedPart.sku}</span>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              Product Description
            </h3>
            <p className={`text-sm leading-relaxed font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {selectedPart.description}
            </p>
          </div>

          <div className="mb-10">
            <h3 className="text-sm font-bold mb-6">Technical Specifications</h3>
            <div className="grid grid-cols-1 gap-3">
              {selectedPart.specs.length > 0 ? selectedPart.specs.map((spec, i) => (
                <div key={i} className={`flex items-center gap-4 border rounded-xl p-4 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
                  <div className="w-8 h-8 rounded-lg bg-[#00D1FF]/10 flex items-center justify-center text-[#00D1FF]">
                    <Settings2 className="w-4 h-4" />
                  </div>
                  <p className={`text-xs font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{spec}</p>
                </div>
              )) : (
                <p className="text-xs text-gray-500 italic">Standard V3 specifications apply.</p>
              )}
            </div>
          </div>

          <div className={`border-l-2 p-6 rounded-r-xl mb-12 ${isDarkMode ? 'bg-[#101010] border-[#00D1FF]' : 'bg-white border-[#00D1FF] shadow-sm'}`}>
            <div className="flex items-center gap-3 mb-3 text-[#00D1FF]">
              <Info className="w-5 h-5" />
              <h3 className="text-sm font-bold tracking-widest uppercase">Fitment Note</h3>
            </div>
            <p className={`text-xs leading-normal ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {selectedPart.fitmentNote}
            </p>
          </div>
        </div>

        <div className={`p-6 sticky bottom-0 pt-12 flex gap-4 backdrop-blur-lg border-t ${isDarkMode ? 'bg-gradient-to-t from-[#0A0A0A] border-white/5' : 'bg-white/80 border-black/5'}`}>
          <button 
            onClick={() => window.open(`https://shopee.ph/search?keyword=${encodeURIComponent(selectedPart.name)}`, '_blank')}
            className="flex-1 bg-[#00D1FF] text-black font-black text-xs tracking-[0.2em] py-5 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-lg shadow-[#00D1FF]/20"
          >
            <Search className="w-4 h-4" /> CHECK AVAILABILITY
          </button>
          <button 
            onClick={() => window.open('https://www.google.com/maps/search/motorcycle+shops+in+Batangas', '_blank')}
            className={`w-16 h-16 border rounded-xl flex items-center justify-center text-[#00D1FF] active:scale-95 transition-transform ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-md'}`}
          >
            <MapPin className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  };

  const renderCompatibility = () => (
    <div className={`min-h-screen pb-24 ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F7]'}`}>
      {renderHeader("Bolt Pattern Guide", true, (
        <button className={`p-2 rounded-full hover:bg-white/5 ${isDarkMode ? 'text-white' : 'text-black'}`}>
          <Info className="w-5 h-5" />
        </button>
      ))}

      <div className="px-6 py-4">
        <div className="mb-10">
          <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] mb-4">V3 ARCHITECTURE</h3>
          <p className={`text-xs leading-relaxed font-medium mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            The Aerox v3 (Connected) utilizes a revised chassis with specific mounting points for the radiator and rear suspension that differ from v1/v2.
          </p>
          
          <div className="flex justify-between items-center text-center">
            {[
              { label: 'PITCH', value: '65.5mm' },
              { label: 'OFFSET', value: '12.0mm' },
              { label: 'THREAD', value: 'M8 x 1.25' },
              { label: 'HUB', value: '3-Bolt' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-[8px] text-gray-600 font-bold tracking-widest mb-1.5">{stat.label}</p>
                <p className={`text-[10px] font-black ${isDarkMode ? 'text-white' : 'text-black'}`}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.3em] text-center mb-8">MODEL COMPARISON</h3>
          
          {/* V3 */}
          <div className={`border rounded-2xl p-6 relative overflow-hidden transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-green-500/30' : 'bg-white border-green-500/20 shadow-sm'}`}>
            <div className="absolute top-0 right-0 bg-green-500 px-4 py-1 text-[8px] font-black text-black tracking-widest uppercase">TARGET UNIT</div>
            <div className="mb-6">
              <h4 className={`text-xl font-black mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>Aerox v3 (Connected)</h4>
              <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">2021 - Present</p>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[8px] text-gray-500 uppercase font-black mb-2 tracking-widest">MOUNT SPECIFICATIONS</p>
                <div className="flex items-center gap-2 text-[#00D1FF]">
                  <LayoutGrid className="w-5 h-5" />
                  <span className="text-sm font-black italic">V3-Spec Offset</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[8px] text-gray-500 uppercase font-black mb-2 tracking-widest">COMPATIBILITY</p>
                <div className="flex items-center gap-1.5 text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm font-black italic">100% Fit</span>
                </div>
              </div>
            </div>
          </div>

          {/* V2 */}
          <div className={`border rounded-2xl p-6 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5 text-gray-400' : 'bg-white border-black/5 text-gray-500 shadow-sm'}`}>
            <div className="flex justify-between items-center mb-6 opacity-40">
              <div>
                <h4 className={`text-lg font-bold mb-0.5 ${isDarkMode ? 'text-white' : 'text-black'}`}>Aerox v2</h4>
                <p className="text-[8px] uppercase tracking-widest">2019 - 2020</p>
              </div>
              <p className="text-[8px] font-bold uppercase tracking-widest">OLDER MODEL</p>
            </div>
            
            <div className="flex justify-between items-end opacity-40 mb-6">
              <div>
                <p className="text-[8px] uppercase font-black mb-2 tracking-widest">MOUNT SPECIFICATIONS</p>
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-5 h-5" />
                  <span className="text-sm font-black italic">Wide-Pitch Mount</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[8px] uppercase font-black mb-2 tracking-widest">COMPATIBILITY</p>
                <div className="flex items-center gap-1.5 text-rose-500">
                  <Package className="w-5 h-5 rotate-45" />
                  <span className="text-sm font-black italic">Requires Mod</span>
                </div>
              </div>
            </div>

            <div className={`border rounded-xl p-4 flex gap-4 ${isDarkMode ? 'bg-rose-500/10 border-rose-500/20' : 'bg-rose-50 border-rose-200'}`}>
              <AlertTriangle className="w-6 h-6 text-rose-500 flex-shrink-0" />
              <p className={`text-[10px] leading-relaxed font-medium ${isDarkMode ? 'text-rose-200/50' : 'text-rose-800'}`}>
                Radiator cover bolts will not align. Forcing fitment may crack the plastic.
              </p>
            </div>
          </div>

          {/* V1 */}
          <div className={`border rounded-2xl p-6 transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5 text-gray-400' : 'bg-white border-black/5 text-gray-500 shadow-sm'}`}>
             <div className="flex justify-between items-center mb-6 opacity-40">
              <div>
                <h4 className={`text-lg font-bold mb-0.5 ${isDarkMode ? 'text-white' : 'text-black'}`}>Aerox v1</h4>
                <p className="text-[8px] uppercase tracking-widest">2016 - 2018</p>
              </div>
              <p className="text-[8px] font-bold uppercase tracking-widest">OLDER MODEL</p>
            </div>
            
            <div className="flex justify-between items-end opacity-40 mb-6">
              <div>
                <p className="text-[8px] uppercase font-black mb-2 tracking-widest">MOUNT SPECIFICATIONS</p>
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-5 h-5" />
                  <span className="text-sm font-black italic">Standard 3-Bolt</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[8px] uppercase font-black mb-2 tracking-widest">COMPATIBILITY</p>
                <div className="flex items-center gap-1.5 text-rose-500">
                  <Package className="w-5 h-5 rotate-45" />
                  <span className="text-sm font-black italic">Requires Mod</span>
                </div>
              </div>
            </div>

            <div className={`border rounded-xl p-4 flex gap-4 ${isDarkMode ? 'bg-rose-500/10 border-rose-500/20' : 'bg-rose-50 border-rose-200'}`}>
              <AlertTriangle className="w-6 h-6 text-rose-500 flex-shrink-0" />
              <p className={`text-[10px] leading-relaxed font-medium ${isDarkMode ? 'text-rose-200/50' : 'text-rose-800'}`}>
                Rear shock absorber length is 306mm (v1) vs 311mm (v3). Geometry will be compromised.
              </p>
            </div>
          </div>
        </div>

        {/* Mounting Deviation Chart (Visual representation) */}
        <div className="mt-12 mb-10 text-center">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Mounting Deviation</h3>
            <span className="text-[8px] font-bold text-gray-700 tracking-widest uppercase">Technical Data</span>
          </div>
          <div className="flex items-end gap-6 h-32 px-10">
            {[
              { unit: 'v3', val: 100, color: 'bg-[#00D1FF]' },
              { unit: 'v2', val: 65, color: isDarkMode ? 'bg-white/10' : 'bg-black/10' },
              { unit: 'v1', val: 40, color: isDarkMode ? 'bg-white/10' : 'bg-black/10' },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <div className="text-[10px] font-mono text-gray-500">{bar.val}</div>
                <div className={`w-full rounded-t-lg overflow-hidden flex items-end ${isDarkMode ? 'bg-[#1A1A1A]' : 'bg-gray-100'}`}>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.val}%` }}
                    className={`w-full ${bar.color}`}
                  />
                </div>
                <div className="text-[10px] font-black uppercase text-gray-400">{bar.unit}</div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-600 text-center mt-6 font-medium px-4 leading-relaxed">
            Percentage of direct bolt-on compatibility with v3 aftermarket accessories.
          </p>
        </div>

        {/* Pro Tip */}
        <div className={`border rounded-xl p-6 mb-12 ${isDarkMode ? 'bg-[#00D1FF]/5 border-[#00D1FF]/20' : 'bg-[#00D1FF]/10 border-[#00D1FF]/30'}`}>
          <p className="text-[8px] font-black text-[#00D1FF] uppercase tracking-[0.2em] mb-3">PRO TIP</p>
          <p className={`text-xs font-medium italic ${isDarkMode ? 'text-[#00D1FF]/60' : 'text-[#006E8F]'}`}>
            Always look for the 'V3-SPEC' laser engraving on CNC parts to ensure the correct bolt offset.
          </p>
        </div>
      </div>
    </div>
  );

  const renderSystem = () => (
    <div className={`min-h-screen pb-24 ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F7]'}`}>
      {renderHeader("System", true)}
      
      <div className="px-6 py-4">
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-6">APPLICATION INFO</p>
        
        <div className="space-y-4 mb-10">
          {[
            { icon: Info, title: 'About AeroSPEC', subtitle: 'Digital reference for Aerox v3 owners' },
            { icon: Moon, title: 'Database Version', subtitle: 'Batangas Local Parts v2.1' },
            { icon: Info, title: 'Terms of Service', subtitle: 'Application use and liability' },
          ].map((item, i) => (
            <button key={i} className={`w-full border rounded-2xl p-5 flex items-center justify-between text-left group transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#00D1FF]">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.title}</h4>
                  <p className="text-[10px] text-gray-500 font-medium">{item.subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-[#00D1FF] transition-colors" />
            </button>
          ))}
        </div>

        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-6">LOCAL MECHANIC REFERENCES (BATANGAS)</p>
        
        <div className="space-y-4 mb-10">
          {MECHANICS.map((mech) => (
            <div key={mech.id} className={`border rounded-2xl p-5 flex items-center justify-between transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs ${isDarkMode ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>
                  {mech.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>{mech.name}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-gray-600" />
                    <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">{mech.location}</p>
                  </div>
                </div>
              </div>
              <a 
                href={`tel:${mech.phone.replace(/[^0-9+]/g, '')}`} 
                className="bg-green-500/10 border border-green-500 text-green-500 font-black text-[10px] px-4 py-2 rounded-lg tracking-widest active:scale-95 transition-transform"
              >
                CALL
              </a>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-6">USER PREFERENCES</p>
        
        <div className="space-y-4 mb-12">
          <div className={`border rounded-2xl p-5 flex items-center justify-between transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-orange-500">
                <Moon className="w-5 h-5" />
              </div>
              <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Dark Mode</h4>
            </div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`w-12 h-6 rounded-full p-1 transition-colors relative ${isDarkMode ? 'bg-orange-500' : 'bg-gray-300'}`}
            >
              <motion.div 
                animate={{ x: isDarkMode ? 24 : 0 }}
                className="w-4 h-4 rounded-full bg-white shadow-sm"
              />
            </button>
          </div>

          <div className={`border rounded-2xl p-5 flex items-center justify-between transition-all ${isDarkMode ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5 shadow-sm'}`}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-green-500">
                <Bell className="w-5 h-5" />
              </div>
              <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Price Drop Alerts</h4>
            </div>
            <div className="w-12 h-6 rounded-full p-1 bg-gray-300 relative">
              <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
            </div>
          </div>
        </div>

        <div className="text-center pb-12">
          <p className="text-[8px] text-gray-700 font-bold uppercase tracking-[0.3em] mb-2">Designed for Yamaha Aerox v3 Riders</p>
          <p className="text-[8px] text-gray-800 font-bold italic mb-8">Created by Odnarf Pearl A. Frando</p>
          <div className={`inline-block border px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'border-gray-800 text-gray-700' : 'border-gray-300 text-gray-400'}`}>
            BATANGAS REGION DEPLOYMENT
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0A0A] text-white' : 'bg-[#F5F5F7] text-black'} overflow-x-hidden pb-16`}>
      <AnimatePresence mode="wait">
        {view === 'splash' && (
          <motion.div 
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {renderSplash()}
          </motion.div>
        )}
        {view === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full"
          >
            {renderDashboard()}
          </motion.div>
        )}
        {view === 'catalog' && (
          <motion.div 
            key="catalog"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full"
          >
            {renderCatalog()}
          </motion.div>
        )}
        {view === 'details' && (
          <motion.div 
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full"
          >
            {renderDetails()}
          </motion.div>
        )}
        {view === 'compatibility' && (
          <motion.div 
            key="compat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full"
          >
            {renderCompatibility()}
          </motion.div>
        )}
        {view === 'system' && (
          <motion.div 
            key="system"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full"
          >
            {renderSystem()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav for mobile feel */}
      {view !== 'splash' && view !== 'details' && (
        <nav className={`fixed bottom-0 left-0 right-0 z-50 backdrop-blur-lg border-t ${isDarkMode ? 'bg-[#0A0A0A]/90 border-white/5' : 'bg-white/90 border-black/5'} flex justify-around p-4`}>
          {[
            { id: 'dashboard', icon: LayoutGrid, label: 'HOME' },
            { id: 'catalog', icon: Search, label: 'CATALOG' },
            { id: 'compatibility', icon: CheckCircle2, label: 'CHECKER' },
            { id: 'system', icon: Settings, label: 'SYSTEM' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => {
                if (item.id === 'catalog') setActiveCategory(null);
                setView(item.id as View);
              }}
              className={`flex flex-col items-center gap-1.5 transition-all ${view === item.id ? 'text-[#00D1FF]' : (isDarkMode ? 'text-gray-600' : 'text-gray-400')}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[8px] font-black tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
