import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Softphone from './components/Softphone';
import CallHistory from './components/CallHistory';
import QueueManagement from './components/QueueManagement';
import IVRRouting from './components/IVRRouting';
import Contacts from './components/Contacts';
import Team from './components/Team';
import Reports from './components/Reports';
import Recordings from './components/Recordings';
import Settings from './components/Settings';
import DashboardOverview from './components/DashboardOverview';
import MissedCalls from './components/MissedCalls';
import Profile from './components/Profile';
import IncomingCallModal from './components/IncomingCallModal';
import { CRMProvider, useCRM } from './context/crmContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('phone');
  const { incomingCall, acceptIncomingCall, declineIncomingCall } = useCRM();

  const renderContent = () => {
    switch (activeTab) {
      case 'phone':
        return <Softphone />;
      case 'history':
        return <CallHistory />;
      case 'queues':
        return <QueueManagement />;
      case 'ivr':
        return <IVRRouting />;
      case 'contacts':
        return <Contacts />;
      case 'team':
        return <Team />;
      case 'reports':
        return <Reports />;
      case 'recordings':
        return <Recordings />;
      case 'dashboard':
        return <DashboardOverview />;
      case 'missed':
        return <MissedCalls />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile />;
      default:
        return (
          <div style={{ 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            flexDirection: 'column',
            gap: '20px',
            color: 'var(--text-muted)'
          }}>
            <p style={{ fontWeight: '500' }}>Module {activeTab.toUpperCase()} Injected</p>
          </div>
        );
    }
  };

  return (
    <div className="app-container">
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-main)' }}>
          {renderContent()}
        </main>
      </div>

      <IncomingCallModal 
        caller={incomingCall}
        onAccept={acceptIncomingCall}
        onDecline={declineIncomingCall}
      />
    </div>
  );
}

function App() {
  return (
    <CRMProvider>
      <AppContent />
    </CRMProvider>
  );
}

export default App;
