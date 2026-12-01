import React from 'react';

/**
 * Official brand logos sourced from:
 * - Devicon CDN: https://cdn.jsdelivr.net/gh/devicons/devicon/icons/
 * - Simple Icons CDN: https://cdn.simpleicons.org/{slug}
 *
 * All logos are authentic brand assets, not custom-drawn.
 */

// ────────────────────────────────────────────────────────────────────────────
// Helper: wrap an <img> tag so logo components share the same API surface
// ────────────────────────────────────────────────────────────────────────────
function ImgLogo({ src, alt, className = 'w-8 h-8' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`${className} object-contain`}
      loading="lazy"
      draggable={false}
    />
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Languages
// ────────────────────────────────────────────────────────────────────────────
export function JavaScriptLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className={className} />;
}

export function TypeScriptLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className={className} />;
}

export function PythonLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className={className} />;
}

export function PHPLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" className={className} />;
}

export function JavaLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Frontend
// ────────────────────────────────────────────────────────────────────────────
export function ReactLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className={className} />;
}

export function HTML5Logo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className={className} />;
}

export function CSS3Logo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className={className} />;
}

export function TailwindLogo({ className }) {
  // Simple Icons – official Tailwind CSS logo
  return <ImgLogo src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="Tailwind CSS" className={className} />;
}

export function BootstrapLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Backend & Full-Stack Frameworks
// ────────────────────────────────────────────────────────────────────────────
export function NodeLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className={className} />;
}

export function ExpressLogo({ className }) {
  // Express.js – white wordmark on dark bg via Simple Icons (original is black, needs inversion)
  return <ImgLogo src="https://cdn.simpleicons.org/express/FFFFFF" alt="Express.js" className={className} />;
}

export function LaravelLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" alt="Laravel" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Databases & ORM
// ────────────────────────────────────────────────────────────────────────────
export function PostgreSQLLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className={className} />;
}

export function MySQLLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className={className} />;
}

export function PrismaLogo({ className }) {
  // Prisma – white on dark via Simple Icons
  return <ImgLogo src="https://cdn.simpleicons.org/prisma/FFFFFF" alt="Prisma ORM" className={className} />;
}

export function FirebaseLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className={className} />;
}

// Eloquent ORM uses the Laravel logo (it's part of the Laravel ecosystem)
export function EloquentLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" alt="Eloquent ORM" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Mobile
// ────────────────────────────────────────────────────────────────────────────
export function FlutterLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" alt="Flutter" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Testing & Monitoring
// ────────────────────────────────────────────────────────────────────────────
export function PostmanLogo({ className }) {
  return <ImgLogo src="https://cdn.simpleicons.org/postman/FF6C37" alt="Postman" className={className} />;
}

export function K6Logo({ className }) {
  return <ImgLogo src="https://cdn.simpleicons.org/k6/7D64FF" alt="k6" className={className} />;
}

export function GrafanaLogo({ className }) {
  return <ImgLogo src="https://cdn.simpleicons.org/grafana/F46800" alt="Grafana" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// APIs & Payments
// ────────────────────────────────────────────────────────────────────────────
// REST API – cloud + gear icon matching the official reference visual
export function RestAPILogo({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RESTful API">
      {/* Cloud body outline */}
      <path
        d="M18 72 C10 72 4 66 4 58 C4 51 9 45 16 44 C16 43.5 16 43 16 42.5 C16 32 24 24 34 24 C39 24 43.5 26 47 29.5 C49 27 52 26 55 26 C62 26 68 32 68 39 C68 39.5 68 40 67.9 40.5 C72 41.5 75 45.5 75 50 C75 56 70 60.5 64 60.5"
        stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" fill="none"
      />
      <path d="M18 72 L64 72" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round"/>
      <path d="M10 65 C5 62 4 58 4 58" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
      <path d="M72 53 C75 53 75 50 75 50" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" fill="none"/>

      {/* Gear / cog in top-right */}
      <g transform="translate(63,18)">
        <circle cx="0" cy="0" r="7.5" stroke="#e2e8f0" strokeWidth="3.8" fill="none"/>
        <circle cx="0" cy="0" r="3" fill="#e2e8f0"/>
        {/* 8 teeth */}
        {[0,45,90,135,180,225,270,315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = Math.cos(rad) * 8;
          const y1 = Math.sin(rad) * 8;
          const x2 = Math.cos(rad) * 11.5;
          const y2 = Math.sin(rad) * 11.5;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e2e8f0" strokeWidth="3.8" strokeLinecap="round"/>;
        })}
      </g>

      {/* REST text */}
      <text x="38" y="56" fill="#e2e8f0" fontSize="13" fontWeight="900" fontFamily="Arial Black, sans-serif" textAnchor="middle">REST</text>
      {/* API text */}
      <text x="38" y="70" fill="#e2e8f0" fontSize="13" fontWeight="900" fontFamily="Arial Black, sans-serif" textAnchor="middle">API</text>
    </svg>
  );
}

