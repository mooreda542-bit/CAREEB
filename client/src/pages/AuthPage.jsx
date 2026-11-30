import React, { useState } from 'react';
import { useDirection } from '../context/DirectionContext';
import { AuthVisualizer3D } from '../components/3d/AuthVisualizer3D';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Checkbox } from '../components/ui/FormElements';
import {
  PageTitle,
  BodyText,
  SubtleText,
} from '../components/ui/Typography';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Mail,
  User,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  UserCheck,
  AlertCircle,
  Eye,
  Globe,
  Shield,
  Info,
  Sparkles,
} from 'lucide-react';
import { setAuthUser, DEMO_USERS } from '../data/mockData';

export function AuthPage({ initialMode = 'login', onNavigate }) {
  const { language, toggleLanguage, t, isRTL } = useDirection();
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'

  // Form states
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('customer'); // 'customer' | 'professional'
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Validation errors & feedback
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const validateForm = () => {
    const newErrors = {};

    if (!identifier.trim()) {
      newErrors.identifier =
        language === 'ar'
          ? 'يرجى إدخال البريد الإلكتروني أو رقم الهاتف'
          : 'Please enter your email or phone number';
    }

    if (!password) {
      newErrors.password =
        language === 'ar' ? 'كلمة المرور مطلوبة' : 'Password is required';
    } else if (password.length < 6) {
      newErrors.password =
        language === 'ar'
          ? 'كلمة المرور يجب ألا تقل عن ٦ أحرف'
          : 'Password must be at least 6 characters';
    }

    if (mode === 'register') {
      if (!fullName.trim()) {
        newErrors.fullName =
          language === 'ar' ? 'الاسم الكامل مطلوب (مثال: محمد أحمد)' : 'Full name is required';
      }

      if (password !== confirmPassword) {
        newErrors.confirmPassword =
          language === 'ar'
            ? 'كلمة المرور غير متطابقة مع التأكيد'
            : 'Passwords do not match';
      }

      if (!agreeTerms) {
        newErrors.terms =
          language === 'ar'
            ? 'يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للاستمرار'
            : 'You must accept the terms to continue';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDemoLogin = (roleKey) => {
    const demoUser = DEMO_USERS[roleKey] || DEMO_USERS.customer;
    setAuthUser(demoUser);
    const target = roleKey === 'admin' ? 'dashboard-admin' : roleKey === 'professional' ? 'dashboard-pro' : 'dashboard-customer';
    if (onNavigate) {
      onNavigate(target);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      if (mode === 'register') {
        const newUser = {
          id: `demo-reg-${Date.now().toString().slice(-4)}`,
          name: fullName.trim(),
          email: identifier.includes('@') ? identifier.trim() : `${identifier.trim()}@demo.qareeb.eg`,
          phone: identifier.includes('@') ? '01012345678' : identifier.trim(),
          role: role,
          roleLabelAr: role === 'professional' ? 'فني محترف تجريبي' : 'عميل تجريبي',
          roleLabelEn: role === 'professional' ? 'Demo Professional' : 'Demo Customer',
          isDemo: true,
          createdAt: new Date().toISOString(),
        };
        setAuthUser(newUser);
        const target = role === 'professional' ? 'dashboard-pro' : 'dashboard-customer';
        if (onNavigate) onNavigate(target);
      } else {
        // Login mode
        let detectedRole = 'customer';
        const idLower = identifier.toLowerCase();
        if (idLower.includes('admin') || identifier.includes('مسؤول') || idLower.includes('إدارة')) {
          detectedRole = 'admin';
        } else if (idLower.includes('pro') || identifier.includes('فني') || idLower.includes('صاوي') || idLower.includes('tech')) {
          detectedRole = 'professional';
        }

        const loggedUser = {
          id: `demo-${detectedRole}-${Date.now().toString().slice(-4)}`,
          name: detectedRole === 'admin'
            ? 'إدارة المنصة (تجريبي)'
            : detectedRole === 'professional'
            ? 'م/ أحمد الصاوي (تجريبي)'
            : fullName.trim() || 'أحمد محمود (تجريبي)',
          email: identifier.includes('@') ? identifier.trim() : `${identifier.trim()}@demo.qareeb.eg`,
          phone: identifier.includes('@') ? '01012345678' : identifier.trim(),
          role: detectedRole,
          roleLabelAr: detectedRole === 'admin' ? 'مسؤول نظام تجريبي' : detectedRole === 'professional' ? 'فني محترف تجريبي' : 'عميل تجريبي',
          roleLabelEn: detectedRole === 'admin' ? 'Demo Platform Admin' : detectedRole === 'professional' ? 'Demo Professional' : 'Demo Customer',
          isDemo: true,
          lastLogin: new Date().toISOString(),
        };
        setAuthUser(loggedUser);
        const target = detectedRole === 'admin' ? 'dashboard-admin' : detectedRole === 'professional' ? 'dashboard-pro' : 'dashboard-customer';
        if (onNavigate) onNavigate(target);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col justify-center py-6 px-4 sm:px-6 lg:px-8">
      {/* Top Bar with Logo & Language Toggle */}
      <div className="max-w-6xl w-full mx-auto mb-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate && onNavigate('home')}
          className="flex items-center gap-2.5 text-start focus:outline-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-qareeb-sm group-hover:bg-brand-navy-light transition-colors">
            <svg className="w-6 h-6 text-brand-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
            </svg>
          </div>
          <div>
            <span className="font-bold text-xl text-brand-navy">
              {language === 'ar' ? 'قريب' : 'QAREEB'}
            </span>
          </div>
        </button>

        <button
          onClick={toggleLanguage}
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-qareeb-md border border-brand-border bg-white text-xs font-semibold text-brand-text-secondary hover:text-brand-text-main hover:bg-gray-50 transition-colors"
        >
          <Globe className="w-3.5 h-3.5 text-brand-blue" />
          <span>{language === 'ar' ? 'English' : 'عربي'}</span>
        </button>
      </div>

      {/* Main Split-Screen Container */}
      <div className="max-w-6xl w-full mx-auto rounded-3xl bg-white border border-brand-border shadow-qareeb-dropdown overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* Visual 3D Side (Desktop 5 cols, hidden or compact on mobile) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy via-brand-navy-dark to-brand-navy p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative ambient background glows */}
          <div className="absolute -top-24 -start-24 w-72 h-72 rounded-full bg-brand-blue/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -end-24 w-72 h-72 rounded-full bg-brand-green/20 blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 space-y-2">
            <Badge variant="accent" size="sm">
              {language === 'ar' ? 'منظومة حماية متكاملة' : 'Certified Security'}
            </Badge>
            <h3 className="text-2xl font-bold tracking-tight text-white">
              {language === 'ar'
                ? mode === 'login'
                  ? 'أهلاً بك مجدداً في قريب'
                  : 'ابدأ تجربتك الآمنة اليوم'
                : mode === 'login'
                ? 'Welcome Back to QAREEB'
                : 'Join Egypt’s Trusted Marketplace'}
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              {language === 'ar'
                ? 'حساب واحد يمنحك الوصول الكامل لخدمات الصيانة المنزلية وسوق المستعمل في مصر.'
                : 'A single unified account for verified home services and community marketplace.'}
            </p>
          </div>

          {/* Interactive 3D Visualizer Canvas */}
          <div className="relative z-10 my-4 flex items-center justify-center min-h-[260px]">
            <AuthVisualizer3D mode={mode} />
          </div>

          {/* Trust points */}
          <div className="relative z-10 space-y-2.5 pt-4 border-t border-white/10 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
              <span>{language === 'ar' ? 'تشفير آمن للبيانات وكلمات المرور' : 'Secure data encryption & privacy'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{language === 'ar' ? 'تحقق دقيق من الهوية والحسابات' : 'Rigorous identity verification'}</span>
            </div>
          </div>
        </div>

        {/* Authentication Form Side (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-6">
            {/* Header & Mode Switch Tabs */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <PageTitle className="text-2xl md:text-3xl">
                  {mode === 'login'
                    ? language === 'ar' ? 'تسجيل الدخول' : 'Sign In'
                    : language === 'ar' ? 'إنشاء حساب جديد' : 'Create an Account'}
                </PageTitle>
              </div>

              <BodyText size="sm">
                {mode === 'login' ? (
                  <>
                    {language === 'ar' ? 'ليس لديك حساب؟ ' : 'Don’t have an account? '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('register');
                        setErrors({});
                      }}
                      className="text-brand-blue font-semibold hover:underline"
                    >
                      {language === 'ar' ? 'سجل حسابك الآن' : 'Register now'}
                    </button>
                  </>
                ) : (
                  <>
                    {language === 'ar' ? 'لديك حساب بالفعل؟ ' : 'Already have an account? '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setErrors({});
                      }}
                      className="text-brand-blue font-semibold hover:underline"
                    >
                      {language === 'ar' ? 'سجل الدخول' : 'Sign in'}
                    </button>
                  </>
                )}
              </BodyText>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Account Type Selection (Register Only) */}
              {mode === 'register' && (
                <div className="space-y-2">
                  <label className="block text-supporting font-medium text-brand-text-main">
                    {language === 'ar' ? 'نوع الحساب' : 'Account Type'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('customer')}
                      className={`
                        p-3 rounded-qareeb-md border text-start flex items-center gap-2.5 transition-all
                        ${
                          role === 'customer'
                            ? 'border-brand-blue bg-brand-blue-light/50 text-brand-blue ring-2 ring-brand-blue/20'
                            : 'border-brand-border bg-white text-brand-text-secondary hover:bg-gray-50'
                        }
                      `}
                    >
                      <UserCheck className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold">
                          {language === 'ar' ? 'عميل' : 'Customer'}
                        </p>
                        <p className="text-[10px] text-brand-text-muted">
                          {language === 'ar' ? 'طلب خدمات ومشتري' : 'Find services & buy'}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('professional')}
                      className={`
                        p-3 rounded-qareeb-md border text-start flex items-center gap-2.5 transition-all
                        ${
                          role === 'professional'
                            ? 'border-brand-green bg-brand-green-light/50 text-brand-green ring-2 ring-brand-green/20'
                            : 'border-brand-border bg-white text-brand-text-secondary hover:bg-gray-50'
                        }
                      `}
                    >
                      <Briefcase className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold">
                          {language === 'ar' ? 'مقدم خدمة' : 'Professional'}
                        </p>
                        <p className="text-[10px] text-brand-text-muted">
                          {language === 'ar' ? 'فني أو صاحب مهنة' : 'Provider or technician'}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Full Name (Register Only) */}
              {mode === 'register' && (
                <Input
                  label={language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  placeholder={language === 'ar' ? 'مثال: محمد أحمد' : 'e.g. Mohamed Ahmed'}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  startIcon={User}
                  error={errors.fullName}
                  required
                />
              )}

              {/* Email or Phone */}
              <Input
                label={language === 'ar' ? 'البريد الإلكتروني أو رقم الهاتف' : 'Email or Phone'}
                placeholder={language === 'ar' ? '010XXXXXXXX أو user@example.com' : '010XXXXXXXX or user@example.com'}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                startIcon={Mail}
                error={errors.identifier}
                required
              />

              {/* Password */}
              <Input
                label={language === 'ar' ? 'كلمة المرور' : 'Password'}
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                startIcon={Lock}
                error={errors.password}
                required
              />

              {/* Confirm Password (Register Only) */}
              {mode === 'register' && (
                <Input
                  label={language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  startIcon={Lock}
                  error={errors.confirmPassword}
                  required
                />
              )}

              {/* Remember Me / Forgot Password (Login Only) */}
              {mode === 'login' && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <Checkbox
                    label={language === 'ar' ? 'تذكرني على هذا الجهاز' : 'Remember me'}
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <a
                    href="#forgot"
                    onClick={(e) => e.preventDefault()}
                    className="text-brand-blue font-semibold hover:underline"
                  >
                    {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                  </a>
                </div>
              )}

              {/* Terms Acceptance (Register Only) */}
              {mode === 'register' && (
                <div className="pt-1">
                  <Checkbox
                    label={
                      language === 'ar'
                        ? 'أوافق على شروط الاستخدام وسياسة الخصوصية لمنصة قريب'
                        : 'I accept QAREEB’s Terms of Service and Privacy Policy'
                    }
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                  />
                  {errors.terms && (
                    <p className="mt-1 text-xs text-brand-status-error font-medium">
                      {errors.terms}
                    </p>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  size="lg"
                  isLoading={isSubmitting}
                  endIcon={ArrowIcon}
                >
                  {mode === 'login'
                    ? language === 'ar' ? 'تسجيل الدخول' : 'Sign In'
                    : language === 'ar' ? 'إنشاء حساب جديد' : 'Create Account'}
                </Button>
              </div>
            </form>

            {/* Demo Quick-Access Options (Phase 5.1) */}
            {mode === 'login' && (
              <div className="pt-4 border-t border-brand-border space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-px bg-brand-border flex-1" />
                  <span className="text-xs text-brand-text-muted font-medium px-1">
                    {language === 'ar' ? 'أو الدخول المباشر بحساب تجريبي' : 'Or quick-access with a demo account'}
                  </span>
                  <div className="h-px bg-brand-border flex-1" />
                </div>

                {/* Demo Accounts Notice */}
                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-800 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block mb-0.5">
                      {language === 'ar' ? 'جلسات عرض تجريبية (Frontend Demo)' : 'Frontend Demo Walkthrough'}
                    </span>
                    <span className="text-[10px] text-amber-700 leading-relaxed block">
                      {language === 'ar'
                        ? 'اختر أحد الأدوار التالية للدخول الفوري وتجربة لوحة التحكم الخاصة به بدون كلمة مرور.'
                        : 'Choose a role to instantly enter and test its dashboard experience without a password.'}
                    </span>
                  </div>
                </div>

                {/* 3 Dedicated Demo Role Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDemoLogin('customer')}
                    className="p-2.5 rounded-xl border border-brand-border bg-brand-bg hover:bg-brand-blue-light/50 hover:border-brand-blue/50 text-start transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <User className="w-4 h-4 text-brand-blue" />
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-brand-blue">
                        {language === 'ar' ? 'عميل' : 'Customer'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-brand-navy group-hover:text-brand-blue">
                      {language === 'ar' ? 'دخول كعميل تجريبي' : 'Demo Customer'}
                    </p>
                    <p className="text-[10px] text-brand-text-muted truncate mt-0.5">
                      {language === 'ar' ? 'طلب وقبول خدمات' : 'Browse & request'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDemoLogin('professional')}
                    className="p-2.5 rounded-xl border border-brand-border bg-brand-bg hover:bg-brand-green-light/50 hover:border-brand-green/50 text-start transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Briefcase className="w-4 h-4 text-brand-green" />
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-brand-green">
                        {language === 'ar' ? 'فني' : 'Pro'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-brand-navy group-hover:text-brand-green">
                      {language === 'ar' ? 'دخول كفني محترف' : 'Demo Professional'}
                    </p>
                    <p className="text-[10px] text-brand-text-muted truncate mt-0.5">
                      {language === 'ar' ? 'تقديم عروض وأسعار' : 'Submit offers & jobs'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDemoLogin('admin')}
                    className="p-2.5 rounded-xl border border-brand-border bg-brand-bg hover:bg-slate-200/60 hover:border-slate-400 text-start transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Shield className="w-4 h-4 text-slate-700" />
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
                        {language === 'ar' ? 'مسؤول' : 'Admin'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-brand-navy group-hover:text-slate-900">
                      {language === 'ar' ? 'دخول كمسؤول' : 'Demo Admin'}
                    </p>
                    <p className="text-[10px] text-brand-text-muted truncate mt-0.5">
                      {language === 'ar' ? 'إشراف وتحقق تجريبي' : 'Platform moderation'}
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* Back to Homepage */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('home')}
                className="text-xs text-brand-text-secondary hover:text-brand-text-main transition-colors inline-flex items-center gap-1"
              >
                <span>{language === 'ar' ? '← العودة إلى الصفحة الرئيسية' : '← Back to Homepage'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
