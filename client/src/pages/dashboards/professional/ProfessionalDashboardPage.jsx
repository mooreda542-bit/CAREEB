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
import {
  getUserRequests,
  getUserOffers,
  getUserBookings,
  getProProfile,
  updateProProfile,
  submitProOffer,
  withdrawProOffer,
  completeBooking,
  getConversations,
  sendDemoMessage,
  resetDemoData,
} from '../../../data/mockData';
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
  Search,
  Filter,
  Send,
  X,
  Phone,
  Check,
  RotateCcw,
  Sun,
  Moon,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';

export function ProfessionalDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, isRTL, setLanguage } = useDirection();
  const { theme, toggleTheme } = useTheme();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');
  const [proOnline, setProOnline] = useState(true);

  // Reactive state from mockData
  const [proProfile, setProProfile] = useState(() => getProProfile());
  const [availableRequests, setAvailableRequests] = useState(() => getUserRequests());
  const [myOffers, setMyOffers] = useState(() => getUserOffers());
  const [myBookings, setMyBookings] = useState(() => getUserBookings());
  const [conversations, setConversations] = useState(() => getConversations());
  const [selectedConvId, setSelectedConvId] = useState(() => getConversations()[0]?.id || null);
  const [chatInput, setChatInput] = useState('');

  // Modals & form states
  const [offerModalJob, setOfferModalJob] = useState(null);
  const [offerForm, setOfferForm] = useState({
    proposedPriceEgp: '',
    estimatedDurationAr: 'ساعتان تقريباً',
    arrivalTimeAr: 'اليوم خلال ٣ ساعات',
    description: 'جاهز للحضور ومعي كافة معدات الفحص وقطع الغيار الأصلية.',
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editProfileForm, setEditProfileForm] = useState({
    name: proProfile.name || '',
    titleAr: proProfile.titleAr || '',
    hourlyRateEgp: proProfile.hourlyRateEgp || 250,
    responseTimeAr: proProfile.responseTimeAr || 'خلال ١٥ دقيقة',
    bio: proProfile.bio || '',
  });

  // Filter & Search states
  const [jobSearch, setJobSearch] = useState('');
  const [jobCategoryFilter, setJobCategoryFilter] = useState('all');
  const [jobUrgencyFilter, setJobUrgencyFilter] = useState('all');

  // Schedule selected date tab
  const [scheduleDay, setScheduleDay] = useState('today'); // 'today' | 'tomorrow' | 'week'

  // Toast auto-clear
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  const reloadData = () => {
    setProProfile(getProProfile());
    setAvailableRequests(getUserRequests());
    setMyOffers(getUserOffers());
    setMyBookings(getUserBookings());
    setConversations(getConversations());
  };

  // Open Offer Modal
  const handleOpenOfferModal = (job) => {
    setOfferModalJob(job);
    setOfferForm({
      proposedPriceEgp: job.budgetEgp ? String(job.budgetEgp) : '350',
      estimatedDurationAr: 'ساعتان تقريباً',
      arrivalTimeAr: 'اليوم خلال ساعتين',
      description: 'فني معتمد خبرة ١٢ عاماً، سأقوم بالفحص الشامل مع ضمان ٣٠ يوماً على الإصلاح.',
    });
  };

  // Submit Offer Handler
  const handleSendOffer = (e) => {
    e.preventDefault();
    if (!offerModalJob || !offerForm.proposedPriceEgp) return;

    submitProOffer({
      requestId: offerModalJob.id,
      proposedPriceEgp: offerForm.proposedPriceEgp,
      estimatedDurationAr: offerForm.estimatedDurationAr,
      arrivalTimeAr: offerForm.arrivalTimeAr,
      description: offerForm.description,
    });

    reloadData();
    setOfferModalJob(null);
    showToast(
      language === 'ar'
        ? 'تم إرسال عرض سعرك بنجاح إلى العميل! 🚀'
        : 'Offer submitted successfully to the customer!'
    );
  };

  // Withdraw Offer Handler
  const handleWithdrawOffer = (offerId) => {
    withdrawProOffer(offerId);
    reloadData();
    showToast(
      language === 'ar' ? 'تم سحب عرض السعر.' : 'Offer withdrawn.'
    );
  };

  // Complete Booking Handler
  const handleCompleteJob = (bookingId) => {
    completeBooking(bookingId);
    reloadData();
    showToast(
      language === 'ar'
        ? 'تم تحديد المهمة كمكتملة بنجاح! أحسنت عملك 🎉'
        : 'Job marked as completed successfully!'
    );
  };

  // Save Profile Handler
  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProProfile(editProfileForm);
    reloadData();
    setProfileModalOpen(false);
    showToast(
      language === 'ar' ? 'تم تحديث بيانات ملفك المهني بنجاح.' : 'Profile updated successfully.'
    );
  };

  // Send Chat Message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !selectedConvId) return;
    sendDemoMessage(selectedConvId, chatInput.trim());
    setChatInput('');
    reloadData();
  };

  // Filter available requests
  const filteredAvailableRequests = availableRequests.filter((req) => {
    if (req.status === 'cancelled') return false;
    const matchesSearch =
      (req.title && req.title.toLowerCase().includes(jobSearch.toLowerCase())) ||
      (req.description && req.description.toLowerCase().includes(jobSearch.toLowerCase())) ||
      (req.city && req.city.toLowerCase().includes(jobSearch.toLowerCase()));
    const matchesCategory =
      jobCategoryFilter === 'all' || req.category === jobCategoryFilter;
    const matchesUrgency =
      jobUrgencyFilter === 'all' || req.urgency === jobUrgencyFilter;
    return matchesSearch && matchesCategory && matchesUrgency;
  });

  // Calculate earnings summary
  const completedJobsList = myBookings.filter((b) => b.status === 'completed');
  const activeJobsList = myBookings.filter((b) => b.status === 'scheduled' || b.status === 'in_progress');
  const totalEarnings = completedJobsList.reduce((acc, curr) => acc + (Number(curr.priceEgp) || 350), 4250);

  return (
    <DashboardLayout
      currentRole="professional"
      onSwitchRole={onSwitchRole}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onNavigateSite={onNavigate}
    >
      {({ searchQuery }) => {
        return (
          <div className="space-y-8 animate-in fade-in duration-150">
            {/* DEMO NOTICE BANNER */}
            <div className="px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-3 text-xs text-amber-700 dark:text-amber-400">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
                <span className="font-semibold">
                  {language === 'ar'
                    ? 'بيئة عرض تجريبية (DEMO): جميع العروض المقدمة والتغييرات تحفظ محلياً في متصفحك.'
                    : 'Interactive Demo Mode: All submitted bids and profile updates persist in local storage.'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  reloadData();
                  showToast(language === 'ar' ? 'تمت استعادة البيانات الافتراضية' : 'Demo data reset');
                }}
                className="hover:underline font-bold shrink-0 text-brand-blue"
              >
                {language === 'ar' ? 'استعادة البيانات' : 'Reset Data'}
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
                  title={language === 'ar' ? `أهلاً ${proProfile.name} ⚡` : `Welcome, ${proProfile.nameEn || proProfile.name} ⚡`}
                  description={
                    language === 'ar'
                      ? 'تابع الطلبات المتاحة في نطاق تغطيتك، قدم عروض الأسعار، وأدر جدول حجوزاتك اليومية.'
                      : 'Manage jobs in your coverage area, submit quotes, and track bookings.'
                  }
                  action={
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const nextState = !proOnline;
                          setProOnline(nextState);
                          showToast(
                            nextState
                              ? language === 'ar' ? 'أنت الآن متصل وتستقبل طلبات الصيانة' : 'You are now Online'
                              : language === 'ar' ? 'أنت الآن غير متصل' : 'You are now Offline'
                          );
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
                          proOnline
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            : 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${proOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`}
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
                    label={language === 'ar' ? 'طلبات صيانة متاحة الآن' : 'Live Requests Nearby'}
                    value={filteredAvailableRequests.length}
                    icon={Compass}
                    trend="+3 اليوم"
                    trendDirection="up"
                    helperText={language === 'ar' ? 'في نطاق القاهرة والتجمع' : 'In your coverage zone'}
                    iconBgColor="bg-brand-blue-light text-brand-blue"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'عروض أسعار قيد الانتظار' : 'Submitted Offers'}
                    value={myOffers.filter((o) => o.status === 'pending').length}
                    icon={Tag}
                    helperText={language === 'ar' ? 'بانتظار رد العميل' : 'Awaiting client reply'}
                    iconBgColor="bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'المهام والحجوزات الحالية' : 'Active Tasks'}
                    value={activeJobsList.length}
                    icon={Briefcase}
                    trend="مجدولة اليوم"
                    trendDirection="up"
                    helperText={language === 'ar' ? 'مواعيد مؤكدة' : 'Confirmed bookings'}
                    iconBgColor="bg-brand-green-light text-brand-green"
                  />
                  <DashboardStatCard
                    label={language === 'ar' ? 'تقييم رضا العملاء' : 'Customer Rating'}
                    value={`${proProfile.rating || 4.9} ★`}
                    icon={Star}
                    trend={`${proProfile.reviewsCount || 168} تقييم`}
                    trendDirection="up"
                    helperText={language === 'ar' ? 'نسبة رد ٩٩٪' : '99% response rate'}
                    iconBgColor="bg-amber-500/10 text-amber-500"
                  />
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                  {/* Available Jobs Feed (7 cols) */}
                  <div className="lg:col-span-7">
                    <DashboardSectionCard
                      title={language === 'ar' ? 'أحدث طلبات الصيانة المتاحة' : 'Latest Available Requests'}
                      subtitle={language === 'ar' ? 'فرص عمل حقيقية تتطلب فنيين متخصصين' : 'Active client requests awaiting your bid'}
                      action={
                        <Button
                          variant="ghost"
                          size="sm"
                          endIcon={ArrowIcon}
                          onClick={() => setActiveTab('available-requests')}
                        >
                          {language === 'ar' ? 'عرض كافة الطلبات' : 'View all'}
                        </Button>
                      }
                    >
                      <div className="space-y-3">
                        {filteredAvailableRequests.slice(0, 3).map((job) => {
                          const hasBid = myOffers.some((o) => o.requestId === job.id && o.status === 'pending');
                          return (
                            <div
                              key={job.id}
                              className="p-4 rounded-xl border border-brand-border bg-brand-surface hover:border-brand-blue/30 transition-all space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-brand-blue-light text-brand-blue">
                                  {job.category}
                                </span>
                                <span className="text-[11px] text-brand-text-muted flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {job.createdAt || 'الآن'}
                                </span>
                              </div>

                              <h4 className="font-bold text-sm text-brand-text-main">
                                {job.title}
                              </h4>

                              <p className="text-xs text-brand-text-secondary line-clamp-2">
                                {job.description}
                              </p>

                              <div className="flex items-center justify-between text-xs text-brand-text-secondary pt-1">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-brand-text-muted" />
                                  {job.city || 'القاهرة'} {job.district ? `• ${job.district}` : ''}
                                </span>
                                <span className="font-bold text-brand-navy dark:text-blue-400">
                                  الميزانية: {job.budgetEgp || 350} ج.م
                                </span>
                              </div>

                              <div className="pt-2 border-t border-brand-border flex items-center justify-between">
                                <span className="text-[11px] font-semibold text-rose-500">
                                  {job.urgency === 'urgent' || job.urgency === 'عاجل' ? '⚠️ عاجل خلال ساعتين' : 'مجدول'}
                                </span>
                                {hasBid ? (
                                  <span className="text-xs font-bold text-brand-green flex items-center gap-1">
                                    <Check className="w-3.5 h-3.5" />
                                    {language === 'ar' ? 'تم تقديم عرضك' : 'Bid Submitted'}
                                  </span>
                                ) : (
                                  <Button
                                    variant="primary"
                                    size="sm"
                                    endIcon={ArrowIcon}
                                    onClick={() => handleOpenOfferModal(job)}
                                  >
                                    {language === 'ar' ? 'تقديم عرض سعر' : 'Submit Offer'}
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </DashboardSectionCard>
                  </div>

                  {/* Profile Performance & Quick Actions (5 cols) */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Pro Profile Snapshot */}
                    <DashboardSectionCard
                      title={language === 'ar' ? 'الملف المهني ومناطق العمل' : 'Professional Profile'}
                      subtitle={language === 'ar' ? 'بيانات الظهور للعملاء' : 'Your public representation'}
                    >
                      <div className="space-y-4 text-xs">
                        <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-brand-text-muted">{language === 'ar' ? 'التخصص الرئيسي:' : 'Specialty:'}</span>
                            <span className="font-bold text-brand-text-main">{proProfile.titleAr}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-brand-text-muted">{language === 'ar' ? 'متوسط سرعة الرد:' : 'Avg. Response:'}</span>
                            <span className="font-bold text-brand-green">{proProfile.responseTimeAr}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-brand-text-muted">{language === 'ar' ? 'الأجر المبدئي المقترح:' : 'Hourly Estimate:'}</span>
                            <span className="font-bold text-brand-blue">{proProfile.hourlyRateEgp} ج.م / ساعة</span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="font-semibold text-brand-text-main block">
                            {language === 'ar' ? 'مناطق التغطية المعتمدة:' : 'Coverage Areas:'}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {(proProfile.serviceAreas || ['التجمع الخامس', 'المعادي', 'مدينة نصر']).map((area) => (
                              <span key={area} className="px-2 py-0.5 rounded bg-brand-bg text-brand-text-secondary text-[11px] border border-brand-border">
                                {area}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          fullWidth
                          size="sm"
                          onClick={() => {
                            setEditProfileForm({
                              name: proProfile.name || '',
                              titleAr: proProfile.titleAr || '',
                              hourlyRateEgp: proProfile.hourlyRateEgp || 250,
                              responseTimeAr: proProfile.responseTimeAr || 'خلال ١٥ دقيقة',
                              bio: proProfile.bio || '',
                            });
                            setProfileModalOpen(true);
                          }}
                        >
                          {language === 'ar' ? 'تعديل بيانات الملف المهني' : 'Edit Professional Profile'}
                        </Button>
                      </div>
                    </DashboardSectionCard>

                    {/* Pro Quality Standards Notice */}
                    <div className="p-4 rounded-2xl bg-brand-green-light/40 border border-emerald-500/20 space-y-2 text-xs text-brand-text-main">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
                        <h4 className="font-bold text-xs text-brand-navy dark:text-emerald-400">
                          {language === 'ar' ? 'ميثاق الجودة للفنيين المعتمدين' : 'QAREEB Pro Quality Standards'}
                        </h4>
                      </div>
                      <p className="text-brand-text-secondary leading-relaxed">
                        {language === 'ar'
                          ? 'الالتزام بموعد الحضور المحدد وتقديم ضمان ٣٠ يوماً على الصيانة يرفع ترتيبك في نتائج البحث ويزيد فرص تلقيك للطلبات بنسبة ٧٠٪.'
                          : 'On-time arrival and providing a 30-day work warranty boost your ranking and customer leads by 70%.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: AVAILABLE REQUESTS */}
            {activeTab === 'available-requests' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'طلبات الصيانة المتاحة بالقرب منك' : 'Available Requests Nearby'}
                  description={
                    language === 'ar'
                      ? 'تصفح طلبات العملاء الحية في القاهرة الكبرى وقدم عروض أسعار منافسة.'
                      : 'Browse live customer requests and submit competitive quotes.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'الطلبات المتاحة' : 'Available Requests' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                {/* Filters Bar */}
                <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex-1 min-w-[240px] relative">
                    <Search className="w-4 h-4 text-brand-text-muted absolute start-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'ابحث في تفاصيل المشكلة أو المنطقة...' : 'Search problem or location...'}
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                      className="w-full ps-9 pe-4 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={jobCategoryFilter}
                      onChange={(e) => setJobCategoryFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                    >
                      <option value="all">{language === 'ar' ? 'كافة التخصصات' : 'All Categories'}</option>
                      <option value="تكييف وتبريد">{language === 'ar' ? 'تكييف وتبريد' : 'Air Conditioning'}</option>
                      <option value="سباكة">{language === 'ar' ? 'سباكة' : 'Plumbing'}</option>
                      <option value="كهرباء">{language === 'ar' ? 'كهرباء' : 'Electrical'}</option>
                      <option value="نجارة">{language === 'ar' ? 'نجارة' : 'Carpentry'}</option>
                    </select>

                    <select
                      value={jobUrgencyFilter}
                      onChange={(e) => setJobUrgencyFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                    >
                      <option value="all">{language === 'ar' ? 'كل درجات الأولوية' : 'All Urgency'}</option>
                      <option value="urgent">{language === 'ar' ? 'عاجل فقط' : 'Urgent Only'}</option>
                      <option value="normal">{language === 'ar' ? 'مجدول عادي' : 'Scheduled'}</option>
                    </select>
                  </div>
                </div>

                {/* Job Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredAvailableRequests.length === 0 ? (
                    <div className="col-span-full">
                      <DashboardSectionCard>
                        <DashboardEmptyState
                          icon={Compass}
                          title={language === 'ar' ? 'لا توجد طلبات تطابق بحثك حالياً' : 'No matching requests found'}
                          description={language === 'ar' ? 'جرب تغيير شروط الفلترة أو التخصص.' : 'Try adjusting your filters or search keywords.'}
                          actionLabel={language === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
                          onAction={() => {
                            setJobSearch('');
                            setJobCategoryFilter('all');
                            setJobUrgencyFilter('all');
                          }}
                        />
                      </DashboardSectionCard>
                    </div>
                  ) : (
                    filteredAvailableRequests.map((job) => {
                      const hasBid = myOffers.some((o) => o.requestId === job.id && o.status === 'pending');
                      return (
                        <div
                          key={job.id}
                          className="p-5 rounded-2xl border border-brand-border bg-brand-surface hover:border-brand-blue/30 transition-all flex flex-col justify-between space-y-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-blue-light text-brand-blue">
                                {job.category}
                              </span>
                              <span className="text-xs text-brand-text-muted flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {job.createdAt || 'الآن'}
                              </span>
                            </div>

                            <h3 className="font-bold text-base text-brand-text-main">
                              {job.title}
                            </h3>

                            <p className="text-xs text-brand-text-secondary leading-relaxed">
                              {job.description}
                            </p>

                            <div className="flex items-center justify-between text-xs text-brand-text-muted pt-2 border-t border-brand-border">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-brand-text-muted" />
                                {job.city || 'القاهرة'} {job.district ? `• ${job.district}` : ''}
                              </span>
                              <span className="font-bold text-brand-navy dark:text-blue-400">
                                {job.budgetEgp ? `الميزانية: ${job.budgetEgp} ج.م` : 'ميزانية تفاوضية'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-brand-border">
                            <span className="text-xs font-bold text-rose-500">
                              {job.urgency === 'urgent' || job.urgency === 'عاجل' ? '🔥 عاجل اليوم' : 'مجدول'}
                            </span>
                            {hasBid ? (
                              <span className="text-xs font-bold text-brand-green flex items-center gap-1">
                                <Check className="w-4 h-4" />
                                {language === 'ar' ? 'تم تقديم عرضك' : 'Bid Submitted'}
                              </span>
                            ) : (
                              <Button
                                variant="primary"
                                size="sm"
                                endIcon={ArrowIcon}
                                onClick={() => handleOpenOfferModal(job)}
                              >
                                {language === 'ar' ? 'تقديم عرض سعر' : 'Submit Offer'}
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SUBMITTED OFFERS */}
            {activeTab === 'submitted-offers' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'عروضي المقدمة للعملاء' : 'My Submitted Offers'}
                  description={
                    language === 'ar'
                      ? 'متابعة حالة عروض الأسعار التي قدمتها لطلبات الصيانة وسحب أي عرض عند الحاجة.'
                      : 'Track the status of quotes you submitted to clients.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'العروض المقدمة' : 'Submitted Offers' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="space-y-4">
                  {myOffers.length === 0 ? (
                    <DashboardSectionCard>
                      <DashboardEmptyState
                        icon={Tag}
                        title={language === 'ar' ? 'لم تقدم أي عروض أسعار بعد' : 'No submitted offers yet'}
                        description={language === 'ar' ? 'تصفح الطلبات المتاحة وقدم عرضك الأول للعملاء.' : 'Browse open requests and submit your first bid.'}
                        actionLabel={language === 'ar' ? 'استعراض الطلبات المتاحة' : 'Browse Requests'}
                        onAction={() => setActiveTab('available-requests')}
                      />
                    </DashboardSectionCard>
                  ) : (
                    myOffers.map((offer) => {
                      const relatedRequest = availableRequests.find((r) => r.id === offer.requestId);
                      const isPending = offer.status === 'pending';
                      const isAccepted = offer.status === 'accepted';
                      const isWithdrawn = offer.status === 'withdrawn';

                      return (
                        <div
                          key={offer.id}
                          className="p-5 rounded-2xl border border-brand-border bg-brand-surface space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-brand-blue-light text-brand-blue">
                                {offer.proSpecialty || 'صيانة'}
                              </span>
                              <h3 className="font-bold text-base text-brand-text-main">
                                {relatedRequest ? relatedRequest.title : 'طلب صيانة منزلية'}
                              </h3>
                            </div>
                            <DashboardStatusBadge status={offer.status} />
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-brand-bg p-3 rounded-xl border border-brand-border">
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'السعر المقترح:' : 'Price:'}</span>
                              <span className="font-bold text-brand-navy dark:text-blue-400">{offer.proposedPriceEgp} ج.م</span>
                            </div>
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'المدة المقدرة:' : 'Duration:'}</span>
                              <span className="font-semibold text-brand-text-main">{offer.estimatedDurationAr}</span>
                            </div>
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'موعد الوصول:' : 'Arrival:'}</span>
                              <span className="font-semibold text-brand-text-main">{offer.arrivalTimeAr}</span>
                            </div>
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'الضمان المقدم:' : 'Warranty:'}</span>
                              <span className="font-bold text-brand-green">٣٠ يوماً معتمد</span>
                            </div>
                          </div>

                          <p className="text-xs text-brand-text-secondary leading-relaxed bg-brand-bg/50 p-2.5 rounded-lg">
                            {offer.description}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-brand-border">
                            <span className="text-xs text-brand-text-muted">
                              {language === 'ar' ? `رقم العرض: ${offer.id}` : `Offer ID: ${offer.id}`}
                            </span>

                            {isPending && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleWithdrawOffer(offer.id)}
                              >
                                {language === 'ar' ? 'سحب العرض' : 'Withdraw Offer'}
                              </Button>
                            )}
                            {isAccepted && (
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setActiveTab('my-jobs')}
                              >
                                {language === 'ar' ? 'الانتقال للمهام النشطة' : 'View in Active Jobs'}
                              </Button>
                            )}
                            {isWithdrawn && (
                              <span className="text-xs font-semibold text-gray-400">
                                {language === 'ar' ? 'تم سحب هذا العرض' : 'Offer withdrawn'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: MY ACTIVE JOBS */}
            {activeTab === 'my-jobs' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'المهام والحجوزات الحالية' : 'My Active Jobs'}
                  description={
                    language === 'ar'
                      ? 'متابعة مواعيد الزيارات الميدانية المقبولة وتحديث مراحل الإنجاز وتسليم الضمان.'
                      : 'Track accepted client bookings and update task milestones.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'المهام الحالية' : 'Active Jobs' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="space-y-4">
                  {myBookings.length === 0 ? (
                    <DashboardSectionCard>
                      <DashboardEmptyState
                        icon={Briefcase}
                        title={language === 'ar' ? 'لا توجد مهام أو حجوزات نشطة حالياً' : 'No active jobs yet'}
                        description={language === 'ar' ? 'عندما يقبل العميل أحد عروض أسعارك، سيظهر الحجز هنا مباشرة.' : 'Accepted bids will appear here automatically.'}
                        actionLabel={language === 'ar' ? 'تقديم عروض جديدة' : 'Submit Offers'}
                        onAction={() => setActiveTab('available-requests')}
                      />
                    </DashboardSectionCard>
                  ) : (
                    myBookings.map((booking) => {
                      const isDone = booking.status === 'completed';
                      const isCancelled = booking.status === 'cancelled';

                      return (
                        <div
                          key={booking.id}
                          className="p-5 rounded-2xl border border-brand-border bg-brand-surface space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-brand-green-light text-brand-green">
                                {booking.category}
                              </span>
                              <h3 className="font-bold text-base text-brand-text-main">
                                {booking.title}
                              </h3>
                            </div>
                            <DashboardStatusBadge status={booking.status} />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-brand-bg p-3.5 rounded-xl border border-brand-border">
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'الموقع والعنوان:' : 'Location:'}</span>
                              <span className="font-semibold text-brand-text-main flex items-center gap-1 mt-0.5">
                                <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                                {booking.location}
                              </span>
                            </div>
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'موعد الزيارة:' : 'Scheduled Date:'}</span>
                              <span className="font-semibold text-brand-text-main flex items-center gap-1 mt-0.5">
                                <Calendar className="w-3.5 h-3.5 text-brand-green" />
                                {booking.scheduledDateAr}
                              </span>
                            </div>
                            <div>
                              <span className="text-brand-text-muted block">{language === 'ar' ? 'قيمة الخدمة المستحقة:' : 'Due Amount:'}</span>
                              <span className="font-bold text-brand-navy dark:text-blue-400 mt-0.5 block">
                                {booking.priceEgp} ج.م نقداً عند الإنجاز
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-border">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-brand-text-muted">
                                هاتف العميل: 010 6589 1142
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveTab('messages')}
                                className="px-2.5 py-1 rounded-lg bg-brand-bg border border-brand-border text-xs text-brand-blue flex items-center gap-1 hover:border-brand-blue"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                {language === 'ar' ? 'محادثة' : 'Chat'}
                              </button>
                            </div>

                            {!isDone && !isCancelled && (
                              <Button
                                variant="primary"
                                size="sm"
                                endIcon={Check}
                                onClick={() => handleCompleteJob(booking.id)}
                              >
                                {language === 'ar' ? 'تأكيد إتمام المهمة وتسليم الضمان' : 'Mark Job Completed'}
                              </Button>
                            )}

                            {isDone && (
                              <span className="text-xs font-bold text-brand-green flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4" />
                                {language === 'ar' ? 'تم إنجاز المهمة بنجاح' : 'Job Completed Successfully'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: SCHEDULE & CALENDAR */}
            {activeTab === 'schedule' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'جدول المواعيد والزيارات' : 'Schedule & Calendar'}
                  description={
                    language === 'ar'
                      ? 'تنظيم المواعيد اليومية وزيارات الصيانة الميدانية في نطاق القاهرة الكبرى.'
                      : 'Organize your daily appointments and field maintenance visits.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'جدول المواعيد' : 'Schedule' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                {/* Day Switcher */}
                <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                  {[
                    { id: 'today', labelAr: 'اليوم (الإثنين)', labelEn: 'Today' },
                    { id: 'tomorrow', labelAr: 'غداً (الثلاثاء)', labelEn: 'Tomorrow' },
                    { id: 'week', labelAr: 'باقي الأسبوع', labelEn: 'This Week' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setScheduleDay(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                        scheduleDay === tab.id
                          ? 'bg-brand-navy text-white dark:bg-brand-blue'
                          : 'bg-brand-surface text-brand-text-secondary border border-brand-border hover:bg-brand-bg'
                      }`}
                    >
                      {language === 'ar' ? tab.labelAr : tab.labelEn}
                    </button>
                  ))}
                </div>

                {/* Schedule Agenda View */}
                <div className="space-y-3">
                  {myBookings.map((b, idx) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-xl border border-brand-border bg-brand-surface flex items-start gap-4 hover:border-brand-blue/30 transition-all"
                    >
                      <div className="w-16 h-16 rounded-xl bg-brand-bg border border-brand-border flex flex-col items-center justify-center shrink-0 text-center">
                        <span className="text-[10px] font-bold text-brand-text-muted">
                          {scheduleDay === 'today' ? 'اليوم' : scheduleDay === 'tomorrow' ? 'غداً' : 'الخميس'}
                        </span>
                        <span className="text-base font-extrabold text-brand-navy dark:text-blue-400">
                          {idx === 0 ? '03:00' : '06:30'}
                        </span>
                        <span className="text-[9px] text-brand-text-muted">مساءً</span>
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-brand-text-main">
                            {b.title}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-brand-blue">
                            {b.category}
                          </span>
                        </div>
                        <p className="text-xs text-brand-text-secondary flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-text-muted" />
                          {b.location}
                        </p>
                        <p className="text-xs text-brand-text-muted">
                          العميل: محمد فؤاد • هاتف: 010 6589 1142
                        </p>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveTab('my-jobs')}
                      >
                        {language === 'ar' ? 'التفاصيل' : 'Details'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: EARNINGS & PAYOUTS */}
            {activeTab === 'earnings' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'الأرباح والدفعات (تجريبي)' : 'Earnings & Payouts (Demo)'}
                  description={
                    language === 'ar'
                      ? 'متابعة الدخل المكتسب من المهام المنجزة ورصيد السحب المتاح.'
                      : 'Track earnings from completed maintenance jobs and payout balance.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'الأرباح' : 'Earnings' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                {/* Earnings Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border space-y-2">
                    <span className="text-xs text-brand-text-muted block">
                      {language === 'ar' ? 'إجمالي الأرباح المحققة:' : 'Total Lifetime Earnings:'}
                    </span>
                    <h3 className="text-2xl font-black text-brand-navy dark:text-blue-400">
                      {totalEarnings.toLocaleString()} ج.م
                    </h3>
                    <span className="text-[11px] text-brand-green font-semibold block">
                      +12% زيادة عن الشهر الماضي
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border space-y-2">
                    <span className="text-xs text-brand-text-muted block">
                      {language === 'ar' ? 'الرصيد القابل للتحويل:' : 'Available Payout Balance:'}
                    </span>
                    <h3 className="text-2xl font-black text-brand-green">
                      1,850 ج.م
                    </h3>
                    <span className="text-[11px] text-brand-text-muted block">
                      جاهز للسحب الفوري عبر فودافون كاش أو إنستاباي
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border space-y-2">
                    <span className="text-xs text-brand-text-muted block">
                      {language === 'ar' ? 'متوسط قيمة العملية:' : 'Average Ticket Size:'}
                    </span>
                    <h3 className="text-2xl font-black text-brand-text-main">
                      420 ج.م
                    </h3>
                    <span className="text-[11px] text-brand-text-muted block">
                      بناءً على {proProfile.completedJobs || 342} عملية صيانة
                    </span>
                  </div>
                </div>

                {/* Payout Action */}
                <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-brand-text-main">
                      {language === 'ar' ? 'طلب تحويل رصيد الأرباح' : 'Request Payout Transfer'}
                    </h4>
                    <p className="text-xs text-brand-text-secondary">
                      {language === 'ar'
                        ? 'يتم التحويل التلقائي خلال دقائق عبر إنستاباي (InstaPay) أو محافظ الهاتف المحمول.'
                        : 'Payouts process instantly via InstaPay or Mobile Wallets.'}
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      showToast(
                        language === 'ar'
                          ? 'تم استلام طلب السحب بنجاح! سيصل إشعار التحويل خلال لحظات.'
                          : 'Payout request initiated successfully!'
                      );
                    }}
                  >
                    {language === 'ar' ? 'سحب الرصيد المتاح (١,٨٥٠ ج.م)' : 'Withdraw 1,850 EGP'}
                  </Button>
                </div>

                {/* Payout History Table */}
                <DashboardSectionCard
                  title={language === 'ar' ? 'سجل العمليات والتحويلات السابقة' : 'Recent Payout History'}
                  subtitle={language === 'ar' ? 'بيانات توضيحية لعمليات الدفع المكتملة' : 'Simulated payout ledger'}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-start">
                      <thead>
                        <tr className="border-b border-brand-border text-brand-text-muted">
                          <th className="py-2.5 px-3 text-start font-semibold">رقم التحويل</th>
                          <th className="py-2.5 px-3 text-start font-semibold">التاريخ</th>
                          <th className="py-2.5 px-3 text-start font-semibold">طريقة الدفع</th>
                          <th className="py-2.5 px-3 text-start font-semibold">المبلغ</th>
                          <th className="py-2.5 px-3 text-start font-semibold">الحالة</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border">
                        {[
                          { id: 'PAY-8821', date: '٢٥ نوفمبر ٢٠٢٦', method: 'InstaPay (إنستاباي)', amount: '١,٤٠٠ ج.م', status: 'مكتمل' },
                          { id: 'PAY-8804', date: '١٨ نوفمبر ٢٠٢٦', method: 'فودافون كاش', amount: '٩٥٠ ج.م', status: 'مكتمل' },
                          { id: 'PAY-8762', date: '١٠ نوفمبر ٢٠٢٦', method: 'InstaPay (إنستاباي)', amount: '٢,١٠٠ ج.م', status: 'مكتمل' },
                        ].map((row) => (
                          <tr key={row.id} className="hover:bg-brand-bg/50">
                            <td className="py-3 px-3 font-mono font-bold text-brand-navy dark:text-blue-400">{row.id}</td>
                            <td className="py-3 px-3 text-brand-text-secondary">{row.date}</td>
                            <td className="py-3 px-3 text-brand-text-main font-medium">{row.method}</td>
                            <td className="py-3 px-3 font-bold text-brand-green">{row.amount}</td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DashboardSectionCard>
              </div>
            )}

            {/* TAB 7: PROFILE & PORTFOLIO */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'الملف المهني ونماذج الأعمال' : 'Pro Profile & Portfolio'}
                  description={
                    language === 'ar'
                      ? 'إدارة معلوماتك الشخصية، التخصص، مناطق التغطية ونماذج الأعمال المعروضة للعملاء.'
                      : 'Manage your pro bio, specialties, coverage areas, and portfolio.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'الملف المهني' : 'Profile' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Pro Bio & Details (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    <DashboardSectionCard
                      title={language === 'ar' ? 'البيانات المهنية الأساسية' : 'Primary Professional Info'}
                      subtitle={language === 'ar' ? 'تظهر للعملاء في نتائج البحث ودليل الفنيين' : 'Visible in pro directory'}
                      action={
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditProfileForm({
                              name: proProfile.name || '',
                              titleAr: proProfile.titleAr || '',
                              hourlyRateEgp: proProfile.hourlyRateEgp || 250,
                              responseTimeAr: proProfile.responseTimeAr || 'خلال ١٥ دقيقة',
                              bio: proProfile.bio || '',
                            });
                            setProfileModalOpen(true);
                          }}
                        >
                          {language === 'ar' ? 'تعديل البيانات' : 'Edit Info'}
                        </Button>
                      }
                    >
                      <div className="space-y-4 text-xs">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-brand-navy text-white flex items-center justify-center font-bold text-2xl shadow-sm">
                            {proProfile.avatarInitial || 'أ'}
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-brand-text-main">{proProfile.name}</h3>
                            <p className="text-brand-blue font-semibold">{proProfile.titleAr}</p>
                            <span className="text-brand-text-muted text-[11px]">عضو موثق منذ ٢٠٢٤</span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-brand-bg border border-brand-border space-y-2">
                          <div className="flex justify-between">
                            <span className="text-brand-text-muted">التقدير المقترح لسعر الساعة:</span>
                            <span className="font-bold text-brand-navy dark:text-blue-400">{proProfile.hourlyRateEgp} ج.م</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-brand-text-muted">سرعة الرد المعتادة:</span>
                            <span className="font-bold text-brand-green">{proProfile.responseTimeAr}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-brand-text-muted">العمليات المكتملة:</span>
                            <span className="font-bold text-brand-text-main">+{proProfile.completedJobs || 342} مهمة</span>
                          </div>
                        </div>

                        <div>
                          <span className="font-bold text-brand-text-main block mb-1">نبذة عن الخبرة والمؤهلات:</span>
                          <p className="text-brand-text-secondary leading-relaxed bg-brand-bg p-3 rounded-xl border border-brand-border">
                            {proProfile.bio || 'فني صيانة محترف بخبرة تتجاوز ١٢ عاماً في تركيب وصيانة جميع أنواع التكييفات المنزلية والمركزية.'}
                          </p>
                        </div>
                      </div>
                    </DashboardSectionCard>
                  </div>

                  {/* Right Column: Portfolio & Badges (5 cols) */}
                  <div className="lg:col-span-5 space-y-6">
                    <DashboardSectionCard
                      title={language === 'ar' ? 'معرض الأعمال السابقة' : 'Portfolio Showcase'}
                      subtitle={language === 'ar' ? 'صور سابقة لأعمال صيانة تم إنجازها' : 'Recent job photos'}
                      action={
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            showToast(
                              language === 'ar'
                                ? 'تم رفع نموذج العمل التجريبي بنجاح'
                                : 'Demo photo uploaded'
                            );
                          }}
                        >
                          + {language === 'ar' ? 'إضافة صورة' : 'Add Photo'}
                        </Button>
                      }
                    >
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&auto=format&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&auto=format&fit=crop&q=80',
                        ].map((src, idx) => (
                          <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-brand-border group">
                            <img src={src} alt="Portfolio item" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[11px] font-bold">
                              معاينة
                            </div>
                          </div>
                        ))}
                      </div>
                    </DashboardSectionCard>

                    {/* Trust & Safety Badges */}
                    <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border space-y-3 text-xs">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-brand-green" />
                        <h4 className="font-bold text-brand-navy dark:text-emerald-400">
                          {language === 'ar' ? 'الشارات والتوثيق المعتمد' : 'Verified Credentials'}
                        </h4>
                      </div>
                      <div className="space-y-2 text-brand-text-secondary">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                          <span>تم فحص الهوية الوطنية المعتمدة</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                          <span>شهادة خبرة معتمدة في التبريد والتكييف</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                          <span>ضمان سلامة العمليات وميثاق قريب</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 8: MESSAGES */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'محادثات العملاء المباشرة' : 'Client Messages'}
                  description={
                    language === 'ar'
                      ? 'تواصل مباشرة مع أصحاب طلبات الصيانة لتنسيق المواعيد وتفاصيل الإصلاح.'
                      : 'Chat directly with customers to coordinate appointments and job specs.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'المحادثات' : 'Messages' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[560px] rounded-2xl border border-brand-border bg-brand-surface overflow-hidden">
                  {/* Left Column: Conversations List (4 cols) */}
                  <div className="md:col-span-4 border-e border-brand-border flex flex-col h-full bg-brand-surface">
                    <div className="p-3 border-b border-brand-border bg-brand-bg/40">
                      <span className="text-xs font-bold text-brand-text-main">
                        {language === 'ar' ? 'قائمة المحادثات' : 'Conversations'}
                      </span>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-brand-border">
                      {conversations.map((conv) => (
                        <button
                          key={conv.id}
                          type="button"
                          onClick={() => setSelectedConvId(conv.id)}
                          className={`w-full p-3.5 text-start transition-colors flex items-start gap-3 ${
                            selectedConvId === conv.id
                              ? 'bg-brand-blue-light/50 border-s-4 border-brand-blue'
                              : 'hover:bg-brand-bg/60'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs shrink-0">
                            {conv.participantName.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-xs text-brand-text-main truncate">
                                {conv.participantName}
                              </h4>
                              <span className="text-[10px] text-brand-text-muted">{conv.time}</span>
                            </div>
                            <p className="text-[11px] text-brand-blue truncate mt-0.5">
                              {conv.itemTitle}
                            </p>
                            <p className="text-[11px] text-brand-text-secondary truncate mt-0.5">
                              {conv.lastMessageAr}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Active Chat Thread (8 cols) */}
                  <div className="md:col-span-8 flex flex-col h-full bg-brand-bg">
                    {selectedConvId ? (
                      (() => {
                        const activeConv = conversations.find((c) => c.id === selectedConvId) || conversations[0];
                        return (
                          <>
                            {/* Chat Header */}
                            <div className="p-3.5 bg-brand-surface border-b border-brand-border flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs">
                                  {activeConv.participantName.charAt(0)}
                                </div>
                                <div>
                                  <h4 className="font-bold text-xs text-brand-text-main">
                                    {activeConv.participantName}
                                  </h4>
                                  <span className="text-[10px] text-brand-green flex items-center gap-1 font-semibold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    متصل الآن
                                  </span>
                                </div>
                              </div>
                              <span className="text-xs text-brand-text-muted font-medium">
                                بخصوص: {activeConv.itemTitle}
                              </span>
                            </div>

                            {/* Chat Messages Body */}
                            <div className="flex-1 p-4 overflow-y-auto space-y-3">
                              {activeConv.messages.map((m) => {
                                const isMe = m.sender === 'me';
                                return (
                                  <div
                                    key={m.id}
                                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                  >
                                    <div
                                      className={`max-w-[75%] p-3 rounded-2xl text-xs space-y-1 ${
                                        isMe
                                          ? 'bg-brand-navy text-white dark:bg-brand-blue rounded-ee-none'
                                          : 'bg-brand-surface text-brand-text-main border border-brand-border rounded-es-none'
                                      }`}
                                    >
                                      <p className="leading-relaxed">{m.text}</p>
                                      <span
                                        className={`text-[9px] block text-end ${
                                          isMe ? 'text-white/70' : 'text-brand-text-muted'
                                        }`}
                                      >
                                        {m.time}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Quick Responses */}
                            <div className="px-4 py-1.5 bg-brand-surface/60 border-t border-brand-border flex items-center gap-1.5 overflow-x-auto text-[11px]">
                              {[
                                'سأصل خلال ٣٠ دقيقة إن شاء الله',
                                'برجاء إرسال اللوكيشن على الواتساب',
                                'معي جميع قطع الغيار الأصلية',
                              ].map((quick, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    sendDemoMessage(activeConv.id, quick);
                                    reloadData();
                                  }}
                                  className="px-2.5 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-text-secondary hover:border-brand-blue hover:text-brand-blue shrink-0"
                                >
                                  {quick}
                                </button>
                              ))}
                            </div>

                            {/* Chat Input Bar */}
                            <form
                              onSubmit={handleSendMessage}
                              className="p-3 bg-brand-surface border-t border-brand-border flex items-center gap-2"
                            >
                              <input
                                type="text"
                                placeholder={language === 'ar' ? 'اكتب رسالتك للعميل...' : 'Type your message...'}
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                className="flex-1 px-4 py-2 rounded-xl bg-brand-bg border border-brand-border text-xs text-brand-text-main focus:outline-none focus:border-brand-blue"
                              />
                              <Button type="submit" variant="primary" size="sm" endIcon={Send}>
                                {language === 'ar' ? 'إرسال' : 'Send'}
                              </Button>
                            </form>
                          </>
                        );
                      })()
                    ) : (
                      <div className="flex-1 flex items-center justify-center p-8 text-center text-brand-text-muted text-xs">
                        اختر محادثة من القائمة لبدء المراسلة
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 9: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <DashboardPageHeader
                  title={language === 'ar' ? 'إعدادات حساب الفني' : 'Account & Pro Settings'}
                  description={
                    language === 'ar'
                      ? 'تخصيص المظهر، تفضيلات الإشعارات، ونطاق استقبال طلبات الصيانة.'
                      : 'Customize theme, notification alerts, and service radius.'
                  }
                  breadcrumbs={[
                    { label: language === 'ar' ? 'لوحة الفني' : 'Pro Dashboard', onClick: () => setActiveTab('overview') },
                    { label: language === 'ar' ? 'الإعدادات' : 'Settings' },
                  ]}
                  onNavigateHome={() => setActiveTab('overview')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Appearance & Language */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'المظهر واللغة' : 'Appearance & Language'}
                    subtitle={language === 'ar' ? 'التحكم في سمة التطبيق واللغة النشطة' : 'Theme and language controls'}
                  >
                    <div className="space-y-4 text-xs">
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
                            {language === 'ar' ? 'اللغة الحالية:' : 'Language:'}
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

                  {/* Availability & Notifications */}
                  <DashboardSectionCard
                    title={language === 'ar' ? 'تفضيلات العمل والإشعارات' : 'Work & Alerts'}
                    subtitle={language === 'ar' ? 'التحكم في تنبيهات الطلبات العاجلة' : 'Instant lead notifications'}
                  >
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <span className="text-brand-text-main font-semibold">
                          إشعارات الطلبات العاجلة الفورية (SMS & Push)
                        </span>
                        <input type="checkbox" defaultChecked className="rounded accent-brand-blue w-4 h-4" />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <span className="text-brand-text-main font-semibold">
                          استقبال طلبات الصيانة الليلية بعد الساعة ١٠ مساءً
                        </span>
                        <input type="checkbox" className="rounded accent-brand-blue w-4 h-4" />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-brand-border">
                        <span className="text-brand-text-main font-semibold">
                          إرسال تقرير الأرباح الأسبوعي عبر البريد
                        </span>
                        <input type="checkbox" defaultChecked className="rounded accent-brand-blue w-4 h-4" />
                      </div>
                    </div>
                  </DashboardSectionCard>

                  {/* Demo Reset */}
                  <div className="col-span-full p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-700 dark:text-rose-400">
                    <div className="space-y-0.5">
                      <h4 className="font-bold">استعادة بيانات العرض التجريبية للمنصة</h4>
                      <p className="text-brand-text-secondary text-[11px]">
                        يمسح كافة التعديلات والعروض المقدمة والرسائل ويعيد حالة العرض التجريبية الأصلية.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        resetDemoData();
                        reloadData();
                        showToast(language === 'ar' ? 'تمت استعادة البيانات بنجاح' : 'Reset complete');
                      }}
                    >
                      <RotateCcw className="w-3.5 h-3.5 me-1" />
                      {language === 'ar' ? 'استعادة الحالة الأصلية' : 'Reset Demo State'}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* SUBMIT OFFER MODAL */}
            {offerModalJob && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-brand-surface border border-brand-border rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-bold text-base text-brand-text-main">
                      {language === 'ar' ? 'تقديم عرض سعر على الطلب' : 'Submit Pro Quote'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setOfferModalJob(null)}
                      className="text-brand-text-muted hover:text-brand-text-main"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-brand-bg border border-brand-border space-y-1 text-xs">
                    <span className="font-bold text-brand-text-main block">{offerModalJob.title}</span>
                    <span className="text-brand-text-secondary block">{offerModalJob.city} • {offerModalJob.district}</span>
                  </div>

                  <form onSubmit={handleSendOffer} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-brand-text-main mb-1.5">
                        {language === 'ar' ? 'السعر المقترح بالجنيه المصري (شامل الفحص):' : 'Proposed Price (EGP):'}
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          required
                          min="50"
                          value={offerForm.proposedPriceEgp}
                          onChange={(e) => setOfferForm({ ...offerForm, proposedPriceEgp: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                          placeholder="مثال: 350"
                        />
                        <span className="absolute end-3 top-1/2 -translate-y-1/2 text-brand-text-muted font-bold">ج.م</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-brand-text-main mb-1.5">
                          {language === 'ar' ? 'المدة المقدرة للإنجاز:' : 'Estimated Duration:'}
                        </label>
                        <input
                          type="text"
                          required
                          value={offerForm.estimatedDurationAr}
                          onChange={(e) => setOfferForm({ ...offerForm, estimatedDurationAr: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-brand-text-main mb-1.5">
                          {language === 'ar' ? 'موعد الوصول المقترح:' : 'Arrival Time:'}
                        </label>
                        <input
                          type="text"
                          required
                          value={offerForm.arrivalTimeAr}
                          onChange={(e) => setOfferForm({ ...offerForm, arrivalTimeAr: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-brand-text-main mb-1.5">
                        {language === 'ar' ? 'ملاحظاتك وشروط الضمان المرفق:' : 'Pro Notes & Warranty:'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={offerForm.description}
                        onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-border">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setOfferModalJob(null)}
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        endIcon={Send}
                      >
                        {language === 'ar' ? 'إرسال العرض للعميل' : 'Send Offer'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* EDIT PROFILE MODAL */}
            {profileModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-brand-surface border border-brand-border rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-bold text-base text-brand-text-main">
                      {language === 'ar' ? 'تعديل بيانات الملف المهني' : 'Edit Pro Profile'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setProfileModalOpen(false)}
                      className="text-brand-text-muted hover:text-brand-text-main"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-brand-text-main mb-1.5">
                        {language === 'ar' ? 'الاسم الكامل:' : 'Full Name:'}
                      </label>
                      <input
                        type="text"
                        required
                        value={editProfileForm.name}
                        onChange={(e) => setEditProfileForm({ ...editProfileForm, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-brand-text-main mb-1.5">
                          {language === 'ar' ? 'المسمى والتخصص:' : 'Title/Specialty:'}
                        </label>
                        <input
                          type="text"
                          required
                          value={editProfileForm.titleAr}
                          onChange={(e) => setEditProfileForm({ ...editProfileForm, titleAr: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-brand-text-main mb-1.5">
                          {language === 'ar' ? 'سعر الساعة التقديري (ج.م):' : 'Hourly Rate (EGP):'}
                        </label>
                        <input
                          type="number"
                          required
                          value={editProfileForm.hourlyRateEgp}
                          onChange={(e) => setEditProfileForm({ ...editProfileForm, hourlyRateEgp: Number(e.target.value) })}
                          className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-brand-text-main mb-1.5">
                        {language === 'ar' ? 'نبذة عن الخبرة والخدمات المقدمة:' : 'Bio & Experience:'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={editProfileForm.bio}
                        onChange={(e) => setEditProfileForm({ ...editProfileForm, bio: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-brand-bg border border-brand-border text-brand-text-main focus:outline-none focus:border-brand-blue"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-border">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setProfileModalOpen(false)}
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                      >
                        {language === 'ar' ? 'حفظ التعديلات' : 'Save Changes'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        );
      }}
    </DashboardLayout>
  );
}
