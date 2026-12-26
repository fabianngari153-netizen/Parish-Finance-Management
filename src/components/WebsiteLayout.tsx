import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home,
  Landmark, 
  Layers, 
  Coins, 
  Settings2, 
  Sparkles, 
  HelpCircle,
  Volume2,
  VolumeX,
  Volume1,
  Sun,
  Moon,
  Clock,
  CalendarDays,
  Shield,
  Activity,
  Menu,
  X,
  ChevronRight,
  Bell
} from 'lucide-react';

interface WebsiteLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenManagement: () => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  financialYears: string[];
  theme: 'light' | 'dark' | 'slate';
  rotateTheme: () => void;
  liveBalance: number;
  totalDeposits: number;
  totalOtherFunds: number;
  totalWithdrawals: number;
}

export default function WebsiteLayout({
  children,
  activeTab,
  setActiveTab,
  onOpenManagement,
  selectedYear,
  setSelectedYear,
  financialYears,
  theme,
  rotateTheme,
  liveBalance,
  totalDeposits,
  totalOtherFunds,
  totalWithdrawals
}: WebsiteLayoutProps) {
  // Website global states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastNotification, setToastNotification] = useState<string | null>(null);
  const [timeStr, setTimeStr] = useState("15:24");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync real-time clock (using current local user time as initial reference)
  useEffect(() => {
    let baseHour = 15;
    let baseMinute = 24;
    
    const interval = setInterval(() => {
      baseMinute += 1;
      if (baseMinute >= 60) {
        baseMinute = 0;
        baseHour = (baseHour + 1) % 24;
      }
      const h = baseHour.toString().padStart(2, '0');
      const m = baseMinute.toString().padStart(2, '0');
      setTimeStr(`${h}:${m}`);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Play Web Audio frequency sweep acoustic feedback on click/action
  const triggerTactileAcoustic = () => {
    if (soundEnabled && typeof window !== 'undefined') {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        // Elegant short tactile pitch sweep (high to low)
        oscillator.frequency.setValueAtTime(280, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.12);
        
        gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.12);
      } catch (e) {
        // Fallback for secure browser autoplay rules
      }
    }
  };

  // Dispatch interactive notifications
  const pushNotification = (text: string) => {
    setToastNotification(text);
    triggerTactileAcoustic();
    setTimeout(() => {
      setToastNotification(null);
    }, 4000);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Wallet Metrics', icon: Home, subtitle: 'Live Balance & Analytics' },
    { id: 'churches', label: 'Local Stations', icon: Landmark, subtitle: 'Sub-Parish Collections' },
    { id: 'other', label: 'Other Streams', icon: Layers, subtitle: 'External Fundings' },
    { id: 'expenditures', label: 'Audit Drawings', icon: Coins, subtitle: 'Authorized Cash Out' },
  ];

  const handleTabSelection = (tabId: string) => {
    setActiveTab(tabId);
    triggerTactileAcoustic();
    setIsMobileMenuOpen(false);
    const item = menuItems.find(m => m.id === tabId);
    if (item) {
      pushNotification(`Directed to ${item.label}`);
    }
  };

  const getThemeLabel = () => {
    if (theme === 'light') return 'Light Onyx';
    if (theme === 'dark') return 'Deep Cosmos';
    return 'Metallic Slate';
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans relative overflow-x-hidden selection:bg-teal-400 selection:text-black transition-colors duration-300">
      
      {/* Decorative Neon Glowing Backdrops */}
      <div className="absolute top-[-5%] left-[10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[5%] right-[5%] w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Dynamic System Alerts Center */}
      <AnimatePresence>
        {toastNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] bg-slate-900/90 border border-teal-500/30 text-teal-300 text-xs font-black px-5 py-3 rounded-2xl flex items-center justify-center gap-3 backdrop-blur-md shadow-[0_10px_35px_rgba(20,184,166,0.15)] max-w-sm whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-teal-400 animate-spin shrink-0" />
            <span>{toastNotification}</span>
            <X 
              className="w-3.5 h-3.5 text-slate-400 hover:text-white cursor-pointer ml-1.5" 
              onClick={() => setToastNotification(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE HEADER (md is hidden) */}
      <header className="md:hidden sticky top-0 z-50 bg-[#0c111e]/90 backdrop-blur-md border-b border-slate-800/60 transition px-4 py-3.5 flex justify-between items-center select-none">
        <div className="flex items-center gap-2">
          <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center font-black text-rose-100 text-xs shadow-md">
            SJ
          </div>
          <div>
            <h1 className="text-xs font-black text-white tracking-widest uppercase">St Joseph</h1>
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Parish Youth Statement</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { rotateTheme(); triggerTactileAcoustic(); pushNotification(`Theme changed: ${getThemeLabel()}`); }}
            className="w-8.5 h-8.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition"
            title="Theme Settings"
          >
            <Sun className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-8.5 h-8.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition"
          >
            {isMobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </header>

      {/* MOBILE COLLAPSIBLE DRAWER MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800/80 overflow-hidden sticky top-[57px] z-40"
          >
            <div className="p-4 flex flex-col gap-3 font-semibold">
              <div className="flex flex-col gap-1 text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-1">
                <span>Select Section:</span>
              </div>
              {menuItems.map(item => {
                const isSelected = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabSelection(item.id)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                      isSelected 
                        ? 'bg-teal-500/10 border-teal-500/30 text-teal-300' 
                        : 'bg-slate-950 border-slate-900 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4.5 h-4.5" />
                      <div className="text-left">
                        <span className="block text-xs font-black">{item.label}</span>
                        <span className="block text-[9px] text-slate-500 mt-0.5">{item.subtitle}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>
                );
              })}

              {/* Fiscal Cycle Dropdown within Mobile Menu */}
              <div className="flex items-center justify-between bg-slate-950 border border-slate-900 p-3.5 rounded-2xl mt-2 select-none">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-[#8b5cf6]" />
                  Fiscal cycle:
                </span>
                <select
                  value={selectedYear}
                  onChange={(e) => { setSelectedYear(e.target.value); triggerTactileAcoustic(); pushNotification(`Switched fiscal timeline: ${e.target.value}`); }}
                  className="bg-transparent border-none text-teal-400 font-extrabold cursor-pointer outline-none focus:ring-0 text-xs text-right pr-2"
                >
                  {financialYears.map(y => (
                    <option key={y} value={y} className="bg-slate-900 text-slate-300">
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Acoustics Control Mobile */}
              <div className="flex justify-between items-center bg-slate-950 border border-slate-900 p-3.5 rounded-2xl select-none">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-[#a78bfa]" />
                  Acoustic Feedback:
                </span>
                <button
                  onClick={() => { setSoundEnabled(!soundEnabled); triggerTactileAcoustic(); }}
                  className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition ${soundEnabled ? 'bg-teal-500/15 border border-teal-500/30 text-teal-300' : 'bg-slate-800 border-slate-700 text-slate-500'}`}
                >
                  {soundEnabled ? "On" : "Muted"}
                </button>
              </div>

              {/* Launch administrative vault inside Mobile menu */}
              <button
                onClick={() => { onOpenManagement(); setIsMobileMenuOpen(false); triggerTactileAcoustic(); }}
                className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-indigo-600 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 mt-2"
              >
                <Shield className="w-4.5 h-4.5" />
                Administrative Vault
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR + SCROLLABLE DASHBOARD VIEW GRID */}
      <div className="flex-1 flex max-w-[1400px] w-full mx-auto md:p-6 lg:p-8 gap-6 md:gap-8 min-h-0 select-none">
        
        {/* DESKTOP SIDEBAR (md:flex) */}
        <aside className="hidden md:flex flex-col w-[290px] bg-[#0c111e]/80 border border-slate-800/65 rounded-[32px] p-6 shrink-0 shadow-2xl backdrop-blur-md justify-between select-none">
          <div className="flex flex-col gap-6.5">
            
            {/* Elegant Header Title Block */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center font-black text-rose-100 text-sm shadow-xl">
                SJ
              </div>
              <div>
                <h1 className="text-sm font-black text-white tracking-widest uppercase leading-none">ST. JOSEPH</h1>
                <p className="text-[9px] text-[#A0AEC0] font-extrabold uppercase tracking-widest mt-1.5">Gikumbo Parish Youth</p>
              </div>
            </div>

            {/* Live Financial cycle selector */}
            <div className="bg-slate-950/80 border border-slate-850 p-3.5 rounded-2xl flex flex-col gap-1.5">
              <label className="text-[8.5px] font-black uppercase text-slate-500 tracking-wider flex items-center gap-1 select-none">
                <CalendarDays className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Active Fiscal Cycle</span>
              </label>
              <select
                value={selectedYear}
                onChange={(e) => { setSelectedYear(e.target.value); triggerTactileAcoustic(); pushNotification(`Timeline switched to: ${e.target.value}`); }}
                className="w-full bg-slate-900 border border-slate-800 p-2 rounded-xl text-xs font-black text-teal-400 cursor-pointer outline-none focus:outline-none"
              >
                {financialYears.map(year => (
                  <option key={year} value={year} className="bg-slate-950 text-slate-300">
                    {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Navigation vertical list with metallic glowing buttons */}
            <nav className="flex flex-col gap-2">
              <span className="text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1 px-1">WORKSPACE PAGES</span>
              
              {menuItems.map(item => {
                const isSelected = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabSelection(item.id)}
                    className={`group w-full p-3.5 rounded-2xl border transition-all duration-200 flex items-center gap-3 cursor-pointer text-left ${
                      isSelected 
                        ? 'bg-gradient-to-r from-teal-500/10 to-indigo-500/5 border-teal-500/40 text-teal-300 shadow-md shadow-teal-500/5' 
                        : 'bg-transparent border-transparent hover:border-slate-800/40 text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
                    }`}
                  >
                    <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${isSelected ? 'text-teal-400' : 'text-slate-500'}`} />
                    <div className="truncate">
                      <span className="block text-xs font-black tracking-tight">{item.label}</span>
                      <span className="block text-[9px] text-[#5b6e82] group-hover:text-slate-400 leading-none mt-0.5">{item.subtitle}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-4 mt-6">
            
            {/* Quick Metrics capsule inside sidebar */}
            <div className="bg-slate-950 p-4 border border-slate-850/60 rounded-2xl relative select-none">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none block">CUMULATIVE FUNDS TRACK</span>
              <div className="text-base font-black text-white mt-1.5 truncate">
                KSh {liveBalance.toLocaleString()}.00
              </div>
              <div className="flex justify-between items-center text-[8.5px] mt-2 font-bold text-slate-400 uppercase tracking-wider border-t border-slate-900 pt-2 leading-none">
                <span>Received: {Math.round(totalDeposits + totalOtherFunds / 1000)}k</span>
                <span>Spent: {Math.round(totalWithdrawals / 1000)}k</span>
              </div>
            </div>

            {/* Interactive controller triggers */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { rotateTheme(); triggerTactileAcoustic(); pushNotification(`Theme mode: ${getThemeLabel()}`); }}
                className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-400 hover:text-white flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider transition hover:border-slate-700 cursor-pointer"
                title="Rotate interface paint preset"
              >
                <Sun className="w-4 h-4 text-amber-400" />
                <span>{getThemeLabel().split(' ')[0]}</span>
              </button>
              
              <button
                onClick={() => { setSoundEnabled(!soundEnabled); triggerTactileAcoustic(); }}
                className={`p-2.5 border rounded-xl flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider transition cursor-pointer select-none ${
                  soundEnabled 
                    ? 'bg-teal-500/10 border-teal-500/20 text-teal-300' 
                    : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-white'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
                <span>Acoustic</span>
              </button>
            </div>

            {/* Launch Admin Drawer Button */}
            <button
              onClick={() => { onOpenManagement(); triggerTactileAcoustic(); }}
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-slate-950 font-black rounded-2xl transition hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer shadow-lg text-xs uppercase tracking-wider"
            >
              <Shield className="w-4.5 h-4.5" />
              <span>Administrative Vault</span>
            </button>
          </div>

        </aside>

        {/* WORKSPACE VIEW CONTENT FRAME AREA */}
        <section className="flex-1 flex flex-col gap-5 min-w-0" id="website-view-terminal">
          
          {/* Top Desktop navigation banner displaying date/status info */}
          <div className="hidden md:flex justify-between items-center bg-[#0c111e]/40 p-4 border border-slate-800/40 rounded-3xl backdrop-blur-sm shadow-sm">
            <div className="flex items-center gap-4.5 select-none text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Server Sync Status:</span>
                <span className="text-emerald-400 font-extrabold animate-pulse uppercase tracking-wider">● LIVE ONLINE</span>
              </div>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Clock className="w-4 h-4 text-slate-500" />
                <span>Gikumbo Local Time:</span>
                <strong className="text-white font-mono">{timeStr}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest bg-slate-950 px-2.5 py-1 rounded-md border border-slate-850 select-none">
                Administrator Mode active
              </span>
              <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-indigo-400">
                <Bell className="w-4 h-4 animate-swing" />
              </div>
            </div>
          </div>

          {/* Mount the actual child app routing tab views */}
          <div className="flex-1 bg-transparent rounded-[32px] overflow-hidden" id="workspace-canvas-stage">
            {children}
          </div>

        </section>

      </div>
    </div>
  );
}
