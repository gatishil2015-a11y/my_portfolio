export const personal = {
  name: "Gatishil Rai",
  title: "Supply Chain Analyst",
  phone: "(929) 427-8810",
  email: "gatishil2015@gmail.com",
  linkedin: "https://www.linkedin.com/in/gatishil-rai-8136283aa",
  location: "New York, NY",
  summary:
    "Supply Chain and Marine Operations Engineer with 2+ years of experience in inventory planning, procurement, and end-to-end material flow across shipping and shore-based operations.",
  typingWords: [
    "Supply Chain Analyst",
    "Inventory Planner",
    "Data-Driven Strategist",
    "Operations Engineer",
  ],
};

export const metrics = [
  { value: 2, suffix: "+", label: "Years Experience", percent: 75 },
  { value: 2000, suffix: "+", label: "Monthly Order Lines", percent: 90 },
  { value: 25, suffix: "%", label: "Efficiency Gain", percent: 65 },
  { value: 24, suffix: "+", label: "Maintenance Tasks", percent: 80 },
];

export const skillCategories = [
  {
    icon: "chart-bar",
    title: "Analytics & Visualization",
    tags: ["Excel", "Power Query", "Power BI", "Tableau", "DAX", "Data Modeling"],
    proficiency: 95,
  },
  {
    icon: "database",
    title: "Databases & Data",
    tags: ["SQL", "MySQL", "PostgreSQL", "Data Extraction", "Data Governance"],
    proficiency: 88,
  },
  {
    icon: "cloud",
    title: "Cloud & AI",
    tags: ["Azure", "AWS", "GCP", "AI Analytics", "Cloud Reporting"],
    proficiency: 80,
  },
  {
    icon: "sitemap",
    title: "ERP & Planning",
    tags: ["Oracle ERP", "MRP", "PMS", "Demand Planning", "Procurement"],
    proficiency: 92,
  },
  {
    icon: "truck",
    title: "Supply Chain & Logistics",
    tags: ["Inventory Mgmt", "Procurement", "WMS", "TMS", "Order Fulfillment"],
    proficiency: 90,
  },
  {
    icon: "gauge-high",
    title: "Performance Metrics",
    tags: ["OTD", "Forecast Accuracy", "Turnover", "Stockout Analysis", "Cost Analysis"],
    proficiency: 85,
  },
];

export const radarData = {
  labels: [
    "Analytics",
    "Databases",
    "Cloud & AI",
    "ERP Systems",
    "Supply Chain",
    "Metrics & KPI",
  ],
  values: [95, 88, 80, 92, 90, 85],
};

export const toolProficiency = [
  { name: "Excel / Power Query", level: 95 },
  { name: "Power BI / Tableau", level: 90 },
  { name: "SQL / Databases", level: 88 },
  { name: "Oracle ERP", level: 92 },
  { name: "Cloud Platforms", level: 80 },
  { name: "AI-Assisted Analytics", level: 75 },
];

export const experience = [
  {
    role: "Third Engineer",
    subtitle: "Supply Chain & Maintenance Operations Analyst",
    company: "VR Maritime",
    period: "Oct 2024 – Dec 2024",
    achievements: [
      { icon: "chart-pie", text: "Built Power BI dashboards for inventory KPIs" },
      { icon: "robot", text: "25% reduction in manual analysis via AI analytics" },
      { icon: "boxes-stacked", text: "Managed 24+ maintenance tasks with Oracle ERP" },
      { icon: "cloud-arrow-up", text: "Published reports via Power BI Service & Azure" },
    ],
    tools: ["Oracle ERP", "Power BI", "Azure", "SQL", "Excel"],
  },
  {
    role: "Fourth Engineer",
    subtitle: "Operations & Asset Management Trainee",
    company: "BBN Shipmanagement",
    period: "Aug 2024 – Oct 2024",
    achievements: [
      { icon: "wrench", text: "10+ planned maintenance activities" },
      { icon: "cloud", text: "GCP-enabled documentation & inventory review" },
      { icon: "clipboard-check", text: "PMS workflows for scheduling & material planning" },
    ],
    tools: ["GCP", "PMS", "Excel"],
  },
  {
    role: "Logistics Coordinator",
    subtitle: "Supply Chain Operations",
    company: "Black Lion Pvt. Ltd.",
    period: "Dec 2021 – Sep 2022",
    achievements: [
      { icon: "box", text: "2,000+ monthly order lines managed via ERP" },
      { icon: "chart-line", text: "AWS cloud-based KPI dashboards" },
      { icon: "broom", text: "Cleaned & standardized 2,000+ monthly transactions" },
      { icon: "handshake", text: "Supplier performance & demand planning" },
    ],
    tools: ["ERP", "Power BI", "AWS", "Excel"],
  },
  {
    role: "Trainee Marine Engineer",
    subtitle: "Cargo & Engineering Operations",
    company: "Aurum Shipping",
    period: "Jan 2021 – Oct 2021",
    achievements: [
      { icon: "ship", text: "20+ cargo loading & discharge cycles" },
      { icon: "wrench", text: "Maintained 15+ critical cargo components" },
      { icon: "shield-halved", text: "Zero safety incidents during training" },
    ],
    tools: ["ISGOTT", "Maintenance Systems"],
  },
];

export const education = [
  {
    degree: "Master's in Supply Chain Management",
    school: "Adelphi University",
    location: "Garden City, NY",
    year: "2024",
    icon: "graduation-cap",
  },
  {
    degree: "B.Sc. Marine Engineering",
    school: "International Maritime Academy",
    year: "2015 – 2019",
    icon: "anchor",
    certificate: "Certificate of Competency – Third Engineer (Republic of Honduras III/1)",
  },
];

export const tools = [
  { name: "Excel", icon: "file-excel", level: "expert" },
  { name: "Power BI", icon: "chart-bar", level: "expert" },
  { name: "SQL", icon: "database", level: "expert" },
  { name: "Tableau", icon: "chart-area", level: "advanced" },
  { name: "Oracle ERP", icon: "industry", level: "expert" },
  { name: "AWS", icon: "aws", level: "advanced" },
  { name: "Azure", icon: "microsoft", level: "advanced" },
  { name: "GCP", icon: "google", level: "intermediate" },
  { name: "Power Query", icon: "table", level: "expert" },
  { name: "SQL Server", icon: "server", level: "advanced" },
  { name: "DAX", icon: "project-diagram", level: "advanced" },
  { name: "Python", icon: "python", level: "intermediate" },
] as const;
