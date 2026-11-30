import React, { useState } from 'react';
import { useDirection } from '../../../context/DirectionContext';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { DashboardPageHeader } from '../../../components/dashboard/DashboardPageHeader';
import { DashboardStatCard } from '../../../components/dashboard/DashboardStatCard';
import { DashboardSectionCard } from '../../../components/dashboard/DashboardSectionCard';
import { DashboardStatusBadge } from '../../../components/dashboard/DashboardStatusBadge';
import { DashboardEmptyState } from '../../../components/dashboard/DashboardEmptyState';
import { Button } from '../../../components/ui/Button';
import { getUserRequests, MOCK_LISTINGS, getFavorites } from '../../../data/mockData';
import {
  Wrench,
  Tag,
  Calendar,
  Heart,
  PlusCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Eye,
  CheckCircle2,
  Settings,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';

export function CustomerDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');

  const requests = getUserRequests();
  const favorites = getFavorites();
  const favListings = MOCK_LISTINGS.filter((item) => favorites.includes(item.id));

  return (
    <DashboardLayout
      currentRole="customer"
      onSwitchRole={onSwitchRole}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onNavigateSite={onNavigate}
    >
      {({ searchQuery }) => {
        // OVERVIEW TAB
        if (activeTab === 'overview') {
          return (
            <div className="space-y-8 animate-in fade-in duration-150">
              {/* Header */}
              <DashboardPageHeader
                title={language === 'ar' ? 'مرحباً بك، أحمد 👋' : 'Welcome back, Ahmed 👋'}
                description={
                  language === 'ar'
                    ? 'تابع حالة طلبات الصيانة المنزلية، عروض الأسعار المستلمة، وإعلاناتك في سوق المستعمل.'
                    : 'Manage your active service requests, compare received quotes, and track listings.'
                }
                action={
                  <Button
                    variant="primary"
                    size="md"
                    startIcon={PlusCircle}
                    onClick={() => onNavigate && onNavigate('services-create')}
                  >
                    {language === 'ar' ? 'طلب خدمة جديدة' : 'New Service Request'}
                  </Button>
                }
              />

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <DashboardStatCard
                  label={language === 'ar' ? 'طلبات الصيانة النشطة' : 'Active Service Requests'}
                  value={requests.length}
                  icon={Wrench}
                  trend="+1 جديد"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'بانتظار العروض' : 'Awaiting quotes'}
                  iconBgColor="bg-brand-blue-light text-brand-blue"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'عروض الأسعار المستلمة' : 'Received Offers'}
                  value="3"
                  icon={Tag}
                  trend="٣ عروض"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'متاحة للمقارنة' : 'Ready to compare'}
                  iconBgColor="bg-brand-green-light text-brand-green"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'السلع المفضلة المحفوظة' : 'Saved Favorites'}
                  value={favorites.length}
                  icon={Heart}
                  helperText={language === 'ar' ? 'في سوق المستعمل' : 'In Marketplace'}
                  iconBgColor="bg-rose-50 text-rose-600"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'خدمات منجزة سابقة' : 'Completed Bookings'}
                  value="7"
                  icon={Calendar}
                  trend="١٠٠٪ رضا"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'ضمان مكتمل' : 'All verified'}
                  iconBgColor="bg-slate-100 text-brand-navy"
                />
              </div>

              {/* Two Column Section Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Recent Service Requests (7 cols) */}
                <div className="lg:col-span-7">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'أحدث طلباتي للخدمات المنزلية' : 'Recent Service Requests'}
                    subtitle={language === 'ar' ? 'متابعة مباشرة للفنيين المتصلين بطلبك' : 'Live status of your active requests'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('service-requests')}
                      >
                        {language === 'ar' ? 'عرض الكل' : 'View all'}
                      </Button>
                    }
                  >
                    <div className="space-y-3">
                      {requests.slice(0, 3).map((req) => (
                        <div
                          key={req.id}
                          className="p-4 rounded-xl border border-brand-border bg-white hover:border-gray-300 transition-all space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-brand-navy font-mono">
                                {req.id}
                              </span>
                              <DashboardStatusBadge
                                status={req.status === 'offers_received' ? 'pending' : 'active'}
                                label={
                                  req.status === 'offers_received'
                                    ? language === 'ar' ? 'وصلتك عروض (٣)' : '3 Offers'
                                    : language === 'ar' ? 'قيد البحث' : 'Open'
                                }
                              />
                            </div>
                            <span className="text-[11px] text-brand-text-muted">
                              {req.createdAt}
                            </span>
                          </div>

                          <h4 className="font-bold text-sm text-brand-text-main line-clamp-1">
                            {req.title}
                          </h4>

                          <p className="text-xs text-brand-text-secondary line-clamp-2">
                            {req.description}
                          </p>

                          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-[11px] text-brand-text-muted">
                              {req.city || 'التجمع الخامس'}
                            </span>
                            <Button
                              variant="secondary"
                              size="sm"
                              endIcon={ArrowIcon}
                              onClick={() => onNavigate && onNavigate('services-offers', { requestId: req.id })}
                            >
                              {language === 'ar' ? 'مقارنة العروض' : 'Compare Offers'}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DashboardSectionCard>
                </div>

                {/* Saved Favorites & Quick Actions (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Favorites Preview */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'السلع المفضلة المحفوظة' : 'Saved Favorites'}
                    subtitle={language === 'ar' ? 'تابع تغير الأسعار وتواصل مع البائع' : 'Track prices and message sellers'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('favorites')}
                      >
                        {language === 'ar' ? 'الكل' : 'All'}
                      </Button>
                    }
                  >
                    {favListings.length === 0 ? (
                      <DashboardEmptyState
                        icon={Heart}
                        title={language === 'ar' ? 'لا توجد سلع مفضلة بعد' : 'No saved favorites yet'}
                        description={language === 'ar' ? 'تصفح سوق المستعمل واحفظ السلع لمتابعتها لاحقاً.' : 'Browse items and save them to your list.'}
                        actionLabel={language === 'ar' ? 'تصفح السوق' : 'Browse Marketplace'}
                        onAction={() => onNavigate && onNavigate('marketplace')}
                      />
                    ) : (
                      <div className="space-y-3">
                        {favListings.slice(0, 3).map((item) => (
                          <div
                            key={item.id}
                            className="p-3 rounded-xl border border-brand-border bg-white flex items-center justify-between gap-3 hover:border-gray-300 transition-colors"
                          >
                            <div className="min-w-0">
                              <h5 className="font-bold text-xs text-brand-text-main truncate">
                                {item.title}
                              </h5>
                              <p className="text-[11px] font-bold text-brand-blue mt-0.5">
                                {item.priceEgp.toLocaleString()} ج.م
                              </p>
                              <span className="text-[10px] text-brand-text-muted">
                                {item.location}
                              </span>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onNavigate && onNavigate('marketplace-product', { product: item })}
                            >
                              {language === 'ar' ? 'عرض' : 'View'}
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </DashboardSectionCard>

                  {/* Customer Safety Tips Card */}
                  <div className="p-4 rounded-2xl bg-brand-blue-light/50 border border-blue-200 space-y-2 text-xs text-brand-navy">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                      <h4 className="font-bold text-xs">
                        {language === 'ar' ? 'نصيحة أمان لحساب العميل' : 'Customer Protection'}
                      </h4>
                    </div>
                    <p className="text-brand-text-secondary leading-relaxed">
                      {language === 'ar'
                        ? 'لا تقم بدفع أي مبالغ قبل حضور الفني وإتمام الصيانة. الفنيون المعتمدون يقدمون ضماناً معتمداً لمدة ٣٠ يوماً.'
                        : 'Never transfer money in advance. Inspect the repair in person before confirming completion.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        }

        // OTHER TABS CONTROLLED PLACEHOLDER
        return (
          <div className="space-y-6 animate-in fade-in duration-150">
            <DashboardPageHeader
              title={
                activeTab === 'service-requests'
                  ? language === 'ar' ? 'طلباتي للخدمات المنزلية' : 'My Service Requests'
                  : activeTab === 'my-offers'
                  ? language === 'ar' ? 'عروض الأسعار المستلمة' : 'Received Quotes'
                  : activeTab === 'my-bookings'
                  ? language === 'ar' ? 'حجوزاتي ومواعيدي' : 'My Bookings & Schedule'
                  : activeTab === 'marketplace-listings'
                  ? language === 'ar' ? 'إعلاناتي في سوق المستعمل' : 'My Marketplace Listings'
                  : activeTab === 'favorites'
                  ? language === 'ar' ? 'السلع المفضلة المحفوظة' : 'Saved Favorites'
                  : activeTab === 'messages'
                  ? language === 'ar' ? 'المحادثات المباشرة' : 'Direct Messages'
                  : language === 'ar' ? 'إعدادات الحساب' : 'Account Settings'
              }
              description={
                language === 'ar'
                  ? 'نموذج واجهة تجريبي معد للمرحلة ٤.٢ من مشروع قريب.'
                  : 'Controlled dashboard architecture preview for Phase 4.2.'
              }
              breadcrumbs={[
                { label: language === 'ar' ? 'لوحة العميل' : 'Customer Dashboard', onClick: () => setActiveTab('overview') },
                { label: activeTab },
              ]}
              onNavigateHome={() => setActiveTab('overview')}
            />

            <DashboardSectionCard>
              <DashboardEmptyState
                icon={
                  activeTab === 'favorites'
                    ? Heart
                    : activeTab === 'marketplace-listings'
                    ? ShoppingBag
                    : activeTab === 'messages'
                    ? MessageSquare
                    : activeTab === 'settings'
                    ? Settings
                    : Wrench
                }
                title={
                  language === 'ar'
                    ? 'هذا القسم قيد التجهيز للمرحلة ٤.٢ (DASHBOARD FEATURES)'
                    : 'Section Scheduled for Phase 4.2 (Dashboard Features)'
                }
                description={
                  language === 'ar'
                    ? 'تم بناء الهيكل البرمجي ونظام التوجيه والواجهات المشتركة بنجاح في المرحلة ٤.١. سيتم ربط الجداول والعمليات التفصيلية في المرحلة التالية.'
                    : 'Architecture, routing, and shared UI components are ready in Phase 4.1. Detailed tables and workflows activate in Phase 4.2.'
                }
                actionLabel={language === 'ar' ? 'العودة للنظرة العامة' : 'Return to Overview'}
                onAction={() => setActiveTab('overview')}
              />
            </DashboardSectionCard>
          </div>
        );
      }}
    </DashboardLayout>
  );
}
