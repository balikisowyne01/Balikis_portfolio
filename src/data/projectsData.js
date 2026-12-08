import monthlyRevenueImg from "../assets/projects/monthly_revenue.png";
import revenueByProductImg from "../assets/projects/revenue_by_product.png";
import profitByProductImg from "../assets/projects/profit_by_product.png";
import revenueByRegionImg from "../assets/projects/revenue_by_region.png";

export const projectsData = [
  {
    id: 5,
    title: "AI Customer Support & Document Automation",
    category: "ai",
    categoryLabel: "Python, FastAPI, Gemini AI & Next.js",
    badge: "Verified GitHub Project",
    type: "AI Customer Support & Workflow Automation",
    period: "2026",
    client: "Customer Operations & Support Automation",
    summary: "An AI-powered customer support web application that automatically reads and sorts incoming customer messages, flags urgent issues, drafts replies, answers questions from company policies and uploaded PDFs, and checks order details in real time.",
    desc: "Built a practical AI automation system designed to help businesses respond to customer inquiries faster and with fewer manual steps. Support teams can submit single or bulk customer messages to automatically categorize each issue (billing, bug, account, or feature request), detect urgency and customer tone, trigger escalation alerts for critical cases, and generate ready-to-send responses. Users can also manage company policies or upload PDF documents and ask plain-English questions to get factual answers with exact source citations, chat with an AI assistant that checks order status, refund eligibility, and delivery timelines, and track live ticket activity in a dark/light mode dashboard.",
    impact: "Cuts down manual ticket sorting and repetitive support responses by automating issue classification, escalation routing, document Q&A, and order lookups in one unified workspace.",
    features: [
      "Automatic Ticket Sorting & Reply Drafting: reads single or bulk customer messages, assigns category and urgency, flags urgent escalations, drafts replies, and exports batch results to CSV",
      "Company Policy Q&A: lets teams add or update company policies and get accurate answers grounded strictly in those policies",
      "PDF Document Search: uploads PDF files, extracts and indexes their content in PostgreSQL, and answers questions with exact document references",
      "Interactive Order Support Assistant: checks order delivery status, verifies 7-day refund eligibility, estimates delivery times by city, and logs escalation tickets",
      "Live Dashboard & Dark Mode UI: tracks ticket volume, escalation rates, and category trends in real time with a clean dark/light mode interface and live streaming chat"
    ],
    metrics: [
      { label: "Core Focus", value: "Support & Docs" },
      { label: "AI Capabilities", value: "Triage & Q&A" },
      { label: "Data Storage", value: "PostgreSQL" },
      { label: "Interface", value: "Dark & Light UI" }
    ],
    techStack: ["Python", "FastAPI", "Google Gemini API", "PostgreSQL", "Next.js", "Pytest", "Git & GitHub"],
    tools: ["Python 3", "FastAPI", "Google Gemini API", "PostgreSQL", "Next.js", "Pytest"],
    demoUrl: "https://cortex-desk-sand.vercel.app/",
    apiUrl: "https://ai-automation-gbco.onrender.com",
    githubUrl: "https://github.com/balikisowyne01/AI_Automation"
  },
  {
    id: 1,
    title: "Sales Performance Analysis",
    category: "python",
    categoryLabel: "Python (NumPy, Pandas & Matplotlib)",
    badge: "Verified GitHub Project",
    type: "Retail Sales & Profitability Analysis",
    period: "2026",
    client: "Sales Intelligence Case Study",
    image: monthlyRevenueImg,
    gallery: [monthlyRevenueImg, revenueByProductImg, profitByProductImg, revenueByRegionImg],
    summary: "End-to-end Python sales performance analysis utilizing NumPy for vectorized transaction calculations, Pandas for multi-dimensional data grouping, and Matplotlib for multi-chart visual reporting.",
    desc: "Engineered a complete retail sales analytics script in Python evaluating transactions across 3 products (Laptop, Phone, Tablet), 4 geographic sales regions (West, East, North, South), and a 4-month timeline (January to April). Leveraged NumPy array operations to compute total revenue ($14,800), total cost ($11,940), and net profit ($2,860). Programmatically exported tabular sales data to CSV and generated 4 publication-quality Matplotlib visualizations: monthly revenue trend lines, product profit horizontal bars, revenue contribution bar charts, and regional revenue share pie charts.",
    impact: "Pinpointed Laptop as the primary revenue ($6,000) and profit ($1,200) driver, highlighted March as the peak sales month, and mapped regional revenue distributions to guide marketing decisions.",
    features: [
      "Vectorized NumPy calculations for individual transaction revenue, unit cost, and profit margins",
      "Aggregated KPI metrics computing Total Revenue ($14.8K), Total Cost ($11.9K), and Total Profit ($2.86K)",
      "Pandas DataFrame modeling and multi-level GroupBy analysis on product and regional performance",
      "Exported 4 high-resolution Matplotlib charts: monthly revenue trend, product profit, product revenue, and regional pie chart",
      "Automated CSV export of structured sales data into clean data/sales_data.csv files"
    ],
    metrics: [
      { label: "Total Revenue", value: "$14,800" },
      { label: "Total Profit", value: "$2,860" },
      { label: "Top Product", value: "Laptop ($6K)" },
      { label: "Charts Built", value: "4 Plots" }
    ],
    techStack: ["Python", "NumPy", "Pandas", "Matplotlib", "CSV", "Git & GitHub"],
    tools: ["Python 3", "NumPy", "Pandas", "Matplotlib", "GitHub"],
    demoUrl: null,
    githubUrl: "https://github.com/balikisowyne01/Sales_Performance_analysis"
  },
  {
    id: 2,
    title: "Student Result Management System",
    category: "python",
    categoryLabel: "Python, Pandas, PostgreSQL & Power BI",
    badge: "Verified GitHub Project",
    type: "Academic Data & Analytics Workbench",
    period: "2026",
    client: "Data Analytics & Academic Operations",
    summary: "End-to-end Student Result Management & Analytics System built with Python, Pandas, PostgreSQL/SQL, Matplotlib/Seaborn, and Power BI–ready views on the 5.0 GPA scale.",
    desc: "Engineered a full-stack data analyst workbench for academic result processing, ETL, and performance reporting. Built on a normalized PostgreSQL/SQL schema (with SQLite local fallback) and SQLAlchemy ORM, the system ingests bulk CSV/Excel score sheets via a Pandas validation pipeline, computes weighted 5.0-scale GPA/CGPA and academic standing, flags at-risk students, renders Matplotlib/Seaborn statistical visualizations, exports formatted Excel broadsheets and PDF transcripts, and exposes SQL analytical views for Power BI dashboards.",
    impact: "Eliminated manual spreadsheet errors through automated Pandas ETL validation, centralized academic records in relational SQL with an immutable audit log, and enabled self-service Power BI reporting.",
    features: [
      "Normalized PostgreSQL schema (students, courses, semesters, results, audit_logs) with SQL views for Power BI",
      "Pandas bulk CSV/Excel ETL pipeline with schema, range (0-100), and duplicate validation before database commit",
      "Automated 5.0-scale GPA/CGPA engine, carry-over tracking, academic standing classification, and at-risk student alerts",
      "Matplotlib & Seaborn analytics: grade distribution, score histogram + KDE, department CGPA boxplots, course pass rates, and CA vs. Exam regression",
      "Multi-sheet Excel broadsheet export, Power BI fact dataset export, and official A4 PDF student transcripts"
    ],
    metrics: [
      { label: "Database", value: "PostgreSQL / SQL" },
      { label: "ETL & Stats", value: "Pandas & NumPy" },
      { label: "Visuals", value: "Matplotlib & Seaborn" },
      { label: "BI Ready", value: "Power BI Views" }
    ],
    techStack: ["Python", "Pandas", "PostgreSQL", "SQL", "Matplotlib", "Seaborn", "Power BI", "Git & GitHub"],
    tools: ["Python 3", "Pandas", "PostgreSQL", "Matplotlib", "Seaborn", "Power BI", "Streamlit", "Pytest"],
    demoUrl: "https://balikisowyne01-student-result-management--app-t6tent.streamlit.app/",
    githubUrl: "https://github.com/balikisowyne01/Student-Result-Management-"
  },
  {
    id: 3,
    title: "SQL Database Management & Query Architecture",
    category: "sql",
    categoryLabel: "SQL (MySQL & PostgreSQL)",
    badge: "Relational Database Management",
    type: "Database Querying & Administration",
    period: "2026",
    client: "Relational Database Project",
    summary: "Structured relational database management project writing complex SQL queries across MySQL and PostgreSQL, managing relational schemas, and establishing Python database connections.",
    desc: "Designed and queried normalized relational schemas using MySQL and PostgreSQL. Implemented primary and foreign key constraints, multi-table joins (INNER, LEFT, RIGHT), nested subqueries, and aggregations (GROUP BY, HAVING). Established programmatic connectivity connecting SQL databases directly to Python for automated data extraction.",
    impact: "Created clean, normalized database tables and optimized query pipelines ensuring high referential integrity and fast record retrieval.",
    features: [
      "Relational schema creation with verified primary and foreign key relationships",
      "Multi-table joins linking customer, transaction, and product tables",
      "Aggregations with GROUP BY and HAVING to summarize category volumes and totals",
      "Python-to-SQL database connectivity using Python database connectors",
      "Comprehensive SQL scripts version-controlled and documented on GitHub"
    ],
    metrics: [
      { label: "Dialects", value: "MySQL & Postgres" },
      { label: "Tables Modeled", value: "Normalized" },
      { label: "Integration", value: "Python + SQL" },
      { label: "Queries", value: "Optimized" }
    ],
    techStack: ["SQL", "MySQL", "PostgreSQL", "Python-SQL Connect", "Git & GitHub"],
    tools: ["MySQL Workbench", "pgAdmin", "Python", "GitHub"],
    demoUrl: null,
    githubUrl: "https://github.com/balikisowyne01/"
  },
  {
    id: 4,
    title: "Excel Data Analysis & Interactive Dashboard",
    category: "excel",
    categoryLabel: "Microsoft Excel",
    badge: "Interactive Dashboard",
    type: "Spreadsheet Analytics & Reporting",
    period: "2026",
    client: "Stephotech Computer Institute",
    summary: "Dynamic Microsoft Excel data analysis model and visual dashboard featuring interactive PivotTables, Pivot Charts, lookup formulas, and automated summary KPIs.",
    desc: "Constructed an end-to-end Microsoft Excel analytical dashboard consolidating multi-column datasets. Leveraged PivotTables, dynamic Pivot Charts with category slicers, lookup formulas (VLOOKUP, XLOOKUP, INDEX/MATCH), and conditional formatting to highlight performance benchmarks and trends.",
    impact: "Built visual dashboards utilized to train incoming intake students on business spreadsheet analytics, reporting automation, and data visualization.",
    features: [
      "Interactive PivotTables summarizing categorical metrics, totals, and averages",
      "Dynamic Pivot Charts with interactive slicers for instant data filtering",
      "Formula modeling using XLOOKUP, VLOOKUP, SUMIFS, and IF statements",
      "Conditional formatting highlighting KPI thresholds and performance outliers",
      "Clean executive dashboard layout optimized for business presentation"
    ],
    metrics: [
      { label: "Platform", value: "MS Excel" },
      { label: "Components", value: "Pivot & Slicers" },
      { label: "Formulas", value: "Advanced" },
      { label: "Interface", value: "Interactive" }
    ],
    techStack: ["Microsoft Excel", "PivotTables", "Pivot Charts", "XLOOKUP", "Data Validation"],
    tools: ["Microsoft Excel", "Spreadsheet Modeling"],
    demoUrl: null,
    githubUrl: "https://github.com/balikisowyne01/"
  }
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Automation" },
  { id: "python", label: "Python (NumPy & Pandas)" },
  { id: "sql", label: "SQL (MySQL & PostgreSQL)" },
  { id: "excel", label: "Microsoft Excel" }
];
