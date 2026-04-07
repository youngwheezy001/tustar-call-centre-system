import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, ShieldCheck, X, MessageSquare, ChevronLeft, Paperclip, MoreVertical, Smartphone } from 'lucide-react';
import { useCRM } from '../context/crmContext';

const CustomerPortal = ({ isOpen, onClose }) => {
  const { activeCustomer, messageStream, sendMessage } = useCRM();
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messageStream]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage('CUST', inputText);
    setInputText('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 300, backdropFilter: 'blur(10px)' }}
          />

          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 100 }}
            style={{ 
              position: 'fixed', top: '10%', right: '5%', width: '380px', height: '80vh', 
              zIndex: 301, background: '#0a0a0a', border: '8px solid #1a1a1a', 
              borderRadius: '32px', boxShadow: '0 50px 100px rgba(0,0,0,0.8)',
              display: 'flex', flexDirection: 'column', overflow: 'hidden'
            }}
          >
            {/* Status Bar */}
            <div style={{ height: '30px', background: '#1a1a1a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
               <div style={{ width: '60px', height: '18px', background: '#000', borderRadius: '10px' }}></div>
            </div>

            {/* Header */}
            <header style={{ padding: '20px', borderBottom: '1px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--tustar-accent-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <img src="/logo-alt.jpg" width="24" style={{ filter: 'sepia(1) saturate(5) hue-rotate(140deg)' }} />
                  </div>
                  <div>
                     <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', margin:0 }}>Tustar Support</h3>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius:'50%', background: 'var(--tustar-success)' }}></div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--tustar-text-muted)' }}>Secure Link Active</span>
                     </div>
                  </div>
               </div>
               <button onClick={onClose} style={{ background:'transparent', border:'none', color:'#444' }}><X size={20}/></button>
            </header>

            {/* Case Preview Overlay (Top) */}
            <div style={{ padding: '12px 20px', background: 'rgba(0, 247, 255, 0.05)', borderBottom: '1px solid rgba(0, 247, 255, 0.1)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: 'var(--tustar-accent)' }}>CASE: {activeCustomer?.activeCase?.id || 'RESOLVED'}</span>
                  <ShieldCheck size={14} className="text-accent" />
               </div>
               <p style={{ fontSize: '0.75rem', marginTop: '4px' }}>{activeCustomer?.activeCase?.title || 'All issues resolved.'}</p>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
               {messageStream.map((msg, i) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ 
                       alignSelf: msg.sender === 'CUST' ? 'flex-end' : 'flex-start',
                       maxWidth: '85%'
                    }}
                  >
                     <div style={{ 
                        padding: '12px 16px', 
                        borderRadius: '16px', 
                        fontSize: '0.85rem',
                        background: msg.sender === 'CUST' ? 'var(--tustar-accent)' : '#1a1a1a',
                        color: msg.sender === 'CUST' ? '#000' : '#fff',
                        borderBottomRightRadius: msg.sender === 'CUST' ? '4px' : '16px',
                        borderBottomLeftRadius: msg.sender === 'AGENT' ? '4px' : '16px',
                        boxShadow: msg.sender === 'CUST' ? '0 4px 15px rgba(0, 247, 255, 0.2)' : 'none'
                     }}>
                        {msg.text}
                     </div>
                     <span style={{ fontSize: '0.6rem', color: '#444', marginTop: '4px', display:'block', textAlign: msg.sender === 'CUST' ? 'right' : 'left' }}>
                        {msg.time} {msg.sender === 'AGENT' ? '• Tustar Agent' : ''}
                     </span>
                  </motion.div>
               ))}
            </div>

            {/* Input Bar */}
            <footer style={{ padding: '20px', borderTop: '1px solid #222', background: '#0a0a0a' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#141414', padding: '8px 16px', borderRadius: '24px', border: '1px solid #222' }}>
                  <Paperclip size={18} style={{ color: '#444' }} />
                  <input 
                    placeholder="Describe your issue..." 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    style={{ flex: 1, background: 'transparent', border: 'none', color: '#fff', fontSize: '0.85rem', outline:'none' }}
                  />
                  <button 
                    onClick={handleSend}
                    style={{ background: 'transparent', border: 'none', color: inputText ? 'var(--tustar-accent)' : '#222', transition: '0.3s' }}
                  >
                     <Send size={20} />
                  </button>
               </div>
            </footer>
          </motion.div>
          
          {/* Subtle phone shadow/glow effect */}
          <div style={{ 
              position: 'fixed', top: '10%', right: '5%', width: '380px', height: '80vh', 
              zIndex: 300, boxShadow: '0 0 50px rgba(0, 247, 255, 0.05)', pointerEvents: 'none',
              borderRadius: '32px'
          }} />
        </>
      )}
    </AnimatePresence>
  );
};

export default CustomerPortal;
