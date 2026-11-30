import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { Button } from '../ui/Button';
import { Globe, Menu, X, Shield, Wrench, ShoppingBag, LayoutDashboard } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar({ onNavigate, activePage = 'home' }) {
  const { language, toggleLanguage, t, isRTL } = useDirection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'services', label: t('nav.services'), icon: Wrench },
    { id: 'marketplace', label: t('nav.marketplace'), icon: ShoppingBag },
    { id: 'dashboard-customer', label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'how-it-works', label: t('nav.howItWorks') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate && onNavigate('home')}
              className="flex items-center gap-2.5 text-start focus:outline-none group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-qareeb-sm group-hover:bg-brand-navy-light transition-colors">
                <svg className="w-6 h-6 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xl tracking-tight text-brand-navy">
                    {language === 'ar' ? 'قريب' : 'QAREEB'}
                  </span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-brand-blue-light text-brand-blue">
                    {language === 'ar' ? 'مصر' : 'EG'}
                  </span>
                </div>
                <span className="text-[11px] text-brand-text-muted hidden sm:inline">
                  {t('brand.tagline')}
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => onNavigate && onNavigate(link.id)}
                    className={`
                      px-3.5 py-2 rounded-qareeb-md text-supporting font-medium transition-all duration-150 flex items-center gap-1.5
                      ${
                        isActive
                          ? 'bg-brand-blue-light text-brand-blue font-semibold'
                          : 'text-brand-text-secondary hover:text-brand-text-main hover:bg-gray-100/70'
                      }
                    `}
                  >
                    {Icon && <Icon className="w-4 h-4 opacity-75" />}
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Actions: Theme Toggle, Language Toggle & CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark Mode Toggle */}
            <ThemeToggle />

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-qareeb-md border border-brand-border text-supporting font-medium text-brand-text-secondary hover:text-brand-text-main hover:bg-gray-50 transition-colors"
              title={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              <Globe className="w-4 h-4 text-brand-blue" />
              <span className="text-xs font-semibold">{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            {/* Auth Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate && onNavigate('login')}
              >
                {t('nav.login')}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onNavigate && onNavigate('register')}
              >
                {t('nav.register')}
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              className="md:hidden p-2 rounded-qareeb-md text-brand-text-secondary hover:text-brand-text-main hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-brand-border bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate && onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-2.5 px-3 py-2.5 rounded-qareeb-md text-body font-medium text-start transition-colors
                    ${
                      isActive
                        ? 'bg-brand-blue-light text-brand-blue font-semibold'
                        : 'text-brand-text-main hover:bg-gray-50'
                    }
                  `}
                >
                  {Icon && <Icon className="w-4 h-4 text-brand-blue" />}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-brand-border flex flex-col gap-2">
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                onNavigate && onNavigate('login');
                setMobileMenuOpen(false);
              }}
            >
              {t('nav.login')}
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => {
                onNavigate && onNavigate('register');
                setMobileMenuOpen(false);
              }}
            >
              {t('nav.register')}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
