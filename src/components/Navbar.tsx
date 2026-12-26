import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Sliders, Shield, Home, Eye, Layout, DollarSign } from 'lucide-react';
import { ThemeType, FontSizeScale } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenManagement: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenManagement }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load from local storage or set default config
  const [theme, setTheme] = useState<ThemeType>(() => {
    return (localStorage.getItem('parish-ui-theme') as ThemeType) || 'dark';
  });
  const [size, setSize] = useState<FontSizeScale>(() => {
    return (localStorage.getItem('parish-ui-size') as FontSizeScale) || 'normal';
  });

  // Apply visual configurations to DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('parish-ui-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-size', size);
    localStorage.setItem('parish-ui-size', size);
  }, [size]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: Home },
    { id: 'churches', label: 'Churches List', icon: Landmark },
    { id: 'other', label: 'Other Sources', icon: Layout },
    { id: 'expenditures', label: 'Expenditures Ledger', icon: DollarSign },
  ];

  return (
    <header className="relative flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[var(--border-color)] pb-6 mb-8 gap-4 id-header">
      {/* Brand & Logo block */}
      <div 
        onClick={() => setActiveTab('dashboard')} 
        className="cursor-pointer group select-none flex flex-col"
        id="navbar-brand-container"
      >
        <h1 
          className="text-[var(--text-h1)] font-extrabold tracking-tight text-[var(--primary)] transition-colors h1-brand-title"
          id="navbar-brand-title"
        >
          St Joseph Gikumbo Catholic Church Youths
        </h1>
        <p className="text-[var(--text-body)] text-[var(--text-muted)] font-normal mt-1 flex items-center gap-1.5 label-brand-sub">
          <Eye className="w-4 h-4 text-[var(--accent-balance)]" /> Live accounting statement & contribution matrix
        </p>
      </div>

      {/* Actions and Hamburger Trigger */}
      <div className="flex items-center gap-4 self-end md:self-auto" id="navbar-actions-container">
        {/* Toggle Settings Panel button */}
        <button
          onClick={() => {
            setIsSettingsOpen(!isSettingsOpen);
            setIsMenuOpen(false);
          }}
          className={`flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] rounded-[var(--radius-sm)] text-[var(--text-main)] transition-colors hover:bg-[var(--card-bg)] hover:border-[var(--primary)] btn-toggle-settings`}
          id="btn-settings-toggle"
          title="Theme settings"
        >
          <Sliders className="w-5 h-5" />
        </button>

        {/* Hamburger Drawer Action Button */}
        <button
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            setIsSettingsOpen(false);
          }}
          aria-label="Toggle navigation drawer"
          className="relative flex flex-col items-center justify-center w-11 h-11 border border-[var(--border-dark)] rounded-[var(--radius-sm)] text-[var(--text-main)] hover:bg-[var(--card-bg)] hover:border-[var(--primary)] transition-all hamburger-btn"
          id="btn-menu-toggle"
        >
          <div className="flex flex-col gap-1.5 justify-center items-center">
            <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Settings Custom Dropdown Panel Row */}
      {isSettingsOpen && (
        <div 
          className="absolute right-0 top-20 w-72 p-5 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] z-50 flex flex-col gap-4 animate-fade-in dropdown-settings-panel"
          id="dropdown-settings-panel"
        >
          <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-2">
            <span className="font-semibold text-xs uppercase tracking-wider text-[var(--text-muted)]">Visual Preferences</span>
            <button 
              onClick={() => setIsSettingsOpen(false)} 
              className="text-[var(--text-muted)] hover:text-[var(--primary)] text-sm px-1.5 pb-0.5 border border-transparent rounded hover:border-[var(--border-color)]"
            >
              Close
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[var(--text-small)] font-bold uppercase tracking-wider text-[var(--text-muted)]">Theme Mode</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as ThemeType)}
                className="w-full p-2 bg-[var(--bg-color)] border border-[var(--border-dark)] rounded-[var(--radius-sm)] text-[var(--primary)] text-sm focus:outline-none font-medium select-theme"
                id="select-theme-picker"
              >
                <option value="light">Enterprise Light ☀️</option>
                <option value="dark">Deep Velvet Dark 🌌</option>
                <option value="slate">Slate Metallic ⛰️</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[var(--text-small)] font-bold uppercase tracking-wider text-[var(--text-muted)]">Layout Scaling</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as FontSizeScale)}
                className="w-full p-2 bg-[var(--bg-color)] border border-[var(--border-dark)] rounded-[var(--radius-sm)] text-[var(--primary)] text-sm focus:outline-none font-medium select-fontsize"
                id="select-fontsize-picker"
              >
                <option value="small">Compact</option>
                <option value="normal">Standard Font</option>
                <option value="large">Magnified</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Drawer Menu Panel */}
      {isMenuOpen && (
        <nav 
          className="absolute right-0 top-20 w-64 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] z-[99] p-3 flex flex-col gap-1 font-medium transition-all animate-fade-in nav-drawer"
          id="navigation-dropdown-drawer"
        >
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 text-[var(--text-body)] rounded-[var(--radius-sm)] cursor-pointer text-left transition-colors font-medium ${
                  isActive 
                    ? 'bg-[var(--sub-box-bg)] text-[var(--accent-balance)] font-bold border-l-2 border-[var(--accent-balance)]' 
                    : 'text-[var(--text-main)] hover:bg-[var(--sub-box-bg)] hover:text-[var(--primary)]'
                } btn-nav-tab`}
                id={`btn-nav-tab-${item.id}`}
              >
                <IconComponent className={`w-5 h-5 ${isActive ? 'text-[var(--accent-balance)]' : 'text-[var(--text-muted)]'}`} />
                {item.label}
              </button>
            );
          })}
          
          <button
            onClick={() => {
              onOpenManagement();
              setIsMenuOpen(false);
            }}
            className="flex items-center gap-3 w-full px-4 py-3 mt-2 border-t border-[var(--border-color)] text-[var(--text-body)] text-left font-bold text-[var(--accent-balance)] hover:bg-[var(--sub-box-bg)] transition-colors btn-management-drawer"
            id="btn-nav-management-center"
          >
            <Shield className="w-5 h-5 text-[var(--accent-balance)]" />
            Management Center
          </button>
        </nav>
      )}
    </header>
  );
}
