import React, { useState } from 'react';
import { useDirection } from '../../context/DirectionContext';
import { MOCK_OFFERS, MOCK_SERVICE_REQUESTS, getUserRequests } from '../../data/mockData';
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
import { Card, CardFooter } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Check,
  MapPin,
  Tag,
  Wrench,
  ThumbsUp,
} from 'lucide-react';

export function ServiceOffersComparisonPage({ requestId = 'req-101', onNavigate }) {
  const { language, t, isRTL } = useDirection();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  // Retrieve request info
  const allRequests = getUserRequests();
  const requestInfo = allRequests.find((r) => r.id === requestId) || MOCK_SERVICE_REQUESTS[0];

  // Retrieve offers
  const offers = MOCK_OFFERS.filter((o) => o.requestId === 'req-101');

  // Selected Offer State
  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [confirmedOffer, setConfirmedOffer] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelectOffer = (offer) => {
    setSelectedOfferId(offer.id);
  };

  const handleConfirmOffer = (offer) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setConfirmedOffer(offer);
    }, 1000);
  };

  return (
    <Section spacing="normal" bg="bg">
      <Container>
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            onClick={() => onNavigate && onNavigate('services')}
            className="text-xs font-semibold text-brand-text-secondary hover:text-brand-navy flex items-center gap-1.5 transition-colors"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'العودة لدليل الخدمات' : 'Back to Services'}</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
              DEMO OFFERS • عروض أسعار تجريبية
            </span>
            <Badge variant="success" size="sm">
              {language === 'ar' ? `${offers.length} عروض مستلمة` : `${offers.length} Offers Received`}
            </Badge>
          </div>
        </div>

        {/* Request Overview Card */}
        <Card className="mb-8 p-6 border-brand-border bg-white shadow-qareeb-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="navy" size="sm">
                  {requestInfo.id}
                </Badge>
                <Badge variant="accent" size="sm">
                  {requestInfo.status === 'offers_received'
                    ? language === 'ar' ? 'بانتظار اختيارك' : 'Pending Selection'
                    : requestInfo.status}
                </Badge>
                <span className="text-caption text-brand-text-muted">
                  {requestInfo.createdAt}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-brand-navy">
                {requestInfo.title}
              </h2>
              <p className="text-xs text-brand-text-secondary max-w-2xl leading-relaxed">
                {requestInfo.description}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-bg border border-brand-border text-xs shrink-0 space-y-1.5">
              <p className="font-semibold text-brand-navy flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                <span>{requestInfo.city || 'التجمع الخامس'}</span>
              </p>
              <p className="text-brand-text-muted">
                {requestInfo.locationDetails || 'بالقرب من مسجد فاطمة الشربتلي'}
              </p>
            </div>
          </div>
        </Card>

        {/* Confirmation Banner (when offer is accepted) */}
        {confirmedOffer && (
          <div className="mb-8 p-6 rounded-2xl bg-brand-green-light border border-emerald-300 text-emerald-950 space-y-4 animate-in fade-in">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">
                  {language === 'ar' ? 'تم قبول العرض بنجاح! (محاكاة تجريبية)' : 'Offer Accepted! (Simulated Demo)'}
                </h3>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  {language === 'ar'
                    ? `تم تأكيد حجز الخدمة مع ${confirmedOffer.proName}. سيتواصل معك الفني عبر المنصة في الموعد المحدد. الدفع يتم نقداً أو إلكترونياً عند إتمام الخدمة ورضاك التام.`
                    : `Service scheduled with ${confirmedOffer.proName}. Technician will arrive at the designated time. Payment is due upon satisfactory completion.`}
                </p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/70 border border-emerald-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-brand-navy">{confirmedOffer.proName}</span>
                <span>•</span>
                <span className="text-brand-blue font-bold">{confirmedOffer.proposedPriceEgp} ج.م</span>
                <span>•</span>
                <span>{confirmedOffer.estimatedDurationAr}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate && onNavigate('services')}
              >
                {language === 'ar' ? 'العودة لقائمة الخدمات' : 'Return to Services'}
              </Button>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-xl text-brand-navy">
              {language === 'ar' ? 'مقارنة عروض الأسعار المستلمة' : 'Compare Received Offers'}
            </h3>
            <SubtleText>
              {language === 'ar'
                ? 'قارن السعر، الوقت المقترح، وتقييمات العملاء السابقين لاختيار الفني المناسب.'
                : 'Evaluate pricing, estimated time, and client feedback to pick the right pro.'}
            </SubtleText>
          </div>
        </div>

        {/* Offers Comparison Cards Grid */}
        {offers.length === 0 ? (
          <Card className="text-center py-12 space-y-3">
            <Clock className="w-10 h-10 text-gray-300 mx-auto" />
            <p className="font-bold text-base text-brand-navy">
              {language === 'ar' ? 'جاري استقبال العروض من الفنيين' : 'Awaiting Offers from Pros'}
            </p>
            <p className="text-xs text-brand-text-secondary max-w-sm mx-auto">
              {language === 'ar'
                ? 'تم إرسال طلبك للفنيين في محيطك وستظهر العروض التنافسية هنا فور وصولها.'
                : 'Your request was dispatched to nearby specialists. Offers will appear here shortly.'}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((offer, idx) => {
              const isSelected = selectedOfferId === offer.id;
              const isConfirmed = confirmedOffer?.id === offer.id;
              const isBestPrice = offer.proposedPriceEgp === 300;

              return (
                <Card
                  key={offer.id}
                  hover
                  className={`
                    flex flex-col justify-between relative transition-all duration-200
                    ${
                      isConfirmed
                        ? 'border-brand-green ring-2 ring-brand-green/30 bg-emerald-50/20'
                        : isSelected
                        ? 'border-brand-blue ring-2 ring-brand-blue/30 bg-blue-50/20'
                        : 'border-brand-border bg-white'
                    }
                  `}
                >
                  {/* Highlights tag */}
                  {isBestPrice && (
                    <div className="absolute -top-3 end-4 bg-brand-green text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                      {language === 'ar' ? 'أفضل سعر' : 'Best Price'}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Pro header */}
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-brand-navy text-white flex items-center justify-center font-bold text-lg shrink-0">
                        {offer.avatarInitial}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-brand-navy">{offer.proName}</h4>
                        </div>
                        <p className="text-[11px] font-medium text-brand-blue">{offer.proSpecialty}</p>
                        <div className="flex items-center gap-1 text-[11px] text-amber-600">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="font-bold">{offer.rating}</span>
                          <span className="text-brand-text-muted">({offer.reviewsCount})</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Duration highlight */}
                    <div className="p-3.5 rounded-xl bg-brand-bg border border-brand-border/80 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-brand-text-muted block">
                          {language === 'ar' ? 'السعر المقترح' : 'Proposed Price'}
                        </span>
                        <span className="text-xl font-bold text-brand-navy">
                          {offer.proposedPriceEgp}{' '}
                          <span className="text-xs font-normal text-brand-text-secondary">ج.م</span>
                        </span>
                      </div>
                      <div className="text-end">
                        <span className="text-[10px] text-brand-text-muted block">
                          {language === 'ar' ? 'مدة العمل' : 'Duration'}
                        </span>
                        <span className="text-xs font-semibold text-brand-blue">
                          {offer.estimatedDurationAr}
                        </span>
                      </div>
                    </div>

                    {/* Arrival time */}
                    <div className="flex items-center gap-1.5 text-xs text-brand-text-secondary">
                      <Clock className="w-3.5 h-3.5 text-brand-green shrink-0" />
                      <span>{offer.arrivalTimeAr}</span>
                    </div>

                    {/* Work description */}
                    <div className="pt-2 border-t border-brand-border">
                      <p className="text-xs text-brand-text-secondary leading-relaxed">
                        {offer.description}
                      </p>
                    </div>
                  </div>

                  <CardFooter className="pt-4 flex flex-col gap-2">
                    {isConfirmed ? (
                      <Button variant="accent" fullWidth size="md" disabled>
                        <Check className="w-4 h-4 me-1" />
                        {language === 'ar' ? 'تم اختيار هذا العرض' : 'Offer Selected'}
                      </Button>
                    ) : (
                      <Button
                        variant={isSelected ? 'primary' : 'outline'}
                        fullWidth
                        size="md"
                        isLoading={isProcessing && isSelected}
                        onClick={() => {
                          handleSelectOffer(offer);
                          handleConfirmOffer(offer);
                        }}
                      >
                        {language === 'ar' ? 'قبول العرض وبدء الحجز' : 'Accept Offer & Book'}
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}

        {/* Guarantee Banner */}
        <div className="mt-10 p-5 rounded-2xl bg-white border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-blue-light text-brand-blue flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-brand-navy">
                {language === 'ar' ? 'ضمان قريب لحماية العميل' : 'QAREEB Customer Guarantee'}
              </h5>
              <p className="text-xs text-brand-text-secondary">
                {language === 'ar'
                  ? 'لا تدفع أي مبالغ مقدماً. ادفع فقط عند إتمام الصيانة ورضاك عن جودة العمل.'
                  : 'Zero advance payments. You only pay after work completion to your full satisfaction.'}
              </p>
            </div>
          </div>
          <Badge variant="primary" size="sm">
            {language === 'ar' ? 'ضمان ٣٠ يوماً' : '30-Day Warranty'}
          </Badge>
        </div>
      </Container>
    </Section>
  );
}
