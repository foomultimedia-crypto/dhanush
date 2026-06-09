import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, Compass, Maximize2, MapPin, Calendar, Layers } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data';

interface ArchitectureGridProps {
  onInquireAboutProject?: (projectName: string) => void;
}

export default function ArchitectureGrid({ onInquireAboutProject }: ArchitectureGridProps) {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Public' | 'Installation'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div id="architecture-section" class="flex flex-col flex-1">
      {/* Filter Tabs */}
      <div class="flex items-center justify-between border-b border-gray-100 pb-6 mb-8">
        <div>
          <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Filter Projects</span>
          <div class="flex gap-6 mt-2">
            {(['All', 'Residential', 'Public', 'Installation'] as const).map((cat) => (
              <button
                key={cat}
                id={`filter-btn-${cat.toLowerCase()}`}
                onClick={() => setFilter(cat)}
                class={`text-sm tracking-tight transition-all pb-1 relative cursor-pointer ${
                  filter === cat 
                    ? 'text-[#1A1A1A] font-medium font-sans' 
                    : 'text-gray-400 hover:text-gray-600 font-sans'
                }`}
              >
                {cat}
                {filter === cat && (
                  <motion.div 
                    layoutId="activeFilterUnderline" 
                    class="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-[#1A1A1A]" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div class="text-right hidden sm:block">
          <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Viewing</span>
          <p class="text-sm font-medium text-[#1A1A1A] font-sans mt-1">
            {filteredProjects.length} of {projects.length} Works
          </p>
        </div>
      </div>

      {/* Grid of Projects */}
      <motion.div 
        layout
        class="grid grid-cols-1 md:grid-cols-2 gap-12 gap-y-16"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              id={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              class="group cursor-pointer flex flex-col"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container with Custom Framing */}
              <div class="relative overflow-hidden bg-gray-100 aspect-[4/3] mb-6 border border-gray-100 rounded-sm">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Visual Label Frame Overlay matching Stratum Custom Tag */}
                <div class="absolute -bottom-1 -left-1 bg-[#1A1A1A] text-white p-5 max-w-[240px] transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                  <p class="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1">
                    0{idx + 1} / WORK
                  </p>
                  <p class="text-xs font-serif italic font-light tracking-wide">{project.title}</p>
                </div>

                <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-mono tracking-widest uppercase border border-gray-100 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                  {project.status}
                </div>
              </div>

              {/* Text Info */}
              <div class="flex items-start justify-between">
                <div>
                  <div class="flex items-center gap-3">
                    <span class="text-xs font-mono text-gray-400 font-medium">[{project.id}]</span>
                    <h3 class="text-xl font-display font-light text-[#1A1A1A] group-hover:text-gray-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p class="text-xs text-gray-400 uppercase font-mono tracking-widest mt-2">
                    {project.category} — {project.location}
                  </p>
                </div>
                <div class="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#1A1A1A] group-hover:text-[#1A1A1A] transition-colors">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Immersive Selected Project Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div id="project-detail-overlay" class="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              class="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Slider Sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              class="relative w-full max-w-2xl bg-[#F9F9F8] h-full shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Header of details */}
                <div class="flex items-center justify-between px-8 py-6 border-b border-gray-200 bg-white sticky top-0 z-10">
                  <div class="flex items-center gap-3">
                    <span class="text-xs font-mono bg-gray-100 px-2 py-1 uppercase tracking-widest text-gray-500">
                      Project Details
                    </span>
                    <span class="text-[#1A1A1A] font-mono text-xs font-semibold">
                      ID: {selectedProject.id}
                    </span>
                  </div>
                  <button
                    id="close-drawer-btn"
                    onClick={() => setSelectedProject(null)}
                    class="p-2 border border-gray-200 hover:border-[#1A1A1A] text-gray-500 hover:text-[#1A1A1A] transition-colors rounded-full cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Body Content */}
                <div class="p-8">
                  <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold block mb-2">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                  
                  <h2 class="text-4xl font-light text-[#1A1A1A] font-sans leading-tight tracking-tight mb-2">
                    {selectedProject.title}
                  </h2>
                  <p class="text-lg italic font-serif text-gray-500 mb-8 border-l-2 border-gray-200 pl-4">
                    {selectedProject.subtitle}
                  </p>

                  {/* Huge image banner */}
                  <div class="aspect-[16/10] bg-gray-100 rounded-sm overflow-hidden mb-8 border border-gray-200 shadow-sm">
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      class="w-full h-full object-cover"
                    />
                  </div>

                  {/* High level specification tags */}
                  <div class="grid grid-cols-3 gap-4 mb-8">
                    <div class="bg-white p-4 border border-gray-200 rounded-sm">
                      <div class="flex items-center gap-1.5 text-gray-400 mb-1">
                        <MapPin size={12} />
                        <span class="text-[10px] font-mono uppercase tracking-wider">Location</span>
                      </div>
                      <p class="text-xs font-medium text-[#1A1A1A] truncate">{selectedProject.location}</p>
                    </div>
                    <div class="bg-white p-4 border border-gray-200 rounded-sm">
                      <div class="flex items-center gap-1.5 text-gray-400 mb-1">
                        <Maximize2 size={12} />
                        <span class="text-[10px] font-mono uppercase tracking-wider">Total Area</span>
                      </div>
                      <p class="text-xs font-medium text-[#1A1A1A]">{selectedProject.area}</p>
                    </div>
                    <div class="bg-white p-4 border border-gray-200 rounded-sm">
                      <div class="flex items-center gap-1.5 text-gray-400 mb-1">
                        <Layers size={12} />
                        <span class="text-[10px] font-mono uppercase tracking-wider">Phase</span>
                      </div>
                      <p class="text-xs font-medium text-[#1A1A1A]">{selectedProject.status}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div class="mb-10">
                    <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold block mb-4">
                      Architectural Narrative
                    </span>
                    <p class="text-sm text-gray-600 leading-relaxed font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Custom spec table */}
                  <div class="border-t border-gray-200 pt-8 mb-4">
                    <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold block mb-4">
                      Technical Specifications & Parameters
                    </span>
                    <div class="grid grid-cols-1 gap-y-3">
                      {selectedProject.specifications.map((spec, i) => (
                        <div key={i} class="flex justify-between items-center py-2.5 border-b border-gray-100 text-xs">
                          <span class="text-gray-400 font-mono">{spec.label}</span>
                          <span class="text-[#1A1A1A] font-medium font-sans text-right max-w-sm">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Inquiry Action bottom panel */}
              <div class="border-t border-gray-200 bg-white p-6 sticky bottom-0 z-10 flex gap-4">
                <button
                  id="inquire-this-project-btn"
                  onClick={() => {
                    if (onInquireAboutProject) {
                      onInquireAboutProject(selectedProject.title);
                    }
                    setSelectedProject(null);
                  }}
                  class="flex-grow py-3.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-widest transition-colors text-center rounded-sm cursor-pointer"
                >
                  Inquire About This Project
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  class="px-6 py-3.5 border border-gray-200 hover:border-[#1A1A1A] text-xs font-mono uppercase tracking-widest transition-colors text-center rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
