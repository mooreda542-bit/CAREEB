import React, { useState } from 'react';
import { useDirection } from './context/DirectionContext';
import { Shell } from './components/layout/Shell';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import { Container } from './components/ui/Container';
import { Section } from './components/ui/Section';
import { PageTitle, SectionTitle, BodyText, SubtleText } from './components/ui/Typography';
import { Button } from './components/ui/Button';
import { Badge } from './components/ui/Badge';
import { Wrench, ShoppingBag, ArrowLeft, ArrowRight, Sparkles, Layers } from 'lucide-react';

export default function App() {
  const { language, t, isRTL } = useDirection();
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'login' | 'register' | 'services' | 'marketplace' | 'how-it-works'

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Split-screen Authentication View
  if (currentPage === 'login' || currentPage === 'register') {
    return (
      <AuthPage
        initialMode={currentPage === 'register' ? 'register' : 'login'}
        onNavigate={navigateTo}
      />
    );
  }

  // Placeholder preview views for Services & Marketplace during Phase 2 (full workflows in Phase 3)
  if (currentPage === 'services' || currentPage === 'marketplace' || currentPage === 'how-it-works') {
    return (
      <Shell activePage={currentPage} onNavigate={navigateTo}>
        <Section spacing="lg">
          <Container size="narrow">
            <div className="text-center py-12 space-y-6">
              <Badge variant="primary" size="md">
                {language === 'ar' ? 'المرحلة القادمة — المرحلة ٣' : 'Upcoming — Phase 3'}
              </Badge>
              <PageTitle>
                {currentPage === 'services'
                  ? t('brand.servicesTag')
                  : currentPage === 'marketplace'
                  ? t('brand.marketplaceTag')
                  : t('nav.howItWorks')}
              </PageTitle>
              <BodyText size="lg" className="max-w-xl mx-auto">
                {language === 'ar'
                  ? 'تم تجهيز الهيكل البصري الكامل ونماذج العرض في الصفحة الرئيسية. سيتم بناء الصفحات المخصصة بالكامل (قوائم الفئات، تفاصيل الإعلانات، ومقارنة العروض) في المرحلة ٣.'
                  : 'The visual structure is fully prepared on the Homepage. Dedicated catalog pages, offer comparisons, and listing creation will be built in Phase 3.'}
              </BodyText>
              <div className="flex justify-center gap-3 pt-4">
                <Button variant="primary" onClick={() => navigateTo('home')}>
                  {language === 'ar' ? 'العودة للصفحة الرئيسية' : 'Return to Homepage'}
                </Button>
                <Button variant="outline" onClick={() => navigateTo('register')}>
                  {t('nav.register')}
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      </Shell>
    );
  }

  // Default: Complete Phase 2 Homepage
  return (
    <Shell activePage={currentPage} onNavigate={navigateTo}>
      <HomePage onNavigate={navigateTo} />
    </Shell>
  );
}
