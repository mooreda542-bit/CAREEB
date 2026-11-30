import React, { useState, useRef, useEffect } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { ThemeToggle } from '../ui/ThemeToggle';
import { clearAuthUser } from '../../data/mockData';
import {
  Menu,
  Search,
  Bell,
  Globe,
  CheckCircle2,
  Clock,
  User,
  LogOut,
  ChevronDown,
  X,
  Shield,
  Briefcase,
  AlertTriangle,
} from 'lucide-react';

export function DashboardTopbar({
  onToggleMobileNav,
  activeTabTitle,
  currentRole = 'customer',
  onSwitchRole,
  searchQuery = '',
  onSearchChange,
  onNavigateSite,
}) {
  const { language, toggleLanguage, isRTL } = useDirection();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const demoNotifications = [
    {
      id: 1,
      titleAr: 'عرض سعر جديد على طلب صيانة التكييف',
      titleEn: 'New offer received on AC repair request',
      timeAr: 'منذ ١٠ دقائق',
      timeEn: '10m ago',
      isUnread: true,
    },
    {
      id: 2,
      titleAr: 'تم توثيق صحيفة الحالة الجنائية بنجاح',
      titleEn: 'Your background verification was approved',
      timeAr: 'منذ ساعتين',
      timeEn: '2h ago',
      isUnread: true,
    },
    {
      id: 3,
      titleAr: 'مشتري مهتم بإعلانك: طقم سفرة خشب زان',
      titleEn: 'Buyer inquired about: Beech Dining Table',
      timeAr: 'أمس',
      timeEn: 'Yesterday',
      isUnread: false,
    },
  ];

  const handleMarkAllRead = () => {
    setUnreadCount(0);
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-md border-b border-brand-border px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left / Start: Mobile Menu Toggle & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileNav}
          className="md:hidden p-2 rounded-xl border border-brand-border text-brand-text-secondary hover:text-brand-navy hover:bg-gray-50 focus:outline-none"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h2 className="text-sm sm:text-base font-bold text-brand-navy truncate">
            {activeTabTitle}
          </h2>
        </div>
      </div>

      {/* Middle: Quick Search (Hidden on small mobile) */}
      <div className="hidden sm:flex items-center flex-1 max-w-xs md:max-w-md mx-2">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-brand-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            placeholder={language === 'ar' ? 'بحث سريع في اللوحة...' : 'Quick search...'}
            className="w-full text-xs rounded-xl border border-brand-border bg-brand-bg/60 ps-9 pe-8 py-2 text-brand-text-main placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange && onSearchChange('')}
              className="absolute end-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right / End: Role Quick-Switcher, Language, Notifications & Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Role Quick Switcher Pills (for demo evaluation) */}
        <div className="hidden lg:flex items-center p-1 rounded-xl bg-brand-bg border border-brand-border text-[11px] font-semibold">
          <button
            onClick={() => onSwitchRole && onSwitchRole('customer')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              currentRole === 'customer'
                ? 'bg-brand-blue text-white shadow-sm'
                : 'text-brand-text-secondary hover:text-brand-navy'
            }`}
          >
            {language === 'ar' ? 'عميل' : 'Customer'}
          </button>
          <button
            onClick={() => onSwitchRole && onSwitchRole('professional')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              currentRole === 'professional'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-brand-text-secondary hover:text-brand-navy'
            }`}
          >
            {language === 'ar' ? 'فني' : 'Pro'}
          </button>
          <button
            onClick={() => onSwitchRole && onSwitchRole('admin')}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              currentRole === 'admin'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-brand-text-secondary hover:text-brand-navy'
            }`}
          >
            {language === 'ar' ? 'إدارة' : 'Admin'}
          </button>
        </div>

        {/* Theme Mode Toggle */}
        <ThemeToggle />

        {/* Language Switcher */}
        <button
          onClick={toggleLanguage}
          type="button"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-brand-border text-xs font-semibold text-brand-text-secondary hover:text-brand-navy hover:bg-gray-50 transition-colors"
          title={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
        >
          <Globe className="w-3.5 h-3.5 text-brand-blue" />
          <span className="text-[11px] font-bold">{language === 'ar' ? 'EN' : 'عربي'}</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notificationsRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            className="p-2 rounded-xl border border-brand-border text-brand-text-secondary hover:text-brand-navy hover:bg-gray-50 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-brand-status-error text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Panel */}
          {notificationsOpen && (
            <div
              className={`
                absolute top-full mt-2 w-80 sm:w-88 rounded-2xl bg-white border border-brand-border shadow-qareeb-dropdown p-4 space-y-3 z-50 animate-in fade-in zoom-in-95
                ${isRTL ? 'start-0' : 'end-0'}
              `}
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-border">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-xs text-brand-navy">
                    {language === 'ar' ? 'الإشعارات التجريبية' : 'Demo Notifications'}
                  </h4>
                  <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200">
                    DEMO
                  </span>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="text-[10px] text-brand-blue font-semibold hover:underline"
                  >
                    {language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all read'}
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {demoNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2.5 rounded-xl border text-xs space-y-1 transition-colors ${
                      n.isUnread && unreadCount > 0
                        ? 'bg-blue-50/40 border-blue-100'
                        : 'bg-white border-brand-border'
                    }`}
                  >
                    <p className="font-semibold text-brand-text-main line-clamp-2">
                      {language === 'ar' ? n.titleAr : n.titleEn}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-brand-text-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {language === 'ar' ? n.timeAr : n.timeEn}
                      </span>
                      {n.isUnread && unreadCount > 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 p-1 rounded-xl border border-brand-border hover:bg-gray-50 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-brand-navy text-white flex items-center justify-center text-xs font-bold shrink-0">
              {currentRole === 'customer' ? 'ع' : currentRole === 'professional' ? 'ف' : 'إ'}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-brand-text-muted hidden sm:inline" />
          </button>

          {profileOpen && (
            <div
              className={`
                absolute top-full mt-2 w-56 rounded-2xl bg-white border border-brand-border shadow-qareeb-dropdown p-2 z-50 space-y-1 animate-in fade-in zoom-in-95
                ${isRTL ? 'start-0' : 'end-0'}
              `}
            >
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-xs font-bold text-brand-navy">
                  {currentRole === 'customer'
                    ? 'أحمد محمود (عميل)'
                    : currentRole === 'professional'
                    ? 'م/ أحمد الصاوي (فني)'
                    : 'فريق الإشراف (أدمن)'}
                </p>
                <p className="text-[10px] text-brand-text-muted mt-0.5">user@qareeb.eg</p>
              </div>

              {/* Role Switches in profile */}
              <div className="py-1">
                <span className="text-[10px] font-bold text-brand-text-muted px-3 uppercase tracking-wider block mb-1">
                  {language === 'ar' ? 'تبديل اللوحة' : 'Switch Role'}
                </span>
                <button
                  onClick={() => {
                    onSwitchRole && onSwitchRole('customer');
                    setProfileOpen(false);
                  }}
                  className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                    currentRole === 'customer' ? 'bg-blue-50 text-brand-blue font-bold' : 'hover:bg-gray-50'
                  }`}
                >
                  <span>{language === 'ar' ? 'لوحة العميل' : 'Customer Dashboard'}</span>
                  {currentRole === 'customer' && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    onSwitchRole && onSwitchRole('professional');
                    setProfileOpen(false);
                  }}
                  className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                    currentRole === 'professional' ? 'bg-emerald-50 text-brand-green font-bold' : 'hover:bg-gray-50'
                  }`}
                >
                  <span>{language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard'}</span>
                  {currentRole === 'professional' && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    onSwitchRole && onSwitchRole('admin');
                    setProfileOpen(false);
                  }}
                  className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                    currentRole === 'admin' ? 'bg-slate-100 text-brand-navy font-bold' : 'hover:bg-gray-50'
                  }`}
                >
                  <span>{language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}</span>
                  {currentRole === 'admin' && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="pt-1 border-t border-gray-100">
                <button
                  onClick={() => {
                    clearAuthUser();
                    onNavigateSite && onNavigateSite('home');
                    setProfileOpen(false);
                  }}
                  className="w-full text-start px-3 py-1.5 rounded-lg text-xs text-brand-text-secondary hover:text-brand-navy hover:bg-gray-50 flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5 text-brand-text-muted" />
                  <span>{language === 'ar' ? 'تسجيل الخروج (محاكاة)' : 'Logout (Demo)'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
