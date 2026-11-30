import React, { useState, useEffect } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { Button } from '../ui/Button';
import { Globe, Menu, X, Wrench, ShoppingBag, LayoutDashboard, User, LogOut, CheckCircle2 } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { getAuthUser, clearAuthUser } from '../../data/mockData';

export function Navbar({ onNavigate, activePage = 'home', currentUser: propUser, onLogout: propLogout }) {
  const { language, toggleLanguage, t, isRTL } = useDirection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active Demo User State
  const [user, setUser] = useState(() => (propUser !== undefined ? propUser : getAuthUser()));

  useEffect(() => {
    if (propUser !== undefined) {
      setUser(propUser);
    }
  }, [propUser]);

  useEffect(() => {
    const handleAuthChange = () => {
      setUser(getAuthUser());
    };
    window.addEventListener('qareeb_auth_changed', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);
    return () => {
      window.removeEventListener('qareeb_auth_changed', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    if (propLogout) {
      propLogout();
    } else {
      clearAuthUser();
      setUser(null);
      if (onNavigate) onNavigate('home');
    }
    setMobileMenuOpen(false);
  };

  const dashboardTarget =
    user?.role === 'professional'
      ? 'dashboard-pro'
      : user?.role === 'admin'
      ? 'dashboard-admin'
      : 'dashboard-customer';

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'services', label: t('nav.services'), icon: Wrench },
    { id: 'marketplace', label: t('nav.marketplace'), icon: ShoppingBag },
    { id: dashboardTarget, label: t('nav.dashboard'), icon: LayoutDashboard },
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
                const isActive = activePage === link.id || (link.id.startsWith('dashboard') && activePage.startsWith('dashboard'));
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

            {/* Auth State Actions (Desktop) */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                {/* Active Demo User Badge / Dashboard shortcut */}
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate(dashboardTarget)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-brand-border bg-brand-bg hover:bg-brand-blue-light/40 transition-colors text-start group"
                  title={language === 'ar' ? 'الانتقال إلى لوحة التحكم' : 'Go to Dashboard'}
                >
                  <div className="w-7 h-7 rounded-lg bg-brand-navy text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {user.name ? user.name.charAt(0) : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className="hidden lg:flex flex-col">
                    <span className="text-xs font-bold text-brand-navy group-hover:text-brand-blue truncate max-w-[120px]">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-brand-text-muted">
                      {language === 'ar' ? user.roleLabelAr || 'حساب تجريبي' : user.roleLabelEn || 'Demo Account'}
                    </span>
                  </div>
                </button>

                {/* Direct Dashboard Link */}
                <Button
                  variant="navy"
                  size="sm"
                  startIcon={LayoutDashboard}
                  onClick={() => onNavigate && onNavigate(dashboardTarget)}
                >
                  {t('nav.dashboard')}
                </Button>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-brand-text-muted hover:text-brand-status-error hover:bg-red-50 transition-colors"
                  title={language === 'ar' ? 'تسجيل الخروج (إنهاء الجلسة)' : 'Logout'}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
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
            )}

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
          {/* Active Demo User Info in Mobile */}
          {user && (
            <div className="p-3 rounded-2xl bg-brand-bg border border-brand-border mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-navy text-white flex items-center justify-center font-bold text-sm">
                  {user.name ? user.name.charAt(0) : <User className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">{user.name}</p>
                  <p className="text-[10px] text-brand-blue font-semibold">
                    {language === 'ar' ? user.roleLabelAr || 'حساب تجريبي' : user.roleLabelEn || 'Demo Account'}
                  </p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-brand-green font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>{language === 'ar' ? 'جلسة نشطة' : 'Active'}</span>
              </span>
            </div>
          )}

          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activePage === link.id || (link.id.startsWith('dashboard') && activePage.startsWith('dashboard'));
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
            {user ? (
              <>
                <Button
                  variant="primary"
                  fullWidth
                  startIcon={LayoutDashboard}
                  onClick={() => {
                    onNavigate && onNavigate(dashboardTarget);
                    setMobileMenuOpen(false);
                  }}
                >
                  {language === 'ar' ? 'الانتقال إلى لوحة التحكم' : 'Go to Dashboard'}
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  startIcon={LogOut}
                  onClick={handleLogout}
                  className="text-brand-status-error border-red-200 hover:bg-red-50"
                >
                  {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                </Button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
