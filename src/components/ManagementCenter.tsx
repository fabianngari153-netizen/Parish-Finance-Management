import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Lock, 
  FileKey2, 
  Trash2, 
  Calendar, 
  User, 
  Landmark, 
  PlusCircle, 
  ShieldAlert, 
  BadgeInfo, 
  Plus, 
  FileSpreadsheet, 
  ChevronRight, 
  Settings2,
  Trash,
  Sliders,
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';
import { Church, Deposit, OtherSource, Withdrawal } from '../types';

interface ManagementCenterProps {
  isOpen: boolean;
  onClose: () => void;
  churches: Church[];
  selectedYear: string;
  assistantPasswordCached: string;
  
  onAddDeposit: (churchId: string, amount: number, date: string, verifiedBy: string) => Promise<void>;
  onAddOtherSource: (sourceName: string, amount: number, date: string) => Promise<void>;
  onAddWithdrawal: (amount: number, date: string, purpose: string, approvedBy: string) => Promise<void>;
  
  onAddFinancialYear: (year: string) => Promise<void>;
  onPurgeFinancialYear: (verifiedMaster: boolean) => Promise<void>;
  onUpdateAssistantPassword: (newPas: string) => Promise<void>;
  
  onDeleteDeposit: (id: string) => Promise<void>;
  onDeleteOtherSource: (id: string) => Promise<void>;
  onDeleteWithdrawal: (id: string) => Promise<void>;

  depositsList: Deposit[];
  otherSourcesList: OtherSource[];
  withdrawalsList: Withdrawal[];
}

