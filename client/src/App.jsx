import React, { useState } from 'react';
import { useDirection } from './context/DirectionContext';
import { Shell } from './components/layout/Shell';
import { Container } from './components/ui/Container';
import { Section } from './components/ui/Section';
import { HeroTitle, PageTitle, SectionTitle, CardTitle, BodyText, SubtleText } from './components/ui/Typography';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Select } from './components/ui/Select';
import { Card, CardHeader, CardFooter } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Textarea, Checkbox } from './components/ui/FormElements';
import {
  Wrench,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Mail,
  Search,
  Lock,
  Phone,
  Layers,
  Type,
  Palette,
  Layout,
  Globe,
} from 'lucide-react';

export default function App() {
  const { language, direction, toggleLanguage, t, isRTL } = useDirection();
  const [activeTab, setActiveTab] = useState('overview');

  // Interactive form demo state
  const [testEmail, setTestEmail] = useState('');
  const [testPassword, setTestPassword] = useState('');
  const [testCategory, setTestCategory] = useState('');
  const [testNotes, setTestNotes] = useState('');
  const [testAgreed, setTestAgreed] = useState(false);
  const [testBtnLoading, setTestBtnLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const colors = [
    { name: 'Primary Navy', hex: '#102A43', bg: 'bg-[#102A43]', text: 'text-white', desc: 'Brand depth & authority' },
    { name: 'Primary Blue', hex: '#2676E8', bg: 'bg-[#2676E8]', text: 'text-white', desc: 'Primary interactive & accents' },
    { name: 'Accent Green', hex: '#19A68C', bg: 'bg-[#19A68C]', text: 'text-white', desc: 'Trust, confirmation & value' },
    { name: 'Background', hex: '#F5F8FC', bg: 'bg-[#F5F8FC]', text: 'text-brand-text-main', border: 'border border-brand-border', desc: 'Subtle high-clarity canvas' },
    { name: 'Surface', hex: '#FFFFFF', bg: 'bg-[#FFFFFF]', text: 'text-brand-text-main', border: 'border border-brand-border', desc: 'Cards, modals & elements' },
    { name: 'Main Text', hex: '#142333', bg: 'bg-[#142333]', text: 'text-white', desc: 'Headings & primary body' },
    { name: 'Secondary Text', hex: '#64748B', bg: 'bg-[#64748B]', text: 'text-white', desc: 'Subtitles & metadata' },
    { name: 'Border', hex: '#E2E8F0', bg: 'bg-[#E2E8F0]', text: 'text-brand-text-main', desc: 'Dividers & container edges' },
  ];

  const handleTestSubmit = (e) => {
    e.preventDefault();
    setTestBtnLoading(true);
    setTimeout(() => {
      setTestBtnLoading(false);
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 4000);
    }, 1200);
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <Shell activePage={activeTab} onNavigate={(page) => setActiveTab(page)}>
      {/* Brand Hero / Phase 1 Banner */}
      <Section spacing="sm" className="bg-white border-b border-brand-border">
        <Container>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="primary" dot size="sm">
                  {language === 'ar' ? 'المرحلة 1 — أساس الهوية والتصميم' : 'Phase 1 — Brand Foundation'}
                </Badge>
                <Badge variant="accent" size="sm">
                  {language === 'ar' ? 'جاهز للإنتاج' : 'Production Ready'}
                </Badge>
              </div>
              <HeroTitle className="text-brand-navy">
                {t('brand.name')} <span className="text-brand-blue font-light">|</span>{' '}
                <span className="text-brand-blue">{t('brand.tagline')}</span>
              </HeroTitle>
              <BodyText size="lg" className="max-w-2xl">
                {t('brand.subtagline')}
              </BodyText>
            </div>

            {/* Quick Live Mode Controller */}
            <Card className="w-full lg:w-auto shrink-0 bg-brand-bg border-brand-border shadow-none">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-supporting font-semibold text-brand-navy flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-brand-blue" />
                    <span>{language === 'ar' ? 'اتجاه ولغة العرض' : 'Display Direction'}</span>
                  </span>
                  <Badge variant="navy" size="sm">
                    {language.toUpperCase()} / {direction.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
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
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Main Showcase Body */}
      <Section spacing="normal">
        <Container>
          <div className="space-y-16">
            {/* 1. Brand Color System */}
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-blue-50 text-brand-blue">
                  <Palette className="w-5 h-5" />
                </div>
                <SectionTitle>
                  {language === 'ar' ? '١. منظومة الألوان الرسمية' : '1. Brand Color System'}
                </SectionTitle>
              </div>
              <BodyText className="mb-6">
                {language === 'ar'
                  ? 'تم تعريف الألوان مركزياً باستخدام متغيرات CSS وقواعد Tailwind المخصصة، لتطبيقها بدقة عبر كافة المكونات.'
                  : 'Colors are defined centrally using CSS variables and customized Tailwind tokens for unified application.'}
              </BodyText>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {colors.map((c) => (
                  <div
                    key={c.name}
                    className="p-4 rounded-qareeb-lg bg-white border border-brand-border shadow-qareeb-card flex flex-col justify-between"
                  >
                    <div className={`w-full h-16 rounded-qareeb-md ${c.bg} ${c.border || ''} mb-3`} />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-supporting text-brand-navy">{c.name}</span>
                        <code className="text-caption font-mono text-brand-text-muted">{c.hex}</code>
                      </div>
                      <p className="text-caption text-brand-text-secondary mt-1">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Dual Typography System */}
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-emerald-50 text-brand-green">
                  <Type className="w-5 h-5" />
                </div>
                <SectionTitle>
                  {language === 'ar' ? '٢. منظومة الخطوط والطباعة العالمية' : '2. Global Typography System'}
                </SectionTitle>
              </div>
              <BodyText className="mb-6">
                {language === 'ar'
                  ? 'خط IBM Plex Sans Arabic للواجهة العربية وInter للإنجليزية، مع تدرج حجوم متجاوب ومسافات أسطر محسوبة لراحة القراءة.'
                  : 'IBM Plex Sans Arabic for Arabic and Inter for English, with responsive fluid scales and readability-tuned line heights.'}
              </BodyText>

              <Card className="space-y-6">
                <div className="border-b border-brand-border pb-4">
                  <SubtleText>Hero Heading (48-56px Desktop / 36px Mobile)</SubtleText>
                  <HeroTitle className="mt-1">
                    {language === 'ar' ? 'كل احتياجات بيتك أقرب ليك' : 'Everything you need, closer.'}
                  </HeroTitle>
                </div>

                <div className="border-b border-brand-border pb-4">
                  <SubtleText>Page Heading (32-40px)</SubtleText>
                  <PageTitle className="mt-1">
                    {language === 'ar' ? 'سوق الخدمات المنزلية والمنتجات المستعملة' : 'Home Services & Second-Hand Marketplace'}
                  </PageTitle>
                </div>

                <div className="border-b border-brand-border pb-4">
                  <SubtleText>Section Heading (24-30px)</SubtleText>
                  <SectionTitle className="mt-1">
                    {language === 'ar' ? 'مقدمو خدمات موثوقون وعروض أسعار تنافسية' : 'Verified Professionals & Fair Market Quotes'}
                  </SectionTitle>
                </div>

                <div className="border-b border-brand-border pb-4">
                  <SubtleText>Card Heading (18-20px)</SubtleText>
                  <CardTitle className="mt-1">
                    {language === 'ar' ? 'صيانة وإصلاح التكييفات المنزلية' : 'Air Conditioning Maintenance & Repair'}
                  </CardTitle>
                </div>

                <div>
                  <SubtleText>Body Text (15-17px) & Supporting Text (13-14px)</SubtleText>
                  <BodyText className="mt-1">
                    {language === 'ar'
                      ? 'قريب يربطك بأفضل الفنيين المعتمدين في مصر، مع إمكانية مقارنة العروض والتقييمات الحقيقية والدفع الآمن عند انتهاء الخدمة.'
                      : 'QAREEB connects you with vetted Egyptian professionals, allowing offer comparisons, verified reviews, and secure post-service completion.'}
                  </BodyText>
                  <SubtleText className="block mt-2">
                    {language === 'ar' ? 'تاريخ التحديث: نوفمبر ٢٠٢٦ • القاهرة الجديدة، مصر' : 'Last updated: November 2026 • New Cairo, Egypt'}
                  </SubtleText>
                </div>
              </Card>
            </div>

            {/* 3. Shared UI Component Matrix */}
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-indigo-50 text-brand-navy">
                  <Layers className="w-5 h-5" />
                </div>
                <SectionTitle>
                  {language === 'ar' ? '٣. مكتبة المكونات المشتركة' : '3. Shared Component Library'}
                </SectionTitle>
              </div>
              <BodyText className="mb-6">
                {language === 'ar'
                  ? 'مكونات جاهزة للاستخدام وقابلة لإعادة الاستخدام تدعم الاتجاهين (RTL/LTR) وحالات التفاعل.'
                  : 'Ready-to-use, bidirectional-aware components built with consistent states, focus rings, and tokens.'}
              </BodyText>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Buttons & Badges */}
                <Card className="space-y-6">
                  <div>
                    <CardTitle className="mb-3">
                      {language === 'ar' ? 'الأزرار (Buttons)' : 'Buttons'}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2.5 items-center">
                      <Button variant="primary">{language === 'ar' ? 'أساسي أزرق' : 'Primary Blue'}</Button>
                      <Button variant="navy">{language === 'ar' ? 'كحلي' : 'Navy'}</Button>
                      <Button variant="accent">{language === 'ar' ? 'أخضر' : 'Accent Green'}</Button>
                      <Button variant="secondary">{language === 'ar' ? 'فرعي' : 'Secondary'}</Button>
                      <Button variant="outline">{language === 'ar' ? 'محدد' : 'Outline'}</Button>
                      <Button variant="danger">{language === 'ar' ? 'تحذير' : 'Danger'}</Button>
                      <Button variant="ghost">{language === 'ar' ? 'شفاف' : 'Ghost'}</Button>
                    </div>
                  </div>

                  <div>
                    <SubtleText>{language === 'ar' ? 'الحجوم وحالات التحميل' : 'Sizes & Loading States'}</SubtleText>
                    <div className="flex flex-wrap gap-2.5 items-center mt-2">
                      <Button size="sm" variant="primary">Small</Button>
                      <Button size="md" variant="primary">Medium</Button>
                      <Button size="lg" variant="primary">Large</Button>
                      <Button variant="primary" isLoading>Loading</Button>
                      <Button variant="outline" startIcon={Sparkles}>
                        {language === 'ar' ? 'مع أيقونة' : 'With Icon'}
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-brand-border">
                    <CardTitle className="mb-3">
                      {language === 'ar' ? 'شارات الحالة (Badges)' : 'Status Badges'}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2 items-center">
                      <Badge variant="primary" dot>{t('common.verified')}</Badge>
                      <Badge variant="success" dot>{language === 'ar' ? 'مكتمل' : 'Completed'}</Badge>
                      <Badge variant="warning" dot>{language === 'ar' ? 'قيد المراجعة' : 'Pending Review'}</Badge>
                      <Badge variant="error" dot>{language === 'ar' ? 'ملغي' : 'Cancelled'}</Badge>
                      <Badge variant="accent">{t('brand.marketplaceTag')}</Badge>
                      <Badge variant="navy">{t('brand.servicesTag')}</Badge>
                    </div>
                  </div>
                </Card>

                {/* Form Controls & Verification Form */}
                <Card className="space-y-5">
                  <div>
                    <CardTitle className="mb-1">
                      {language === 'ar' ? 'حقول الإدخال والتحقق التفاعلي' : 'Form Controls & Interactive Validation'}
                    </CardTitle>
                    <SubtleText>
                      {language === 'ar'
                        ? 'جرّب التفاعل مع حقول النموذج واختبار إخفاء/إظهار كلمة المرور وتغيير الاتجاه.'
                        : 'Test form inputs, password toggle, dropdowns, and responsive direction switching.'}
                    </SubtleText>
                  </div>

                  <form onSubmit={handleTestSubmit} className="space-y-4">
                    <Input
                      label={language === 'ar' ? 'البريد الإلكتروني أو الهاتف' : 'Email or Phone'}
                      placeholder="user@qareeb.eg"
                      value={testEmail}
                      onChange={(e) => setTestEmail(e.target.value)}
                      startIcon={Mail}
                      required
                    />

                    <Input
                      label={language === 'ar' ? 'كلمة المرور' : 'Password'}
                      type="password"
                      placeholder="••••••••"
                      value={testPassword}
                      onChange={(e) => setTestPassword(e.target.value)}
                      startIcon={Lock}
                      helperText={language === 'ar' ? 'تحتوي على زر إظهار/إخفاء تلقائي' : 'Includes automatic visibility toggle'}
                      required
                    />

                    <Select
                      label={language === 'ar' ? 'نوع الخدمة المطلوبة' : 'Service Category'}
                      value={testCategory}
                      onChange={(e) => setTestCategory(e.target.value)}
                      options={[
                        { value: 'plumbing', label: t('categories.plumbing') },
                        { value: 'electrical', label: t('categories.electrical') },
                        { value: 'carpentry', label: t('categories.carpentry') },
                        { value: 'ac', label: t('categories.ac') },
                        { value: 'appliances', label: t('categories.appliances') },
                      ]}
                      required
                    />

                    <Textarea
                      label={language === 'ar' ? 'وصف المشكلة أو الطلب' : 'Problem or Listing Description'}
                      placeholder={language === 'ar' ? 'اكتب تفاصيل ما تحتاجه بدقة...' : 'Describe what you need in detail...'}
                      rows={2}
                      value={testNotes}
                      onChange={(e) => setTestNotes(e.target.value)}
                    />

                    <Checkbox
                      label={
                        language === 'ar'
                          ? 'أوافق على شروط الاستخدام وسياسة حماية البيانات المصرية'
                          : 'I agree to the terms of service and Egyptian privacy standards'
                      }
                      checked={testAgreed}
                      onChange={(e) => setTestAgreed(e.target.checked)}
                    />

                    <div className="pt-2 flex items-center justify-between">
                      <Button
                        type="submit"
                        variant="primary"
                        isLoading={testBtnLoading}
                        endIcon={ArrowIcon}
                      >
                        {language === 'ar' ? 'اختبار الإرسال الفوري' : 'Test Submit'}
                      </Button>

                      {formSubmitted && (
                        <div className="flex items-center gap-1.5 text-xs text-brand-green font-medium animate-in fade-in">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{language === 'ar' ? 'تم التحقق بنجاح!' : 'Validation successful!'}</span>
                        </div>
                      )}
                    </div>
                  </form>
                </Card>
              </div>
            </div>

            {/* 4. Service & Marketplace Cards Preview */}
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-teal-50 text-brand-green">
                  <Layout className="w-5 h-5" />
                </div>
                <SectionTitle>
                  {language === 'ar' ? '٤. نماذج بطاقات الخدمات والمنتجات' : '4. Service & Marketplace Cards Preview'}
                </SectionTitle>
              </div>
              <BodyText className="mb-6">
                {language === 'ar'
                  ? 'تم تصميم البطاقات بهيكل موحد يوفر وضوحاً كاملاً لمعلومات السعر والموقع والتقييم.'
                  : 'Cards are designed with consistent visual hierarchy for price, location, and verified badges.'}
              </BodyText>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Home Service Card */}
                <Card hover className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Badge variant="navy" dot size="sm">
                        {t('brand.servicesTag')}
                      </Badge>
                      <Badge variant="success" size="sm">
                        {t('common.verified')}
                      </Badge>
                    </div>
                    <CardTitle className="mb-2">
                      {t('categories.plumbing')} — {language === 'ar' ? 'كشف وإصلاح تسريبات المياه' : 'Water Leak Detection & Repair'}
                    </CardTitle>
                    <BodyText size="sm" className="line-clamp-2 mb-4">
                      {language === 'ar'
                        ? 'فني معتمد بأحدث أجهزة كشف الأعطال بدون تكسير، مع ضمان ٣٠ يوماً على كافة أعمال الصيانة.'
                        : 'Certified plumber with non-destructive leak detection devices and 30-day warranty.'}
                    </BodyText>
                  </div>
                  <CardFooter className="pt-3">
                    <div>
                      <SubtleText>{t('common.price')}</SubtleText>
                      <p className="font-bold text-brand-navy">
                        ١٥٠ - ٣٠٠ {t('common.egp')}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" endIcon={ArrowIcon}>
                      {t('actions.createRequest')}
                    </Button>
                  </CardFooter>
                </Card>

                {/* Second Hand Marketplace Card */}
                <Card hover className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <Badge variant="accent" size="sm">
                        {t('brand.marketplaceTag')}
                      </Badge>
                      <span className="text-caption text-brand-text-muted">
                        {language === 'ar' ? 'منذ ساعتين' : '2 hours ago'}
                      </span>
                    </div>
                    <CardTitle className="mb-2">
                      {language === 'ar' ? 'طقم صالون زان بحالة ممتازة' : 'Solid Beech Living Room Set'}
                    </CardTitle>
                    <BodyText size="sm" className="line-clamp-2 mb-4">
                      {language === 'ar'
                        ? 'استعمال خفيف جداً، خشب زان طبيعي قماش مستورد، للبيع لدواعي السفر، المعاينة في المعادي.'
                        : 'Lightly used, natural beech wood with premium upholstery. Inspection in Maadi, Cairo.'}
                    </BodyText>
                  </div>
                  <CardFooter className="pt-3">
                    <div>
                      <SubtleText>{t('common.price')}</SubtleText>
                      <p className="font-bold text-brand-blue text-lg">
                        ٨,٥٠٠ {t('common.egp')}
                      </p>
                    </div>
                    <Button variant="primary" size="sm" endIcon={ArrowIcon}>
                      {t('actions.contact')}
                    </Button>
                  </CardFooter>
                </Card>

                {/* Trust & Safety Preview Card */}
                <Card className="bg-brand-blue-light/40 border-brand-blue/20 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <CardTitle>
                      {language === 'ar' ? 'معايير الأمان والشفافية' : 'Trust & Safety Standards'}
                    </CardTitle>
                    <BodyText size="sm">
                      {language === 'ar'
                        ? 'في قريب، جميع المحترفين يخضعون للتحقق من الهوية وصحيفة الحالة الجنائية. التقييمات صادرة فقط من عملاء أتموا الخدمة فعلياً.'
                        : 'All pros undergo identity verification. Reviews are strictly sourced from customers with completed bookings.'}
                    </BodyText>
                  </div>
                  <div className="pt-4 border-t border-brand-blue/15 flex items-center justify-between text-xs text-brand-blue font-semibold">
                    <span>{language === 'ar' ? 'ضمان جودة قريب' : 'QAREEB Quality Guarantee'}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </Shell>
  );
}
