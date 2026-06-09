import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, FileText, Blocks, Trees, Ruler, Sliders } from 'lucide-react';

const steps = [
  {
    num: '01',
    phase: 'Site Integration & Analysis',
    duration: 'Weeks 1–4',
    icon: Compass,
    summary: 'Reading the topography, solar pathways, and wind loads of the terrain.',
    description: 'We believe architecture should yield to the landscape. In this initial stage, we map your plots solar azimuth, wind patterns, foliage geometry, and elevation vectors. We draft high-accuracy digital twins to test shadow footprints throughout the year, ensuring the final structure respects the native ecology.'
  },
  {
    num: '02',
    phase: 'Spatial Scoping & Massing',
    duration: 'Weeks 5–10',
    icon: FileText,
    summary: 'Developing the basic dimensional volumes and functional flow ratios.',
    description: 'The formulation of interior volume and spatial rhythm. We craft low-fidelity volumetric studies and physical cardboard models. Here, the boundaries of communal gathering zones and intimate retreats are configured relative to natural apertures. No space is wasted; negative space is calibrated as a deliberate design element.'
  },
  {
    num: '03',
    phase: 'Material Curation',
    duration: 'Weeks 11–14',
    icon: Blocks,
    summary: 'Selecting authentic timber, stone, steel, and high-efficiency glazed systems.',
    description: 'A disciplined approach to surface and substance. We select materials that age with grace: regional cedar, local granite, board-formed sand-washed concrete, and high-spec carbon steel. We evaluate tactile textures, acoustic absorbance, and chemical sustainability ratings, aiming for low carbon footprints and beautiful natural wear.'
  },
  {
    num: '04',
    phase: 'Ecology & System Design',
    duration: 'Weeks 15–18',
    icon: Trees,
    summary: 'Integrating passive underfloor geothermal, air loop exchangers, and solar cells.',
    description: 'Building performance optimization. We engineer sub-surface geothermal loops, natural cross-ventilation corridors, and rainwater bio-harvesting systems. This step turns raw architectural form into a highly responsive, near-zero energy building (nZEB) that handles thermal swings effortlessly.'
  },
  {
    num: '05',
    phase: 'Craftsman Construction Lead',
    duration: 'Construction Phase',
    icon: Sliders,
    summary: 'Strict oversight, partnering with specialized regional carpenters and masonry experts.',
    description: 'Our studio acts as the active general manager of the building process. We coordinate with hand-picked master carpenters, specialist glass fitters, and precision steel engineers. From custom hidden storage hinges to concrete seam alignment, we provide uncompromising supervision until the key is in your hands.'
  }
];

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div id="process-section" class="flex flex-col flex-1">
      <div class="border-b border-gray-100 pb-6 mb-12">
        <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Our Methodology</span>
        <h2 class="text-3xl font-light text-[#1A1A1A] font-sans mt-2">
          The Stratum Synthesis
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Timeline Steps List */}
        <div class="lg:col-span-7 space-y-6">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = activeStep === idx;

            return (
              <div
                key={step.num}
                id={`timeline-step-${step.num}`}
                onClick={() => setActiveStep(idx)}
                class={`group border p-6 rounded-sm transition-all duration-300 cursor-pointer text-left ${
                  isActive 
                    ? 'border-[#1A1A1A] bg-white shadow-sm' 
                    : 'border-transparent bg-transparent hover:bg-white/40'
                }`}
              >
                <div class="flex items-start gap-4">
                  {/* Step Code */}
                  <span class={`font-mono text-sm leading-none transition-colors ${
                    isActive ? 'text-[#1A1A1A] font-bold' : 'text-gray-400 group-hover:text-gray-600'
                  }`}>
                    [{step.num}]
                  </span>

                  {/* Main Header / Content */}
                  <div class="flex-grow">
                    <div class="flex items-center justify-between">
                      <h3 class={`text-lg font-display tracking-tight leading-none transition-colors ${
                        isActive ? 'text-[#1A1A1A] font-medium' : 'text-gray-500 group-hover:text-gray-900'
                      }`}>
                        {step.phase}
                      </h3>
                      <span class="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                        {step.duration}
                      </span>
                    </div>
                    <p class={`text-xs mt-2 transition-colors ${
                      isActive ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {step.summary}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Deep Narrative Visualizer Frame */}
        <div class="lg:col-span-5 lg:sticky lg:top-24">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            class="bg-white p-8 border border-gray-200 shadow-sm relative overflow-hidden"
          >
            {/* Top right design badge */}
            <div class="absolute top-0 right-0 bg-[#1A1A1A] text-white px-4 py-2 font-mono text-[10px] uppercase tracking-widest">
              PHASE {steps[activeStep].num}
            </div>

            <div class="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-[#1A1A1A] border border-gray-100 mb-6">
              {React.createElement(steps[activeStep].icon, { size: 20 })}
            </div>

            <span class="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
              Operational Scope
            </span>
            <h4 class="text-xl font-display font-light text-[#1A1A1A] mt-2 mb-4">
              {steps[activeStep].phase}
            </h4>

            <p class="text-sm text-gray-500 leading-relaxed font-sans mb-6">
              {steps[activeStep].description}
            </p>

            <div class="border-t border-gray-100 pt-6">
              <span class="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                Expected Deliverables
              </span>
              <ul class="mt-3 space-y-2 text-xs text-gray-600">
                <li class="flex items-center gap-2">
                  <div class="w-1 h-1 bg-[#1A1A1A] rounded-full"></div>
                  Detailed high-fidelity CAD blueprints
                </li>
                <li class="flex items-center gap-2">
                  <div class="w-1 h-1 bg-[#1A1A1A] rounded-full"></div>
                  Physical & 3D virtual scale models
                </li>
                <li class="flex items-center gap-2">
                  <div class="w-1 h-1 bg-[#1A1A1A] rounded-full"></div>
                  Certified architectural safety assessments
                </li>
                {activeStep >= 2 && (
                  <li class="flex items-center gap-2">
                    <div class="w-1 h-1 bg-[#1A1A1A] rounded-full"></div>
                    Complete sustainability credentials report
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
