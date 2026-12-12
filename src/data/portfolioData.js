export const PROFILE = {
  name: "THILIPHAARAN KGM",
  displayName: "Thiliphaaran KGM",
  role: "Cybersecurity & Application Security Engineer",
  degreeLine: "B.E. CSE Cyber Security, 2022–2026",
  location: "Coimbatore, Tamil Nadu, India",
  shortLocation: "Coimbatore, India",
  email: "smartthilip2004@gmail.com",
  phone: "+91 9600211531",
  linkedin: "https://linkedin.com/in/thiliphaaran",
  github: "https://github.com/thiliphaaran",
  statusBadge: "STATUS: OPEN TO VAPT & APPSEC ROLES",
  heroImage: "/images/thiliphaaran-hero.png",
  avatarImage: "/images/thiliphaaran-avatar.png"
};

export const ROTATING_ROLES = [
  "Application Security Engineer",
  "VAPT & OWASP Top 10 Specialist",
  "REST API Security Tester",
  "Network Packet Analyst",
  "SHA-256 & Blockchain Developer"
];

export const HERO_FLOATING_ROLES = [
  {
    id: "vapt",
    label: "OWASP Top 10",
    detail: "Black/grey-box VAPT: SQLi, XSS & Broken Auth via Burp Suite & OWASP ZAP",
    posClass: "top-3 -left-2 sm:left-0",
    floatClass: "animate-float-slow"
  },
  {
    id: "api",
    label: "REST API Security",
    detail: "BOLA/IDOR, JWT auditing & parameter fuzzing in Postman & Burp Intruder",
    posClass: "top-14 -right-2 sm:right-0",
    floatClass: "animate-float-med"
  },
  {
    id: "network",
    label: "Packet Analysis",
    detail: "Wireshark PCAP dissection & Nmap NSE enumeration across TCP/UDP/ARP/DNS",
    posClass: "bottom-24 -left-3 sm:-left-4",
    floatClass: "animate-float-med"
  },
  {
    id: "crypto",
    label: "SHA-256 & Chain",
    detail: "Tamper-evident file integrity hashing anchored to immutable ledger blocks",
    posClass: "bottom-14 -right-2 sm:-right-3",
    floatClass: "animate-float-slow"
  },
  {
    id: "cvss",
    label: "CVSS v3.1 & Fix",
    detail: "Actionable PoC reporting & developer patch verification",
    posClass: "-bottom-3 left-1/2 -translate-x-1/2",
    floatClass: "animate-float-slow"
  }
];

export const HERO_METRICS = [
  { label: "B.E. CyberSec CGPA", value: 8.0, decimals: 1, suffix: "" },
  { label: "Security Internships", value: 2, decimals: 0, suffix: "" },
  { label: "IBM & Oracle Certs", value: 3, decimals: 0, suffix: "+" }
];

export const TOOLBELT = [
  "Burp Suite",
  "OWASP ZAP",
  "Nmap (NSE)",
  "Wireshark",
  "Nessus",
  "Metasploit",
  "Postman API",
  "Kali Linux",
  "SHA-256 & Blockchain",
  "TCP/IP · TLS/SSL"
];

export const TARGET_ROLES = [
  "Vulnerability Assessment & Penetration Testing (VAPT) Analyst",
  "Application Security (AppSec) Engineer",
  "Cybersecurity Intern / Graduate Security Analyst"
];

export const INQUIRY_CATEGORIES = [
  "Full-Time VAPT / AppSec Opportunity",
  "Cybersecurity Internship / Trainee Role",
  "Project Collaboration (Blockchain / Security)",
  "General Networking"
];

export const VAPT_STACK_CARDS = [
  {
    step: "01 · Recon & Surface",
    title: "Attack Surface & Packet Mapping",
    summary:
      "Network discovery with Nmap (NSE) and live Wireshark packet dissection to isolate exposed endpoints, cleartext protocols, and ARP anomalies.",
    tags: ["Nmap NSE", "Wireshark", "TCP/IP & DNS"]
  },
  {
    step: "02 · Exploitation",
    title: "Manual & Automated Web / API VAPT",
    summary:
      "HTTP interception in Burp Suite Proxy/Repeater and OWASP ZAP targeting SQLi, XSS, CSRF, BOLA/IDOR, and JWT misconfigurations.",
    tags: ["Burp Suite", "OWASP Top 10", "Postman Fuzzing"]
  },
  {
    step: "03 · Risk Scoring",
    title: "CVSS v3.1 & PoC Documentation",
    summary:
      "Drafting structured vulnerability assessment reports with reproducible proof-of-concept steps, severity scoring, and business impact.",
    tags: ["CVSS v3.1", "PoC Exploits", "OWASP ASVS"]
  },
  {
    step: "04 · Hardening",
    title: "Remediation & Integrity Verification",
    summary:
      "Partnering with developers during patch retesting and engineering SHA-256 + Blockchain tamper-evident audit trails.",
    tags: ["Patch Retesting", "SHA-256", "Blockchain"]
  }
];

