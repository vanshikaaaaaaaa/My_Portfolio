export const profile = {
  name: "Vanshika Rathod",
  roles: [
    "Java Backend Engineer",
    "Spring Boot Microservices",
    "Real-time Fraud Systems",
    "REST & Kafka Pipelines",
  ],
  email: "vanshikarathod2102@gmail.com",
  linkedin: "https://www.linkedin.com/in/vanshika-rathod-8b7516200",
  github: "https://github.com/vanshikaaaaaaaa",
  resumeView: "https://drive.google.com/file/d/1ZTC_FqoyIQiJngFqm_UrEsJwxQR34Ds4/view?usp=drive_link",
  resumeFile: "/Vanshika_Rathod_Resume.pdf",
  summary:
    "I build high-availability Spring Boot microservices that make split-second fraud and collections decisions for global banks, and I stay on the hook for them in production.",
};

export const stats = [
  { value: 15, suffix: "+", label: "Banking apps migrated to Spring Boot" },
  { value: 50, suffix: "+", label: "Business rules per project" },
  { value: 500, suffix: "+", label: "DSA problems solved" },
  { value: 90, suffix: "%", label: "Faster response (200ms to 20ms)" },
];

export const clients = ["Lloyds", "RBS", "NatWest", "American Express", "Fiserv"];

export const experience = [
  {
    role: "Java Solution Engineer Associate",
    org: "FICO",
    period: "Jan 2025 - Present",
    blurb: "Fraud, collections and decisioning backend for global banks.",
    points: [
      "Migrated 15+ banking client applications from a legacy Java framework to Spring Boot microservices, on schedule.",
      "Built high-availability REST microservices for real-time fraud decisioning with 50+ business rules per project, cutting false positives.",
      "Designed REST and SOAP/XML APIs powering IVR, SMS, email and WhatsApp communications.",
      "Event-driven messaging with Apache Kafka for push-notification and web-channel flows.",
      "Caching cut DB hits by 30%, sharding cut DB overload by 40%, thread pooling took response time from 200ms to 20ms.",
      "Owned a 9+ call account-fetch microservice for RBS from requirement to production.",
      "Own production support: root-cause analysis on AWS (ECS, CloudWatch, IAM, EC2, S3) and preventive fixes across Dev, QA and Prod.",
      "Built Java and AI internal tools that lifted team productivity by 30%; mentored a partner team; wrote 3+ Confluence guides.",
    ],
  },
  {
    role: "Java Backend Intern",
    org: "CodeTech",
    period: "2024 - 2025",
    blurb: "REST APIs and SOAP/XML integrations.",
    points: [
      "Developed and tested REST APIs in Java following API design best practices.",
      "Turned stakeholder requirements into technical specs and development tasks.",
      "Integrated SOAP/XML web services, handling XML request and response payloads.",
    ],
  },
];

export const skillGroups: { name: string; items: string[] }[] = [
  { name: "Backend", items: ["Java 8+", "Spring Boot", "Spring MVC", "REST API Design", "SOAP/XML", "Multithreading", "Optimistic Locking"] },
  { name: "Architecture", items: ["Microservices", "High Availability", "SOLID", "Design Patterns", "Event-Driven"] },
  { name: "Data", items: ["MySQL", "Indexing", "Transactions", "JPA/Hibernate", "MongoDB", "DynamoDB", "AWS Athena"] },
  { name: "Scale", items: ["Apache Kafka", "Redis Caching", "Pagination", "Async Messaging"] },
  { name: "Reliability", items: ["Circuit Breaker", "Retries", "Fault Tolerance", "Root-Cause Analysis"] },
  { name: "Delivery", items: ["Docker", "CI/CD", "AWS ECS", "EC2", "S3", "RDS", "IAM", "CloudWatch", "Git/GitHub", "Linux"] },
  { name: "Quality", items: ["JUnit", "Mockito", "Production Support", "Performance Tuning"] },
];

export const projects = [
  {
    title: "Inbox Assistant",
    tag: "Personal project",
    blurb:
      "An AI-assisted Gmail and Calendar dashboard. Syncs mail, classifies it, finds job ads, drafts replies with Claude, and only ever sends after an explicit Approve & Send.",
    highlights: [
      "Google OAuth 2.0 with read-only scopes first; send permission is a separate, opt-in grant",
      "AES-256-GCM encrypted tokens, HTTP-only sessions, CSRF protection",
      "Send gate: confirm flag plus exact draft version, so a stale approval can never send newer text",
      "Render blueprint included for deployment (web, private API, Postgres)",
    ],
    stack: ["Spring Boot 4", "Java 21", "Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Flyway", "Claude API"],
    links: [{ label: "Source", href: "https://github.com/vanshikaaaaaaaa/My_Gmail_Buddy" }],
  },
  {
    title: "GymFlow",
    tag: "Team project - contributor",
    blurb:
      "Backend for gym management: members, attendance, dashboards, expiry and renewal reminder notifications. Built with a teammate; the repository is owned by vivek9589 and I contributed to it.",
    highlights: [
      "Layered Spring Boot modules (auth, attendance, dashboard, notifications) with DTOs and service interfaces",
      "JWT authentication with Spring Security, validation and OpenAPI docs",
      "Flyway migrations, MySQL and MongoDB, Excel export via Apache POI, email notifications",
      "Dockerfile, compose files for dev, staging and prod, and an nginx config",
    ],
    stack: ["Spring Boot", "Spring Security", "JWT", "MySQL", "MongoDB", "Flyway", "Docker", "nginx"],
    links: [{ label: "Source", href: "https://github.com/vivek9589/gymflow" }],
  },
];

export const education = {
  degree: "M.Tech (Integrated), Information Technology",
  school: "IIPS, Devi Ahilya Vishwavidyalaya, Indore",
  period: "2020 - 2025",
  score: "CGPA 8.9 / 10",
};

export const achievements = [
  "FICO Platform Associate Certification",
  "IIT Madras Data Science and AI Qualifier",
  "500+ problems solved on LeetCode and CodeChef",
  "4th place in a hackathon",
];
