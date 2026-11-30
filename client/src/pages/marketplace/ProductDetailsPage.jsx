import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import {
  MOCK_LISTINGS,
  getFavorites,
  toggleFavorite,
} from '../../data/mockData';
import { Container } from '../../components/ui/Container';
import { Section } from '../../components/ui/Section';
import {
  PageTitle,
  SectionTitle,
  CardTitle,
  BodyText,
  SubtleText,
} from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AppImage } from '../../components/ui/AppImage';
import {
  Heart,
  Share2,
  MapPin,
  Clock,
  ShieldCheck,
  Eye,
  Flag,
  Phone,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  CheckCircle2,
  AlertTriangle,
  X,
  User,
  ShieldAlert,
} from 'lucide-react';

export function ProductDetailsPage({ product = MOCK_LISTINGS[0], onNavigate, onSelectProduct }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [showContactModal, setShowContactModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const isFav = favorites.includes(product.id);

  const handleToggleFav = () => {
    const updated = toggleFavorite(product.id);
    setFavorites(updated);
  };

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Find similar items in same category
  const similarItems = MOCK_LISTINGS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 3);

  const productImages = (product.images && product.images.length > 0)
    ? product.images
    : product.image
    ? [product.image]
    : ['/images/products/appliance_1.webp'];

  const currentImageSrc = productImages[activeImageIndex] || productImages[0];

  return (
    <Section spacing="normal" bg="bg">
      <Container>
        {/* Breadcrumb & Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onNavigate && onNavigate('marketplace')}
            className="text-xs font-semibold text-brand-text-secondary hover:text-brand-navy flex items-center gap-1.5 transition-colors"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'العودة لسوق المستعمل' : 'Back to Marketplace'}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 font-medium">
              DEMO LISTING • إعلان تجريبي
            </span>
            <button
              onClick={handleShare}
              className="p-2 rounded-xl border border-brand-border bg-white text-brand-text-secondary hover:text-brand-navy transition-colors text-xs flex items-center gap-1.5"
              title="Share"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'مشاركة' : 'Share')}</span>
            </button>
            <button
              onClick={handleToggleFav}
              className={`p-2 rounded-xl border border-brand-border bg-white transition-colors text-xs flex items-center gap-1.5 ${
                isFav ? 'text-rose-600 bg-rose-50 border-rose-200' : 'text-brand-text-secondary hover:text-rose-600'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-600' : ''}`} />
              <span>{isFav ? (language === 'ar' ? 'في المفضلة' : 'Saved') : (language === 'ar' ? 'حفظ' : 'Save')}</span>
            </button>
          </div>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Visual Gallery Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Image Frame */}
            <div className="w-full h-80 sm:h-96 rounded-3xl bg-slate-100 dark:bg-slate-800 border border-brand-border relative overflow-hidden shadow-qareeb-card">
              <AppImage
                src={currentImageSrc}
                alt={product.title}
                fit="contain"
                className="p-2 sm:p-4"
                fallbackIcon={ShoppingBag}
                fallbackText={product.title}
              />

              {/* Status Badges */}
              <div className="absolute top-4 start-4 flex items-center gap-2 pointer-events-none">
                <Badge variant="navy" size="md">
                  {product.conditionLabelAr}
                </Badge>
                <Badge variant="accent" size="md">
                  {product.category}
                </Badge>
              </div>

              <div className="absolute bottom-4 end-4 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-mono pointer-events-none">
                {activeImageIndex + 1} / {productImages.length}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            {productImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {productImages.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`
                      w-20 h-20 rounded-xl border-2 overflow-hidden bg-slate-50 dark:bg-slate-800 p-1 flex items-center justify-center transition-all shrink-0
                      ${
                        activeImageIndex === idx
                          ? 'border-brand-blue ring-2 ring-brand-blue/20'
                          : 'border-brand-border hover:border-gray-300 opacity-70 hover:opacity-100'
                      }
                    `}
                  >
                    <AppImage
                      src={imgSrc}
                      alt={`${product.title} - ${idx + 1}`}
                      fit="contain"
                      containerClassName="w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Technical Specs */}
            <Card className="p-6 border-brand-border space-y-4 mt-6">
              <h3 className="text-base font-bold text-brand-navy">
                {language === 'ar' ? 'تفاصيل ووصف المنتج' : 'Product Description & Condition'}
              </h3>
              <p className="text-body text-brand-text-secondary leading-relaxed whitespace-pre-line">
                {product.description}
              </p>

              {/* Safe Inspection Disclaimer */}
              <div className="p-4 rounded-2xl bg-brand-blue-light/40 border border-blue-200 flex items-start gap-3 text-xs text-brand-navy">
                <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {language === 'ar' ? 'إرشادات المعاينة والشراء الآمن' : 'Safe Inspection Guarantee'}
                  </p>
                  <p className="text-brand-text-secondary mt-0.5 leading-relaxed">
                    {language === 'ar'
                      ? 'ننصح دائماً بمعاينة المنتج شخصياً واختبار سلامة الأجهزة الكهربائية قبل دفع أي مبالغ. لا تقم بتحويل عربون مسبق لأي بائع.'
                      : 'Always inspect second-hand goods in person and test functionality before paying. Never send deposits in advance.'}
                  </p>
                </div>
              </div>

              {/* Report Listing Trigger */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowReportModal(true)}
                  className="text-xs text-brand-text-muted hover:text-brand-status-error flex items-center gap-1.5 transition-colors"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'إبلاغ عن هذا الإعلان' : 'Report this listing'}</span>
                </button>
              </div>
            </Card>
          </div>

          {/* Pricing, Location & Seller Profile (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main Action Box */}
            <Card className="p-6 sm:p-7 border-brand-border shadow-qareeb-card space-y-6">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-brand-navy leading-snug">
                  {product.title}
                </h1>
                <div className="flex items-center gap-3 text-caption text-brand-text-secondary">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                    <span>{product.location}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-text-muted" />
                    <span>{product.createdAt}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-brand-text-muted" />
                    <span>{product.viewsCount} {language === 'ar' ? 'مشاهدة' : 'views'}</span>
                  </span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-brand-text-muted block">
                    {language === 'ar' ? 'السعر المطلوب' : 'Asking Price'}
                  </span>
                  <p className="text-3xl font-bold text-brand-blue">
                    {product.priceEgp.toLocaleString()}{' '}
                    <span className="text-sm font-semibold text-brand-text-secondary">ج.م</span>
                  </p>
                </div>
                {product.originalPriceEgp && (
                  <div className="text-end">
                    <span className="text-[11px] text-brand-text-muted block">
                      {language === 'ar' ? 'سعر الشراء جديداً' : 'Original Price'}
                    </span>
                    <span className="text-sm font-semibold text-brand-text-muted line-through">
                      {product.originalPriceEgp.toLocaleString()} ج.م
                    </span>
                  </div>
                )}
              </div>

              {/* Primary Contact Action Button */}
              <div className="space-y-3">
                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  startIcon={Phone}
                  onClick={() => setShowContactModal(true)}
                >
                  {language === 'ar' ? 'إظهار بيانات التواصل مع البائع' : 'Contact Seller'}
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  size="md"
                  startIcon={MessageSquare}
                  onClick={() => setShowContactModal(true)}
                >
                  {language === 'ar' ? 'إرسال رسالة استفسار' : 'Send Inquiry Message'}
                </Button>
              </div>

              {/* Seller Profile Summary */}
              <div className="pt-5 border-t border-brand-border space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-text-muted">
                  {language === 'ar' ? 'بيانات البائع' : 'Seller Profile'}
                </h4>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-base">
                    {product.seller.name.charAt(0)}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-brand-navy">
                        {product.seller.name}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    </div>
                    <p className="text-caption text-brand-text-secondary">
                      {product.seller.joinedDate}
                    </p>
                    <p className="text-[11px] text-brand-blue font-mono font-medium" dir="ltr">
                      {product.seller.phoneObfuscated}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Approximate Location Notice */}
            <Card className="p-5 border-brand-border space-y-2">
              <h4 className="font-bold text-sm text-brand-navy flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-blue" />
                <span>{language === 'ar' ? 'الموقع التقريبي للمعاينة' : 'Approximate Inspection Area'}</span>
              </h4>
              <p className="text-xs text-brand-text-secondary leading-relaxed">
                {product.location}
              </p>
              <SubtleText>
                {language === 'ar'
                  ? 'يتم تنسيق موعد ومكان المعاينة الدقيق مباشرة مع البائع عند التواصل.'
                  : 'Exact meetup address is coordinated directly with the seller upon contact.'}
              </SubtleText>
            </Card>
          </div>
        </div>

        {/* Similar Items Section */}
        {similarItems.length > 0 && (
          <div className="mt-16 pt-10 border-t border-brand-border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xl text-brand-navy">
                {language === 'ar' ? 'منتجات مشابهة قد تهمك' : 'Similar Listings You Might Like'}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                endIcon={ArrowIcon}
                onClick={() => onNavigate && onNavigate('marketplace')}
              >
                {language === 'ar' ? 'المزيد من هذا القسم' : 'More in this category'}
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {similarItems.map((item) => (
                <Card
                  key={item.id}
                  hover
                  className="flex flex-col justify-between"
                  onClick={() => onSelectProduct && onSelectProduct(item)}
                >
                  <div>
                    <div className="h-40 rounded-xl bg-slate-100 dark:bg-slate-800 mb-3 overflow-hidden border border-brand-border">
                      <AppImage
                        src={item.thumbnail || item.image || item.images?.[0]}
                        alt={item.title}
                        fit="cover"
                        fallbackIcon={ShoppingBag}
                      />
                    </div>
                    <CardTitle className="text-sm line-clamp-1 mb-1">
                      {item.title}
                    </CardTitle>
                    <p className="text-caption text-brand-text-secondary">
                      {item.location}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-brand-border flex items-center justify-between">
                    <span className="font-bold text-brand-blue text-sm">
                      {item.priceEgp.toLocaleString()} ج.م
                    </span>
                    <Button variant="secondary" size="sm">
                      {language === 'ar' ? 'عرض' : 'View'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Seller Safe Contact Modal */}
        {showContactModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-7 border border-brand-border shadow-qareeb-dropdown space-y-5 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-brand-green" />
                  <h3 className="font-bold text-lg text-brand-navy">
                    {language === 'ar' ? 'التواصل مع البائع' : 'Seller Contact'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2">
                <p className="text-xs text-brand-text-muted">
                  {language === 'ar' ? 'الاسم:' : 'Name:'} <span className="font-bold text-brand-navy">{product.seller.name}</span>
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-brand-text-muted">{language === 'ar' ? 'رقم الهاتف:' : 'Phone:'}</span>
                  <code className="text-base font-bold text-brand-blue font-mono" dir="ltr">
                    +20 10 {Math.floor(1000 + Math.random() * 9000)} {Math.floor(1000 + Math.random() * 9000)}
                  </code>
                </div>
              </div>

              {/* Safe Guidelines */}
              <div className="space-y-2 text-xs text-brand-text-secondary">
                <p className="font-bold text-brand-navy">
                  {language === 'ar' ? 'نصائح مهمة لمعاملة آمنة:' : 'Safety Guidelines:'}
                </p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>{language === 'ar' ? 'تمت معاينة السلعة في مكان عام أو سكني آمن.' : 'Meet in a safe location for inspection.'}</li>
                  <li>{language === 'ar' ? 'لا تقم بدفع أي مبالغ أو عربون قبل الاستلام والتجربة.' : 'Never transfer funds before testing the item.'}</li>
                  <li>{language === 'ar' ? 'تأكد من مطابقة السلعة للمواصفات المعروضة.' : 'Verify specs match the listing.'}</li>
                </ul>
              </div>

              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={() => setShowContactModal(false)}
              >
                {language === 'ar' ? 'تم، اتصل بالبائع الآن' : 'Done, Call Seller'}
              </Button>
            </div>
          </div>
        )}

        {/* Report Listing Modal */}
        {showReportModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-md w-full rounded-2xl p-6 border border-brand-border shadow-qareeb-dropdown space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-brand-navy flex items-center gap-1.5">
                  <Flag className="w-4 h-4 text-brand-status-error" />
                  <span>{language === 'ar' ? 'إبلاغ عن محتوى هذا الإعلان' : 'Report Listing'}</span>
                </h3>
                <button onClick={() => setShowReportModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {reportSubmitted ? (
                <div className="p-4 rounded-xl bg-brand-green-light text-brand-green text-xs font-medium space-y-1">
                  <p className="font-bold">{language === 'ar' ? 'تم استلام بلاغك بنجاح' : 'Report Received'}</p>
                  <p>{language === 'ar' ? 'سيتم فحص الإعلان بواسطة فريق الإشراف خلال ٢٤ ساعة.' : 'Will be reviewed within 24 hours.'}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-brand-text-secondary">
                    {language === 'ar'
                      ? 'يرجى توضيح سبب الإبلاغ (سلعة مقلدة، سعر وهمي، محتوى مضلل):'
                      : 'Please explain reason (counterfeit, misleading price, spam):'}
                  </p>
                  <textarea
                    rows={3}
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    placeholder={language === 'ar' ? 'اكتب ملاحظاتك هنا...' : 'Reason for reporting...'}
                    className="w-full text-xs p-3 rounded-xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setShowReportModal(false)}>
                      {t('actions.cancel')}
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={!reportReason.trim()}
                      onClick={() => {
                        setReportSubmitted(true);
                        setTimeout(() => {
                          setShowReportModal(false);
                          setReportSubmitted(false);
                          setReportReason('');
                        }, 2000);
                      }}
                    >
                      {language === 'ar' ? 'إرسال البلاغ' : 'Submit Report'}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
