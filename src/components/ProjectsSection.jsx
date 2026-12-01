import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, ArrowUpRight, ArrowRight, ExternalLink, Briefcase, Calendar } from 'lucide-react';

// ─── Inline SVG Tech Logos (CDN-based, official brand assets) ──────────────

function TechBadge({ name, iconUrl }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-950/40 border border-violet-500/20 text-xs font-medium text-violet-200 whitespace-nowrap">
      {iconUrl && (
        <img
          src={iconUrl}
          alt={name}
          className="w-3.5 h-3.5 object-contain flex-shrink-0"
          loading="lazy"
          draggable={false}
        />
      )}
      {name}
    </span>
  );
}

// ─── SVG Illustrations ──────────────────────────────────────────────────────

function WaterMeterIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a0414" />
          <stop offset="100%" stopColor="#120830" />
        </linearGradient>
        <linearGradient id="wm-bar1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id="wm-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#wm-bg)" rx="12" />
      {[40,80,120,160,200].map(y => (
        <line key={y} x1="60" y1={y} x2="380" y2={y} stroke="#ffffff08" strokeWidth="1"/>
      ))}
      {[
        { x: 80,  h: 80 }, { x: 120, h: 110 }, { x: 160, h: 60 },
        { x: 200, h: 130 }, { x: 240, h: 90 }, { x: 280, h: 115 },
        { x: 320, h: 75 }, { x: 360, h: 100 },
      ].map((b, i) => (
        <rect key={i} x={b.x - 14} y={200 - b.h} width="28" height={b.h}
          fill="url(#wm-bar1)" rx="4" opacity="0.85" />
      ))}
      <polyline
        points="80,120 120,90 160,140 200,70 240,110 280,85 320,125 360,100"
        fill="none" stroke="url(#wm-line)" strokeWidth="2.5" strokeLinejoin="round"
      />
      {[[80,120],[120,90],[160,140],[200,70],[240,110],[280,85],[320,125],[360,100]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="#06b6d4" stroke="#0a0414" strokeWidth="1.5"/>
      ))}
      {['100%','75%','50%','25%','0%'].map((lbl, i) => (
        <text key={i} x="52" y={40 + i*40} fill="#6b7280" fontSize="9" textAnchor="end" dominantBaseline="middle">{lbl}</text>
      ))}
      <rect x="14" y="10" width="90" height="44" rx="6" fill="#1e0c3880" stroke="#6d28d960" strokeWidth="1"/>
      <text x="24" y="27" fill="#a78bfa" fontSize="8" fontWeight="600">WATER FLOW</text>
      <text x="24" y="42" fill="#e2e8f0" fontSize="14" fontWeight="700">142.5 m³</text>
      <rect x="14" y="62" width="90" height="44" rx="6" fill="#0c2a3880" stroke="#0e7490" strokeWidth="1"/>
      <text x="24" y="79" fill="#67e8f9" fontSize="8" fontWeight="600">API STATUS</text>
      <text x="24" y="94" fill="#e2e8f0" fontSize="14" fontWeight="700">200 OK</text>
      <circle cx="68" cy="210" r="5" fill="#8b5cf6"/>
      <text x="76" y="214" fill="#94a3b8" fontSize="9">Usage (m³)</text>
      <line x1="148" y1="210" x2="168" y2="210" stroke="#06b6d4" strokeWidth="2.5"/>
      <text x="172" y="214" fill="#94a3b8" fontSize="9">API Response</text>
    </svg>
  );
}

function ESP32Illustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="esp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#040a14" />
          <stop offset="100%" stopColor="#0a1628" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#esp-bg)" rx="12"/>
      <rect x="20" y="15" width="160" height="130" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5"/>
      <text x="100" y="50" fill="#475569" fontSize="10" textAnchor="middle">ESP32-S3-CAM</text>
      <ellipse cx="100" cy="90" rx="40" ry="50" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4,2"/>
      <ellipse cx="84" cy="80" rx="9" ry="11" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5"/>
      <circle cx="84" cy="80" r="4" fill="#0ea5e9"/>
      <circle cx="86" cy="78" r="1.5" fill="white"/>
      <ellipse cx="116" cy="80" rx="9" ry="7" fill="#1e3a5f" stroke="#f59e0b" strokeWidth="1.5"/>
      <circle cx="116" cy="82" r="4" fill="#d97706"/>
      <rect x="74" y="68" width="20" height="24" rx="2" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3,2"/>
      <rect x="106" y="72" width="20" height="17" rx="2" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2"/>
      <text x="96" y="106" fill="#94a3b8" fontSize="8" textAnchor="middle">EAR: 0.21</text>
      <rect x="20" y="152" width="72" height="22" rx="5" fill="#14532d"/>
      <text x="56" y="167" fill="#86efac" fontSize="9" textAnchor="middle" fontWeight="600">LEFT EYE: OPEN</text>
      <rect x="100" y="152" width="80" height="22" rx="5" fill="#451a03"/>
      <text x="140" y="167" fill="#fcd34d" fontSize="9" textAnchor="middle" fontWeight="600">RIGHT: DROWSY</text>
      <rect x="190" y="15" width="195" height="130" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.5"/>
      <circle cx="290" cy="55" r="28" fill="#7f1d1d80"/>
      <text x="290" y="52" fill="#fca5a5" fontSize="22" textAnchor="middle">⚠</text>
      <text x="290" y="70" fill="#f87171" fontSize="9" textAnchor="middle" fontWeight="700">DROWSINESS ALERT</text>
      <rect x="205" y="97" width="170" height="42" rx="6" fill="#1e293b"/>
      <text x="215" y="113" fill="#94a3b8" fontSize="8">Detection Model</text>
      <text x="215" y="126" fill="#e2e8f0" fontSize="9" fontWeight="600">Eye Aspect Ratio (EAR)</text>
      <text x="215" y="139" fill="#67e8f9" fontSize="8">Threshold: 0.25 | FPS: 15</text>
      <rect x="190" y="152" width="92" height="22" rx="5" fill="#1e1b4b"/>
      <circle cx="202" cy="163" r="4" fill="#a78bfa"/>
      <text x="214" y="167" fill="#c4b5fd" fontSize="9">Embedded C/C++</text>
      <rect x="290" y="152" width="95" height="22" rx="5" fill="#1c1917"/>
      <circle cx="302" cy="163" r="4" fill="#fb923c"/>
      <text x="314" y="167" fill="#fdba74" fontSize="9">ESP32-S3-CAM</text>
    </svg>
  );
}

function MobileAppIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mob-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#05020a"/>
          <stop offset="100%" stopColor="#0f051d"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#mob-bg)" rx="12"/>
      <rect x="30" y="30" width="85" height="170" rx="12" fill="#1a1a2e" stroke="#6366f180" strokeWidth="1"/>
      <rect x="36" y="40" width="73" height="152" rx="7" fill="#0f172a"/>
      <rect x="36" y="40" width="73" height="24" rx="7" fill="#4338ca80"/>
      <text x="72" y="56" fill="#c7d2fe" fontSize="8" textAnchor="middle" fontWeight="600">Auth Login</text>
      <rect x="40" y="74" width="65" height="14" rx="3" fill="#1e293b"/>
      <text x="72" y="84" fill="#94a3b8" fontSize="7" textAnchor="middle">Username</text>
      <rect x="40" y="94" width="65" height="14" rx="3" fill="#1e293b"/>
      <text x="72" y="104" fill="#94a3b8" fontSize="7" textAnchor="middle">Password</text>
      <rect x="44" y="116" width="57" height="14" rx="5" fill="#4f46e5"/>
      <text x="72" y="126" fill="white" fontSize="8" textAnchor="middle" fontWeight="600">Sign In</text>
      <rect x="120" y="10" width="100" height="200" rx="14" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="1.5"/>
      <rect x="127" y="22" width="86" height="176" rx="8" fill="#0f172a"/>
      <rect x="152" y="18" width="36" height="6" rx="3" fill="#0a0a1a"/>
      <rect x="127" y="22" width="86" height="28" rx="8" fill="#312e81"/>
      <text x="170" y="40" fill="white" fontSize="9" textAnchor="middle" fontWeight="700">UMKM Services</text>
      {[
        { label: 'Dashboard', y: 62, active: true },
        { label: 'Services', y: 87 },
        { label: 'Community', y: 112 },
        { label: 'Licensing', y: 137 },
        { label: 'Training', y: 162 },
      ].map((item) => (
        <g key={item.y}>
          <rect x="131" y={item.y - 9} width="82" height="20" rx="5"
            fill={item.active ? '#4338ca' : '#1e1b4b'} />
          <circle cx="140" cy={item.y + 1} r="2" fill={item.active ? '#38bdf8' : '#64748b'} />
          <text x="148" y={item.y + 4} fill={item.active ? 'white' : '#94a3b8'} fontSize="8" fontWeight={item.active ? '600' : '400'}>{item.label}</text>
        </g>
      ))}
      <rect x="127" y="182" width="86" height="16" rx="0" fill="#1e1b4b"/>
      <circle cx="145" cy="190" r="3" fill="#6366f1"/>
      <circle cx="170" cy="190" r="3" fill="#475569"/>
      <circle cx="195" cy="190" r="3" fill="#475569"/>
      <rect x="285" y="30" width="85" height="170" rx="12" fill="#1a1a2e" stroke="#6366f180" strokeWidth="1"/>
      <rect x="291" y="40" width="73" height="152" rx="7" fill="#0f172a"/>
      <rect x="291" y="40" width="73" height="24" rx="7" fill="#312e8180"/>
      <text x="327" y="56" fill="#c7d2fe" fontSize="8" textAnchor="middle" fontWeight="600">Business Profile</text>
      <circle cx="327" cy="90" r="16" fill="#4338ca80" stroke="#6366f1" strokeWidth="1"/>
      <circle cx="327" cy="86" r="6" fill="#c7d2fe"/>
      <path d="M317 100 C317 94 322 92 327 92 C332 92 337 94 337 100" fill="#c7d2fe"/>
      <rect x="296" y="118" width="62" height="7" rx="2" fill="#1e293b"/>
      <rect x="300" y="130" width="54" height="6" rx="2" fill="#1e293b"/>
      <rect x="296" y="145" width="62" height="30" rx="5" fill="#1e293b"/>
      <text x="327" y="162" fill="#94a3b8" fontSize="7" textAnchor="middle">Empowerment</text>
      <rect x="148" y="197" width="104" height="18" rx="5" fill="#0c2340"/>
      <text x="200" y="209" fill="#38bdf8" fontSize="8" textAnchor="middle" fontWeight="600">React Native</text>
    </svg>
  );
}

function BAIMSIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="baims-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#04060f"/>
          <stop offset="100%" stopColor="#0a0f1f"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#baims-bg)" rx="12"/>
      <rect x="0" y="0" width="95" height="220" rx="12" fill="#0f172a"/>
      <text x="47" y="24" fill="#6366f1" fontSize="11" textAnchor="middle" fontWeight="800">BAIMS</text>
      <line x1="10" y1="32" x2="85" y2="32" stroke="#1e293b" strokeWidth="1"/>
      {[
        { label: 'Inventory', y: 50, active: true },
        { label: 'Maintenance', y: 75 },
        { label: 'Procurement', y: 100 },
        { label: 'Analytics', y: 125 },
        { label: 'Settings', y: 150 },
      ].map(item => (
        <g key={item.y}>
          <rect x="8" y={item.y - 11} width="79" height="20" rx="4"
            fill={item.active ? '#312e81' : 'transparent'}/>
          <text x="14" y={item.y + 3} fill={item.active ? '#a5b4fc' : '#64748b'} fontSize="8.5">{item.label}</text>
        </g>
      ))}
      <text x="110" y="26" fill="#e2e8f0" fontSize="12" fontWeight="700">Healthcare Asset Inventory</text>
      {[
        { label: 'Total Assets', value: '1,284', color: '#6366f1', bg: '#1e1b4b' },
        { label: 'Operational', value: '1,102', color: '#22c55e', bg: '#14532d30' },
        { label: 'Maintenance', value: '89', color: '#f59e0b', bg: '#78350f30' },
        { label: 'Defective', value: '93', color: '#ef4444', bg: '#7f1d1d30' },
      ].map((s, i) => (
        <g key={i}>
          <rect x={107 + i*75} y="35" width="68" height="40" rx="6" fill={s.bg} stroke={s.color + '40'} strokeWidth="1"/>
          <text x={107 + i*75 + 34} y="52" fill={s.color} fontSize="13" textAnchor="middle" fontWeight="700">{s.value}</text>
          <text x={107 + i*75 + 34} y="66" fill="#94a3b8" fontSize="7.5" textAnchor="middle">{s.label}</text>
        </g>
      ))}
      <rect x="107" y="84" width="280" height="125" rx="6" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <rect x="107" y="84" width="280" height="22" rx="6" fill="#1e293b"/>
      {['Asset ID', 'Item Name', 'Category', 'Status', 'Location'].map((h, i) => (
        <text key={i} x={113 + i*54} y="99" fill="#94a3b8" fontSize="8" fontWeight="600">{h}</text>
      ))}
      {[
        ['AST-01', 'Stethoscope', 'Diagnostic', 'Active', 'Clinic A'],
        ['AST-02', 'Monitor Unit', 'Monitoring', 'Active', 'ER Unit'],
        ['AST-03', 'Infusion Pump', 'Therapy', 'Service', 'ICU'],
        ['AST-04', 'Ventilator', 'Respiratory', 'Defect', 'Storage'],
      ].map((row, ri) => (
        <g key={ri}>
          <rect x="107" y={108 + ri * 24} width="280" height="23" rx="0"
            fill={ri % 2 === 0 ? '#0f172a' : '#111827'}/>
          {row.map((cell, ci) => (
            <text key={ci} x={113 + ci * 54} y={123 + ri * 24}
              fill={ci === 3 ? (cell === 'Active' ? '#86efac' : cell === 'Service' ? '#fbbf24' : '#f87171') : '#cbd5e1'}
              fontSize="7.5">{cell}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

function VehicleRentalIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#050a0e"/>
          <stop offset="100%" stopColor="#0a1520"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#vr-bg)" rx="12"/>
      <rect x="0" y="0" width="400" height="38" rx="12" fill="#0c1929"/>
      <rect x="0" y="25" width="400" height="13" fill="#0c1929"/>
      <circle cx="20" cy="18" r="6" fill="#ef4444"/>
      <circle cx="38" cy="18" r="6" fill="#f59e0b"/>
      <circle cx="56" cy="18" r="6" fill="#22c55e"/>
      <text x="200" y="22" fill="#94a3b8" fontSize="10" textAnchor="middle">Vehicle Rental Management System</text>
      <rect x="14" y="46" width="175" height="163" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <text x="24" y="66" fill="#e2e8f0" fontSize="10" fontWeight="700">Reservation Booking</text>
      <text x="24" y="84" fill="#64748b" fontSize="8">Vehicle Model</text>
      <rect x="24" y="88" width="155" height="18" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
      <text x="32" y="100" fill="#94a3b8" fontSize="8">Sedan – Executive Hybrid</text>
      <text x="24" y="118" fill="#64748b" fontSize="8">Pickup Date</text>
      <rect x="24" y="122" width="72" height="18" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
      <text x="32" y="134" fill="#94a3b8" fontSize="8">28/12/2024</text>
      <text x="104" y="118" fill="#64748b" fontSize="8">Return Date</text>
      <rect x="104" y="122" width="75" height="18" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
      <text x="112" y="134" fill="#94a3b8" fontSize="8">04/01/2025</text>
      <rect x="24" y="156" width="155" height="28" rx="4" fill="#172554" stroke="#1d4ed8" strokeWidth="1"/>
      <text x="32" y="168" fill="#93c5fd" fontSize="8">4 Days · Standard Rate</text>
      <text x="32" y="179" fill="#60a5fa" fontSize="10" fontWeight="700">Total: $350.00</text>
      <rect x="24" y="193" width="155" height="10" rx="5" fill="#1d4ed8"/>
      <text x="101" y="200" fill="white" fontSize="7" textAnchor="middle" fontWeight="700">CONFIRM RESERVATION</text>
      <rect x="197" y="46" width="190" height="163" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <text x="207" y="66" fill="#e2e8f0" fontSize="10" fontWeight="700">Fleet Availability</text>
      <rect x="207" y="72" width="170" height="14" rx="3" fill="#1e293b"/>
      {['M','T','W','T','F','S','S'].map((d, i) => (
        <text key={i} x={210 + i*24} y="82" fill="#94a3b8" fontSize="7.5" textAnchor="middle">{d}</text>
      ))}
      {Array.from({length: 28}).map((_, i) => {
        const col = i % 7, row = Math.floor(i / 7);
        const booked = [2,3,9,10,11,17].includes(i);
        const today = i === 14;
        return (
          <g key={i}>
            <rect x={207 + col*24} y={90 + row*22} width="22" height="20" rx="3"
              fill={today ? '#4f46e5' : booked ? '#7f1d1d60' : '#1e293b'}
              stroke={today ? '#818cf8' : booked ? '#ef4444' : '#2d3748'} strokeWidth="0.5"/>
            <text x={207 + col*24 + 11} y={103 + row*22}
              fill={today ? 'white' : booked ? '#fca5a5' : '#64748b'}
              fontSize="8" textAnchor="middle" fontWeight={today ? '700' : '400'}>{i+1}</text>
          </g>
        );
      })}
      <rect x="207" y="185" width="10" height="10" rx="2" fill="#7f1d1d60" stroke="#ef4444" strokeWidth="0.5"/>
      <text x="221" y="193" fill="#94a3b8" fontSize="7.5">Booked</text>
      <rect x="265" y="185" width="10" height="10" rx="2" fill="#4f46e5" stroke="#818cf8" strokeWidth="0.5"/>
      <text x="279" y="193" fill="#94a3b8" fontSize="7.5">Today</text>
      <rect x="323" y="185" width="10" height="10" rx="2" fill="#1e293b" stroke="#2d3748" strokeWidth="0.5"/>
      <text x="337" y="193" fill="#94a3b8" fontSize="7.5">Available</text>
    </svg>
  );
}

function ConferenceIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="conf-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#05020a"/>
          <stop offset="100%" stopColor="#0d0522"/>
        </linearGradient>
        <linearGradient id="conf-hero" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e1065"/>
          <stop offset="100%" stopColor="#0f0520"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#conf-bg)" rx="12"/>
      <rect x="0" y="0" width="400" height="90" rx="12" fill="url(#conf-hero)"/>
      <rect x="0" y="75" width="400" height="15" fill="url(#conf-hero)"/>
      <rect x="0" y="0" width="400" height="22" rx="12" fill="#1e0c3880"/>
      <circle cx="20" cy="11" r="5" fill="#7c3aed"/>
      <text x="30" y="15" fill="#e2e8f0" fontSize="8" fontWeight="700">ICOEINS 2026</text>
      {['Home','Call for Papers','Dates','Authors'].map((n, i) => (
        <text key={i} x={200 + i*44} y="15" fill="#a78bfa" fontSize="7" textAnchor="middle">{n}</text>
      ))}
      <text x="200" y="46" fill="white" fontSize="14" textAnchor="middle" fontWeight="800">ICOEINS 2026</text>
      <text x="200" y="60" fill="#c4b5fd" fontSize="8" textAnchor="middle">International Conference on Engineering</text>
      <text x="200" y="71" fill="#c4b5fd" fontSize="8" textAnchor="middle">and Information Systems</text>
      {[
        { title: 'Submission', val: '15 Jan 2026', x: 14 },
        { title: 'Venue', val: 'Bandung, ID', x: 112 },
        { title: 'Papers', val: '247 Received', x: 210 },
        { title: 'Portal Status', val: 'Open', x: 308 },
      ].map(c => (
        <g key={c.x}>
          <rect x={c.x} y="95" width="90" height="48" rx="6" fill="#1e1b4b60" stroke="#4c1d9580" strokeWidth="1"/>
          <text x={c.x + 10} y="112" fill="#a78bfa" fontSize="8" fontWeight="600">{c.title}</text>
          <text x={c.x + 10} y="132" fill="#e2e8f0" fontSize="9" fontWeight="700">{c.val}</text>
        </g>
      ))}
      <rect x="14" y="152" width="230" height="56" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <text x="24" y="168" fill="#e2e8f0" fontSize="9" fontWeight="700">Paper Review Tracker</text>
      {[
        { id: 'ICO-2026-047', status: 'Under Review', color: '#fbbf24' },
        { id: 'ICO-2026-051', status: 'Accepted', color: '#22c55e' },
        { id: 'ICO-2026-059', status: 'Pending Review', color: '#94a3b8' },
      ].map((p, i) => (
        <g key={i}>
          <text x="24" y={180 + i * 12} fill="#64748b" fontSize="8">{p.id}</text>
          <rect x="155" y={172 + i * 12} width="76" height="11" rx="4" fill={p.color + '30'}/>
          <text x="193" y={180 + i * 12} fill={p.color} fontSize="7.5" textAnchor="middle" fontWeight="600">{p.status}</text>
        </g>
      ))}
      <rect x="254" y="152" width="133" height="56" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <text x="264" y="168" fill="#e2e8f0" fontSize="9" fontWeight="700">Author Guidelines</text>
      {['IEEE Format Template', 'Max 8 Pages Limit', 'Language: English', 'Double-Blind Review'].map((g, i) => (
        <g key={i}>
          <circle cx="264" cy={178 + i * 11} r="2.5" fill="#7c3aed"/>
          <text x="271" y={181 + i * 11} fill="#94a3b8" fontSize="7.5">{g}</text>
        </g>
      ))}
    </svg>
  );
}

function ProjectMonitorIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#04060a"/>
          <stop offset="100%" stopColor="#080f1a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#pm-bg)" rx="12"/>
      <rect x="0" y="0" width="400" height="32" rx="12" fill="#0f1a2e"/>
      <rect x="0" y="20" width="400" height="12" fill="#0f1a2e"/>
      <text x="20" y="20" fill="#93c5fd" fontSize="11" fontWeight="700">PT Len Industri – PMO Project Monitor</text>
      <rect x="320" y="8" width="65" height="16" rx="5" fill="#1e3a5f"/>
      <text x="352" y="19" fill="#60a5fa" fontSize="7.5" textAnchor="middle">Q4 2025</text>
      {[
        { name: 'Railway Signaling', progress: 78, due: 'Dec 15', status: 'On Track', sc: '#22c55e', x: 14 },
        { name: 'Defense Electronics', progress: 45, due: 'Jan 30', status: 'Review', sc: '#f59e0b', x: 145 },
        { name: 'Power Systems', progress: 92, due: 'Dec 10', status: 'On Track', sc: '#22c55e', x: 276 },
      ].map(p => (
        <g key={p.x}>
          <rect x={p.x} y="38" width="122" height="80" rx="7" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1"/>
          <text x={p.x + 10} y="55" fill="#e2e8f0" fontSize="8.5" fontWeight="600">{p.name}</text>
          <text x={p.x + 10} y="68" fill="#64748b" fontSize="7.5">Target: {p.due}</text>
          <rect x={p.x + 10} y="74" width="100" height="7" rx="3.5" fill="#1e293b"/>
          <rect x={p.x + 10} y="74" width={p.progress} height="7" rx="3.5" fill={p.sc}/>
          <text x={p.x + 112} y="81" fill={p.sc} fontSize="8" textAnchor="end" fontWeight="700">{p.progress}%</text>
          <rect x={p.x + 10} y="92" width="70" height="16" rx="4" fill={p.sc + '20'}/>
          <text x={p.x + 45} y="103" fill={p.sc} fontSize="7.5" textAnchor="middle" fontWeight="600">{p.status}</text>
        </g>
      ))}
      <rect x="14" y="126" width="372" height="46" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      <text x="24" y="141" fill="#e2e8f0" fontSize="9" fontWeight="700">Milestone Timeline</text>
      <line x1="24" y1="158" x2="376" y2="158" stroke="#1e293b" strokeWidth="1.5"/>
      {[
        { label: 'Kickoff', x: 40, done: true },
        { label: 'Design', x: 110, done: true },
        { label: 'Dev Phase 1', x: 190, done: true },
        { label: 'Testing', x: 270, current: true },
        { label: 'Handover', x: 360, done: false },
      ].map(m => (
        <g key={m.x}>
          <circle cx={m.x} cy="158" r={m.current ? 7 : 5}
            fill={m.done ? '#3b82f6' : m.current ? '#f59e0b' : '#1e293b'}
            stroke={m.current ? '#fbbf24' : m.done ? '#60a5fa' : '#475569'} strokeWidth="1.5"/>
          {m.done && <text x={m.x} y="162" fill="white" fontSize="6" textAnchor="middle">✓</text>}
          <text x={m.x} y="172" fill={m.current ? '#fbbf24' : '#64748b'} fontSize="7" textAnchor="middle">{m.label}</text>
        </g>
      ))}
      <rect x="14" y="180" width="372" height="30" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="1"/>
      {[
        { msg: 'Milestone "Dev Phase 1" successfully reached ahead of target', time: '2h ago', color: '#22c55e' },
        { msg: 'System test coverage reached 92% validation threshold', time: '5h ago', color: '#38bdf8' },
      ].map((a, i) => (
        <g key={i}>
          <circle cx="26" cy={191 + i * 12} r="3" fill={a.color}/>
          <text x="34" y={194 + i * 12} fill="#94a3b8" fontSize="7.5">{a.msg}</text>
          <text x="370" y={194 + i * 12} fill="#475569" fontSize="7" textAnchor="end">{a.time}</text>
        </g>
      ))}
    </svg>
  );
}

