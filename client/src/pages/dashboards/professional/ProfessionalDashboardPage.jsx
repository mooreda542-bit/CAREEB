import React, { useState } from 'react';
import { useDirection } from '../../../context/DirectionContext';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { DashboardPageHeader } from '../../../components/dashboard/DashboardPageHeader';
import { DashboardStatCard } from '../../../components/dashboard/DashboardStatCard';
import { DashboardSectionCard } from '../../../components/dashboard/DashboardSectionCard';
import { DashboardStatusBadge } from '../../../components/dashboard/DashboardStatusBadge';
import { DashboardEmptyState } from '../../../components/dashboard/DashboardEmptyState';
import { Button } from '../../../components/ui/Button';
import { MOCK_PROFESSIONALS } from '../../../data/mockData';
import {
  Compass,
  Tag,
  Briefcase,
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  Calendar,
  DollarSign,
  User,
  Settings,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';

export function ProfessionalDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');
  const [proOnline, setProOnline] = useState(true);

  const samplePro = MOCK_PROFESSIONALS[0]; // Ahmed El-Sawy

  // Sample available jobs near pro
  const availableJobs = [
    {
      id: 'job-1',
      category: 'تكييف وتبريد',
      title: 'صيانة تكييف كاريير ٢.٢٥ حصان ينقط مياه',
      location: 'التجمع الخامس • حي النرجس',
      time: 'منذ ١٥ دقيقة',
      urgency: 'عاجل',
      budget: '٣٠٠ - ٤٠٠ ج.م',
    },
    {
      id: 'job-2',
      category: 'تكييف وتبريد',
      title: 'فك ونقل تكييفين شارب ١.٥ حصان مع إعادة التركيب',
      location: 'القاهرة الجديدة • البنفسج',
      time: 'منذ ٤٥ دقيقة',
      urgency: 'مجدول',
      budget: '٨٠٠ - ١٠٠٠ ج.م',
    },
    {
      id: 'job-3',
      category: 'صيانة عامة',
      title: 'تنظيف وغسيل ٤ وحدات تكييف سبليت فيلا',
      location: 'الرحاب • المرحلة الأولى',
      time: 'منذ ساعتين',
      urgency: 'عادي',
      budget: '٦٠٠ - ٨٠٠ ج.م',
    },
  ];

  return (
    <DashboardLayout
      currentRole="professional"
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
                title={language === 'ar' ? `أهلاً ${samplePro.name} ⚡` : `Welcome, ${samplePro.nameEn} ⚡`}
                description={
                  language === 'ar'
                    ? 'تابع الطلبات المتاحة في نطاق تغطيتك، قدم عروض الأسعار، وأدر جدول حجوزاتك.'
                    : 'Manage jobs in your coverage area, submit quotes, and track bookings.'
                }
                action={
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setProOnline((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
                        proOnline
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-gray-100 text-gray-600 border-gray-200'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${proOnline ? 'bg-emerald-500 animate-ping' : 'bg-gray-400'}`}
                      />
                      <span>
                        {proOnline
                          ? language === 'ar' ? 'متصل وجاهز للطلبات' : 'Online & Receiving Jobs'
                          : language === 'ar' ? 'غير متصل' : 'Offline'}
                      </span>
                    </button>
                  </div>
                }
              />

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <DashboardStatCard
                  label={language === 'ar' ? 'طلبات متاحة بالقرب منك' : 'Available Jobs Nearby'}
                  value={availableJobs.length}
                  icon={Compass}
                  trend="+2 اليوم"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'القاهرة الجديدة والتجمع' : 'New Cairo'}
                  iconBgColor="bg-brand-blue-light text-brand-blue"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'عروض أسعار قيد المراجعة' : 'Pending Quotes'}
                  value="2"
                  icon={Tag}
                  helperText={language === 'ar' ? 'بانتظار رد العميل' : 'Awaiting client response'}
                  iconBgColor="bg-amber-50 text-amber-700"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'إجمالي العمليات المنجزة' : 'Total Completed Jobs'}
                  value={`+${samplePro.completedJobs}`}
                  icon={Briefcase}
                  trend="+14 هذا الشهر"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'بضمان معتمد' : 'All verified'}
                  iconBgColor="bg-brand-green-light text-brand-green"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'تقييم رضا العملاء' : 'Client Rating'}
                  value={`${samplePro.rating} ★`}
                  icon={Star}
                  trend="١٦٨ تقييم"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'نسبة رد ٩٩٪' : '99% response rate'}
                  iconBgColor="bg-amber-50 text-amber-600"
                />
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Available Jobs Feed (7 cols) */}
                <div className="lg:col-span-7">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'طلبات صيانة متاحة الآن في منطقتك' : 'Live Available Requests Nearby'}
                    subtitle={language === 'ar' ? 'فرص عمل حقيقية تتطلب فنيين معتمدين' : 'Active customer requests awaiting offers'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('available-requests')}
                      >
                        {language === 'ar' ? 'عرض الكل' : 'View all'}
                      </Button>
                    }
                  >
                    <div className="space-y-3">
                      {availableJobs.map((job) => (
                        <div
                          key={job.id}
                          className="p-4 rounded-xl border border-brand-border bg-white hover:border-gray-300 transition-all space-y-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-brand-blue border border-blue-200">
                              {job.category}
                            </span>
                            <span className="text-[11px] text-brand-text-muted flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {job.time}
                            </span>
                          </div>

                          <h4 className="font-bold text-sm text-brand-text-main">
                            {job.title}
                          </h4>

                          <div className="flex items-center justify-between text-xs text-brand-text-secondary pt-1">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand-text-muted" />
                              {job.location}
                            </span>
                            <span className="font-bold text-brand-navy">
                              {job.budget}
                            </span>
                          </div>

                          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-rose-600">
                              {job.urgency}
                            </span>
                            <Button
                              variant="primary"
                              size="sm"
                              endIcon={ArrowIcon}
                              onClick={() => onNavigate && onNavigate('services-offers')}
                            >
                              {language === 'ar' ? 'تقديم عرض سعر' : 'Submit Offer'}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DashboardSectionCard>
                </div>

                {/* Profile Performance & Demo Notes (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Pro Profile Snapshot */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'الملف المهني ومناطق العمل' : 'Professional Profile Status'}
                    subtitle={language === 'ar' ? 'بيانات الظهور للعملاء' : 'Your public profile representation'}
                  >
                    <div className="space-y-4 text-xs">
                      <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-brand-text-muted">{language === 'ar' ? 'التخصص الرئيسي:' : 'Specialty:'}</span>
                          <span className="font-bold text-brand-navy">{samplePro.titleAr}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-brand-text-muted">{language === 'ar' ? 'متوسط سرعة الرد:' : 'Avg. Response:'}</span>
                          <span className="font-bold text-brand-green">{samplePro.responseTimeAr}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-brand-text-muted">{language === 'ar' ? 'الأجر المبدئي المقترح:' : 'Hourly Estimate:'}</span>
                          <span className="font-bold text-brand-blue">{samplePro.hourlyRateEgp} ج.م / ساعة</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="font-semibold text-brand-navy block">
                          {language === 'ar' ? 'مناطق التغطية المحددة:' : 'Coverage Areas:'}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {samplePro.serviceAreas.map((area) => (
                            <span key={area} className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px]">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        fullWidth
                        size="sm"
                        onClick={() => setActiveTab('profile')}
                      >
                        {language === 'ar' ? 'تعديل الملف المهني ونماذج الأعمال' : 'Edit Profile & Portfolio'}
                      </Button>
                    </div>
                  </DashboardSectionCard>

                  {/* Pro Quality Standards Notice */}
                  <div className="p-4 rounded-2xl bg-brand-green-light/50 border border-emerald-200 space-y-2 text-xs text-brand-navy">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
                      <h4 className="font-bold text-xs">
                        {language === 'ar' ? 'ميثاق الجودة للفنيين' : 'QAREEB Pro Code of Conduct'}
                      </h4>
                    </div>
                    <p className="text-brand-text-secondary leading-relaxed">
                      {language === 'ar'
                        ? 'الالتزام بالمواعيد المحددة وتقديم ضمان ٣٠ يوماً على الصيانة يرفع تقييمك ويزيد فرص تلقيك لطلبات إضافية بنسبة ٧٠٪.'
                        : 'On-time arrival and 30-day work warranty boost your rating and client leads by 70%.'}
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
                activeTab === 'available-requests'
                  ? language === 'ar' ? 'الطلبات المتاحة في منطقتك' : 'Available Requests'
                  : activeTab === 'submitted-offers'
                  ? language === 'ar' ? 'عروضي المقدمة للعملاء' : 'My Submitted Offers'
                  : activeTab === 'my-jobs'
                  ? language === 'ar' ? 'المهام والحجوزات الحالية' : 'Active Jobs & Tasks'
                  : activeTab === 'schedule'
                  ? language === 'ar' ? 'جدول المواعيد والتقويم' : 'Schedule & Calendar'
                  : activeTab === 'earnings'
                  ? language === 'ar' ? 'الأرباح والدفعات (تجريبي)' : 'Earnings & Payouts (Demo)'
                  : activeTab === 'profile'
                  ? language === 'ar' ? 'الملف المهني ونماذج الأعمال' : 'Pro Profile & Portfolio'
                  : activeTab === 'messages'
                  ? language === 'ar' ? 'محادثات العملاء' : 'Client Messages'
                  : language === 'ar' ? 'إعدادات الحساب' : 'Account Settings'
              }
              description={
                language === 'ar'
                  ? 'نموذج واجهة تجريبي معد للمرحلة ٤.٢ من مشروع قريب.'
                  : 'Controlled pro dashboard placeholder for Phase 4.2.'
              }
              breadcrumbs={[
                { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                { label: activeTab },
              ]}
              onNavigateHome={() => setActiveTab('overview')}
            />

            <DashboardSectionCard>
              <DashboardEmptyState
                icon={
                  activeTab === 'earnings'
                    ? DollarSign
                    : activeTab === 'schedule'
                    ? Calendar
                    : activeTab === 'profile'
                    ? User
                    : activeTab === 'messages'
                    ? MessageSquare
                    : activeTab === 'settings'
                    ? Settings
                    : Briefcase
                }
                title={
                  language === 'ar'
                    ? 'هذا القسم قيد التجهيز للمرحلة ٤.٢ (DASHBOARD FEATURES)'
                    : 'Section Scheduled for Phase 4.2 (Dashboard Features)'
                }
                description={
                  language === 'ar'
                    ? 'تم بناء الهيكل البرمجي ونظام التوجيه والواجهات المشتركة بنجاح في المرحلة ٤.١. سيتم ربط تفاصيل الأرباح والحجوزات في المرحلة التالية.'
                    : 'Architecture, routing, and shared UI components are ready in Phase 4.1. Detailed tables and earnings workflows activate in Phase 4.2.'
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
