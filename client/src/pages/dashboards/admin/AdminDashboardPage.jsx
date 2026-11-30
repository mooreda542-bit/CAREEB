import React, { useState, useEffect } from 'react';
import { useDirection } from '../../../context/DirectionContext';
import { useTheme } from '../../../context/ThemeContext';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { DashboardPageHeader } from '../../../components/dashboard/DashboardPageHeader';
import { DashboardStatCard } from '../../../components/dashboard/DashboardStatCard';
import { DashboardSectionCard } from '../../../components/dashboard/DashboardSectionCard';
import { DashboardStatusBadge } from '../../../components/dashboard/DashboardStatusBadge';
import { DashboardEmptyState } from '../../../components/dashboard/DashboardEmptyState';
import { Button } from '../../../components/ui/Button';
import { AppImage } from '../../../components/ui/AppImage';
import {
  getUserRequests,
  getUserListings,
  MOCK_PROFESSIONALS,
  resetDemoData,
} from '../../../data/mockData';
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
  Search,
  Filter,
  Check,
  X,
  RotateCcw,
  Sun,
  Moon,
  Shield,
  Activity,
  Trash2,
  Lock,
  Unlock,
  Plus,
  Edit2,
  ExternalLink,
} from 'lucide-react';

export function AdminDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, isRTL, setLanguage } = useDirection();
  const { theme, toggleTheme } = useTheme();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');
  const [toastMessage, setToastMessage] = useState(null);

  // Platform Users State
  const [usersList, setUsersList] = useState([
    {
      id: 'usr-1',
      name: 'م/ أحمد الصاوي',
      role: 'professional',
      email: 'ahmed.elsawy@example.com',
      phone: '010 1234 5678',
      status: 'active',
      joinedAt: '١٥ يناير ٢٠٢٤',
      ordersCount: 342,
    },
    {
      id: 'usr-2',
      name: 'محمد فؤاد عبد الرحيم',
      role: 'customer',
      email: 'm.fouad@example.com',
      phone: '012 9876 5432',
      status: 'active',
      joinedAt: '٠١ مارس ٢٠٢٥',
      ordersCount: 8,
    },
    {
      id: 'usr-3',
      name: 'سارة عبد الله محمود',
      role: 'customer',
      email: 'sara.abdallah@example.com',
      phone: '011 5544 3322',
      status: 'active',
      joinedAt: '١٠ أكتوبر ٢٠٢٥',
      ordersCount: 14,
    },
    {
      id: 'usr-4',
      name: 'ك/ كريم الجوهري',
      role: 'professional',
      email: 'karim.gohary@example.com',
      phone: '015 6677 8899',
      status: 'pending',
      joinedAt: 'أمس',
      ordersCount: 0,
    },
    {
      id: 'usr-5',
      name: 'مستخدم مشتبه به',
      role: 'customer',
      email: 'suspicious@fake.org',
      phone: '010 0000 0000',
      status: 'suspended',
      joinedAt: 'منذ يومين',
      ordersCount: 0,
    },
  ]);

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
      nationalId: '28911040102553',
      policeRecord: 'ساري وصالح بدون سوابق',
      experienceYears: '8 سنوات',
    },
    {
      id: 'app-2',
      name: 'ك/ كريم الجوهري',
      specialty: 'سباك صحي',
      governorate: 'الجيزة • الدقي',
      docs: 'بطاقة رقم قومي + رخصة مهنية',
      appliedAt: 'منذ ٥ ساعات',
      status: 'pending',
      nationalId: '29304151203498',
      policeRecord: 'قيد التدقيق الأمني',
      experienceYears: '11 سنة',
    },
    {
      id: 'app-3',
      name: 'م/ وائل الشناوي',
      specialty: 'كهربائي منازل وتأسيس',
      governorate: 'القاهرة • مدينة نصر',
      docs: 'بطاقة رقم قومي + شهادة نقابة',
      appliedAt: 'أمس',
      status: 'pending',
      nationalId: '28608220101982',
      policeRecord: 'ساري وصالح بدون سوابق',
      experienceYears: '15 سنة',
    },
  ]);

  // Demo reports
  const [demoReports, setDemoReports] = useState([
    {
      id: 'rep-1',
      type: 'إعلان سوق المستعمل',
      title: 'شاشة سامسونج ٦٥ بوصة بسعر وهمي',
      reportedReason: 'اشتباه سعر وهمي / طلب تحويل عربون خارج المنصة',
      reporter: 'أحمد محمود',
      time: 'منذ ٣٠ دقيقة',
      status: 'pending',
    },
    {
      id: 'rep-2',
      type: 'سلوك فني',
      title: 'عدم الحضور في الموعد المحدد',
      reportedReason: 'تأخر لأكثر من ساعتين دون إشعار مسبق',
      reporter: 'منى الشريف',
      time: 'منذ ٣ ساعات',
      status: 'pending',
    },
  ]);

  // Platform Categories
  const [platformCategories, setPlatformCategories] = useState([
    { id: 'cat-1', nameAr: 'تكييف وتبريد', nameEn: 'Air Conditioning', type: 'service', commission: '8%', active: true },
    { id: 'cat-2', nameAr: 'سباكة وصحي', nameEn: 'Plumbing', type: 'service', commission: '8%', active: true },
    { id: 'cat-3', nameAr: 'كهرباء منازل', nameEn: 'Electrical', type: 'service', commission: '8%', active: true },
    { id: 'cat-4', nameAr: 'نجارة وأثاث', nameEn: 'Carpentry', type: 'service', commission: '8%', active: true },
    { id: 'cat-5', nameAr: 'أجهزة منزلية وإلكترونيات', nameEn: 'Appliances & Tech', type: 'marketplace', commission: '3%', active: true },
    { id: 'cat-6', nameAr: 'أثاث ومفروشات', nameEn: 'Furniture', type: 'marketplace', commission: '3%', active: true },
  ]);

  // Platform Listings & Requests
  const [serviceRequests, setServiceRequests] = useState(() => getUserRequests());
  const [marketplaceListings, setMarketplaceListings] = useState(() => getUserListings());

  // Search & Filter
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [listingSearch, setListingSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');

  // Selected applicant modal
  const [inspectApplicant, setInspectApplicant] = useState(null);
  const [inspectReport, setInspectReport] = useState(null);

  // Auto toast timer
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  // User Actions
  const handleToggleUserStatus = (userId) => {
    setUsersList((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newStatus = u.status === 'suspended' ? 'active' : 'suspended';
          showToast(
            language === 'ar'
              ? `تم تحديث حالة المستخدم إلى: ${newStatus === 'active' ? 'نشط' : 'موقوف مؤقتاً'}`
              : `User status changed to ${newStatus}`
          );
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  // Verification Actions
  const handleApproveApplicant = (id) => {
    setPendingVerifications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: 'approved' } : app))
    );
    setInspectApplicant(null);
    showToast(
      language === 'ar'
        ? 'تم اعتماد وتوثيق الفني بنجاح ومنحه شارة قريب المعتمدة! 🛡️'
        : 'Pro verified and badge issued successfully!'
    );
  };

  const handleRejectApplicant = (id) => {
    setPendingVerifications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: 'rejected' } : app))
    );
    setInspectApplicant(null);
    showToast(
      language === 'ar'
        ? 'تم رفض طلب التوثيق وإخطار الفني بطلب استكمال المستندات.'
        : 'Verification rejected and request sent for resubmission.'
    );
  };

  // Report Actions
  const handleResolveReport = (reportId) => {
    setDemoReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'resolved' } : r))
    );
    setInspectReport(null);
    showToast(language === 'ar' ? 'تمت معالجة البلاغ وإغلاقه.' : 'Report resolved and closed.');
  };

  const handleDismissReport = (reportId) => {
    setDemoReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'dismissed' } : r))
    );
    setInspectReport(null);
    showToast(language === 'ar' ? 'تم حفظ البلاغ لعدم كفاية الأدلة.' : 'Report dismissed.');
  };

  // Listing Moderation
  const handleHideListing = (listingId) => {
    setMarketplaceListings((prev) =>
      prev.map((l) => (l.id === listingId ? { ...l, status: 'hidden' } : l))
    );
    showToast(language === 'ar' ? 'تم إخفاء الإعلان من نتائج البحث.' : 'Listing hidden from search.');
  };

  const handleApproveListing = (listingId) => {
    setMarketplaceListings((prev) =>
      prev.map((l) => (l.id === listingId ? { ...l, status: 'active' } : l))
    );
    showToast(language === 'ar' ? 'تم اعتماد الإعلان ونشره للجميع.' : 'Listing published.');
  };

  // Toggle Category Status
  const handleToggleCategory = (catId) => {
    setPlatformCategories((prev) =>
      prev.map((c) => (c.id === catId ? { ...c, active: !c.active } : c))
    );
  };

  // Filtered Users
  const filteredUsers = usersList.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.phone.includes(userSearch);
    const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <DashboardLayout
      currentRole="admin"
      onSwitchRole={onSwitchRole}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onNavigateSite={onNavigate}
    >
      {({ searchQuery }) => {
        return (
          <div className="space-y-8 animate-in fade-in duration-150">
            {/* MANDATORY FRONTEND DEMO NOTICE BANNER */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div className="space-y-0.5">
                  <span className="font-bold">
                    {language === 'ar' ? 'واجهة إشرافية تجريبية للعرض فقط (FRONTEND DEMO ONLY)' : 'FRONTEND DEMO ONLY'}
                  </span>
                  <p className="text-[11px] leading-relaxed text-amber-700/80 dark:text-amber-400/80">
                    {language === 'ar'
                      ? 'هذه الشاشات مخصصة لاستعراض واجهات الإشراف والرقابة والأمان في منصة قريب، دون استدعاءات لخوادم إنتاجية أو قواعد بيانات حية.'
                      : 'This screen is an interactive UI demonstration without production backend authorization or live server mutating.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setServiceRequests(getUserRequests());
                  setMarketplaceListings(getUserListings());
                  showToast(language === 'ar' ? 'تمت استعادة الحالة الافتراضية' : 'Demo data reset');
                }}
                className="hover:underline font-bold shrink-0 text-brand-blue"
              >
                {language === 'ar' ? 'استعادة الحالة' : 'Reset State'}
              </button>
            </div>

            {/* TOAST ALERT */}
            {toastMessage && (
              <div className="fixed bottom-6 end-6 z-50 p-4 rounded-xl bg-brand-navy text-white shadow-2xl flex items-center gap-3 border border-brand-blue/30 animate-in slide-in-from-bottom-3 duration-200">
                <CheckCircle2 className="w-5 h-5 text-brand-green" />
                <span className="text-sm font-medium">{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => setToastMessage(null)}
                  className="text-white/60 hover:text-white ms-2"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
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
                    label={language === 'ar' ? 'إجمالي المستخدمين المسجلين' : 'Registered Users'}
                    value="1,480"
                    icon={Users}
                    trend="+38 اليوم"
                    trendDirection="up"
                    helperText={language === 'ar' ? 'عملاء وفنيون معتمدون' : 'Active accounts'}
                    iconBgColor="bg-brand-blue-light text-brand-blue"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'طلبات فحص الفنيين المعلقة' : 'Pending Pro Verifications'}
                    value={pendingVerifications.filter((v) => v.status === 'pending').length}
                    icon={UserCheck}
                    helperText={language === 'ar' ? 'تتطلب فحص الفيش والبطاقة' : 'ID & record check'}
                    iconBgColor="bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'إعلانات سوق المستعمل النشطة' : 'Marketplace Listings'}
                    value={marketplaceListings.length}
                    icon={ShoppingBag}
                    trend="+19 هذا الأسبوع"
                    trendDirection="up"
                    helperText={language === 'ar' ? 'مفحوصة بنجاح' : 'Approved items'}
                    iconBgColor="bg-brand-green-light text-brand-green"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'البلاغات والشكاوى المفتوحة' : 'Open Complaints'}
                    value={demoReports.filter((r) => r.status === 'pending').length}
                    icon={ShieldAlert}
                    trend="أولوية أمنية"
                    trendDirection="down"
                    helperText={language === 'ar' ? 'مراجعة خلال ٢٤ ساعة' : 'Within 24h'}
                    iconBgColor="bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  />
                </div>

                {/* Moderation Queues Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                  {/* Pro Verifications Queue (7 cols) */}
                  <div className="lg:col-span-7">
                    <DashboardSectionCard
                      title={language === 'ar' ? 'قائمة فحص وتوثيق الفنيين المعلقة' : 'Pending Verification Queue'}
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
                            className="p-4 rounded-xl border border-brand-border bg-brand-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm text-brand-text-main">{app.name}</span>
                                <DashboardStatusBadge
                                  status={app.status === 'approved' ? 'success' : app.status === 'rejected' ? 'cancelled' : 'pending'}
                                  label={
                                    app.status === 'approved'
                                      ? language === 'ar' ? 'معتمد تجريبياً' : 'Approved'
                                      : app.status === 'rejected'
                                      ? language === 'ar' ? 'مرفوض' : 'Rejected'
                                      : language === 'ar' ? 'قيد التدقيق' : 'Pending'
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
                              <Button
                                variant="outline"
                                size="sm"
                                startIcon={Eye}
                                onClick={() => setInspectApplicant(app)}
                              >
                                {language === 'ar' ? 'فحص الوثائق' : 'Inspect'}
                              </Button>

                              {app.status === 'pending' && (
                                <Button
                                  variant="primary"
                                  size="sm"
                                  onClick={() => handleApproveApplicant(app.id)}
                                >
                                  {language === 'ar' ? 'اعتماد' : 'Approve'}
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
                            className="p-3.5 rounded-xl border border-brand-border bg-brand-surface space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                                {rep.type}
                              </span>
                              <span className="text-brand-text-muted text-[11px]">{rep.time}</span>
                            </div>
                            <h4 className="font-bold text-brand-text-main">{rep.title}</h4>
                            <p className="text-brand-text-secondary text-[11px]">{rep.reportedReason}</p>
                            <div className="pt-2 border-t border-brand-border flex items-center justify-between">
                              <span className="text-brand-text-muted text-[11px]">بواسطة: {rep.reporter}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setInspectReport(rep)}
                              >
                                {language === 'ar' ? 'مراجعة البلاغ' : 'Review'}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </DashboardSectionCard>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: USERS MANAGEMENT */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إدارة المستخدمين والحسابات' : 'Users Management'}
                  description={
                    language === 'ar'
                      ? 'سجل الحسابات المسجلة من العملاء والفنيين، وإدارة حالات التفعيل والإيقاف المؤقت.'
                      : 'Overview of registered customers and professionals with status controls.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'المستخدمين' : 'Users' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                {/* Filters */}
                <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex-1 min-w-[240px] relative">
                    <Search className="w-4 h-4 text-brand-text-muted absolute start-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'ابحث بالاسم أو البريد أو الهاتف...' : 'Search by name, email, or phone...'}
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="w-full ps-9 pe-4 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={userRoleFilter}
                      onChange={(e) => setUserRoleFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                    >
                      <option value="all">{language === 'ar' ? 'كافة الأدوار' : 'All Roles'}</option>
                      <option value="customer">{language === 'ar' ? 'عملاء فقط' : 'Customers Only'}</option>
                      <option value="professional">{language === 'ar' ? 'فنيون محترفون' : 'Pros Only'}</option>
                    </select>
                  </div>
                </div>

                {/* Users Table */}
                <DashboardSectionCard>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-start">
                      <thead>
                        <tr className="border-b border-brand-border text-brand-text-muted">
                          <th className="py-3 px-3 text-start font-semibold">المستخدم</th>
                          <th className="py-3 px-3 text-start font-semibold">نوع الحساب</th>
                          <th className="py-3 px-3 text-start font-semibold">بيانات الاتصال</th>
                          <th className="py-3 px-3 text-start font-semibold">تاريخ الانضمام</th>
                          <th className="py-3 px-3 text-start font-semibold">الحالة</th>
                          <th className="py-3 px-3 text-start font-semibold">الإجراءات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border">
                        {filteredUsers.map((u) => {
                          const isSuspended = u.status === 'suspended';
                          return (
                            <tr key={u.id} className="hover:bg-brand-bg/50">
                              <td className="py-3 px-3">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs shrink-0">
                                    {u.name.charAt(0)}
                                  </div>
                                  <div>
                                    <span className="font-bold text-brand-text-main block">{u.name}</span>
                                    <span className="text-[10px] text-brand-text-muted">{u.id}</span>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 px-3">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                    u.role === 'professional'
                                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                      : 'bg-blue-500/10 text-brand-blue'
                                  }`}
                                >
                                  {u.role === 'professional' ? 'فني محترف' : 'عميل'}
                                </span>
                              </td>

                              <td className="py-3 px-3">
                                <div className="space-y-0.5">
                                  <span className="text-brand-text-main block">{u.phone}</span>
                                  <span className="text-[10px] text-brand-text-muted block">{u.email}</span>
                                </div>
                              </td>

                              <td className="py-3 px-3 text-brand-text-secondary">{u.joinedAt}</td>

                              <td className="py-3 px-3">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                    isSuspended
                                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                  }`}
                                >
                                  {isSuspended ? 'موقوف' : 'نشط'}
                                </span>
                              </td>

                              <td className="py-3 px-3">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleToggleUserStatus(u.id)}
                                >
                                  {isSuspended ? (
                                    <span className="flex items-center gap-1 text-emerald-600">
                                      <Unlock className="w-3.5 h-3.5" />
                                      {language === 'ar' ? 'تفعيل' : 'Activate'}
                                    </span>
                                  ) : (
                                    <span className="flex items-center gap-1 text-rose-600">
                                      <Lock className="w-3.5 h-3.5" />
                                      {language === 'ar' ? 'إيقاف' : 'Suspend'}
                                    </span>
                                  )}
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </DashboardSectionCard>
              </div>
            )}

            {/* TAB 3: PRO VERIFICATIONS */}
            {activeTab === 'professionals' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'فحص وتوثيق وثائق الفنيين' : 'Pro Verifications'}
                  description={
                    language === 'ar'
                      ? 'مراجعة الهويات الوطنية وصحيفة الحالة الجنائية (الفيش) وشهادات الخبرة لمنح الشارة المعتمدة.'
                      : 'Review ID credentials and criminal records for issuing the verified badge.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'توثيق الفنيين' : 'Pro Verifications' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingVerifications.map((app) => (
                    <div
                      key={app.id}
                      className="p-5 rounded-2xl border border-brand-border bg-brand-surface space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <h3 className="font-bold text-base text-brand-text-main">{app.name}</h3>
                          <p className="text-brand-blue font-semibold text-xs">{app.specialty}</p>
                        </div>
                        <DashboardStatusBadge
                          status={app.status === 'approved' ? 'success' : app.status === 'rejected' ? 'cancelled' : 'pending'}
                          label={
                            app.status === 'approved'
                              ? language === 'ar' ? 'معتمد' : 'Approved'
                              : app.status === 'rejected'
                              ? language === 'ar' ? 'مرفوض' : 'Rejected'
                              : language === 'ar' ? 'قيد التدقيق' : 'Pending'
                          }
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs bg-brand-bg p-3 rounded-xl border border-brand-border">
                        <div>
                          <span className="text-brand-text-muted block">المحافظة:</span>
                          <span className="font-semibold text-brand-text-main">{app.governorate}</span>
                        </div>
                        <div>
                          <span className="text-brand-text-muted block">الخبرة:</span>
                          <span className="font-semibold text-brand-text-main">{app.experienceYears}</span>
                        </div>
                        <div>
                          <span className="text-brand-text-muted block">الرقم القومي:</span>
                          <span className="font-mono text-brand-text-main">{app.nationalId}</span>
                        </div>
                        <div>
                          <span className="text-brand-text-muted block">السجل الجنائي:</span>
                          <span className="font-semibold text-brand-green">{app.policeRecord}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-brand-border">
                        <Button
                          variant="outline"
                          size="sm"
                          startIcon={Eye}
                          onClick={() => setInspectApplicant(app)}
                        >
                          {language === 'ar' ? 'فحص الوثائق' : 'Inspect Files'}
                        </Button>

                        <div className="flex items-center gap-2">
                          {app.status === 'pending' && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRejectApplicant(app.id)}
                              >
                                {language === 'ar' ? 'رفض' : 'Reject'}
                              </Button>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => handleApproveApplicant(app.id)}
                              >
                                {language === 'ar' ? 'اعتماد التوثيق' : 'Approve'}
                              </Button>
                            </>
                          )}
                          {app.status === 'approved' && (
                            <span className="text-xs font-bold text-brand-green flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              {language === 'ar' ? 'تم منح الشارة' : 'Badge Issued'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: SERVICE REQUESTS */}
            {activeTab === 'service-requests' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إدارة ومراقبة طلبات الخدمات' : 'Service Requests Oversight'}
                  description={
                    language === 'ar'
                      ? 'متابعة كافة طلبات الصيانة المفتوحة من العملاء، ونسب العروض المقدمة وتوافقها مع معايير المنصة.'
                      : 'Audit open service requests and provider response rates.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'طلبات الخدمات' : 'Service Requests' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="space-y-3">
                  {serviceRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 rounded-xl border border-brand-border bg-brand-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-brand-text-main">{req.title}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-brand-blue">
                            {req.category}
                          </span>
                        </div>
                        <p className="text-brand-text-secondary text-[11px]">{req.description}</p>
                        <div className="flex items-center gap-3 text-brand-text-muted text-[10px]">
                          <span>{req.city}</span>
                          <span>•</span>
                          <span>عروض الأسعار: {req.offersCount || 0}</span>
                          <span>•</span>
                          <span>الميزانية: {req.budgetEgp || 350} ج.م</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <DashboardStatusBadge status={req.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: MARKETPLACE LISTINGS */}
            {activeTab === 'marketplace-listings' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'تدقيق إعلانات سوق المستعمل' : 'Marketplace Moderation'}
                  description={
                    language === 'ar'
                      ? 'مراجعة المنتجات المستعملة المنشورة والأسعار لمنع الإعلانات الاحتيالية أو المخالفة.'
                      : 'Review listings for compliance and safety standards.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'سوق المستعمل' : 'Marketplace' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {marketplaceListings.map((item) => {
                    const isHidden = item.status === 'hidden';
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl border border-brand-border bg-brand-surface flex items-start gap-4"
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-brand-border">
                          <AppImage
                            src={item.thumbnail || item.image || item.images?.[0] || '/images/products/appliance_1.webp'}
                            alt={item.title}
                            fit="cover"
                            fallbackIcon={ShoppingBag}
                          />
                        </div>
                        <div className="flex-1 space-y-1 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-bg text-brand-text-secondary border border-brand-border">
                              {item.category}
                            </span>
                            <span className="font-bold text-brand-navy dark:text-blue-400">
                              {item.price} ج.م
                            </span>
                          </div>
                          <h4 className="font-bold text-sm text-brand-text-main line-clamp-1">{item.title}</h4>
                          <p className="text-brand-text-muted text-[11px]">{item.location} • {item.createdAt}</p>

                          <div className="flex items-center justify-between pt-2 border-t border-brand-border">
                            <span className="text-[10px] text-brand-text-muted">المشاهدات: {item.viewsCount || 12}</span>
                            {isHidden ? (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleApproveListing(item.id)}
                              >
                                {language === 'ar' ? 'إلغاء الحجب ونشر' : 'Unhide'}
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleHideListing(item.id)}
                              >
                                <span className="text-rose-600">
                                  {language === 'ar' ? 'حجب الإعلان' : 'Hide'}
                                </span>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 6: REPORTS & COMPLAINTS */}
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إدارة البلاغات والشكاوى' : 'Reports & Moderation'}
                  description={
                    language === 'ar'
                      ? 'التعامل مع بلاغات السلوك المشبوه والأسعار الوهمية وضمان أمان المجتمع.'
                      : 'Handle suspicious behavior and safety flags.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'البلاغات' : 'Reports' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="space-y-3">
                  {demoReports.map((rep) => (
                    <div
                      key={rep.id}
                      className="p-5 rounded-2xl border border-brand-border bg-brand-surface space-y-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                          {rep.type}
                        </span>
                        <DashboardStatusBadge
                          status={rep.status === 'resolved' ? 'success' : rep.status === 'dismissed' ? 'cancelled' : 'pending'}
                          label={
                            rep.status === 'resolved'
                              ? language === 'ar' ? 'تمت المعالجة' : 'Resolved'
                              : rep.status === 'dismissed'
                              ? language === 'ar' ? 'محفوظ' : 'Dismissed'
                              : language === 'ar' ? 'قيد المتابعة' : 'Pending'
                          }
                        />
                      </div>

                      <h3 className="font-bold text-sm text-brand-text-main">{rep.title}</h3>
                      <p className="text-brand-text-secondary leading-relaxed bg-brand-bg p-3 rounded-xl border border-brand-border">
                        سبب البلاغ: {rep.reportedReason}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-brand-border text-brand-text-muted">
                        <span>مقدم البلاغ: {rep.reporter} • {rep.time}</span>
                        {rep.status === 'pending' && (
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDismissReport(rep.id)}
                            >
                              {language === 'ar' ? 'حفظ لعدم الكفاية' : 'Dismiss'}
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleResolveReport(rep.id)}
                            >
                              {language === 'ar' ? 'معالجة واتخاذ إجراء' : 'Resolve'}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 7: CATEGORIES & PRICING */}
            {activeTab === 'categories' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إدارة الأقسام ونسب العمولة' : 'Categories & Pricing'}
                  description={
                    language === 'ar'
                      ? 'التحكم في فئات الخدمات وأقسام سوق المستعمل ونسب عمولة المنصة.'
                      : 'Configure marketplace categories and fee structures.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'الأقسام' : 'Categories' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <DashboardSectionCard>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-start">
                      <thead>
                        <tr className="border-b border-brand-border text-brand-text-muted">
                          <th className="py-3 px-3 text-start font-semibold">القسم</th>
                          <th className="py-3 px-3 text-start font-semibold">المجال</th>
                          <th className="py-3 px-3 text-start font-semibold">نسبة المنصة</th>
                          <th className="py-3 px-3 text-start font-semibold">الحالة</th>
                          <th className="py-3 px-3 text-start font-semibold">التحكم</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border">
                        {platformCategories.map((c) => (
                          <tr key={c.id} className="hover:bg-brand-bg/50">
                            <td className="py-3 px-3 font-bold text-brand-text-main">
                              {c.nameAr}
                            </td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-0.5 rounded-full bg-brand-bg text-brand-text-secondary border border-brand-border text-[10px]">
                                {c.type === 'service' ? 'خدمات منزلية' : 'سوق المستعمل'}
                              </span>
                            </td>
                            <td className="py-3 px-3 font-bold text-brand-navy dark:text-blue-400">
                              {c.commission}
                            </td>
                            <td className="py-3 px-3">
                              <span
                                className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                  c.active
                                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                    : 'bg-gray-100 text-gray-500'
                                }`}
                              >
                                {c.active ? 'نشط' : 'معطل'}
                              </span>
                            </td>
                            <td className="py-3 px-3">
                              <button
                                type="button"
                                onClick={() => handleToggleCategory(c.id)}
                                className="text-xs font-semibold text-brand-blue hover:underline"
                              >
                                {c.active ? 'تعطيل مؤقت' : 'تفعيل'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DashboardSectionCard>
              </div>
            )}

            {/* TAB 8: SYSTEM SETTINGS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إعدادات النظام العامة' : 'System Settings'}
                  description={
                    language === 'ar'
                      ? 'التحكم في سمة الواجهة، لغة المنصة، وإعادة ضبط بيئة العرض التجريبية.'
                      : 'Configure platform parameters, theme, and demo persistence.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'إعدادات النظام' : 'Settings' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Theme & Language */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'سمة الواجهة واللغة' : 'Appearance & Language'}
                    subtitle={language === 'ar' ? 'تبديل المظهر الداكن واللغة الفعالة' : 'Theme and language controls'}
                  >
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <div className="space-y-0.5">
                          <span className="font-bold text-brand-text-main block">
                            {language === 'ar' ? 'الوضع الليلي (Dark Mode):' : 'Dark Mode:'}
                          </span>
                          <span className="text-brand-text-muted text-[11px]">
                            {theme === 'dark' ? 'الوضع الداكن مفعل' : 'الوضع الفاتح مفعل'}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          startIcon={theme === 'dark' ? Sun : Moon}
                          onClick={toggleTheme}
                        >
                          {theme === 'dark' ? 'تبديل للفاتح' : 'تبديل للداكن'}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <div className="space-y-0.5">
                          <span className="font-bold text-brand-text-main block">
                            {language === 'ar' ? 'لغة الواجهة الرئيسية:' : 'Platform Language:'}
                          </span>
                          <span className="text-brand-text-muted text-[11px]">
                            {language === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                        >
                          {language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
                        </Button>
                      </div>
                    </div>
                  </DashboardSectionCard>

                  {/* Platform Safeguards */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'صمامات الأمان والتشغيل' : 'Platform Operations'}
                    subtitle={language === 'ar' ? 'ضوابط التحقق التلقائي والتشغيل التجريبي' : 'Operational toggles'}
                  >
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <span className="text-brand-text-main font-semibold">
                          فحص أوتوماتيكي للكلمات غير اللائقة في وصف السلع
                        </span>
                        <input type="checkbox" defaultChecked className="rounded accent-brand-blue w-4 h-4" />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <span className="text-brand-text-main font-semibold">
                          إلزام الفنيين برفع شهادة السجل الجنائي عند التسجيل
                        </span>
                        <input type="checkbox" defaultChecked className="rounded accent-brand-blue w-4 h-4" />
                      </div>
                    </div>
                  </DashboardSectionCard>

                  {/* Reset Demo State */}
                  <div className="col-span-full p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-wrap items-center justify-between gap-4 text-xs text-rose-700 dark:text-rose-400">
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm">استعادة البيانات الافتراضية لمنظومة قريب</h4>
                      <p className="text-brand-text-secondary leading-relaxed">
                        يمسح كافة عمليات الحجز والعروض المقدمة والإعلانات والرسائل المستحدثة ويعيد التطبيق إلى حالته النظيفة.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        resetDemoData();
                        setServiceRequests(getUserRequests());
                        setMarketplaceListings(getUserListings());
                        showToast(language === 'ar' ? 'تمت استعادة البيانات بنجاح' : 'Reset complete');
                      }}
                    >
                      <RotateCcw className="w-3.5 h-3.5 me-1" />
                      {language === 'ar' ? 'استعادة الحالة الافتراضية' : 'Reset Platform Demo'}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* INSPECT APPLICANT MODAL */}
            {inspectApplicant && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-brand-surface border border-brand-border rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-bold text-base text-brand-text-main">
                      {language === 'ar' ? 'تدقيق وثائق التوثيق للفني' : 'Inspect Pro Credentials'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setInspectApplicant(null)}
                      className="text-brand-text-muted hover:text-brand-text-main"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1">
                      <span className="font-bold text-brand-text-main block">{inspectApplicant.name}</span>
                      <span className="text-brand-blue font-semibold block">{inspectApplicant.specialty}</span>
                      <span className="text-brand-text-muted text-[11px] block">{inspectApplicant.governorate}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1">
                        <span className="text-brand-text-muted block text-[11px]">الرقم القومي المدقق:</span>
                        <span className="font-mono font-bold text-brand-text-main">{inspectApplicant.nationalId}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1">
                        <span className="text-brand-text-muted block text-[11px]">سنوات الخبرة:</span>
                        <span className="font-bold text-brand-text-main">{inspectApplicant.experienceYears}</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-400 space-y-1">
                      <span className="font-bold block">نتيجة الفحص الجنائي:</span>
                      <span className="block text-[11px]">{inspectApplicant.policeRecord}</span>
                    </div>

                    <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-2">
                      <span className="font-bold text-brand-text-main block">صور الوثائق المرفوعة (محاكاة):</span>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-[10px] text-gray-500 font-mono">
                          بطاقة الرقم القومي (وجهان)
                        </div>
                        <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-[10px] text-gray-500 font-mono">
                          صحيفة الحالة الجنائية (الفيش)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-border">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRejectApplicant(inspectApplicant.id)}
                    >
                      {language === 'ar' ? 'طلب استكمال وثائق' : 'Request More Info'}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleApproveApplicant(inspectApplicant.id)}
                    >
                      {language === 'ar' ? 'اعتماد ومنح الشارة' : 'Approve & Issue Badge'}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* REVIEW REPORT MODAL */}
            {inspectReport && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-brand-surface border border-brand-border rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-bold text-base text-brand-text-main">
                      {language === 'ar' ? 'مراجعة تفاصيل البلاغ' : 'Review Report Details'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setInspectReport(null)}
                      className="text-brand-text-muted hover:text-brand-text-main"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                        {inspectReport.type}
                      </span>
                      <h4 className="font-bold text-brand-text-main text-sm mt-1">{inspectReport.title}</h4>
                      <p className="text-brand-text-secondary text-[11px] leading-relaxed">
                        {inspectReport.reportedReason}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-brand-text-muted text-[11px]">
                      <span>مقدم البلاغ: {inspectReport.reporter}</span>
                      <span>التوقيت: {inspectReport.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-border">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDismissReport(inspectReport.id)}
                    >
                      {language === 'ar' ? 'حفظ لعدم الكفاية' : 'Dismiss'}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleResolveReport(inspectReport.id)}
                    >
                      {language === 'ar' ? 'تأكيد المعالجة وإغلاق' : 'Resolve & Close'}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }}
    </DashboardLayout>
  );
}
