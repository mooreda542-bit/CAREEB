import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Shell({ children, activePage = 'home', onNavigate, currentUser, onLogout }) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text-main selection:bg-brand-blue/15 selection:text-brand-blue">
      <Navbar activePage={activePage} onNavigate={onNavigate} currentUser={currentUser} onLogout={onLogout} />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
