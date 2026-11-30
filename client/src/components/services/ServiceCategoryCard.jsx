import React from 'react';
import { useDirection } from '../../context/DirectionContext';
import { AppImage } from '../ui/AppImage';
import { Wrench, ArrowRight, ArrowLeft, Users } from 'lucide-react';

export function ServiceCategoryCard({
  category,
  onClick,
  className = '',
}) {
  const { language, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const title = language === 'ar' ? category.nameAr : (category.nameEn || category.title);
  const desc = language === 'ar' ? category.descAr : (category.descEn || category.desc);
  const prosCount = category.prosCount;
  const priceFrom = category.priceFrom;

  return (
    <div
      onClick={onClick}
      className={`group relative flex flex-col justify-between rounded-2xl border border-brand-border bg-white dark:bg-brand-surface overflow-hidden hover:border-brand-blue/50 hover:shadow-lg transition-all duration-300 cursor-pointer ${className}`}
    >
      <div>
        {/* Dominant contextual photography */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9.5] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <AppImage
            src={category.image}
            alt={title}
            fit="cover"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            fallbackIcon={Wrench}
            fallbackText={title}
          />
          {/* Subtle natural gradient overlay at bottom of image for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-3 start-3 z-10 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 text-brand-navy dark:text-brand-text-main shadow-sm backdrop-blur-sm">
              <Users className="w-3 h-3 text-brand-blue" />
              <span>{prosCount} {language === 'ar' ? 'فني متاح' : 'pros'}</span>
            </span>
          </div>

          {priceFrom && (
            <div className="absolute bottom-3 end-3 z-10">
              <span className="inline-flex items-center text-[11px] font-bold px-2.5 py-1 rounded-lg bg-brand-navy/90 text-white backdrop-blur-sm shadow-sm">
                {language === 'ar' ? `يبدأ من ${priceFrom} ج.م` : `From ${priceFrom} EGP`}
              </span>
            </div>
          )}
        </div>

        {/* Content body */}
        <div className="p-4 sm:p-5 space-y-2">
          <h3 className="font-bold text-base sm:text-lg text-brand-navy dark:text-brand-text-main group-hover:text-brand-blue dark:group-hover:text-blue-400 transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-brand-text-secondary line-clamp-2 leading-relaxed">
            {desc}
          </p>

          {/* Popular services chips if present */}
          {category.popularServices && category.popularServices.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {category.popularServices.slice(0, 2).map((svc, i) => (
                <span
                  key={i}
                  className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-brand-bg dark:bg-slate-800 text-brand-text-secondary border border-brand-border line-clamp-1"
                >
                  {svc}
                </span>
              ))}
              {category.popularServices.length > 2 && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-brand-bg dark:bg-slate-800 text-brand-text-muted border border-brand-border">
                  +{category.popularServices.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer / Action */}
      <div className="p-4 sm:p-5 pt-3 border-t border-brand-border/60 mt-2 flex items-center justify-between text-xs font-semibold text-brand-blue dark:text-blue-400 group-hover:text-brand-navy dark:group-hover:text-blue-300 transition-colors">
        <span>{language === 'ar' ? 'عرض الفنيين المعتمدين' : 'View Verified Pros'}</span>
        <div className="w-7 h-7 rounded-full bg-brand-blue-light/50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">
          <ArrowIcon className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
