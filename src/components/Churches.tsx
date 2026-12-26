import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Landmark, 
  Search, 
  ArrowUpDown, 
  Plus, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeftRight 
} from 'lucide-react';
import { Church } from '../types';

interface ChurchesProps {
  churches: Church[];
  depositsMap: { [churchId: string]: number };
  navigateHome: () => void;
  selectedYear: string;
}

export default function Churches({ churches, depositsMap, navigateHome, selectedYear }: ChurchesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'progress' | 'target'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Local bottom sheet simulator inside Churches component for quick deposit
  const [quickChurchSelect, setQuickChurchSelect] = useState<Church | null>(null);

  const filteredChurches = churches
    .filter(church => church.church_name.toLowerCase().includes(searchTerm.toLowerCase()))
    .map(church => {
      const deposited = depositsMap[church.id] || 0;
      const progressPercent = church.target_amount > 0 
        ? Math.min((deposited / church.target_amount) * 100, 100) 
        : 0;
      return {
        ...church,
        deposited,
        progressPercent
      };
    });

  // Apply sorting patterns
  const sortedChurches = [...filteredChurches].sort((a, b) => {
    let check = 0;
    if (sortBy === 'name') {
      check = a.church_name.localeCompare(b.church_name);
    } else if (sortBy === 'progress') {
      check = a.progressPercent - b.progressPercent;
    } else if (sortBy === 'target') {
      check = a.target_amount - b.target_amount;
    }
    return sortOrder === 'asc' ? check : -check;
  });

  const toggleSort = (type: 'name' | 'progress' | 'target') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('asc');
    }
  };

  return (
    <div className="flex flex-col gap-5 px-3 py-4 select-none animate-fade-in" id="churches-view-container">
      
      {/* Search and Sort chips */}
      <div className="flex flex-col bg-slate-900/40 p-4 border border-slate-800/60 rounded-3xl gap-4">
        
        {/* Search Bar with autocomplete style */}
        <div className="relative w-full" id="search-church-container">
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search local church..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-teal-500/50 text-slate-100 placeholder-slate-500"
            id="search-church-input"
          />
        </div>

        {/* Sorting Chips wrapper */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar" id="sort-triggers-container">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mr-1shrink-0">Sort By:</span>
          
          {[
            { id: 'name', value: 'name', label: 'Name' },
            { id: 'progress', value: 'progress', label: 'Completion' },
            { id: 'target', value: 'target', label: 'Target' }
          ].map(chip => {
            const isChosen = sortBy === chip.value;
            return (
              <button
                key={chip.id}
                onClick={() => toggleSort(chip.value as 'name' | 'progress' | 'target')}
                className={`px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                  isChosen 
                    ? 'bg-teal-500/15 border-teal-500/40 text-teal-300 shadow-md shadow-teal-500/5' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span>{chip.label}</span>
                {isChosen && <ArrowUpDown className="w-3 h-3 text-teal-400" />}
              </button>
            );
          })}
        </div>

      </div>

      {/* Grid of churches */}
      <main className="flex flex-col gap-3.5" id="churches-cards-grid">
        {sortedChurches.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-xs font-semibold border-2 border-dashed border-slate-800/60 rounded-3xl bg-slate-900/20">
            No local church found matching search parameters.
          </div>
        ) : (
          sortedChurches.map((church) => (
            <motion.div 
              key={church.id}
              whileTap={{ scale: 0.98 }}
              className="bg-slate-900 border border-slate-800/80 rounded-3xl p-5 hover:border-slate-700 transition-all shadow-sm flex flex-col justify-between relative overflow-hidden group select-none"
              id={`church-card-${church.id}`}
            >
              
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                    <Landmark className="w-3.5 h-3.5 text-slate-500" />
                    <span>Constituent Station</span>
                  </div>
                  <h3 className="font-extrabold text-[#cbd5e1] text-base mt-1 tracking-tight">
                    {church.church_name} Church
                  </h3>
                </div>

                {/* completion check circle */}
                {church.progressPercent >= 100 && (
                  <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[9px] font-black px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider animate-bounce select-none">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Fulfilled</span>
                  </div>
                )}
              </div>

              {/* Progress Bar with glass percentage badge */}
              <div className="mt-4" id={`church-${church.id}-progress-segment`}>
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400 mb-1.5">
                  <span className="text-slate-500">Collected Progress Log</span>
                  <span className={`font-bold ${church.progressPercent >= 100 ? 'text-emerald-400 font-black' : 'text-teal-400'}`}>
                    {church.progressPercent.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900/60">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${church.progressPercent}%` }}
                    className={`h-full rounded-full ${
                      church.progressPercent >= 100 
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                        : 'bg-teal-500'
                    }`} 
                  />
                </div>
              </div>

              {/* Targets Summary Footnotes */}
              <div className="grid grid-cols-2 gap-4 mt-5 border-t border-slate-800/50 pt-4" id={`church-${church.id}-financial-details`}>
                <div className="bg-slate-950/40 p-2 rounded-2xl border border-slate-850">
                  <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Assigned Target</span>
                  <span className="text-xs font-black text-[#e2e8f0]">KSh {church.target_amount.toLocaleString()}</span>
                </div>
                <div className="bg-slate-950/40 p-2 rounded-2xl border border-slate-850">
                  <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Deposited Ledger</span>
                  <span className="text-xs font-black text-emerald-400">KSh {church.deposited.toLocaleString()}</span>
                </div>
              </div>

              {/* Active simulated Quick Action banner */}
              <div className="mt-4 flex justify-between items-center bg-slate-950/20 p-2.5 rounded-2xl border border-slate-850/60 text-[10px] text-slate-400 font-bold hover:bg-slate-950/40 cursor-pointer transition">
                <span className="flex items-center gap-1 text-slate-500">
                  <Sparkles className="w-3 h-3 text-teal-400 shrink-0" />
                  Remaining Balance:
                </span>
                <span className="text-slate-200 font-extrabold">
                  KSh {Math.max(church.target_amount - church.deposited, 0).toLocaleString()}
                </span>
              </div>

            </motion.div>
          ))
        )}
      </main>
    </div>
  );
}
