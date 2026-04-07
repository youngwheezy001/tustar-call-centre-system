import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Shield, Cpu, Volume2, Monitor, Save, Terminal } from 'lucide-react';
import { useCRM } from '../context/crmContext';

const SettingsTerminal = ({ isOpen, onClose }) => {
  const { settings, setSettings } = useCRM();

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelect = (key, val) => {
    setSettings(prev => ({ ...prev, [key]: val }));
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
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 110, backdropFilter: 'blur(8px)' }}
          />

          {/* Modal */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="glass-panel"
            style={{ 
              position: 'fixed', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)', 
              width: '560px', 
              zIndex: 111, 
              padding: '0',
              overflow: 'hidden',
              borderRadius: '20px',
              border: '1px solid var(--tustar-panel-border)'
            }}
          >
            <header style={{ padding: '24px 32px', borderBottom: '1px solid var(--tustar-panel-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <Terminal size={24} className="text-accent" />
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>CORE_SETTINGS_TERMINAL</h2>
               </div>
               <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--tustar-text-muted)', cursor: 'pointer' }}>
                  <X size={24} />
               </button>
            </header>

            <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px', maxHeight: '70vh', overflowY: 'auto' }}>
               
               {/* UI Customization */}
               <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                     <Monitor size={18} className="text-accent" />
                     <h3 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--tustar-text-muted)' }}>INTERFACE_ENGINE</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                     {['INDUSTRIAL_NEON', 'STEALTH_DARK'].map(theme => (
                        <button 
                          key={theme}
                          onClick={() => handleSelect('theme', theme.toLowerCase())}
                          style={{ 
                             padding: '16px', 
                             borderRadius: '8px', 
                             border: '1px solid var(--tustar-panel-border)', 
                             background: settings.theme === theme.toLowerCase() ? 'var(--tustar-accent-muted)' : 'rgba(255,255,255,0.02)',
                             color: settings.theme === theme.toLowerCase() ? 'var(--tustar-accent)' : 'white',
                             fontSize: '0.75rem',
                             fontWeight: 'bold',
                             textAlign: 'left'
                          }}
                        >
                           {theme}
                        </button>
                     ))}
                  </div>
               </section>

               {/* AI Neural Settings */}
               <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                     <Cpu size={18} className="text-accent" />
                     <h3 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--tustar-text-muted)' }}>NEURAL_ORCHESTRATION</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     {['MANUAL_OVERRIDE', 'COPILOT_ASSIST', 'AUTOPILOT_CONTAINMENT'].map(level => (
                        <div 
                          key={level} 
                          onClick={() => handleSelect('aiLevel', level.toLowerCase())}
                          className="glass-card" 
                          style={{ 
                             padding: '16px', 
                             display: 'flex', 
                             justifyContent: 'space-between', 
                             alignItems: 'center', 
                             cursor: 'pointer',
                             border: settings.aiLevel === level.toLowerCase() ? '1px solid var(--tustar-accent)' : '1px solid transparent'
                          }}
                        >
                           <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{level}</span>
                           <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--tustar-panel-border)', background: settings.aiLevel === level.toLowerCase() ? 'var(--tustar-accent)' : 'transparent' }}></div>
                        </div>
                     ))}
                  </div>
               </section>

               {/* Security & System */}
               <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                     <Shield size={18} className="text-accent" />
                     <h3 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--tustar-text-muted)' }}>SECURITY_POLYGON</h3>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                     <div>
                        <p style={{ fontSize: '0.85rem', fontWeight: '500' }}>ENCRYPTED_SIGNAL_LOCK</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>Force AES-256 on all upstream vocals.</p>
                     </div>
                     <button 
                       onClick={() => handleToggle('soundEnabled')}
                       style={{ width: '48px', height: '24px', borderRadius: '12px', background: settings.soundEnabled ? 'var(--tustar-accent)' : 'rgba(255,255,255,0.1)', border: 'none', position: 'relative', transition: '0.3s' }}
                     >
                        <div style={{ position: 'absolute', top: 2, left: settings.soundEnabled ? 26 : 2, width: '20px', height: '20px', background: 'white', borderRadius: '50%', transition: '0.3s' }}></div>
                     </button>
                  </div>
               </section>

            </div>

            <footer style={{ padding: '24px 32px', borderTop: '1px solid var(--tustar-panel-border)', background: 'rgba(255,255,255,0.01)', display: 'flex', justifyContent: 'flex-end' }}>
               <button 
                 onClick={onClose}
                 className="glass-card" 
                 style={{ padding: '12px 32px', background: 'var(--tustar-accent)', color: '#000', border: 'none', fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '12px' }}
               >
                  <Save size={18} /> COMMIT_CHANGES
               </button>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SettingsTerminal;
