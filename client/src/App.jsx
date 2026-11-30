import React, { useState, useEffect } from 'react';
import { useDirection } from './context/DirectionContext';
import { Shell } from './components/layout/Shell';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';

// Phase 3: Services Marketplace Pages
import { ServicesDirectoryPage } from './pages/services/ServicesDirectoryPage';
import { CreateServiceRequestPage } from './pages/services/CreateServiceRequestPage';
import { ServiceOffersComparisonPage } from './pages/services/ServiceOffersComparisonPage';

// Phase 3: Second-Hand Marketplace Pages
import { MarketplaceCatalogPage } from './pages/marketplace/MarketplaceCatalogPage';
import { ProductDetailsPage } from './pages/marketplace/ProductDetailsPage';
import { PublishListingPage } from './pages/marketplace/PublishListingPage';

// Phase 4.1: Dashboard Pages
import { CustomerDashboardPage } from './pages/dashboards/customer/CustomerDashboardPage';
import { ProfessionalDashboardPage } from './pages/dashboards/professional/ProfessionalDashboardPage';
import { AdminDashboardPage } from './pages/dashboards/admin/AdminDashboardPage';

import { MOCK_LISTINGS, getAuthUser, clearAuthUser } from './data/mockData';

export default function App() {
  const { language, t, isRTL } = useDirection();

  // Active Demo User Session (Phase 5.1)
  const [currentUser, setCurrentUser] = useState(() => getAuthUser());

  useEffect(() => {
    const handleAuthChange = () => {
      setCurrentUser(getAuthUser());
    };
    window.addEventListener('qareeb_auth_changed', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);
    return () => {
      window.removeEventListener('qareeb_auth_changed', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    clearAuthUser();
    setCurrentUser(null);
    navigateTo('home');
  };

  // Navigation router state
  const [currentPage, setCurrentPage] = useState('home');
  const [targetCategory, setTargetCategory] = useState('plumbing');
  const [targetRequestId, setTargetRequestId] = useState('req-101');
  const [selectedProduct, setSelectedProduct] = useState(MOCK_LISTINGS[0]);

  const navigateTo = (page, params = {}) => {
    if (params.category) setTargetCategory(params.category);
    if (params.requestId) setTargetRequestId(params.requestId);
    if (params.product) setSelectedProduct(params.product);

    if (page === 'how-it-works') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById('how-it-works');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    // Role-aware generic dashboard routing
    if (page === 'dashboard') {
      const activeUser = currentUser || getAuthUser();
      if (activeUser?.role === 'professional') {
        setCurrentPage('dashboard-pro');
      } else if (activeUser?.role === 'admin') {
        setCurrentPage('dashboard-admin');
      } else {
        setCurrentPage('dashboard-customer');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Authentication View (Split-Screen)
  if (currentPage === 'login' || currentPage === 'register') {
    return (
      <AuthPage
        initialMode={currentPage === 'register' ? 'register' : 'login'}
        onNavigate={navigateTo}
      />
    );
  }

  // 2. Dashboards (Phase 4.1 & 5.1)
  if (currentPage === 'dashboard-customer') {
    return (
      <CustomerDashboardPage
        onNavigate={navigateTo}
        onSwitchRole={(role) => navigateTo(`dashboard-${role === 'customer' ? 'customer' : role === 'professional' ? 'pro' : 'admin'}`)}
      />
    );
  }

  if (currentPage === 'dashboard-pro') {
    return (
      <ProfessionalDashboardPage
        onNavigate={navigateTo}
        onSwitchRole={(role) => navigateTo(`dashboard-${role === 'customer' ? 'customer' : role === 'professional' ? 'pro' : 'admin'}`)}
      />
    );
  }

  if (currentPage === 'dashboard-admin') {
    return (
      <AdminDashboardPage
        onNavigate={navigateTo}
        onSwitchRole={(role) => navigateTo(`dashboard-${role === 'customer' ? 'customer' : role === 'professional' ? 'pro' : 'admin'}`)}
      />
    );
  }

  // 3. Services Marketplace Routes
  if (currentPage === 'services') {
    return (
      <Shell activePage="services" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <ServicesDirectoryPage
          initialCategory={targetCategory}
          onNavigate={navigateTo}
          onRequestService={(category) => navigateTo('services-create', { category })}
        />
      </Shell>
    );
  }

  if (currentPage === 'services-create') {
    return (
      <Shell activePage="services" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <CreateServiceRequestPage
          initialCategory={targetCategory}
          onNavigate={navigateTo}
          onViewOffers={(requestId) => navigateTo('services-offers', { requestId })}
        />
      </Shell>
    );
  }

  if (currentPage === 'services-offers') {
    return (
      <Shell activePage="services" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <ServiceOffersComparisonPage
          requestId={targetRequestId}
          onNavigate={navigateTo}
        />
      </Shell>
    );
  }

  // 4. Second-Hand Marketplace Routes
  if (currentPage === 'marketplace') {
    return (
      <Shell activePage="marketplace" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <MarketplaceCatalogPage
          onNavigate={navigateTo}
          onSelectProduct={(product) => navigateTo('marketplace-product', { product })}
          onPublishListing={() => navigateTo('marketplace-publish')}
        />
      </Shell>
    );
  }

  if (currentPage === 'marketplace-product') {
    return (
      <Shell activePage="marketplace" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <ProductDetailsPage
          product={selectedProduct}
          onNavigate={navigateTo}
          onSelectProduct={(product) => navigateTo('marketplace-product', { product })}
        />
      </Shell>
    );
  }

  if (currentPage === 'marketplace-publish') {
    return (
      <Shell activePage="marketplace" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
        <PublishListingPage
          onNavigate={navigateTo}
          onListingCreated={(newListing) => navigateTo('marketplace-product', { product: newListing })}
        />
      </Shell>
    );
  }

  // Default: Homepage
  return (
    <Shell activePage="home" onNavigate={navigateTo} currentUser={currentUser} onLogout={handleLogout}>
      <HomePage onNavigate={navigateTo} />
    </Shell>
  );
}
