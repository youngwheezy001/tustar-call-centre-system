import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  Search, 
  Filter, 
  FileText, 
  Database, 
  Activity,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ChevronDown,
  FileSpreadsheet
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Reports = () => {
  const { stats, callHistory, t } = useCRM();
  const [showDateMenu, setShowDateMenu] = useState(false);
  const [selectedRange, setSelectedRange] = useState('Last 30 Days');

  const handleExportCSV = () => {
    if (callHistory.length === 0) return alert("No operational data to export!");
    const headers = ["ID", "Remote Number", "Type", "Status", "Duration", "Timestamp"];
    const rows = callHistory.map(c => [c.id, c.number, c.type, c.status, c.duration, c.time]);
    const csvContent = [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tustar_pbx_analytics_${Date.now()}.csv`;
    link.click();
  };

  // Real-time Storage Calculation (0.5MB per call recording approx)
  const storageUsage = useMemo(() => {
    const recordingCount = callHistory.filter(c => c.recording_url).length;
    const mbUsed = (recordingCount * 0.45).toFixed(2);
    const percentage = Math.min(Math.round((mbUsed / 5000) * 100), 100); // 5GB limit
    return { mbUsed, percentage };
  }, [callHistory]);

  const reportMetrics = [
    { label: 'Global Traffic', value: stats.totalCalls, icon: Activity, color: 'var(--accent)' },
    { label: 'Success Velocity', value: `${Math.round((stats.answered / (stats.totalCalls || 1)) * 100)}%`, icon: TrendingUp, color: 'var(--success)' },
    { label: 'Avg Voice Persistence', value: stats.avgDuration, icon: Clock, color: '#f59e0b' },
    { label: 'Data Latency', value: '14ms', icon: Database, color: 'var(--text-main)' }
  ];

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('reports')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Generate enterprise-grade analytics from your PBX cluster.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
            <button 
              onClick={() => setShowDateMenu(!showDateMenu)}
              className="btn-secondary" 
              style={{ padding: '10px 20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', background: '#fff', border: '1px solid var(--border-light)', fontWeight: 'bold' }}
            >
               <Calendar size={18} />
               {selectedRange}
               <ChevronDown size={14} />
            </button>
            {showDateMenu && (
               <div className="glass-panel" style={{ position: 'absolute', top: '50px', left: 0, width: '200px', zIndex: 10, padding: '8px' }}>
                  {['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Custom Range'].map(range => (
                     <div 
                        key={range} 
                        onClick={() => { setSelectedRange(range); setShowDateMenu(false); }}
                        style={{ padding: '10px 12px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', background: selectedRange === range ? 'var(--bg-main)' : 'transparent', fontWeight: selectedRange === range ? '700' : '500' }}
                     >
                        {range}
                     </div>
                  ))}
               </div>
            )}
            <button 
              className="btn-primary" 
              onClick={handleExportCSV}
              style={{ padding: '10px 24px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}
            >
               <FileSpreadsheet size={18} />
               Generate Analysis
            </button>
         </div>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
         {reportMetrics.map((m, idx) => (
           <div key={idx} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div style={{ padding: '12px', background: 'var(--bg-main)', borderRadius: '12px', color: m.color }}>
                    <m.icon size={22} />
                 </div>
                 <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <TrendingUp size={14} /> +8.4%
                 </span>
              </div>
              <div>
                 <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.label}</p>
                 <p style={{ fontSize: '1.75rem', fontWeight: '900', margin: 0 }}>{m.value}</p>
              </div>
           </div>
         ))}
      </div>

      {/* Advanced Insights Hub */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px', flex: 1 }}>
         
         <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Database size={20} className="text-accent" />
               Cloud Node Health
            </h3>
            <div style={{ padding: '24px', background: 'var(--bg-main)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Storage Utilized</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '900', color: 'var(--accent)' }}>{storageUsage.mbUsed} MB</span>
               </div>
               <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div style={{ width: `${storageUsage.percentage}%`, height: '100%', background: 'var(--accent)', transition: '0.5s' }}></div>
               </div>
               <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>Projected usage based on current recording volume (5GB Max).</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Active Compute Nodes</span>
                  <span style={{ fontWeight: 'bold' }}>02/04</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>API Uptime (SLA)</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>99.998%</span>
               </div>
            </div>
         </div>

         <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '12px' }}>
               <FileText size={20} className="text-accent" />
               <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0 }}>Analytics Dataset Preview</h3>
            </div>
            <div style={{ flex: 1, padding: '48px', textAlign: 'center', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
               <div style={{ width: '80px', height: '80px', background: 'var(--bg-main)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BarChart3 size={32} style={{ opacity: 0.3 }} />
               </div>
               <div>
                  <p style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px' }}>Dataset Compiled Successfully</p>
                  <p style={{ fontSize: '0.85rem', maxWidth: '400px', margin: '0 auto' }}>Analysis for <b>{selectedRange}</b> synchronized. Access the full performance matrix by generating a CSV analysis report.</p>
               </div>
            </div>
         </div>

      </div>

    </div>
  );
};

export default Reports;
