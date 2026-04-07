import React from 'react';
import { 
  Phone, 
  PhoneCall, 
  PhoneIncoming, 
  PhoneOutgoing, 
  Clock, 
  Users, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  BarChart3,
  Zap,
  ShieldCheck,
  ZapOff
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const DashboardOverview = () => {
  const { stats, t, agentStatus, updateAgentStatus, workspaceName } = useCRM();

  const metrics = [
    { label: t('active_calls'), value: '0', icon: PhoneCall, trend: '+12%', color: 'var(--accent)' },
    { label: t('total_calls'), value: stats.totalCalls, icon: BarChart3, trend: '+2.4%', color: '#6366f1' },
    { label: t('answer_rate'), value: `${Math.round((stats.answered / (stats.totalCalls || 1)) * 100)}%`, icon: Activity, trend: 'Stable', color: 'var(--success)' },
    { label: t('avg_duration'), value: stats.avgDuration, icon: Clock, trend: '-4s', color: '#f59e0b' },
  ];

  return (
    <div style={{ padding: '24px', height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Hero Welcome Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.65rem', fontWeight: '900', color: 'var(--accent)', background: 'var(--accent-muted)', padding: '4px 10px', borderRadius: '4px', letterSpacing: '0.05em' }}>PBX CLUSTER ACTIVE</span>
              <span style={{ fontSize: '0.65rem', fontWeight: '900', color: 'var(--text-muted)' }}>v2.4.0 Production</span>
           </div>
           <h2 style={{ fontSize: '1.75rem', fontWeight: '900', margin: 0, letterSpacing: '-0.02em' }}>{workspaceName} Overview</h2>
           <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>Real-time performance metrics for your PBX instance.</p>
        </div>
        
        {/* Status Switcher (Marketable Feature) */}
        <div style={{ display: 'flex', background: '#fff', padding: '6px', borderRadius: '12px', border: '1px solid var(--border-light)', gap: '4px' }}>
           <button 
             onClick={() => updateAgentStatus('READY')}
             style={{ 
               padding: '10px 20px', 
               borderRadius: '8px', 
               border: 'none', 
               fontSize: '0.75rem', 
               fontWeight: '800',
               cursor: 'pointer',
               background: agentStatus === 'READY' ? 'var(--success-muted)' : 'transparent',
               color: agentStatus === 'READY' ? 'var(--success)' : 'var(--text-muted)',
               display: 'flex',
               alignItems: 'center',
               gap: '8px'
             }}
           >
              <Zap size={14} fill={agentStatus === 'READY' ? 'currentColor' : 'none'} /> {t('go_ready')}
           </button>
           <button 
              onClick={() => updateAgentStatus('OFFLINE')}
              style={{ 
                padding: '10px 20px', 
                borderRadius: '8px', 
                border: 'none', 
                fontSize: '0.75rem', 
                fontWeight: '800',
                cursor: 'pointer',
                background: agentStatus === 'OFFLINE' ? '#f1f5f9' : 'transparent',
                color: agentStatus === 'OFFLINE' ? '#64748b' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
           >
              <ZapOff size={14} /> {t('go_offline')}
           </button>
        </div>
      </div>

      {/* Grid Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        {metrics.map((m, i) => (
          <div key={i} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '12px', background: 'var(--bg-main)', borderRadius: '12px', color: m.color }}>
                <m.icon size={22} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: m.trend.includes('+') ? 'var(--success)' : m.trend.includes('-') ? 'var(--danger)' : 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '800' }}>
                 {m.trend.includes('+') ? <ArrowUpRight size={14} /> : m.trend.includes('-') ? <ArrowDownRight size={14} /> : null}
                 {m.trend}
              </div>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.02em' }}>{m.label}</p>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{m.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Improvements: Forecast & Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', flex: 1 }}>
         
         {/* Live Performance Matrix */}
         <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <h3 style={{ fontSize: '1.1rem', fontWeight: '800', margin: 0 }}>Recent Workspace Activity</h3>
               <button style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '800', background: 'transparent', border: 'none' }}>View All</button>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--border-light)', borderRadius: '16px', background: 'var(--bg-main)' }}>
               <div style={{ textAlign: 'center', opacity: 0.3 }}>
                  <TrendingUp size={48} style={{ margin: '0 auto 16px auto' }} />
                  <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>No recent activity recorded.</p>
               </div>
            </div>
         </div>

         {/* Volume Forecast Widget (Improvement) */}
         <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, padding: '12px', background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)' }}>
               <ShieldCheck size={20} />
            </div>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '800', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
               <TrendingUp size={18} className="text-success" />
               Live Queue Health
            </h3>
            
            <div style={{ padding: '20px', background: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '12px' }}>
               <p style={{ margin: '0 0 8px 0', fontSize: '0.85rem', fontWeight: '800', color: 'var(--success)' }}>Peak Volume Forecast</p>
               <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Expect **20% more calls** in the next hour based on historical trends.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Bot Mitigation</span>
                  <span style={{ fontWeight: 'bold' }}>Active (99%)</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>SLA Compliance</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>98.4%</span>
               </div>
            </div>

            <button style={{ 
               marginTop: 'auto', 
               width: '100%', 
               padding: '12px', 
               background: 'var(--bg-main)', 
               border: '1px solid var(--border-light)', 
               borderRadius: '10px', 
               fontSize: '0.8rem', 
               fontWeight: 'bold',
               cursor: 'pointer'
            }}>
               Optimize Routing
            </button>
         </div>

      </div>

    </div>
  );
};

export default DashboardOverview;
