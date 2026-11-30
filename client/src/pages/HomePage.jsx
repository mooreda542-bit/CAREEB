import React, { useState } from 'react';
import { useDirection } from '../context/DirectionContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import {
  HeroTitle,
  SectionTitle,
  CardTitle,
  BodyText,
  SubtleText,
} from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { HeroScene3D } from '../components/3d/HeroScene3D';
import {
  Search,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Wrench,
  Zap,
  Hammer,
  Paintbrush,
  Wind,
  Sparkles,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
  PhoneCall,
  ShoppingBag,
  Heart,
  TrendingUp,
  Tag,
  Users,
} from 'lucide-react';

export function HomePage({ onNavigate }) {
  const { language, t, isRTL } = useDirection();
  const revealRef = useScrollReveal();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('cairo_new');
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // Egyptian Locations
  const locations = [
    { value: 'cairo_new', label: language === 'ar' ? 'القاهرة الجديدة والتجمع' : 'New Cairo & 5th Settlement' },
    { value: 'cairo_maadi', label: language === 'ar' ? 'المعادي ودجلة' : 'Maadi & Degla' },
    { value: 'cairo_nasr', label: language === 'ar' ? 'مدينة نصر ومصر الجديدة' : 'Nasr City & Heliopolis' },
    { value: 'giza_sheikh_zayed', label: language === 'ar' ? 'الشيخ زايد و٦ أكتوبر' : 'Sheikh Zayed & 6th of October' },
    { value: 'giza_mohandessin', label: language === 'ar' ? 'المهندسين والدقي' : 'Mohandessin & Dokki' },
    { value: 'alexandria', label: language === 'ar' ? 'الإسكندرية (سموحة ورشدي)' : 'Alexandria' },
  ];

  // Popular Services Data
  const popularServices = [
    {
      id: 'plumbing',
      icon: Wrench,
      title: language === 'ar' ? 'سباكة وكشف تسريبات' : 'Plumbing & Leak Detection',
      desc: language === 'ar' ? 'كشف تسريبات بدون تكسير، صيانة خلاطات ومضخات' : 'Non-destructive leak detection & fixture repairs',
      price: language === 'ar' ? 'من ١٥٠ ج.م' : 'From 150 EGP',
      prosCount: '48+',
    },
    {
      id: 'electrical',
      icon: Zap,
      title: language === 'ar' ? 'كهرباء وتأسيس وصيانة' : 'Electrical Repairs & Wiring',
      desc: language === 'ar' ? 'معالجة الأعطال، لوحات المفاتيح، وتركيب الإضاءة' : 'Short circuits, breakers & fixture installations',
      price: language === 'ar' ? 'من ١٢٠ ج.م' : 'From 120 EGP',
      prosCount: '62+',
    },
    {
      id: 'ac',
      icon: Wind,
      title: language === 'ar' ? 'تكييف وتبريد' : 'AC Service & Maintenance',
      desc: language === 'ar' ? 'شحن فريون، صيانة دورية، وفك وتركيب الوحدات' : 'Freon recharge, deep cleaning & unit relocation',
      price: language === 'ar' ? 'من ٢٥٠ ج.م' : 'From 250 EGP',
      prosCount: '54+',
    },
    {
      id: 'carpentry',
      icon: Hammer,
      title: language === 'ar' ? 'نجارة وتركيبات' : 'Carpentry & Assembly',
      desc: language === 'ar' ? 'تركيب أثاث، إصلاح أبواب ونوافذ، وتفصيل رفوف' : 'Furniture assembly, doors & custom shelving',
      price: language === 'ar' ? 'من ١٥٠ ج.م' : 'From 150 EGP',
      prosCount: '39+',
    },
    {
      id: 'painting',
      icon: Paintbrush,
      title: language === 'ar' ? 'نقاشة ودهانات' : 'Interior Painting & Finish',
      desc: language === 'ar' ? 'دهان غرف وديكورات حديثة بمواد عالية الجودة' : 'Room painting & modern decorative finishes',
      price: language === 'ar' ? 'من ٥٠٠ ج.م' : 'From 500 EGP',
      prosCount: '31+',
    },
    {
      id: 'cleaning',
      icon: Sparkles,
      title: language === 'ar' ? 'تنظيف منزلي عميق' : 'Deep Home Cleaning',
      desc: language === 'ar' ? 'تنظيف مفروشات، سجاد، ومطابخ بأجهزة بخار' : 'Steam sofa & carpet cleaning, kitchen degreasing',
      price: language === 'ar' ? 'من ٣٥٠ ج.م' : 'From 350 EGP',
      prosCount: '45+',
    },
  ];

  // Featured Verified Professionals
  const featuredPros = [
    {
      id: 'pro-1',
      name: language === 'ar' ? 'م/ أحمد الصاوي' : 'Eng. Ahmed El-Sawy',
      specialty: language === 'ar' ? 'خبير تكييف وتبريد معتمد' : 'Certified AC Specialist',
      location: language === 'ar' ? 'القاهرة الجديدة • التجمع' : 'New Cairo',
      rating: 4.95,
      reviewsCount: 168,
      completedJobs: 240,
      responseTime: language === 'ar' ? 'خلال ١٥ دقيقة' : 'Within 15 mins',
      avatarInitial: 'أ',
    },
    {
      id: 'pro-2',
      name: language === 'ar' ? 'ك/ محمود عبد الفتاح' : 'Mahmoud Abdel Fattah',
      specialty: language === 'ar' ? 'فني سباكة وكشف تسريبات' : 'Master Plumber',
      location: language === 'ar' ? 'المعادي ومدينة نصر' : 'Maadi & Nasr City',
      rating: 4.92,
      reviewsCount: 194,
      completedJobs: 310,
      responseTime: language === 'ar' ? 'خلال ٢٠ دقيقة' : 'Within 20 mins',
      avatarInitial: 'م',
    },
    {
      id: 'pro-3',
      name: language === 'ar' ? 'م/ طارق النجار' : 'Tarek El-Naggar',
      specialty: language === 'ar' ? 'مهندس كهرباء وصيانة منازل' : 'Electrical Engineer',
      location: language === 'ar' ? 'الشيخ زايد و٦ أكتوبر' : 'Sheikh Zayed & 6th Oct',
      rating: 4.88,
      reviewsCount: 142,
      completedJobs: 190,
      responseTime: language === 'ar' ? 'خلال ٣٠ دقيقة' : 'Within 30 mins',
      avatarInitial: 'ط',
    },
  ];

  // Latest Second-Hand Marketplace Products
  const latestProducts = [
    {
      id: 'prod-1',
      title: language === 'ar' ? 'غسالة سامسونج إيكوبابل ٨ كجم بحالة ممتازة' : 'Samsung EcoBubble 8kg Washing Machine',
      category: language === 'ar' ? 'أجهزة منزلية' : 'Appliances',
      price: '٧,٤٠٠',
      originalPrice: '١١,٥٠٠',
      location: language === 'ar' ? 'المعادي، القاهرة' : 'Maadi, Cairo',
      time: language === 'ar' ? 'منذ ٣ ساعات' : '3h ago',
      condition: language === 'ar' ? 'استعمال خفيف جداً' : 'Like New',
    },
    {
      id: 'prod-2',
      title: language === 'ar' ? 'طقم سفرة مودرن خشب زان ٦ كراسي' : 'Modern Beech Dining Set with 6 Chairs',
      category: language === 'ar' ? 'أثاث منزلي' : 'Furniture',
      price: '٩,٢٠٠',
      originalPrice: '١٥,٠٠٠',
      location: language === 'ar' ? 'التجمع الخامس' : '5th Settlement',
      time: language === 'ar' ? 'منذ ٥ ساعات' : '5h ago',
      condition: language === 'ar' ? 'حالة ممتازة' : 'Excellent',
    },
    {
      id: 'prod-3',
      title: language === 'ar' ? 'شاشة إل جي ٥٥ بوصة 4K Smart OLED' : 'LG 55" 4K Smart OLED TV',
      category: language === 'ar' ? 'إلكترونيات' : 'Electronics',
      price: '١٣,٥٠٠',
      originalPrice: '٢١,٠٠٠',
      location: language === 'ar' ? 'الشيخ زايد' : 'Sheikh Zayed',
      time: language === 'ar' ? 'اليوم' : 'Today',
      condition: language === 'ar' ? 'بالكرتونة والضمان' : 'Boxed with Warranty',
    },
    {
      id: 'prod-4',
      title: language === 'ar' ? 'طقم عدد وأدوات احترافي بوش ألماني' : 'Bosch Professional Cordless Tool Set',
      category: language === 'ar' ? 'عدد وأدوات' : 'Tools',
      price: '٣,٢٠٠',
      originalPrice: '٥,٤٠٠',
      location: language === 'ar' ? 'مدينة نصر' : 'Nasr City',
      time: language === 'ar' ? 'أمس' : 'Yesterday',
      condition: language === 'ar' ? 'استعمال مهندس' : 'Engineer Used',
    },
  ];

  return (
    <div ref={revealRef} className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-bg/60 to-brand-bg pt-8 pb-16 lg:py-20 border-b border-brand-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left/Start Column: Headlines & Search Form */}
            <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue-light border border-blue-200">
                <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
                <span className="text-xs font-semibold text-brand-blue">
                  {language === 'ar' ? 'المنصة الرقمية المتكاملة لبيتك في مصر' : 'Egypt’s Integrated Home Marketplace'}
                </span>
              </div>

              <HeroTitle className="text-brand-navy">
                {language === 'ar' ? (
                  <>
                    كل احتياجات بيتك <br />
                    <span className="text-brand-blue relative">
                      أقرب ليك
                      <svg className="absolute -bottom-2 start-0 w-full h-3 text-brand-green/30 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                        <path d="M0 15 Q50 0 100 15" stroke="currentColor" strokeWidth="6" fill="none" />
                      </svg>
                    </span>
                  </>
                ) : (
                  <>
                    Everything Your Home Needs, <br />
                    <span className="text-brand-blue">Much Closer.</span>
                  </>
                )}
              </HeroTitle>

              <BodyText size="lg" className="max-w-xl text-brand-text-secondary">
                {t('brand.subtagline')}
              </BodyText>

              {/* Unified Search & Location Bar */}
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white border border-brand-border shadow-qareeb-dropdown max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  {/* Service Search Input */}
                  <div className="sm:col-span-6 relative flex items-center">
                    <Search className="w-5 h-5 absolute start-3 text-brand-text-muted pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        language === 'ar'
                          ? 'ابحث عن خدمة (سباكة، تكييف) أو منتج...'
                          : 'Search service or product...'
                      }
                      className="w-full ps-10 pe-3 py-3 text-sm text-brand-text-main placeholder:text-brand-text-muted bg-transparent focus:outline-none"
                    />
                  </div>

                  {/* Location Selector */}
                  <div className="sm:col-span-6 border-t sm:border-t-0 sm:border-s border-brand-border ps-0 sm:ps-2 flex items-center">
                    <MapPin className="w-5 h-5 text-brand-blue shrink-0 ms-2" />
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full bg-transparent py-3 text-sm text-brand-text-main focus:outline-none cursor-pointer"
                    >
                      {locations.map((loc) => (
                        <option key={loc.value} value={loc.value}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-brand-text-secondary">
                    <span className="font-semibold text-brand-navy">
                      {language === 'ar' ? 'الأكثر طلباً:' : 'Trending:'}
                    </span>
                    <button
                      onClick={() => setSearchQuery('تكييف')}
                      className="px-2 py-0.5 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {t('categories.ac')}
                    </button>
                    <button
                      onClick={() => setSearchQuery('سباكة')}
                      className="px-2 py-0.5 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {t('categories.plumbing')}
                    </button>
                    <button
                      onClick={() => setSearchQuery('أثاث')}
                      className="px-2 py-0.5 rounded bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {t('categories.furniture')}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto"
                      endIcon={ArrowIcon}
                      onClick={() => onNavigate && onNavigate('services')}
                    >
                      {t('actions.search')}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hero Fast CTAs & Highlights */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="navy"
                  size="md"
                  startIcon={Wrench}
                  onClick={() => onNavigate && onNavigate('services')}
                >
                  {language === 'ar' ? 'اطلب خدمة منزلية' : 'Request Home Service'}
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  startIcon={ShoppingBag}
                  onClick={() => onNavigate && onNavigate('marketplace')}
                >
                  {language === 'ar' ? 'تصفح سوق المستعمل' : 'Browse Second-Hand'}
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-border/60 max-w-lg">
                <div>
                  <p className="text-xl font-bold text-brand-navy">+١٥,٠٠٠</p>
                  <SubtleText>{language === 'ar' ? 'خدمة منجزة' : 'Jobs Completed'}</SubtleText>
                </div>
                <div>
                  <p className="text-xl font-bold text-brand-blue">١٠٠٪</p>
                  <SubtleText>{language === 'ar' ? 'فنيون معتمدون' : 'Vetted Pros'}</SubtleText>
                </div>
                <div>
                  <p className="text-xl font-bold text-brand-green">٤.٩ / ٥</p>
                  <SubtleText>{language === 'ar' ? 'تقييم رضا العملاء' : 'Client Rating'}</SubtleText>
                </div>
              </div>
            </div>

            {/* Right/End Column: 3D HERO CANVAS */}
            <div className="lg:col-span-5 flex items-center justify-center relative">
              <div className="w-full h-full min-h-[380px] lg:min-h-[480px] relative rounded-3xl bg-gradient-to-tr from-white/80 to-blue-50/50 border border-brand-border shadow-qareeb-card overflow-hidden">
                <HeroScene3D />
                {/* Floating Micro-Badge */}
                <div className="absolute bottom-4 start-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-brand-border text-xs font-semibold text-brand-navy shadow-sm flex items-center gap-1.5 pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
                  <span>{language === 'ar' ? 'فنيون متصلون بالقرب منك الآن' : 'Pros active near you now'}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. POPULAR HOME SERVICES */}
      <Section spacing="normal" bg="surface" className="reveal-init">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="navy" size="sm" className="mb-2">
                {t('brand.servicesTag')}
              </Badge>
              <SectionTitle>
                {language === 'ar' ? 'خدمات منزلية متخصصة ومضمونة' : 'Popular Home Maintenance Services'}
              </SectionTitle>
              <BodyText className="mt-1">
                {language === 'ar'
                  ? 'اطلب فني معتمد بضمان ٣٠ يوماً على كافة الإصلاحات وقطع الغيار'
                  : 'Certified technicians with 30-day warranty on all repairs and parts'}
              </BodyText>
            </div>
            <Button
              variant="outline"
              size="sm"
              endIcon={ArrowIcon}
              onClick={() => onNavigate && onNavigate('services')}
            >
              {language === 'ar' ? 'جميع الخدمات (+١٤)' : 'All Services (+14)'}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Card
                  key={svc.id}
                  hover
                  className="flex flex-col justify-between group"
                  onClick={() => onNavigate && onNavigate('services')}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-brand-blue-light text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors duration-200">
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="neutral" size="sm">
                        {svc.prosCount} {language === 'ar' ? 'فني متاح' : 'pros available'}
                      </Badge>
                    </div>

                    <CardTitle className="group-hover:text-brand-blue transition-colors">
                      {svc.title}
                    </CardTitle>
                    <BodyText size="sm">
                      {svc.desc}
                    </BodyText>
                  </div>

                  <CardFooter className="pt-4">
                    <div>
                      <SubtleText>{language === 'ar' ? 'متوسط السعر' : 'Est. Price'}</SubtleText>
                      <p className="font-bold text-brand-navy text-supporting">{svc.price}</p>
                    </div>
                    <Button variant="secondary" size="sm" endIcon={ArrowIcon}>
                      {t('actions.createRequest')}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. HOW QAREEB WORKS */}
      <Section spacing="lg" bg="bg" className="reveal-init">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="primary" size="sm" className="mb-2">
              {language === 'ar' ? 'بساطة وأمان' : 'Simple & Safe'}
            </Badge>
            <SectionTitle>
              {language === 'ar' ? 'كيف يعمل قريب؟' : 'How QAREEB Works'}
            </SectionTitle>
            <BodyText className="mt-2">
              {language === 'ar'
                ? 'ثلاث خطوات سهلة لإنهاء صيانة بيتك أو شراء وبيع مستلزماتك بأمان تام'
                : 'Three effortless steps to maintain your home or buy and sell trusted goods'}
            </BodyText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <Card className="text-center p-8 relative">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-blue text-white flex items-center justify-center text-xl font-bold shadow-qareeb-sm mb-5">
                ١
              </div>
              <CardTitle className="mb-2">
                {language === 'ar' ? 'اطلب الخدمة أو اعرض المنتج' : 'Describe What You Need'}
              </CardTitle>
              <BodyText size="sm">
                {language === 'ar'
                  ? 'حدد المشكلة وصوّر ما يحتاج إصلاحاً، أو ارفع صور المنتج المستعمل وحدد سعره في دقيقة واحدة.'
                  : 'Specify the issue, upload photos of the breakdown or list your second-hand goods with price.'}
              </BodyText>
            </Card>

            {/* Step 2 */}
            <Card className="text-center p-8 relative">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-navy text-white flex items-center justify-center text-xl font-bold shadow-qareeb-sm mb-5">
                ٢
              </div>
              <CardTitle className="mb-2">
                {language === 'ar' ? 'قارن العروض الحقيقية' : 'Compare Verified Offers'}
              </CardTitle>
              <BodyText size="sm">
                {language === 'ar'
                  ? 'استقبل عروض أسعار من فنيين معتمدين بالقرب منك، واطلع على تقييماتهم السابقة وآراء العملاء.'
                  : 'Receive quotes from certified pros near you, check ratings and past customer feedback.'}
              </BodyText>
            </Card>

            {/* Step 3 */}
            <Card className="text-center p-8 relative">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-green text-white flex items-center justify-center text-xl font-bold shadow-qareeb-sm mb-5">
                ٣
              </div>
              <CardTitle className="mb-2">
                {language === 'ar' ? 'تنفيذ موثوق ودفع آمن' : 'Job Done & Safe Payment'}
              </CardTitle>
              <BodyText size="sm">
                {language === 'ar'
                  ? 'يصلك الفني في الموعد المحدد، ادفع بعد إتمام الصيانة ورضاك التام مع ضمان معتمد.'
                  : 'Pro arrives on time. Inspect the work and pay safely upon satisfactory completion.'}
              </BodyText>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 4. FEATURED PROFESSIONALS */}
      <Section spacing="normal" bg="surface" className="reveal-init">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="accent" size="sm" className="mb-2">
                {language === 'ar' ? 'فنيون معتمدون' : 'Vetted Professionals'}
              </Badge>
              <SectionTitle>
                {language === 'ar' ? 'نخبة الفنيين الأكثر تقييماً في منطقتك' : 'Top Rated Professionals in Your Area'}
              </SectionTitle>
              <BodyText className="mt-1">
                {language === 'ar'
                  ? 'تم فحص الهوية والخبرة وسجل الجودة لكافة المحترفين المسجلين'
                  : 'Identity, certifications, and quality track records verified by QAREEB'}
              </BodyText>
            </div>
            <Button
              variant="outline"
              size="sm"
              endIcon={ArrowIcon}
              onClick={() => onNavigate && onNavigate('services')}
            >
              {language === 'ar' ? 'استكشف كافة المحترفين' : 'Explore All Pros'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPros.map((pro) => (
              <Card key={pro.id} hover className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy text-white flex items-center justify-center text-xl font-bold shrink-0">
                      {pro.avatarInitial}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-brand-navy">{pro.name}</span>
                        <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                      </div>
                      <p className="text-xs font-medium text-brand-blue">{pro.specialty}</p>
                      <p className="text-caption text-brand-text-secondary flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-text-muted" />
                        <span>{pro.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-brand-bg text-center mb-4">
                    <div>
                      <div className="flex items-center justify-center gap-1 text-xs font-bold text-brand-navy">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{pro.rating}</span>
                      </div>
                      <span className="text-[10px] text-brand-text-secondary">({pro.reviewsCount})</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-navy">+{pro.completedJobs}</p>
                      <span className="text-[10px] text-brand-text-secondary">{language === 'ar' ? 'عملية' : 'jobs'}</span>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-brand-green">{pro.responseTime}</p>
                      <span className="text-[10px] text-brand-text-secondary">{language === 'ar' ? 'سرعة رد' : 'response'}</span>
                    </div>
                  </div>
                </div>

                <CardFooter className="pt-3">
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    endIcon={ArrowIcon}
                    onClick={() => onNavigate && onNavigate('services')}
                  >
                    {language === 'ar' ? 'طلب عرض سعر مباشر' : 'Request Quote'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. LATEST SECOND-HAND PRODUCTS */}
      <Section spacing="normal" bg="bg" className="reveal-init">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="accent" size="sm" className="mb-2">
                {t('brand.marketplaceTag')}
              </Badge>
              <SectionTitle>
                {language === 'ar' ? 'أحدث المنتجات المعروضة للبيع بالقرب منك' : 'Latest Second-Hand Listings Near You'}
              </SectionTitle>
              <BodyText className="mt-1">
                {language === 'ar'
                  ? 'أثاث، أجهزة كهربائية وإلكترونيات مستعملة بأسعار ممتازة وتواصل مباشر مع المالك'
                  : 'Furniture, appliances and electronics in verified condition with direct seller chat'}
              </BodyText>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="accent"
                size="sm"
                startIcon={Tag}
                onClick={() => onNavigate && onNavigate('marketplace')}
              >
                {t('actions.addListing')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                endIcon={ArrowIcon}
                onClick={() => onNavigate && onNavigate('marketplace')}
              >
                {language === 'ar' ? 'تصفح الكل' : 'Browse All'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map((prod) => (
              <Card
                key={prod.id}
                hover
                className="flex flex-col justify-between"
                onClick={() => onNavigate && onNavigate('marketplace')}
              >
                <div>
                  <div className="h-44 rounded-xl bg-slate-100 flex items-center justify-center relative overflow-hidden mb-3 border border-gray-100">
                    <ShoppingBag className="w-12 h-12 text-slate-300" />
                    <div className="absolute top-2 start-2">
                      <Badge variant="navy" size="sm">
                        {prod.category}
                      </Badge>
                    </div>
                    <div className="absolute top-2 end-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-semibold text-brand-green">
                      {prod.condition}
                    </div>
                  </div>

                  <CardTitle className="text-supporting line-clamp-2 mb-2">
                    {prod.title}
                  </CardTitle>

                  <div className="flex items-center justify-between text-caption text-brand-text-secondary mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-text-muted" />
                      {prod.location}
                    </span>
                    <span>{prod.time}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-brand-border flex items-center justify-between">
                  <div>
                    <span className="text-xs text-brand-text-muted line-through me-1.5">
                      {prod.originalPrice} {t('common.egp')}
                    </span>
                    <p className="font-bold text-base text-brand-blue">
                      {prod.price} {t('common.egp')}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm">
                    {t('actions.contact')}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. TRUST AND SAFETY */}
      <Section spacing="normal" bg="surface" className="reveal-init">
        <Container>
          <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <Badge variant="accent" size="sm">
                  {language === 'ar' ? 'أمان وثقة ١٠٠٪' : '100% Trust & Safety'}
                </Badge>
                <h3 className="text-page-mobile md:text-page font-bold text-white">
                  {language === 'ar'
                    ? 'لماذا يثق آلاف المصريين في منصة قريب؟'
                    : 'Why Do Egyptians Trust QAREEB?'}
                </h3>
                <p className="text-gray-300 text-body leading-relaxed max-w-xl">
                  {language === 'ar'
                    ? 'نحرص على خلق بيئة آمنة للمنازل المصرية من خلال فحص وثائق الهوية الجنائية للفنيين، واعتماد التقييمات من عملاء حقيقيين أتموا الخدمة، وضمان شفافية الأسعار بدون أي رسوم خفية.'
                    : 'We ensure peace of mind for Egyptian households through rigorous criminal record and ID verification of all professionals, verified customer reviews, and zero hidden fees.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-sm text-white">
                        {language === 'ar' ? 'فحص أمني دقيق' : 'Criminal Background Check'}
                      </h5>
                      <p className="text-xs text-gray-400">
                        {language === 'ar' ? 'صحيفة حالة جنائية وبطاقة سارية' : 'Police record & verified national ID'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-semibold text-sm text-white">
                        {language === 'ar' ? 'تقييمات موثقة فقط' : 'Strictly Verified Reviews'}
                      </h5>
                      <p className="text-xs text-gray-400">
                        {language === 'ar' ? 'ممنوع التقييمات الوهمية نهائياً' : 'No fake reviews or artificial ratings'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-brand-green text-white flex items-center justify-center mx-auto shadow-lg">
                    <ShieldCheck className="w-9 h-9" />
                  </div>
                  <h4 className="font-bold text-lg text-white">
                    {language === 'ar' ? 'ضمان حماية المعاملات' : 'QAREEB Guarantee'}
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {language === 'ar'
                      ? 'إذا لم تكن راضياً عن الصيانة، فريق دعم قريب متواجد لحل المشكلة أو إعادة الفني مجاناً.'
                      : 'If you are not satisfied with the maintenance, our support team guarantees a free return.'}
                  </p>
                  <Button
                    variant="accent"
                    size="md"
                    fullWidth
                    onClick={() => onNavigate && onNavigate('services')}
                  >
                    {language === 'ar' ? 'احجز بثقة وأمان' : 'Book with Confidence'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. FINAL CALL TO ACTION */}
      <Section spacing="lg" bg="bg" className="reveal-init">
        <Container>
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <HeroTitle className="text-brand-navy">
              {language === 'ar' ? 'جاهز لتجربة أسهل لخدمات بيتك؟' : 'Ready for a Smarter Home Experience?'}
            </HeroTitle>
            <BodyText size="lg">
              {language === 'ar'
                ? 'انضم لآلاف العملاء والمحترفين في القاهرة والمحافظات الآن واستمتع بخدمة سريعة وموثوقة.'
                : 'Join thousands of homeowners and verified pros across Egypt today.'}
            </BodyText>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                startIcon={Wrench}
                onClick={() => onNavigate && onNavigate('register')}
              >
                {t('actions.createRequest')}
              </Button>
              <Button
                variant="outline"
                size="lg"
                startIcon={ShoppingBag}
                onClick={() => onNavigate && onNavigate('marketplace')}
              >
                {t('actions.addListing')}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