export default function ManagementCenter({
  isOpen,
  onClose,
  churches,
  selectedYear,
  assistantPasswordCached,
  onAddDeposit,
  onAddOtherSource,
  onAddWithdrawal,
  onAddFinancialYear,
  onPurgeFinancialYear,
  onUpdateAssistantPassword,
  onDeleteDeposit,
  onDeleteOtherSource,
  onDeleteWithdrawal,
  depositsList,
  otherSourcesList,
  withdrawalsList
}: ManagementCenterProps) {
  
  // Auth state
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMasterUser, setIsMasterUser] = useState(false);
  const [authError, setAuthError] = useState('');

  // Active inner Accordion section
  const [activePanel, setActivePanel] = useState<'deposit' | 'other' | 'withdrawal' | 'config' | 'audit' | null>('deposit');
  const [auditSubTab, setAuditSubTab] = useState<'deposits' | 'other' | 'withdrawals'>('deposits');

  // Forms state
  const [depositChurchId, setDepositChurchId] = useState('');
  const [depositAmount, setDepositAmount] = useState('');
  const [depositDate, setDepositDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [depositBy, setDepositBy] = useState('');

  const [otherName, setOtherName] = useState('');
  const [otherAmount, setOtherAmount] = useState('');
  const [otherDate, setOtherDate] = useState(() => new Date().toISOString().split('T')[0]);

  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawDate, setWithdrawDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [withdrawPurpose, setWithdrawPurpose] = useState('');
  const [withdrawBy, setWithdrawBy] = useState('');

  const [newYearInput, setNewYearInput] = useState('');
  const [newAssistantPass, setNewAssistantPass] = useState('');

  const MASTER_ADMIN_PASS = "@Fabian";

  if (!isOpen) return null;

  const handleVerifyAuth = () => {
    const entry = passwordInput.trim();
    setAuthError('');
    if (entry === MASTER_ADMIN_PASS) {
      setIsMasterUser(true);
      setIsAuthenticated(true);
      setNewAssistantPass(assistantPasswordCached || '');
    } else if (assistantPasswordCached && entry === assistantPasswordCached) {
      setIsMasterUser(false);
      setIsAuthenticated(true);
      setNewAssistantPass(assistantPasswordCached || '');
    } else {
      setAuthError('Access Denied: Invalid Password.');
      setPasswordInput('');
    }
  };

  const handleDepositSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositChurchId || !depositAmount || !depositDate || !depositBy) return;
    
    const churchObj = churches.find(c => c.id === depositChurchId);
    if (!churchObj) return;

    try {
      await onAddDeposit(depositChurchId, Number(depositAmount), depositDate, depositBy);
      // Reset
      setDepositChurchId('');
      setDepositAmount('');
      setDepositBy('');
      alert("Collection logged successfully.");
    } catch (err: any) {
      alert("Error adding deposit: " + err.message);
    }
  };

  const handleOtherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otherName || !otherAmount || !otherDate) return;

    try {
      await onAddOtherSource(otherName, Number(otherAmount), otherDate);
      setOtherName('');
      setOtherAmount('');
      alert("Fund stream logged successfully.");
    } catch (err: any) {
      alert("Error logging external source: " + err.message);
    }
  };

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!withdrawAmount || !withdrawDate || !withdrawPurpose || !withdrawBy) return;

    try {
      await onAddWithdrawal(Number(withdrawAmount), withdrawDate, withdrawPurpose, withdrawBy);
      setWithdrawAmount('');
      setWithdrawPurpose('');
      setWithdrawBy('');
      alert("Withdrawal authorized successfully.");
    } catch (err: any) {
      alert("Error adding withdrawal: " + err.message);
    }
  };

  const handleUpdateAssistantKey = async () => {
    if (!newAssistantPass.trim()) {
      alert("Please provide valid assistant password text.");
      return;
    }
    try {
      await onUpdateAssistantPassword(newAssistantPass.trim());
      alert("Assistant passkey updated successfully!");
    } catch (err: any) {
      alert("Error updating password: " + err.message);
    }
  };

  const handleCreateNewYear = async () => {
    const formatted = newYearInput.trim();
    if (!formatted) {
      alert("Please provide a valid fiscal year framework text!");
      return;
    }
    try {
      await onAddFinancialYear(formatted);
      setNewYearInput('');
      alert(`Cycle year ${formatted} initialized!`);
    } catch (err: any) {
      alert("Error adding financial year: " + err.message);
    }
  };

  const handlePurgeSelectedYear = async () => {
    let verifiedMaster = isMasterUser;
    if (!isMasterUser) {
      const challenge = prompt("🛡️ Master Authorization Required. Please enter the main admin password to continue:");
      if (challenge !== MASTER_ADMIN_PASS) {
        alert("Purge Denied: Invalid Master Password.");
        return;
      }
      verifiedMaster = true;
    }

    const confirmText = prompt(`🚨 ADMINISTRATIVE PURGE WARNING!\nThis will permanently delete ALL data mapped to "${selectedYear}".\n\nType "DELETE" to execute:`);
    if (confirmText !== "DELETE") {
      alert("Operation aborted.");
      return;
    }

    try {
      await onPurgeFinancialYear(verifiedMaster);
      alert("Fiscal cycle successfully purged.");
      handleClose();
    } catch (err: any) {
      alert("Purge operation failed: " + err.message);
    }
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setIsMasterUser(false);
    setPasswordInput('');
    setAuthError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-slate-950/80 backdrop-blur-sm flex justify-center items-end sm:items-center z-[1000] p-0 sm:p-4 select-none overflow-hidden animate-fade-in">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className={`bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl relative w-full ${
          isAuthenticated ? 'max-w-xl h-[85vh] sm:h-[750px]' : 'max-w-md h-auto'
        } overflow-hidden flex flex-col`}
        id="modal-management-container"
      >
        {/* Slide handle indicators on mobile */}
        <div className="w-12 h-1 bg-slate-800 rounded-full mx-auto mt-3 shrink-0 sm:hidden" />

        {/* Header toolbar */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-slate-800/60 shrink-0">
          <div>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block leading-none">Administrative Section</span>
            <span className="text-sm font-black text-white mt-1 block">Management Vault</span>
          </div>
          
          <button 
            onClick={handleClose}
            className="bg-slate-950 border border-slate-850 text-slate-400 hover:text-white text-xs w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            id="btn-modal-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lock Screen authentication portal */}
        {!isAuthenticated ? (
          <div className="flex flex-col items-center text-center p-6 sm:p-8" id="auth-lock-panel">
            <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mb-4 shrink-0">
              <Lock className="w-5 h-5 animate-pulse" />
            </div>
            
            <h2 className="text-base font-black text-white tracking-tight">
              Treasurer Authentication
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed mb-6">
              Enter secure passkey authorization to log church receipts or authorize withdrawals.
            </p>

            <div className="w-full text-left flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider" htmlFor="passkey-input">
                  Admin Passkey
                </label>
                <input
                  type="password"
                  id="passkey-input"
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleVerifyAuth()}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-sm font-black tracking-[0.25em] text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>

              {authError && (
                <div className="text-[10px] font-extrabold text-rose-400 flex items-center gap-1 bg-rose-500/5 p-2 border border-rose-500/15 rounded-lg">
                  <BadgeInfo className="w-3.5 h-3.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                onClick={handleVerifyAuth}
                className="w-full py-3 bg-teal-500 text-slate-950 rounded-xl font-bold hover:bg-teal-400 transition-colors text-xs uppercase tracking-wider cursor-pointer shadow-md mt-2"
              >
                Authenticate Shield
              </button>
            </div>
          </div>
        ) : (
          /* WORKSPACE PORTAL LAYOUT */
          <div className="flex-1 overflow-y-auto flex flex-col relative scrollbar p-4 gap-4">
            
            {/* Status notice */}
            <div className="bg-slate-955 border border-slate-850 p-3 rounded-2xl flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <div className="text-[10px] font-bold text-slate-400">
                Authorized level: <span className="text-teal-400">{isMasterUser ? "⭐ MASTER ADMIN" : "🛡️ ASSISTANT"}</span>
              </div>
            </div>

            {/* EXPANDABLE INTERACTIVE MATERIAL PANELS */}
            <div className="flex flex-col gap-2.5">
              
              {/* Panel A: Logging church collection */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setActivePanel(activePanel === 'deposit' ? null : 'deposit')}
                  className="w-full px-4 py-3.5 flex justify-between items-center font-bold text-xs text-[#cbd5e1] hover:bg-slate-950/60 cursor-pointer"
                >
                  <span className="flex items-center gap-2 uppercase tracking-wide">
                    <PlusCircle className="w-4.5 h-4.5 text-emerald-400" />
                    Log Church Deposit
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transform transition-transform duration-200 ${activePanel === 'deposit' ? 'rotate-95 text-emerald-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activePanel === 'deposit' && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t border-slate-850 px-4 py-4"
                    >
                      <form onSubmit={handleDepositSubmit} className="flex flex-col gap-3 font-semibold text-xs">
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Church Station</label>
                          <select
                            value={depositChurchId}
                            onChange={(e) => setDepositChurchId(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs focus:ring-0 focus:outline-none focus:border-teal-500/50"
                          >
                            <option value="" className="text-slate-500">-- Select Station --</option>
                            {churches.map(c => (
                              <option key={c.id} value={c.id} className="text-slate-200">{c.church_name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Deposited (KSh)</label>
                          <input
                            type="number"
                            placeholder="e.g. 5000"
                            min="1"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs focus:ring-0"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Verification Date</label>
                          <input
                            type="date"
                            value={depositDate}
                            onChange={(e) => setDepositDate(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Treasurer (Verified By)</label>
                          <input
                            type="text"
                            placeholder="Treasurer Name"
                            value={depositBy}
                            onChange={(e) => setDepositBy(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl cursor-pointer shadow-md mt-2 transition text-[10px] uppercase tracking-wider"
                        >
                          Commit Deposit Statement
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Panel B: Logging Other stream fund sources */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setActivePanel(activePanel === 'other' ? null : 'other')}
                  className="w-full px-4 py-3.5 flex justify-between items-center font-bold text-xs text-[#cbd5e1] hover:bg-slate-950/60 cursor-pointer"
                >
                  <span className="flex items-center gap-2 uppercase tracking-wide">
                    <PlusCircle className="w-4.5 h-4.5 text-purple-400" />
                    Log Fundraising Stream
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transform transition-transform duration-200 ${activePanel === 'other' ? 'rotate-95 text-purple-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activePanel === 'other' && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t border-slate-850 px-4 py-4"
                    >
                      <form onSubmit={handleOtherSubmit} className="flex flex-col gap-3 font-semibold text-xs animate-fade-in">
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Source description</label>
                          <input
                            type="text"
                            placeholder="e.g. Car Wash, Harambee"
                            value={otherName}
                            onChange={(e) => setOtherName(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Fund Amount (KSh)</label>
                          <input
                            type="number"
                            placeholder="e.g. 15000"
                            min="1"
                            value={otherAmount}
                            onChange={(e) => setOtherAmount(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Date Received</label>
                          <input
                            type="date"
                            value={otherDate}
                            onChange={(e) => setOtherDate(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-purple-500 hover:bg-purple-400 text-white font-black rounded-xl cursor-pointer shadow-md mt-2 transition text-[10px] uppercase tracking-wider"
                        >
                          Commit Stream Log
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Panel C: Auth withdrawals drawing */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setActivePanel(activePanel === 'withdrawal' ? null : 'withdrawal')}
                  className="w-full px-4 py-3.5 flex justify-between items-center font-bold text-xs text-[#cbd5e1] hover:bg-slate-950/60 cursor-pointer"
                >
                  <span className="flex items-center gap-2 uppercase tracking-wide">
                    <PlusCircle className="w-4.5 h-4.5 text-rose-400" />
                    Authorize Fund drawing
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transform transition-transform duration-200 ${activePanel === 'withdrawal' ? 'rotate-95 text-rose-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activePanel === 'withdrawal' && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t border-slate-850 px-4 py-4"
                    >
                      <form onSubmit={handleWithdrawSubmit} className="flex flex-col gap-3 font-semibold text-xs animate-fade-in">
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Drawing amount (KSh)</label>
                          <input
                            type="number"
                            placeholder="e.g. 5000"
                            min="1"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Date of cash out</label>
                          <input
                            type="date"
                            value={withdrawDate}
                            onChange={(e) => setWithdrawDate(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Purpose Description</label>
                          <input
                            type="text"
                            placeholder="e.g. Buying microphone equipment"
                            value={withdrawPurpose}
                            onChange={(e) => setWithdrawPurpose(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-slate-500 uppercase text-[9px] tracking-wider">Authorized approvals</label>
                          <input
                            type="text"
                            placeholder="e.g. Parish Patron & Chairman"
                            value={withdrawBy}
                            onChange={(e) => setWithdrawBy(e.target.value)}
                            required
                            className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-rose-500 hover:bg-rose-450 text-white font-black rounded-xl cursor-pointer shadow-md mt-2 transition text-[10px] uppercase tracking-wider"
                        >
                          Commit Cash drawing
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Panel D: Settings configurations */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setActivePanel(activePanel === 'config' ? null : 'config')}
                  className="w-full px-4 py-3.5 flex justify-between items-center font-bold text-xs text-[#cbd5e1] hover:bg-slate-950/60 cursor-pointer"
                >
                  <span className="flex items-center gap-2 uppercase tracking-wide">
                    <Sliders className="w-4.5 h-4.5 text-blue-400" />
                    Ledger configurations
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transform transition-transform duration-200 ${activePanel === 'config' ? 'rotate-95 text-blue-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activePanel === 'config' && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t border-slate-850 px-4 py-4 flex flex-col gap-4 text-xs font-semibold"
                    >
                      {/* Assistant Password update */}
                      <div className="border-b border-slate-850/80 pb-4">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider mb-1.5">Assistant Password</label>
                        {isMasterUser ? (
                          <div className="flex flex-col gap-2">
                            <input
                              type="text"
                              placeholder="New assistant key"
                              value={newAssistantPass}
                              onChange={(e) => setNewAssistantPass(e.target.value)}
                              className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                            />
                            <button
                              onClick={handleUpdateAssistantKey}
                              className="w-full py-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 font-extrabold rounded-xl transition cursor-pointer text-[10px] uppercase tracking-wider"
                            >
                              Commit Credential change
                            </button>
                          </div>
                        ) : (
                          <p className="text-[10px] text-rose-400/80 italic flex items-center gap-1.5 leading-relaxed">
                            <BadgeInfo className="w-3.5 h-3.5 shrink-0" />
                            <span>Auxiliary logs cannot rewrite core passkeys.</span>
                          </p>
                        )}
                      </div>

                      {/* Add physical financial cycle year */}
                      <div className="border-b border-slate-850/80 pb-4 flex flex-col gap-2">
                        <label className="block text-[8px] font-black uppercase text-slate-500 tracking-wider">Initialize new cycle</label>
                        <input
                          type="text"
                          placeholder="e.g. FY 2026/2027"
                          value={newYearInput}
                          onChange={(e) => setNewYearInput(e.target.value)}
                          className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs"
                        />
                        <button
                          onClick={handleCreateNewYear}
                          className="w-full py-2 bg-teal-500 text-slate-950 font-extrabold rounded-xl hover:bg-teal-400 transition cursor-pointer text-[10px] uppercase tracking-wider"
                        >
                          Erect cycle track
                        </button>
                      </div>

                      {/* Delete Cycle */}
                      <div className="flex flex-col gap-2">
                        <label className="block text-[8px] font-black uppercase text-rose-400 tracking-wider">Wipe Cycle timeline</label>
                        <p className="text-[10px] text-slate-500 leading-normal">
                          Permanently wipe out timeline <strong>"{selectedYear}"</strong>. All accumulated receipts, drafts acts, and audit lines are erased.
                        </p>
                        <button
                          onClick={handlePurgeSelectedYear}
                          className="w-full py-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors duration-200 font-extrabold rounded-xl text-[10px] uppercase tracking-wider cursor-pointer"
                        >
                          Purge "{selectedYear}"
                        </button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Panel E: AUDIT LOGS FOR QUICK ROLLBACK */}
              <div className="bg-slate-950/40 border border-slate-850 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setActivePanel(activePanel === 'audit' ? null : 'audit')}
                  className="w-full px-4 py-3.5 flex justify-between items-center font-bold text-xs text-[#cbd5e1] hover:bg-slate-950/60 cursor-pointer"
                >
                  <span className="flex items-center gap-2 uppercase tracking-wide">
                    <Trash className="w-4.5 h-4.5 text-slate-400" />
                    Rollback Audit ledger
                  </span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transform transition-transform duration-200 ${activePanel === 'audit' ? 'rotate-95 text-teal-400' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {activePanel === 'audit' && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t border-slate-850"
                    >
                      {/* Sub tab selectors for rollover */}
                      <div className="flex border-b border-slate-850/80 bg-slate-950/40 shrink-0 text-[10px] font-bold uppercase tracking-wider text-center">
                        <button 
                          onClick={() => setAuditSubTab('deposits')} 
                          className={`flex-1 py-3 cursor-pointer ${auditSubTab === 'deposits' ? 'border-b-2 border-emerald-400 text-white bg-slate-900/60' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          Deposits
                        </button>
                        <button 
                          onClick={() => setAuditSubTab('other')} 
                          className={`flex-1 py-3 cursor-pointer ${auditSubTab === 'other' ? 'border-b-2 border-purple-400 text-white bg-slate-900/60' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          Streams
                        </button>
                        <button 
                          onClick={() => setAuditSubTab('withdrawals')} 
                          className={`flex-1 py-3 cursor-pointer ${auditSubTab === 'withdrawals' ? 'border-b-2 border-rose-400 text-white bg-slate-900/60' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          Withdrawn
                        </button>
                      </div>

                      {/* Switch sub-track viewboards */}
                      <div className="p-3 max-h-56 overflow-y-auto scrollbar text-[10px] font-bold font-mono">
                        {auditSubTab === 'deposits' && (
                          <div className="flex flex-col gap-2">
                            {depositsList.length === 0 ? (
                              <div className="text-center py-6 text-slate-500 italic">No deposits logged</div>
                            ) : (
                              depositsList.map(dep => (
                                <div key={dep.id} className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60 leading-none">
                                  <div>
                                    <span className="block text-slate-500 font-mono text-[9px]">{dep.date_paid}</span>
                                    <span className="text-[#e2e8f0] font-bold block mt-1 truncate max-w-[120px]">{dep.church_name}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-emerald-400 font-black font-mono">KSh {dep.amount_paid.toLocaleString()}</span>
                                    <button 
                                      onClick={() => confirm("Annihilate deposit record?") && onDeleteDeposit(dep.id)}
                                      className="w-7 h-7 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0"
                                      title="Wipe record"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}

                        {auditSubTab === 'other' && (
                          <div className="flex flex-col gap-2">
                            {otherSourcesList.length === 0 ? (
                              <div className="text-center py-6 text-slate-500 italic">No streams logged</div>
                            ) : (
                              otherSourcesList.map(item => (
                                <div key={item.id} className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60 leading-none">
                                  <div>
                                    <span className="block text-slate-500 font-mono text-[9px]">{item.date_received}</span>
                                    <span className="text-[#e2e8f0] font-bold block mt-1 truncate max-w-[120px]">{item.source_name}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-purple-400 font-black">KSh {item.amount.toLocaleString()}</span>
                                    <button 
                                      onClick={() => confirm("Annihilate stream record?") && onDeleteOtherSource(item.id)}
                                      className="w-7 h-7 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0"
                                      title="Wipe record"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}

                        {auditSubTab === 'withdrawals' && (
                          <div className="flex flex-col gap-2">
                            {withdrawalsList.length === 0 ? (
                              <div className="text-center py-6 text-slate-500 italic">No expenditures logged</div>
                            ) : (
                              withdrawalsList.map(item => (
                                <div key={item.id} className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60 leading-none">
                                  <div>
                                    <span className="block text-slate-500 font-mono text-[9px]">{item.date_spent}</span>
                                    <span className="text-[#e2e8f0] font-bold block mt-1 truncate max-w-[120px]">{item.purpose}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-rose-400 font-black">- KSh {item.amount.toLocaleString()}</span>
                                    <button 
                                      onClick={() => confirm("Annihilate Drawing ledger trace?") && onDeleteWithdrawal(item.id)}
                                      className="w-7 h-7 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500 text-rose-400 hover:text-white rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0"
                                      title="Wipe record"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
