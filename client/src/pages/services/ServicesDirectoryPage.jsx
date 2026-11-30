import React, { useState, useMemo, useEffect } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { SERVICE_CATEGORIES, MOCK_PROFESSIONALS } from '../../data/mockData';
import { ProfessionalProfileModal } from './ProfessionalProfileModal';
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
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Card, CardFooter } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AppImage } from '../../components/ui/AppImage';
import { ServiceCategoryCard } from '../../components/services/ServiceCategoryCard';
import {
  Wrench,
  Zap,
  Wind,
  Hammer,
  Paintbrush,
  Sparkles,
  Settings,
  Search,
  MapPin,
  Star,
  CheckCircle2,
  Clock,
  Briefcase,
  PlusCircle,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Filter,
} from 'lucide-react';

export function ServicesDirectoryPage({ initialCategory = 'all', onNavigate, onRequestService, onSelectPro }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [activeProForModal, setActiveProForModal] = useState(null);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const iconsMap = {
    plumbing: Wrench,
    electrical: Zap,
    ac: Wind,
    carpentry: Hammer,
    painting: Paintbrush,
    cleaning: Sparkles,
    appliance_repair: Wrench,
    maintenance: Settings,
  };

  const locations = [
    { value: 'all', label: language === 'ar' ? 'جميع المناطق' : 'All Locations' },
    { value: 'القاهرة الجديدة', label: language === 'ar' ? 'القاهرة الجديدة والتجمع' : 'New Cairo' },
    { value: 'المعادي', label: language === 'ar' ? 'المعادي ودجلة' : 'Maadi' },
    { value: 'مدينة نصر', label: language === 'ar' ? 'مدينة نصر ومصر الجديدة' : 'Nasr City' },
    { value: 'الشيخ زايد', label: language === 'ar' ? 'الشيخ زايد و٦ أكتوبر' : 'Sheikh Zayed' },
    { value: 'المهندسين', label: language === 'ar' ? 'المهندسين والدقي' : 'Mohandessin' },
  ];

  // Filter professionals
  const filteredPros = useMemo(() => {
    return MOCK_PROFESSIONALS.filter((pro) => {
      // Category match
      if (selectedCategory !== 'all' && !pro.categories.includes(selectedCategory)) {
        return false;
      }
      // Location match
      if (selectedLocation !== 'all') {
        const matchesArea = pro.serviceAreas.some((a) => a.includes(selectedLocation));
        if (!matchesArea) return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = pro.name.toLowerCase().includes(query) || pro.nameEn.toLowerCase().includes(query);
        const matchesTitle = pro.titleAr.toLowerCase().includes(query) || pro.titleEn.toLowerCase().includes(query);
        const matchesBio = pro.bioAr.toLowerCase().includes(query);
        if (!matchesName && !matchesTitle && !matchesBio) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedLocation, searchQuery]);

  // Current active category details
  const activeCategoryMeta = useMemo(() => {
    if (selectedCategory === 'all') return null;
    return SERVICE_CATEGORIES.find((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="w-full">
      {/* Services Directory Hero */}
      <Section spacing="sm" className="bg-white border-b border-brand-border">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="navy" size="sm">
                  {t('brand.servicesTag')}
                </Badge>
                <span className="text-xs text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 font-medium">
                  DEMO DATA • محترفون تجريبيون
                </span>
              </div>
              <PageTitle>
                {language === 'ar' ? 'دليل الخدمات المنزلية والمحترفين' : 'Home Services Directory & Providers'}
              </PageTitle>
              <BodyText size="normal" className="max-w-2xl">
                {language === 'ar'
                  ? 'اختر الخدمة المطلوبة، قارن خبرات وأسعار الفنيين المعتمدين في منطقتك، واطلب عرض سعر فوري.'
                  : 'Find vetted technicians across Egyptian districts, compare ratings, and request instant quotes.'}
              </BodyText>
            </div>

            <Button
              variant="primary"
              size="lg"
              startIcon={PlusCircle}
              onClick={() => onRequestService && onRequestService(selectedCategory === 'all' ? 'plumbing' : selectedCategory)}
            >
              {language === 'ar' ? 'اطلب خدمة الآن' : 'Request a Service'}
            </Button>
          </div>

          {/* Search & Location Filter Toolbar */}
          <div className="mt-8 p-3 rounded-2xl bg-brand-bg border border-brand-border grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'ابحث باسم الفني أو الخدمة (سباكة، تكييف، دهانات)...'
                    : 'Search by pro name or service specialty...'
                }
                className="w-full rounded-xl border border-brand-border bg-white ps-10 pe-4 py-2.5 text-sm text-brand-text-main placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <div className="md:col-span-4">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text-main focus:outline-none focus:ring-2 focus:ring-brand-blue/20 cursor-pointer"
              >
                {locations.map((loc) => (
                  <option key={loc.value} value={loc.value}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`
                px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all
                ${
                  selectedCategory === 'all'
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'bg-white border border-brand-border text-brand-text-secondary hover:bg-gray-50'
                }
              `}
            >
              {language === 'ar' ? 'جميع الأقسام' : 'All Categories'}
            </button>
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = iconsMap[cat.id] || Wrench;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-2 transition-all
                    ${
                      isSelected
                        ? 'bg-brand-blue text-white shadow-sm'
                        : 'bg-white border border-brand-border text-brand-text-secondary hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Category Spotlight / Details Banner (if a category is active) */}
      {activeCategoryMeta && (
        <Section spacing="sm" className="bg-brand-blue-light/20 dark:bg-slate-900 border-b border-brand-border">
          <Container>
            <div className="flex flex-col md:flex-row items-center gap-6 p-4 sm:p-6 rounded-2xl bg-white dark:bg-brand-surface border border-brand-border shadow-sm">
              {/* Category Action Photograph */}
              <div className="w-full md:w-64 h-44 rounded-xl overflow-hidden shrink-0 relative bg-slate-100 dark:bg-slate-800">
                <AppImage
                  src={activeCategoryMeta.image}
                  alt={language === 'ar' ? activeCategoryMeta.nameAr : activeCategoryMeta.nameEn}
                  fit="cover"
                  className="w-full h-full object-cover"
                  fallbackIcon={Wrench}
                />
                <div className="absolute top-2.5 start-2.5 z-10">
                  <Badge variant="navy" size="sm">
                    {language === 'ar' ? `يبدأ من ${activeCategoryMeta.priceFrom} ج.م` : `From ${activeCategoryMeta.priceFrom} EGP`}
                  </Badge>
                </div>
              </div>

              {/* Category Details */}
              <div className="flex-1 space-y-2 text-start">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-brand-navy dark:text-brand-text-main">
                    {language === 'ar' ? activeCategoryMeta.nameAr : activeCategoryMeta.nameEn}
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCategory('all')}
                  >
                    {language === 'ar' ? 'عرض جميع الأقسام' : 'View All Categories'}
                  </Button>
                </div>
                <p className="text-sm text-brand-text-secondary leading-relaxed">
                  {language === 'ar' ? activeCategoryMeta.descAr : activeCategoryMeta.descEn}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-brand-text-secondary">
                  <span className="font-semibold text-brand-navy dark:text-brand-text-main">
                    {language === 'ar' ? 'الخدمات الشائعة:' : 'Common Jobs:'}
                  </span>
                  {activeCategoryMeta.popularServices.map((job) => (
                    <span key={job} className="bg-brand-bg dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-brand-border font-medium">
                      {job}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0 w-full md:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full md:w-auto"
                  endIcon={ArrowIcon}
                  onClick={() => onRequestService && onRequestService(activeCategoryMeta.id)}
                >
                  {language === 'ar' ? 'طلب عرض سعر لهذا القسم' : 'Request Quote for Category'}
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Visual Service Categories Grid (When exploring all categories) */}
      {selectedCategory === 'all' && !searchQuery.trim() && (
        <Section spacing="sm" className="bg-white dark:bg-brand-surface border-b border-brand-border">
          <Container>
            <div className="mb-6">
              <h3 className="font-bold text-lg text-brand-navy dark:text-brand-text-main">
                {language === 'ar' ? 'تصفح أقسام الصيانة والخدمات' : 'Explore Service Categories'}
              </h3>
              <p className="text-xs text-brand-text-secondary mt-0.5">
                {language === 'ar'
                  ? 'اختر الخدمة المطلوبة لمشاهدة الفنيين المعتمدين وأسعار الصيانة المبدئية'
                  : 'Select a category to view verified technicians and initial pricing'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICE_CATEGORIES.map((cat) => (
                <ServiceCategoryCard
                  key={cat.id}
                  category={cat}
                  onClick={() => setSelectedCategory(cat.id)}
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Professionals List Grid */}
      <Section spacing="normal" bg="bg">
        <Container>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-brand-navy flex items-center gap-2">
              <span>{language === 'ar' ? 'المحترفون المتاحون' : 'Available Professionals'}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-navy/10 text-brand-navy">
                {filteredPros.length}
              </span>
            </h3>
            <span className="text-xs text-brand-text-muted">
              {language === 'ar' ? 'مرتب حسب التقييم وسرعة الرد' : 'Sorted by rating and response time'}
            </span>
          </div>

          {filteredPros.length === 0 ? (
            <Card className="text-center py-12 space-y-4">
              <Wrench className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="font-bold text-brand-navy text-base">
                {language === 'ar' ? 'لم يتم العثور على محترفين مطابقين لبحثك' : 'No professionals found matching your filters'}
              </p>
              <p className="text-xs text-brand-text-secondary max-w-sm mx-auto">
                {language === 'ar'
                  ? 'جرب تغيير المنطقة أو اختيار قسم خدمة آخر للوصول لفنيين إضافيين.'
                  : 'Try selecting another area or clearing category filters.'}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLocation('all');
                  setSearchQuery('');
                }}
              >
                {language === 'ar' ? 'إعادة ضبط التصفية' : 'Reset Filters'}
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPros.map((pro) => (
                <Card key={pro.id} hover className="flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Header: Initial & Basic info */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-brand-navy text-white flex items-center justify-center text-xl font-bold shrink-0 shadow-sm">
                        {pro.avatarInitial}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-base text-brand-navy">{pro.name}</h4>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            DEMO
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-brand-blue">{pro.titleAr}</p>
                        <p className="text-caption text-brand-text-secondary flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-text-muted" />
                          <span>{pro.responseTimeAr}</span>
                        </p>
                      </div>
                    </div>

                    {/* Stats bar */}
                    <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-brand-bg text-center text-xs">
                      <div>
                        <div className="flex items-center justify-center gap-1 font-bold text-brand-navy">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{pro.rating}</span>
                        </div>
                        <span className="text-[10px] text-brand-text-muted">({pro.reviewsCount})</span>
                      </div>
                      <div>
                        <p className="font-bold text-brand-navy">+{pro.completedJobs}</p>
                        <span className="text-[10px] text-brand-text-muted">{language === 'ar' ? 'عملية' : 'jobs'}</span>
                      </div>
                      <div>
                        <p className="font-bold text-brand-green">{pro.hourlyRateEgp} ج.م</p>
                        <span className="text-[10px] text-brand-text-muted">{language === 'ar' ? 'سعر مبدئي' : 'est.'}</span>
                      </div>
                    </div>

                    {/* Service areas */}
                    <div>
                      <p className="text-[11px] font-semibold text-brand-text-muted mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-brand-blue" />
                        <span>{language === 'ar' ? 'مناطق التغطية:' : 'Coverage:'}</span>
                      </p>
                      <p className="text-xs text-brand-text-secondary line-clamp-1">
                        {pro.serviceAreas.join(' • ')}
                      </p>
                    </div>
                  </div>

                  <CardFooter className="pt-4 flex items-center justify-between gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveProForModal(pro)}
                    >
                      {language === 'ar' ? 'الملف والتقييمات' : 'View Profile'}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      endIcon={ArrowIcon}
                      onClick={() => onRequestService && onRequestService(pro.categories[0] || 'plumbing')}
                    >
                      {language === 'ar' ? 'طلب عرض سعر' : 'Get Quote'}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* Professional Profile Modal */}
      <ProfessionalProfileModal
        pro={activeProForModal}
        isOpen={!!activeProForModal}
        onClose={() => setActiveProForModal(null)}
        onRequestService={(pro) => {
          if (onRequestService) onRequestService(pro.categories[0] || 'plumbing');
        }}
      />
    </div>
  );
}
