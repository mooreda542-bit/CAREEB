import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import {
  X,
  Star,
  MapPin,
  Clock,
  Briefcase,
  Calendar,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Flag,
  ShieldAlert,
  Send,
} from 'lucide-react';

export function ProfessionalProfileModal({ pro, isOpen, onClose, onRequestService }) {
  const { language, t } = useDirection();
  const [showContactModal, setShowContactModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSent, setReportSent] = useState(false);

  if (!isOpen || !pro) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-3xl border border-brand-border shadow-qareeb-dropdown overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header Bar */}
        <div className="relative bg-brand-navy text-white px-6 py-6 sm:px-8 sm:py-8">
          <button
            onClick={onClose}
            className="absolute top-5 end-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Demo Data Notice */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-200 text-xs font-semibold mb-3 border border-amber-400/30">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>
              {language === 'ar' ? 'بيانات تجريبية لأغراض العرض (DEMO DATA)' : 'DEMO DATA — Simulated Profile'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 rounded-2xl bg-brand-blue text-white flex items-center justify-center text-3xl font-bold shrink-0 shadow-md">
              {pro.avatarInitial}
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white tracking-tight">{pro.name}</h2>
              <p className="text-sm text-brand-blue-light font-medium">{pro.titleAr}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300 pt-1">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-white">{pro.rating}</span>
                  <span>({pro.reviewsCount} {language === 'ar' ? 'تقييم تجريبي' : 'demo reviews'})</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-brand-green" />
                  <span>+{pro.completedJobs} {language === 'ar' ? 'عملية منجزة' : 'jobs'}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-300" />
                  <span>{pro.responseTimeAr}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Bio */}
          <div>
            <h4 className="text-supporting font-semibold text-brand-navy mb-2">
              {language === 'ar' ? 'نبذة عن المحترف' : 'Professional Biography'}
            </h4>
            <p className="text-body text-brand-text-secondary leading-relaxed">
              {language === 'ar' ? pro.bioAr : pro.bioEn}
            </p>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-supporting font-semibold text-brand-navy mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-blue" />
              <span>{language === 'ar' ? 'نطاق الخدمة والتغطية' : 'Service Coverage Areas'}</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {(language === 'ar' ? pro.serviceAreas : pro.serviceAreasEn).map((area) => (
                <Badge key={area} variant="neutral" size="sm">
                  {area}
                </Badge>
              ))}
            </div>
          </div>

          {/* Portfolio Sample Works */}
          {pro.portfolio && pro.portfolio.length > 0 && (
            <div>
              <h4 className="text-supporting font-semibold text-brand-navy mb-3">
                {language === 'ar' ? 'نماذج أعمال سابقة' : 'Portfolio & Past Work'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pro.portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-brand-bg border border-brand-border space-y-1.5"
                  >
                    <span className="text-[11px] font-semibold text-brand-blue bg-blue-50 px-2 py-0.5 rounded">
                      {item.type}
                    </span>
                    <p className="text-xs font-medium text-brand-text-main line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customer Reviews */}
          <div>
            <h4 className="text-supporting font-semibold text-brand-navy mb-3 flex items-center justify-between">
              <span>{language === 'ar' ? 'آراء العملاء التجريبية' : 'Demo Customer Reviews'}</span>
              <span className="text-xs font-normal text-brand-text-muted">
                {pro.reviews?.length || 0} {language === 'ar' ? 'مراجعة' : 'reviews'}
              </span>
            </h4>
            <div className="space-y-3">
              {pro.reviews && pro.reviews.map((rev) => (
                <div key={rev.id} className="p-3.5 rounded-xl border border-brand-border bg-gray-50/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-brand-text-main">{rev.author}</span>
                    <span className="text-[11px] text-brand-text-muted">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-brand-text-secondary leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 sm:px-8 border-t border-brand-border bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="text-xs text-brand-text-muted hover:text-brand-status-error flex items-center gap-1 transition-colors"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'إبلاغ عن هذا الملف' : 'Report this profile'}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="md"
              startIcon={MessageSquare}
              onClick={() => setShowContactModal(true)}
            >
              {language === 'ar' ? 'تواصل استفساري' : 'Inquire'}
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                onClose();
                if (onRequestService) onRequestService(pro);
              }}
            >
              {language === 'ar' ? 'طلب عرض سعر مباشر' : 'Request Service'}
            </Button>
          </div>
        </div>
      </div>

      {/* Safe Contact Guidelines Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 border border-brand-border shadow-qareeb-dropdown space-y-4">
            <div className="flex items-center gap-2.5 text-brand-navy">
              <ShieldAlert className="w-6 h-6 text-brand-blue" />
              <h3 className="font-bold text-lg">
                {language === 'ar' ? 'إرشادات التواصل الآمن' : 'Safe Contact Guidelines'}
              </h3>
            </div>
            <p className="text-xs text-brand-text-secondary leading-relaxed">
              {language === 'ar'
                ? 'حفاظاً على خصوصيتك وأمان معاملاتك، لا تقم بمشاركة أرقام بطاقات بنكية أو تفاصيل سكنية دقيقة عبر قنوات خارجية. استخدم نظام طلبات الخدمة لمقارنة العروض وتوثيق الضمان.'
                : 'To protect your privacy and ensure work guarantees, never share payment details or exact residential coordinates outside of verified platform request flows.'}
            </p>
            <div className="p-3 rounded-xl bg-brand-bg text-xs space-y-1">
              <p className="font-semibold text-brand-navy">
                {language === 'ar' ? 'رقم الهاتف المشفّر:' : 'Obfuscated Phone:'}
              </p>
              <code className="text-brand-blue font-mono" dir="ltr">
                +20 10 **** {pro.id.replace('pro-', '38')}
              </code>
            </div>
            <Button
              variant="primary"
              fullWidth
              onClick={() => setShowContactModal(false)}
            >
              {language === 'ar' ? 'فهمت، شكراً' : 'Understood'}
            </Button>
          </div>
        </div>
      )}

      {/* Report Professional Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 border border-brand-border shadow-qareeb-dropdown space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-brand-navy flex items-center gap-1.5">
                <Flag className="w-4 h-4 text-brand-status-error" />
                <span>{language === 'ar' ? 'إبلاغ عن محتوى أو سلوك غير لائق' : 'Report Profile'}</span>
              </h3>
              <button onClick={() => setShowReportModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {reportSent ? (
              <div className="p-4 rounded-xl bg-brand-green-light text-brand-green text-xs font-medium space-y-1">
                <p className="font-bold">{language === 'ar' ? 'تم استلام بلاغك بنجاح' : 'Report Received'}</p>
                <p>{language === 'ar' ? 'سيقوم فريق الإشراف بمراجعة الحساب خلال ٢٤ ساعة.' : 'Moderation team will review within 24h.'}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-brand-text-secondary">
                  {language === 'ar'
                    ? 'يرجى توضيح سبب الإبلاغ لمساعدتنا في الحفاظ على بيئة آمنة:'
                    : 'Please explain the reason for reporting:'}
                </p>
                <textarea
                  rows={3}
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  placeholder={language === 'ar' ? 'اكتب ملاحظاتك هنا...' : 'Write reason here...'}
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
                      setReportSent(true);
                      setTimeout(() => {
                        setShowReportModal(false);
                        setReportSent(false);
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
    </div>
  );
}
