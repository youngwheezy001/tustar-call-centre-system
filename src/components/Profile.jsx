import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Camera, 
  Save, 
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useCRM } from '../context/crmContext';
import { supabase } from '../lib/supabase';

const Profile = () => {
  const { currentUser, setCurrentUser, t } = useCRM();
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState({
    name: currentUser.name,
    email: 'admin@tustar.co',
    phone: '+254...009',
    role: currentUser.role
  });

  const handleSave = async () => {
    setIsSaving(true);
    // 1. Update Supabase
    if (currentUser.id) {
       const { error } = await supabase.from('agents').update({
         full_name: profileData.name,
         email: profileData.email
       }).eq('id', currentUser.id);

       if (!error) {
          setCurrentUser(prev => ({ ...prev, name: profileData.name }));
          alert("Profile updated successfully!");
       }
    }
    setIsSaving(false);
  };

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '4px' }}>{t('profile')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage your personal identity and security credentials.</p>
         </div>
         <button 
           className="btn-primary" 
           onClick={handleSave}
           disabled={isSaving}
           style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px' }}
         >
            <Save size={18} />
            {isSaving ? "Saving..." : "Commit Changes"}
         </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '32px' }}>
         
         {/* Identity Card */}
         <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
               <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'var(--accent-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontSize: '3rem', fontWeight: '800', border: '4px solid #fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                  {profileData.name[0]}
               </div>
               <button style={{ position: 'absolute', bottom: '0', right: '0', width: '36px', height: '36px', background: 'var(--accent)', color: '#fff', borderRadius: '50%', border: '4px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Camera size={16} />
               </button>
            </div>
            <div>
               <h3 style={{ fontSize: '1.1rem', fontWeight: '800', margin: '0 0 4px 0' }}>{profileData.name}</h3>
               <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{profileData.role}</p>
            </div>
            <div style={{ width: '100%', pt: '10px', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Extension Status</span>
                  <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>Active</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Security Level</span>
                  <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>L3 Encrypted</span>
               </div>
            </div>
         </div>

         {/* General Information Hub */}
         <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <div className="glass-panel" style={{ padding: '32px' }}>
               <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={20} className="text-accent" />
                  General Information
               </h3>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>Full Identity Name</label>
                     <input 
                       value={profileData.name}
                       onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                       style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px', outline: 'none' }}
                     />
                  </div>
                  <div>
                     <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>Workspace Role</label>
                     <input 
                       value={profileData.role}
                       disabled
                       style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px', background: 'var(--bg-main)', color: 'var(--text-muted)' }}
                     />
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                     <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>Primary Email</label>
                     <input 
                       value={profileData.email}
                       onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                       style={{ width: '100%', padding: '12px', border: '1px solid var(--border-light)', borderRadius: '10px', outline: 'none' }}
                     />
                  </div>
               </div>
            </div>

            <div className="glass-panel" style={{ padding: '32px' }}>
               <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Lock size={20} className="text-accent" />
                  Security Reset
               </h3>
               <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Change your administrative access password below.</p>
               <button style={{ padding: '10px 20px', background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Generate Reset Authentication <ArrowRight size={16} />
               </button>
            </div>

         </div>

      </div>

    </div>
  );
};

export default Profile;
