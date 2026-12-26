import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Search, 
  Calendar, 
  UserCheck, 
  TrendingDown, 
  ArrowUpRight, 
  Coins, 
  AlertTriangle 
} from 'lucide-react';
import { Withdrawal } from '../types';

interface ExpendituresProps {
  withdrawals: Withdrawal[];
  navigateHome: () => void;
  selectedYear: string;
}

export default function Expenditures({ withdrawals, navigateHome, selectedYear }: ExpendituresProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState<boolean>(false); // default descending (newest first)

  const filteredWithdrawals = withdrawals.filter(w => 
    w.purpose.toLowerCase().includes(searchTerm.toLowerCase()) || 
    w.approved_by.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalWithdrawn = filteredWithdrawals.reduce((sum, item) => sum + (item.amount || 0), 0);

  const sortedWithdrawals = [...filteredWithdrawals].sort((a, b) => {
    const d1 = new Date(a.date_spent).getTime();
    const d2 = new Date(b.date_spent).getTime();
    return sortAsc ? d1 - d2 : d2 - d1;
  });

  return (
    <div className="flex flex-col gap-5 px-3 py-4 select-none animate-fade-in" id="expenditures-view-container">
      
      {/* Top summary cards */}
      <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-3xl flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500/15 border border-rose-500/30 text-rose-400 rounded-full flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest leading-none">Expenditures Ledger</span>
            <span className="text-sm font-black text-white mt- block mt-1">Audit Drawings</span>
          </div>
        </div>

        <div className="text-right">
          <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest leading-none font-medium">Total Drawn</span>
          <span className="text-base font-black text-rose-400 mt-1 block">- KSh {totalWithdrawn.toLocaleString()}</span>
        </div>
      </div>

      {/* Control filter deck */}
      <div className="flex flex-col gap-3 bg-slate-900/40 p-4 border border-slate-800/60 rounded-3xl">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search expense details or approvals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500/50 text-slate-100 placeholder-slate-500"
            id="search-withdrawals-input"
          />
        </div>

        {/* Sort timelines selector */}
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="w-fit p-1.5 rounded-lg border border-slate-850 bg-slate-950/40 text-[9px] font-bold text-slate-500 hover:text-white uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Timeline: {sortAsc ? "Oldest First" : "Newest First"}</span>
        </button>
      </div>

      {/* Modern vertical statement feed listing */}
      <section className="flex flex-col gap-3" id="expenditure-statement-timeline">
        {sortedWithdrawals.length === 0 ? (
          <div className="py-12 text-center text-slate-505 text-xs font-semibold border-2 border-dashed border-slate-800/60 rounded-3xl bg-slate-900/20">
            No expenditure records found matching current query.
          </div>
        ) : (
          sortedWithdrawals.map((item) => (
            <motion.div 
              key={item.id} 
              whileTap={{ scale: 0.98 }}
              className="bg-slate-900 border border-slate-800/80 rounded-3xl p-4.5 hover:border-slate-700 transition-all shadow-sm flex flex-col justify-between relative overflow-hidden select-none"
              id={`expenditure-row-${item.id}`}
            >
              
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                    <Coins className="w-3.5 h-3.5 text-rose-400" />
                    <span>Paid Timetable Statement</span>
                  </div>
                  <h3 className="font-extrabold text-[#e2e8f0] text-sm mt-1.5 tracking-tight leading-snug">
                    {item.purpose}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="inline-block px-3 py-1.5 rounded-xl text-xs font-black bg-rose-500/10 border border-rose-500/20 text-rose-300 shadow-sm leading-none">
                    - KSh {item.amount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Approval status footnotes */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3.5 border-t border-slate-800/40" id={`expenditure-${item.id}-meta-footer`}>
                <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-slate-400 leading-none">
                  <UserCheck className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-slate-500 uppercase tracking-wider">Authorized:</span>
                  <span className="text-white truncate max-w-[90px]" title={item.approved_by}>{item.approved_by}</span>
                </div>

                <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-slate-400 justify-end leading-none">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-white font-mono">{item.date_spent}</span>
                </div>
              </div>

            </motion.div>
          ))
        )}
      </section>

    </div>
  );
}
