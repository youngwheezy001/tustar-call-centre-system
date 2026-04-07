import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { io } from 'socket.io-client';
import { supabase } from '../lib/supabase';

const socket = io('http://localhost:3001');
const CRMContext = createContext();

// Global Branding & Translation Keys (English/French/Kiswahili)
const TRANSLATIONS = {
  en: {
    dashboard: "Dashboard",
    phone: "Phone",
    history: "Call History",
    numbers: "Phone Numbers",
    queues: "Call Queues",
    contacts: "Contacts",
    ivr: "IVR / Routing",
    team: "Team",
    reports: "Reports",
    recordings: "Recordings",
    missed: "Missed Calls",
    profile: "My Profile",
    settings: "Settings",
    active_calls: "Active Calls",
    total_calls: "Total Calls Today",
    answer_rate: "Answer Rate",
    avg_duration: "Average Duration",
    status_ready: "READY",
    status_offline: "OFFLINE",
    go_ready: "GO READY",
    go_offline: "GO OFFLINE",
    license: "License & Subscription",
    billing: "Billing & Plans",
    system_engine: "System Engine",
    advanced: "Advanced Config"
  },
  fr: {
    dashboard: "Tableau de Bord",
    phone: "Téléphone",
    history: "Historique",
    numbers: "Numéros",
    queues: "Files d'attente",
    contacts: "Contacts",
    ivr: "SVI / Routage",
    team: "Équipe",
    reports: "Rapports",
    recordings: "Enregistrements",
    missed: "Appels Manqués",
    profile: "Mon Profil",
    settings: "Paramètres",
    active_calls: "Appels Actifs",
    total_calls: "Total Appels Aujourd'hui",
    answer_rate: "Taux de Réponse",
    avg_duration: "Durée Moyenne",
    status_ready: "PRÊT",
    status_offline: "HORS LIGNE",
    go_ready: "PASSER PRÊT",
    go_offline: "PASSER HORS LIGNE",
    license: "Licence & Abonnement",
    billing: "Facturation & Plans",
    system_engine: "Moteur Système",
    advanced: "Configuration Avancée"
  },
  sw: {
    dashboard: "Dashibodi",
    phone: "Simu",
    history: "Historia ya Simu",
    numbers: "Nambari za Simu",
    queues: "Foleni za Simu",
    contacts: "Wasiliano",
    ivr: "IVR / Mashine",
    team: "Timu",
    reports: "Ripoti",
    recordings: "Rekodi",
    missed: "Simu Zilizokosa",
    profile: "Wasifu Wangu",
    settings: "Mipangilio",
    active_calls: "Simu Zinazoendelea",
    total_calls: "Jumla ya Simu Leo",
    answer_rate: "Kiwango cha Majibu",
    avg_duration: "Muda wa Wastani",
    status_ready: "TAYARI",
    status_offline: "HAYUKO",
    go_ready: "KUWA TAYARI",
    go_offline: "ONDOKA",
    license: "Leseni na Usajili",
    billing: "Malipo na Mipango",
    system_engine: "Mfumo Mkuu",
    advanced: "Mipangilio ya Juu"
  }
};

