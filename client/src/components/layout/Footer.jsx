import React from 'react';
import { useDirection } from '../../context/DirectionContext';
import { ShieldCheck, Heart, Wrench, ShoppingBag, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
  const { language, t } = useDirection();

  return (
    <footer className="w-full bg-brand-navy text-white border-t border-brand-navy-light pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-blue flex items-center justify-center text-white">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <circle cx="12" cy="13" r="3" fill="#19A68C" stroke="none" />
                </svg>
              </div>
              <span className="font-bold text-2xl tracking-tight">
                {language === 'ar' ? 'قريب' : 'QAREEB'}
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              {t('brand.subtagline')}
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-green font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {language === 'ar'
                  ? 'منصة موثوقة بمعايير جودة وأمان عالية'
                  : 'Trusted platform with strict quality & safety standards'}
              </span>
            </div>
          </div>

          {/* Home Services Links */}
          <div className="space-y-3">
            <h4 className="text-supporting font-semibold uppercase tracking-wider text-gray-200 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-brand-blue" />
              <span>{t('brand.servicesTag')}</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.plumbing')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.electrical')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.carpentry')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.ac')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.painting')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.cleaning')}</span></li>
            </ul>
          </div>

          {/* Marketplace Links */}
          <div className="space-y-3">
            <h4 className="text-supporting font-semibold uppercase tracking-wider text-gray-200 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-brand-green" />
              <span>{t('brand.marketplaceTag')}</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.furniture')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.appliances')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.electronics')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.tools')}</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">{t('categories.household')}</span></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-supporting font-semibold uppercase tracking-wider text-gray-200">
              {language === 'ar' ? 'التواصل والدعم' : 'Contact & Support'}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blue shrink-0" />
                <span>{language === 'ar' ? 'القاهرة، جمهورية مصر العربية' : 'Cairo, Egypt'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                <span dir="ltr">support@qareeb.eg</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-green shrink-0" />
                <span dir="ltr">+20 2 2345 6789</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} {language === 'ar' ? 'قريب (QAREEB). جميع الحقوق محفوظة.' : 'QAREEB. All rights reserved.'}
          </p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>{language === 'ar' ? 'صُنع بكل فخر في مصر' : 'Proudly crafted in Egypt'}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}
