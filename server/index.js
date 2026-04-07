require('dotenv').config();

const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const twilio = require('twilio');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Initialize Supabase
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const VoiceResponse = twilio.twiml.VoiceResponse;

// --- WEBHOOKS ---

// 1. INCOMING CALL WEBHOOK
app.post('/api/voice/incoming', async (req, res) => {
  const twiml = new VoiceResponse();
  const caller = req.body.From || 'Unknown';
  const callSid = req.body.CallSid;

  console.log(`[Twilio] Incoming call from ${caller} (SID: ${callSid})`);

  // Log to database immediately as 'RINGING'
  try {
    await supabase.from('call_logs').insert([{
      twilio_call_sid: callSid,
      direction: 'INBOUND',
      status: 'RINGING',
      created_at: new Date()
    }]);
  } catch (e) { console.error("DB Log Error:", e.message); }

  // Alert frontend
  io.emit('call_ringing', { number: caller, sid: callSid });

  // Voice Interaction
  twiml.say({ voice: 'Polly.Salli' }, 'Thank you for calling Tustar Co. Please hold while we connect you.');
  
  // Pause for 15 seconds (Agent has time to answer)
  twiml.pause({ length: 15 });

  // Redirect to Voicemail logic
  twiml.say({ voice: 'Polly.Salli' }, 'No agents are available. Please record your message after the tone.');
  twiml.record({
    maxLength: 60,
    action: '/api/voice/recording-complete',
    recordingStatusCallback: '/api/voice/recording-callback'
  });

  res.type('text/xml');
  res.send(twiml.toString());
});

// 2. RECORDING CALLBACK (Catches the URL)
app.post('/api/voice/recording-callback', async (req, res) => {
  const callSid = req.body.CallSid;
  const url = req.body.RecordingUrl;
  console.log(`[Twilio] Recording captured for ${callSid}: ${url}`);

  await supabase.from('call_logs')
    .update({ recording_url: url, status: 'VOICEMAIL' })
    .eq('twilio_call_sid', callSid);

  res.sendStatus(200);
});

// 3. STATUS CALLBACK (Final duration and outcome)
app.post('/api/voice/status-callback', async (req, res) => {
  const callSid = req.body.CallSid;
  const duration = req.body.CallDuration;
  const status = req.body.CallStatus === 'completed' ? 'ANSWERED' : 'MISSED';

  console.log(`[Twilio] Call status update for ${callSid}: ${status} (${duration}s)`);

  // Update logic: Only update if it wasn't already marked as VOICEMAIL
  const { data } = await supabase.from('call_logs').select('status').eq('twilio_call_sid', callSid).single();
  
  if (data && data.status !== 'VOICEMAIL') {
    await supabase.from('call_logs')
      .update({ duration_seconds: duration, status: status })
      .eq('twilio_call_sid', callSid);
  } else if (data) {
     await supabase.from('call_logs')
      .update({ duration_seconds: duration })
      .eq('twilio_call_sid', callSid);
  }

  res.sendStatus(200);
});

// 4. OUTBOUND CALL TRIGGER
app.post('/api/voice/outbound', async (req, res) => {
  const targetNumber = req.body.to;
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioNumber = process.env.TWILIO_PHONE_NUMBER;

  if (!targetNumber) return res.status(400).json({ error: "Missing 'to'" });

  try {
    const client = twilio(accountSid, authToken);
    const call = await client.calls.create({
      url: 'http://demo.twilio.com/docs/voice.xml', 
      to: targetNumber,
      from: twilioNumber,
      statusCallback: '/api/voice/status-callback'
    });

    // Log outbound call
    await supabase.from('call_logs').insert([{
      twilio_call_sid: call.sid,
      direction: 'OUTBOUND',
      status: 'DIALING'
    }]);

    res.json({ success: true, sid: call.sid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- WEBSOCKETS ---
io.on('connection', (socket) => {
  socket.on('agent_status_change', async (data) => {
    socket.broadcast.emit('team_status_updated', data);
    // Update DB row for Realtime sync
    await supabase.from('agents').update({ status: data.status }).eq('id', data.db_id);
  });
});

const PORT = 3001;
server.listen(PORT, () => console.log(`🚀 Tustar PBX Backend hardened at http://localhost:${PORT}`));
