import React, { useState } from 'react';
import { 
  Play, 
  Download, 
  Trash2, 
  MoreVertical, 
  Clock, 
  Calendar,
  Search,
  Filter,
  Mic2,
  ChevronDown,
  Activity,
  ShieldCheck,
  Disc
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Recordings = () => {
  const { callHistory, t } = useCRM();
  const [showQueueFilter, setShowQueueFilter] = useState(false);
  const [selectedQueue, setSelectedQueue] = useState('All Archive Queues');

  // Filter only calls that have a recording URL
  const recordings = callHistory.filter(call => call.recording_url);

  const handlePlay = (url) => {
    window.open(url, '_blank');
  };

  const handleStorageSettings = () => {
    alert("Navigating to System > Recording Settings...");
    // Future: Use onTabChange('settings') if props were passed
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header & Filter Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('recordings')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Securely access and replay archived voice sessions and voicemails.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
            <button 
              onClick={() => setShowQueueFilter(!showQueueFilter)}
              style={{ padding: '10px 16px', background: '#fff', border: '1px solid var(--border-light)', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '700' }}
            >
               <Filter size={18} className="text-accent" />
               <span>{selectedQueue}</span>
               <ChevronDown size={14} />
            </button>
            {showQueueFilter && (
               <div className="glass-panel" style={{ position: 'absolute', top: '50px', left: 0, width: '220px', zIndex: 10, padding: '8px' }}>
                  {['All Archive Queues', 'Main Support', 'Sales Regional', 'IVR Abandoned'].map(q => (
                     <div 
                        key={q} 
                        onClick={() => { setSelectedQueue(q); setShowQueueFilter(false); }}
                        style={{ padding: '10px 12px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', background: selectedQueue === q ? 'var(--bg-main)' : 'transparent', fontWeight: selectedQueue === q ? '700' : '500' }}
                     >
                        {q}
                     </div>
                  ))}
               </div>
            )}
            <button 
              onClick={handleStorageSettings}
              className="btn-secondary" 
              style={{ padding: '10px 20px', fontSize: '0.85rem', fontWeight: 'bold' }}
            >
              Storage Settings
            </button>
         </div>
      </div>

      {/* Accuracy Status Bar */}
      <div className="glass-panel" style={{ padding: '16px 24px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Disc size={18} className="text-accent" />
               <span style={{ fontSize: '0.85rem', fontWeight: '800' }}>ENC-L3 ARCHIVE ACTIVE</span>
            </div>
            <div style={{ height: '20px', width: '1px', background: 'var(--border-light)' }}></div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Compliance Policy: G-711 Encrypted</span>
         </div>
         <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success-muted)' }}></div>
            <span style={{ fontSize: '0.75rem', fontWeight: '800' }}>GATEWAY CONNECTED</span>
         </div>
      </div>

      {/* Main Recordings Hub */}
      <div className="glass-panel" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
              <Search size={18} className="text-muted" />
              <input 
                placeholder="Filter by remote ID or call SID..." 
                style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.85rem', width: '100%' }}
              />
           </div>
           <div style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)' }}>{recordings.length} ARCHIVED OBJECTS</div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
           {recordings.length > 0 ? (
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead>
                 <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)', background: '#f8fafc', position: 'sticky', top: 0, zIndex: 10 }}>
                   <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>AUDIO OBJECT</th>
                   <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>REMOTE PARTY</th>
                   <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>DURATION</th>
                   <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>INDEX TIME</th>
                   <th style={{ padding: '16px 24px' }}></th>
                 </tr>
               </thead>
               <tbody>
                 {recordings.map(rec => (
                   <tr key={rec.id} style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}>
                     <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                           <div style={{ width: '36px', height: '36px', background: 'var(--accent-muted)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                              <Mic2 size={18} />
                           </div>
                           <div>
                              <p style={{ fontSize: '0.85rem', fontWeight: '800', margin: 0 }}>REC-{rec.id.toString().substring(0,8)}</p>
                              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>V-Code: MP3_HQ</p>
                           </div>
                        </div>
                     </td>
                     <td style={{ padding: '16px 24px', fontSize: '0.85rem', fontWeight: '700' }} className="text-mono">
                        {rec.number}
                     </td>
                     <td style={{ padding: '16px 24px', fontSize: '0.85rem', fontWeight: '600' }}>{rec.duration}</td>
                     <td style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{rec.time}</td>
                     <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                           <button 
                             onClick={() => handlePlay(rec.recording_url)}
                             style={{ padding: '8px 12px', borderRadius: '8px', background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}
                           >
                             PLAY AUDIO
                           </button>
                           <button style={{ padding: '10px', borderRadius: '8px', background: '#f1f5f9', color: 'var(--text-muted)', border: 'none', cursor: 'pointer' }}>
                             <Download size={16} />
                           </button>
                        </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           ) : (
             <div style={{ padding: '80px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Activity size={48} style={{ opacity: 0.1, marginBottom: '24px' }} />
                <p style={{ fontWeight: '800', color: 'var(--text-main)', marginBottom: '8px' }}>Archive Repository Empty</p>
                <p style={{ fontSize: '0.85rem', maxWidth: '300px', margin: '0 auto' }}>Generate voice activity to begin populating the PBX secure cloud storage.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Recordings;
