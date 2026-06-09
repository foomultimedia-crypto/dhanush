import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, CornerDownRight, ArrowUpRight, Github, Square } from 'lucide-react';
import ArchitectureGrid from './components/ArchitectureGrid';
import ProcessTimeline from './components/ProcessTimeline';
import ArchiveManifest from './components/ArchiveManifest';
import StudioDetails from './components/StudioDetails';
import InquiryCenter from './components/InquiryCenter';

type TabType = 'Architecture' | 'Process' | 'Archive' | 'Studio' | 'Inquire';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('Architecture');
  const [prefilledProject, setPrefilledProject] = useState<string | undefined>(undefined);

  const handleInquireFromProject = (projectName: string) => {
    setPrefilledProject(projectName);
    setActiveTab('Inquire');
  };

  const clearPrefill = () => {
    setPrefilledProject(undefined);
  };

  return (
    <div className="min-h-screen w-full bg-[#EAE9E6] text-[#1A1A1A] font-sans flex items-center justify-center p-0 md:p-8 selection:bg-[#1A1A1A] selection:text-white">
      
      {/* Floating Canvas Frame - matches 1024x768 design blueprint ratios while remaining fluidly responsive */}
      <div className="w-full max-w-[1100px] min-h-[90vh] bg-[#F9F9F8] border border-gray-300 shadow-2xl flex flex-col justify-between overflow-hidden relative">
        
        {/* Navigation Header */}
        <header className="h-20 px-6 md:px-12 flex items-center justify-between border-b border-gray-200 bg-white sticky top-0 z-30">
          <div 
            onClick={() => { setActiveTab('Architecture'); clearPrefill(); }} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            {/* Minimal Dot Logo container */}
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white text-[10px] font-mono group-hover:scale-105 transition-transform">
              S
            </div>
            <span className="text-lg font-display font-medium tracking-widest text-[#1A1A1A]">
              STRATUM
            </span>
          </div>

          {/* Links for desktop */}
          <nav className="flex gap-4 md:gap-10 text-xs md:text-sm font-medium text-gray-400">
            {(['Architecture', 'Process', 'Archive', 'Studio'] as const).map((tab) => (
              <button
                key={tab}
                id={`nav-${tab.toLowerCase()}`}
                onClick={() => { setActiveTab(tab); clearPrefill(); }}
                className={`transition-colors cursor-pointer relative pb-1 ${
                  activeTab === tab
                    ? 'text-[#1A1A1A] font-medium'
                    : 'hover:text-[#1A1A1A]'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute -bottom-[24px] left-0 right-0 h-[2px] bg-[#1A1A1A]"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Inquire Button */}
          <button
            id="nav-inquire-btn"
            onClick={() => setActiveTab('Inquire')}
            className={`px-5 py-2 border border-[#1A1A1A] text-xs font-mono uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-all cursor-pointer ${
              activeTab === 'Inquire' ? 'bg-[#1A1A1A] text-white' : 'bg-transparent text-[#1A1A1A]'
            }`}
          >
            Inquire
          </button>
        </header>

        {/* Dynamic Route Content Space */}
        <main className="flex-grow flex flex-col px-6 md:px-12 py-10 md:py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col"
            >
              {activeTab === 'Architecture' && (
                <div className="flex-grow flex flex-col justify-between">
                  {/* Hero banner block */}
                  <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-10 mb-16">
                    <div className="max-w-2xl text-left">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-mono font-bold mb-4 block">
                        Selected Works 2024
                      </span>
                      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-light leading-[1.1] tracking-tight mb-8 text-[#1A1A1A]">
                        Defining the space <br />
                        <span className="italic font-serif">between</span> form and function.
                      </h1>
                      <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-md font-sans">
                        A multidisciplinary design studio focusing on residential architecture and spatial identity across Northern Europe.
                      </p>
                    </div>

                    {/* Quick Featured preview block details */}
                    <div 
                      onClick={() => handleInquireFromProject('The Glass Pavilion')}
                      className="w-full sm:w-72 h-80 bg-gray-100 relative group cursor-pointer border border-gray-200 shadow-md self-center lg:self-auto overflow-hidden"
                    >
                      <img
                        src="/src/assets/images/glass_pavilion_1780985931412.png"
                        alt="The Glass Pavilion"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-0" />
                      
                      {/* Decorative bottom element */}
                      <div className="absolute -bottom-1 -left-1 bg-[#1A1A1A] text-white p-5 max-w-[240px] text-left z-10">
                        <p className="text-[9px] font-mono uppercase tracking-widest text-gray-400 mb-1">
                          Featured Work
                        </p>
                        <p className="text-xs font-serif font-light flex items-center gap-1.5 hover:underline decoration-gray-400">
                          The Glass Pavilion <ArrowUpRight size={12} />
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Portfolio grid with active filter */}
                  <div className="mt-8">
                    <ArchitectureGrid onInquireAboutProject={handleInquireFromProject} />
                  </div>

                  {/* Architectural Stats Block */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 pb-4 border-t border-gray-200 pt-12 text-left">
                    <div>
                      <span className="text-4xl font-light font-display block mb-2 text-[#1A1A1A]">12+</span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono font-bold">Awards Received</span>
                      <p className="text-xs text-gray-500 mt-3 leading-relaxed font-sans max-w-xs">
                        Recognized globally for sustainable structural innovation and aesthetic precision.
                      </p>
                    </div>
                    <div>
                      <span className="text-4xl font-light font-display block mb-2 text-[#1A1A1A]">03</span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono font-bold">Global Offices</span>
                      <p className="text-xs text-gray-500 mt-3 leading-relaxed font-sans max-w-xs">
                        Localized expertise operating consistently out of Copenhagen, Berlin, and Tokyo.
                      </p>
                    </div>
                    <div>
                      <span className="text-4xl font-light font-display block mb-2 text-[#1A1A1A]">240</span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-mono font-bold">Projects Built</span>
                      <p className="text-xs text-gray-500 mt-3 leading-relaxed font-sans max-w-xs">
                        A robust, highly diverse portfolio ranging from private residences to public art galleries.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Process' && (
                <ProcessTimeline />
              )}

              {activeTab === 'Archive' && (
                <ArchiveManifest />
              )}

              {activeTab === 'Studio' && (
                <StudioDetails />
              )}

              {activeTab === 'Inquire' && (
                <InquiryCenter 
                  prefilledProjectName={prefilledProject} 
                  onClearPrefill={clearPrefill}
                  onSuccess={() => {
                    // Quick confirmation notification callback
                  }} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Universal Footer */}
        <footer className="h-16 px-6 md:px-12 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-400 bg-white gap-2 py-4 sm:py-0 text-center sm:text-left">
          <div>© {new Date().getFullYear()} Stratum Design Group</div>
          <div className="flex gap-8">
            <a href="#instagram" className="hover:text-[#1A1A1A] transition-colors">Instagram</a>
            <a href="#linkedin" className="hover:text-[#1A1A1A] transition-colors">LinkedIn</a>
            <a href="#behance" className="hover:text-[#1A1A1A] transition-colors">Behance</a>
          </div>
          <div className="text-gray-300">Copenhagen / Berlin / Tokyo</div>
        </footer>
      </div>
    </div>
  );
}
