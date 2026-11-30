import React, { useState } from 'react';
import { useDirection } from '../../../context/DirectionContext';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { DashboardPageHeader } from '../../../components/dashboard/DashboardPageHeader';
import { DashboardStatCard } from '../../../components/dashboard/DashboardStatCard';
import { DashboardSectionCard } from '../../../components/dashboard/DashboardSectionCard';
import { DashboardStatusBadge } from '../../../components/dashboard/DashboardStatusBadge';
import { DashboardEmptyState } from '../../../components/dashboard/DashboardEmptyState';
import { Button } from '../../../components/ui/Button';
import {
  Users,
  UserCheck,
  ShoppingBag,
  ShieldAlert,
  Wrench,
  Layers,
  Settings,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  FileText,
  AlertTriangle,
  Clock,
  Eye,
} from 'lucide-react';

export function AdminDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');

  // Demo verification applicants
  const [pendingVerifications, setPendingVerifications] = useState([
    {
      id: 'app-1',
      name: 'م/ سامح عبد العزيز',
      specialty: 'فني تكييف وتبريد',
      governorate: 'القاهرة • المعادي',
      docs: 'بطاقة رقم قومي + فيش جنائي',
      appliedAt: 'منذ ساعتين',
      status: 'pending',
    },
    {
      id: 'app-2',
      name: 'ك/ كريم الجوهري',
      specialty: 'سباك صحي',
      governorate: 'الجيزة • الدقي',
      docs: 'بطاقة رقم قومي + رخصة مهنية',
      appliedAt: 'منذ ٥ ساعات',
      status: 'pending',
    },
    {
      id: 'app-3',
      name: 'م/ وائل الشناوي',
      specialty: 'كهربائي منازل وتأسيس',
      governorate: 'القاهرة • مدينة نصر',
      docs: 'بطاقة رقم قومي + شهادة نقابة',
      appliedAt: 'أمس',
      status: 'pending',
    },
  ]);

  // Demo reports
  const demoReports = [
    {
      id: 'rep-1',
      type: 'إعلان سوق المستعمل',
      title: 'شاشة سامسونج ٦٥ بوصة بسعر وهمي',
      reportedReason: 'اشتباه سعر وهمي / طلب تحويل عربون',
      time: 'منذ ٣٠ دقيقة',
      status: 'pending',
    },
    {
      id: 'rep-2',
      type: 'سلوك فني',
      title: 'عدم الحضور في الموعد المحدد',
      reportedReason: 'تأخر لأكثر من ساعتين دون إشعار مسبق',
      time: 'منذ ٣ ساعات',
      status: 'pending',
    },
  ];

  const handleApproveApplicant = (id) => {
    setPendingVerifications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: 'approved' } : app))
    );
  };

  return (
    <DashboardLayout
      currentRole="admin"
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
              {/* Mandatory Frontend Demo Transparency Banner */}
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <p className="leading-relaxed">
                  <span className="font-bold">
                    {language === 'ar' ? 'واجهة إشرافية تجريبية للعرض فقط (FRONTEND DEMO ONLY): ' : 'FRONTEND DEMO ONLY: '}
                  </span>
                  {language === 'ar'
                    ? 'هذه الشاشات مخصصة لاستعراض تجربة الإشراف والمراقبة في المرحلة ٤.١، ولا تتضمن صلاحيات وصول حقيقية أو استدعاءات خلفية لقاعدة البيانات.'
                    : 'This screen is a frontend structural demonstration for Phase 4.1 without backend authorization or production access.'}
                </p>
              </div>

              {/* Header */}
              <DashboardPageHeader
                title={language === 'ar' ? 'لوحة التحكم والعمليات العامة' : 'Platform Operations & Oversight'}
                description={
                  language === 'ar'
                    ? 'مؤشرات الأداء، طلبات فحص الفنيين، وتدقيق إعلانات سوق المستعمل والبلاغات.'
                    : 'System metrics, verification queue, and community moderation overview.'
                }
              />

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <DashboardStatCard
                  label={language === 'ar' ? 'إجمالي المستخدمين المسجلين' : 'Total Registered Users'}
                  value="1,480"
                  icon={Users}
                  trend="+38 اليوم"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'عملاء وفنيون' : 'Clients & pros'}
                  iconBgColor="bg-brand-blue-light text-brand-blue"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'طلبات فحص الفنيين المعلقة' : 'Pending Pro Verifications'}
                  value={pendingVerifications.filter((v) => v.status === 'pending').length}
                  icon={UserCheck}
                  helperText={language === 'ar' ? 'تتطلب فحص الفيش والبطاقة' : 'ID & record check'}
                  iconBgColor="bg-amber-50 text-amber-700"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'إعلانات سوق المستعمل النشطة' : 'Active Marketplace Listings'}
                  value="312"
                  icon={ShoppingBag}
                  trend="+19 هذا الأسبوع"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'مفحوصة بنجاح' : 'Approved items'}
                  iconBgColor="bg-brand-green-light text-brand-green"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'البلاغات والشكاوى المفتوحة' : 'Open Complaints & Reports'}
                  value="2"
                  icon={ShieldAlert}
                  trend="أولوية عالية"
                  trendDirection="down"
                  helperText={language === 'ar' ? 'مراجعة خلال ٢٤ ساعة' : 'Within 24h'}
                  iconBgColor="bg-rose-50 text-rose-700"
                />
              </div>

              {/* Moderation Queues Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Pro Verifications Queue (7 cols) */}
                <div className="lg:col-span-7">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'قائمة التحقق وتوثيق الفنيين المعلقة' : 'Pending Verification Queue'}
                    subtitle={language === 'ar' ? 'تدقيق وثائق الهوية الوطنية وصحيفة الحالة الجنائية' : 'National ID & background check approvals'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('professionals')}
                      >
                        {language === 'ar' ? 'عرض الكل' : 'View all'}
                      </Button>
                    }
                  >
                    <div className="space-y-3">
                      {pendingVerifications.map((app) => (
                        <div
                          key={app.id}
                          className="p-3.5 rounded-xl border border-brand-border bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-brand-navy">{app.name}</span>
                              <DashboardStatusBadge
                                status={app.status === 'approved' ? 'success' : 'pending'}
                                label={
                                  app.status === 'approved'
                                    ? language === 'ar' ? 'تم الاعتماد تجريبياً' : 'Approved'
                                    : language === 'ar' ? 'قيد المراجعة' : 'Pending'
                                }
                              />
                            </div>
                            <p className="text-brand-blue font-semibold">{app.specialty}</p>
                            <div className="flex items-center gap-3 text-[11px] text-brand-text-muted">
                              <span>{app.governorate}</span>
                              <span>•</span>
                              <span>{app.docs}</span>
                              <span>•</span>
                              <span>{app.appliedAt}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {app.status === 'approved' ? (
                              <span className="text-[11px] font-bold text-brand-green flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{language === 'ar' ? 'معتمد' : 'Verified'}</span>
                              </span>
                            ) : (
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleApproveApplicant(app.id)}
                              >
                                {language === 'ar' ? 'اعتماد تجريبي' : 'Approve (Demo)'}
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </DashboardSectionCard>
                </div>

                {/* Reports & Complaints Feed (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'أحدث البلاغات والشكاوى' : 'Recent Moderation Reports'}
                    subtitle={language === 'ar' ? 'متابعة تقارير المستخدمين للسلامة' : 'User reports requiring review'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('reports')}
                      >
                        {language === 'ar' ? 'الكل' : 'All'}
                      </Button>
                    }
                  >
                    <div className="space-y-3">
                      {demoReports.map((rep) => (
                        <div
                          key={rep.id}
                          className="p-3.5 rounded-xl border border-brand-border bg-white space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                              {rep.type}
                            </span>
                            <span className="text-[10px] text-brand-text-muted flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {rep.time}
                            </span>
                          </div>

                          <h5 className="font-bold text-xs text-brand-text-main">
                            {rep.title}
                          </h5>

                          <p className="text-[11px] text-brand-text-secondary">
                            {rep.reportedReason}
                          </p>

                          <div className="pt-2 border-t border-gray-100 flex items-center justify-end gap-2">
                            <Button variant="outline" size="sm">
                              {language === 'ar' ? 'فحص السجل' : 'Inspect'}
                            </Button>
                            <Button variant="danger" size="sm">
                              {language === 'ar' ? 'إجراء رقابي' : 'Take Action'}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DashboardSectionCard>

                  {/* Trust Architecture Note */}
                  <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300 space-y-2 text-xs text-brand-navy">
                    <h4 className="font-bold text-xs">
                      {language === 'ar' ? 'معايير الإشراف الصارمة في قريب' : 'QAREEB Trust Framework'}
                    </h4>
                    <p className="text-brand-text-secondary leading-relaxed">
                      {language === 'ar'
                        ? 'تتبع المنصة سياسة حظر فوري لأي محاولات تضليل أو نشر إعلانات مكررة أو طلب دفعات مسبقة غير مضمونة.'
                        : 'Zero tolerance for fraud, advance fee solicitations, and unverified credentials.'}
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
                activeTab === 'users'
                  ? language === 'ar' ? 'إدارة المستخدمين' : 'Users Management'
                  : activeTab === 'professionals'
                  ? language === 'ar' ? 'فحص وتوثيق الفنيين' : 'Pro Verifications'
                  : activeTab === 'service-requests'
                  ? language === 'ar' ? 'إشراف طلبات الخدمات' : 'Service Requests Oversight'
                  : activeTab === 'marketplace-listings'
                  ? language === 'ar' ? 'إشراف إعلانات سوق المستعمل' : 'Marketplace Moderation'
                  : activeTab === 'reports'
                  ? language === 'ar' ? 'البلاغات والشكاوى' : 'Reports & Complaints'
                  : activeTab === 'categories'
                  ? language === 'ar' ? 'إدارة الأقسام والرسوم' : 'Categories & Fees'
                  : language === 'ar' ? 'إعدادات النظام' : 'System Settings'
              }
              description={
                language === 'ar'
                  ? 'نموذج واجهة تجريبي معد للمرحلة ٤.٢ من مشروع قريب.'
                  : 'Controlled admin dashboard placeholder for Phase 4.2.'
              }
              breadcrumbs={[
                { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                { label: activeTab },
              ]}
              onNavigateHome={() => setActiveTab('overview')}
            />

            <DashboardSectionCard>
              <DashboardEmptyState
                icon={
                  activeTab === 'users'
                    ? Users
                    : activeTab === 'professionals'
                    ? UserCheck
                    : activeTab === 'reports'
                    ? ShieldAlert
                    : activeTab === 'categories'
                    ? Layers
                    : Settings
                }
                title={
                  language === 'ar'
                    ? 'هذا القسم قيد التجهيز للمرحلة ٤.٢ (ADMIN MANAGEMENT WORKFLOWS)'
                    : 'Section Scheduled for Phase 4.2 (Admin Workflows)'
                }
                description={
                  language === 'ar'
                    ? 'تم بناء الهيكل البرمجي ونظام التوجيه والواجهات المشتركة بنجاح في المرحلة ٤.١. سيتم بناء نماذج الإشراف والتحكم التفصيلية في المرحلة التالية.'
                    : 'Architecture, routing, and shared UI components are ready in Phase 4.1. Detailed moderation tools activate in Phase 4.2.'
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
