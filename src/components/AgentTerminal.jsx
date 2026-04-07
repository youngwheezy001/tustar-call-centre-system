import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, MessageSquare, User, Clock, AlertCircle, TrendingUp, Sparkles, Send, Mic, Paperclip, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCRM } from '../context/crmContext';
import { useAiSynapse } from '../hooks/useAiSynapse';
import ConfirmationOverlay from './ConfirmationOverlay';

const AgentTerminal = () => {
  const { activeCustomer, updateCustomerSentiment, confirmAction, messageStream, sendMessage } = useCRM();
  const { sentiment, suggestions } = useAiSynapse(activeCustomer?.id, messageStream);
  const [activeAction, setActiveAction] = useState(null); // { type, data }
  const [inputText, setInputText] = useState('');

  // Sync sentiment to CRM context
  useEffect(() => {
    if (activeCustomer) {
      updateCustomerSentiment(activeCustomer.id, sentiment);
    }
  }, [sentiment]);

  const handleActionRequest = (type) => {
    setActiveAction({ type, data: { customerId: activeCustomer?.id } });
  };

  const onConfirmAction = () => {
    confirmAction(activeCustomer.id, activeAction.type, { timestamp: new Date() });
    sendMessage('AGENT', `[AUTHORIZATION_CONFIRMED] Your request for ${activeAction.type} has been processed successfully.`);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage('AGENT', inputText);
    setInputText('');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', height: '100%', padding: '12px' }}>
      
      {/* Action Overlay */}
      <ConfirmationOverlay 
        isOpen={!!activeAction}
        type={activeAction?.type}
        data={activeAction?.data || {}}
        onConfirm={onConfirmAction}
        onCancel={() => setActiveAction(null)}
      />

      {/* Main interaction Area */}
      <div className="glass-panel" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', overflow: 'hidden', padding: '1px' }}>
        {/* Interaction Header */}
        <div style={{ 
          padding: '16px 24px', 
          borderBottom: '1px solid var(--tustar-panel-border)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          background: 'rgba(255, 255, 255, 0.02)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--tustar-accent-muted)', border: '1px solid var(--tustar-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={24} className="text-accent" />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: '600' }} className="text-mono">{activeCustomer?.id} | {activeCustomer?.name}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--tustar-text-muted)' }}>Location: {activeCustomer?.location}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div className="badge badge-cyan" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--tustar-accent)' }}></div>
              {activeCustomer?.tier}
            </div>
          </div>
        </div>

        {/* Live Transcript / AI Feed */}
        <div style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <p style={{ fontSize: '0.65rem', color: 'var(--tustar-accent)', fontWeight: 'bold', marginBottom: '4px' }} className="text-mono">AI_SYNAPSE_TRANSCRIPT_V4</p>
             
             {messageStream.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id} 
                  style={{ 
                    padding: '12px 16px', 
                    background: msg.sender === 'AGENT' ? 'rgba(255,255,255,0.02)' : 'rgba(0, 247, 255, 0.03)',
                    borderLeft: msg.sender === 'AGENT' ? '2px solid #444' : '2px solid var(--tustar-accent)',
                    borderRadius: '4px'
                  }}
                >
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: msg.sender === 'AGENT' ? 'var(--tustar-text-muted)' : 'var(--tustar-accent)' }}>
                        {msg.sender === 'AGENT' ? 'SELF_AGENT' : 'REMOTE_CUSTOMER'}
                      </span>
                      <span className="text-mono" style={{ fontSize: '0.6rem', color: '#444' }}>{msg.time}</span>
                   </div>
                   <p style={{ fontSize: '0.85rem' }}>{msg.text}</p>
                </motion.div>
             ))}
        </div>

        {/* Input Area */}
        <div style={{ padding: '16px 24px', background: 'rgba(255, 255, 255, 0.01)', borderTop: '1px solid var(--tustar-panel-border)' }}>
          <div className="glass-panel" style={{ padding: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button style={{ border: 'none', background: 'transparent', color: 'var(--tustar-text-muted)', padding: '8px' }}><Paperclip size={20} /></button>
            <input 
              placeholder="Direct inject response to stream..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--tustar-text)', padding: '8px', fontSize: '0.9rem', outline: 'none' }}
            />
            <button style={{ border: 'none', background: 'transparent', color: 'var(--tustar-text-muted)', padding: '8px' }}><Mic size={20} /></button>
            <button 
              onClick={handleSend}
              className="glass-card" 
              style={{ padding: '8px 16px', border: 'none', background: 'var(--tustar-accent)', color: '#000', borderRadius: '6px', fontWeight: 'bold', display: 'flex', gap: '8px', alignItems: 'center' }}
            >
              <Send size={18} />
              INJECT
            </button>
          </div>
        </div>
      </div>

      {/* AI Intelligence Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Sparkles size={18} className="text-accent animate-pulse-cyan" />
            <h4 style={{ fontSize: '0.8rem', fontWeight: '600', letterSpacing: '0.05em' }}>AI_SYNAPSE_ADVISOR</h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {suggestions.map((suggestion, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '16px', 
                  fontSize: '0.8rem',
                  borderLeft: suggestion.type === 'action' ? '3px solid var(--tustar-warning)' : '3px solid var(--tustar-accent)',
                  position: 'relative'
                }}
              >
                <div style={{ color: 'var(--tustar-text-muted)', fontSize: '0.65rem', marginBottom: '4px' }}>
                  {suggestion.type === 'action' ? 'CRITICAL_ACTION' : 'DATA_INPUT'}
                </div>
                <div style={{ fontWeight: '600', marginBottom: '10px' }}>{suggestion.text}</div>
                
                {suggestion.type === 'action' && (
                  <button 
                    onClick={() => handleActionRequest(suggestion.actionId.toUpperCase())}
                    style={{ 
                      width: '100%', 
                      padding: '8px', 
                      background: 'var(--tustar-warning)', 
                      border: 'none', 
                      borderRadius: '4px', 
                      color: '#000', 
                      fontWeight: 'bold', 
                      fontSize: '0.7rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    EXECUTE <ArrowUpRight size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', flex: 1 }}>
          <h4 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '16px', color: 'var(--tustar-text-muted)' }}>LIVE_SENTIMENT_PULSE</h4>
          
          <div style={{ position: 'relative', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="120" height="120" viewBox="0 0 120 120">
               <circle cx="60" cy="60" r="50" fill="none" stroke="var(--tustar-panel-border)" strokeWidth="8" />
               <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke={sentiment < 40 ? 'var(--tustar-danger)' : sentiment < 70 ? 'var(--tustar-warning)' : 'var(--tustar-accent)'} 
                  strokeWidth="8" 
                  strokeDasharray={`${sentiment * 3.14}, 314`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  style={{ transition: 'all 1s ease-out' }}
               />
            </svg>
            <div style={{ position: 'absolute', textAlign: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }} className="text-mono">{sentiment}%</span>
              <p style={{ fontSize: '0.6rem', color: sentiment < 40 ? 'var(--tustar-danger)' : 'var(--tustar-text-muted)' }}>
                {sentiment < 40 ? 'CRITICAL' : 'STABLE'}
              </p>
            </div>
          </div>

          <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
              <span style={{ color: 'var(--tustar-text-muted)' }}>Tustar Security:</span>
              <span className="text-mono text-accent">ENCRYPTED</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
              <span style={{ color: 'var(--tustar-text-muted)' }}>Confidence:</span>
              <span className="text-mono">94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentTerminal;
