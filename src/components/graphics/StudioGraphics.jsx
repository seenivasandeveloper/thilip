import { motion } from "framer-motion";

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
