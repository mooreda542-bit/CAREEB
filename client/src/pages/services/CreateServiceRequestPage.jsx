import React, { useState, useEffect } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { SERVICE_CATEGORIES, saveUserRequest } from '../../data/mockData';
import { Container } from '../../components/ui/Container';
import { Section } from '../../components/ui/Section';
import { PageTitle, SectionTitle, BodyText, SubtleText } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Textarea } from '../../components/ui/FormElements';
import {
  Wrench,
  Zap,
  Wind,
  Hammer,
  Paintbrush,
  Sparkles,
  Settings,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Upload,
  X,
  MapPin,
  Clock,
  ShieldCheck,
  AlertCircle,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';

export function CreateServiceRequestPage({ initialCategory, onNavigate, onViewOffers }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const [currentStep, setCurrentStep] = useState(1); // 1: Category, 2: Problem, 3: Location, 4: Review, 5: Confirmation

  // Form State
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'plumbing');

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('normal'); // 'urgent' | 'normal' | 'scheduled'
  const [uploadedPhotos, setUploadedPhotos] = useState([]); // array of preview urls
  const [governorate, setGovernorate] = useState('القاهرة');
  const [city, setCity] = useState('التجمع الخامس');
  const [locationDetails, setLocationDetails] = useState('');

  // Errors & UI state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdRequestId, setCreatedRequestId] = useState(null);

  // Icon mapping
  const categoryIcons = {
    plumbing: Wrench,
    electrical: Zap,
    ac: Wind,
    carpentry: Hammer,
    painting: Paintbrush,
    cleaning: Sparkles,
    appliance_repair: Wrench,
    maintenance: Settings,
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Create object URLs for frontend preview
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

  const validateStep2 = () => {
    const errs = {};
    if (!title.trim()) {
      errs.title = language === 'ar' ? 'عنوان الطلب مطلوب' : 'Request title is required';
    } else if (title.trim().length < 5) {
      errs.title = language === 'ar' ? 'العنوان يجب ألا يقل عن ٥ أحرف' : 'Title must be at least 5 characters';
    }

    if (!description.trim()) {
      errs.description = language === 'ar' ? 'يرجى كتابة تفاصيل المشكلة' : 'Please provide problem details';
    } else if (description.trim().length < 15) {
      errs.description = language === 'ar' ? 'الوصف يجب ألا يقل عن ١٥ حرفاً للتوضيح' : 'Description must be at least 15 characters';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs = {};
    if (!city.trim()) {
      errs.city = language === 'ar' ? 'يرجى تحديد الحي أو المنطقة' : 'Area/City is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!selectedCategory) {
        setErrors({ category: language === 'ar' ? 'يرجى اختيار القسم' : 'Please select a category' });
        return;
      }
      setErrors({});
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) {
        setCurrentStep(3);
      }
    } else if (currentStep === 3) {
      if (validateStep3()) {
        setCurrentStep(4);
      }
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const newReq = saveUserRequest({
      category: selectedCategory,
      title,
      description,
      governorate,
      city,
      locationDetails,
      urgency,
      imagesCount: uploadedPhotos.length,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setCreatedRequestId(newReq.id || 'req-101');
      setCurrentStep(5);
    }, 1200);
  };

  const stepsLabels = [
    { num: 1, title: language === 'ar' ? 'القسم' : 'Category' },
    { num: 2, title: language === 'ar' ? 'المشكلة' : 'Details' },
    { num: 3, title: language === 'ar' ? 'الموقع' : 'Location' },
    { num: 4, title: language === 'ar' ? 'المراجعة' : 'Review' },
  ];

  return (
    <Section spacing="normal" bg="bg">
      <Container size="narrow">
        {/* Breadcrumb & Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => onNavigate && onNavigate('services')}
            className="text-xs font-semibold text-brand-text-secondary hover:text-brand-navy flex items-center gap-1.5 transition-colors"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'العودة لدليل الخدمات' : 'Back to Services'}</span>
          </button>
          <Badge variant="primary" size="sm">
            {language === 'ar' ? 'طلب خدمة منزلية' : 'Create Service Request'}
          </Badge>
        </div>

        {/* Multi-step Card Frame */}
        <Card className="p-6 sm:p-10 border-brand-border shadow-qareeb-card">
          {/* Progress Stepper (Steps 1 to 4) */}
          {currentStep < 5 && (
            <div className="mb-8 border-b border-brand-border pb-6">
              <div className="flex items-center justify-between max-w-lg mx-auto relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 start-0 end-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
                <div
                  className="absolute top-1/2 start-0 h-0.5 bg-brand-blue -translate-y-1/2 z-0 transition-all duration-300"
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                />

                {stepsLabels.map((s) => {
                  const isActive = currentStep === s.num;
                  const isCompleted = currentStep > s.num;
                  return (
                    <div key={s.num} className="flex flex-col items-center relative z-10">
                      <div
                        className={`
                          w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all
                          ${
                            isCompleted
                              ? 'bg-brand-blue text-white ring-4 ring-blue-100'
                              : isActive
                              ? 'bg-brand-navy text-white ring-4 ring-blue-100'
                              : 'bg-white border-2 border-gray-300 text-brand-text-muted'
                          }
                        `}
                      >
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                      </div>
                      <span
                        className={`text-[11px] font-medium mt-1.5 ${
                          isActive ? 'text-brand-navy font-bold' : 'text-brand-text-muted'
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 1: CATEGORY SELECTION */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <PageTitle className="text-xl sm:text-2xl mb-1">
                  {language === 'ar' ? 'حدد قسم الخدمة المطلوبة' : 'Select Service Category'}
                </PageTitle>
                <SubtleText>
                  {language === 'ar'
                    ? 'اختر التخصص المناسب لتصل مشكلتك للفنيين المعتمدين الأقرب لك.'
                    : 'Choose the appropriate category to route your request to qualified specialists.'}
                </SubtleText>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2">
                {SERVICE_CATEGORIES.map((cat) => {
                  const Icon = categoryIcons[cat.id] || Wrench;
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`
                        p-4 rounded-2xl border text-start flex flex-col justify-between transition-all duration-150 min-h-[110px]
                        ${
                          isSelected
                            ? 'border-brand-blue bg-brand-blue-light/50 ring-2 ring-brand-blue/30 shadow-sm'
                            : 'border-brand-border bg-white hover:border-gray-300 hover:bg-gray-50/50'
                        }
                      `}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                          isSelected ? 'bg-brand-blue text-white' : 'bg-gray-100 text-brand-navy'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-brand-navy">
                          {language === 'ar' ? cat.nameAr : cat.nameEn}
                        </h4>
                        <p className="text-[11px] text-brand-text-muted mt-0.5">
                          {cat.prosCount} {language === 'ar' ? 'فني مسجل' : 'pros'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {errors.category && (
                <p className="text-xs text-brand-status-error font-medium">{errors.category}</p>
              )}

              <div className="pt-4 flex justify-end">
                <Button variant="primary" size="lg" endIcon={ArrowIcon} onClick={handleNext}>
                  {language === 'ar' ? 'متابعة لتفاصيل المشكلة' : 'Continue to Problem Details'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: PROBLEM DESCRIPTION */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <PageTitle className="text-xl sm:text-2xl mb-1">
                  {language === 'ar' ? 'صف المشكلة بالتفصيل' : 'Describe the Problem'}
                </PageTitle>
                <SubtleText>
                  {language === 'ar'
                    ? 'كلما كان الوصف دقيقاً، كلما كانت عروض الأسعار أكثر دقة ومناسبة.'
                    : 'Accurate details help professionals provide precise and realistic cost estimates.'}
                </SubtleText>
              </div>

              <Input
                label={language === 'ar' ? 'عنوان موجز للمشكلة' : 'Brief Problem Title'}
                placeholder={
                  language === 'ar'
                    ? 'مثال: تسريب مياه من حنفية المطبخ أو تكييف لا يبرد'
                    : 'e.g. Leaking kitchen tap or weak AC cooling'
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                error={errors.title}
                required
              />

              <Textarea
                label={language === 'ar' ? 'التفاصيل وملاحظات الأعطال' : 'Detailed Description'}
                placeholder={
                  language === 'ar'
                    ? 'اشرح متى بدأت المشكلة، نوع الجهاز أو الماركة، وأي تفاصيل تساعد الفني...'
                    : 'Explain when it started, brand/model, and any relevant details...'
                }
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                error={errors.description}
                required
              />

              {/* Urgency Selection */}
              <div>
                <label className="block text-supporting font-medium text-brand-text-main mb-2">
                  {language === 'ar' ? 'درجة الاستعجال المطلوبة' : 'Urgency Level'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'urgent',
                      title: language === 'ar' ? 'عاجل جداً' : 'Urgent',
                      desc: language === 'ar' ? 'خلال ساعات اليوم' : 'Within hours today',
                      color: 'border-rose-300 text-rose-700 bg-rose-50/50',
                    },
                    {
                      id: 'normal',
                      title: language === 'ar' ? 'عادي' : 'Normal',
                      desc: language === 'ar' ? 'خلال يوم أو يومين' : '1 to 2 days',
                      color: 'border-blue-300 text-brand-blue bg-blue-50/50',
                    },
                    {
                      id: 'scheduled',
                      title: language === 'ar' ? 'مجدول' : 'Scheduled',
                      desc: language === 'ar' ? 'في موعد وتاريخ محدد' : 'Specific planned date',
                      color: 'border-gray-300 text-gray-700 bg-gray-50/50',
                    },
                  ].map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUrgency(u.id)}
                      className={`
                        p-3.5 rounded-xl border text-start transition-all
                        ${
                          urgency === u.id
                            ? `${u.color} ring-2 ring-brand-blue/20 font-semibold`
                            : 'border-brand-border bg-white text-brand-text-secondary hover:bg-gray-50'
                        }
                      `}
                    >
                      <p className="text-xs font-bold">{u.title}</p>
                      <p className="text-[11px] opacity-80 mt-0.5">{u.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Upload with Previews */}
              <div>
                <label className="block text-supporting font-medium text-brand-text-main mb-1.5">
                  {language === 'ar' ? 'صور المشكلة (اختياري - حتى ٥ صور)' : 'Photos of the Issue (Optional - up to 5)'}
                </label>
                <div className="border-2 border-dashed border-brand-border hover:border-brand-blue rounded-2xl p-6 text-center transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    id="service-photos-upload"
                    className="sr-only"
                  />
                  <label
                    htmlFor="service-photos-upload"
                    className="cursor-pointer flex flex-col items-center justify-center space-y-2"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-blue-light text-brand-blue flex items-center justify-center">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-brand-blue hover:underline">
                      {language === 'ar' ? 'اضغط لرفع صور من جهازك' : 'Click to upload photos'}
                    </span>
                    <span className="text-[11px] text-brand-text-muted">
                      PNG, JPG, WebP {language === 'ar' ? 'بحجم حتى ٥ ميجابايت' : 'up to 5MB each'}
                    </span>
                  </label>
                </div>

                {/* Previews Grid */}
                {uploadedPhotos.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-3">
                    {uploadedPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative w-20 h-20 rounded-xl border border-brand-border overflow-hidden group shadow-sm"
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
                          aria-label="Remove image"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Button variant="ghost" size="md" startIcon={BackIcon} onClick={() => setCurrentStep(1)}>
                  {language === 'ar' ? 'السابق' : 'Back'}
                </Button>
                <Button variant="primary" size="lg" endIcon={ArrowIcon} onClick={handleNext}>
                  {language === 'ar' ? 'متابعة لاختيار الموقع' : 'Continue to Location'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: LOCATION SELECTION */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <PageTitle className="text-xl sm:text-2xl mb-1">
                  {language === 'ar' ? 'حدد موقع الخدمة' : 'Select Service Location'}
                </PageTitle>
                <SubtleText>
                  {language === 'ar'
                    ? 'نحتاج معرفة الحي والمنطقة لعرض الطلب على الفنيين المتاحين في محيطك فقط.'
                    : 'We only need your approximate district to connect you with nearby pros.'}
                </SubtleText>
              </div>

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
                  label={language === 'ar' ? 'المدينة أو الحي' : 'City or District'}
                  placeholder={language === 'ar' ? 'مثال: التجمع الخامس، المعادي، الشيخ زايد' : 'e.g. New Cairo, Maadi, Zayed'}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  error={errors.city}
                  required
                />
              </div>

              <Input
                label={language === 'ar' ? 'تفاصيل الموقع التقريبية أو علامة مميزة' : 'Landmark or General Area Note'}
                placeholder={language === 'ar' ? 'مثال: بالقرب من مستشفى الشروق أو ميدان الحصري' : 'e.g. Near Shrouk Hospital'}
                value={locationDetails}
                onChange={(e) => setLocationDetails(e.target.value)}
                helperText={
                  language === 'ar'
                    ? 'حفاظاً على خصوصيتك، لا تضع رقم الشقة أو الطابق هنا. ستشاركه فقط مع الفني بعد قبول عرضه.'
                    : 'For your privacy, do not enter exact apartment/floor numbers here.'
                }
              />

              <div className="p-4 rounded-2xl bg-brand-blue-light/50 border border-blue-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div className="text-xs text-brand-navy">
                  <p className="font-bold">
                    {language === 'ar' ? 'حماية الخصوصية وموقعك' : 'Privacy & Location Protection'}
                  </p>
                  <p className="mt-0.5 text-brand-text-secondary">
                    {language === 'ar'
                      ? 'لا يظهر للفنيين سوى الحي التقريبي (مثل: التجمع الخامس). لن يتم مشاركة العنوان التفصيلي إلا بعد موافقتك على العرض.'
                      : 'Technicians only see your general district. Exact address is only shared after you accept an offer.'}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Button variant="ghost" size="md" startIcon={BackIcon} onClick={() => setCurrentStep(2)}>
                  {language === 'ar' ? 'السابق' : 'Back'}
                </Button>
                <Button variant="primary" size="lg" endIcon={ArrowIcon} onClick={handleNext}>
                  {language === 'ar' ? 'مراجعة وتأكيد الطلب' : 'Review Request'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & CONFIRM */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <PageTitle className="text-xl sm:text-2xl mb-1">
                  {language === 'ar' ? 'مراجعة تفاصيل الطلب' : 'Review Your Request'}
                </PageTitle>
                <SubtleText>
                  {language === 'ar'
                    ? 'تأكد من صحة البيانات قبل إرسالها للفنيين المعتمدين لتلقي عروض الأسعار.'
                    : 'Verify your request before sending to receive competitive quotes.'}
                </SubtleText>
              </div>

              <div className="rounded-2xl border border-brand-border bg-white divide-y divide-brand-border overflow-hidden">
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-brand-text-muted">{language === 'ar' ? 'القسم' : 'Category'}</span>
                    <p className="font-bold text-sm text-brand-navy capitalize">{selectedCategory}</p>
                  </div>
                  <Badge variant="navy" size="sm">
                    {urgency === 'urgent' ? (language === 'ar' ? 'عاجل' : 'Urgent') : (language === 'ar' ? 'عادي' : 'Normal')}
                  </Badge>
                </div>

                <div className="p-4">
                  <span className="text-[11px] text-brand-text-muted">{language === 'ar' ? 'عنوان المشكلة' : 'Title'}</span>
                  <p className="font-semibold text-sm text-brand-text-main mt-0.5">{title}</p>
                </div>

                <div className="p-4">
                  <span className="text-[11px] text-brand-text-muted">{language === 'ar' ? 'تفاصيل المشكلة' : 'Description'}</span>
                  <p className="text-xs text-brand-text-secondary leading-relaxed mt-0.5">{description}</p>
                </div>

                <div className="p-4">
                  <span className="text-[11px] text-brand-text-muted">{language === 'ar' ? 'الموقع التقريبي' : 'Location'}</span>
                  <p className="text-xs font-semibold text-brand-text-main mt-0.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                    <span>{governorate} — {city} {locationDetails ? `(${locationDetails})` : ''}</span>
                  </p>
                </div>

                {uploadedPhotos.length > 0 && (
                  <div className="p-4">
                    <span className="text-[11px] text-brand-text-muted mb-2 block">
                      {language === 'ar' ? 'الصور المرفقة' : 'Attached Photos'} ({uploadedPhotos.length})
                    </span>
                    <div className="flex gap-2">
                      {uploadedPhotos.map((p) => (
                        <img
                          key={p.id}
                          src={p.url}
                          alt="preview"
                          className="w-14 h-14 rounded-lg object-cover border"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Demo Mode Notice */}
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  {language === 'ar'
                    ? 'إشعار تجريبي: هذا النموذج يحفظ الطلب محلياً في المتصفح لأغراض العرض التوضيحي، وسيتم ربطه بقاعدة البيانات في المرحلة ٥.'
                    : 'Demo Notice: This request will be stored locally for simulation. Full database storage activates in Phase 5.'}
                </span>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Button variant="ghost" size="md" startIcon={BackIcon} onClick={() => setCurrentStep(3)}>
                  {language === 'ar' ? 'تعديل البيانات' : 'Edit'}
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  endIcon={ArrowIcon}
                  onClick={handleSubmit}
                >
                  {language === 'ar' ? 'تأكيد وإرسال الطلب' : 'Confirm & Submit'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 5: CONFIRMATION & TRANSITION */}
          {currentStep === 5 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <Badge variant="success" size="sm">
                  {language === 'ar' ? 'تم إنشاء الطلب بنجاح (DEMO)' : 'Request Created (DEMO)'}
                </Badge>
                <PageTitle className="text-2xl sm:text-3xl">
                  {language === 'ar' ? 'تم استلام طلبك وبدأ إرساله للفنيين' : 'Your Request Has Been Broadcast'}
                </PageTitle>
                <BodyText size="normal" className="max-w-md mx-auto">
                  {language === 'ar'
                    ? 'ستصلك عروض أسعار تنافسية من فنيين معتمدين في محيطك خلال دقائق. يمكنك الآن مقارنة العروض واختيار الفني الأنسب.'
                    : 'Certified professionals nearby will submit quotes shortly. You can now compare offers and select the best fit.'}
                </BodyText>
              </div>

              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border max-w-sm mx-auto text-xs space-y-1">
                <p className="text-brand-text-muted">
                  {language === 'ar' ? 'رقم الطلب التجريبي:' : 'Demo Request ID:'}
                </p>
                <code className="text-brand-blue font-mono font-bold text-sm">
                  {createdRequestId || 'req-101'}
                </code>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onViewOffers && onViewOffers(createdRequestId || 'req-101')}
                >
                  {language === 'ar' ? 'عرض ومقارنة عروض الأسعار' : 'Compare Received Offers'}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate && onNavigate('services')}
                >
                  {language === 'ar' ? 'دليل الخدمات' : 'Services Directory'}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </Container>
    </Section>
  );
}
