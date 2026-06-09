import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Clipboard, Calendar, FileCheck, ArrowRight, HelpCircle } from 'lucide-react';
import { Inquiry } from '../types';

interface InquiryCenterProps {
  prefilledProjectName?: string;
  onClearPrefill?: () => void;
  onSuccess?: () => void;
}

export default function InquiryCenter({ prefilledProjectName, onClearPrefill, onSuccess }: InquiryCenterProps) {
  // Local ledger of inquiries submitted in current session
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Residential',
    location: '',
    budget: '€250k - €500k',
    message: '',
  });

  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Prefill check
  React.useEffect(() => {
    if (prefilledProjectName) {
      setFormData(prev => ({
        ...prev,
        message: `Inquiry referencing: "${prefilledProjectName}". We would love to discuss a similar architectural scope...`,
        projectType: prefilledProjectName.includes('Pavilion') || prefilledProjectName.includes('Lodge') ? 'Installation' : 'Residential'
      }));
    }
  }, [prefilledProjectName]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.location) {
      alert('Please fill in all core fields (Name, Email, and Proposed Location).');
      return;
    }

    const uniqueId = `STRM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInquiry: Inquiry = {
      id: uniqueId,
      name: formData.name,
      email: formData.email,
      projectType: formData.projectType,
      location: formData.location,
      budget: formData.budget,
      message: formData.message,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Awaiting Structural Review',
    };

    setInquiries(prev => [newInquiry, ...prev]);
    setLastSubmittedId(uniqueId);
    
    // Reset form fields
    setFormData({
      name: '',
      email: '',
      projectType: 'Residential',
      location: '',
      budget: '€250k - €499k',
      message: '',
    });

    if (onClearPrefill) onClearPrefill();
    if (onSuccess) onSuccess();
  };

  const handleCopyTicket = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="inquiry-section" class="flex flex-col flex-1">
      {/* Header */}
      <div class="border-b border-gray-100 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Commission Spatial Works</span>
          <h2 class="text-3xl font-light text-[#1A1A1A] font-sans mt-2">
            Studio Inquiries
          </h2>
        </div>
        <div>
          <span class="text-xs uppercase tracking-widest bg-[#1A1A1A] text-white px-3 py-1 font-mono">
            Response Time: ~48 Hours
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Dynamic Submission Form or Ticket Receipt */}
        <div class="lg:col-span-7 bg-white border border-gray-200 p-8 shadow-sm">
          <AnimatePresence mode="wait">
            {lastSubmittedId ? (
              <motion.div
                key="success-receipt"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                class="text-left py-4"
              >
                {/* Visual success ticket */}
                <div class="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                  <Check size={20} />
                </div>

                <span class="text-xs uppercase tracking-[0.2em] text-emerald-600 font-mono font-bold block mb-2">
                  TRANSMISSION SUCCESSFUL
                </span>
                
                <h3 class="text-2xl font-light text-[#1A1A1A] font-sans">
                  Inquiry Logged Into Registry
                </h3>

                <p class="text-sm text-gray-500 mt-4 leading-relaxed font-sans mb-8">
                  Your architectural brief has been cataloged under structural queue. Lars Thorgersen and of one of our lead project managers will review your site bounds and respond via email within 48 hours.
                </p>

                {/* Ticket Details */}
                {inquiries.find(i => i.id === lastSubmittedId) && (() => {
                  const item = inquiries.find(i => i.id === lastSubmittedId)!;
                  return (
                    <div class="mb-8 border border-gray-200 rounded-sm overflow-hidden bg-[#F9F9F8]">
                      {/* Top Header */}
                      <div class="px-5 py-3 bg-white border-b border-gray-200 flex justify-between items-center text-xs">
                        <span class="font-mono text-gray-400 font-semibold">[OFFICIAL RECEIPT]</span>
                        <span class="font-mono text-emerald-600 font-semibold">{item.date}</span>
                      </div>
                      
                      {/* Ticket Parameters Grid */}
                      <div class="p-5 space-y-3.5">
                        <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-400 font-mono">Inquiry ID:</span>
                          <button 
                            onClick={() => handleCopyTicket(item.id)}
                            class="font-mono text-[#1A1A1A] font-semibold flex items-center gap-1.5 hover:text-gray-600 transition-colors cursor-pointer"
                          >
                            {item.id} {copiedId === item.id ? <Check size={10} className="text-emerald-500" /> : <Clipboard size={10} />}
                          </button>
                        </div>
                        <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-400 font-mono">Proposed Client:</span>
                          <span class="text-[#1A1A1A] font-sans font-medium">{item.name}</span>
                        </div>
                        <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-400 font-mono">Location of Plot:</span>
                          <span class="text-[#1A1A1A] font-sans font-medium">{item.location}</span>
                        </div>
                        <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-400 font-mono">Scoping Budget:</span>
                          <span class="text-[#1A1A1A] font-sans font-medium">{item.budget}</span>
                        </div>
                        <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-400 font-mono">Global Status:</span>
                          <span class="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full font-mono text-[9px] uppercase">
                            {item.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Return Buttons */}
                <div class="flex gap-4">
                  <button
                    onClick={() => setLastSubmittedId(null)}
                    class="py-3 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-widest transition-colors text-center px-6 rounded-sm cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                  <button
                    onClick={() => {
                      setLastSubmittedId(null);
                      if (onSuccess) onSuccess(); 
                    }}
                    class="py-3 border border-gray-200 hover:border-[#1A1A1A] text-xs font-mono uppercase tracking-widest transition-colors text-center px-6 rounded-sm cursor-pointer"
                  >
                    Return to Portfolio Website
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="inquiry-form"
                onSubmit={handleSubmit}
                class="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div class="text-left">
                  <span class="text-[10px] uppercase tracking-widest text-gray-400 font-mono font-bold block mb-1">
                    Design Consultation Brief
                  </span>
                  <p class="text-xs text-gray-500 leading-relaxed font-sans">
                    Please provide initial site metadata. We do not design repetitive blueprints — every build is uniquely site-specific.
                  </p>
                </div>

                {prefilledProjectName && (
                  <div class="p-3.5 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 text-xs flex items-center justify-between text-[#1A1A1A]">
                    <p class="font-sans">
                      Referenced Project: <strong class="font-medium">"{prefilledProjectName}"</strong>
                    </p>
                    <button
                      type="button"
                      onClick={onClearPrefill}
                      class="text-xs font-mono text-rose-500 hover:underline cursor-pointer"
                    >
                      Remove Reference
                    </button>
                  </div>
                )}

                {/* Name & Email Group */}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                  <div>
                    <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Sarah Jenkins"
                      class="w-full px-4 py-3 bg-[#F9F9F8] border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
                    />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Contact Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g., sarah@example.com"
                      class="w-full px-4 py-3 bg-[#F9F9F8] border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
                    />
                  </div>
                </div>

                {/* Project Location & Type Group */}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                  <div>
                    <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Proposed Build Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g., Bergen, Norway"
                      class="w-full px-4 py-3 bg-[#F9F9F8] border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
                    />
                  </div>
                  <div>
                    <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Project Category
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      class="w-full px-4 py-3 bg-[#F9F9F8] border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
                    >
                      <option value="Residential">Residential Residence</option>
                      <option value="Public">Public / Art Gallery</option>
                      <option value="Installation">Temporary Installation / Pavilion</option>
                    </select>
                  </div>
                </div>

                {/* Scoping budget estimate */}
                <div class="text-left">
                  <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                    Estimated Structural Budget (EUR)
                  </label>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['€150k - €249k', '€250k - €499k', '€500k - €999k', '€1.0M+'].map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, budget: tier }))}
                        class={`py-2.5 px-2 border text-[10px] font-mono text-center cursor-pointer transition-all ${
                          formData.budget === tier
                            ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                            : 'bg-transparent border-gray-200 text-gray-500 hover:text-[#1A1A1A] hover:border-gray-400'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brief details description */}
                <div class="text-left">
                  <label class="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">
                    Spatial Vision & Plot Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe topography, solar traits, or aesthetic intentions (e.g., raw cedarwood facade, high floor-to-ceiling windows overviewing mountains...)"
                    class="w-full px-4 py-3 bg-[#F9F9F8] border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  class="w-full py-4 bg-[#1A1A1A] hover:bg-gray-800 text-white font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Submit Spatial Brief Request <ArrowRight size={14} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Process Info Card / Active Inquiries Column */}
        <div class="lg:col-span-5 space-y-8">
          {/* Spatial Requirements Tip */}
          <div class="bg-[#F9F9F8] border border-gray-200 p-6 rounded-sm text-left">
            <h4 class="text-xs uppercase font-mono tracking-widest text-[#1A1A1A] font-semibold flex items-center gap-2 mb-4">
              <HelpCircle size={14} /> Structural Guidance
            </h4>
            <p class="text-xs text-gray-500 leading-relaxed font-sans mb-3">
              We design specifically for raw natural challenges. Let us know if you have constraints concerning:
            </p>
            <ul class="text-[11px] text-gray-600 font-mono space-y-1.5 list-disc pl-4">
              <li>Misty/dense maritime salt exposures</li>
              <li>Heavy sub-arctic roof snow load tolerances</li>
              <li>Passive solar orientation needs</li>
              <li>Strict Zero-Emission targets</li>
            </ul>
          </div>

          {/* User's Submitted Registry logs */}
          {inquiries.length > 0 && (
            <div>
              <div class="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2 text-left">
                <span class="text-xs uppercase tracking-[0.2em] font-mono text-gray-400">
                  Client Registry Logs ({inquiries.length})
                </span>
              </div>
              <div class="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} class="bg-white border border-gray-200 p-4 rounded-sm text-left shadow-sm flex flex-col justify-between">
                    <div class="flex justify-between items-center text-[10px] font-mono text-gray-400">
                      <span>{inq.id}</span>
                      <span>{inq.date}</span>
                    </div>
                    <h5 class="text-xs font-sans font-semibold text-[#1A1A1A] mt-2">
                      {inq.name} · {inq.projectType} Project
                    </h5>
                    <p class="text-[11px] text-gray-500 mt-1 truncate">
                      Plot: {inq.location} · Budget: {inq.budget}
                    </p>
                    <div class="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
                      <span class="text-[9px] font-mono uppercase bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full inline-block">
                        {inq.status}
                      </span>
                      <button 
                        onClick={() => handleCopyTicket(inq.id)}
                        class="text-[9px] font-mono text-gray-400 hover:text-gray-900 cursor-pointer"
                      >
                        Copy Ticket ID
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
