import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertTriangle, X, Check, Lock, ShieldAlert, Cpu } from 'lucide-react';

const ConfirmationOverlay = ({ isOpen, type, data, onConfirm, onCancel }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [complete, setComplete] = useState(false);

  const handleConfirm = () => {
    setIsVerifying(true);
    setTimeout(() => {
      onConfirm();
      setComplete(true);
      setTimeout(() => {
        setIsVerifying(false);
        setComplete(false);
        onCancel(); // Close modal
      }, 1500);
    }, 2000); // Simulate blockchain/security verification
  };

  const getTitle = () => {
    switch (type) {
      case 'REFUND': return 'AUTHORIZE_CREDIT_REVERSAL';
      case 'ESCALATE': return 'INITIALIZE_SUPERVISOR_TETHER';
      case 'REPLACE': return 'AUTHORIZE_LOGISTICS_DISPATCH';
      default: return 'SYSTEM_SECURITY_AUTHORIZATION';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 200, backdropFilter: 'blur(12px)' }}
          />

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="glass-panel"
            style={{ 
              position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', 
              width: '420px', zIndex: 201, padding: '32px', textAlign: 'center',
              border: '1px solid var(--tustar-panel-border)', borderRadius: '24px'
            }}
          >
            {!isVerifying && !complete ? (
               <>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255, 107, 0, 0.1)', border: '2px solid var(--tustar-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                     <ShieldAlert size={32} className="text-warning" />
                  </div>
                  
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '12px' }}>{getTitle()}</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--tustar-text-muted)', marginBottom: '32px', lineHeight: '1.5' }}>
                     You are about to execute a high-impact operation for <strong>{data.customerId}</strong>. This action will be logged in the Tustar Secure Audit.
                  </p>

                  <div style={{ display: 'flex', gap: '12px' }}>
                     <button 
                       onClick={onCancel}
                       className="glass-card" 
                       style={{ flex: 1, padding: '14px', border: 'none', background: 'rgba(255,255,255,0.05)', color: 'white', fontWeight: 'bold', fontSize: '0.85rem' }}
                     >
                        TERMINATE
                     </button>
                     <button 
                       onClick={handleConfirm}
                       className="glass-card" 
                       style={{ flex: 1, padding: '14px', border: 'none', background: 'var(--tustar-accent)', color: '#000', fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                     >
                        <Lock size={16} /> CONFIRM
                     </button>
                  </div>
               </>
            ) : isVerifying && !complete ? (
               <div style={{ padding: '40px 0' }}>
                  <div style={{ width: '80px', height: '80px', margin: '0 auto 24px', position: 'relative' }}>
                     <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        style={{ position: 'absolute', inset: 0, border: '4px solid rgba(0, 247, 255, 0.1)', borderTopColor: 'var(--tustar-accent)', borderRadius: '50%' }}
                     />
                     <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Cpu size={32} className="text-accent animate-pulse-cyan" />
                     </div>
                  </div>
                  <h3 className="text-accent text-mono" style={{ fontSize: '1rem', letterSpacing: '0.1em' }}>VERIFYING_CREDENTIALS...</h3>
                  <p style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)', marginTop: '12px' }}>AES-256 HANDSHAKE IN PROGRESS</p>
               </div>
            ) : (
               <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', border: '2px solid var(--tustar-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                     <Check size={32} style={{ color: 'var(--tustar-success)' }} />
                  </div>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>TRANSACTION_SUCCESS</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--tustar-text-muted)' }}>Security log updated. Flow returned to terminal.</p>
               </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmationOverlay;
