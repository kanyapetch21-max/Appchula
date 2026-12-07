import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ScenarioBanner } from './components/ScenarioBanner';

// Pages
import { HomeDashboard } from './pages/HomeDashboard';
import { ProductRegistration } from './pages/ProductRegistration';
import { BatchTracking } from './pages/BatchTracking';
import { EvidenceVerificationCenter } from './pages/EvidenceVerificationCenter';
import { DigitalProductPassport } from './pages/DigitalProductPassport';
import { ContinuousVerification } from './pages/ContinuousVerification';
import { TransparencyHistory } from './pages/TransparencyHistory';
import { LegalCompliance } from './pages/LegalCompliance';
import { AlertsNotifications } from './pages/AlertsNotifications';
import { UserManagement } from './pages/UserManagement';

const MainLayout: React.FC = () => {
  const { activePage, currentUser, selectedBatchId, setSelectedBatchId, setActivePage, batches } = useApp();

  // Handle URL query parameters if scanned via QR
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const batchRef = params.get('batch') || params.get('ref');
      if (batchRef) {
        const found = batches.find(b => b.batchNumber === batchRef || b.id === batchRef);
        if (found) {
          setSelectedBatchId(found.id);
          setActivePage('passport');
        }
      }
    }
  }, [batches, setSelectedBatchId, setActivePage]);

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return <HomeDashboard />;
      case 'products':
        return <ProductRegistration />;
      case 'batches':
        return <BatchTracking />;
      case 'evidence':
        return <EvidenceVerificationCenter />;
      case 'passport':
        return <DigitalProductPassport />;
      case 'continuous':
        return <ContinuousVerification />;
      case 'transparency':
        return <TransparencyHistory />;
      case 'compliance':
        return <LegalCompliance />;
      case 'notifications':
        return <AlertsNotifications />;
      case 'account':
        return <UserManagement />;
      default:
        return <HomeDashboard />;
    }
  };

  const isConsumer = currentUser.role === 'consumer';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Scenario Banner for instant interactive testing of 4 core scenarios */}
      <ScenarioBanner />

      {/* Main Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Sidebar navigation */}
        <Sidebar />

        {/* Dynamic Page Content */}
        <main key={`${activePage}-${currentUser.role}-${selectedBatchId}`} className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(100vh-4rem-3.5rem)]">
          {renderActivePage()}
        </main>
      </div>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

