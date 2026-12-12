# On-Page SEO & Structured Data Specification

Search engine optimization, semantic HTML, social preview metadata, and JSON-LD schema blueprint for **Thiliphaaran KGM**'s Cybersecurity & Application Security portfolio.

---

## 1. Core Target Keywords

- Primary: `Thiliphaaran KGM`, `Cybersecurity Engineer Portfolio`, `Application Security Engineer India`
- Secondary: `VAPT Analyst Coimbatore`, `OWASP Top 10 Penetration Tester`, `REST API Security Testing`, `SHA-256 Blockchain File Integrity Checker`

---

## 2. Document Head & Meta Tags (`index.html`)

```html
<title>Thiliphaaran KGM | Cybersecurity &amp; Application Security Engineer (VAPT)</title>
<meta
  name="description"
  content="Portfolio of Thiliphaaran KGM, Cybersecurity & Application Security Engineer (B.E. CSE Cyber Security, 2026) specializing in VAPT, OWASP Top 10, REST API Security, and SHA-256 Blockchain Integrity."
/>
<meta name="author" content="Thiliphaaran KGM" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://thiliphaaran.github.io/" />

<!-- Open Graph (LinkedIn / WhatsApp / Slack previews) -->
<meta property="og:type" content="website" />
<meta property="og:title" content="Thiliphaaran KGM — Cybersecurity & Application Security Engineer" />
<meta
  property="og:description"
  content="Explore VAPT engagements, OWASP Top 10 assessments, REST API fuzzing, and an interactive SHA-256 + Blockchain File Integrity Lab."
/>
<meta property="og:url" content="https://thiliphaaran.github.io/" />
<meta property="og:image" content="https://thiliphaaran.github.io/images/og-preview.png" />

<!-- Twitter / X Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Thiliphaaran KGM — AppSec & VAPT Portfolio" />
<meta
  name="twitter:description"
  content="VAPT, OWASP Top 10 remediation, REST API security testing, and SHA-256 Blockchain integrity projects."
/>
<meta name="twitter:image" content="https://thiliphaaran.github.io/images/og-preview.png" />
```

*(Update `canonical`, `og:url`, and `og:image` with your final custom domain or GitHub Pages URL before deploying.)*

---

## 3. Semantic Heading Hierarchy & Content SEO

- **Single `<h1>`:** Reserved exclusively for the Hero Name / Primary Headline (`Thiliphaaran KGM — Cybersecurity & Application Security Engineer`).
- **`<h2>` Section Landmarks:** `About`, `Featured Security Projects`, `Interactive SHA-256 + Blockchain Lab`, `Internship Experience`, `Technical Arsenal`, `Verified Certifications & Education`, `Contact & ATS Resume`.
- **`<h3>` Card Titles:** Individual projects, internships (**CodeSpade**, **Novitech**), and skill categories.
- **Image `alt` Attributes:** Descriptive `alt` text on the Hero portrait (`alt="Thiliphaaran KGM — Application Security and VAPT Engineer"`) and any project screenshots.
- **Crawlable Initial HTML:** Keep core text content rendered directly in the DOM (avoid hiding primary bio, projects, or experience behind closed JS-only accordions on initial render).

---

## 4. JSON-LD Structured Data (`Person` Schema)

Embed inside `<head>` in `index.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Thiliphaaran KGM",
  "jobTitle": "Cybersecurity and Application Security Engineer",
  "url": "https://thiliphaaran.github.io/",
  "email": "mailto:smartthilip2004@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "addressCountry": "IN"
  },
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "Dhanalakshmi Srinivasan College of Engineering"
  },
  "sameAs": [
    "https://github.com/thiliphaaran",
    "https://linkedin.com/in/thiliphaaran"
  ],
  "knowsAbout": [
    "Vulnerability Assessment and Penetration Testing (VAPT)",
    "Application Security",
    "OWASP Top 10",
    "REST API Security Testing",
    "Burp Suite",
    "Wireshark",
    "SHA-256 Cryptography"
  ]
}
</script>
```

---

## 5. Crawlability Assets (`public/`)

- **`public/robots.txt`:**
  ```text
  User-agent: *
  Allow: /
  Sitemap: https://thiliphaaran.github.io/sitemap.xml
  ```
- **`public/sitemap.xml`:** Single-page URL `<loc>https://thiliphaaran.github.io/</loc>` with `<lastmod>` updated on each release.
- **`public/images/og-preview.png`:** `1200x630px` clean social share card showing name, title, and key focus areas.
