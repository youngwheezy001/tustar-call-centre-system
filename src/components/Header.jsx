import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  ChevronDown, 
  User, 
  LogOut, 
  ShieldCheck, 
  History,
  PhoneCall,
  Mail,
  Zap,
  Globe
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Header = () => {
  const { 
    currentUser, notifications, t, config, 
    searchQuery, setSearchQuery, language 
  } = useCRM();
  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header style={{ 
      height: '70px', 
      background: '#fff', 
      borderBottom: '1px solid var(--border-light)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '0 24px',
      position: 'relative',
      zIndex: 1000
    }}>
      
      {/* Left Area: Digital Branding (Dynamic from Config) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ padding: '8px', background: 'var(--accent)', borderRadius: '10px', color: '#fff' }}>
            <Zap size={20} fill="currentColor" />
          </div>
          <div>
            <h1 style={{ fontSize: '1rem', fontWeight: '900', margin: 0, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
               {config.org_name || "Tustar PBX"}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
               <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }}></div>
               <span style={{ fontSize: '0.65rem', fontWeight: '700', color: 'var(--text-muted)' }}>LIVE CLUSTER 01</span>
            </div>
          </div>
        </div>

        {/* Real-time Search Logic */}
        <div style={{ 
          position: 'relative', 
          maxWidth: '500px', 
          width: '100%',
          display: 'flex',
          alignItems: 'center'
        }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search calls, logs, or contact records..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px 12px 12px 48px', 
              background: 'var(--bg-main)', 
              border: '1px solid var(--border-light)', 
              borderRadius: '12px',
              fontSize: '0.85rem',
              outline: 'none',
              transition: '0.2s',
              border: searchQuery ? '1px solid var(--accent)' : '1px solid var(--border-light)'
            }} 
          />
          {searchQuery && (
             <div style={{ position: 'absolute', right: '12px', fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--accent)', background: 'var(--accent-muted)', padding: '2px 8px', borderRadius: '4px' }}>
               FILTERING ACTIVE
             </div>
          )}
        </div>
      </div>

      {/* Right Area: Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        {/* Language Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'var(--bg-main)', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '800' }}>
           <Globe size={14} className="text-accent" />
           <span>{language.toUpperCase()}-{language === 'en' ? 'US' : language === 'fr' ? 'FR' : 'KE'}</span>
        </div>

        {/* Help Popover */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowHelp(!showHelp)}
            style={{ padding: '10px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', borderRadius: '50%' }}
          >
            <HelpCircle size={22} />
          </button>
          {showHelp && (
            <div className="glass-panel" style={{ position: 'absolute', top: '50px', right: 0, width: '320px', padding: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '16px' }}>PBX Quick Operations</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                   <div style={{ width: '32px', height: '32px', background: 'var(--accent-muted)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}><Zap size={16}/></div>
                   <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700' }}>Keyboard Controls</p>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>Press [Enter] to dial any selected contact.</p>
                   </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                   <div style={{ width: '32px', height: '32px', background: '#fef3c7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706' }}><Mail size={16}/></div>
                   <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700' }}>Support Portal</p>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>Email: support@tustar-pbx.com</p>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Identity */}
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '6px 12px', borderRadius: '10px', transition: '0.2s', background: showUserMenu ? 'var(--bg-main)' : 'transparent' }}
          >
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
              {currentUser.name[0]}
            </div>
            <div className="hide-mobile">
               <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 'bold' }}>{currentUser.name}</p>
                <ChevronDown size={14} className="text-muted" />
              </div>
              <p style={{ margin: 0, fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: '700' }}>{currentUser.role}</p>
            </div>
          </div>

          {showUserMenu && (
             <div className="glass-panel" style={{ position: 'absolute', top: '55px', right: 0, width: '220px', overflow: 'hidden' }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
                   <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>VERIFIED ADMIN</p>
                </div>
                <div style={{ padding: '8px' }}>
                   <button style={{ width: '100%', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '6px', textAlign: 'left', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <User size={16} className="text-muted" /> {t('profile')}
                   </button>
                   <button style={{ width: '100%', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '6px', textAlign: 'left', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <History size={16} className="text-muted" /> System Logs
                   </button>
                   <div style={{ height: '1px', background: 'var(--border-light)', margin: '8px 0' }}></div>
                   <button style={{ width: '100%', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '6px', textAlign: 'left', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: 'var(--danger)' }}>
                      <LogOut size={16} /> Sign Out
                   </button>
                </div>
             </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;
