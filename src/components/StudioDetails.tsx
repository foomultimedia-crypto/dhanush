import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Award, Navigation, Clock } from 'lucide-react';
import { awards, globalStudios } from '../data';

export default function StudioDetails() {
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const updateClocks = () => {
      const newTimes: Record<string, string> = {};
      globalStudios.forEach((studio) => {
        try {
          const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: studio.timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          });
          newTimes[studio.city] = formatter.format(new Date());
        } catch (e) {
          newTimes[studio.city] = '--:--:--';
        }
      });
      setTimes(newTimes);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="studio-section" class="flex flex-col flex-1">
      {/* Manifesto / Header */}
      <div class="border-b border-gray-100 pb-12 mb-12">
        <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">The Manifesto</span>
        <h2 class="text-6xl font-light text-[#1A1A1A] font-serif italic mt-6 leading-tight max-w-4xl">
          "Removing the unnecessary <br />
          until only truth remains."
        </h2>
        <p class="text-base text-gray-500 max-w-2xl mt-8 leading-relaxed font-sans">
          Stratum was founded with a singular pursuit: to define environments where human life can rest and assemble in absolute alignment with nature's dimensions.
          We refuse ornate decoration. Our buildings express their geometry through gravity, raw light vectors, and raw material truth.
        </p>
      </div>

      {/* Main Grid split */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column: Awards, Press, and Office Hours */}
        <div class="lg:col-span-7 space-y-12">
          {/* Global Studios & Active Clocks */}
          <div>
            <div class="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
              <span class="text-xs uppercase tracking-[0.2em] font-mono text-gray-400">Our Network Clocks</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {globalStudios.map((studio) => (
                <div key={studio.city} class="bg-white border border-gray-200 p-5 rounded-sm shadow-sm flex flex-col justify-between">
                  <div>
                    <h4 class="text-md font-display font-medium text-[#1A1A1A] flex items-center justify-between">
                      {studio.city}
                      <span class="inline-flex w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    </h4>
                    <p class="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-tight line-clamp-1">
                      {studio.role}
                    </p>
                  </div>
                  <div class="mt-8">
                    <div class="flex items-center gap-1.5 text-gray-400 font-mono text-[9px] uppercase mb-1">
                      <Clock size={10} /> Local Time
                    </div>
                    <span class="font-mono text-xl font-medium text-[#1A1A1A] tracking-wider">
                      {times[studio.city] || '00:00:00'}
                    </span>
                    <p class="text-[9px] text-gray-400 mt-3 font-sans border-t border-gray-100 pt-2 break-words">
                      {studio.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Awards and Press Section */}
          <div>
            <div class="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
              <span class="text-xs uppercase tracking-[0.2em] font-mono text-gray-400">Accolades & Peer Recognition</span>
            </div>
            <div class="space-y-4">
              {awards.map((award, i) => (
                <div key={i} class="flex items-start justify-between py-3 border-b border-gray-100 text-xs">
                  <div class="flex items-start gap-4">
                    <Award size={14} className="text-[#1A1A1A] mt-0.5" />
                    <div>
                      <h4 class="font-sans font-semibold text-[#1A1A1A]">{award.title}</h4>
                      <p class="text-gray-400 mt-0.5">{award.work}</p>
                    </div>
                  </div>
                  <span class="font-mono text-gray-400">{award.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Form and Team and Philosophy details */}
        <div class="lg:col-span-5 bg-white border border-gray-200 p-8 shadow-sm">
          <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Principal Leadership</span>
          
          <div class="mt-6 space-y-6">
            <div class="border-b border-gray-100 pb-6">
              <p class="text-xs font-mono text-gray-400 mb-1">[FOUNDING PARTNER]</p>
              <h3 class="text-lg font-display text-[#1A1A1A]">Lars Thorgersen</h3>
              <p class="text-xs text-gray-500 mt-2 font-sans">
                Educated at the Royal Danish Academy of Fine Arts in Copenhagen. Previously spent seven years directing projects in Tokyo, combining Japanese spatial precision with Scandinavian thermal comfort.
              </p>
            </div>

            <div class="border-b border-gray-100 pb-6">
              <p class="text-xs font-mono text-gray-400 mb-1">[DIRECTOR OF ENGINEERING]</p>
              <h3 class="text-lg font-display text-[#1A1A1A]">Dr. Elena Vogl</h3>
              <p class="text-xs text-gray-500 mt-2 font-sans">
                Doctor of Structural Mechanics from ETH Zürich. Pioneer of timber frame hyper-modularity and low-weight concrete compounds. Elena directs our research labs in Berlin.
              </p>
            </div>

            <div>
              <p class="text-xs font-mono text-gray-400 mb-2">Connect Directly</p>
              <div class="space-y-2 text-xs text-gray-600 font-mono">
                <a href="mailto:studio@stratumdesign.com" class="flex items-center gap-2 hover:text-[#1A1A1A] transition-colors">
                  <Mail size={12} /> studio@stratumdesign.com
                </a>
                <a href="tel:+4533142211" class="flex items-center gap-2 hover:text-[#1A1A1A] transition-colors">
                  <Phone size={12} /> +45 33 14 22 11
                </a>
                <div class="flex items-center gap-2 text-gray-400">
                  <MapPin size={12} /> Global Registry: CVR 43901248
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
