import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { DASHBOARD_NAV_CONFIG } from '../../config/dashboardNav';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardTopbar } from './DashboardTopbar';
import { DashboardMobileNav } from './DashboardMobileNav';

export function DashboardLayout({
  currentRole = 'customer',
  onSwitchRole,
  activeTab = 'overview',
  onSelectTab,
  onNavigateSite,
  children,
}) {
  const { language } = useDirection();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const roleConfig = DASHBOARD_NAV_CONFIG[currentRole] || DASHBOARD_NAV_CONFIG.customer;

  // Find active tab title
  const allNav = [...(roleConfig.primaryNav || []), ...(roleConfig.secondaryNav || [])];
  const activeNavItem = allNav.find((item) => item.id === activeTab) || roleConfig.primaryNav[0];
  const activeTabTitle = language === 'ar' ? activeNavItem?.labelAr : activeNavItem?.labelEn;

  return (
    <div className="min-h-screen bg-brand-bg flex text-brand-text-main selection:bg-brand-blue/15 selection:text-brand-blue">
      {/* Desktop Sidebar */}
      <DashboardSidebar
        roleConfig={roleConfig}
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        onNavigateSite={onNavigateSite}
        currentRole={currentRole}
        onSwitchRole={onSwitchRole}
      />

      {/* Mobile Drawer Navigation */}
      <DashboardMobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        roleConfig={roleConfig}
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        currentRole={currentRole}
        onSwitchRole={onSwitchRole}
        onNavigateSite={onNavigateSite}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar
          onToggleMobileNav={() => setIsMobileNavOpen(true)}
          activeTabTitle={activeTabTitle}
          currentRole={currentRole}
          onSwitchRole={onSwitchRole}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigateSite={onNavigateSite}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {typeof children === 'function' ? children({ searchQuery }) : children}
        </main>
      </div>
    </div>
  );
}
