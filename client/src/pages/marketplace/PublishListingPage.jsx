import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import {
  MARKETPLACE_CATEGORIES,
  saveUserListing,
} from '../../data/mockData';
import { Container } from '../../components/ui/Container';
import { Section } from '../../components/ui/Section';
import {
  PageTitle,
  SectionTitle,
  BodyText,
  SubtleText,
} from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Textarea } from '../../components/ui/FormElements';
import {
  Upload,
  X,
  MapPin,
  Tag,
  CheckCircle2,
  AlertCircle,
  Eye,
  Save,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';

export function PublishListingPage({ onNavigate, onListingCreated }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('furniture');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [condition, setCondition] = useState('good');
  const [description, setDescription] = useState('');
  const [governorate, setGovernorate] = useState('القاهرة');
  const [city, setCity] = useState('المعادي');
  const [uploadedPhotos, setUploadedPhotos] = useState([]);

  // UI States
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDraftSaved, setIsDraftSaved] = useState(false);
  const [publishedItem, setPublishedItem] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newPreviews = files.map((file) => ({
      id: Math.random().toString(36).substring(2, 9),
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setUploadedPhotos((prev) => [...prev, ...newPreviews].slice(0, 5));
  };

  const handleRemovePhoto = (id) => {
    setUploadedPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const validate = () => {
    const errs = {};
    if (!title.trim()) {
      errs.title = language === 'ar' ? 'عنوان الإعلان مطلوب' : 'Listing title is required';
    } else if (title.trim().length < 5) {
      errs.title = language === 'ar' ? 'العنوان يجب ألا يقل عن ٥ أحرف' : 'Title must be at least 5 characters';
    }

    if (!price || Number(price) <= 0) {
      errs.price = language === 'ar' ? 'يرجى تحديد سعر بيع صحيح' : 'Valid price is required';
    }

    if (!description.trim()) {
      errs.description = language === 'ar' ? 'يرجى كتابة وصف تفصيلي للمنتج' : 'Description is required';
    } else if (description.trim().length < 15) {
      errs.description = language === 'ar' ? 'الوصف يجب ألا يقل عن ١٥ حرفاً للتوضيح' : 'Description must be at least 15 characters';
    }

    if (!city.trim()) {
      errs.city = language === 'ar' ? 'المدينة أو الحي مطلوب' : 'Area/City is required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveDraft = () => {
    setIsDraftSaved(true);
    setTimeout(() => setIsDraftSaved(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const newItem = saveUserListing({
      title,
      category,
      priceEgp: Number(price),
      originalPriceEgp: originalPrice ? Number(originalPrice) : null,
      condition,
      conditionLabelAr:
        condition === 'like_new'
          ? 'استعمال خفيف جداً'
          : condition === 'good'
          ? 'حالة ممتازة'
          : 'حالة مقبولة',
      conditionLabelEn: condition === 'like_new' ? 'Like New' : 'Good',
      description,
      governorate,
      location: `${city}، ${governorate}`,
      seller: {
        name: language === 'ar' ? 'أنت (حسابك)' : 'You (Your Account)',
        joinedDate: 'عضو جديد',
        phoneObfuscated: '010 **** 1234',
        rating: 5.0,
      },
      imagesCount: uploadedPhotos.length,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setPublishedItem(newItem);
    }, 1200);
  };

  return (
    <Section spacing="normal" bg="bg">
      <Container size="narrow">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => onNavigate && onNavigate('marketplace')}
            className="text-xs font-semibold text-brand-text-secondary hover:text-brand-navy flex items-center gap-1.5 transition-colors"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'العودة لسوق المستعمل' : 'Back to Marketplace'}</span>
          </button>
          <Badge variant="accent" size="sm">
            {language === 'ar' ? 'إضافة إعلان جديد' : 'Publish Listing'}
          </Badge>
        </div>

        {/* Confirmation Screen */}
        {publishedItem ? (
          <Card className="p-8 sm:p-12 text-center border-brand-border space-y-6">
            <div className="w-16 h-16 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <Badge variant="success" size="sm">
                {language === 'ar' ? 'تم نشر الإعلان بنجاح (محاكاة DEMO)' : 'Listing Published (DEMO)'}
              </Badge>
              <PageTitle className="text-2xl sm:text-3xl">
                {language === 'ar' ? 'إعلانك أصبح متاحاً الآن في سوق المستعمل' : 'Your Listing is Now Live!'}
              </PageTitle>
              <BodyText size="normal" className="max-w-md mx-auto">
                {language === 'ar'
                  ? 'تم حفظ الإعلان محلياً في المتصفح. يمكن للمشترين المهتمين في محيط منطقتك رؤية الإعلان والتواصل معك.'
                  : 'Your listing is saved locally and visible in the marketplace catalog.'}
              </BodyText>
            </div>

            <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border max-w-sm mx-auto text-xs space-y-1">
              <p className="font-bold text-brand-navy">{publishedItem.title}</p>
              <p className="text-brand-blue font-bold">{publishedItem.priceEgp.toLocaleString()} ج.م</p>
              <p className="text-brand-text-muted">{publishedItem.location}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  if (onListingCreated) onListingCreated(publishedItem);
                  else if (onNavigate) onNavigate('marketplace');
                }}
              >
                {language === 'ar' ? 'عرض الإعلان في السوق' : 'View in Catalog'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setPublishedItem(null);
                  setTitle('');
                  setPrice('');
                  setDescription('');
                  setUploadedPhotos([]);
                }}
              >
                {language === 'ar' ? 'إضافة إعلان آخر' : 'Publish Another Item'}
              </Button>
            </div>
          </Card>
        ) : (
          /* Listing Form Frame */
          <Card className="p-6 sm:p-10 border-brand-border shadow-qareeb-card space-y-8">
            <div className="space-y-1">
              <PageTitle className="text-2xl sm:text-3xl">
                {language === 'ar' ? 'اعرض منتجك للبيع في قريب' : 'Post Your Second-Hand Item'}
              </PageTitle>
              <SubtleText>
                {language === 'ar'
                  ? 'انشر أثاثك أو أجهزتك المنزلية بسهولة واكسب مشترين جادين بالقرب منك.'
                  : 'Reach serious buyers in your Egyptian district in just minutes.'}
              </SubtleText>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Title */}
              <Input
                label={language === 'ar' ? 'عنوان الإعلان' : 'Listing Title'}
                placeholder={
                  language === 'ar'
                    ? 'مثال: غسالة إل جي ٨ كجم إنفرتر أو طقم كنب زان'
                    : 'e.g. LG 8kg Inverter Washer or Beech Sofa'
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                error={errors.title}
                required
              />

              {/* Category & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label={language === 'ar' ? 'القسم' : 'Category'}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  options={MARKETPLACE_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
                    value: c.id,
                    label: language === 'ar' ? c.nameAr : c.nameEn,
                  }))}
                  required
                />

                <Select
                  label={language === 'ar' ? 'حالة المنتج' : 'Condition'}
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  options={[
                    { value: 'like_new', label: language === 'ar' ? 'كالجديد / استعمال خفيف' : 'Like New' },
                    { value: 'good', label: language === 'ar' ? 'حالة ممتازة' : 'Good / Working' },
                    { value: 'fair', label: language === 'ar' ? 'حالة متوسطة ومقبولة' : 'Fair' },
                  ]}
                  required
                />
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={language === 'ar' ? 'السعر المطلوب (ج.م)' : 'Asking Price (EGP)'}
                  type="number"
                  placeholder="3500"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  error={errors.price}
                  required
                />

                <Input
                  label={language === 'ar' ? 'سعر الشراء جديداً (اختياري للمقارنة)' : 'Original Price (Optional)'}
                  type="number"
                  placeholder="5000"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  helperText={language === 'ar' ? 'يظهر مشطوباً لإبراز نسبة التوفير' : 'Shows as crossed-out discount'}
                />
              </div>

              {/* Description */}
              <Textarea
                label={language === 'ar' ? 'وصف المنتج وتفاصيل الاستخدام' : 'Description & Notes'}
                placeholder={
                  language === 'ar'
                    ? 'وضح مدة الاستخدام، حالة التشغيل، الملحقات المتوفرة، وسبب البيع...'
                    : 'Describe usage duration, working condition, accessories included...'
                }
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                error={errors.description}
                required
              />

              {/* Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label={language === 'ar' ? 'المحافظة' : 'Governorate'}
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  options={[
                    { value: 'القاهرة', label: 'القاهرة (Cairo)' },
                    { value: 'الجيزة', label: 'الجيزة (Giza)' },
                    { value: 'الإسكندرية', label: 'الإسكندرية (Alexandria)' },
                  ]}
                  required
                />

                <Input
                  label={language === 'ar' ? 'المدينة أو الحي' : 'District/City'}
                  placeholder={language === 'ar' ? 'مثال: المعادي، دجلة' : 'e.g. Maadi, Degla'}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  error={errors.city}
                  required
                />
              </div>

              {/* Photos Upload */}
              <div>
                <label className="block text-supporting font-medium text-brand-text-main mb-1.5">
                  {language === 'ar' ? 'صور المنتج (حتى ٥ صور)' : 'Product Images (Up to 5)'}
                </label>
                <div className="border-2 border-dashed border-brand-border hover:border-brand-blue rounded-2xl p-6 text-center transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    id="product-photos-upload"
                    className="sr-only"
                  />
                  <label
                    htmlFor="product-photos-upload"
                    className="cursor-pointer flex flex-col items-center justify-center space-y-2"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-brand-blue hover:underline">
                      {language === 'ar' ? 'اختر صوراً واضحة للمنتج' : 'Upload clear product images'}
                    </span>
                    <span className="text-[11px] text-brand-text-muted">
                      {language === 'ar' ? 'الصور الواضحة تزيد فرص البيع بنسبة ٨٠٪' : 'Clear photos boost buyer interest by 80%'}
                    </span>
                  </label>
                </div>

                {uploadedPhotos.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-3">
                    {uploadedPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative w-20 h-20 rounded-xl border border-brand-border overflow-hidden shadow-sm"
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(photo.id)}
                          className="absolute top-1 end-1 p-1 rounded-full bg-black/60 text-white hover:bg-rose-600 transition-colors"
                          aria-label="Remove photo"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    startIcon={Save}
                    onClick={handleSaveDraft}
                  >
                    {isDraftSaved
                      ? language === 'ar' ? 'تم الحفظ مسودة!' : 'Draft Saved!'
                      : language === 'ar' ? 'حفظ مسودة' : 'Save Draft'}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    startIcon={Eye}
                    onClick={() => {
                      if (validate()) setShowPreviewModal(true);
                    }}
                  >
                    {language === 'ar' ? 'معاينة الإعلان' : 'Preview'}
                  </Button>
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  isLoading={isSubmitting}
                  endIcon={ArrowIcon}
                  className="w-full sm:w-auto"
                >
                  {language === 'ar' ? 'نشر الإعلان الآن' : 'Publish Listing'}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Preview Modal */}
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-7 border border-brand-border shadow-qareeb-dropdown space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                <h4 className="font-bold text-base text-brand-navy">
                  {language === 'ar' ? 'معاينة الإعلان قبل النشر' : 'Preview Listing'}
                </h4>
                <button onClick={() => setShowPreviewModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-brand-text-muted">{language === 'ar' ? 'العنوان:' : 'Title:'}</span>
                  <p className="font-bold text-sm text-brand-navy">{title}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-brand-text-muted">{language === 'ar' ? 'السعر:' : 'Price:'}</span>
                    <p className="font-bold text-base text-brand-blue">{Number(price).toLocaleString()} ج.م</p>
                  </div>
                  <div>
                    <span className="text-brand-text-muted">{language === 'ar' ? 'الحالة:' : 'Condition:'}</span>
                    <p className="font-semibold text-brand-navy">{condition}</p>
                  </div>
                </div>
                <div>
                  <span className="text-brand-text-muted">{language === 'ar' ? 'الموقع:' : 'Location:'}</span>
                  <p className="font-semibold text-brand-text-main">{city}، {governorate}</p>
                </div>
                <div>
                  <span className="text-brand-text-muted">{language === 'ar' ? 'الوصف:' : 'Description:'}</span>
                  <p className="text-brand-text-secondary leading-relaxed mt-0.5">{description}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-brand-border flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => setShowPreviewModal(false)}>
                  {language === 'ar' ? 'إغلاق' : 'Close'}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleSubmit({ preventDefault: () => {} });
                  }}
                >
                  {language === 'ar' ? 'موافق، انشر الآن' : 'Looks Good, Publish'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
