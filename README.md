# 🚀 Tustar PBX: Enterprise Call Center SaaS

**Tustar PBX** is a production-ready, white-label Call Center and Unified Communications platform designed for industrial logistics, healthcare, and high-volume support operations. Built on a high-performance stack (React, Node.js, Twilio, and Supabase), it delivers a seamless 360-degree telephony experience.

---

## ✨ Key Features

### 🌍 Universal Localization (EN / FR / SW)
The entire platform is localized for global markets, supporting **English**, **French**, and **Kiswahili** with real-time HUD switching.

### 📞 Real-Time Power Dialer
A high-fidelity softphone integrated with **Twilio Voice SDK**. 
- One-click outbound dialing.
- Real-time call state synchronization via Socket.IO.
- Enforced recording policy for compliance and training.

### 📊 Advanced Analytics & Reports
- **Dynamic KPI Dashboard:** Monitor active calls, answer rates, and average duration in real-time.
- **Volume Forecasting:** Predictive analytics that forecast peak periods based on historical traffic.
- **SLA Monitoring:** Automated tracking of service level compliance.

### 🏗️ Enterprise Queue & IVR Management
- **Visual IVR Routing:** Data-driven Interactive Voice Response (IVR) schemes.
- **Queue Balancing:** Dynamic Round-Robin and Priority routing for call queues.
- **Agent Team Hub:** Real-time agent status monitoring (Ready, Busy, Offline).

### 🔑 SaaS License Engine
A professional, cloud-native **License Activation System**.
- Activation-key based resource unlocking (Enterprise vs. Basic tiers).
- Centralized `workspace_config` management.

---

## 🛠️ Technical Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons.
- **Backend:** Node.js (Express), Socket.IO for signaling.
- **Database:** Supabase (PostgreSQL) with Real-Time Subscriptions.
- **Telephony:** Twilio REST API & Voice SDK.

---

## 🚀 Quick Setup Guide

### 1. Environment Configuration
Create a `.env` file in the root and server directories:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=your_number
```

### 2. Database Initialization
Run the SQL scripts provided in `/docs/supabase_setup.sql` in your Supabase SQL Editor to create the necessary tables (`agents`, `call_logs`, `queues`, `workspace_config`, etc.).

### 3. Installation & Launch
```bash
# Install frontend & backend dependencies
npm install
cd server && npm install

# Start the Node.js signaling server
node index.js

# Start the Vite development server (in root)
npm run dev
```

---

## 📜 Intellectual Property & Licensing

This software is provided under a **Proprietary License**. 
- **Copyright (c) 2026 Tustar Co. All Rights Reserved.**
- Unauthorized copying, modification, or redistribution of this software is strictly prohibited.
- For commercial licensing and deployment support, contact: **support@tustar-pbx.com**

---
*Developed with precision for Tustar Co. | High-Fidelity Logistics PBX Solutions.*
