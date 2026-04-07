import React from 'react';
import { 
  ShieldAlert, 
  PhoneIncoming, 
  ArrowDownLeft, 
  Clock, 
  MoreVertical, 
  Play, 
  Trash2, 
  Search,
  Filter,
  Phone
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const MissedCalls = () => {
  const { missedCalls, startCall, t } = useCRM();

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header & Filter Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('missed')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Urgent calls that require immediate follow-up.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', fontSize: '0.85rem' }}>
               <Filter size={16} />
               <span>Last 24 Hours</span>
            </div>
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Mark All Read</button>
         </div>
      </div>

      {/* Accuracy Table */}
      <div className="glass-panel" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', background: '#f8fafc' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <Search size={18} className="text-muted" />
            <input 
              placeholder="Search by caller remote number..." 
              style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.85rem', width: '100%' }}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ position: 'sticky', top: 0, background: '#f8fafc', zIndex: 10 }}>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>CALLER ID</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>ATTEMPT TIME</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>DURATION</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>LEVEL</th>
                <th style={{ padding: '16px 24px', width: '120px' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {missedCalls.length > 0 ? missedCalls.map(call => (
                <tr key={call.id} style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.02)'}>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                       <div style={{ width: '32px', height: '32px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)' }}>
                          <ArrowDownLeft size={16} />
                       </div>
                       <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }} className="text-mono">{call.number}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--text-main)' }}>{call.time}</td>
                  <td style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Abandoned in 0s</td>
                  <td style={{ padding: '16px 24px' }}>
                     <span style={{ fontSize: '0.65rem', fontWeight: '800', padding: '2px 8px', borderRadius: '4px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid var(--danger)' }}>HIGH PRIORITY</span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          onClick={() => startCall(call.number)}
                          style={{ padding: '6px', borderRadius: '6px', background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer' }}
                          title="Call Back Immediately"
                        >
                           <Phone size={14} />
                        </button>
                        <button style={{ padding: '6px', borderRadius: '6px', background: '#f1f5f9', color: 'var(--text-muted)', border: 'none' }}>
                           <Trash2 size={14} />
                        </button>
                     </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
                     <ShieldAlert size={32} style={{ opacity: 0.2, marginBottom: '12px' }} />
                     <p style={{ fontWeight: '600' }}>Great work! No pending missed calls.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default MissedCalls;
