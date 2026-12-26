import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Layers, 
  Search, 
  Calendar, 
  Award, 
  PlusCircle, 
  Sparkles, 
  TrendingUp, 
  HelpCircle,
  PiggyBank
} from 'lucide-react';
import { OtherSource } from '../types';

interface OtherSourcesProps {
  otherSources: OtherSource[];
  navigateHome: () => void;
  selectedYear: string;
}

export default function OtherSources({ otherSources, navigateHome, selectedYear }: OtherSourcesProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSources = otherSources.filter(source => 
    source.source_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalOtherAmount = filteredSources.reduce((sum, item) => sum + (item.amount || 0), 0);

  // Group stream categories for micro stats
  const uniqueStreamsCount = new Set(filteredSources.map(s => s.source_name.toLowerCase())).size;

  return (
    <div className="flex flex-col gap-5 px-3 py-4 select-none animate-fade-in" id="other-sources-view-container">
      
      {/* Top micro summary stats bar */}
      <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-3xl flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#a78bfa]/15 border border-[#a78bfa]/30 text-[#a78bfa] rounded-full flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest leading-none">External Cash Reservoir</span>
            <span className="text-sm font-black text-white mt-1 block">Other Streams ({uniqueStreamsCount})</span>
          </div>
        </div>

        <div className="text-right">
          <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest leading-none">Total Streamed</span>
          <span className="text-base font-black text-purple-400 mt-1 block">KSh {totalOtherAmount.toLocaleString()}</span>
        </div>
      </div>

      {/* Control dock */}
      <div className="flex flex-col gap-3 bg-slate-900/40 p-4 border border-slate-800/60 rounded-3xl">
        {/* Search */}
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search external fund stream..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs font-semibold focus:outline-none focus:border-purple-500/50 text-slate-100 placeholder-slate-500"
            id="search-other-funds-input"
          />
        </div>
      </div>

      {/* Cards List Grid representing other sources of funds */}
      <main className="flex flex-col gap-3" id="other-funds-cards-grid">
        {filteredSources.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-xs font-semibold border-2 border-dashed border-slate-800/60 rounded-3xl bg-slate-900/20">
            No external fund deposits logged for {selectedYear} series.
          </div>
        ) : (
          filteredSources.map((source) => (
            <motion.div 
              key={source.id} 
              whileTap={{ scale: 0.98 }}
              className="bg-slate-900 border border-slate-800/80 rounded-3xl p-5 hover:border-slate-700 transition-all shadow-sm flex flex-col justify-between relative overflow-hidden group select-none"
              id={`other-fund-card-${source.id}`}
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div>
                    <span className="text-[8px] font-black uppercase text-purple-400 tracking-wider bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full inline-block">
                      External draft
                    </span>
                    <h3 className="font-extrabold text-[#cbd5e1] text-base mt-2 tracking-tight leading-snug">
                      {source.source_name}
                    </h3>
                  </div>
                  
                  {/* Currency Badge */}
                  <div className="text-right shrink-0 bg-slate-950/40 border border-slate-850 px-2.5 py-1.5 rounded-xl font-black text-rose-300 text-xs">
                    KSh {source.amount.toLocaleString()}
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-4 pt-3.5 border-t border-slate-800/40" id={`source-${source.id}-financial-details`}>
                  <div className="flex justify-between items-center text-[10px] font-medium text-slate-400">
                    <span className="text-slate-500 flex items-center gap-1.5 uppercase tracking-widest font-bold">
                      <Calendar className="w-3.5 h-3.5" /> Date Logged
                    </span>
                    <span className="text-white font-extrabold font-mono text-xs">{source.date_received}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))
        )}
      </main>
    </div>
  );
}
