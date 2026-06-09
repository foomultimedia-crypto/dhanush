import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown, ExternalLink, SlidersHorizontal } from 'lucide-react';
import { archiveRecords } from '../data';

export default function ArchiveManifest() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortKey, setSortKey] = useState<'year' | 'area' | 'id'>('year');
  const [sortAsc, setSortAsc] = useState(false);

  // Categories list
  const categories = useMemo(() => {
    const cats = new Set(archiveRecords.map(r => r.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Sort and filter operation
  const processedRecords = useMemo(() => {
    let result = [...archiveRecords];

    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.location.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
      );
    }

    // Filter by category
    if (categoryFilter !== 'All') {
      result = result.filter(r => r.category === categoryFilter);
    }

    // Sort
    result.sort((a, b) => {
      let valA: string | number = a[sortKey];
      let valB: string | number = b[sortKey];

      if (sortKey === 'area') {
        // Parse area number (e.g. "1,200 m²" -> 1200)
        valA = parseInt(a.area.replace(/[^0-9]/g, ''), 10) || 0;
        valB = parseInt(b.area.replace(/[^0-9]/g, ''), 10) || 0;
      }

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });

    return result;
  }, [search, categoryFilter, sortKey, sortAsc]);

  const handleSort = (key: 'year' | 'area' | 'id') => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(false); // default desc for area and year
    }
  };

  return (
    <div id="archive-section" class="flex flex-col flex-1">
      {/* Header */}
      <div class="border-b border-gray-100 pb-6 mb-8">
        <span class="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">Historic Index</span>
        <h2 class="text-3xl font-light text-[#1A1A1A] font-sans mt-2">
          The Studio Archives
        </h2>
        <p class="text-sm text-gray-500 mt-2">
          An ongoing repository documenting our complete spatial blueprint catalogue and structural projects since 2018.
        </p>
      </div>

      {/* Control Panel */}
      <div class="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8">
        {/* Search Input */}
        <div class="relative flex-grow max-w-md">
          <span class="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Search size={14} />
          </span>
          <input
            id="archive-search-input"
            type="text"
            placeholder="Search by name, location, or serial..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            class="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 text-xs font-sans rounded-none focus:outline-none focus:border-[#1A1A1A] transition-colors"
          />
        </div>

        {/* Filter Badges */}
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <span class="text-gray-400 font-mono text-[10px] uppercase tracking-widest flex items-center gap-1.5 mr-2">
            <SlidersHorizontal size={10} /> Type:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              class={`px-3 py-1 text-[10px] font-mono uppercase tracking-widest border transition-all cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                  : 'bg-transparent border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div class="bg-white border border-gray-200 overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200 text-[10px] font-mono uppercase tracking-widest text-gray-400">
                <th 
                  onClick={() => handleSort('id')} 
                  class="py-4 px-6 font-semibold cursor-pointer select-none hover:text-[#1A1A1A] transition-colors"
                >
                  <div class="flex items-center gap-1">
                    Index {sortKey === 'id' && <ArrowUpDown size={10} />}
                  </div>
                </th>
                <th class="py-4 px-6 font-semibold">Project Title</th>
                <th class="py-4 px-6 font-semibold">Category</th>
                <th class="py-4 px-6 font-semibold">Location</th>
                <th 
                  onClick={() => handleSort('year')} 
                  class="py-4 px-6 font-semibold cursor-pointer select-none hover:text-[#1A1A1A] transition-colors"
                >
                  <div class="flex items-center gap-1">
                    Year {sortKey === 'year' && <ArrowUpDown size={10} />}
                  </div>
                </th>
                <th 
                  onClick={() => handleSort('area')} 
                  class="py-4 px-4 font-semibold cursor-pointer select-none hover:text-[#1A1A1A] transition-colors text-right"
                >
                  <div class="flex items-center justify-end gap-1">
                    Dimensions {sortKey === 'area' && <ArrowUpDown size={10} />}
                  </div>
                </th>
                <th class="py-4 px-6 font-semibold text-center">Blueprint</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 text-xs text-gray-600">
              {processedRecords.length > 0 ? (
                processedRecords.map((rec) => (
                  <tr key={rec.id} class="hover:bg-gray-50/50 transition-colors">
                    <td class="py-4 px-6 font-mono text-gray-400 font-semibold">{rec.id}</td>
                    <td class="py-4 px-6 font-display text-sm text-[#1A1A1A] font-medium">{rec.title}</td>
                    <td class="py-4 px-6">{rec.category}</td>
                    <td class="py-4 px-6 font-sans flex items-center gap-1.5">
                      <span class="inline-block w-1 h-1 bg-gray-400 rounded-full"></span>
                      {rec.location}
                    </td>
                    <td class="py-4 px-6 font-mono text-gray-500">{rec.year}</td>
                    <td class="py-4 px-4 font-mono text-right text-[#1A1A1A]">{rec.area}</td>
                    <td class="py-4 px-6 text-center">
                      <button 
                        onClick={() => alert(`Blueprint request sent for ${rec.title} (${rec.id}).`)}
                        class="p-1 px-2 border border-gray-200 text-[9px] font-mono uppercase tracking-widest text-gray-400 hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-all rounded-sm inline-flex items-center gap-1 cursor-pointer"
                      >
                        PDF <ExternalLink size={8} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colspan={7} class="py-12 text-center text-gray-400 font-mono text-xs">
                    No historic results found matching the filter query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
