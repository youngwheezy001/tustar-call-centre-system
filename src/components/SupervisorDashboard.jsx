import React, { useState } from 'react';
import { Users, Phone, Clock, TrendingUp, AlertCircle, BarChart3, Activity, Zap, ShieldAlert, Cpu, UserCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCRM } from '../context/crmContext';
import { useWfmEngine } from '../hooks/useWfmEngine';
import AnalyticsChart from './AnalyticsChart';
import CoachingTerminal from './CoachingTerminal';

const SupervisorDashboard = () => {
  const { customers } = useCRM();
  const { forecast, aiContainment, humanSla, nudges, dismissNudge } = useWfmEngine();
  const [view, setView] = useState('main'); // 'main' or 'coaching'

  if (view === 'coaching') return <CoachingTerminal onBack={() => setView('main')} />;

  const kpis = [
    { label: 'AVG_HANDLE_TIME', value: '4m 12s', change: '-12%', icon: Clock },
    { label: 'QUEUE_LENGTH', value: '08', change: '+2', icon: Users },
    { label: 'HUMAN_SLA_RATE', value: `${humanSla.toFixed(1)}%`, change: '+1.2%', icon: Zap },
    { label: 'AI_CONTAINMENT', value: `${aiContainment}%`, change: '+4.1%', icon: Cpu },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px', height: '100%', overflowY: 'auto' }}>
      
      {/* KPI HUD */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {kpis.map((kpi, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            className="glass-panel" 
            style={{ padding: '20px', borderLeft: '3px solid var(--tustar-accent)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <kpi.icon size={20} className="text-accent" />
              <span className="badge badge-cyan" style={{ fontSize: '0.6rem' }}>{kpi.change}</span>
            </div>
            <p style={{ fontSize: '0.65rem', color: 'var(--tustar-text-muted)', fontWeight: '600', letterSpacing: '0.1em', marginBottom: '6px' }}>{kpi.label}</p>
            <h2 className="text-mono" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{kpi.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* Analytics & Forecasting */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
         <AnalyticsChart title="Call Volume Forecast" data={forecast} color="var(--tustar-accent)" />
         <AnalyticsChart title="SLA Drift Variance" data={forecast.map(f => ({ ...f, expected: 90 + Math.random() * 10 }))} color="var(--tustar-warning)" />
      </div>

      {/* Nudges & Blended Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '20px' }}>
         
         <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Blended Workforce HUD */}
            <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
               <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
                  <img src="/logo-alt.jpg" width="120" style={{ filter: 'grayscale(1) invert(1)' }} />
               </div>
               <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Cpu size={18} className="text-accent" />
                  BLENDED_WORKFORCE_ORCHESTRATION
               </h3>
               
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                  <div style={{ padding: '16px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>AI_BOT_FLEET</span>
                        <span className="badge badge-cyan">ACTIVE</span>
                     </div>
                     <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>42 Units</p>
                     <p style={{ fontSize: '0.65rem', color: 'var(--tustar-success)' }}>↑ 84.1% Satisfaction</p>
                  </div>
                  <div style={{ padding: '16px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>HUMAN_COHORTS</span>
                        <span className="badge">12/15 Staffed</span>
                     </div>
                     <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>12 Agents</p>
                     <p style={{ fontSize: '0.65rem', color: 'var(--tustar-accent)' }}>↑ 96.2% Performance</p>
                  </div>
               </div>
            </div>

            {/* Live Monitor Table Short Version */}
            <div className="glass-panel" style={{ padding: '24px' }}>
               <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                 <Activity size={18} className="text-accent" />
                 REAL-TIME FLOOR MONITOR
               </h3>
               <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--tustar-panel-border)' }}>
                      <th style={{ padding: '8px 0', fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>AGENT_ID</th>
                      <th style={{ padding: '8px 0', fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>STATUS</th>
                      <th style={{ padding: '8px 0', fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>SENTIMENT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['AGENT_RANVEER', 'AGENT_MALCOLM', 'AGENT_SARAH'].map((agent, i) => (
                      <tr key={i}>
                        <td style={{ padding: '12px 0', fontSize: '0.8rem', fontWeight: '600' }}>{agent}</td>
                        <td style={{ padding: '12px 0' }}><span className="badge badge-cyan" style={{ fontSize: '0.6rem' }}>ONLINE</span></td>
                        <td style={{ padding: '12px 0' }}>
                           <div style={{ width: '60px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                              <div style={{ width: '80%', height: '100%', background: 'var(--tustar-success)' }}></div>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
         </div>

         {/* Nudges Panel */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid var(--tustar-warning)' }}>
               <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center', color: 'var(--tustar-warning)' }}>
                 <ShieldAlert size={18} />
                 PRESCRIPTIVE_NUDGES
               </h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <AnimatePresence>
                  {nudges.length === 0 && <p style={{ fontSize: '0.7rem', color: 'var(--tustar-text-muted)' }}>No critical alerts in pipeline.</p>}
                  {nudges.map((nudge) => (
                     <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                        key={nudge.id} 
                        className="glass-card" 
                        style={{ padding: '16px', border: '1px solid var(--tustar-panel-border)' }}
                     >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                           <span className="badge badge-orange">{nudge.priority}</span>
                           <span className="text-mono" style={{ fontSize: '0.6rem' }}>{new Date(nudge.id).toLocaleTimeString()}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', marginBottom: '12px' }}>{nudge.message}</p>
                        <button 
                          onClick={() => dismissNudge(nudge.id)}
                          className="glass-card" 
                          style={{ width: '100%', padding: '8px', border: 'none', background: 'var(--tustar-warning)', color: '#000', fontWeight: 'bold', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          APPLY RESPONSE <ArrowRight size={14} />
                        </button>
                     </motion.div>
                  ))}
                  </AnimatePresence>
               </div>
            </div>

            <div className="glass-panel" style={{ padding: '24px', flex: 1, background: 'rgba(0, 247, 255, 0.02)' }}>
               <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                 <UserCheck size={18} className="text-accent" />
                 COACHING_QUEUE
               </h3>
               <p style={{ fontSize: '0.75rem', color: 'var(--tustar-text-muted)', marginBottom: '16px' }}>Automation has identified 2 agents for delta training.</p>
               <div className="glass-card" style={{ padding: '12px', marginBottom: '8px', cursor: 'pointer' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>AGENT_SARAH</p>
                  <p style={{ fontSize: '0.65rem', color: 'var(--tustar-text-muted)' }}>Focus: Sentiment Recovery Module 4</p>
               </div>
               <button 
                  onClick={() => setView('coaching')}
                  className="glass-card" 
                  style={{ width: '100%', padding: '8px', border: 'none', background: 'var(--tustar-accent-muted)', color: 'var(--tustar-accent)', fontWeight: 'bold', fontSize: '0.7rem', marginTop: '10px' }}
               >
                  OPEN COACHING TERMINAL
               </button>
            </div>
         </div>

      </div>
    </div>
  );
};

export default SupervisorDashboard;
