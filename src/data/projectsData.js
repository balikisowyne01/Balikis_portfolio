import monthlyRevenueImg from "../assets/projects/monthly_revenue.png";
import revenueByProductImg from "../assets/projects/revenue_by_product.png";
import profitByProductImg from "../assets/projects/profit_by_product.png";
import revenueByRegionImg from "../assets/projects/revenue_by_region.png";

export const projectsData = [
  {
    id: 5,
    title: "AI Support & Automation Workbench",
    category: "ai",
    categoryLabel: "Python, FastAPI, Gemini AI & React",
    badge: "Verified GitHub Project",
    type: "Full-Stack AI Automation & RAG Platform",
    period: "2026",
    client: "AI Customer Operations & Engineering",
    summary: "Full-stack AI support automation workbench combining structured Gemini ticket triage, batch analytics, Policy RAG, Hybrid PostgreSQL pgvector PDF search, tool-calling support agents, and SSE streaming in a dark-mode React UI.",
    desc: "Engineered a production-ready AI automation platform powered by FastAPI, Pydantic, Google Gemini API, PostgreSQL + pgvector, and a modern React + Vite frontend with Dark/Light mode. The platform performs structured single and concurrent batch ticket triage (category, urgency, sentiment, confidence, tags, auto-escalation, and draft replies), runs semantic Policy RAG with live knowledge-base CRUD, executes a multi-tool Gemini support agent (order status, refund eligibility, delivery estimates, escalation tickets), indexes PDF documents into pgvector for hybrid vector + full-text search, and streams real-time tokens via Server-Sent Events (SSE).",
    impact: "Automated end-to-end support ticket triage, policy Q&A, and order lookup workflows with deterministic Pydantic schemas, live session analytics, and full pytest API test coverage.",
    features: [
      "Structured single & concurrent batch ticket triage with sentiment, confidence scoring, auto-escalation alerts, draft replies, and CSV export",
      "Policy RAG engine with Gemini embeddings, cosine similarity scoring, embedding cache, and live Knowledge Base CRUD",
      "Autonomous tool-calling support agent equipped with order lookup, 7-day refund eligibility, regional delivery estimator, and escalation ticketing",
      "Hybrid PDF RAG pipeline combining 768-dimensional pgvector semantic search with PostgreSQL full-text keyword boosting",
      "Modern React + Vite dashboard with Dark/Light mode toggle, live session analytics, and SSE token-by-token streaming studio"
    ],
    metrics: [
      { label: "Backend API", value: "FastAPI v2" },
      { label: "AI Engine", value: "Gemini + RAG" },
      { label: "Vector DB", value: "pgvector Hybrid" },
      { label: "UI Theme", value: "Dark & Light" }
    ],
    techStack: ["Python", "FastAPI", "Google Gemini API", "PostgreSQL", "pgvector", "RAG", "React", "Pytest", "Git & GitHub"],
    tools: ["Python 3", "FastAPI", "Google GenAI SDK", "PostgreSQL (pgvector)", "React & Vite", "Pytest"],
    demoUrl: null,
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
