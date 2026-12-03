export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  heroHeadline: string;
  heroSubheadline: string;
  iconName: string;
  gradient: string;
  accentColor: string;
  imageSrc?: string;
  videoSrc?: string;
  keyHighlights: string[];
  features: {
    title: string;
    description: string;
  }[];
  businessBenefits: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  deliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "erp-crm-software",
    slug: "erp-crm-software",
    title: "ERP & CRM Software",
    shortDesc: "Complete business automation unifying finance, sales pipelines, inventory, and operations in a single intelligent system.",
    heroHeadline: "Next-Gen ERP & CRM Built for Scale & Precision",
    heroSubheadline: "Streamline enterprise workflows, eliminate departmental silos, and empower decision-makers with clear, consolidated operational reporting.",
    iconName: "Layers",
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
    accentColor: "blue",
    imageSrc: "/images/project-erp.jpg",
    videoSrc: "/videos/erp-crm-showcase.mp4",
    keyHighlights: [
      "Custom Workflow Engine",
      "Sales Pipeline & Lead Tracking",
      "Automated Accounting & Invoicing",
      "Real-time Executive Dashboards",
    ],
    features: [
      {
        title: "Omnichannel Lead & CRM Pipeline",
        description: "Capture, track, and nurture leads automatically across email, social, phone, and web forms with intelligent deal stages.",
      },
      {
        title: "Integrated Financial Accounting",
        description: "Compliant double-entry bookkeeping, automated tax calculations, profit & loss reports, and multi-currency billing.",
      },
      {
        title: "Human Resource & Payroll Management",
        description: "Staff attendance, performance KPIs, automated salary disbursements, and leave management in one portal.",
      },
      {
        title: "Supply Chain & Procurement",
        description: "Vendor evaluations, purchase requisition approvals, automated stock reordering, and logistics coordination.",
      },
    ],
    businessBenefits: [
      {
        title: "Reduced Manual Operational Overhead",
        description: "Automate repetitive daily tasks and reporting so your team can focus on revenue-generating strategy.",
      },
      {
        title: "Fewer Data Silos",
        description: "All departments work from a unified source of truth, eliminating discrepancy between sales, inventory, and accounts.",
      },
      {
        title: "Data-Driven Executive Forecasting",
        description: "Instant access to cash flow, gross margins, and pipeline health on desktop and mobile devices.",
      },
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Redis", "Docker", "Tailwind CSS"],
    deliverables: [
      "Custom Business Flow Architecture",
      "Role-Based Access Control (RBAC)",
      "Secure Cloud / On-Premise Deployment",
      "Staff Training & Priority Technical Support",
    ],
    faqs: [
      {
        question: "Can BridgeOne ERP be tailored to our unique business workflows?",
        answer: "Yes, absolutely. Unlike off-the-shelf software with rigid constraints, our ERP & CRM solutions are built modularly and configured to match your exact standard operating procedures (SOPs).",
      },
      {
        question: "Can we integrate with our existing third-party tools?",
        answer: "Yes, our systems feature API-based integrations engineered during implementation. Typical requirements include payment channels, SMS providers, attendance devices, and existing accounting tools — feasibility is confirmed for each system during discovery.",
      },
      {
        question: "Is our business data secure and backed up?",
        answer: "We implement strong encryption at rest and in transit, automated backup routines, and isolated database architectures.",
      },
    ],
  },
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDesc: "Tailor-made enterprise software engineered from scratch to solve your specific operational bottlenecks and drive growth.",
    heroHeadline: "Purpose-Built Software Engineered for Competitive Edge",
    heroSubheadline: "We design, build, and deploy high-performance bespoke software built around your company's own business rules.",
    iconName: "Code2",
    gradient: "from-cyan-500 via-blue-600 to-indigo-700",
    accentColor: "cyan",
    imageSrc: "/images/services-hero-showcase.jpg",
    keyHighlights: [
      "Tailored Business Architecture",
      "High-Throughput Microservices & APIs",
      "Legacy Software Modernization",
      "Enterprise Cloud Scalability",
    ],
    features: [
      {
        title: "Bespoke Enterprise Systems",
        description: "Custom management systems, internal workflow engines, and portals crafted specifically around your company's operational rules.",
      },
      {
        title: "API Development & Third-Party Integration",
        description: "Documented REST APIs that connect disparate systems and partners.",
      },
      {
        title: "Legacy System Modernization",
        description: "Refactor or migrate outdated, slow desktop or monolithic applications to fast, cloud-native modern web architectures.",
      },
      {
        title: "Automated Data Processing & Microservices",
        description: "Robust asynchronous background job queues, data ETL pipelines, and microservices built for maximum resilience.",
      },
    ],
    businessBenefits: [
      {
        title: "Built Around Your Requirements",
        description: "Scope is defined from your actual workflows, so you invest in features your teams use and can extend over time.",
      },
      {
        title: "High Performance & Scalability",
        description: "Engineered to effortlessly handle massive traffic, complex database queries, and millions of transactional records.",
      },
      {
        title: "Complete Intellectual Property Ownership",
        description: "You retain full ownership of the source code, architecture designs, and database assets.",
      },
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Go", "PostgreSQL", "MongoDB", "RabbitMQ", "Docker"],
    deliverables: [
      "Full Product Architecture & Schema Blueprint",
      "End-to-End Clean Source Code with Automated Tests",
      "Comprehensive API Documentation",
      "CI/CD Deployment Pipeline & Maintenance SLA",
    ],
    faqs: [
      {
        question: "How do you ensure the software satisfies our requirements?",
        answer: "We follow an agile lifecycle with bi-weekly sprint reviews, staging demo environments, and continuous user acceptance testing (UAT) so you can test features as they are built.",
      },
      {
        question: "Do we get full access to the source code?",
        answer: "Yes, upon project completion and handover, ownership of the repository, source code, and intellectual property.",
      },
    ],
  },
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    shortDesc: "High-impact corporate web platforms, portals, and modern web apps engineered for speed, accessibility, and technical SEO.",
    heroHeadline: "Modern, Ultra-Fast Corporate Websites That Drive Real Business",
    heroSubheadline: "Bridge the gap between design elegance and commercial conversion with modern Jamstack and server-rendered web applications.",
    iconName: "Globe",
    gradient: "from-sky-500 via-blue-600 to-teal-500",
    accentColor: "sky",
    imageSrc: "/images/project-ecommerce.jpg",
    keyHighlights: [
      "Lightning Fast Next.js Architecture",
      "Mobile-First Responsive Design",
      "SEO Optimized & Schema Ready",
      "Custom CMS & Dynamic Content",
    ],
    features: [
      {
        title: "Corporate & Enterprise Web Platforms",
        description: "World-class digital branding that commands authority, builds customer trust, and clearly communicates your company's capabilities.",
      },
      {
        title: "B2B & Customer Portals",
        description: "Secure, authenticated customer and partner portals with role-based dashboards, document exchange, and order tracking.",
      },
      {
        title: "Headless & Custom CMS Architecture",
        description: "Empower your marketing team to create, edit, and publish blogs, case studies, and updates effortlessly without touching code.",
      },
      {
        title: "Conversion-Focused Landing Pages",
        description: "High-converting sales funnels engineered for fast page loads, clear CTAs, and built-in analytics tracking.",
      },
    ],
    businessBenefits: [
      {
        title: "Performance-Engineered Core Web Vitals",
        description: "Fast page loads keep visitors engaged, decrease bounce rates, and support stronger organic search visibility.",
      },
      {
        title: "Consistent Multi-Device Experience",
        description: "Handcrafted responsiveness that looks stunning on flagship smartphones, tablets, laptops, and ultra-wide desktop monitors.",
      },
      {
        title: "Built-In Lead Capture",
        description: "Strategic lead magnets, quote forms, and WhatsApp triggers to convert passive visitors into paying inquiries.",
      },
    ],
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "TypeScript", "PostgreSQL", "Framer Motion", "Vercel / VPS"],
    deliverables: [
      "Bespoke UI/UX Design System",
      "Full Frontend & Backend Integration",
      "Technical SEO & OpenGraph Social Cards",
      "Google Analytics & Tag Manager Setup",
    ],
    faqs: [
      {
        question: "How long does a corporate website project take?",
        answer: "Standard corporate web projects typically take between 2 to 4 weeks depending on scope, custom interactions, and number of sub-pages.",
      },
      {
        question: "Will the website be optimized for mobile devices and search engines?",
        answer: "Yes, every website we build is mobile-first responsive and engineered with technical SEO, semantic HTML5, and schema metadata.",
      },
    ],
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc: "Intuitive, high-performance iOS and Android mobile apps designed for seamless user experiences and enterprise mobility.",
    heroHeadline: "Native-Grade Mobile Apps for iOS & Android",
    heroSubheadline: "Put your business directly in your customers' and employees' hands with fluid, secure, and offline-capable mobile applications.",
    iconName: "Smartphone",
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    accentColor: "indigo",
    imageSrc: "/images/project-mobile.jpg",
    keyHighlights: [
      "Cross-Platform iOS & Android Apps",
      "Offline Sync & Real-Time Push Notifications",
      "Hardware Integrations (Camera, GPS, Bluetooth)",
      "App Store & Google Play Launch",
    ],
    features: [
      {
        title: "Cross-Platform Efficiency",
        description: "Deliver pixel-perfect, native-feel applications for both iOS and Android from a unified codebase, saving development time and cost.",
      },
      {
        title: "Real-time Push Notifications & Messaging",
        description: "Engage users with automated push updates, transaction alerts, promotional campaigns, and real-time chat.",
      },
      {
        title: "Offline-First Synchronization",
        description: "Enable field workers and users to perform critical actions without internet access; data automatically syncs once connection resumes.",
      },
      {
        title: "Biometric & Hardware Integration",
        description: "Utilize device capabilities such as Face ID/Fingerprint login, geolocation, camera barcode scanning, and Bluetooth thermal printing.",
      },
    ],
    businessBenefits: [
      {
        title: "Stronger Customer Engagement",
        description: "Mobile apps create a direct, persistent channel to your customers beyond the mobile browser.",
      },
      {
        title: "Empowered Field Operations",
        description: "Equip sales reps, delivery drivers, and field technicians with instant mobile tools to update tasks and process orders on the go.",
      },
      {
        title: "Enterprise Security",
        description: "Encrypted local SQLite storage, tokenized API authentication, and compliance with modern app store security standards.",
      },
    ],
    techStack: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase", "PostgreSQL", "Expo"],
    deliverables: [
      "Interactive UI/UX Mobile Prototypes",
      "Compiled iOS (.ipa) & Android (.apk/.aab) Builds",
      "App Store & Google Play Store Submission Assistance",
      "Crashlytics & App Performance Monitoring",
    ],
    faqs: [
      {
        question: "Do you publish the apps to Google Play and Apple App Store?",
        answer: "Yes, our team handles the entire release lifecycle, from certificate generation to app review compliance and store publication.",
      },
      {
        question: "Can our mobile app connect to our existing web database and ERP?",
        answer: "Absolutely. We build secure API layers that synchronize the mobile app with your web platform.",
      },
    ],
  },
  {
    id: "cloud-hosting-deployment",
    slug: "cloud-hosting-deployment",
    title: "Cloud, Hosting & Deployment",
    shortDesc: "Scalable cloud architecture, managed VPS hosting, automated CI/CD, and server monitoring.",
    heroHeadline: "High-Availability Cloud Infrastructure & DevOps Excellence",
    heroSubheadline: "Keep your applications ultra-fast, impenetrable, and always online with engineered cloud infrastructure and automated deployment pipelines.",
    iconName: "Cloud",
    gradient: "from-blue-500 via-cyan-600 to-slate-800",
    accentColor: "blue",
    imageSrc: "/images/project-cloud.jpg",
    keyHighlights: [
      "Resilient Cloud Availability Architecture",
      "Automated CI/CD Deployment Pipelines",
      "Docker & Container Orchestration",
      "DDoS Protection & SSL Hardening",
    ],
    features: [
      {
        title: "Managed Cloud & VPS Infrastructure",
        description: "Architecture setup, optimization, and ongoing maintenance on AWS, DigitalOcean, Hetzner, Google Cloud, or private VPS servers.",
      },
      {
        title: "Automated CI/CD Pipelines",
        description: "Automate code testing, container building, and low-disruption deployment directly from Git pushes.",
      },
      {
        title: "Database Clustering & Automated Backups",
        description: "Failover clustering, read-replicas, point-in-time recovery, and encrypted off-site cloud backups to protect your mission-critical data.",
      },
      {
        title: "Server Health Monitoring & Security",
        description: "Real-time alerts for CPU/RAM spikes, automated firewall rules, SSL certificate renewal, and DDoS mitigation.",
      },
    ],
    businessBenefits: [
      {
        title: "Fewer Unexpected Outages",
        description: "Eliminate revenue loss from server crashes with auto-healing container setups and active load balancers.",
      },
      {
        title: "Optimized Hosting Costs",
        description: "Right-size your server resources to avoid overpaying for unused cloud tier capacity while remaining ready for traffic spikes.",
      },
      {
        title: "Structured Data Protection",
        description: "Multi-zone redundant backups protect your company from hardware failures, data corruption, and cyber threats.",
      },
    ],
    techStack: ["Docker", "Linux (Ubuntu/Debian)", "Nginx", "AWS", "DigitalOcean", "Cloudflare", "GitHub Actions", "Prometheus"],
    deliverables: [
      "Cloud Infrastructure Architecture Diagram",
      "Hardened Server Configuration & Firewall Policies",
      "Automated Git-to-Live CI/CD Workflow",
      "Incident Response & Monitoring Setup",
    ],
    faqs: [
      {
        question: "Can you manage our existing servers or help us migrate to a better host?",
        answer: "Yes, we specialize in planned server migrations that minimize downtime, transferring databases, files, and DNS with verified backups.",
      },
      {
        question: "Do you offer ongoing server maintenance?",
        answer: "Yes, we provide monthly DevOps and server maintenance agreements including security patching, log auditing, and backup checks.",
      },
    ],
  },
  {
    id: "pos-inventory-solutions",
    slug: "pos-inventory-solutions",
    title: "POS & Inventory Solutions",
    shortDesc: "Ultra-fast billing, smart barcode checkout, multi-warehouse stock synchronization, and daily sales analytics for retail and wholesale.",
    heroHeadline: "Fast, Reliable Point-of-Sale & Real-Time Inventory Control",
    heroSubheadline: "Power your physical stores, wholesale counters, and warehouses with lightning-quick billing and automated stock auditing.",
    iconName: "ShoppingBag",
    gradient: "from-teal-500 via-emerald-600 to-blue-600",
    accentColor: "emerald",
    imageSrc: "/images/bridgeone-devices.jpg",
    keyHighlights: [
      "Lightning-Fast Barcode Billing (<2 sec)",
      "Multi-Branch & Warehouse Stock Sync",
      "Low-Stock Alerts & Auto Reordering",
      "Hardware Compatibility (Printers, Scanners, Cash Drawers)",
    ],
    features: [
      {
        title: "High-Speed Counter Billing",
        description: "Designed for busy cashiers with keyboard shortcuts, rapid barcode scanner detection, split payments, and instant receipt printing.",
      },
      {
        title: "Centralized Multi-Outlet Inventory",
        description: "Track inventory across multiple retail outlets, central warehouses, and transit stages with consistent, auditable stock records.",
      },
      {
        title: "Automated Reorder Levels & Expiry Alerts",
        description: "Receive instant notifications when stock dips below threshold limits or when batches approach their expiration date.",
      },
      {
        title: "Customer Loyalty & Purchase History",
        description: "Build repeat business with loyalty point rewards, customer credit ledgers, and SMS invoice notifications.",
      },
    ],
    businessBenefits: [
      {
        title: "Consistent Stock Auditability",
        description: "Clear audit trails track every item received, sold, returned, or transferred between branches.",
      },
      {
        title: "Eliminate Long Checkout Queues",
        description: "Blazing fast billing engine keeps cashier lines moving swiftly during peak festive or weekend shopping hours.",
      },
      {
        title: "Daily Profit & Loss Visibility",
        description: "Know your top-selling products, dead stock, sales rep performance, and exact net profit with a single click.",
      },
    ],
    techStack: ["Next.js", "Electron / Web", "PostgreSQL", "SQLite (Offline cache)", "Node.js", "Thermal ESC/POS"],
    deliverables: [
      "POS & Inventory Software Setup",
      "Thermal Receipt & Barcode Label Customization",
      "Cashier & Inventory Manager Onboarding",
      "Initial Catalog Data Migration",
    ],
    faqs: [
      {
        question: "Does the POS work if the internet goes down?",
        answer: "Yes, our solution features an offline billing mode that queues sales locally and automatically syncs with the central cloud database as soon as connection is restored.",
      },
      {
        question: "Can we use our existing barcode scanners and thermal printers?",
        answer: "Yes, our software supports standard USB, Bluetooth, and LAN ESC/POS receipt printers, barcode guns, and cash drawers.",
      },
    ],
  },
  {
    id: "graphics-design-branding",
    slug: "graphics-design-branding",
    title: "Graphics Design & Branding",
    shortDesc: "Iconic visual brand identities, UI/UX asset kits, corporate marketing collateral, and packaging designed to elevate brand perception.",
    heroHeadline: "Distinctive Visual Identities & Premium Graphic Systems",
    heroSubheadline: "Establish unshakeable market authority with world-class corporate branding, high-converting digital advertising assets, and meticulous print collateral.",
    iconName: "Palette",
    gradient: "from-violet-600 via-fuchsia-600 to-pink-500",
    accentColor: "fuchsia",
    imageSrc: "/images/project-design.jpg",
    keyHighlights: [
      "Corporate Brand Architecture & Guidelines",
      "High-Converting Ad Creatives & Social Kits",
      "Product Packaging & Print Collateral",
      "UI/UX Design Systems & Vector Graphics",
    ],
    features: [
      {
        title: "Brand Identity & Logo Architecture",
        description: "Comprehensive brand identity creation including primary logo marks, responsive variants, corporate typography hierarchy, color science, and brand rulebooks.",
      },
      {
        title: "Marketing & Corporate Collateral",
        description: "Executive pitch decks, annual reports, brochures, stationery systems, trade show exhibition booths, and billboard advertisements.",
      },
      {
        title: "High-Conversion Digital Ad Creatives",
        description: "Engaging, platform-optimized ad banners for Meta (Facebook/Instagram), Google Display, LinkedIn, and programmatic networks engineered to maximize CTR.",
      },
      {
        title: "Product Packaging & Retail Labels",
        description: "Industrial box packaging, pouch die-lines, beverage/bottle labels, and photorealistic 3D product mockups ready for commercial printing.",
      },
    ],
    businessBenefits: [
      {
        title: "Stronger Market Credibility",
        description: "Professional, cohesive corporate design strengthens how enterprise clients perceive your business.",
      },
      {
        title: "More Effective Marketing Assets",
        description: "Clear, purpose-built ad visuals designed around each campaign objective and channel format.",
      },
      {
        title: "Consistent Brand Application",
        description: "Apply one visual language across your website, physical stationery, packaging, merchandise, and social channels.",
      },
    ],
    techStack: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Adobe InDesign", "Blender (3D)", "Vector Systems"],
    deliverables: [
      "Vector Source Files (AI, EPS, SVG, PDF)",
      "Comprehensive Brand Style Guide & Rules PDF",
      "Print-Ready CMYK Files with Bleed & Crop Marks",
      "Full Commercial Copyright & Intellectual Property Handover",
    ],
    faqs: [
      {
        question: "What files will we receive upon completion of our branding project?",
        answer: "You will receive full commercial master files: scalable vector formats (AI, EPS, SVG), high-resolution web formats (PNG, WebP, JPG), print-ready PDFs (CMYK 300 DPI), and your complete Brand Guidelines manual.",
      },
      {
        question: "How many revisions do we get during the design process?",
        answer: "We offer iterative design sprints with up to 3 initial creative direction concepts, followed by multiple rounds of revision until your leadership team signs off.",
      },
      {
        question: "Can you design both digital assets and physical print materials?",
        answer: "Yes, our design team produces both digital assets (social media kits, banner ads, UI elements) and print collateral (business cards, catalogs, billboards, packaging).",
      },
    ],
  },
  {
    id: "video-editing-production",
    slug: "video-editing-production",
    title: "Video Editing & Production",
    shortDesc: "Cinematic commercial video post-production, 2D/3D motion graphics, corporate brand films, and high-retention social media reels.",
    heroHeadline: "Cinematic Video Editing & Dynamic Motion Graphics",
    heroSubheadline: "Captivate audiences and accelerate sales with broadcast-grade corporate showreels, engaging product demos, viral short-form reels, and fluid 2D/3D animation.",
    iconName: "Video",
    gradient: "from-rose-600 via-red-600 to-amber-500",
    accentColor: "rose",
    imageSrc: "/images/project-video.jpg",
    keyHighlights: [
      "Broadcast-Grade 4K Color Grading & Sound Design",
      "Dynamic 2D/3D Motion Graphics & Explainers",
      "High-Retention Social Video Hooks (Reels & Shorts)",
      "Corporate Brand Films & Product Showcases",
    ],
    features: [
      {
        title: "Corporate Brand Films & Documentaries",
        description: "Cinematic corporate profile films, factory walkthroughs, executive interviews, and milestone celebration videos that tell your authentic company story.",
      },
      {
        title: "2D & 3D Motion Graphics & Explainer Videos",
        description: "Transform complex enterprise software workflows, data architectures, and SaaS products into clear, visually captivating animated demonstrations.",
      },
      {
        title: "High-Retention Short-Form Content (Reels & TikToks)",
        description: "Fast-paced, hook-driven vertical edits designed specifically for Instagram Reels, YouTube Shorts, and TikTok with dynamic animated typography and sound effects.",
      },
      {
        title: "Advanced Audio Mastering & Color Grading",
        description: "Pristine sound design, voiceover background noise scrubbing, licensed commercial music selection, and cinematic film-grade color grading.",
      },
    ],
    businessBenefits: [
      {
        title: "Stronger Engagement & Conversion Clarity",
        description: "Structured video storytelling helps prospects understand product value quickly for both B2B and consumer brands.",
      },
      {
        title: "Shortened Enterprise Sales Cycles",
        description: "A 90-second animated explainer video clarifies your product proposition instantly to busy executive stakeholders.",
      },
      {
        title: "Exponential Social Reach",
        description: "Platform algorithms heavily prioritize video content; high-retention edits maximize organic reach and viral audience engagement.",
      },
    ],
    techStack: ["Adobe Premiere Pro", "Adobe After Effects", "DaVinci Resolve Studio", "Cinema 4D", "Blender", "Adobe Audition"],
    deliverables: [
      "Master Rendered 4K / 1080p Video Files (ProRes & Web-Optimized MP4)",
      "Multi-Aspect Deliverables (16:9 Landscape, 9:16 Vertical, 1:1 Square)",
      "Accurate Subtitles (.SRT Files and Hardcoded Captions)",
      "Licensed Commercial Audio Certificates",
    ],
    faqs: [
      {
        question: "What raw video formats can we send to your team?",
        answer: "We accept all industry formats including ProRes, RAW, MP4, MOV, and AVCHD from Sony, Canon, RED, Blackmagic, or high-end smartphone recordings via cloud drive or FTP.",
      },
      {
        question: "Do you supply licensed music and sound effects?",
        answer: "Yes, every video edit includes fully licensed commercial background music and professional sound effects that you can legally broadcast across social media, TV, and web without copyright strikes.",
      },
      {
        question: "Can you create animated videos without live-action footage?",
        answer: "Yes, we specialize in full 2D and 3D motion graphics, typography animations, vector explainers, and UI walkthroughs that require zero filming.",
      },
    ],
  },
];