function VMInfraIllustration() {
  return (
    <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#020b04"/>
          <stop offset="100%" stopColor="#05100a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#vm-bg)" rx="12"/>
      <rect x="0" y="0" width="400" height="32" rx="12" fill="#0a1a0e"/>
      <rect x="0" y="20" width="400" height="12" fill="#0a1a0e"/>
      <text x="20" y="20" fill="#86efac" fontSize="10" fontWeight="700">VM Infrastructure Management – BPLH RI</text>
      <rect x="330" y="7" width="58" height="17" rx="5" fill="#14532d"/>
      <circle cx="342" cy="16" r="3" fill="#22c55e"/>
      <text x="370" y="19" fill="#86efac" fontSize="8" textAnchor="middle">Online</text>
      {[
        { name: 'VM-ENV-01', cpu: 68, ram: 55, disk: 40, status: 'Running', ip: '10.0.1.11', os: 'Ubuntu 22.04', sc: '#22c55e' },
        { name: 'VM-DB-02', cpu: 82, ram: 78, disk: 65, status: 'Running', ip: '10.0.1.12', os: 'CentOS 7', sc: '#22c55e' },
        { name: 'VM-WEB-03', cpu: 23, ram: 41, disk: 30, status: 'Running', ip: '10.0.1.13', os: 'Debian 11', sc: '#22c55e' },
        { name: 'VM-BKP-04', cpu: 5, ram: 12, disk: 85, status: 'Stopped', ip: '10.0.1.14', os: 'CentOS 7', sc: '#ef4444' },
      ].map((vm, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 14 + col * 194, y = 40 + row * 88;
        return (
          <g key={i}>
            <rect x={x} y={y} width="185" height="80" rx="7" fill="#0f172a" stroke={vm.sc + '50'} strokeWidth="1"/>
            <rect x={x} y={y} width="185" height="22" rx="7" fill={vm.sc + '15'}/>
            <rect x={x} y={y + 15} width="185" height="7" fill={vm.sc + '15'}/>
            <circle cx={x + 12} cy={y + 11} r="4" fill={vm.sc}/>
            <text x={x + 20} y={y + 15} fill="#e2e8f0" fontSize="9" fontWeight="700">{vm.name}</text>
            <text x={x + 155} y={y + 15} fill={vm.sc} fontSize="8" textAnchor="end" fontWeight="600">{vm.status}</text>
            <text x={x + 10} y={y + 34} fill="#64748b" fontSize="7">IP: {vm.ip}  |  OS: {vm.os}</text>
            <text x={x + 10} y={y + 48} fill="#94a3b8" fontSize="7">CPU</text>
            <rect x={x + 35} y={y + 41} width="100" height="6" rx="3" fill="#1e293b"/>
            <rect x={x + 35} y={y + 41} width={vm.cpu} height="6" rx="3" fill={vm.cpu > 75 ? '#ef4444' : vm.cpu > 50 ? '#f59e0b' : '#3b82f6'}/>
            <text x={x + 138} y={y + 48} fill="#94a3b8" fontSize="7">{vm.cpu}%</text>
            <text x={x + 10} y={y + 60} fill="#94a3b8" fontSize="7">RAM</text>
            <rect x={x + 35} y={y + 53} width="100" height="6" rx="3" fill="#1e293b"/>
            <rect x={x + 35} y={y + 53} width={vm.ram} height="6" rx="3" fill={vm.ram > 75 ? '#ef4444' : '#8b5cf6'}/>
            <text x={x + 138} y={y + 60} fill="#94a3b8" fontSize="7">{vm.ram}%</text>
            <text x={x + 10} y={y + 72} fill="#94a3b8" fontSize="7">Disk</text>
            <rect x={x + 35} y={y + 65} width="100" height="6" rx="3" fill="#1e293b"/>
            <rect x={x + 35} y={y + 65} width={vm.disk} height="6" rx="3" fill={vm.disk > 80 ? '#ef4444' : '#22c55e'}/>
            <text x={x + 138} y={y + 72} fill="#94a3b8" fontSize="7">{vm.disk}%</text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Tech icon map ───────────────────────────────────────────────────────────

const TECH_ICONS = {
  'Node.js':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express.js':     'https://cdn.simpleicons.org/express/FFFFFF',
  'PostgreSQL':     'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'Prisma ORM':     'https://cdn.simpleicons.org/prisma/FFFFFF',
  'Firebase':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Xendit':         'https://cdn.simpleicons.org/xendit/1570EF',
  'k6':             'https://cdn.simpleicons.org/k6/7D64FF',
  'Grafana':        'https://cdn.simpleicons.org/grafana/F46800',
  'React Native':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'React Native (Expo)': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Python Flask':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'JWT Auth':            null,
  'Laravel':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'Blade':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'MySQL':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'Eloquent ORM':   'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  'Tailwind CSS':   'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  'Chart.js':       'https://cdn.simpleicons.org/chartdotjs/FF6384',
  'DomPDF':         null,
  'Data Visualization': null,
  'PDF Reporting':      null,
  'Git':            'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'Jira':           'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
  'Figma':          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  'BPMN':           null,
  'Embedded C/C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  'ESP32-S3-CAM':   'https://cdn.simpleicons.org/espressif/E7352C',
};

// ─── Projects data ───────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 'water-meter',
    featured: true,
    title: 'Interactive Smart Water Meter Dashboard',
    subtitle: 'Aquora IoT Platform · Backend Engineering',
    role: 'Backend Developer',
    period: '2026',
    category: 'Backend · Responsive Web',
    tags: ['Backend', 'Full-Stack'],
    gradient: 'from-violet-600/25 via-cyan-600/15 to-indigo-600/25',
    accentColor: '#06b6d4',
    description:
      'Backend architecture and RESTful services for Aquora, an IoT smart water metering platform. Enables real-time consumption telemetry ingestion, automated billing workflows, and Xendit payment gateway integration with idempotent webhooks.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Firebase', 'Xendit', 'k6', 'Grafana'],
    image: '/aquora-landing.jpg',
    detailUrl: '/projects/smart-water-meter',
  },
  {
    id: 'esp32',
    featured: false,
    title: 'Driver Drowsiness Detection System',
    subtitle: 'Edge Computer Vision · ESP32-S3-CAM',
    role: 'Embedded Systems Developer',
    period: '2026',
    category: 'Embedded · Computer Vision',
    tags: ['Embedded'],
    gradient: 'from-red-600/20 via-orange-600/15 to-yellow-600/20',
    accentColor: '#f97316',
    description:
      'Real-time edge computer vision system for driver fatigue detection using an ESP32-S3-CAM. Implements Eye Aspect Ratio (EAR) algorithms to classify driver alertness states and trigger instantaneous safety alerts.',
    tech: ['Embedded C/C++', 'ESP32-S3-CAM'],
    image: '/esp32-device.jpg',
    detailUrl: '/projects/driver-drowsiness-detection',
    Illustration: ESP32Illustration,
  },
  {
    id: 'umkm',
    featured: false,
    title: 'UMKM Service Mobile Application (SAPA UMKM)',
    subtitle: 'Academic Course Project · Local Prototype',
    role: 'Mobile Developer',
    period: '2025',
    category: 'Mobile · React Native',
    tags: ['Full-Stack', 'Mobile'],
    gradient: 'from-blue-600/20 via-indigo-600/15 to-violet-600/20',
    accentColor: '#6366f1',
    description:
      'Academic course prototype built with React Native (Expo), local Python Flask REST API, and MySQL to simulate UMKM service workflows—including self-reporting forms, mock permit tracking (NIB, Halal, PIRT, BPOM, HKI), KUR calculator, training, and forums.',
    tech: ['React Native (Expo)', 'Python Flask', 'MySQL', 'JWT Auth'],
    image: '/sapa-umkm-mockup.jpg',
    detailUrl: '/projects/umkm-service-app',
    Illustration: MobileAppIllustration,
  },
  {
    id: 'baims',
    featured: false,
    title: 'Babad Inventory Management System (BAIMS)',
    subtitle: 'Healthcare Equipment Inventory Prototype · Capstone Design Project',
    role: 'Full-Stack Developer & System Analyst',
    period: '2025–2026',
    category: 'Full-Stack · Responsive Web',
    tags: ['Full-Stack'],
    gradient: 'from-emerald-600/20 via-teal-600/15 to-cyan-600/20',
    accentColor: '#10b981',
    description:
      'Functional Capstone web prototype built with PT Babad Primasentosa to replace handwritten and Excel stock logs. Features automated stock transactions, RBAC, Chart.js monitoring, low-stock alerts, PDF/Excel exports, and MySQL audit_log.',
    tech: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL', 'Eloquent ORM', 'Chart.js'],
    image: '/baims-mockup.jpg',
    detailUrl: '/projects/baims',
    Illustration: BAIMSIllustration,
  },
  {
    id: 'vehicle-rental',
    featured: false,
    title: 'Wheelzy — Vehicle Rental Web Application',
    subtitle: 'Web-Based Booking & Order Management · Course Project',
    role: 'Full-Stack Developer',
    period: '2024–2025',
    category: 'Full-Stack · Responsive Web',
    tags: ['Full-Stack'],
    gradient: 'from-sky-600/20 via-blue-600/15 to-indigo-600/20',
    accentColor: '#3b82f6',
    description:
      'Local academic course prototype (Website Application Development) featuring dynamic catalog-linked booking forms, customer order history (Pending/Approved/Rejected), admin CRUD filtering, and DomPDF report/receipt exports.',
    tech: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL', 'Eloquent ORM', 'DomPDF'],
    image: '/wheelzy-mockup.jpg',
    detailUrl: '/projects/wheelzy',
    Illustration: VehicleRentalIllustration,
  },
  {
    id: 'icoeins',
    featured: false,
    title: 'ICOEINS 2026 Conference Website',
    subtitle: 'Official Academic Conference Web Platform · Telkom University',
    role: 'Full-Stack Developer (Lab Team)',
    period: '2025–2026',
    category: 'Full-Stack · Responsive Web',
    tags: ['Full-Stack'],
    gradient: 'from-purple-600/20 via-violet-600/15 to-fuchsia-600/20',
    accentColor: '#a855f7',
    description:
      'Official ICOEINS 2026 website developed collaboratively with laboratory members using Laravel and Tailwind CSS—supporting conference info, author guidelines, deadlines, paper submission tracking, and registration.',
    tech: ['Laravel', 'Tailwind CSS'],
    image: '/icoeins-showcase.jpg',
    detailUrl: '/projects/icoeins',
    Illustration: ConferenceIllustration,
  },
  {
    id: 'len-industri',
    featured: false,
    title: 'Project LEN — Monitoring Dashboard',
    subtitle: 'PT Len Industri (Persero) · Internship Project',
    role: 'Assistant Project Manager Intern',
    period: '2025–2026',
    category: 'Internship · Responsive Web',
    tags: ['Full-Stack', 'Internship'],
    gradient: 'from-amber-600/20 via-orange-600/15 to-red-600/20',
    accentColor: '#f59e0b',
    description:
      'Internal internship monitoring dashboard prototype for PT Len Industri (Persero), combining BPMN process modeling, Figma UI/UX prototyping, milestone timelines (T+0 to T+33), and monthly plan vs. actual S-Curve views in Laravel and Tailwind CSS.',
    tech: ['Laravel', 'Tailwind CSS', 'BPMN', 'Figma'],
    image: '/len-mockup.jpg',
    detailUrl: '/projects/project-len',
    Illustration: ProjectMonitorIllustration,
  },
  {
    id: 'vm-infra',
    featured: false,
    title: 'VM Infrastructure Management Application',
    subtitle: 'Virtual Machine Inventory & CRUD · KLH / BPLH RI',
    role: 'Web Developer (Internship Project)',
    period: '2025',
    category: 'Internship · Responsive Web',
    tags: ['Full-Stack', 'Internship'],
    gradient: 'from-green-600/20 via-emerald-600/15 to-teal-600/20',
    accentColor: '#22c55e',
    description:
      'Internal Laravel and PostgreSQL CRUD web system developed during an internship at KLH / BPLH RI—featuring VM status & OS charts, multi-filter VM inventory records with PDF exports, master reference management, and activity logs.',
    tech: ['Laravel', 'PostgreSQL', 'Tailwind CSS', 'PDF Reporting'],
    image: '/vm-infra-mockup.jpg',
    detailUrl: '/projects/vm-infrastructure',
    Illustration: VMInfraIllustration,
  },
];

// ─── Intersection Observer hook ──────────────────────────────────────────────

function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Featured Card ───────────────────────────────────────────────────────────

function FeaturedCard({ project, inView }) {
  const navigate = useNavigate();

  return (
    <div
      className="group relative rounded-3xl overflow-hidden border border-violet-500/25 hover:border-violet-400/50 bg-[#08041a]/80 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_25px_60px_rgba(139,92,246,0.22)]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      <div className={`absolute -top-32 -right-32 w-72 h-72 bg-gradient-to-br ${project.gradient} rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none`} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left: Info */}
        <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-cyan-400/40 text-cyan-300 bg-cyan-400/10"
              >
                Featured Project
              </span>
              <span className="px-3 py-1 rounded-full bg-violet-950/50 border border-violet-500/25 text-violet-300 text-xs font-medium">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Deployment
              </span>
            </div>

            <div
              onClick={() => project.detailUrl && navigate(project.detailUrl)}
              className="cursor-pointer group/title inline-block"
            >
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover/title:text-cyan-300 transition-colors mb-1 leading-tight tracking-tight flex items-center gap-2">
                <span>{project.title}</span>
                <ArrowUpRight className="w-5 h-5 text-violet-400 opacity-70 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
              </h3>
            </div>
            <p className="text-sm font-medium mb-4" style={{ color: project.accentColor }}>
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 mb-5 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-violet-400" />
                {project.role}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-violet-400" />
                {project.period}
              </span>
            </div>

            <p className="text-sm text-slate-300/85 leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={() => project.detailUrl && navigate(project.detailUrl)}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] group/btn"
              >
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
              </button>

              <a
                href="https://smartwaterfe.l-prepaid.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-violet-500/25 hover:border-cyan-400/50 bg-violet-950/30 hover:bg-violet-900/40 text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-all"
              >
                <span>Open Project</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-violet-500/10">
            {project.tech.map((t) => (
              <TechBadge key={t} name={t} iconUrl={TECH_ICONS[t]} />
            ))}
          </div>
        </div>

        {/* Right: Real Screenshot Preview */}
        <div className="relative min-h-[260px] lg:min-h-0 flex items-center justify-center p-4 sm:p-6 border-t lg:border-t-0 lg:border-l border-violet-500/10">
          <div
            onClick={() => project.detailUrl && navigate(project.detailUrl)}
            className="w-full rounded-2xl overflow-hidden border border-violet-500/25 shadow-[0_12px_40px_rgba(0,0,0,0.6)] cursor-pointer group/img transition-all duration-300 hover:scale-[1.01] hover:border-cyan-400/50"
          >
            {/* Mockup browser header bar */}
            <div className="bg-[#0e0722] px-4 py-2.5 border-b border-violet-500/15 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs font-medium text-slate-400">smartwaterfe.l-prepaid.com</span>
              <span className="text-xs font-medium text-cyan-400 flex items-center gap-1">
                Live Platform
                <ArrowUpRight className="w-3 h-3 text-cyan-400" />
              </span>
            </div>

            {/* Image */}
            <div className="relative overflow-hidden aspect-[16/10] bg-slate-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08041a]/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-white font-medium bg-violet-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-violet-400/30 shadow-lg">
                  View Full Case Study
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Regular Card ────────────────────────────────────────────────────────────

function ProjectCard({ project, index, inView }) {
  const navigate = useNavigate();
  const { Illustration } = project;
  const delay = 0.1 + index * 0.08;
  const isClickable = Boolean(project.detailUrl);

  const handleOpen = () => {
    if (project.detailUrl) {
      navigate(project.detailUrl);
    }
  };

  const handleKeyDown = (e) => {
    if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      onClick={isClickable ? handleOpen : undefined}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      role={isClickable ? 'link' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      className={`group relative flex flex-col rounded-2xl overflow-hidden border border-violet-500/20 hover:border-violet-400/45 bg-[#08041a]/80 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(139,92,246,0.2)] ${
        isClickable ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400' : ''
      }`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      <div className={`absolute -top-20 -right-20 w-44 h-44 bg-gradient-to-br ${project.gradient} rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none`} />

      {/* Preview */}
      <div className="relative w-full h-44 overflow-hidden border-b border-violet-500/10 flex-shrink-0 bg-[#05020a]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <Illustration />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08041a]/50 to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-md bg-[#08041a]/80 border border-violet-500/30 text-violet-300 text-xs font-medium backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        {isClickable && (
          <div className="absolute bottom-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#08041a]/85 border border-cyan-400/35 text-cyan-300 text-[11px] font-medium backdrop-blur-sm group-hover:bg-violet-600/80 group-hover:text-white group-hover:border-violet-400 transition-colors">
              <span>View Details</span>
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors leading-snug">
            {project.title}
          </h3>
          <ArrowUpRight
            className={`w-4 h-4 flex-shrink-0 mt-0.5 text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ${
              isClickable ? 'opacity-70 group-hover:opacity-100 text-cyan-400' : 'opacity-0 group-hover:opacity-100'
            }`}
          />
        </div>
        <p className="text-xs font-medium mb-3" style={{ color: project.accentColor }}>
          {project.subtitle}
        </p>

        <div className="flex flex-wrap gap-3 mb-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Briefcase className="w-3 h-3 text-violet-500" />
            {project.role}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-violet-500" />
            {project.period}
          </span>
        </div>

        <p className="text-xs text-slate-400/85 leading-relaxed mb-4 flex-1 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-violet-500/10">
          {project.tech.map((t) => (
            <TechBadge key={t} name={t} iconUrl={TECH_ICONS[t]} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

const FILTERS = ['All', 'Backend', 'Full-Stack', 'Mobile', 'Embedded', 'Internship'];

export default function ProjectsSection() {
  const [sectionRef, inView] = useInView(0.08);
  const [filter, setFilter] = useState('All');

  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  const filtered =
    filter === 'All'
      ? rest
      : PROJECTS.filter((p) => Array.isArray(p.tags) && p.tags.includes(filter));

  const visibleCount = filter === 'All' ? PROJECTS.length : filtered.length;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Ambient nebula */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-700/8 rounded-full blur-[160px] pointer-events-none" />

      {/* ── Section Header ── */}
      <div
        className="flex flex-col items-center text-center mb-16"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-950/30 text-violet-300 text-xs font-medium mb-4">
          <Layers className="w-3.5 h-3.5" />
          <span>Projects</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
          Featured{' '}
          <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="text-slate-300/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-5">
          Production systems and engineering projects spanning backend APIs, embedded hardware, mobile applications, and full-stack platforms.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
      </div>

      {/* ── Featured Project (Shown in 'All' view; appears in grid when filtered) ── */}
      {filter === 'All' && featured && (
        <div className="mb-10">
          <FeaturedCard project={featured} inView={inView} />
        </div>
      )}

      {/* ── Filter Tabs ── */}
      <div
        className="flex flex-wrap justify-center gap-2 mb-8"
        style={{
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.6s ease 0.3s',
        }}
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all duration-200 ${
              filter === f
                ? 'bg-violet-600 border-violet-500 text-white shadow-[0_0_14px_rgba(139,92,246,0.4)]'
                : 'bg-violet-950/30 border-violet-500/20 text-violet-300 hover:border-violet-400/40 hover:text-violet-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── Project Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} inView={inView} />
        ))}
      </div>

      {/* Count note */}
      <p
        className="text-center text-xs text-slate-500 font-medium mt-10"
        style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease 0.5s' }}
      >
        Showing {visibleCount} of {PROJECTS.length} engineering projects
      </p>
    </section>
  );
}
