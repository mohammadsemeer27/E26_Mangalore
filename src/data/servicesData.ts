export interface ServiceSubcategory {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  accentColor: string;
  headline: string;
  visionOverview: string;
  timelineEstimate: string;
  subcategories: ServiceSubcategory[];
  stack: string[];
  relatedStudyId?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web-software',
    slug: 'web-software-development',
    number: '01',
    title: 'Web & Software Development',
    shortTitle: 'Web & Software',
    accentColor: '#0ea5e9',
    headline: 'Custom websites, SaaS platforms, ERP/CRM systems & mobile engineering built to scale.',
    visionOverview:
      'From high-speed corporate websites and ecommerce storefronts to enterprise software, SaaS architecture, and continuous vulnerability patching, E26 Media engineers reliable digital products built around real business operations.',
    timelineEstimate: '3 – 12 Weeks',
    subcategories: [
      {
        id: 'website-development',
        title: 'Website Development',
        description:
          'Fast, mobile-first corporate websites built in React, Next.js, and modern headless stacks engineered for trust and conversion.',
        tags: ['React / Next.js', 'Sub-Second'],
      },
      {
        id: 'custom-software-development',
        title: 'Custom Software Development',
        description:
          'Bespoke desktop, cloud, and operational software shaped around your exact workflows and internal team processes.',
        tags: ['Tailored Logic', 'TypeScript'],
      },
      {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        description:
          'Cross-platform Flutter, React Native, and native Android/iOS mobile applications published smoothly to Play Store & App Store.',
        tags: ['Android & iOS', 'Flutter'],
      },
      {
        id: 'e-commerce-development',
        title: 'E-commerce Development',
        description:
          'High-converting online stores with inventory sync, smooth checkout flows, multi-currency pricing, and payment gateways.',
        tags: ['Online Store', 'Checkout'],
      },
      {
        id: 'web-application-development',
        title: 'Web Application Development',
        description:
          'Interactive client portals, booking consoles, and dynamic cloud web apps engineered for multi-user concurrency.',
        tags: ['Full Stack', 'Cloud APIs'],
      },
      {
        id: 'enterprise-software-solutions',
        title: 'Enterprise Software Solutions',
        description:
          'Scalable multi-branch enterprise platforms with role-based permissions, audit trails, and high-availability backends.',
        tags: ['Enterprise', 'RBAC'],
      },
      {
        id: 'erp-crm-development',
        title: 'ERP & CRM Development',
        description:
          'Unified billing, supply chain, lead tracking, and warehouse ERP modules replacing fragmented manual spreadsheets.',
        tags: ['ERP & CRM', 'PostgreSQL'],
      },
      {
        id: 'saas-product-development',
        title: 'SaaS Product Development',
        description:
          'Multi-tenant SaaS MVPs and commercial platforms complete with subscription billing, analytics, and tenant isolation.',
        tags: ['Multi-Tenant', 'SaaS MVP'],
      },
      {
        id: 'vulnerability-patching',
        title: 'Vulnerability Patching',
        description:
          'Continuous dependency audits, zero-day security hotfixes, server hardening, and codebase patch cycles for production apps.',
        tags: ['Security Patch', 'SLA Guard'],
      },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Flutter', 'Node.js', 'PostgreSQL'],
    relatedStudyId: 'mmart-pos',
  },
  {
    id: 'ai-data-automation',
    slug: 'ai-data-automation',
    number: '02',
    title: 'AI, Data & Automation',
    shortTitle: 'AI & Automation',
    accentColor: '#eab308',
    headline: 'Autonomous AI assistants, predictive intelligence & automated workflows.',
    visionOverview:
      'We deploy practical AI, machine learning, and business intelligence pipelines that qualify leads round-the-clock on WhatsApp and web, automate manual office workflows, and turn operational metrics into actionable forecasts.',
    timelineEstimate: '3 – 8 Weeks',
    subcategories: [
      {
        id: 'ai-automation',
        title: 'AI Automation',
        description:
          'End-to-end AI workflow orchestration automating repetitive data entry, routing, alerts, and customer follow-ups.',
        tags: ['Workflow AI', 'Zero Manual'],
      },
      {
        id: 'ai-ml-solutions',
        title: 'AI & Machine Learning Solutions',
        description:
          'Custom ML classification, recommendation, OCR extraction, and domain-specific intelligent models deployed in production.',
        tags: ['Machine Learning', 'Python'],
      },
      {
        id: 'ai-chatbots-assistants',
        title: 'AI Chatbots & Virtual Assistants',
        description:
          '24/7 WhatsApp Business and website AI concierges grounded in your catalog, FAQs, and booking rules.',
        tags: ['WhatsApp AI', 'OpenAI LLM'],
      },
      {
        id: 'business-process-automation',
        title: 'Business Process Automation',
        description:
          'Automated approvals, invoice generation, webhook syncs, and cross-tool triggers bridging ERP, CRM, and messaging.',
        tags: ['BPA Pipelines', 'Webhooks'],
      },
      {
        id: 'data-analytics-bi',
        title: 'Data Analytics & Business Intelligence',
        description:
          'Live executive BI dashboards unifying sales, inventory, and marketing metrics into clear real-time KPIs.',
        tags: ['Live BI', 'KPI Charts'],
      },
      {
        id: 'data-science-predictive',
        title: 'Data Science & Predictive Analytics',
        description:
          'Demand forecasting, churn modeling, and pricing intelligence built on clean historical operational datasets.',
        tags: ['Forecasting', 'Data Science'],
      },
      {
        id: 'ai-powered-business',
        title: 'AI-Powered Business Solutions',
        description:
          'Bespoke internal AI copilots tailored for healthcare, retail, real estate, and logistics leadership teams.',
        tags: ['Custom Copilot', 'Enterprise AI'],
      },
    ],
    stack: ['Python', 'OpenAI LLM', 'WhatsApp API', 'RAG Vectors', 'BI Dashboards'],
    relatedStudyId: 'floriva-ai',
  },
  {
    id: 'digital-marketing-branding',
    slug: 'digital-marketing-branding',
    number: '03',
    title: 'Digital Marketing & Branding',
    shortTitle: 'Marketing & Brand',
    accentColor: '#10b981',
    headline: 'Search visibility, visual identity, video storytelling & ROI-tracked growth.',
    visionOverview:
      'Great digital systems deserve consistent market demand. E26 Media combines search engine optimization, brand identity, high-impact motion graphics, and measurable Google & Meta campaigns across India and the UAE.',
    timelineEstimate: 'Ongoing / Campaign Sprints',
    subcategories: [
      {
        id: 'digital-marketing',
        title: 'Digital Marketing',
        description:
          'Integrated multi-channel customer acquisition strategies aligned with quarterly pipeline and revenue milestones.',
        tags: ['Full Funnel', 'Growth'],
      },
      {
        id: 'seo',
        title: 'Search Engine Optimization (SEO)',
        description:
          'Technical, on-page, and local SEO ranking your brand first across Google Search & Maps in Mangalore, Bangalore & Dubai.',
        tags: ['Local SEO', 'Technical SEO'],
      },
      {
        id: 'social-media-marketing',
        title: 'Social Media Marketing',
        description:
          'Platform-native LinkedIn, Instagram, and Facebook content calendars engineered to build brand trust and organic reach.',
        tags: ['Instagram', 'LinkedIn'],
      },
      {
        id: 'branding-visual-identity',
        title: 'Branding & Visual Identity',
        description:
          'Logos, typography systems, color guidelines, and cohesive corporate identities built for digital-first brands.',
        tags: ['Brand System', 'Identity'],
      },
      {
        id: 'graphic-design-creative',
        title: 'Graphic Design & Creative Services',
        description:
          'Campaign posters, pitch decks, product packaging visuals, and ad creatives crafted for high thumb-stop rates.',
        tags: ['Ad Creatives', 'Visual Design'],
      },
      {
        id: 'video-editing-motion',
        title: 'Video Editing & Motion Graphics',
        description:
          'Reels, SaaS product explainers, logo stings, and commercial promo edits built for high audience retention.',
        tags: ['Motion UI', 'Reels & Promo'],
      },
      {
        id: 'performance-marketing-ads',
        title: 'Performance Marketing & Paid Advertising',
        description:
          'Conversion-tracked Google Search and Meta Ads optimized continuously for lower cost-per-lead and higher ROAS.',
        tags: ['Google Ads', 'Meta Ads'],
      },
    ],
    stack: ['Technical SEO', 'Google Ads', 'Meta Ads', 'GA4', 'Motion Design'],
    relatedStudyId: 'almirath-brightleaf',
  },
  {
    id: 'cybersecurity-infosec',
    slug: 'cybersecurity-information-security',
    number: '04',
    title: 'Cybersecurity & Information Security',
    shortTitle: 'Cybersecurity',
    accentColor: '#ef4444',
    headline: 'Proactive threat defense, VAPT audits, SOC monitoring & compliance resilience.',
    visionOverview:
      'Protect critical applications, customer records, and corporate networks around the clock. From penetration testing and firewall architecture to SOC/SIEM telemetry, DLP, and incident forensics, we harden your entire security posture.',
    timelineEstimate: '2 – 8 Weeks / Managed 24/7',
    subcategories: [
      {
        id: 'cyber-consulting',
        title: 'Cybersecurity Consulting & Security Assessment',
        description:
          'Comprehensive posture audits, threat modeling, and practical remediation roadmaps for growing organizations.',
        tags: ['Security Audit', 'Advisory'],
      },
      {
        id: 'vapt',
        title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
        description:
          'Ethical simulated attacks across servers, networks, and applications with clear prioritized fix reports.',
        tags: ['VAPT Report', 'Pen Testing'],
      },
      {
        id: 'web-api-security',
        title: 'Web Application & API Security Testing',
        description:
          'OWASP Top 10 and REST/GraphQL API authorization testing to seal injection, token, and data-exposure risks.',
        tags: ['OWASP', 'API Hardening'],
      },
      {
        id: 'network-firewall',
        title: 'Network Security & Firewall Implementation',
        description:
          'Next-generation perimeter firewalls, VLAN segmentation, VPN tunnels, and intrusion prevention setup.',
        tags: ['NGFW', 'Zero Trust'],
      },
      {
        id: 'endpoint-antivirus',
        title: 'Endpoint Security & Antivirus Solutions',
        description:
          'Centralized EDR & next-gen antivirus protection across employee laptops, workstations, and mobile endpoints.',
        tags: ['EDR', 'Device Guard'],
      },
      {
        id: 'soc-solutions',
        title: 'Security Operations Center (SOC) Solutions',
        description:
          '24/7 continuous threat hunting, anomaly triage, and rapid containment coordinated by security analysts.',
        tags: ['24/7 SOC', 'Threat Hunt'],
      },
      {
        id: 'siem',
        title: 'Security Information & Event Management (SIEM)',
        description:
          'Centralized log aggregation, correlation rules, and automated breach alerts across servers and cloud workloads.',
        tags: ['Log Correlation', 'SIEM'],
      },
      {
        id: 'iam',
        title: 'Identity & Access Management (IAM)',
        description:
          'Single sign-on (SSO), multi-factor authentication (MFA), and least-privilege directory access controls.',
        tags: ['SSO / MFA', 'Zero Trust IAM'],
      },
      {
        id: 'email-anti-phishing',
        title: 'Email Security & Anti-Phishing Solutions',
        description:
          'DMARC/DKIM/SPF enforcement, malicious attachment sandboxing, and targeted anti-phishing filters.',
        tags: ['DMARC / SPF', 'Anti-Phish'],
      },
      {
        id: 'dlp',
        title: 'Data Loss Prevention (DLP)',
        description:
          'Policy-enforced controls preventing unauthorized exfiltration of sensitive financial, client, or IP data.',
        tags: ['Data Guard', 'Policy DLP'],
      },
      {
        id: 'incident-forensics',
        title: 'Incident Response & Digital Forensics',
        description:
          'Rapid breach containment, root-cause timeline reconstruction, and evidence preservation to restore operations fast.',
        tags: ['Forensics', 'Rapid Recovery'],
      },
      {
        id: 'compliance-risk',
        title: 'Cybersecurity Compliance & Risk Management',
        description:
          'Readiness alignment for ISO 27001, SOC 2, GDPR, and regional data protection frameworks.',
        tags: ['ISO 27001', 'Risk Governance'],
      },
    ],
    stack: ['VAPT / OWASP', 'SIEM & SOC', 'NGFW', 'IAM / MFA', 'ISO 27001'],
  },
  {
    id: 'it-infrastructure-integration',
    slug: 'it-infrastructure-system-integration',
    number: '05',
    title: 'IT Infrastructure & System Integration',
    shortTitle: 'IT Infrastructure',
    accentColor: '#6366f1',
    headline: 'Resilient networks, cloud servers, structured cabling, CCTV & disaster recovery.',
    visionOverview:
      'Physical connectivity meets enterprise cloud reliability. Our infrastructure engineers design, cable, deploy, and maintain offices, warehouses, campuses, and hybrid data centers with dependable end-to-end SLA support.',
    timelineEstimate: '1 – 8 Weeks / AMC Support',
    subcategories: [
      {
        id: 'it-infra-design',
        title: 'IT Infrastructure Design & Implementation',
        description:
          'Turnkey office and multi-site IT blueprints spanning compute, switching, storage, and workplace endpoints.',
        tags: ['Turnkey IT', 'Architecture'],
      },
      {
        id: 'network-setup',
        title: 'Network Setup & Configuration',
        description:
          'Managed L2/L3 switching, VLAN routing, QoS policies, and dual-ISP failover configured for uninterrupted speed.',
        tags: ['Routing & VLAN', 'Dual-WAN'],
      },
      {
        id: 'server-installation',
        title: 'Server Installation & Management',
        description:
          'Rack/tower Linux & Windows server provisioning, virtualization clusters, RAID storage, and patch routines.',
        tags: ['Rack Servers', 'Virtualization'],
      },
      {
        id: 'cloud-infra-migration',
        title: 'Cloud Infrastructure & Migration',
        description:
          'Smooth workload migration to AWS, Azure, or hybrid cloud with zero-downtime Docker & CI/CD automation.',
        tags: ['AWS / Azure', 'Cloud Sync'],
      },
      {
        id: 'structured-cabling',
        title: 'Structured Cabling & Fiber Optic Solutions',
        description:
          'Clean Cat6/Cat6A rack dressing, fiber optic backbones, patch panels, and Fluke-tested certification.',
        tags: ['Cat6A / Fiber', 'Rack Setup'],
      },
      {
        id: 'firewall-network-integration',
        title: 'Firewall & Network Security Integration',
        description:
          'Unified perimeter defense hardware seamlessly tied to site-to-site VPNs and multi-branch traffic inspection.',
        tags: ['Site VPN', 'Perimeter'],
      },
      {
        id: 'cctv-surveillance',
        title: 'CCTV Surveillance Systems',
        description:
          'HD IP camera grids, NVR storage retention, night-vision perimeter coverage, and encrypted mobile viewing.',
        tags: ['IP CCTV', 'NVR Cloud'],
      },
      {
        id: 'biometric-access',
        title: 'Biometric & Access Control Integration',
        description:
          'Face, fingerprint, and RFID door controllers synced directly with HR and facility security logs.',
        tags: ['Biometrics', 'RFID Doors'],
      },
      {
        id: 'hardware-software-integration',
        title: 'Hardware & Software Integration',
        description:
          'Seamless communication between POS scanners, thermal printers, weighbridges, controllers, and cloud ERPs.',
        tags: ['Devices ↔ ERP', 'Drivers'],
      },
      {
        id: 'it-asset-management',
        title: 'IT Asset Management & Deployment',
        description:
          'Standardized laptop/desktop provisioning, MDM enrollment, warranty tracking, and lifecycle inventory audits.',
        tags: ['Asset Lifecycle', 'MDM'],
      },
      {
        id: 'data-center-setup',
        title: 'Data Center Setup & Management',
        description:
          'Precision server racks, redundant UPS power, cooling telemetry, and high-density core switching rooms.',
        tags: ['Server Room', 'Redundant UPS'],
      },
      {
        id: 'backup-disaster-recovery',
        title: 'Backup & Disaster Recovery Solutions',
        description:
          'Automated 3-2-1 encrypted offsite/cloud backups with verified rapid recovery objectives.',
        tags: ['3-2-1 Backup', 'DR Drills'],
      },
      {
        id: 'video-conferencing-av',
        title: 'Video Conferencing & Audio-Visual Solutions',
        description:
          'Boardroom 4K cameras, ceiling beamforming mics, interactive displays, and Zoom/Teams room integration.',
        tags: ['Smart Boardroom', '4K AV'],
      },
      {
        id: 'it-support-maintenance',
        title: 'IT Support & Maintenance',
        description:
          'Dedicated L1/L2 remote & onsite helpdesk, preventive hardware checks, and annual maintenance contracts (AMC).',
        tags: ['On-Site AMC', '24/7 Helpdesk'],
      },
    ],
    stack: ['AWS & Cloud', 'Cat6A / Fiber', 'IP CCTV', 'Managed Switching', '3-2-1 Backup'],
    relatedStudyId: 'alfiya-webapp',
  },
  {
    id: 'business-digital-solutions',
    slug: 'business-digital-solutions',
    number: '06',
    title: 'Business & Digital Solutions',
    shortTitle: 'Business Solutions',
    accentColor: '#14b8a6',
    headline: 'Industry platforms, UI/UX design, payment gateways, APIs & digital transformation.',
    visionOverview:
      'Purpose-built industry solutions spanning Hospital & Clinic Management, Restaurant POS, UI/UX systems, Payment Gateway integration, and end-to-end Digital Transformation consulting.',
    timelineEstimate: '1 – 8 Weeks',
    subcategories: [
      {
        id: 'api-third-party',
        title: 'API Development & Third-Party Integrations',
        description:
          'Custom REST & GraphQL APIs connecting ERPs, logistics partners, WhatsApp, and accounting software cleanly.',
        tags: ['REST / GraphQL', 'Webhooks'],
      },
      {
        id: 'domain-business-email',
        title: 'Domain Registration & Business Email Solutions',
        description:
          'Corporate domain portfolio management paired with Google Workspace & Microsoft 365 business email setup.',
        tags: ['Workspace / 365', 'DNS Config'],
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        description:
          'User research, clickable Figma prototypes, design tokens, and modern responsive interfaces built to convert.',
        tags: ['Figma UI/UX', 'Design System'],
      },
      {
        id: 'website-maintenance',
        title: 'Website Maintenance & Management',
        description:
          'Monthly uptime checks, content updates, CMS backups, speed monitoring, and responsive support.',
        tags: ['Managed Web', 'Uptime'],
      },
      {
        id: 'payment-gateway',
        title: 'Payment Gateway Integration',
        description:
          'Seamless Razorpay, Stripe, Telr, Network International, and UPI checkout wiring with verified webhooks.',
        tags: ['Stripe / Razorpay', 'UPI / Cards'],
      },
      {
        id: 'hospital-clinic-ms',
        title: 'Hospital & Clinic Management Systems',
        description:
          'Patient OP/IP queues, e-prescriptions, lab reports, pharmacy billing, and doctor schedule portals.',
        tags: ['Healthcare HMS', 'EMR Billing'],
      },
      {
        id: 'restaurant-pos',
        title: 'Restaurant POS & Inventory Management',
        description:
          'Fast KOT table billing, kitchen display sync, recipe stock deduction, and delivery aggregator menus.',
        tags: ['Restaurant POS', 'KOT & Stock'],
      },
      {
        id: 'digital-transformation',
        title: 'Digital Transformation Consulting',
        description:
          'Practical phased modernization roadmaps moving paper-heavy businesses onto unified cloud platforms.',
        tags: ['Strategy', 'Cloud Modernization'],
      },
      {
        id: 'custom-crm-lead',
        title: 'Custom CRM & Lead Management Systems',
        description:
          'Centralized lead capture from web, calls, and WhatsApp with automated follow-ups and team pipeline visibility.',
        tags: ['Lead CRM', 'Auto Follow-Up'],
      },
    ],
    stack: ['Figma', 'REST APIs', 'Stripe / Razorpay', 'Google Workspace', 'Custom HMS/POS'],
    relatedStudyId: 'cleanpro-platform',
  },
  {
    id: 'additional-system-integration',
    slug: 'additional-system-integration-services',
    number: '07',
    title: 'Additional System Integration Services',
    shortTitle: 'System Integration',
    accentColor: '#8b5cf6',
    headline: 'Smart offices, IoT, turnstile access, enterprise Wi-Fi & infrastructure audits.',
    visionOverview:
      'Specialized workplace and physical-digital integration connecting smart building automation, IoT sensors, workforce attendance, intercoms, PA paging, enterprise wireless grids, and proactive network monitoring.',
    timelineEstimate: '2 – 6 Weeks',
    subcategories: [
      {
        id: 'smart-office-automation',
        title: 'Smart Office & Building Automation',
        description:
          'Automated lighting, HVAC climate schedules, conference booking panels, and occupancy-driven energy control.',
        tags: ['Smart Office', 'HVAC / Lights'],
      },
      {
        id: 'iot-integration',
        title: 'Internet of Things (IoT) Integration',
        description:
          'Connected cold-chain sensors, energy meters, and telemetry brokers streaming live facility metrics to the cloud.',
        tags: ['MQTT / IoT', 'Telemetry'],
      },
      {
        id: 'attendance-workforce',
        title: 'Attendance & Workforce Management Systems',
        description:
          'Biometric, geo-fenced mobile check-in, shift rosters, and payroll-ready attendance export engines.',
        tags: ['HR Attendance', 'Shift Sync'],
      },
      {
        id: 'visitor-management',
        title: 'Visitor Management Systems',
        description:
          'QR badge check-ins, host WhatsApp/SMS arrival alerts, and compliant digital lobby visitor logs.',
        tags: ['Lobby QR', 'Host Alerts'],
      },
      {
        id: 'intercom-video-door',
        title: 'Intercom & Video Door Phone Systems',
        description:
          'IP video intercoms and remote door-release stations for corporate offices, villas, and gated campuses.',
        tags: ['IP Intercom', 'Door Phone'],
      },
      {
        id: 'pa-paging-systems',
        title: 'Public Address (PA) & Paging Systems',
        description:
          'Multi-zone SIP/IP audio paging, scheduled bell systems, and emergency broadcast speakers for large facilities.',
        tags: ['Multi-Zone PA', 'IP Audio'],
      },
      {
        id: 'access-control-turnstile',
        title: 'Access Control & Turnstile Integration',
        description:
          'Flap barriers, speed gates, and boom barriers integrated seamlessly with employee badges & visitor passes.',
        tags: ['Turnstiles', 'Gate Barriers'],
      },
      {
        id: 'enterprise-wifi',
        title: 'Enterprise Wi-Fi & Wireless Network Solutions',
        description:
          'Heat-mapped high-density Wi-Fi 6/6E mesh deployments with captive guest portals and seamless roaming.',
        tags: ['Wi-Fi 6 / 6E', 'Heat-Mapped'],
      },
      {
        id: 'network-monitoring',
        title: 'Network Monitoring & Management',
        description:
          'Real-time SNMP uptime alerts, bandwidth usage analytics, and automated link failover notifications.',
        tags: ['24/7 NMS', 'SNMP Alerts'],
      },
      {
        id: 'it-infra-audit',
        title: 'IT Infrastructure Audit & Optimization',
        description:
          'Full cabling, throughput, licensing, and bottleneck audits delivering lower cost and higher stability.',
        tags: ['Infra Audit', 'Optimization'],
      },
    ],
    stack: ['IoT / MQTT', 'Wi-Fi 6E', 'Turnstile SDK', 'SIP / PA Audio', 'SNMP NMS'],
    relatedStudyId: 'lamiya-alkhaleej',
  },
];
