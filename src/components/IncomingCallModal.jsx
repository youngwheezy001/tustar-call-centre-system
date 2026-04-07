import React from 'react';
import { Phone, X, User, ShieldCheck, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IncomingCallModal = ({ caller, onAccept, onDecline }) => {
  if (!caller) return null;

  return (
    <AnimatePresence>
      <div style={{ 
        position: 'fixed', 
        top: '24px', 
        right: '24px', 
        zIndex: 1000, 
        width: '360px' 
      }}>
        <motion.div 
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="glass-panel"
          style={{ 
            padding: '24px', 
            border: '2px solid var(--accent)', 
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            background: '#fff'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
             <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div className="animate-pulse-green" style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                   <Phone size={28} fill="currentColor" />
                </div>
                <div>
                   <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: '4px' }}>INCOMING_CALL</p>
                   <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin:0 }} className="text-mono">{caller.number}</h3>
                </div>
             </div>
             <button onClick={onDecline} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)' }}><X size={20} /></button>
          </div>

          <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                <User size={14} className="text-muted" />
                <span style={{ fontWeight: '600' }}>{caller.name || 'Unknown Contact'}</span>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={14} className="text-accent" />
                <span>Verified CID: {caller.location || 'Nairobi, Kenya'}</span>
             </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
             <button 
               onClick={onDecline}
               style={{ flex: 1, padding: '12px', borderRadius: '10px', background: '#f1f5f9', border: 'none', color: 'var(--danger)', fontWeight: 'bold', fontSize: '0.85rem' }}
             >
                DECLINE
             </button>
             <button 
               onClick={onAccept}
               className="btn-primary"
               style={{ flex: 2, padding: '12px', borderRadius: '10px', fontWeight: 'bold', fontSize: '0.85rem' }}
             >
                ACCEPT
             </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default IncomingCallModal;
