import React, { useState } from 'react';
import { 
  Phone, 
  PhoneOff, 
  Delete, 
  ChevronDown, 
  BarChart2, 
  Clock, 
  MessageSquare,
  Hash,
  Users,
  Search
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Softphone = () => {
  const { 
    agentStatus, 
    toggleAgentStatus, 
    activeCall, 
    startCall, 
    endCall, 
    dialedNumber, 
    setDialedNumber,
    callerId,
    stats
  } = useCRM();

  const [activeTab, setActiveTab] = useState('Today');

  const dialpadKeys = [
    { num: '1', sub: ' ' }, { num: '2', sub: 'ABC' }, { num: '3', sub: 'DEF' },
    { num: '4', sub: 'GHI' }, { num: '5', sub: 'JKL' }, { num: '6', sub: 'MNO' },
    { num: '7', sub: 'PQRS' }, { num: '8', sub: 'TUV' }, { num: '9', sub: 'WXYZ' },
    { num: '*', sub: ' ' }, { num: '0', sub: '+' }, { num: '#', sub: ' ' },
  ];

  const handleKeyPress = (num) => {
    if (activeCall) return;
    setDialedNumber(prev => (prev + num).slice(0, 15));
  };

  const handleDelete = () => {
    if (activeCall) return;
    setDialedNumber(prev => prev.slice(0, -1));
  };

  return (
    <div style={{ display: 'flex', height: '100%', gap: '24px', padding: '24px', overflowY: 'auto' }}>
      
      {/* Left Column: Dialpad & Status */}
      <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Status & Caller ID Card */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: agentStatus === 'READY' ? 'var(--accent)' : '#94a3b8',
                  boxShadow: agentStatus === 'READY' ? '0 0 10px var(--accent)' : 'none'
                }}></div>
                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: agentStatus === 'READY' ? 'var(--text-main)' : 'var(--text-muted)' }}>
                  {agentStatus}
                </span>
             </div>
             <button 
               onClick={toggleAgentStatus}
               className="btn-primary"
               style={{ 
                 padding: '6px 12px', 
                 fontSize: '0.75rem', 
                 background: agentStatus === 'READY' ? 'var(--accent-muted)' : 'var(--accent)',
                 color: agentStatus === 'READY' ? 'var(--accent)' : '#fff',
                 border: 'none'
               }}
             >
               Go {agentStatus === 'READY' ? 'Offline' : 'Ready'}
             </button>
          </div>

          <div style={{ marginBottom: '16px' }}>
             <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '700', marginBottom: '8px' }}>CALLING FROM</p>
             <div style={{ 
               display: 'flex', 
               alignItems: 'center', 
               justifyContent: 'space-between', 
               padding: '12px', 
               background: 'var(--bg-main)',
               border: '1px solid var(--border-light)',
               borderRadius: '8px',
               cursor: 'pointer',
               fontSize: '0.85rem'
             }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                   <Hash size={16} className="text-accent" />
                   <span style={{ fontWeight: '600' }}>{callerId}</span>
                </div>
                <ChevronDown size={14} />
             </div>
          </div>
        </div>

        {/* Dialpad Card */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Real Input Field for typing numbers */}
          <div style={{ width: '100%', position: 'relative', marginBottom: '32px' }}>
            <input 
              type="text"
              value={dialedNumber}
              onChange={(e) => setDialedNumber(e.target.value.replace(/[^\d+*#]/g, '').slice(0, 15))}
              placeholder="Enter Number"
              style={{ 
                width: '100%', 
                height: '60px', 
                background: 'var(--bg-main)', 
                border: '1px solid var(--border-light)',
                borderRadius: '12px', 
                textAlign: 'center',
                fontSize: '1.5rem', 
                fontWeight: 'bold',
                outline: 'none',
                color: 'var(--text-main)'
              }}
              readOnly={!!activeCall}
            />
             {dialedNumber && !activeCall && (
               <button 
                onClick={handleDelete}
                style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#64748b' }}
               >
                 <Delete size={20} />
               </button>
             )}
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '16px',
            width: '100%',
            maxWidth: '280px',
            marginBottom: '32px'
          }}>
             {dialpadKeys.map(key => (
               <button 
                key={key.num} 
                onClick={() => handleKeyPress(key.num)}
                style={{ 
                  height: '64px', 
                  borderRadius: '50%', 
                  background: 'transparent', 
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: '0.2s',
                  pointerEvents: activeCall ? 'none' : 'auto'
                }}
                className="hover-bg-muted"
               >
                 <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{key.num}</span>
                 <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>{key.sub}</span>
               </button>
             ))}
          </div>

          {activeCall ? (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ textAlign: 'center' }}>
                 <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 'bold' }}>{activeCall.status}...</p>
                 <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{activeCall.number}</p>
              </div>
              <button 
                onClick={endCall}
                className="btn-danger"
                style={{ 
                  width: '100%', 
                  height: '56px', 
                  background: 'var(--danger)', 
                  color: '#fff', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '12px' 
                }}
              >
                <span>END CALL</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => startCall(dialedNumber)}
              disabled={!dialedNumber || agentStatus === 'OFFLINE'}
              style={{ 
                width: '64px', 
                height: '64px', 
                borderRadius: '50%', 
                background: (!dialedNumber || agentStatus === 'OFFLINE') ? '#f1f5f9' : 'var(--accent)', 
                color: '#fff', 
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: (!dialedNumber || agentStatus === 'OFFLINE') ? 'not-allowed' : 'pointer'
              }}
            >
              <Phone size={28} />
            </button>
          )}

        </div>

      </div>

      {/* Right Column: Stats & Recent Activities */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Stats Widget */}
        <div className="glass-panel" style={{ padding: '24px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BarChart2 size={18} className="text-accent" />
                MY CALL STATS
              </h3>
              <div style={{ 
                display: 'flex', 
                background: 'var(--bg-main)', 
                borderRadius: '8px', 
                padding: '4px',
                border: '1px solid var(--border-light)'
              }}>
                 {['Today', 'Yesterday', 'This Week'].map(tab => (
                   <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '6px 12px', 
                      background: activeTab === tab ? '#fff' : 'transparent',
                      color: activeTab === tab ? 'var(--text-main)' : 'var(--text-muted)',
                      border: 'none',
                      borderRadius: '6px',
                    }}
                    className={activeTab === tab ? 'shadow-sm' : ''}
                   >
                     {tab}
                   </button>
                 ))}
              </div>
           </div>

           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                 <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '8px' }}>TOTAL CALLS</p>
                 <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.totalCalls}</p>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                 <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '8px' }}>ANSWERED</p>
                 <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{stats.answered}</p>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                 <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '8px' }}>MISSED</p>
                 <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--danger)' }}>{stats.missed}</p>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                 <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '8px' }}>AVG DURATION</p>
                 <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.avgDuration}</p>
              </div>
           </div>
        </div>

        {/* Informative Banner */}
        <div style={{ 
          background: 'var(--accent-muted)', 
          border: '1px solid var(--accent)', 
          borderRadius: '12px', 
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px'
        }}>
           <div style={{ 
             width: '48px', 
             height: '48px', 
             background: 'var(--accent)', 
             borderRadius: '50%',
             display: 'flex',
             alignItems: 'center',
             justifyContent: 'center',
             color: '#fff'
           }}>
             <Clock size={24} />
           </div>
           <div>
              <h4 style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '4px' }}>Peak Hours approaching!</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', opacity: 0.8 }}>Expected call volume is 40% higher than average between 2 PM and 4 PM.</p>
           </div>
        </div>

        {/* Summary Mini Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
           <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                 <MessageSquare size={18} className="text-accent" />
                 <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Pending Voicemails</span>
              </div>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>02 <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>Requires Attention</span></p>
           </div>
           <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                 <Users size={18} className="text-accent" />
                 <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Queued Customers</span>
              </div>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>00 <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>Perfect Flow</span></p>
           </div>
        </div>

      </div>

    </div>
  );
};

export default Softphone;
