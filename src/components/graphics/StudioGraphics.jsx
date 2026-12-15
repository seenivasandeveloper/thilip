import { motion, useReducedMotion } from "framer-motion";

/**
 * Animated 3-Colour Concept SVG Icons & Diagrams
 * Color 1: White/Soft Cloud (#FFFFFF / #F6F8FC)
 * Color 2: Primary Cobalt (#0B57D0 / #D3E3FD)
 * Color 3: Complementary Coral-Amber (#FF6D3F / #FFF0EB)
 */

export function BrandLogoSvg() {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      whileHover={{ rotate: 90, scale: 1.1 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="10" height="10" rx="3" fill="#0B57D0" />
      <circle cx="17" cy="7" r="5" fill="#FF6D3F" />
      <circle cx="7" cy="17" r="5" fill="#D3E3FD" />
      <rect x="12" y="12" width="10" height="10" rx="3" fill="#0B57D0" />
    </motion.svg>
  );
}

export function VaptShieldSvg({ className = "h-10 w-10" }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      whileHover={{ scale: 1.12, rotate: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#D3E3FD" />
      <path d="M20 8L30 12V20C30 26.2 25.6 30.8 20 33C14.4 30.8 10 26.2 10 20V12L20 8Z" fill="#0B57D0" />
      <motion.path
        d="M16 20.5L18.8 23.2L24.5 17"
        stroke="#FF6D3F"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

export function ApiKeySvg({ className = "h-10 w-10" }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      whileHover={{ scale: 1.12, rotate: 6 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#FFF0EB" />
      <circle cx="15" cy="20" r="5" fill="#FF6D3F" />
      <circle cx="15" cy="20" r="2" fill="#FFFFFF" />
      <path d="M20 20H30M26 20V24M30 20V23" stroke="#0B57D0" strokeWidth="2.6" strokeLinecap="round" />
    </motion.svg>
  );
}

export function PacketEyeSvg({ className = "h-10 w-10" }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      whileHover={{ scale: 1.12 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#F6F8FC" />
      <motion.path
        d="M8 21H13L16.5 13L21 27L25 18L28 21H32"
        stroke="#0B57D0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
      <circle cx="29" cy="12" r="3" fill="#FF6D3F" className="animate-svg-pulse" />
    </motion.svg>
  );
}

export function ChainDiagramSvg() {
  return (
    <svg viewBox="0 0 420 124" fill="none" className="w-full" aria-hidden="true">
      <rect x="8" y="22" width="76" height="78" rx="16" fill="#F6F8FC" stroke="#D3E3FD" strokeWidth="1.5" />
      <rect x="22" y="38" width="48" height="6" rx="3" fill="#0B57D0" />
      <rect x="22" y="50" width="36" height="6" rx="3" fill="#D3E3FD" />
      <rect x="22" y="62" width="42" height="6" rx="3" fill="#D3E3FD" />
      <rect x="22" y="76" width="32" height="10" rx="5" fill="#FFF0EB" />

      <path d="M84 61H130" stroke="#0B57D0" strokeWidth="2.5" className="animate-svg-flow" />

      <circle cx="168" cy="61" r="36" fill="#0B57D0" />
      <circle cx="168" cy="61" r="41" stroke="#FF6D3F" strokeOpacity="0.4" strokeWidth="1.5" className="animate-svg-pulse" />
      <text x="168" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono" fontWeight="600">
        SHA-256
      </text>
      <text x="168" y="71" textAnchor="middle" fill="#D3E3FD" fontSize="9" fontFamily="IBM Plex Mono">
        DIGEST
      </text>

      <path d="M204 61H248" stroke="#FF6D3F" strokeWidth="2.5" className="animate-svg-flow" />

      <rect x="248" y="20" width="74" height="82" rx="16" fill="#F6F8FC" stroke="#D3E3FD" strokeWidth="1.5" />
      <rect x="260" y="34" width="50" height="16" rx="8" fill="#FFF0EB" />
      <text x="285" y="45" textAnchor="middle" fill="#FF6D3F" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="600">
        BLK #1
      </text>
      <rect x="260" y="58" width="50" height="6" rx="3" fill="#D3E3FD" />
      <rect x="260" y="70" width="38" height="6" rx="3" fill="#D3E3FD" />
      <rect x="260" y="82" width="44" height="8" rx="4" fill="#0B57D0" />

      <path d="M322 61H350" stroke="#0B57D0" strokeWidth="2.5" className="animate-svg-flow" />

      <path d="M380 27L406 37V60C406 77 395 90 380 96C365 90 354 77 354 60V37L380 27Z" fill="#FF6D3F" />
      <path d="M370 61L377 68L391 53" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ToolSvgIcon({ toolKey, className = "h-10 w-10" }) {
  switch (toolKey) {
    case "Burp Suite":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#FFF0EB" />
          <path d="M20 9V15L13 20H20V31L27 20H20" stroke="#FF6D3F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "OWASP ZAP":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#D3E3FD" />
          <path d="M22 9L13 21H20L18 31L27 19H20L22 9Z" fill="#0B57D0" />
        </svg>
      );
    case "Nessus":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#D3E3FD" />
          <circle cx="20" cy="20" r="9" fill="#0B57D0" />
          <circle cx="20" cy="20" r="4" fill="#FF6D3F" />
        </svg>
      );
    case "Nmap (NSE)":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#F6F8FC" />
          <circle cx="20" cy="20" r="10" stroke="#0B57D0" strokeWidth="2" />
          <path d="M20 20L27 13" stroke="#FF6D3F" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="2.5" fill="#0B57D0" />
        </svg>
      );
    case "Wireshark":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#D3E3FD" />
          <path d="M10 27C13 15 21 11 27 11C24 17 25 22 30 27H10Z" fill="#0B57D0" />
        </svg>
      );
    case "Metasploit":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#FFF0EB" />
          <path d="M20 8L30 12V21C30 26.5 25.5 30.5 20 32.5C14.5 30.5 10 26.5 10 21V12L20 8Z" fill="#0B57D0" />
          <path d="M14.5 24V15.5L20 20.5L25.5 15.5V24" stroke="#FF6D3F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Postman":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#FFF0EB" />
          <path d="M11 20L28 12L22 29L18 22L11 20Z" fill="#FF6D3F" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect width="40" height="40" rx="12" fill="#D3E3FD" />
          <path d="M15 15L10 20L15 25M25 15L30 20L25 25M21 13L19 27" stroke="#0B57D0" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function CertSealSvg({ issuer, className = "h-11 w-11" }) {
  const isOracle = issuer.toLowerCase() === "oracle";
  return (
    <motion.svg
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.12 }}
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="14" fill={isOracle ? "#FFF0EB" : "#D3E3FD"} />
      <circle cx="22" cy="19" r="10" fill={isOracle ? "#FF6D3F" : "#0B57D0"} />
      <circle cx="22" cy="19" r="4.5" fill="#FFFFFF" />
      <path d="M17 28L15 37L22 33.5L29 37L27 28" fill={isOracle ? "#0B57D0" : "#FF6D3F"} />
    </motion.svg>
  );
}

/**
 * Interactive Hero Cybersecurity Radar, Network Nodes & AppSec Shield SVG.
 */
export function HeroCyberShieldSvg({ className = "h-[310px] w-[310px] sm:h-[350px] sm:w-[350px]" }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 360 360"
      fill="none"
      className={className}
      whileHover={prefersReduced ? undefined : { scale: 1.04 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      role="img"
      aria-label="Animated Cybersecurity VAPT Radar and AppSec Shield"
    >
      <defs>
        <radialGradient id="heroShieldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="65%" stopColor="#D3E3FD" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0B57D0" stopOpacity="0.08" />
        </radialGradient>
        <linearGradient id="radarArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6D3F" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0B57D0" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Outer Dashed Telemetry Ring */}
      <motion.circle
        cx="180"
        cy="180"
        r="146"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={prefersReduced ? undefined : { duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "180px 180px" }}
      />

      {/* Middle Rotating Radar Sweep Arc */}
      <motion.g
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={prefersReduced ? undefined : { duration: 7, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "180px 180px" }}
      >
        <circle
          cx="180"
          cy="180"
          r="116"
          stroke="#FFFFFF"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <path
          d="M180 64 A116 116 0 0 1 286 132"
          stroke="url(#radarArcGrad)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="286" cy="132" r="4.5" fill="#FF6D3F" />
      </motion.g>

      {/* Flowing Network Packet Traces to 4 Perimeter Nodes */}
      <path d="M180 180 L76 98" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" className="animate-svg-flow" />
      <path d="M180 180 L284 98" stroke="#FFF0EB" strokeOpacity="0.85" strokeWidth="1.8" className="animate-svg-flow" />
      <path d="M180 180 L76 262" stroke="#D3E3FD" strokeOpacity="0.85" strokeWidth="1.8" className="animate-svg-flow" />
      <path d="M180 180 L284 262" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" className="animate-svg-flow" />

      {/* 4 Animated Security Perimeter Nodes */}
      {[
        { cx: 76, cy: 98, fill: "#FFFFFF", dot: "#0B57D0", delay: 0 },
        { cx: 284, cy: 98, fill: "#FFF0EB", dot: "#FF6D3F", delay: 0.4 },
        { cx: 76, cy: 262, fill: "#D3E3FD", dot: "#0B57D0", delay: 0.8 },
        { cx: 284, cy: 262, fill: "#FFFFFF", dot: "#FF6D3F", delay: 1.2 }
      ].map((n, idx) => (
        <motion.g
          key={idx}
          animate={prefersReduced ? undefined : { scale: [1, 1.14, 1] }}
          transition={prefersReduced ? undefined : { duration: 2.4, delay: n.delay, repeat: Infinity }}
          style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
        >
          <circle cx={n.cx} cy={n.cy} r="14" fill={n.fill} />
          <circle cx={n.cx} cy={n.cy} r="5.5" fill={n.dot} />
        </motion.g>
      ))}

      {/* Pulsing Inner Shield Halo */}
      <circle
        cx="180"
        cy="180"
        r="86"
        fill="url(#heroShieldGlow)"
        className="animate-svg-pulse"
      />

      {/* Centerpiece AppSec Shield */}
      <motion.g
        animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
        transition={prefersReduced ? undefined : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M180 106L238 130V176C238 214 213 243 180 256C147 243 122 214 122 176V130L180 106Z"
          fill="#FFFFFF"
          stroke="#0B57D0"
          strokeWidth="3.5"
        />
        <path
          d="M180 118L226 137V175C226 205 206 229 180 240C154 229 134 205 134 175V137L180 118Z"
          fill="#F6F8FC"
        />

        {/* Animated Security Padlock + Verified Check */}
        <rect x="157" y="168" width="46" height="36" rx="9" fill="#0B57D0" />
        <path
          d="M167 168V157C167 149.8 172.8 144 180 144C187.2 144 193 149.8 193 157V168"
          stroke="#FF6D3F"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M171 186L177 192L190 179"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        />
      </motion.g>
    </motion.svg>
  );
}
