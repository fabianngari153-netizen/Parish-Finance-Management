import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertCircle, 
  TrendingUp, 
  Landmark, 
  Layers, 
  ArrowUpRight, 
  DollarSign, 
  ShieldAlert, 
  Award, 
  Activity, 
  Sparkles,
  CalendarDays,
  Target,
  Clock,
  ArrowRight
} from 'lucide-react';

interface DashboardProps {
  totalDeposits: number;
  totalOtherFunds: number;
  totalWithdrawals: number;
  liveBalance: number;
  financialYears: string[];
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  isArchive: boolean;
}

export default function Dashboard({
  totalDeposits,
  totalOtherFunds,
  totalWithdrawals,
  liveBalance,
  financialYears,
  selectedYear,
  setSelectedYear,
  isArchive
}: DashboardProps) {
  // Analytical interactive state
  const [activeSegment, setActiveSegment] = useState<'balance' | 'deposits' | 'other' | 'withdrawals'>('balance');
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number, y: number, month: string, deposits: number, spent: number } | null>(null);

  // Financial cycle total target across parish (KSh 350,000 for standard tracking)
  const totalParishTarget = 350000;
  const currentTotalReceipts = totalDeposits + totalOtherFunds;
  const progressPercent = Math.min((totalDeposits / totalParishTarget) * 100, 100);

  // Mock monthly breakdown statistics for the SVG chart
  const monthlyData = [
    { month: 'Jul', deposits: Math.round(totalDeposits * 0.12), spent: Math.round(totalWithdrawals * 0.08) },
    { month: 'Sep', deposits: Math.round(totalDeposits * 0.25), spent: Math.round(totalWithdrawals * 0.15) },
    { month: 'Nov', deposits: Math.round(totalDeposits * 0.40), spent: Math.round(totalWithdrawals * 0.35) },
    { month: 'Jan', deposits: Math.round(totalDeposits * 0.58), spent: Math.round(totalWithdrawals * 0.50) },
    { month: 'Mar', deposits: Math.round(totalDeposits * 0.78), spent: Math.round(totalWithdrawals * 0.75) },
    { month: 'May', deposits: totalDeposits, spent: totalWithdrawals }
  ];

  // SVG Chart Dimensions & coordinate maps
  const chartHeight = 120;
  const chartWidth = 320;
  const padding = 20;

  const pointsDeposits = monthlyData.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (monthlyData.length - 1);
    const maxVal = Math.max(totalDeposits || 1, totalWithdrawals || 1, 5000)/1.1;
    const y = chartHeight - padding - (d.deposits / maxVal) * (chartHeight - padding * 2);
    return { ...d, x, y };
  });

  const pointsSpent = monthlyData.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (monthlyData.length - 1);
    const maxVal = Math.max(totalDeposits || 1, totalWithdrawals || 1, 5000)/1.1;
    const y = chartHeight - padding - (d.spent / maxVal) * (chartHeight - padding * 2);
    return { ...d, x, y };
  });

  // Greetings Helper
  const getGreeting = () => {
    return "Youth Ledger Dashboard";
  };

  return (
    <div className="flex flex-col gap-5 px-3 py-4 select-none animate-fade-in" id="dashboard-view-container">
      {/* Historical Archive Banner */}
      {isArchive && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-2.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-4 py-3 rounded-2xl text-xs font-semibold leading-relaxed"
          id="historical-archive-alert"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 text-yellow-400 mt-0.5 animate-pulse" />
          <span>
            <strong>Archived Cycle Mode:</strong> You are viewing archived files for cycle "{selectedYear}". Entries cannot be edited.
          </span>
        </motion.div>
      )}

      {/* Greetings Title Card */}
      <div className="flex justify-between items-center bg-slate-900/40 p-4 border border-slate-800/60 rounded-2xl mb-1 shadow-sm">
        <div id="dashboard-greeting-block">
          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-[#60a5fa]">
            <Clock className="w-3.5 h-3.5" />
            <span>Active Section • Parish Statement</span>
          </div>
          <h2 className="text-lg font-black text-white tracking-tight mt-1">
            {getGreeting()}
          </h2>
        </div>

        {/* Micro Dropdown for Fiscal Cycle */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-xs font-bold text-teal-400 cursor-pointer hover:border-slate-700 transition">
          <CalendarDays className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            id="dashboard-year-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-transparent border-none text-teal-400 font-extrabold cursor-pointer outline-none focus:ring-0 text-xs dark:bg-slate-900"
          >
            {financialYears.map(year => (
              <option key={year} value={year} className="dark:bg-slate-900 text-slate-300">
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Total Balance card resembling modern Google Pay dashboard */}
      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="relative bg-gradient-to-br from-slate-900 to-indigo-950 border border-[#818cf815] p-5 rounded-3xl shadow-xl overflow-hidden group select-none"
        onClick={() => setActiveSegment('balance')}
      >
        {/* Decorative ambient glowing capsule */}
        <div className="absolute top-[-30px] right-[-30px] w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-300" />
        
        <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
          <span>Available Net Funds</span>
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
        </div>
        
        {/* Net amount */}
        <div className="text-3xl font-black text-white mt-3.5 tracking-tighter" id="live-balance-value">
          KSh {liveBalance.toLocaleString()}.00
        </div>
        
        <div className="flex items-center gap-1.5 mt-2.5 text-[10px] font-bold text-[#cbd5e1] uppercase bg-slate-950/40 w-fit px-2.5 py-1 rounded-full border border-slate-800/30">
          <span>Receipts KSh {(totalDeposits + totalOtherFunds).toLocaleString()}</span>
          <span className="text-slate-500">•</span>
          <span>Spent KSh {totalWithdrawals.toLocaleString()}</span>
        </div>

        {/* Mini progress line representing budget spent */}
        <div className="w-full h-1.5 bg-slate-950/70 rounded-full overflow-hidden mt-5 border border-slate-900/40">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(((totalDeposits + totalOtherFunds) > 0 ? (totalWithdrawals / (totalDeposits + totalOtherFunds)) * 100 : 0), 100)}%` }}
            className="h-full bg-red-400 rounded-full"
          />
        </div>
        <div className="flex justify-between items-center text-[9px] text-[#94a3b8] font-bold uppercase tracking-wider mt-1.5">
          <span>Usage Meter</span>
          <span>{((totalDeposits + totalOtherFunds) > 0 ? (totalWithdrawals / (totalDeposits + totalOtherFunds) * 100).toFixed(1) : 0)}% of total funds utilized</span>
        </div>
      </motion.div>

      {/* Secondary Quick Action Interactive Grid Tabs */}
      <section className="grid grid-cols-3 gap-3" id="dashboard-kpi-summary-cards">
        
        {/* Tab 1: Church Deposits */}
        <div 
          onClick={() => setActiveSegment('deposits')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between hover:border-slate-700 ${
            activeSegment === 'deposits' 
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' 
              : 'bg-slate-900/60 border-slate-800 text-slate-300'
          }`}
        >
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">
            <span>Deposits</span>
            <Landmark className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-black mt-3 leading-none truncate">
            KSh {totalDeposits.toLocaleString()}
          </div>
        </div>

        {/* Tab 2: Other Streams */}
        <div 
          onClick={() => setActiveSegment('other')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between hover:border-slate-700 ${
            activeSegment === 'other' 
              ? 'bg-purple-500/10 border-purple-500/40 text-purple-300' 
              : 'bg-slate-900/60 border-slate-800 text-slate-300'
          }`}
        >
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">
            <span>Streams</span>
            <Layers className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-sm font-black mt-3 leading-none truncate">
            KSh {totalOtherFunds.toLocaleString()}
          </div>
        </div>

        {/* Tab 3: Withdrawals Expenditures */}
        <div 
          onClick={() => setActiveSegment('withdrawals')}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between hover:border-slate-700 ${
            activeSegment === 'withdrawals' 
              ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' 
              : 'bg-slate-900/60 border-slate-800 text-slate-300'
          }`}
        >
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">
            <span>Cash Out</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="text-sm font-black mt-3 leading-none truncate">
            KSh {totalWithdrawals.toLocaleString()}
          </div>
        </div>

      </section>

      {/* DYNAMIC HIGH-INTERACTIVE SVG FINANCIAL DATA CHART */}
      <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-3xl shadow-lg relative select-none">
        <div className="flex justify-between items-center border-b border-slate-800/50 pb-2.5 mb-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-teal-400 animate-pulse shrink-0" />
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Simulated Cashflow Cycles</h3>
          </div>
          <span className="text-[9px] font-bold text-[#64748b] bg-slate-950 px-2 py-0.5 rounded-[var(--radius-sm)] border border-slate-850">
            Interactive coordinates
          </span>
        </div>

        {/* Render actual responsive coordinate chart */}
        <div className="relative w-full h-[130px] flex items-center justify-center">
          <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            {/* Horizontal Grid lines */}
            <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="#1e293b" strokeWidth="1" />
            <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3,3" />
            <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3,3" />

            {/* Area gradients */}
            <defs>
              <linearGradient id="depositsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="spentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Area fillers under lines */}
            <path 
              d={`M ${pointsDeposits[0].x} ${chartHeight - padding} ` + 
                 pointsDeposits.map(p => `L ${p.x} ${p.y}`).join(' ') + 
                 ` L ${pointsDeposits[pointsDeposits.length - 1].x} ${chartHeight - padding} Z`} 
              fill="url(#depositsGrad)" 
            />
            <path 
              d={`M ${pointsSpent[0].x} ${chartHeight - padding} ` + 
                 pointsSpent.map(p => `L ${p.x} ${p.y}`).join(' ') + 
                 ` L ${pointsSpent[pointsSpent.length - 1].x} ${chartHeight - padding} Z`} 
              fill="url(#spentGrad)" 
            />

            {/* Line: Deposits */}
            <path 
              d={pointsDeposits.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')} 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2.5" 
              strokeLinecap="round"
            />

            {/* Line: Expenditures */}
            <path 
              d={pointsSpent.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')} 
              fill="none" 
              stroke="#f43f5e" 
              strokeWidth="2" 
              strokeDasharray="1,1"
              strokeLinecap="round"
            />

            {/* Clickable interactive anchors & hover rings */}
            {pointsDeposits.map((point, index) => (
              <g 
                key={point.month} 
                className="cursor-pointer"
                onMouseEnter={() => setHoveredPoint(point)}
                onMouseLeave={() => setHoveredPoint(null)}
                onClick={() => setHoveredPoint(point)}
              >
                {/* Transparent hitarea */}
                <circle 
                  cx={point.x} 
                  cy={point.y} 
                  r="12" 
                  fill="transparent" 
                />
                <circle 
                  cx={point.x} 
                  cy={point.y} 
                  r="4" 
                  fill="#10b981" 
                  stroke="#0f172a" 
                  strokeWidth="1.5" 
                  className="hover:scale-150 transition-transform"
                />
                
                {/* Month labels at bottom */}
                <text 
                  x={point.x} 
                  y={chartHeight - 4} 
                  textAnchor="middle" 
                  fill="#475569" 
                  fontSize="7.5"
                  fontWeight="bold"
                >
                  {point.month}
                </text>
              </g>
            ))}
          </svg>

          {/* Glowing floating Tooltip Overlay */}
          <AnimatePresence>
            {hoveredPoint && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-[9px] font-bold text-slate-100 shadow-2xl z-40"
                style={{ 
                  left: `${(hoveredPoint.x / chartWidth) * 92}%`, 
                  top: `${Math.max((hoveredPoint.y / chartHeight) * 75 - 32, 0)}%` 
                }}
              >
                <div className="text-slate-400 capitalize border-b border-slate-900 pb-1 mb-1 font-bold tracking-widest">{hoveredPoint.month} audit</div>
                <div className="text-emerald-400">Received: KSh {hoveredPoint.deposits.toLocaleString()}</div>
                <div className="text-rose-400 mt-0.5">Withdrawn: KSh {hoveredPoint.spent.toLocaleString()}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <div className="flex justify-center items-center gap-4 mt-2.5 text-[8.5px] font-bold uppercase tracking-wider text-slate-500">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block" />
            <span>Contributions</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-rose-400 rounded-full inline-block" />
            <span>Withdrawals (Cash out)</span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE COMPREHENSIVE TARGET METER */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-3xl shadow-sm relative">
        <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-[#8b5cf6]" />
          <span>General Parish Target Monitor</span>
        </h3>

        <div className="flex items-center gap-4">
          {/* Circular donut layout */}
          <div className="relative w-14 h-14 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="28" cy="28" r="23" fill="transparent" stroke="#1e293b" strokeWidth="4.5" />
              <motion.circle 
                cx="28" 
                cy="28" 
                r="23" 
                fill="transparent" 
                stroke="#8b5cf6" 
                strokeWidth="4.5" 
                strokeDasharray={2 * Math.PI * 23}
                initial={{ strokeDashoffset: 2 * Math.PI * 23 }}
                animate={{ strokeDashoffset: (2 * Math.PI * 23) * (1 - progressPercent / 100) }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex justify-center items-center text-[10px] font-black text-[#8b5cf6]">
              {progressPercent.toFixed(0)}%
            </div>
          </div>

          <div className="flex-1">
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
              We have compiled a cumulative sum of <span className="text-emerald-400 font-bold">KSh {totalDeposits.toLocaleString()}</span> towards our annual sub-parish goal of <strong className="text-white">KSh {totalParishTarget.toLocaleString()}</strong>.
            </p>
            <div className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-wider flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              <span>Churches contribution pipeline</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