export const PROJECTS = [
  {
    id: "integrity",
    category: "Blockchain & Cryptography",
    meta: "Role: Partnership & Developer",
    title: "File Integrity Checker Using SHA-256 and Blockchain",
    summary:
      "Developed a tamper-evident file integrity verification system combining SHA-256 cryptographic hashing with decentralized Blockchain immutability to detect unauthorized file modifications and preserve verifiable audit trails.",
    highlights: [
      "Generates unique 256-bit cryptographic fingerprints per file.",
      "Anchors baseline hashes to immutable ledger blocks for zero-trust comparison."
    ],
    remediation: [
      "Deterministic client/server SHA-256 digest verification before deployment.",
      "Immutable prevHash block linkage preventing silent audit log tampering."
    ],
    tags: ["SHA-256", "Blockchain", "Python"],
    hasSimulator: true
  },
  {
    id: "webapp",
    category: "Web AppSec / OWASP Top 10",
    meta: "Manual & Automated Testing",
    title: "Web Application Vulnerability Assessment",
    summary:
      "Performed end-to-end manual and automated security testing on target web applications to uncover critical SQL Injection (SQLi), Cross-Site Scripting (XSS), and broken authentication vulnerabilities.",
    highlights: [
      "Intercepted and manipulated HTTP requests using Burp Suite Proxy & Repeater.",
      "Delivered detailed PoC reports mapped to secure coding remediation patterns."
    ],
    remediation: [
      "Parameterized SQL queries to neutralize injection vectors.",
      "Context-aware output encoding & strict CSP headers against XSS."
    ],
    tags: ["Burp Suite", "OWASP ZAP", "SQLi & XSS"]
  },
  {
    id: "api",
    category: "API Security Testing",
    meta: "JSON & Auth Fuzzing",
    title: "API Security Testing Using Postman & Burp Suite",
    summary:
      "Evaluated RESTful API endpoints for authentication bypass, broken object-level authorization (BOLA/IDOR), and improper input validation across JSON payloads.",
    highlights: [
      "Validated token handling, session expiration, and role-based access controls.",
      "Generated comprehensive API security assessment reports for engineering teams."
    ],
    remediation: [
      "Enforced object-level ownership checks on every resource endpoint.",
      "Strict JWT algorithm pinning, short expiry, and rate-limit enforcement."
    ],
    tags: ["Postman", "Burp Intruder", "OWASP API Top 10"]
  },
  {
    id: "wireshark",
    category: "Network Defense & PCAP",
    meta: "Packet Forensics",
    title: "Network Traffic Analysis with Wireshark",
    summary:
      "Captured and dissected live network packet streams to identify anomalous protocols, suspicious ARP traffic patterns, cleartext transmissions, and potential intrusion indicators.",
    highlights: [
      "Filtered TCP/UDP/ARP/DNS flows to isolate abnormal host behaviors.",
      "Authored traffic analysis reports supporting network monitoring & incident triage."
    ],
    remediation: [
      "Dynamic ARP inspection and encrypted TLS 1.3 transport enforcement.",
      "Baseline anomaly alerting on unexpected DNS/outbound port flows."
    ],
    tags: ["Wireshark", "ARP / TCP-IP", "Incident Analysis"]
  }
];

export const INTERNSHIPS = [
  {
    company: "CodeSpade",
    role: "Penetration Testing Intern",
    period: "March 2025",
    location: "Coimbatore / Remote",
    domain: "Offensive Security & VAPT",
    bullets: [
      "Conducted comprehensive vulnerability assessments on web applications to identify security weaknesses and OWASP Top 10 vulnerabilities.",
      "Collaborated directly with development teams to support vulnerability remediation and strengthen overall application security posture.",
      "Prepared structured technical documentation and security assessment reports with clear remediation recommendations."
    ],
    tags: ["Burp Suite", "OWASP Top 10", "VAPT Reporting", "Remediation Verification"]
  },
  {
    company: "Novitech",
    role: "Cybersecurity Intern",
    period: "December 2024",
    location: "Coimbatore / Remote",
    domain: "Security Analysis & Hardening",
    bullets: [
      "Assisted in continuous monitoring of application security issues and performing structured security analysis activities.",
      "Supported implementation of defensive security measures to strengthen system and web application protection.",
      "Participated in vulnerability assessment and reporting processes for internal security reviews."
    ],
    tags: ["Security Monitoring", "Nessus", "Risk Analysis", "Internal Audits"]
  }
];

