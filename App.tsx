import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Zap, Layers, Sparkles } from 'lucide-react';
import { getPopularCareers, generateRoadmap } from './services/geminiService';
import { CareerPreview, CareerRoadmap } from './types';
import CareerCard from './components/CareerCard';
import RoadmapView from './components/RoadmapView';
import Button from './components/Button';

function App() {
  const [view, setView] = useState<'home' | 'roadmap'>('home');
  const [loading, setLoading] = useState<boolean>(false);
  const [careers, setCareers] = useState<CareerPreview[]>([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState<CareerRoadmap | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Initial load
    const loadCareers = async () => {
      const data = await getPopularCareers();
      setCareers(data);
    };
    loadCareers();
  }, []);

  const handleCareerSelect = async (careerTitle: string) => {
    setLoading(true);
    try {
      const roadmap = await generateRoadmap(careerTitle);
      setSelectedRoadmap(roadmap);
      setView('roadmap');
      window.scrollTo(0, 0);
    } catch (error) {
      alert("Something went wrong while generating the roadmap. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleCareerSelect(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-7xl mx-auto px-4 py-12 md:py-20"
            >
              {/* Hero Section */}
              <div className="text-center max-w-3xl mx-auto mb-20">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 mb-6"
                >
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 text-sm font-medium flex items-center gap-2">
                    <Zap className="w-3 h-3" /> AI-Powered Career Guidance
                  </span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400"
                >
                  Master Your <br/> Next Chapter
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg md:text-xl text-slate-400 mb-10"
                >
                  Discover personalized learning paths, required skills, and curated resources for any career. Powered by Gemini.
                </motion.p>

                {/* Search Bar */}
                <motion.form 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  onSubmit={handleSearch}
                  className="relative max-w-lg mx-auto"
                >
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter a job title (e.g. 'React Developer', 'Marine Biologist')..."
                    className="block w-full rounded-2xl border-slate-700 bg-slate-800/80 py-4 pl-12 pr-32 text-slate-100 placeholder-slate-500 shadow-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 backdrop-blur-sm transition-all text-lg"
                  />
                  <div className="absolute right-2 top-2 bottom-2">
                    <Button 
                      type="submit" 
                      size="md" 
                      disabled={!searchQuery.trim() || loading}
                      isLoading={loading}
                      className="h-full rounded-xl"
                    >
                      Generate
                    </Button>
                  </div>
                </motion.form>
              </div>

              {/* Explore Grid */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <Compass className="w-6 h-6 text-indigo-400" />
                  <h2 className="text-2xl font-bold">Trending Careers</h2>
                </div>
                
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="h-48 rounded-xl bg-slate-800/50 animate-pulse border border-slate-700/50" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {careers.map((career, index) => (
                      <CareerCard
                        key={index}
                        career={career}
                        index={index}
                        onClick={() => handleCareerSelect(career.title)}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Features Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-800 pt-16">
                 <div className="bg-slate-800/20 p-6 rounded-xl border border-slate-800/50">
                    <Layers className="w-8 h-8 text-blue-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Structured Phases</h3>
                    <p className="text-slate-400 text-sm">Roadmaps broken down into beginner, intermediate, and advanced phases.</p>
                 </div>
                 <div className="bg-slate-800/20 p-6 rounded-xl border border-slate-800/50">
                    <Search className="w-8 h-8 text-purple-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Curated Resources</h3>
                    <p className="text-slate-400 text-sm">AI finds the best courses, videos, and documentation for every skill.</p>
                 </div>
                 <div className="bg-slate-800/20 p-6 rounded-xl border border-slate-800/50">
                    <Compass className="w-8 h-8 text-green-400 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Explore Anything</h3>
                    <p className="text-slate-400 text-sm">From tech to arts, generate a custom learning path for any profession.</p>
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="min-h-screen"
            >
              {selectedRoadmap && (
                <RoadmapView 
                  roadmap={selectedRoadmap} 
                  onBack={() => setView('home')} 
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0f172a]/80 backdrop-blur-md flex flex-col items-center justify-center"
          >
             <div className="relative">
               <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse" />
               </div>
             </div>
             <h2 className="mt-8 text-2xl font-bold text-white">Generating Roadmap...</h2>
             <p className="text-slate-400 mt-2 text-center max-w-md">
               Consulting the AI knowledge base to build a personalized curriculum for you.
             </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;