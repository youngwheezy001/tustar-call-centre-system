import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Phone, 
  MoreVertical, 
  UserCheck,
  UserX,
  X,
  UserPlus2,
  Mail,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Team = () => {
  const { agents, inviteAgent, t } = useCRM();
  const [showModal, setShowModal] = useState(false);
  const [newAgent, setNewAgent] = useState({
    full_name: '',
    email: '',
    role: 'Agent',
    status: 'OFFLINE'
  });

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!newAgent.full_name || !newAgent.email) return;
    await inviteAgent(newAgent);
    setShowModal(false);
    setNewAgent({ full_name: '', email: '', role: 'Agent', status: 'OFFLINE' });
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('team')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Real-time cluster monitoring and agent administrative access.</p>
         </div>
         <button 
           onClick={() => setShowModal(true)}
           className="btn-primary" 
           style={{ padding: '10px 24px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}
         >
            <UserPlus2 size={18} />
            Invite Agent
         </button>
      </div>

      {/* Team Filter Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
         {['ALL', 'READY', 'ON CALL', 'OFFLINE'].map((status, idx) => (
           <div key={idx} className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <div>
                 <span style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>{status}</span>
                 <span style={{ fontSize: '1.5rem', fontWeight: '900' }}>{idx === 0 ? agents.length : '01'}</span>
              </div>
              <div style={{ padding: '10px', background: 'var(--bg-main)', borderRadius: '10px' }}>
                 <Users size={20} className="text-muted" />
              </div>
           </div>
         ))}
      </div>

      {/* Agents List */}
      <div className="glass-panel" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px' }}>
           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
             <thead>
               <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)', position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
                 <th style={{ padding: '20px 0', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>MEMBER IDENTITY</th>
                 <th style={{ padding: '20px 0', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>AVAILABILITY</th>
                 <th style={{ padding: '20px 0', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>WORKSPACE ROLE</th>
                 <th style={{ padding: '20px 0', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)' }}>EXTENSION</th>
                 <th style={{ padding: '20px 0' }}></th>
               </tr>
             </thead>
             <tbody>
               {agents.map(agent => (
                 <tr key={agent.id} style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                   <td style={{ padding: '16px 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                         <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', color: 'var(--accent)' }}>
                            {agent.full_name[0]}
                         </div>
                         <div>
                            <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '800' }}>{agent.full_name}</p>
                            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>{agent.email}</p>
                         </div>
                      </div>
                   </td>
                   <td style={{ padding: '16px 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-main)', padding: '6px 12px', borderRadius: '12px', display: 'inline-flex', border: '1px solid var(--border-light)' }}>
                         <div style={{ 
                            width: '8px', 
                            height: '8px', 
                            borderRadius: '50%', 
                            background: agent.status === 'READY' ? 'var(--success)' : agent.status === 'BUSY' ? 'var(--danger)' : '#94a3b8',
                            boxShadow: agent.status === 'READY' ? '0 0 8px var(--success-muted)' : 'none'
                          }}></div>
                         <span style={{ fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.02em' }}>{agent.status}</span>
                      </div>
                   </td>
                   <td style={{ padding: '16px 0' }}>
                      <span style={{ padding: '4px 10px', background: 'var(--bg-main)', borderRadius: '6px', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', border: '1px solid var(--border-light)' }}>
                         {agent.role.toUpperCase()}
                      </span>
                   </td>
                   <td style={{ padding: '16px 0', fontSize: '0.9rem', fontWeight: 'bold' }} className="text-mono">10{agent.id.toString().substring(0,2)}</td>
                   <td style={{ padding: '16px 0' }}>
                      <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                         <button title="Force Ready" style={{ background: 'transparent', border: 'none', color: 'var(--success)', cursor: 'pointer' }}><Zap size={18} /></button>
                         <button title="Settings" style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><MoreVertical size={18} /></button>
                      </div>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>

      {/* INVITE MODAL */}
      {showModal && (
         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ width: '450px', padding: '32px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Invite Remote Node Agent</h3>
                  <X size={20} className="pointer text-muted" onClick={() => setShowModal(false)} />
               </div>
               <form onSubmit={handleInvite} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', mb: '8px' }}>FULL LEGAL NAME</label>
                     <input 
                        required
                        placeholder="e.g. Sarah J. Connor"
                        value={newAgent.full_name}
                        onChange={(e) => setNewAgent({...newAgent, full_name: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', mb: '8px' }}>AUTHENTICATION EMAIL</label>
                     <input 
                        required
                        type="email"
                        placeholder="agent@tustar.co"
                        value={newAgent.email}
                        onChange={(e) => setNewAgent({...newAgent, email: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', mb: '8px' }}>ACCESS LEVEL</label>
                     <select 
                        value={newAgent.role}
                        onChange={(e) => setNewAgent({...newAgent, role: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     >
                        <option value="Agent">Operational Agent</option>
                        <option value="Supervisor">Workflow Supervisor</option>
                        <option value="Super Admin">Full Global Admin</option>
                     </select>
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: '14px', borderRadius: '10px', marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                     <ShieldCheck size={18} /> Send Cloud Invitation
                  </button>
               </form>
            </div>
         </div>
      )}

    </div>
  );
};

export default Team;
