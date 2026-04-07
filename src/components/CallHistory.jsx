import React, { useState } from 'react';
import { 
  Download, 
  Search, 
  PhoneIncoming, 
  PhoneOutgoing, 
  MoreVertical, 
  Filter, 
  Calendar,
  Play,
  FileSpreadsheet,
  Tag,
  MessageSquare,
  ChevronDown
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const CallHistory = () => {
  const { callHistory, t } = useCRM();
  const [selectedCall, setSelectedCall] = useState(null);

  const handleExportCSV = () => {
    if (callHistory.length === 0) return alert("No active logs found.");
    const headers = ["ID", "Remote Number", "Direction", "Status", "Duration", "Timestamp"];
    const rows = callHistory.map(c => [c.id, c.number, c.type, c.status, c.duration, c.time]);
    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tustar_pbx_logs.csv";
    link.click();
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('history')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Administrative record of all voice sessions via the Tustar Gateway.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-secondary" style={{ padding: '10px 16px', fontSize: '0.85rem' }}>View Analytics</button>
            <button 
              onClick={handleExportCSV}
              className="btn-primary" 
              style={{ padding: '10px 24px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}
            >
               <FileSpreadsheet size={18} />
               Export Logs (CSV)
            </button>
         </div>
      </div>

      {/* Main Logs Table */}
      <div className="glass-panel" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
              <Search size={18} className="text-muted" />
              <input 
                placeholder="Search history by number or status..." 
                style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.85rem', width: '100%' }}
              />
           </div>
           <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)' }}>
              <span>DIRECTION</span>
              <span>FILTER BY STATUS <ChevronDown size={14} /></span>
           </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ position: 'sticky', top: 0, background: '#f8fafc', zIndex: 10 }}>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>REMOTE PARTY</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>DIRECTION</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>SESSION STATUS</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>DISPOSITION</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>DURATION</th>
                <th style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>INDEXED TIME</th>
                <th style={{ padding: '16px 24px', width: '100px' }}></th>
              </tr>
            </thead>
            <tbody>
              {callHistory.length > 0 ? callHistory.map(call => (
                <tr 
                  key={call.id} 
                  style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s', cursor: 'pointer' }} 
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                       <div style={{ padding: '6px', background: 'var(--bg-main)', borderRadius: '8px' }}>
                          {call.type === 'OUTBOUND' ? <PhoneOutgoing size={14} className="text-accent" /> : <PhoneIncoming size={14} className="text-secondary" />}
                       </div>
                       <span style={{ fontSize: '0.85rem', fontWeight: '700' }} className="text-mono">{call.number}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>{call.type}</td>
                  <td style={{ padding: '16px 24px' }}>
                     <span style={{ 
                        fontSize: '0.65rem', 
                        fontWeight: '800', 
                        padding: '4px 10px', 
                        borderRadius: '6px', 
                        background: call.status === 'ANSWERED' ? 'var(--success-muted)' : 'var(--danger-muted)',
                        color: call.status === 'ANSWERED' ? 'var(--success)' : 'var(--danger)',
                        border: call.status === 'ANSWERED' ? '1px solid var(--success)' : '1px solid var(--danger)'
                      }}>
                        {call.status}
                     </span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <Tag size={12} />
                        <span style={{ textTransform: 'lowercase' }}>no disposition</span>
                     </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.85rem', fontWeight: '600' }}>{call.duration}</td>
                  <td style={{ padding: '16px 24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{call.time}</td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', gap: '10px' }}>
                        {call.recording_url && (
                           <button style={{ padding: '6px', borderRadius: '6px', border: '1px solid var(--border-light)', background: '#fff', cursor: 'pointer' }}>
                              <Play size={12} className="text-accent" />
                           </button>
                        )}
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', background: 'transparent', cursor: 'pointer' }}>
                           <MessageSquare size={14} className="text-muted" />
                        </button>
                     </div>
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan="7" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
                      <Calendar size={48} style={{ opacity: 0.1, marginBottom: '20px' }} />
                      <p style={{ fontWeight: '600' }}>Waiting for Gateway activity logs...</p>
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

export default CallHistory;
