import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShieldAlert, CheckCircle2, Info, X, Trash2, History } from 'lucide-react';
import { useCRM } from '../context/crmContext';

const NotificationPanel = ({ isOpen, onClose }) => {
  const { notifications, clearNotifications } = useCRM();
  const [activeTab, setActiveTab] = useState('LIVE'); // LIVE or AUDIT

  const getIcon = (type) => {
    switch (type) {
      case 'WARNING': return <ShieldAlert size={18} className="text-warning" />;
      case 'SUCCESS': return <CheckCircle2 size={18} style={{ color: 'var(--tustar-success)' }} />;
      default: return <Info size={18} className="text-accent" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100, backdropFilter: 'blur(4px)' }}
          />

          {/* Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass-panel"
            style={{ 
              position: 'fixed', 
              top: 12, 
              right: 12, 
              bottom: 12, 
              width: '380px', 
              zIndex: 101, 
              display: 'flex', 
              flexDirection: 'column',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
              border: '1px solid var(--tustar-panel-border)',
              borderRadius: '16px'
            }}
          >
            <header style={{ padding: '24px', borderBottom: '1px solid var(--tustar-panel-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Bell size={20} className="text-accent" />
                  <h2 style={{ fontSize: '1rem', fontWeight: 'bold' }}>SYSTEM_ALERTS</h2>
               </div>
               <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--tustar-text-muted)', cursor: 'pointer' }}>
                  <X size={20} />
               </button>
            </header>

            <div style={{ padding: '0 24px', display: 'flex', gap: '20px', background: 'rgba(255,255,255,0.02)' }}>
               {['LIVE', 'AUDIT'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{ 
                      padding: '12px 0', 
                      fontSize: '0.75rem', 
                      fontWeight: 'bold', 
                      background: 'transparent', 
                      border: 'none', 
                      borderBottom: activeTab === tab ? '2px solid var(--tustar-accent)' : '2px solid transparent',
                      color: activeTab === tab ? 'white' : 'var(--tustar-text-muted)',
                      cursor: 'pointer'
                    }}
                  >
                     {tab}
                  </button>
               ))}
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
               {notifications.length === 0 ? (
                  <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--tustar-text-muted)' }}>
                     <p>Queue Empty.</p>
                  </div>
               ) : (
                  notifications
                    .filter(n => activeTab === 'AUDIT' ? n.read : !n.read)
                    .map((n, i) => (
                    <motion.div 
                      key={n.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="glass-card" 
                      style={{ padding: '16px', display: 'flex', gap: '16px', borderLeft: `3px solid ${n.type === 'WARNING' ? 'var(--tustar-warning)' : n.type === 'SUCCESS' ? 'var(--tustar-success)' : 'var(--tustar-accent)'}` }}
                    >
                       <div style={{ marginTop: '2px' }}>{getIcon(n.type)}</div>
                       <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                             <span style={{ fontSize: '0.65rem', color: 'var(--tustar-text-muted)', fontWeight: 'bold' }}>{n.type}</span>
                             <span className="text-mono" style={{ fontSize: '0.6rem' }}>{n.time}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>{n.message}</p>
                       </div>
                    </motion.div>
                  ))
               )}
            </div>

            {activeTab === 'LIVE' && notifications.some(n => !n.read) && (
               <footer style={{ padding: '16px 24px', borderTop: '1px solid var(--tustar-panel-border)' }}>
                  <button 
                    onClick={clearNotifications}
                    className="glass-card" 
                    style={{ 
                       width: '100%', 
                       padding: '10px', 
                       border: 'none', 
                       background: 'var(--tustar-accent-muted)', 
                       color: 'var(--tustar-accent)', 
                       fontWeight: 'bold', 
                       fontSize: '0.75rem',
                       display: 'flex',
                       justifyContent: 'center',
                       alignItems: 'center',
                       gap: '10px'
                    }}
                  >
                     <History size={16} /> ARCHIVE ALL TO AUDIT
                  </button>
               </footer>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationPanel;
