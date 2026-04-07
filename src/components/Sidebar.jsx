import React from 'react';
import { 
  Phone, 
  History, 
  Hash, 
  Users, 
  UserCircle, 
  Settings, 
  Layers, 
  Mic2, 
  BarChart2, 
  ShieldAlert, 
  ChevronDown, 
  LayoutDashboard
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Sidebar = ({ activeTab, onTabChange }) => {
  const { config, t, currentUser, missedCalls, agents, queues } = useCRM();

  const sections = [
    {
      title: 'CALL CENTER',
      items: [
        { id: 'phone', label: t('phone'), icon: Phone },
        { id: 'history', label: t('history'), icon: History },
        { id: 'numbers', label: t('numbers'), icon: Hash, badge: 2 },
        { id: 'queues', label: t('queues'), icon: Layers, badge: queues.length },
        { id: 'contacts', label: t('contacts'), icon: UserCircle },
        { id: 'ivr', label: t('ivr'), icon: Mic2 },
        { id: 'team', label: t('team'), icon: Users, badge: agents.length },
      ]
    },
    {
      title: 'INSIGHTS',
      items: [
        { id: 'reports', label: t('reports'), icon: BarChart2 },
        { id: 'recordings', label: t('recordings'), icon: Mic2 },
        { id: 'missed', label: t('missed'), icon: ShieldAlert, badge: missedCalls.length },
      ]
    },
    {
      title: 'ACCOUNT',
      items: [
        { id: 'profile', label: t('profile'), icon: UserCircle },
        { id: 'settings', label: t('settings'), icon: Settings },
      ]
    }
  ];

  return (
    <aside style={{ 
      width: '260px', 
      background: '#fff', 
      borderRight: '1px solid var(--border-light)', 
      display: 'flex', 
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* Workspace Branding: Dynamically updated from Settings */}
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          padding: '10px',
          background: 'var(--bg-main)',
          borderRadius: '10px',
          cursor: 'pointer',
          border: '1px solid var(--border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              background: 'var(--accent)', 
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '0.8rem'
            }}>{config.org_name ? config.org_name[0] : 'T'}</div>
            <span style={{ fontWeight: '700', fontSize: '0.85rem' }}>{config.org_name}</span>
          </div>
          <ChevronDown size={14} className="text-muted" />
        </div>
      </div>

      {/* Main Nav */}
      <div className="sidebar-scroll" style={{ flex: 1, padding: '20px' }}>
        <div 
          onClick={() => onTabChange('dashboard')}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '10px 12px', 
            borderRadius: '8px',
            background: activeTab === 'dashboard' ? 'var(--accent-muted)' : 'transparent',
            color: activeTab === 'dashboard' ? 'var(--accent)' : 'var(--text-main)',
            cursor: 'pointer',
            marginBottom: '24px',
            fontWeight: '600'
          }}
        >
          <LayoutDashboard size={18} />
          <span>{t('dashboard')}</span>
        </div>

        {sections.map(section => (
          <div key={section.title} style={{ marginBottom: '24px' }}>
            <h3 style={{ 
              fontSize: '0.65rem', 
              color: 'var(--text-muted)', 
              fontWeight: '800', 
              letterSpacing: '0.1em',
              marginBottom: '12px',
              paddingLeft: '12px',
              textTransform: 'uppercase'
            }}>{section.title}</h3>
            
            {section.items.map(item => (
              <div 
                key={item.id}
                onClick={() => onTabChange(item.id)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  gap: '12px', 
                  padding: '10px 12px', 
                  borderRadius: '8px',
                  background: activeTab === item.id ? 'var(--accent-muted)' : 'transparent',
                  color: activeTab === item.id ? 'var(--accent)' : 'var(--text-main)',
                  cursor: 'pointer',
                  marginBottom: '4px',
                  fontSize: '0.85rem',
                  fontWeight: activeTab === item.id ? '700' : '500'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.id === 'missed' ? (
                  item.badge > 0 && (
                    <span style={{ 
                      background: 'var(--danger)', 
                      color: '#fff', 
                      fontSize: '0.65rem', 
                      padding: '2px 8px', 
                      borderRadius: '10px',
                      fontWeight: '800',
                      boxShadow: '0 0 10px rgba(239, 68, 68, 0.4)'
                    }}>{item.badge}</span>
                  )
                ) : item.badge > 0 && (
                  <span style={{ 
                    background: 'var(--bg-main)', 
                    color: 'var(--text-muted)', 
                    fontSize: '0.65rem', 
                    padding: '2px 6px', 
                    borderRadius: '10px',
                    fontWeight: 'bold',
                    border: '1px solid var(--border-light)'
                  }}>{item.badge}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* User Footer (Marketable Info) */}
      <div style={{ padding: '20px', borderTop: '1px solid var(--border-light)' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontWeight: 'bold' }}>
               {currentUser.name[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
               <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 'bold', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{currentUser.name}</p>
               <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>{currentUser.role}</p>
            </div>
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;