export const CRMProvider = ({ children }) => {
  // --- REAL-TIME CORE STATE ---
  const [callHistory, setCallHistory] = useState([]);
  const [agents, setAgents] = useState([]);
  const [queues, setQueues] = useState([]);
  const [ivrSchemes, setIvrSchemes] = useState([]);
  const [agentStatus, setAgentStatus] = useState('READY'); 
  const [activeCall, setActiveCall] = useState(null); 
  const [incomingCall, setIncomingCall] = useState(null); 
  const [currentUser, setCurrentUser] = useState({ id: null, name: 'Admin', role: 'Super Admin' });
  const [notifications, setNotifications] = useState([]);
  
  // --- GLOBAL CONFIG (WHITELABEL & SaaS) ---
  const [config, setConfig] = useState({
     org_name: "Tustar PBX",
     default_language: "en",
     enforce_recording: true,
     license_status: "BASIC",
     license_key: "XXXX-XXXX",
     license_expiry: "2027-01-01",
     ip_whitelist: [],
     admin_passcode: "1234"
  });

  const [language, setLanguage] = useState('en'); 
  const [searchQuery, setSearchQuery] = useState('');

  // Translation Helper (Hardened against undefined language)
  const t = (key) => {
    const langSet = TRANSLATIONS[language] || TRANSLATIONS['en'];
    return langSet[key] || key;
  };

  // Derived: Filtered History based on search
  const filteredHistory = useMemo(() => {
    if (!searchQuery) return callHistory;
    const q = searchQuery.toLowerCase();
    return (callHistory || []).filter(c => 
      (c.number && c.number.toLowerCase().includes(q)) ||
      (c.status && c.status.toLowerCase().includes(q))
    );
  }, [callHistory, searchQuery]);

  // Derived: Missed Calls only
  const missedCalls = useMemo(() => (callHistory || []).filter(c => c.status === 'MISSED'), [callHistory]);

  // --- 1. INITIAL LOAD (DATABASE) ---
  useEffect(() => {
    const initDatabaseState = async () => {
      try {
        // a. Load Config
        const { data: workspaceData } = await supabase.from('workspace_config').select('*').limit(1).single();
        if (workspaceData) {
          setConfig(workspaceData);
          setLanguage(workspaceData.default_language || 'en');
        }

        // b. Load Profile
        const { data: userData } = await supabase.from('agents').select('*').limit(1).single();
        if (userData) {
          setCurrentUser({ 
            id: userData.id, 
            name: userData.full_name || 'Admin', 
            role: userData.role || 'Agent' 
          });
        }

        // c. Load Logs & Entities
        const { data: logs } = await supabase.from('call_logs').select(`*, contacts(phone_number)`).order('created_at', { ascending: false }).limit(100);
        if (logs) setCallHistory(formatLogs(logs));

        const { data: team } = await supabase.from('agents').select('*');
        if (team) setAgents(team);

        const { data: activeQueues } = await supabase.from('queues').select('*');
        if (activeQueues) setQueues(activeQueues);
        
        setIvrSchemes([{ id: 1, name: 'Standard IVR', description: 'Morning routing', greeting: 'Welcome to Tustar.' }]);
      } catch (err) {
        console.error("Hydration Error:", err);
      }
    };

    initDatabaseState();

    const logChannel = supabase.channel('realtime_calls')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'call_logs' }, async () => {
        const { data: latestLogs } = await supabase.from('call_logs').select(`*, contacts(phone_number)`).order('created_at', { ascending: false }).limit(100);
        if (latestLogs) setCallHistory(formatLogs(latestLogs));
      }).subscribe();

    const configChannel = supabase.channel('realtime_config')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'workspace_config' }, (payload) => {
         if (payload.new) setConfig(payload.new);
      }).subscribe();

    return () => {
      supabase.removeChannel(logChannel);
      supabase.removeChannel(configChannel);
    };
  }, []);

  const formatLogs = (rawLogs) => (rawLogs || []).map(log => ({
    id: log.id,
    number: log.contacts?.phone_number || log.twilio_call_sid?.substring(0, 10) || 'Unknown',
    type: log.direction,
    status: log.status,
    durationSec: log.duration_seconds || 0,
    duration: log.duration_seconds ? `${Math.floor(log.duration_seconds/60)}m ${log.duration_seconds%60}s` : '0s',
    recording_url: log.recording_url,
    time: new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }));

  const stats = useMemo(() => {
    const history = callHistory || [];
    const total = history.length;
    const answered = history.filter(c => c.status === 'ANSWERED').length;
    const missed = history.filter(c => c.status === 'MISSED').length;
    let avgSec = 0;
    if (answered > 0) {
      const totalSec = history.reduce((acc, curr) => acc + (curr.durationSec || 0), 0);
      avgSec = Math.round(totalSec / answered);
    }
    return {
       totalCalls: total, answered, missed,
       avgDuration: avgSec > 60 ? `${Math.floor(avgSec/60)}m ${avgSec%60}s` : `${avgSec}s`
    };
  }, [callHistory]);

  const updateAgentStatus = async (newStatus) => {
    setAgentStatus(newStatus);
    if (currentUser.id) await supabase.from('agents').update({ status: newStatus }).eq('id', currentUser.id);
  };

  const updateConfig = async (patch) => {
    const { data, error } = await supabase.from('workspace_config').update(patch).eq('id', config.id).select();
    if (error) alert("Sync Error: " + error.message);
    else if (data) setConfig(data[0]);
  };

  const activateLicense = async (key) => {
     if (key && (key.includes("BETA") || key.length > 10)) {
        await updateConfig({ license_status: 'ENTERPRISE', license_key: key });
        return true;
     }
     return false;
  };

  const createQueue = async (qData) => {
    const { data, error } = await supabase.from('queues').insert([qData]).select();
    if (error) alert("Error: " + error.message);
    return data;
  };

  const deleteQueue = async (id) => {
    await supabase.from('queues').delete().eq('id', id);
  };

  const inviteAgent = async (aData) => {
    const { data, error } = await supabase.from('agents').insert([aData]).select();
    if (error) alert("Error: " + error.message);
    return data;
  };

  const startCall = async (number) => {
    if (!number || activeCall) return;
    setActiveCall({ number, status: 'DIALING', direction: 'OUTBOUND' });
    try {
      await fetch('http://localhost:3001/api/voice/outbound', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: number })
      });
    } catch (e) { alert("PBX Offline!"); setActiveCall(null); }
  };

  const endCall = () => { setActiveCall(null); setAgentStatus('READY'); };

  return (
    <CRMContext.Provider value={{ 
      agentStatus, updateAgentStatus, activeCall, incomingCall, startCall, endCall,
      stats, callHistory: filteredHistory, missedCalls, queues, agents, ivrSchemes,
      currentUser, notifications, language, setLanguage, t, searchQuery, setSearchQuery,
      createQueue, deleteQueue, inviteAgent, config, updateConfig, activateLicense
    }}>
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => useContext(CRMContext);
