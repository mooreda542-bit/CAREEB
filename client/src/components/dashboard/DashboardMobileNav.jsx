import React from 'react';
import { useDirection } from '../../context/DirectionContext';
import { DashboardNavItem } from './DashboardNavItem';
import {
  X,
  ArrowUpRight,
  LogOut,
  Globe,
} from 'lucide-react';

export function DashboardMobileNav({
  isOpen,
  onClose,
  roleConfig,
  activeTab,
  onSelectTab,
  currentRole,
  onSwitchRole,
  onNavigateSite,
}) {
  const { language, isRTL } = useDirection();

  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        className={`
          relative w-72 max-w-[80vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in
          ${isRTL ? 'slide-in-from-right me-auto' : 'slide-in-from-left ms-auto'}
        `}
      >
        {/* Top Header */}
        <div>
          <div className="h-16 px-4 border-b border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-brand-navy flex items-center justify-center text-white font-bold text-sm">
                ق
              </div>
              <span className="font-bold text-base text-brand-navy">
                {language === 'ar' ? 'لوحة قريب' : 'QAREEB Dash'}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              aria-label="Close Navigation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Role Switching Tabs for Mobile */}
          <div className="p-3 border-b border-gray-100 bg-gray-50/70">
            <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider block mb-1.5">
              {language === 'ar' ? 'اللوحة الحالية' : 'Active Role'}
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-white rounded-xl border border-brand-border text-xs font-semibold">
              <button
                onClick={() => onSwitchRole('customer')}
                className={`py-1 rounded-lg text-center ${
                  currentRole === 'customer'
                    ? 'bg-brand-blue text-white shadow-xs'
                    : 'text-brand-text-secondary'
                }`}
              >
                {language === 'ar' ? 'عميل' : 'Cust'}
              </button>
              <button
                onClick={() => onSwitchRole('professional')}
                className={`py-1 rounded-lg text-center ${
                  currentRole === 'professional'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-brand-text-secondary'
                }`}
              >
                {language === 'ar' ? 'فني' : 'Pro'}
              </button>
              <button
                onClick={() => onSwitchRole('admin')}
                className={`py-1 rounded-lg text-center ${
                  currentRole === 'admin'
                    ? 'bg-brand-navy text-white shadow-xs'
                    : 'text-brand-text-secondary'
                }`}
              >
                {language === 'ar' ? 'إدارة' : 'Admin'}
              </button>
            </div>
          </div>

          {/* Nav Items */}
          <div className="p-3 space-y-4 overflow-y-auto max-h-[calc(100vh-230px)]">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider px-3 block mb-1">
                {language === 'ar' ? 'الرئيسية' : 'Main'}
              </span>
              {roleConfig.primaryNav.map((item) => (
                <DashboardNavItem
                  key={item.id}
                  item={item}
                  isActive={activeTab === item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                />
              ))}
            </div>

            {roleConfig.secondaryNav && (
              <div className="space-y-1 pt-2 border-t border-gray-100">
                <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider px-3 block mb-1">
                  {language === 'ar' ? 'الإعدادات' : 'Preferences'}
                </span>
                {roleConfig.secondaryNav.map((item) => (
                  <DashboardNavItem
                    key={item.id}
                    item={item}
                    isActive={activeTab === item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="p-3 border-t border-brand-border space-y-2 bg-gray-50/50">
          <button
            onClick={() => {
              onNavigateSite('home');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-brand-navy bg-white border border-brand-border shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-brand-blue" />
              <span>{language === 'ar' ? 'الموقع العام' : 'Public Site'}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
