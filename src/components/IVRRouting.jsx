import React, { useState } from 'react';
import { 
  Plus, 
  Mic2, 
  Play, 
  Settings, 
  Trash2, 
  Edit3, 
  ArrowRight,
  MoreVertical,
  Volume2,
  Cpu,
  CornerDownRight,
  X,
  Save,
  Activity
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const IVRRouting = () => {
  const { ivrSchemes, t } = useCRM();
  const [showModal, setShowModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Real-world logic for "Test Audio"
  const handleTestAudio = (text) => {
    setIsPlaying(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleCreate = () => {
    setShowModal(true);
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('ivr')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Configure automated voice response and digit-press routing logic.</p>
         </div>
         <button 
           onClick={handleCreate}
           className="btn-primary" 
           style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.85rem' }}
         >
            <Mic2 size={18} />
            Create IVR Menu
         </button>
      </div>

      {/* IVR List Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
         {ivrSchemes.map(ivr => (
           <div key={ivr.id} className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                 <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                       <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '4px 10px', borderRadius: '4px', background: 'var(--accent-muted)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>ACTIVE VERSION</span>
                       <h3 style={{ fontSize: '1rem', fontWeight: 'bold' }}>{ivr.name}</h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{ivr.description}</p>
                 </div>
                 <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      onClick={() => handleTestAudio(ivr.greeting)}
                      style={{ 
                        background: isPlaying ? 'var(--accent-muted)' : '#f8fafc', 
                        border: '1px solid var(--border-light)', 
                        borderRadius: '8px', 
                        padding: '10px 16px', 
                        fontSize: '0.8rem', 
                        fontWeight: '700', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        cursor: 'pointer'
                      }}
                    >
                       {isPlaying ? <Activity size={14} className="text-accent" /> : <Play size={14} className="text-accent" />}
                       {isPlaying ? "Generating PBX Audio..." : "Test Greeting Audio"}
                    </button>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                       <MoreVertical size={20} />
                    </button>
                 </div>
              </div>

              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {/* Greeting View */}
                 <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                       <Volume2 size={16} className="text-accent" />
                       <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Text-to-Speech Greeting</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--text-main)', opacity: 0.8, background: '#fff', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>"{ivr.greeting}"</p>
                 </div>

                 {/* Logic Flow */}
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                       <Cpu size={16} className="text-accent" />
                       <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Digit Selection Logic (DTMF)</span>
                    </div>
                    {[
                      { key: 1, label: 'Sales Support', target: 'Queue: Sales Desk' },
                      { key: 2, label: 'Billing/General', target: 'External: +254...' }
                    ].map(opt => (
                       <div key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 20px', background: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
                          <div style={{ width: '28px', height: '28px', background: 'var(--accent)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>{opt.key}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                             <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>{opt.label}</span>
                             <ArrowRight size={14} className="text-muted" />
                             <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{opt.target}</span>
                          </div>
                          <Edit3 size={14} className="text-muted pointer" />
                       </div>
                    ))}
                 </div>
              </div>

              <div style={{ display: 'flex', borderTop: '1px solid var(--border-light)', background: '#f8fafc' }}>
                 <button style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', borderRight: '1px solid var(--border-light)', fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' }}>
                    <Edit3 size={16} /> Edit Routing Diagram
                 </button>
                 <button style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--danger)', cursor: 'pointer' }}>
                    <Trash2 size={16} /> Delete IVR Menu
                 </button>
              </div>
           </div>
         ))}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ width: '500px', padding: '32px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>New IVR Voice Menu</h3>
                  <X size={20} className="pointer text-muted" onClick={() => setShowModal(false)} />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', mb: '8px' }}>MENU NAME</label>
                     <input placeholder="e.g. Welcome Menu" style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }} />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', mb: '8px' }}>TTS GREETING MESSAGE</label>
                     <textarea placeholder="The text you want the voice agent to say..." style={{ width: '100%', padding: '12px', height: '100px', border: '1px solid var(--border-light)', borderRadius: '10px' }} />
                  </div>
                  <button className="btn-primary" style={{ padding: '14px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                     <Save size={18} /> Sync and Activate
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
};

export default IVRRouting;
