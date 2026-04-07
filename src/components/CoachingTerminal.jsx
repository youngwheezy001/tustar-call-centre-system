import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, FastForward, Rewind, CheckCircle, XCircle, MessageSquare, Star, ArrowLeft } from 'lucide-react';

const CoachingTerminal = ({ onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState('02:42');
  const [scores, setScores] = useState({
    empathy: 4,
    compliance: 5,
    resolution: 3
  });

  const session = {
    agent: 'AGENT_SARAH',
    customer: 'CUSTOMER_#119',
    reason: 'Sentiment Drop Flag',
    transcript: [
       { time: '01:12', speaker: 'CUST', text: "I've been waiting for 20 minutes and my drone is still grounded." },
       { time: '01:18', speaker: 'AGENT', text: "I understand your frustration. Let me check the flight permissions." },
       { time: '02:30', speaker: 'CUST', text: "This is unacceptable. I need this package now." },
       { time: '02:42', speaker: 'AGENT', text: "I am doing my best. The system is recalibrating." },
    ]
  };

  const handleScoreChange = (category, val) => {
    setScores(prev => ({ ...prev, [category]: val }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px', gap: '20px' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '10px' }}>
         <button 
           onClick={onBack}
           className="glass-card" 
           style={{ padding: '8px', border: 'none', background: 'transparent', color: 'var(--tustar-text-muted)' }}
         >
            <ArrowLeft size={20} />
         </button>
         <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>COACHING_TERMINAL_V1</h2>
            <p style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>SESSION_ID: QS-992-DELTA</p>
         </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px', flex: 1, overflow: 'hidden' }}>
         {/* Audio Player & Transcript */}
         <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', padding: '24px' }}>
            <div className="glass-card" style={{ padding: '20px', background: 'rgba(0,0,0,0.3)', marginBottom: '24px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '24px', justifyContent: 'center' }}>
                  <button style={{ border: 'none', background: 'transparent', color: '#fff' }}><Rewind size={24} /></button>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--tustar-accent)', border: 'none', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                     {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" style={{ marginLeft: '4px' }} />}
                  </button>
                  <button style={{ border: 'none', background: 'transparent', color: '#fff' }}><FastForward size={24} /></button>
               </div>
               <div style={{ marginTop: '24px' }}>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', position: 'relative' }}>
                     <div style={{ width: '65%', height: '100%', background: 'var(--tustar-accent)', borderRadius: '2px' }}></div>
                     <div style={{ position: 'absolute', top: '-6px', left: '65%', width: '16px', height: '16px', background: 'var(--tustar-accent)', borderRadius: '50%', boxShadow: '0 0 10px var(--tustar-accent)' }}></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }} className="text-mono">
                     <span>{currentTime}</span>
                     <span>04:12</span>
                  </div>
               </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
               {session.transcript.map((line, i) => (
                  <div key={i} style={{ opacity: line.time > currentTime ? 0.4 : 1, transition: '0.3s' }}>
                     <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
                        <span className="text-mono" style={{ fontSize: '0.65rem', color: 'var(--tustar-accent)' }}>[{line.time}]</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>{line.speaker}:</span>
                     </div>
                     <p style={{ fontSize: '0.85rem', color: 'var(--tustar-text)', borderLeft: '2px solid rgba(255,255,255,0.05)', paddingLeft: '12px' }}>{line.text}</p>
                  </div>
               ))}
            </div>
         </div>

         {/* Scorecard */}
         <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', borderBottom: '1px solid var(--tustar-panel-border)', paddingBottom: '12px' }}>SESSION_SCORECARD</h3>
            
            {['empathy', 'compliance', 'resolution'].map((cat) => (
               <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                     <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--tustar-text-muted)' }}>{cat}</span>
                     <span className="text-accent text-mono" style={{ fontSize: '0.8rem' }}>{scores[cat]}/5</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                     {[1, 2, 3, 4, 5].map(v => (
                        <button 
                          key={v}
                          onClick={() => handleScoreChange(cat, v)}
                          style={{ 
                             flex: 1, height: '8px', borderRadius: '4px', border: 'none', 
                             background: v <= scores[cat] ? 'var(--tustar-accent)' : 'rgba(255,255,255,0.05)',
                             cursor: 'pointer'
                          }} 
                        />
                     ))}
                  </div>
               </div>
            ))}

            <div style={{ marginTop: 'auto' }}>
               <h4 style={{ fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '12px' }}>SUPERVISOR_NOTES</h4>
               <textarea 
                 placeholder="Enter feedback snippets..."
                 style={{ width: '100%', height: '100px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--tustar-panel-border)', borderRadius: '8px', color: '#fff', padding: '12px', fontSize: '0.8rem', outline: 'none' }}
               />
               <button className="glass-card" style={{ width: '100%', padding: '12px', marginTop: '16px', border: 'none', background: 'var(--tustar-accent)', color: '#000', fontWeight: 'bold', fontSize: '0.8rem' }}>
                  SUBMIT_QA_PACK
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CoachingTerminal;