export const SKILL_GROUPS = [
  {
    key: "domains",
    title: "Security Domains",
    items: [
      {
        name: "Vulnerability Assessment (VAPT)",
        usage: "Executed black-box & grey-box VAPT engagements during CodeSpade internship."
      },
      {
        name: "Web Application Security",
        usage: "Tested authentication, session management, and input validation across web apps."
      },
      {
        name: "OWASP Top 10",
        usage: "Identified SQLi, XSS, CSRF, and Broken Access Control with PoC remediation."
      },
      {
        name: "REST API Security Testing",
        usage: "Audited JSON endpoints for BOLA/IDOR, JWT flaws, and rate limiting."
      },
      {
        name: "SQL Injection & XSS",
        usage: "Manual payload crafting in Burp Repeater & SQLMap verification."
      },
      {
        name: "Network Security",
        usage: "Endpoint scanning, ARP/DNS anomaly triage, and asset hardening."
      }
    ]
  },
  {
    key: "tools",
    title: "Security & Testing Tools",
    items: [
      {
        name: "Burp Suite",
        usage: "Proxy interception, Repeater tampering, and Intruder parameter fuzzing."
      },
      {
        name: "OWASP ZAP",
        usage: "Automated active/passive web application scanning & spidering."
      },
      {
        name: "Nessus",
        usage: "Vulnerability scanning & compliance reporting at Novitech."
      },
      {
        name: "Nmap (NSE)",
        usage: "Port discovery, service fingerprinting, and NSE vulnerability checks."
      },
      {
        name: "Wireshark",
        usage: "PCAP stream dissection across TCP, UDP, ARP, and DNS flows."
      },
      {
        name: "Metasploit",
        usage: "Controlled exploit verification and PoC validation."
      },
      {
        name: "Postman",
        usage: "REST API collection auditing, auth header tampering & payload tests."
      },
      {
        name: "Kali Linux",
        usage: "Primary offensive testing & security tooling environment."
      }
    ]
  },
  {
    key: "systems",
    title: "Systems, Scripting & Cryptography",
    items: [
      {
        name: "Python",
        usage: "Security automation scripts and SHA-256 integrity verification tooling."
      },
      {
        name: "Bash Scripting",
        usage: "Linux task automation, log parsing, and scan orchestration."
      },
      {
        name: "Linux Administration",
        usage: "System hardening, permissions, service auditing & log analysis."
      },
      {
        name: "SHA-256 Hashing",
        usage: "256-bit cryptographic fingerprinting for tamper-evident file checks."
      },
      {
        name: "Blockchain Integrity",
        usage: "Immutable ledger anchoring with chained prevHash verification."
      },
      {
        name: "TCP/IP & HTTP/S · TLS/SSL",
        usage: "Deep protocol analysis across HTTP/HTTPS, DNS, ARP, and TLS flows."
      }
    ]
  }
];

export const CORE_STRENGTHS = [
  { name: "Analytical Thinking", tip: "Isolating root causes in complex exploit chains and PCAPs" },
  { name: "Problem-Solving", tip: "Mapping OWASP vulnerabilities to practical developer fixes" },
  { name: "Attention to Detail", tip: "Catching single-byte integrity drift & edge-case API flaws" },
  { name: "Team Collaboration", tip: "Partnering with developers during patch verification" }
];

export const CERTIFICATIONS = [
  {
    name: "IBM Ethical Hacking & Network Security Certification",
    issuer: "IBM",
    topics: ["Ethical Hacking Methodology", "Network Reconnaissance", "Vulnerability Exploitation & Defense"]
  },
  {
    name: "IBM Cybersecurity Fundamentals Certification",
    issuer: "IBM",
    topics: ["Security Governance & Risk", "Threat Landscape & Controls", "Incident Response Foundations"]
  },
  {
    name: "Oracle Security and Database Management Certification",
    issuer: "Oracle",
    topics: ["Database Access Controls", "Query & Schema Protection", "Enterprise Data Security"]
  }
];

export const EDUCATION = [
  {
    degree: "B.E. in Computer Science Engineering (Cyber Security)",
    school: "Dhanalakshmi Srinivasan College of Engineering, Coimbatore",
    period: "2022 – 2026",
    score: "CGPA: 8.0 / 10"
  },
  {
    degree: "Higher Secondary Education",
    school: "Tamil Nadu State Board",
    period: "Completed 2022",
    score: "Grade 12: 80% | Grade 10: 80%"
  }
];
