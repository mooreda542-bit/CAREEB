import React, { useState } from 'react';
import { useDirection } from '../../../context/DirectionContext';
import { useTheme } from '../../../context/ThemeContext';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { DashboardPageHeader } from '../../../components/dashboard/DashboardPageHeader';
import { DashboardStatCard } from '../../../components/dashboard/DashboardStatCard';
import { DashboardSectionCard } from '../../../components/dashboard/DashboardSectionCard';
import { DashboardStatusBadge } from '../../../components/dashboard/DashboardStatusBadge';
import { DashboardEmptyState } from '../../../components/dashboard/DashboardEmptyState';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { ThemeToggle } from '../../../components/ui/ThemeToggle';
import {
  getUserRequests,
  getUserOffers,
  getUserBookings,
  getUserListings,
  getFavorites,
  toggleFavorite,
  acceptOffer,
  cancelRequest,
  cancelBooking,
  completeBooking,
  updateListing,
  deleteListing,
  markListingSold,
  getConversations,
  sendDemoMessage,
  resetDemoData,
} from '../../../data/mockData';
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
  Search,
  Trash2,
  Edit3,
  Check,
  X,
  Send,
  MapPin,
  ShieldCheck,
  RotateCcw,
  User,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';

export function CustomerDashboardPage({ onNavigate, onSwitchRole }) {
  const { language, toggleLanguage, isRTL } = useDirection();
  const { theme, setTheme } = useTheme();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState('overview');

  // State collections
  const [requests, setRequests] = useState(() => getUserRequests());
  const [offers, setOffers] = useState(() => getUserOffers());
  const [bookings, setBookings] = useState(() => getUserBookings());
  const [listings, setListings] = useState(() => getUserListings());
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [conversations, setConversations] = useState(() => getConversations());

  // Filter & Search states
  const [requestFilter, setRequestFilter] = useState('all');
  const [requestSearch, setRequestSearch] = useState('');
  const [activeConversationId, setActiveConversationId] = useState('conv-1');
  const [chatInput, setChatInput] = useState('');

  // Modals & Action Dialogs
  const [confirmModal, setConfirmModal] = useState(null); // { type, title, message, onConfirm }
  const [editListingModal, setEditListingModal] = useState(null); // item to edit
  const [editPrice, setEditPrice] = useState('');
  const [editTitle, setEditTitle] = useState('');

  // Settings feedback
  const [settingsSaved, setSettingsSaved] = useState(false);

  // --- ACTIONS ---
  const handleCancelRequest = (reqId) => {
    setConfirmModal({
      title: language === 'ar' ? 'تأكيد إلغاء طلب الخدمة' : 'Confirm Request Cancellation',
      message: language === 'ar' ? 'هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟ سيتم إيقاف استقبال عروض الأسعار.' : 'Are you sure you want to cancel this request?',
      confirmLabel: language === 'ar' ? 'نعم، إلغاء الطلب' : 'Yes, Cancel Request',
      variant: 'danger',
      onConfirm: () => {
        const updated = cancelRequest(reqId);
        setRequests(updated);
        setConfirmModal(null);
      },
    });
  };

  const handleSelectOffer = (offer) => {
    setConfirmModal({
      title: language === 'ar' ? 'تأكيد اختيار العرض وبدء الحجز' : 'Confirm Offer & Schedule Job',
      message: language === 'ar' ? `هل توافق على اختيار ${offer.proName} بسعر ${offer.proposedPriceEgp} ج.م؟ لا تدفع أي مبالغ حتى إتمام العمل ورضاك التام.` : `Accept offer from ${offer.proName} for ${offer.proposedPriceEgp} EGP?`,
      confirmLabel: language === 'ar' ? 'تأكيد واختيار الفني' : 'Confirm & Schedule',
      variant: 'primary',
      onConfirm: () => {
        const res = acceptOffer(offer.requestId, offer.id);
        setOffers(res.offers);
        setRequests(res.requests);
        setBookings(getUserBookings());
        setConfirmModal(null);
        setActiveTab('my-bookings');
      },
    });
  };

  const handleCancelBooking = (bookingId) => {
    setConfirmModal({
      title: language === 'ar' ? 'تأكيد إلغاء الحجز' : 'Confirm Booking Cancellation',
      message: language === 'ar' ? 'هل أنت متأكد من إلغاء هذا الحجز؟ يرجى مراعاة وقت الفني المحجوز.' : 'Cancel this scheduled appointment?',
      confirmLabel: language === 'ar' ? 'تأكيد الإلغاء' : 'Confirm Cancel',
      variant: 'danger',
      onConfirm: () => {
        const updated = cancelBooking(bookingId);
        setBookings(updated);
        setConfirmModal(null);
      },
    });
  };

  const handleCompleteBooking = (bookingId) => {
    const updated = completeBooking(bookingId);
    setBookings(updated);
  };

  const handleDeleteListing = (listingId) => {
    setConfirmModal({
      title: language === 'ar' ? 'حذف الإعلان' : 'Delete Listing',
      message: language === 'ar' ? 'هل أنت متأكد من حذف هذا الإعلان نهائياً من سوق المستعمل؟' : 'Permanently remove this listing?',
      confirmLabel: language === 'ar' ? 'حذف نهائي' : 'Delete',
      variant: 'danger',
      onConfirm: () => {
        const updated = deleteListing(listingId);
        setListings(updated);
        setConfirmModal(null);
      },
    });
  };

  const handleMarkSold = (listingId) => {
    const updated = markListingSold(listingId);
    setListings(updated);
  };

  const handleOpenEditListing = (item) => {
    setEditListingModal(item);
    setEditPrice(item.priceEgp);
    setEditTitle(item.title);
  };

  const handleSaveListingEdit = () => {
    if (!editListingModal) return;
    const updated = updateListing(editListingModal.id, {
      title: editTitle,
      priceEgp: Number(editPrice),
    });
    setListings(updated);
    setEditListingModal(null);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const updated = sendDemoMessage(activeConversationId, chatInput.trim());
    setConversations(updated);
    setChatInput('');
  };

  const handleResetData = () => {
    setConfirmModal({
      title: language === 'ar' ? 'إعادة ضبط البيانات التجريبية' : 'Reset All Demo Data',
      message: language === 'ar' ? 'سيتم مسح جميع الطلبات والحجوزات والرسائل واستعادة الحالة الأصلية للمنصة.' : 'Restore pristine initial demo data?',
      confirmLabel: language === 'ar' ? 'إعادة الضبط الآن' : 'Reset Now',
      variant: 'danger',
      onConfirm: () => {
        resetDemoData();
        setRequests(getUserRequests());
        setOffers(getUserOffers());
        setBookings(getUserBookings());
        setListings(getUserListings());
        setFavorites(getFavorites());
        setConversations(getConversations());
        setConfirmModal(null);
        setActiveTab('overview');
      },
    });
  };

  // Filtered Requests
  const filteredRequests = requests.filter((r) => {
    if (requestFilter !== 'all' && r.status !== requestFilter) return false;
    if (requestSearch.trim()) {
      const q = requestSearch.toLowerCase();
      return r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
    }
    return true;
  });

  const activeConv = conversations.find((c) => c.id === activeConversationId) || conversations[0];
  const customerListings = listings.filter((l) => l.isOwner);
  const favoriteItems = listings.filter((l) => favorites.includes(l.id));

  return (
    <DashboardLayout
      currentRole="customer"
      onSwitchRole={onSwitchRole}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onNavigateSite={onNavigate}
    >
      {({ searchQuery }) => {
        // TAB 1: OVERVIEW
        if (activeTab === 'overview') {
          return (
            <div className="space-y-8 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'مرحباً بك، أحمد 👋' : 'Welcome back, Ahmed 👋'}
                description={
                  language === 'ar'
                    ? 'تابع طلباتك النشطة، عروض الأسعار المستلمة، حجوزاتك، وإعلاناتك في سوق المستعمل.'
                    : 'Manage your active service requests, compare received quotes, and track bookings.'
                }
                action={
                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="md"
                      startIcon={PlusCircle}
                      onClick={() => onNavigate && onNavigate('services-create')}
                    >
                      {language === 'ar' ? 'طلب خدمة جديدة' : 'New Service Request'}
                    </Button>
                  </div>
                }
              />

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <DashboardStatCard
                  label={language === 'ar' ? 'طلبات الصيانة النشطة' : 'Active Service Requests'}
                  value={requests.filter((r) => r.status !== 'cancelled' && r.status !== 'completed').length}
                  icon={Wrench}
                  trend="+1 جديد"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'بانتظار العروض' : 'Awaiting quotes'}
                  iconBgColor="bg-brand-blue-light text-brand-blue"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'عروض الأسعار المستلمة' : 'Received Offers'}
                  value={offers.filter((o) => o.status === 'pending').length}
                  icon={Tag}
                  trend="متاحة للمقارنة"
                  trendDirection="up"
                  helperText={language === 'ar' ? 'جاهزة للحجز' : 'Ready to accept'}
                  iconBgColor="bg-brand-green-light text-brand-green"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'الحجوزات المجدولة' : 'Scheduled Bookings'}
                  value={bookings.filter((b) => b.status === 'scheduled').length}
                  icon={Calendar}
                  helperText={language === 'ar' ? 'مع فنيين معتمدين' : 'Confirmed visits'}
                  iconBgColor="bg-slate-100 dark:bg-slate-800 text-brand-navy"
                />
                <DashboardStatCard
                  label={language === 'ar' ? 'إعلاناتي المعروضة' : 'My Listings'}
                  value={customerListings.length}
                  icon={ShoppingBag}
                  helperText={language === 'ar' ? 'في سوق المستعمل' : 'In Marketplace'}
                  iconBgColor="bg-blue-50 dark:bg-blue-900/30 text-brand-blue"
                />
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Active Requests */}
                <div className="lg:col-span-7">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'أحدث طلباتي للخدمات المنزلية' : 'Active Service Requests'}
                    subtitle={language === 'ar' ? 'متابعة مباشرة لعروض الفنيين' : 'Live updates on your requests'}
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
                          className="p-4 rounded-xl border border-brand-border bg-white dark:bg-brand-surface space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-brand-navy font-mono">
                                {req.id}
                              </span>
                              <DashboardStatusBadge
                                status={
                                  req.status === 'offers_received'
                                    ? 'active'
                                    : req.status === 'provider_selected'
                                    ? 'success'
                                    : req.status === 'cancelled'
                                    ? 'error'
                                    : 'pending'
                                }
                                label={
                                  req.status === 'offers_received'
                                    ? language === 'ar' ? 'وصلتك عروض (٣)' : '3 Offers'
                                    : req.status === 'provider_selected'
                                    ? language === 'ar' ? 'تم اختيار فني' : 'Pro Selected'
                                    : req.status === 'cancelled'
                                    ? language === 'ar' ? 'ملغي' : 'Cancelled'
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

                          <div className="pt-2 border-t border-brand-border/60 flex items-center justify-between text-xs">
                            <span className="text-brand-text-muted">
                              {req.city || 'التجمع الخامس'}
                            </span>
                            {req.status === 'offers_received' ? (
                              <Button
                                variant="secondary"
                                size="sm"
                                endIcon={ArrowIcon}
                                onClick={() => setActiveTab('my-offers')}
                              >
                                {language === 'ar' ? 'مقارنة العروض' : 'Compare Offers'}
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setActiveTab('service-requests')}
                              >
                                {language === 'ar' ? 'تفاصيل الطلب' : 'Details'}
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </DashboardSectionCard>
                </div>

                {/* Upcoming Bookings & Fast Action */}
                <div className="lg:col-span-5 space-y-6">
                  <DashboardSectionCard
                    title={language === 'ar' ? 'الحجوزات والمواعيد القادمة' : 'Upcoming Bookings'}
                    subtitle={language === 'ar' ? 'مواعيد حضور الفني المعتمد' : 'Scheduled technician visits'}
                    action={
                      <Button
                        variant="ghost"
                        size="sm"
                        endIcon={ArrowIcon}
                        onClick={() => setActiveTab('my-bookings')}
                      >
                        {language === 'ar' ? 'الكل' : 'All'}
                      </Button>
                    }
                  >
                    {bookings.length === 0 ? (
                      <DashboardEmptyState
                        icon={Calendar}
                        title={language === 'ar' ? 'لا توجد حجوزات مجدولة' : 'No upcoming bookings'}
                        description={language === 'ar' ? 'عند قبول عرض سعر من فني، سيظهر موعد الزيارة هنا.' : 'Scheduled jobs will appear here.'}
                      />
                    ) : (
                      <div className="space-y-3">
                        {bookings.map((book) => (
                          <div
                            key={book.id}
                            className="p-3.5 rounded-xl border border-brand-border bg-white dark:bg-brand-surface space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-brand-navy">{book.proName}</span>
                              <DashboardStatusBadge
                                status={book.status === 'completed' ? 'success' : book.status === 'cancelled' ? 'error' : 'active'}
                                label={book.status === 'completed' ? (language === 'ar' ? 'مكتمل' : 'Completed') : book.status === 'cancelled' ? (language === 'ar' ? 'ملغي' : 'Cancelled') : (language === 'ar' ? 'مجدول' : 'Scheduled')}
                              />
                            </div>
                            <p className="text-xs text-brand-text-secondary line-clamp-1">{book.title}</p>
                            <div className="flex items-center justify-between text-[11px] text-brand-text-muted pt-1 border-t border-brand-border/40">
                              <span className="flex items-center gap-1 text-brand-blue font-semibold">
                                <Clock className="w-3.5 h-3.5" />
                                {book.scheduledDateAr}
                              </span>
                              <span className="font-bold text-brand-navy">{book.priceEgp} ج.م</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </DashboardSectionCard>
                </div>
              </div>
            </div>
          );
        }

        // TAB 2: MY SERVICE REQUESTS
        if (activeTab === 'service-requests') {
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'طلباتي للخدمات المنزلية' : 'My Service Requests'}
                description={language === 'ar' ? 'إدارة وتتبع كافة طلبات الصيانة وإلغائها عند الحاجة.' : 'Track, inspect, or cancel your maintenance requests.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'طلباتي' : 'My Requests' },
                ]}
                action={
                  <Button
                    variant="primary"
                    size="md"
                    startIcon={PlusCircle}
                    onClick={() => onNavigate && onNavigate('services-create')}
                  >
                    {language === 'ar' ? 'طلب صيانة جديد' : 'New Request'}
                  </Button>
                }
              />

              {/* Toolbar: Search & Status Filter */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-brand-surface border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-brand-text-muted" />
                  <input
                    type="text"
                    value={requestSearch}
                    onChange={(e) => setRequestSearch(e.target.value)}
                    placeholder={language === 'ar' ? 'بحث في طلباتي...' : 'Search requests...'}
                    className="w-full text-xs rounded-xl border border-brand-border bg-brand-bg/50 ps-9 pe-3 py-2 text-brand-text-main focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
                  {[
                    { id: 'all', label: language === 'ar' ? 'الكل' : 'All' },
                    { id: 'open', label: language === 'ar' ? 'مفتوح' : 'Open' },
                    { id: 'offers_received', label: language === 'ar' ? 'وصلت عروض' : 'Offers' },
                    { id: 'provider_selected', label: language === 'ar' ? 'تم الحجز' : 'Booked' },
                    { id: 'cancelled', label: language === 'ar' ? 'ملغي' : 'Cancelled' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setRequestFilter(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                        requestFilter === f.id
                          ? 'bg-brand-blue text-white shadow-xs'
                          : 'bg-brand-bg/60 text-brand-text-secondary hover:text-brand-navy'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Requests List */}
              {filteredRequests.length === 0 ? (
                <DashboardSectionCard>
                  <DashboardEmptyState
                    icon={Wrench}
                    title={language === 'ar' ? 'لا توجد طلبات مطابقة' : 'No matching requests'}
                    description={language === 'ar' ? 'لم يتم العثور على أي طلبات في هذه الحالة.' : 'No service requests found for this filter.'}
                    actionLabel={language === 'ar' ? 'إنشاء طلب جديد' : 'Create Request'}
                    onAction={() => onNavigate && onNavigate('services-create')}
                  />
                </DashboardSectionCard>
              ) : (
                <div className="space-y-4">
                  {filteredRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-5 rounded-2xl border border-brand-border bg-white dark:bg-brand-surface shadow-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-brand-border/60">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono font-bold text-sm text-brand-navy">{req.id}</span>
                          <DashboardStatusBadge
                            status={
                              req.status === 'offers_received'
                                ? 'active'
                                : req.status === 'provider_selected'
                                ? 'success'
                                : req.status === 'cancelled'
                                ? 'error'
                                : 'pending'
                            }
                            label={
                              req.status === 'offers_received'
                                ? language === 'ar' ? 'وصلتك عروض أسعار' : 'Offers Received'
                                : req.status === 'provider_selected'
                                ? language === 'ar' ? 'تم اختيار الفني' : 'Pro Booked'
                                : req.status === 'cancelled'
                                ? language === 'ar' ? 'تم الإلغاء' : 'Cancelled'
                                : language === 'ar' ? 'قيد البحث عن فني' : 'Open'
                            }
                          />
                        </div>
                        <span className="text-xs text-brand-text-muted">{req.createdAt}</span>
                      </div>

                      <div>
                        <h4 className="font-bold text-base text-brand-navy mb-1">{req.title}</h4>
                        <p className="text-xs text-brand-text-secondary leading-relaxed">{req.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border/60 text-xs">
                        <div className="flex items-center gap-3 text-brand-text-muted">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                            {req.city}
                          </span>
                          <span>•</span>
                          <span>{language === 'ar' ? 'الميزانية:' : 'Budget:'} {req.budgetEgp || '٣٥٠'} ج.م</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {req.status === 'offers_received' && (
                            <Button
                              variant="primary"
                              size="sm"
                              endIcon={ArrowIcon}
                              onClick={() => setActiveTab('my-offers')}
                            >
                              {language === 'ar' ? 'عرض العروض (٣)' : 'View Offers (3)'}
                            </Button>
                          )}
                          {req.status !== 'cancelled' && req.status !== 'completed' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-rose-600 hover:text-rose-700"
                              onClick={() => handleCancelRequest(req.id)}
                            >
                              {language === 'ar' ? 'إلغاء الطلب' : 'Cancel Request'}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // TAB 3: RECEIVED OFFERS
        if (activeTab === 'my-offers') {
          const pendingOffers = offers.filter((o) => o.status === 'pending');
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'عروض الأسعار المستلمة' : 'Received Offers'}
                description={language === 'ar' ? 'قارن عروض الفنيين المعتمدين واقبل العرض المناسب لبدء الحجز.' : 'Compare pro quotes and accept the best match.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'العروض' : 'Offers' },
                ]}
              />

              {pendingOffers.length === 0 ? (
                <DashboardSectionCard>
                  <DashboardEmptyState
                    icon={Tag}
                    title={language === 'ar' ? 'لا توجد عروض أسعار جديدة حالياً' : 'No pending offers'}
                    description={language === 'ar' ? 'تم الرد على جميع العروض أو لم تصل عروض جديدة بعد.' : 'All offers have been addressed.'}
                    actionLabel={language === 'ar' ? 'متابعة الطلبات' : 'View Requests'}
                    onAction={() => setActiveTab('service-requests')}
                  />
                </DashboardSectionCard>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {pendingOffers.map((offer) => (
                    <Card key={offer.id} className="flex flex-col justify-between p-5 space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-sm text-brand-navy">{offer.proName}</h4>
                            <p className="text-xs text-brand-blue font-semibold">{offer.proSpecialty}</p>
                          </div>
                          <Badge variant="navy" size="sm">{offer.rating} ★</Badge>
                        </div>

                        <div className="p-3 rounded-xl bg-brand-bg/70 border border-brand-border space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-brand-text-muted">{language === 'ar' ? 'السعر المقترح:' : 'Price:'}</span>
                            <span className="font-bold text-base text-brand-blue">{offer.proposedPriceEgp} ج.م</span>
                          </div>
                          <div className="flex justify-between items-center text-[11px] text-brand-text-muted">
                            <span>{language === 'ar' ? 'المدة:' : 'Duration:'} {offer.estimatedDurationAr}</span>
                            <span>{offer.arrivalTimeAr}</span>
                          </div>
                        </div>

                        <p className="text-xs text-brand-text-secondary leading-relaxed line-clamp-3">
                          {offer.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-brand-border space-y-2">
                        <Button
                          variant="primary"
                          fullWidth
                          size="md"
                          onClick={() => handleSelectOffer(offer)}
                        >
                          {language === 'ar' ? 'قبول العرض وتأكيد الحجز' : 'Accept & Book'}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // TAB 4: MY BOOKINGS
        if (activeTab === 'my-bookings') {
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'حجوزاتي ومواعيدي المجدولة' : 'My Bookings'}
                description={language === 'ar' ? 'تتبع مواعيد زيارة الفنيين، وتأكيد إتمام الخدمة.' : 'Track scheduled visits and complete services.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'الحجوزات' : 'Bookings' },
                ]}
              />

              {bookings.length === 0 ? (
                <DashboardSectionCard>
                  <DashboardEmptyState
                    icon={Calendar}
                    title={language === 'ar' ? 'لا توجد حجوزات نشطة' : 'No active bookings'}
                    description={language === 'ar' ? 'عند قبول عرض سعر من فني، سيظهر الحجز هنا.' : 'Confirmed bookings will appear here.'}
                  />
                </DashboardSectionCard>
              ) : (
                <div className="space-y-4">
                  {bookings.map((book) => (
                    <div
                      key={book.id}
                      className="p-5 rounded-2xl border border-brand-border bg-white dark:bg-brand-surface space-y-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-brand-border/60">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs text-brand-navy">{book.id}</span>
                          <DashboardStatusBadge
                            status={book.status === 'completed' ? 'success' : book.status === 'cancelled' ? 'error' : 'active'}
                            label={
                              book.status === 'completed'
                                ? language === 'ar' ? 'مكتمل بنجاح' : 'Completed'
                                : book.status === 'cancelled'
                                ? language === 'ar' ? 'ملغي' : 'Cancelled'
                                : language === 'ar' ? 'مجدول للزيارة' : 'Scheduled'
                            }
                          />
                        </div>
                        <span className="text-xs font-bold text-brand-blue">{book.priceEgp} ج.م</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-brand-text-muted">{language === 'ar' ? 'تفاصيل الخدمة:' : 'Service:'}</span>
                          <h4 className="font-bold text-sm text-brand-navy mt-0.5">{book.title}</h4>
                          <p className="text-brand-text-secondary mt-1">{book.location}</p>
                        </div>
                        <div>
                          <span className="text-brand-text-muted">{language === 'ar' ? 'الفني وموعد الحضور:' : 'Pro & Time:'}</span>
                          <p className="font-bold text-brand-navy mt-0.5">{book.proName}</p>
                          <p className="text-brand-blue font-semibold mt-1 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {book.scheduledDateAr}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs">
                        <span className="text-brand-green font-medium flex items-center gap-1">
                          <ShieldCheck className="w-4 h-4" />
                          {book.warrantyAr}
                        </span>

                        <div className="flex items-center gap-2">
                          {book.status === 'scheduled' && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleCompleteBooking(book.id)}
                              >
                                {language === 'ar' ? 'تأكيد الإتمام (محاكاة)' : 'Mark Done'}
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-rose-600 hover:text-rose-700"
                                onClick={() => handleCancelBooking(book.id)}
                              >
                                {language === 'ar' ? 'إلغاء الحجز' : 'Cancel'}
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // TAB 5: MY MARKETPLACE LISTINGS
        if (activeTab === 'marketplace-listings') {
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'إعلاناتي المعروضة في سوق المستعمل' : 'My Marketplace Listings'}
                description={language === 'ar' ? 'إدارة السلع التي قمت بعرضها، تعديل الأسعار، أو وسمها كمباعة.' : 'Manage and update your published items.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'إعلاناتي' : 'Listings' },
                ]}
                action={
                  <Button
                    variant="accent"
                    size="md"
                    startIcon={PlusCircle}
                    onClick={() => onNavigate && onNavigate('marketplace-publish')}
                  >
                    {language === 'ar' ? 'إضافة إعلان جديد' : 'New Listing'}
                  </Button>
                }
              />

              {customerListings.length === 0 ? (
                <DashboardSectionCard>
                  <DashboardEmptyState
                    icon={ShoppingBag}
                    title={language === 'ar' ? 'ليس لديك إعلانات منشورة' : 'No listings posted'}
                    description={language === 'ar' ? 'اعرض أثاثك أو أجهزتك المستعملة للبيع في قريب بكل سهولة.' : 'Post your items to reach serious buyers.'}
                    actionLabel={language === 'ar' ? 'نشر إعلان الآن' : 'Publish Listing'}
                    onAction={() => onNavigate && onNavigate('marketplace-publish')}
                  />
                </DashboardSectionCard>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {customerListings.map((item) => (
                    <Card key={item.id} className="p-4 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <DashboardStatusBadge
                            status={item.status === 'sold' ? 'neutral' : 'success'}
                            label={item.status === 'sold' ? (language === 'ar' ? 'تم البيع' : 'Sold') : (language === 'ar' ? 'نشط في السوق' : 'Active')}
                          />
                          <span className="text-[11px] text-brand-text-muted">{item.createdAt}</span>
                        </div>

                        <h4 className="font-bold text-sm text-brand-navy line-clamp-2">{item.title}</h4>
                        <p className="text-base font-bold text-brand-blue mt-1">{item.priceEgp.toLocaleString()} ج.م</p>
                        <p className="text-[11px] text-brand-text-muted mt-1">{item.location}</p>
                      </div>

                      <div className="pt-3 border-t border-brand-border flex items-center justify-between gap-2">
                        {item.status !== 'sold' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleMarkSold(item.id)}
                          >
                            {language === 'ar' ? 'تم البيع' : 'Mark Sold'}
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEditListing(item)}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-rose-600 hover:text-rose-700"
                          onClick={() => handleDeleteListing(item.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // TAB 6: FAVORITES
        if (activeTab === 'favorites') {
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'السلع المفضلة المحفوظة' : 'Saved Favorites'}
                description={language === 'ar' ? 'السلع التي قمت بحفظها للمتابعة في سوق المستعمل.' : 'Your bookmarked marketplace items.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'المفضلة' : 'Favorites' },
                ]}
              />

              {favoriteItems.length === 0 ? (
                <DashboardSectionCard>
                  <DashboardEmptyState
                    icon={Heart}
                    title={language === 'ar' ? 'لا توجد سلع مفضلة' : 'No favorites yet'}
                    description={language === 'ar' ? 'اضغط على رمز القلب في أي إعلان لحفظه هنا.' : 'Click heart on any item to save.'}
                    actionLabel={language === 'ar' ? 'تصفح السوق' : 'Browse Marketplace'}
                    onAction={() => onNavigate && onNavigate('marketplace')}
                  />
                </DashboardSectionCard>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteItems.map((item) => (
                    <Card key={item.id} className="p-4 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-semibold text-brand-green">{item.conditionLabelAr}</span>
                          <button
                            onClick={() => {
                              const updated = toggleFavorite(item.id);
                              setFavorites(updated);
                            }}
                            className="text-rose-600 hover:text-gray-400 transition-colors"
                            title="Remove favorite"
                          >
                            <Heart className="w-4 h-4 fill-rose-600" />
                          </button>
                        </div>
                        <h4 className="font-bold text-sm text-brand-navy line-clamp-2">{item.title}</h4>
                        <p className="text-base font-bold text-brand-blue mt-1">{item.priceEgp.toLocaleString()} ج.م</p>
                        <p className="text-[11px] text-brand-text-muted mt-1">{item.location}</p>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        onClick={() => onNavigate && onNavigate('marketplace-product', { product: item })}
                      >
                        {language === 'ar' ? 'عرض تفاصيل السلعة' : 'View Item'}
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // TAB 7: MESSAGES (DEMO)
        if (activeTab === 'messages') {
          return (
            <div className="space-y-6 animate-in fade-in duration-150">
              <DashboardPageHeader
                title={language === 'ar' ? 'المحادثات المباشرة (DEMO)' : 'Direct Messages (DEMO)'}
                description={language === 'ar' ? 'محادثات تجريبية آمنة مع الفنيين والبائعين.' : 'Simulated client-provider messaging interface.'}
                breadcrumbs={[
                  { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                  { label: language === 'ar' ? 'الرسائل' : 'Messages' },
                ]}
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[500px] rounded-2xl border border-brand-border bg-white dark:bg-brand-surface overflow-hidden shadow-xs">
                {/* Chat list (4 cols) */}
                <div className="md:col-span-4 border-e border-brand-border p-3 space-y-2 overflow-y-auto">
                  <span className="text-[11px] font-bold text-brand-text-muted px-2 block mb-2">
                    {language === 'ar' ? 'المحادثات النشطة' : 'Active Conversations'}
                  </span>
                  {conversations.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveConversationId(c.id)}
                      className={`w-full text-start p-3 rounded-xl transition-colors space-y-1 ${
                        activeConversationId === c.id
                          ? 'bg-brand-blue-light/60 border border-brand-blue/30'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-brand-navy truncate">{c.withUser}</span>
                        <span className="text-[10px] text-brand-text-muted">{c.time}</span>
                      </div>
                      <p className="text-[11px] text-brand-text-secondary line-clamp-1">{c.lastMessageAr}</p>
                    </button>
                  ))}
                </div>

                {/* Message thread (8 cols) */}
                <div className="md:col-span-8 flex flex-col justify-between h-full bg-brand-bg/30">
                  <div className="p-3 border-b border-brand-border bg-white dark:bg-brand-surface flex items-center justify-between">
                    <span className="font-bold text-xs text-brand-navy">{activeConv.withUser}</span>
                    <Badge variant="accent" size="sm">DEMO CHAT</Badge>
                  </div>

                  <div className="p-4 space-y-3 overflow-y-auto flex-1">
                    {activeConv.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-xs sm:max-w-md p-3 rounded-2xl text-xs ${
                            m.sender === 'me'
                              ? 'bg-brand-blue text-white rounded-ee-none'
                              : 'bg-white dark:bg-brand-surface border border-brand-border text-brand-text-main rounded-es-none'
                          }`}
                        >
                          {m.text}
                        </div>
                        <span className="text-[9px] text-brand-text-muted mt-1 px-1">{m.time}</span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendMessage} className="p-3 border-t border-brand-border bg-white dark:bg-brand-surface flex items-center gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Type a message...'}
                      className="flex-1 text-xs rounded-xl border border-brand-border bg-brand-bg/50 px-3 py-2 text-brand-text-main focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                    <Button type="submit" variant="primary" size="sm">
                      <Send className="w-3.5 h-3.5" />
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          );
        }

        // TAB 8: SETTINGS
        return (
          <div className="space-y-6 animate-in fade-in duration-150 max-w-3xl">
            <DashboardPageHeader
              title={language === 'ar' ? 'إعدادات الحساب والمظهر' : 'Account & Appearance Settings'}
              description={language === 'ar' ? 'التحكم في المظهر الداكن/الفاتح، لغة العرض، وتفضيلات الإشعارات.' : 'Manage dark mode, language, and display preferences.'}
              breadcrumbs={[
                { label: language === 'ar' ? 'لوحة العميل' : 'Dashboard', onClick: () => setActiveTab('overview') },
                { label: language === 'ar' ? 'الإعدادات' : 'Settings' },
              ]}
            />

            {settingsSaved && (
              <div className="p-3 rounded-xl bg-brand-green-light border border-emerald-300 text-brand-green text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === 'ar' ? 'تم حفظ التفضيلات بنجاح!' : 'Preferences saved successfully!'}</span>
              </div>
            )}

            {/* Appearance Settings */}
            <DashboardSectionCard
              title={language === 'ar' ? 'مظهر المنصة (المظهر الليلي / الفاتح)' : 'Appearance & Dark Mode'}
              subtitle={language === 'ar' ? 'اختر النمط المناسب لراحة عينيك' : 'Toggle dark mode or system default'}
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`p-3.5 rounded-xl border text-start flex items-center gap-2.5 transition-all ${
                    theme === 'light'
                      ? 'border-brand-blue bg-blue-50/50 dark:bg-blue-900/30 ring-2 ring-brand-blue/20'
                      : 'border-brand-border'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-500" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">{language === 'ar' ? 'الوضع الفاتح' : 'Light Mode'}</p>
                    <p className="text-[10px] text-brand-text-muted">{language === 'ar' ? 'نهاري' : 'Standard'}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`p-3.5 rounded-xl border text-start flex items-center gap-2.5 transition-all ${
                    theme === 'dark'
                      ? 'border-brand-blue bg-blue-50/50 dark:bg-blue-900/30 ring-2 ring-brand-blue/20'
                      : 'border-brand-border'
                  }`}
                >
                  <Moon className="w-4 h-4 text-brand-blue" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">{language === 'ar' ? 'الوضع الليلي' : 'Dark Mode'}</p>
                    <p className="text-[10px] text-brand-text-muted">{language === 'ar' ? 'مريح للعين' : 'Charcoal midnight'}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme('system')}
                  className={`p-3.5 rounded-xl border text-start flex items-center gap-2.5 transition-all ${
                    theme === 'system'
                      ? 'border-brand-blue bg-blue-50/50 dark:bg-blue-900/30 ring-2 ring-brand-blue/20'
                      : 'border-brand-border'
                  }`}
                >
                  <Globe className="w-4 h-4 text-brand-green" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">{language === 'ar' ? 'تلقائي (النظام)' : 'System'}</p>
                    <p className="text-[10px] text-brand-text-muted">{language === 'ar' ? 'يتبع إعدادات جهازك' : 'Follow OS'}</p>
                  </div>
                </button>
              </div>
            </DashboardSectionCard>

            {/* Language Settings */}
            <DashboardSectionCard
              title={language === 'ar' ? 'لغة الواجهة والاتجاه' : 'Language & Direction'}
              subtitle={language === 'ar' ? 'يدعم قريب العربية بالكامل (RTL) والإنجليزية (LTR)' : 'Switch language seamlessly'}
            >
              <div className="flex items-center gap-3">
                <Button
                  variant={language === 'ar' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => language !== 'ar' && toggleLanguage()}
                >
                  العربية (RTL)
                </Button>
                <Button
                  variant={language === 'en' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => language !== 'en' && toggleLanguage()}
                >
                  English (LTR)
                </Button>
              </div>
            </DashboardSectionCard>

            {/* Profile Fields */}
            <DashboardSectionCard
              title={language === 'ar' ? 'بيانات الملف الشخصي' : 'Profile Information'}
              subtitle={language === 'ar' ? 'الاسم والمدينة المعروضين في إعلاناتك' : 'Displayed in your marketplace items'}
            >
              <div className="space-y-4 max-w-md">
                <Input
                  label={language === 'ar' ? 'الاسم الظاهر' : 'Display Name'}
                  defaultValue="أحمد محمود"
                />
                <Input
                  label={language === 'ar' ? 'المدينة / المنطقة' : 'City / District'}
                  defaultValue="التجمع الخامس، القاهرة"
                />
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setSettingsSaved(true);
                    setTimeout(() => setSettingsSaved(false), 2500);
                  }}
                >
                  {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                </Button>
              </div>
            </DashboardSectionCard>

            {/* Reset Demo Data */}
            <DashboardSectionCard
              title={language === 'ar' ? 'إعادة ضبط البيانات التجريبية' : 'Demo State Reset'}
              subtitle={language === 'ar' ? 'استعادة الحالة الأولية لجميع الطلبات والعروض' : 'Restore initial demo records'}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-brand-text-secondary max-w-sm">
                  {language === 'ar'
                    ? 'يمسح التعديلات المحلية ويعيد تحميل البيانات النموذجية الأصلية.'
                    : 'Clears modified local storage and resets sample records.'}
                </span>
                <Button
                  variant="danger"
                  size="sm"
                  startIcon={RotateCcw}
                  onClick={handleResetData}
                >
                  {language === 'ar' ? 'إعادة ضبط' : 'Reset'}
                </Button>
              </div>
            </DashboardSectionCard>
          </div>
        );
      }}

      {/* Confirmation Dialog */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-brand-surface max-w-md w-full rounded-2xl p-6 border border-brand-border shadow-qareeb-dropdown space-y-4 animate-in fade-in zoom-in-95">
            <h4 className="font-bold text-base text-brand-navy">{confirmModal.title}</h4>
            <p className="text-xs text-brand-text-secondary leading-relaxed">{confirmModal.message}</p>
            <div className="pt-2 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setConfirmModal(null)}>
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button variant={confirmModal.variant || 'primary'} size="sm" onClick={confirmModal.onConfirm}>
                {confirmModal.confirmLabel || (language === 'ar' ? 'تأكيد' : 'Confirm')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Listing Modal */}
      {editListingModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-brand-surface max-w-md w-full rounded-2xl p-6 border border-brand-border shadow-qareeb-dropdown space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-brand-border">
              <h4 className="font-bold text-base text-brand-navy">{language === 'ar' ? 'تعديل الإعلان' : 'Edit Listing'}</h4>
              <button onClick={() => setEditListingModal(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <Input
                label={language === 'ar' ? 'عنوان الإعلان' : 'Title'}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <Input
                label={language === 'ar' ? 'السعر المطلوب (ج.م)' : 'Price (EGP)'}
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
              />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setEditListingModal(null)}>
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveListingEdit}>
                {language === 'ar' ? 'حفظ التعديل' : 'Save Edit'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
