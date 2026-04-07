import React, { useState } from 'react';
import { 
  Globe, 
  Shield, 
  Database, 
  Save, 
  CheckCircle2,
  Lock,
  Mic2,
  Flag,
  Layout,
  Cpu,
  ArrowRight,
  UserCheck,
  CreditCard,
  Key,
  ShieldCheck,
  Calendar,
  Activity,
  Terminal,
  Server
} from 'lucide-react';
import { useCRM } from '../context/crmContext';

const Settings = () => {
  const { 
    config, updateConfig, activateLicense, t, language, setLanguage 
  } = useCRM();

  const [activeTab, setActiveTab] = useState('Workspace');
  const [isSaving, setIsSaving] = useState(false);
  const [licenseKeyField, setLicenseKeyField] = useState('');
  
  // Local form states (synced but allows typing)
  const [orgName, setOrgName] = useState(config.org_name || '');
  const [adminPass, setAdminPass] = useState(config.admin_passcode || '');

  const handleSave = async () => {
    setIsSaving(true);
    await updateConfig({ 
      org_name: orgName, 
      admin_passcode: adminPass,
      default_language: language,
    });
    setIsSaving(false);
    alert("Settings synchronized and committed to the Cloud PBX Node.");
  };

  const onActivate = async () => {
     const success = await activateLicense(licenseKeyField);
     if (success) {
        alert("License Activated Successfully! Enterprise features unlocked.");
        setLicenseKeyField('');
     } else {
        alert("Invalid License Key. Operation Rejected by Tustar Auth Server.");
     }
  };

  const settingsTabs = [
    { id: 'Workspace', icon: Layout, label: 'Workspace Branding' },
    { id: 'Voice', icon: Mic2, label: 'Voice & Logic' },
    { id: 'License', icon: CreditCard, label: t('license') || 'License & Billing' },
    { id: 'Security', icon: Shield, label: 'Security & Access' },
    { id: 'Advanced', icon: Cpu, label: 'System Engine' }
  ];

  const languages = [
    { code: 'en', label: 'English (United States)', flag: '🇺🇸' },
    { code: 'fr', label: 'Français (France)', flag: '🇫🇷' }
  ];

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>System Configuration</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Universal PBX settings and global organization rules.</p>
         </div>
         <button 
           className="btn-primary" 
           onClick={handleSave}
           disabled={isSaving}
           style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px' }}
         >
            <Save size={18} />
            {isSaving ? "Syncing..." : "Commit Changes"}
         </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px', flex: 1 }}>
         
         {/* Navigation */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {settingsTabs.map(tab => (
               <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  padding: '12px 16px', 
                  borderRadius: '10px', 
                  background: activeTab === tab.id ? 'var(--accent-muted)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--accent)' : 'var(--text-main)',
                  border: 'none',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === tab.id ? '700' : '500',
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
               >
                 <tab.icon size={18} />
                 <span>{tab.label}</span>
               </button>
            ))}
         </div>

         {/* Content Area */}
         <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {activeTab === 'Workspace' && (
               <section>
                  <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '8px' }}>Global Identity</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '24px' }}>Sets the whitelabel branding for all client-facing interfaces.</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                     <div style={{ maxWidth: '450px' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>Organization Legal Name</label>
                        <input 
                           value={orgName}
                           onChange={(e) => setOrgName(e.target.value)}
                           style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px', fontSize: '1rem', fontWeight: 'bold' }}
                        />
                     </div>
                     <div style={{ maxWidth: '450px' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>System Language</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                           {languages.map(lng => (
                              <div 
                                 key={lng.code} 
                                 onClick={() => setLanguage(lng.code)}
                                 style={{ 
                                    padding: '12px 16px', 
                                    border: '1px solid var(--border-light)', 
                                    borderRadius: '10px', 
                                    display: 'flex', 
                                    justifyContent: 'space-between', 
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    background: language === lng.code ? 'var(--accent-muted)' : 'transparent',
                                    borderColor: language === lng.code ? 'var(--accent)' : 'var(--border-light)'
                                 }}
                              >
                                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '1.2rem' }}>{lng.flag}</span>
                                    <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{lng.label}</span>
                                 </div>
                                 {language === lng.code && <CheckCircle2 size={16} className="text-accent" />}
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </section>
            )}

            {activeTab === 'Voice' && (
               <section>
                  <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '24px' }}>Recording & Archiving</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                     <div style={{ padding: '24px', border: '1px solid var(--border-light)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                           <p style={{ fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 4px 0' }}>Enforce Global Recording</p>
                           <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Automatically record all voice traffic for compliance and training.</p>
                        </div>
                        <div 
                           onClick={() => updateConfig({ enforce_recording: !config.enforce_recording })}
                           style={{ width: '48px', height: '24px', background: config.enforce_recording ? 'var(--accent)' : '#e2e8f0', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                           <div style={{ position: 'absolute', right: config.enforce_recording ? '4px' : '28px', top: '4px', width: '16px', height: '16px', background: '#fff', borderRadius: '50%', transition: '0.3s' }}></div>
                        </div>
                     </div>
                  </div>
               </section>
            )}

            {activeTab === 'License' && (
              <section>
                 <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '8px' }}>License Verification</h3>
                 <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>Administrative monitoring of the Tustar PBX subscription cluster.</p>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ padding: '24px', background: 'var(--bg-main)', borderRadius: '20px', border: '1px solid var(--border-light)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                       <div>
                          <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>CURRENT PLAN</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <ShieldCheck size={18} className="text-accent" />
                             <span style={{ fontSize: '1rem', fontWeight: '900' }}>{config.license_status} ACTIVE</span>
                          </div>
                       </div>
                       <div>
                          <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>SYSTEM HEALTH</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <Activity size={18} className="text-success" />
                             <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>DECRYPTION OK</span>
                          </div>
                       </div>
                       <div>
                          <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>EXPIRATION</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <Calendar size={18} className="text-muted" />
                             <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>{new Date(config.license_expiry).toLocaleDateString()}</span>
                          </div>
                       </div>
                    </div>

                    <div style={{ padding: '28px', border: '1px dashed var(--border-light)', borderRadius: '20px', textAlign: 'center' }}>
                       <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '20px' }}>Upgrade or Renew Activation</p>
                       <div style={{ display: 'flex', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
                          <input 
                             placeholder="Enter PBX Activation Key..." 
                             value={licenseKeyField}
                             onChange={(e) => setLicenseKeyField(e.target.value)}
                             style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid var(--border-light)', outline: 'none' }}
                          />
                          <button 
                             onClick={onActivate}
                             style={{ padding: '12px 24px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
                             Activate
                          </button>
                       </div>
                    </div>
                 </div>
              </section>
            )}

            {activeTab === 'Security' && (
              <section>
                 <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '24px' }}>Security & Gateways</h3>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ padding: '24px', background: 'var(--bg-main)', borderRadius: '16px', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <Lock size={20} className="text-muted" />
                          <div>
                             <p style={{ fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 4px 0' }}>Admin Gateway Passcode</p>
                             <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Required to unlock routing diagrams and financial reports.</p>
                          </div>
                       </div>
                       <input 
                          type="password" 
                          value={adminPass}
                          onChange={(e) => setAdminPass(e.target.value)}
                          style={{ width: '120px', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-light)', textAlign: 'center', letterSpacing: '0.2em' }}
                        />
                    </div>
                    <div style={{ padding: '24px', border: '1px solid var(--border-light)', borderRadius: '16px' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                          <p style={{ fontSize: '0.9rem', fontWeight: 'bold', margin: 0 }}>IP Access Whitelist</p>
                          <button style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 'bold', background: 'transparent', border: 'none' }}>+ Add Network</button>
                       </div>
                       <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>Only connections from these IP addresses will be permitted to access this node.</p>
                       <div style={{ display: 'flex', gap: '8px' }}>
                          <span style={{ fontSize: '0.7rem', background: 'var(--bg-main)', padding: '6px 12px', border: '1px solid var(--border-light)', borderRadius: '6px', fontWeight: '800' }}>127.0.0.1 (LocalHost)</span>
                          <span style={{ fontSize: '0.7rem', background: 'var(--bg-main)', padding: '6px 12px', border: '1px solid var(--border-light)', borderRadius: '6px', fontWeight: '800' }}>192.168.1.* (Internal)</span>
                       </div>
                    </div>
                 </div>
              </section>
            )}

            {activeTab === 'Advanced' && (
              <section>
                 <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '24px' }}>System Engine Telemetry</h3>
                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    <div style={{ padding: '20px', background: 'var(--bg-main)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                       <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>LATENCY</p>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <Terminal size={18} className="text-accent" />
                          <span style={{ fontSize: '1.25rem', fontWeight: '900' }}>12ms</span>
                       </div>
                    </div>
                    <div style={{ padding: '20px', background: 'var(--bg-main)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                       <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>UPTIME</p>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <Server size={18} className="text-success" />
                          <span style={{ fontSize: '1.25rem', fontWeight: '900' }}>99.9%</span>
                       </div>
                    </div>
                    <div style={{ padding: '20px', background: 'var(--bg-main)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                       <p style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>NODE VERSION</p>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <Cpu size={18} className="text-muted" />
                          <span style={{ fontSize: '1.25rem', fontWeight: '900' }}>v21.1.0</span>
                       </div>
                    </div>
                 </div>
              </section>
            )}

         </div>
      </div>

    </div>
  );
};

export default Settings;
