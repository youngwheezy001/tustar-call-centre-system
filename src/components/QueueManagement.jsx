import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  Plus, 
  ChevronRight,
  Layers,
  PhoneCall,
  Settings,
  Trash2,
  X,
  PlusCircle
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const QueueManagement = () => {
  const { queues, createQueue, deleteQueue, t } = useCRM();
  const [showModal, setShowModal] = useState(false);
  const [newQueue, setNewQueue] = useState({
    name: '',
    description: '',
    linked_number: '+2547...',
    routing_type: 'ROUND_ROBIN'
  });

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newQueue.name) return;
    await createQueue(newQueue);
    setShowModal(false);
    setNewQueue({ name: '', description: '', linked_number: '+2547...', routing_type: 'ROUND_ROBIN' });
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('queues')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage workspace inbound strategies and volume distribution.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Global Rules</button>
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary" 
              style={{ padding: '8px 16px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
               <Plus size={16} />
               Create Queue
            </button>
         </div>
      </div>

      {/* Queues Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {queues.length > 0 ? queues.map(queue => (
          <div key={queue.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', background: 'var(--accent-muted)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                     <Layers size={18} />
                  </div>
                  <span style={{ fontWeight: '800', fontSize: '0.9rem' }}>{queue.name}</span>
               </div>
               <span style={{ fontSize: '0.65rem', padding: '4px 8px', background: 'var(--success-muted)', color: 'var(--success)', borderRadius: '10px', fontWeight: 'bold' }}>{queue.status || 'ACTIVE'}</span>
            </div>
            
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  <div style={{ textAlign: 'center' }}>
                     <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '4px' }}>WAITING</p>
                     <p style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0 }}>00</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                     <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '4px' }}>READY</p>
                     <p style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0, color: 'var(--success)' }}>{queue.activeAgents || 0}</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                     <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '4px' }}>EST. WAIT</p>
                     <p style={{ fontSize: '1.2rem', fontWeight: '800', margin: 0 }}>0s</p>
                  </div>
               </div>

               <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 'bold' }}>ROUTING: {queue.routing_type}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>{queue.description}</p>
               </div>
            </div>

            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <PhoneCall size={14} />
                  <span>{queue.linked_number}</span>
               </div>
               <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => deleteQueue(queue.id)} style={{ padding: '6px', borderRadius: '6px', background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                     <Trash2 size={16} />
                  </button>
                  <button style={{ padding: '6px', borderRadius: '6px', background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-muted)', cursor: 'pointer' }}>
                     <Settings size={14} />
                  </button>
               </div>
            </div>
          </div>
        )) : (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)', gridColumn: 'span 3' }}>
             <Layers size={48} style={{ opacity: 0.1, marginBottom: '16px' }} />
             <p>No active queues found in the organization.</p>
          </div>
        )}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ width: '450px', padding: '32px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Create New Routing Queue</h3>
                  <X size={20} className="pointer text-muted" onClick={() => setShowModal(false)} />
               </div>
               <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', borderBottom: '1px solid transparent', mb: '8px' }}>QUEUE NAME</label>
                     <input 
                        required
                        placeholder="e.g. Sales Regional"
                        value={newQueue.name}
                        onChange={(e) => setNewQueue({...newQueue, name: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', mb: '8px' }}>DESCRIPTION</label>
                     <textarea 
                        placeholder="Purpose of this queue..."
                        value={newQueue.description}
                        onChange={(e) => setNewQueue({...newQueue, description: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', mb: '8px' }}>ROUTING TYPE</label>
                     <select 
                        value={newQueue.routing_type}
                        onChange={(e) => setNewQueue({...newQueue, routing_type: e.target.value})}
                        style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px' }}
                     >
                        <option value="ROUND_ROBIN">Round Robin</option>
                        <option value="MOST_IDLE">Most Idle Agent</option>
                        <option value="SIMULTANEOUS">Simultaneous Ring</option>
                     </select>
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: '14px', borderRadius: '10px', marginTop: '10px' }}>
                     Create and Activate Queue
                  </button>
               </form>
            </div>
         </div>
      )}

    </div>
  );
};

export default QueueManagement;
