import React from 'react';
import { useDirection } from '../../context/DirectionContext';
import { DashboardNavItem } from './DashboardNavItem';
import {
  ChevronLeft,
  ChevronRight,
  LogOut,
  ArrowUpRight,
  ShieldCheck,
  User,
  Wrench,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export function DashboardSidebar({
  roleConfig,
  activeTab,
  onSelectTab,
  isCollapsed = false,
  onToggleCollapse,
  onNavigateSite,
  currentRole = 'customer',
  onSwitchRole,
}) {
  const { language, isRTL } = useDirection();

  const CollapseIcon = isCollapsed
    ? isRTL
      ? ChevronLeft
      : ChevronRight
    : isRTL
    ? ChevronRight
    : ChevronLeft;

  const roleTitles = {
    customer: language === 'ar' ? 'حساب العميل' : 'Customer Account',
    professional: language === 'ar' ? 'حساب الفني' : 'Pro Provider',
    admin: language === 'ar' ? 'إدارة المنصة' : 'Platform Admin',
  };

  const roleBadgeVariants = {
    customer: 'bg-brand-blue-light text-brand-blue border-blue-200',
    professional: 'bg-brand-green-light text-brand-green border-emerald-200',
    admin: 'bg-slate-100 text-brand-navy border-slate-300',
  };

  return (
    <aside
      className={`
        hidden md:flex flex-col justify-between bg-white border-e border-brand-border h-screen sticky top-0 transition-all duration-200 z-30 select-none
        ${isCollapsed ? 'w-[72px]' : 'w-64'}
      `}
    >
      {/* Top Brand Header */}
      <div>
        <div className={`h-16 flex items-center border-b border-brand-border px-4 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <button
            onClick={() => onNavigateSite && onNavigateSite('home')}
            className="flex items-center gap-2.5 text-start focus:outline-none group"
            title="Return to QAREEB Homepage"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-sm group-hover:bg-brand-navy-light transition-colors shrink-0">
              <svg className="w-5 h-5 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg text-brand-navy tracking-tight">
                    {language === 'ar' ? 'قريب' : 'QAREEB'}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-brand-blue-light text-brand-blue">
                    DASH
                  </span>
                </div>
              </div>
            )}
          </button>
        </div>

        {/* Role Indicator Banner */}
        {!isCollapsed && (
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/60 flex items-center justify-between">
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${roleBadgeVariants[currentRole]}`}
            >
              {roleTitles[currentRole]}
            </span>
            <span className="text-[10px] text-brand-text-muted font-mono">v4.1</span>
          </div>
        )}

        {/* Navigation Groups */}
        <div className="p-3 space-y-6 overflow-y-auto max-h-[calc(100vh-220px)] scrollbar-none">
          {/* Primary Nav */}
          <div className="space-y-1">
            {!isCollapsed && (
              <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider px-3 mb-1.5 block">
                {language === 'ar' ? 'الرئيسية والمتابعة' : 'Main Menu'}
              </span>
            )}
            {roleConfig.primaryNav.map((item) => (
              <DashboardNavItem
                key={item.id}
                item={item}
                isActive={activeTab === item.id}
                isCollapsed={isCollapsed}
                onClick={() => onSelectTab(item.id)}
              />
            ))}
          </div>

          {/* Secondary Nav */}
          {roleConfig.secondaryNav && roleConfig.secondaryNav.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-gray-100">
              {!isCollapsed && (
                <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider px-3 mb-1.5 block">
                  {language === 'ar' ? 'الإدارة والإعدادات' : 'Preferences'}
                </span>
              )}
              {roleConfig.secondaryNav.map((item) => (
                <DashboardNavItem
                  key={item.id}
                  item={item}
                  isActive={activeTab === item.id}
                  isCollapsed={isCollapsed}
                  onClick={() => onSelectTab(item.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-3 border-t border-brand-border space-y-1 bg-white">
        {/* Return to public marketplace */}
        <button
          type="button"
          onClick={() => onNavigateSite && onNavigateSite('home')}
          title={isCollapsed ? (language === 'ar' ? 'الموقع العام' : 'Public Site') : undefined}
          className={`
            w-full flex items-center rounded-xl text-xs font-semibold text-brand-text-secondary hover:text-brand-navy hover:bg-gray-100 transition-colors
            ${isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2 text-start'}
          `}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ArrowUpRight className="w-4 h-4 shrink-0 text-brand-blue" />
            {!isCollapsed && <span className="truncate">{language === 'ar' ? 'العودة للمنصة الرئيسية' : 'Return to QAREEB'}</span>}
          </div>
        </button>

        {/* Collapse Toggle Button */}
        <button
          type="button"
          onClick={onToggleCollapse}
          title={isCollapsed ? (language === 'ar' ? 'توسيع القائمة' : 'Expand Sidebar') : (language === 'ar' ? 'طي القائمة' : 'Collapse Sidebar')}
          className={`
            w-full flex items-center rounded-xl text-xs font-semibold text-brand-text-muted hover:text-brand-navy hover:bg-gray-100 transition-colors
            ${isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2 text-start'}
          `}
        >
          <div className="flex items-center gap-2.5">
            <CollapseIcon className="w-4 h-4 shrink-0" />
            {!isCollapsed && (
              <span>{language === 'ar' ? 'تصغير الشريط الجانبي' : 'Collapse Sidebar'}</span>
            )}
          </div>
        </button>
      </div>
    </aside>
  );
}
