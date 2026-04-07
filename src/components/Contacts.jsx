import React, { useState, useEffect } from 'react';
import { Search, UserPlus, Phone, Mail, MoreVertical, Star, Filter } from 'lucide-react';
import { useCRM } from '../context/crmContext';
import { supabase } from '../lib/supabase';

const Contacts = () => {
  const { startCall } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [contacts, setContacts] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const fetchContacts = async () => {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('full_name', { ascending: true });
        
      if (!error && data) {
        setContacts(data.map(c => ({
          id: c.id,
          name: c.full_name,
          number: c.phone_number,
          email: c.email || 'N/A',
          tags: c.tags || [],
          company: c.company_name || 'Individual'
        })));
      }
    };
    
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.number.includes(searchTerm)
  );

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '4px' }}>Contacts</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{contacts.length} global contacts in your workspace</p>
         </div>
         <button 
           className="btn-primary" 
           onClick={() => setIsAddModalOpen(true)}
           style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.85rem' }}
         >
            <UserPlus size={18} />
            Add Contact
         </button>
      </div>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center' }}>
           <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                placeholder="Search contacts..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '10px 12px 10px 40px', background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: '8px', fontSize: '0.9rem', outline: 'none' }}
              />
           </div>
           
           <div style={{ position: 'relative' }}>
             <button onClick={() => setShowFilter(!showFilter)} style={{ padding: '10px', background: showFilter ? 'var(--accent-muted)' : '#fff', border: `1px solid ${showFilter ? 'var(--accent)' : 'var(--border-light)'}`, borderRadius: '8px', color: showFilter ? 'var(--accent)' : 'var(--text-muted)' }}><Filter size={18} /></button>
             {showFilter && (
               <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: '#fff', border: '1px solid var(--border-light)', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 50, width: '200px', padding: '12px' }}>
                 <p style={{ fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '8px' }}>FILTER BY TAG</p>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', marginBottom: '4px' }}><input type="checkbox" /> VIP Only</label>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}><input type="checkbox" /> Standard</label>
               </div>
             )}
           </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ position: 'sticky', top: 0, background: '#f8fafc', zIndex: 10 }}>
                 <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                    <th style={{ padding: '16px 24px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>NAME</th>
                    <th style={{ padding: '16px 24px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>NUMBER</th>
                    <th style={{ padding: '16px 24px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>COMPANY</th>
                    <th style={{ padding: '16px 24px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>TAGS</th>
                    <th style={{ padding: '16px 24px', width: '100px' }}></th>
                 </tr>
              </thead>
              <tbody>
                 {filteredContacts.map(contact => (
                    <tr key={contact.id} style={{ borderBottom: '1px solid var(--border-light)', transition: '0.2s' }}>
                       <td style={{ padding: '16px 24px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                             <div style={{ width: '36px', height: '36px', background: 'var(--accent-muted)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                                {contact.name.charAt(0)}
                             </div>
                             <div>
                                <p style={{ fontSize: '0.85rem', fontWeight: '600', margin: 0 }}>{contact.name}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>{contact.email}</p>
                             </div>
                          </div>
                       </td>
                       <td style={{ padding: '16px 24px', fontSize: '0.85rem' }} className="text-mono">{contact.number}</td>
                       <td style={{ padding: '16px 24px', fontSize: '0.85rem' }}>{contact.company}</td>
                       <td style={{ padding: '16px 24px' }}>
                          <div style={{ display: 'flex', gap: '6px' }}>
                             {contact.tags.map(tag => (
                                <span key={tag} style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '4px', background: tag === 'VIP' ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-main)', color: tag === 'VIP' ? 'var(--warning)' : 'var(--text-muted)', border: '1px solid var(--border-light)' }}>{tag}</span>
                             ))}
                          </div>
                       </td>
                       <td style={{ padding: '16px 24px' }}>
                          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                             <button onClick={() => startCall(contact.number)} style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}><Phone size={18} /></button>
                             <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Star size={18} /></button>
                             <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><MoreVertical size={18} /></button>
                          </div>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>

      {/* Add Contact Modal Overlay */}
      {isAddModalOpen && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ width: '400px', padding: '32px', background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '24px' }}>Add New Contact</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <input placeholder="Full Name" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' }} />
              <input placeholder="Phone Number" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' }} />
              <input placeholder="Company" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)' }} />
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setIsAddModalOpen(false)} style={{ padding: '8px 16px', background: 'transparent', border: 'none', color: 'var(--text-muted)' }}>Cancel</button>
              <button 
                onClick={() => {
                  alert('Supabase Integration: Contact Save Triggered');
                  setIsAddModalOpen(false);
                }} 
                className="btn-primary" 
                style={{ padding: '8px 16px' }}
              >
                Save Protocol
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts;