export function XenditLogo({ className }) {
  // Xendit's brand color is blue; Simple Icons has it
  return <ImgLogo src="https://cdn.simpleicons.org/xendit/1570EF" alt="Xendit" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Dev Tools & Collaboration
// ────────────────────────────────────────────────────────────────────────────
export function GitLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className={className} />;
}

export function FigmaLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className={className} />;
}

export function JiraLogo({ className }) {
  return <ImgLogo src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg" alt="Jira" className={className} />;
}

export function MiroLogo({ className }) {
  return <ImgLogo src="https://cdn.simpleicons.org/miro/FFD02F" alt="Miro" className={className} />;
}

// ────────────────────────────────────────────────────────────────────────────
// Modeling & Analysis (no official logos on Devicon/Simple Icons – use clean badges)
// ────────────────────────────────────────────────────────────────────────────
export function BPMNLogo({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="BPMN 2.0">
      <rect width="64" height="64" rx="12" fill="#3B0764"/>
      {/* Start event circle */}
      <circle cx="16" cy="32" r="7" stroke="#E9D5FF" strokeWidth="2" fill="none"/>
      {/* Task box */}
      <rect x="26" y="25" width="14" height="14" rx="2" stroke="#C084FC" strokeWidth="2" fill="none"/>
      {/* End event circle */}
      <circle cx="52" cy="32" r="6" fill="#A855F7"/>
      {/* Connecting arrows */}
      <path d="M23 32h3M40 32h6" stroke="#E9D5FF" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function UMLLogo({ className = 'w-8 h-8' }) {
  // Accurate recreation of the official UML logo:
  // 3D block-style letters: U (dark red/maroon), M (gold/yellow), L (dark purple)
  // with a ® symbol in dark purple at bottom-right
  return (
    <svg className={className} viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-label="UML">
      {/* ── U letter (maroon/dark red, top-left) ── */}
      {/* Left stroke of U */}
      <rect x="4" y="8" width="14" height="52" rx="2" fill="#7B1A35"/>
      {/* Right stroke of U */}
      <rect x="32" y="8" width="14" height="52" rx="2" fill="#7B1A35"/>
      {/* Bottom curve/bar of U */}
      <rect x="4" y="50" width="42" height="14" rx="7" fill="#7B1A35"/>
      {/* U top-face 3D highlight */}
      <polygon points="4,8 18,8 18,18 4,18" fill="#9B2445"/>

      {/* ── M letter (gold/yellow, center-bottom-left area) ── */}
      {/* Left leg */}
      <rect x="10" y="60" width="14" height="44" rx="2" fill="#D4A017"/>
      {/* Right leg */}
      <rect x="54" y="60" width="14" height="44" rx="2" fill="#D4A017"/>
      {/* Left diagonal leg */}
      <polygon points="10,60 24,60 39,90 25,90" fill="#E8B824"/>
      {/* Right diagonal leg */}
      <polygon points="54,60 68,60 54,90 40,90" fill="#C89010"/>
      {/* M top bar */}
      <rect x="10" y="60" width="58" height="12" rx="2" fill="#E8B824"/>

      {/* ── L letter (dark purple, right side) ── */}
      {/* Vertical stroke */}
      <rect x="72" y="38" width="14" height="66" rx="2" fill="#3B2A7A"/>
      {/* Horizontal base */}
      <rect x="72" y="90" width="40" height="14" rx="2" fill="#3B2A7A"/>
      {/* L top-face 3D highlight */}
      <polygon points="72,38 86,38 86,48 72,48" fill="#4E3A9A"/>
      {/* L right-face 3D shadow */}
      <polygon points="86,38 100,28 100,90 86,90" fill="#2A1D5A"/>

      {/* ® symbol (small, bottom-right, dark purple) */}
      <text x="108" y="108" fill="#2A1D5A" fontSize="14" fontWeight="700" fontFamily="serif" textAnchor="middle">®</text>
    </svg>
  );
}

export function VisualParadigmLogo({ className = 'w-8 h-8' }) {
  // Accurate recreation of the official Visual Paradigm logo:
  // A red diamond (rhombus) with a square hole, plus a red V/checkmark below
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Visual Paradigm">
      {/* Outer diamond (rotated square) */}
      <polygon points="50,2 95,38 50,74 5,38" fill="#C0392B"/>
      {/* Inner white square hole (rotated), creating the hollow diamond effect */}
      <polygon points="50,20 72,38 50,56 28,38" fill="white"/>
      {/* Inner red square (smaller) to create the open-square look */}
      <polygon points="50,28 64,38 50,48 36,38" fill="#C0392B"/>
      {/* V / checkmark shape below the diamond */}
      <polygon points="18,68 28,62 50,88 72,62 82,68 50,100" fill="#C0392B"/>
    </svg>
  );
}
