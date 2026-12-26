import React, { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  addDoc, 
  deleteDoc, 
  setDoc, 
  writeBatch 
} from 'firebase/firestore';
import { db } from './firebase';
import { Church, Deposit, OtherSource, Withdrawal, ThemeType, FontSizeScale } from './types';

import WebsiteLayout from './components/WebsiteLayout';
import Dashboard from './components/Dashboard';
import Churches from './components/Churches';
import OtherSources from './components/OtherSources';
import Expenditures from './components/Expenditures';
import ManagementCenter from './components/ManagementCenter';
import HelpHub from './components/HelpHub';

import { 
  Home, 
  Landmark, 
  Layers, 
  Coins, 
  ShieldAlert, 
  Plus, 
  X, 
  Sliders, 
  HelpCircle, 
  Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Animated fluid Android style splash loader
function SiteLoader() {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#0b0f19] z-[99999] flex flex-col justify-center items-center select-none" id="splash-loader">
      <div className="relative flex items-center justify-center">
        <div className="w-14 h-14 border-2 border-slate-800 border-t-teal-400 rounded-full animate-spin" />
        <Landmark className="w-5 h-5 text-teal-400 absolute animate-pulse" />
      </div>
      <div className="mt-5 text-xs font-bold text-slate-200 tracking-widest animate-pulse uppercase">
        Establishing Secure Ledger Connection...
      </div>
      <div className="mt-1 text-[10px] text-slate-500 font-mono">
        Firestore Node Sync • Saint Joseph Gikumbo
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isManagementOpen, setIsManagementOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Raw states loaded from Firebase
  const [churches, setChurches] = useState<Church[]>([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [otherSources, setOtherSources] = useState<OtherSource[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [financialYears, setFinancialYears] = useState<string[]>([]);
  const [assistantPassword, setAssistantPassword] = useState('');

  // Selected year option
  const [selectedYear, setSelectedYear] = useState(() => {
    return localStorage.getItem('parish-active-fiscal-year') || 'FY 2025/2026';
  });

  // UI customized theme parameters
  const [theme, setTheme] = useState<ThemeType>(() => {
    return (localStorage.getItem('parish-ui-theme') as ThemeType) || 'dark';
  });
  
  // Floating quick action FAB menu open state
  const [isFabOpen, setIsFabOpen] = useState(false);

  // Track Firebase loading progress counts
  const [loadedCounts, setLoadedCounts] = useState({
    churches: false,
    deposits: false,
    other: false,
    withdrawals: false,
    years: false,
    security: false
  });

  // Turn off Loader when all data is fetched
  useEffect(() => {
    const allDone = Object.values(loadedCounts).every(val => val === true);
    if (allDone) {
      const t = setTimeout(() => setIsLoading(false), 800);
      return () => clearTimeout(t);
    }
  }, [loadedCounts]);

  // Handle local persistence of selected year
  useEffect(() => {
    localStorage.setItem('parish-active-fiscal-year', selectedYear);
  }, [selectedYear]);

  // Handle dynamic style sheet themes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('parish-ui-theme', theme);
  }, [theme]);

  // Real-time subscriptions
  useEffect(() => {
    // 1. Subscribe to local_churches
    const unsubChurches = onSnapshot(collection(db, "local_churches"), (snapshot) => {
      const list: Church[] = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        list.push({
          id: docSnap.id,
          church_name: data.church_name || '',
          target_amount: data.target_amount || 0
        });
      });
      // Sort in alphabetical order
      list.sort((a, b) => a.church_name.localeCompare(b.church_name));
      setChurches(list);
      setLoadedCounts(prev => ({ ...prev, churches: true }));
    }, (err) => {
      console.error("Error reading churches: ", err);
      setLoadedCounts(prev => ({ ...prev, churches: true }));
    });

    // 2. Subscribe to youth_deposits
    const unsubDeposits = onSnapshot(collection(db, "youth_deposits"), (snapshot) => {
      const list: Deposit[] = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        if (data.verified_by === "System Init") return;
        list.push({
          id: docSnap.id,
          church_id: data.church_id || '',
          church_name: data.church_name || '',
          amount_paid: data.amount_paid || 0,
          date_paid: data.date_paid || '',
          verified_by: data.verified_by || '',
          financial_year: data.financial_year || 'FY 2025/2026'
        });
      });
      setDeposits(list);
      setLoadedCounts(prev => ({ ...prev, deposits: true }));
    }, (err) => {
      console.error("Error reading deposits: ", err);
      setLoadedCounts(prev => ({ ...prev, deposits: true }));
    });

    // 3. Subscribe to other_sources_funds
    const qOther = query(collection(db, "other_sources_funds"), orderBy("date_received", "desc"));
    const unsubOther = onSnapshot(qOther, (snapshot) => {
      const list: OtherSource[] = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        list.push({
          id: docSnap.id,
          source_name: data.source_name || '',
          amount: data.amount || 0,
          date_received: data.date_received || '',
          financial_year: data.financial_year || 'FY 2025/2026'
        });
      });
      setOtherSources(list);
      setLoadedCounts(prev => ({ ...prev, other: true }));
    }, (err) => {
      console.error("Error reading other sources: ", err);
      setLoadedCounts(prev => ({ ...prev, other: true }));
    });

    // 4. Subscribe to youth_withdrawals
    const qWithdrawal = query(collection(db, "youth_withdrawals"), orderBy("date_spent", "desc"));
    const unsubWithdrawals = onSnapshot(qWithdrawal, (snapshot) => {
      const list: Withdrawal[] = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        if (data.purpose === "System Init") return;
        list.push({
          id: docSnap.id,
          amount: data.amount || 0,
          purpose: data.purpose || '',
          approved_by: data.approved_by || '',
          date_spent: data.date_spent || '',
          financial_year: data.financial_year || 'FY 2025/2026'
        });
      });
      setWithdrawals(list);
      setLoadedCounts(prev => ({ ...prev, withdrawals: true }));
    }, (err) => {
      console.error("Error reading withdrawals: ", err);
      setLoadedCounts(prev => ({ ...prev, withdrawals: true }));
    });

    // 5. Subscribe to financial_years options
    const unsubYears = onSnapshot(collection(db, "financial_years"), (snapshot) => {
      const list: string[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.id);
      });
      if (!list.includes("FY 2025/2026")) {
        list.unshift("FY 2025/2026");
      }
      list.sort().reverse();
      setFinancialYears(list);
      setLoadedCounts(prev => ({ ...prev, years: true }));

      if (list.length > 0 && !list.includes(selectedYear)) {
        setSelectedYear(list[0]);
      }
    }, (err) => {
      console.error("Error reading financial years: ", err);
      setLoadedCounts(prev => ({ ...prev, years: true }));
    });

    // 6. Security matrix credentials hook
    const unsubSecurity = onSnapshot(doc(db, "system_configurations", "security_matrix"), (snapshot) => {
      if (snapshot.exists()) {
        setAssistantPassword(snapshot.data().assistant_password || '');
      }
      setLoadedCounts(prev => ({ ...prev, security: true }));
    }, (err) => {
      console.error("Error reading security matrix: ", err);
      setLoadedCounts(prev => ({ ...prev, security: true }));
    });

    return () => {
      unsubChurches();
      unsubDeposits();
      unsubOther();
      unsubWithdrawals();
      unsubYears();
      unsubSecurity();
    };
  }, []);

  // Filter lists based on chosen Active Financial Year
  const depositsFiltered = deposits.filter(d => d.financial_year === selectedYear);
  const otherSourcesFiltered = otherSources.filter(o => o.financial_year === selectedYear);
  const withdrawalsFiltered = withdrawals.filter(w => w.financial_year === selectedYear);

  // Compute calculated metrics
  const totalDeposits = depositsFiltered.reduce((sum, item) => sum + item.amount_paid, 0);
  const totalOtherFunds = otherSourcesFiltered.reduce((sum, item) => sum + item.amount, 0);
  const totalWithdrawals = withdrawalsFiltered.reduce((sum, item) => sum + item.amount, 0);
  const liveBalance = (totalDeposits + totalOtherFunds) - totalWithdrawals;

  // Build Map linking Church Id towards cumulative deposited cash
  const depositsMap: { [churchId: string]: number } = {};
  churches.forEach(church => {
    depositsMap[church.id] = 0;
  });
  depositsFiltered.forEach(dep => {
    if (depositsMap[dep.church_id] !== undefined) {
      depositsMap[dep.church_id] += dep.amount_paid;
    }
  });

  const isArchive = financialYears.length > 0 && selectedYear !== financialYears[0];

  // Database atomic triggers
  const handleAddDeposit = async (churchId: string, amount: number, date: string, verifiedBy: string) => {
    const churchObj = churches.find(c => c.id === churchId);
    if (!churchObj) return;

    await addDoc(collection(db, "youth_deposits"), {
      church_id: churchId,
      church_name: churchObj.church_name,
      amount_paid: amount,
      date_paid: date,
      verified_by: verifiedBy,
      financial_year: selectedYear
    });
  };

  const handleAddOtherSource = async (sourceName: string, amount: number, date: string) => {
    await addDoc(collection(db, "other_sources_funds"), {
      source_name: sourceName,
      amount: amount,
      date_received: date,
      financial_year: selectedYear
    });
  };

  const handleAddWithdrawal = async (amount: number, date: string, purpose: string, approvedBy: string) => {
    await addDoc(collection(db, "youth_withdrawals"), {
      amount: amount,
      purpose: purpose,
      approved_by: approvedBy,
      date_spent: date,
      financial_year: selectedYear
    });
  };

  const handleUpdateAssistantPassword = async (newVal: string) => {
    await setDoc(doc(db, "system_configurations", "security_matrix"), {
      assistant_password: newVal
    }, { merge: true });
  };

  const handleAddFinancialYear = async (year: string) => {
    await setDoc(doc(db, "financial_years", year), {
      created_at: new Date().toISOString()
    });
    setSelectedYear(year);
  };

  const handlePurgeFinancialYear = async (verifiedMaster: boolean) => {
    if (!verifiedMaster) return;

    setIsLoading(true);
    try {
      const batch = writeBatch(db);

      // Find all target records matching the selected year to delete in batch
      const targetsDeposits = deposits.filter(d => d.financial_year === selectedYear);
      const targetsOthers = otherSources.filter(o => o.financial_year === selectedYear);
      const targetsWithdrawals = withdrawals.filter(w => w.financial_year === selectedYear);

      targetsDeposits.forEach(d => {
        batch.delete(doc(db, "youth_deposits", d.id));
      });
      targetsOthers.forEach(o => {
        batch.delete(doc(db, "other_sources_funds", o.id));
      });
      targetsWithdrawals.forEach(w => {
        batch.delete(doc(db, "youth_withdrawals", w.id));
      });

      // Avoid deleting base year node
      if (selectedYear !== "FY 2025/2026") {
        batch.delete(doc(db, "financial_years", selectedYear));
      }

      await batch.commit();

      if (financialYears.length > 0) {
        const nextTarget = financialYears.find(y => y !== selectedYear) || "FY 2025/2026";
        setSelectedYear(nextTarget);
      }
    } catch (err) {
      console.error("Purging error: ", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDeposit = async (id: string) => {
    await deleteDoc(doc(db, "youth_deposits", id));
  };

  const handleDeleteOtherSource = async (id: string) => {
    await deleteDoc(doc(db, "other_sources_funds", id));
  };

  const handleDeleteWithdrawal = async (id: string) => {
    await deleteDoc(doc(db, "youth_withdrawals", id));
  };

  // Switch Theme Cycle helper
  const rotateTheme = () => {
    setTheme(prev => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'slate';
      return 'light';
    });
  };

  return (
    <>
      {isLoading && <SiteLoader />}
      
      {/* Edge-to-edge premium responsive Desktop & Mobile Website Layout container wrapper */}
      <WebsiteLayout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenManagement={() => setIsManagementOpen(true)}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        financialYears={financialYears}
        theme={theme}
        rotateTheme={rotateTheme}
        liveBalance={liveBalance}
        totalDeposits={totalDeposits}
        totalOtherFunds={totalOtherFunds}
        totalWithdrawals={totalWithdrawals}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="w-full text-slate-100"
          >
            {activeTab === 'dashboard' && (
              <Dashboard
                totalDeposits={totalDeposits}
                totalOtherFunds={totalOtherFunds}
                totalWithdrawals={totalWithdrawals}
                liveBalance={liveBalance}
                financialYears={financialYears}
                selectedYear={selectedYear}
                setSelectedYear={setSelectedYear}
                isArchive={isArchive}
              />
            )}

            {activeTab === 'churches' && (
              <Churches
                churches={churches}
                depositsMap={depositsMap}
                navigateHome={() => setActiveTab('dashboard')}
                selectedYear={selectedYear}
              />
            )}

            {activeTab === 'other' && (
              <OtherSources
                otherSources={otherSourcesFiltered}
                navigateHome={() => setActiveTab('dashboard')}
                selectedYear={selectedYear}
              />
            )}

            {activeTab === 'expenditures' && (
              <Expenditures
                withdrawals={withdrawalsFiltered}
                navigateHome={() => setActiveTab('dashboard')}
                selectedYear={selectedYear}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </WebsiteLayout>

      {/* SECURE ADMIN CONTROL SLIDE OVER PORTAL */}
      <ManagementCenter
        isOpen={isManagementOpen}
        onClose={() => setIsManagementOpen(false)}
        churches={churches}
        selectedYear={selectedYear}
        assistantPasswordCached={assistantPassword}
        onAddDeposit={handleAddDeposit}
        onAddOtherSource={handleAddOtherSource}
        onAddWithdrawal={handleAddWithdrawal}
        onAddFinancialYear={handleAddFinancialYear}
        onPurgeFinancialYear={handlePurgeFinancialYear}
        onUpdateAssistantPassword={handleUpdateAssistantPassword}
        onDeleteDeposit={handleDeleteDeposit}
        onDeleteOtherSource={handleDeleteOtherSource}
        onDeleteWithdrawal={handleDeleteWithdrawal}
        depositsList={depositsFiltered}
        otherSourcesList={otherSourcesFiltered}
        withdrawalsList={withdrawalsFiltered}
      />

      {/* GLOBAL FLOATING ASSISTANCE HELP HUB CENTER */}
      <HelpHub />

      {/* Static developer footer beneath emulator frame */}
      <div className="text-center text-[10px] text-slate-600 font-medium select-none mt-4 border-t border-slate-900 pt-5 pr-1 tracking-wider leading-none">
        Copyright © 2026 Saint Joseph Gikumbo Youth • Created by <a href="https://www.instagram.com/mr_fabs.1" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-500 hover:text-white transition">Fabian</a>
      </div>
    </>
  );
}
