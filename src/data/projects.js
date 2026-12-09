export const PROJECTS = [
  {
    id: 'hrm-portal',
    index: '01',
    category: 'Internal Web Application • GaintPro',
    title: 'HRM / Employee Management Portal',
    shortName: 'HRM Employee Portal',
    period: 'GaintPro Software Technologies',
    hook: 'Centralizing workforce operations, OTP authentication, and daily attendance workflows across Admin and Employee portals.',
    shortDescription:
      'Internal HR & Employee portal for ~70 employees featuring hashed email OTP auth, JWT sessions, and constraint-enforced PostgreSQL attendance tracking.',
    problem:
      'Workforce attendance, employee access, and upcoming document workflows needed a centralized system across Admin and Employee portals while preventing duplicate daily attendance records and securing session access.',
    whatIBuilt:
      'Implemented email-based OTP authentication and verification APIs with secure hashing, rate limiting, and JWT token generation. Designed the PostgreSQL attendance schema with employee-user relationships and a unique (employee_id, date) constraint, built status validation (Present, Absent, Half Day, Leave, Holiday, WFH) with month-based filtering, and contributed to schema planning for Offer Letters, Payslips, and leave/payroll modules.',
    result:
      'Supports daily workforce operations across Admin and Employee portals for ~70 employees with reliable duplicate-safe attendance tracking and protected JWT session retrieval.',
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'JWT'],
    links: {
      github: null,
      live: null,
    },
    media: {
      // Drop real screenshots or recordings in public/assets/ and populate paths below
      screenshot: null,
      videoDesktop: null,
      videoMobile: null,
      fallbackMode: 'hrm-interactive',
      urlLabel: 'portal.gaintpro.internal / attendance',
    },
    accent: '#84afe5',
    highlights: [
      '~70 employees across Admin & Employee portals',
      'Hashed email OTP + rate-limited JWT verification',
      'UNIQUE (employee_id, date) PostgreSQL constraint',
      '6 validated statuses + month-based retrieval API',
    ],
  },
  {
    id: 'retail-sales-pipeline',
    index: '02',
    category: 'Cloud ETL Project • Microsoft Azure',
    title: 'Retail Sales Data Pipeline',
    shortName: 'Retail Sales ETL',
    period: 'January 2025 – February 2025',
    hook: 'Automated end-to-end ETL workflow transforming raw CSV retail sales data into structured Azure SQL tables.',
    shortDescription:
      'Python data cleaning and schema validation paired with scheduled Azure Data Factory pipelines loading into Azure SQL Database.',
    problem:
      'Raw CSV retail sales files contained missing and anomalous values and lacked enforced schemas, making reliable downstream SQL querying and scheduled daily refreshes error-prone.',
    whatIBuilt:
      'Built Python transformation scripts to clean raw CSV records, handle missing or anomalous values, and validate schemas prior to ingestion. Modeled relational tables in Azure SQL Database with explicit data types, indexes, and primary key constraints, and configured scheduled Azure Data Factory (ADF) pipelines for automated daily refresh triggers and execution monitoring.',
    result:
      'Delivered a repeatable, automated daily cloud ETL pipeline landing clean, schema-validated retail sales data into structured Azure SQL Database tables ready for querying.',
    stack: ['Python', 'SQL', 'Azure Data Factory', 'Azure SQL Database'],
    links: {
      github: 'https://github.com/Rajeevappala',
      live: null,
    },
    media: {
      screenshot: null,
      videoDesktop: null,
      videoMobile: null,
      fallbackMode: 'etl-interactive',
      urlLabel: 'adf.azure.com / pipelines / retail-sales-daily',
    },
    accent: '#8fbaf0',
    highlights: [
      'Python CSV cleaning & pre-ingestion schema validation',
      'Azure SQL tables with indexes & primary keys',
      'Scheduled ADF daily refresh trigger & run monitoring',
      'Structured relational layer for analytical SQL queries',
    ],
  },
  {
    id: 'taxi-trip-db',
    index: '03',
    category: 'Database Engineering • SQL Server',
    title: 'Taxi Trip Data Structuring & Database Design',
    shortName: 'Taxi Trip 3NF DB',
    period: 'Database Engineering Project',
    hook: 'Normalizing unstructured TripData and FareData flat files into a strict 3NF Microsoft SQL Server relational schema.',
    shortDescription:
      '3NF relational schema with entity integrity constraints, precision geospatial type conversions, and set-based T-SQL loading.',
    problem:
      'Large unstructured TripData and FareData flat files stored coordinates as NVARCHAR strings and lacked normalization or referential constraints, blocking reliable geospatial queries and risking data anomalies.',
    whatIBuilt:
      'Designed and implemented normalized tables up to Third Normal Form (3NF) in Microsoft SQL Server with primary keys, foreign keys, and check constraints. Converted latitude and longitude coordinates from NVARCHAR to precision DECIMAL types and wrote structured, set-based T-SQL insertion scripts extracting only relevant attributes from flat files.',
    result:
      'Transformed raw unstructured trip and fare datasets into an integrity-checked 3NF relational database optimized for accurate geospatial and relational SQL querying.',
    stack: ['Microsoft SQL Server', 'T-SQL', 'Database Normalization (3NF)', 'Data Cleaning'],
    links: {
      github: 'https://github.com/Rajeevappala',
      live: null,
    },
    media: {
      screenshot: null,
      videoDesktop: null,
      videoMobile: null,
      fallbackMode: 'sql-interactive',
      urlLabel: 'sqlserver / TaxiTripDW / dbo.TripData_3NF',
    },
    accent: '#a3c4f1',
    highlights: [
      'TripData & FareData normalized up to 3NF',
      'Primary, foreign & check constraints for entity integrity',
      'NVARCHAR → DECIMAL precision coordinate conversion',
      'Set-based T-SQL bulk attribute extraction & loading',
    ],
  },
];

// Six curated screens for the Hero 3D cylinder (2 views per verified project so there is zero fabricated content)
export const HERO_RING_SCREENS = [
  {
    id: 'ring-hrm-portal',
    projectId: 'hrm-portal',
    eyebrow: '01 / HRM PORTAL',
    title: 'Workforce & Attendance UI',
    subtitle: 'React.js • Express • PostgreSQL',
    badge: '~70 Employees',
    metrics: ['OTP Auth + JWT', 'UNIQUE (employee_id, date)', '6 Status States'],
    theme: 'blue',
  },
  {
    id: 'ring-etl-pipeline',
    projectId: 'retail-sales-pipeline',
    eyebrow: '02 / CLOUD ETL',
    title: 'Retail Sales Data Pipeline',
    subtitle: 'Python • Azure Data Factory • Azure SQL',
    badge: 'Daily Trigger',
    metrics: ['CSV Schema Check', 'Anomaly Handling', 'Indexed SQL Tables'],
    theme: 'dark',
  },
  {
    id: 'ring-taxi-3nf',
    projectId: 'taxi-trip-db',
    eyebrow: '03 / DATABASE DESIGN',
    title: 'Taxi Trip 3NF Schema',
    subtitle: 'SQL Server • T-SQL • Normalization',
    badge: '3NF Integrity',
    metrics: ['TripData & FareData', 'NVARCHAR → DECIMAL', 'Set-Based T-SQL'],
    theme: 'blue',
  },
  {
    id: 'ring-hrm-auth',
    projectId: 'hrm-portal',
    eyebrow: 'SECURITY & AUTH',
    title: 'Hashed Email OTP + JWT',
    subtitle: 'Rate-Limited Verification APIs',
    badge: 'REST APIs',
    metrics: ['Protected Sessions', 'Month-Filtered Queries', 'Schema Planning'],
    theme: 'dark',
  },
  {
    id: 'ring-adf-monitor',
    projectId: 'retail-sales-pipeline',
    eyebrow: 'AZURE DATA FACTORY',
    title: 'Automated Pipeline Execution',
    subtitle: 'Ingestion • Cleaning • Monitoring',
    badge: 'Jan–Feb 2025',
    metrics: ['Extract Raw CSV', 'Transform via Python', 'Load Azure SQL'],
    theme: 'blue',
  },
  {
    id: 'ring-geospatial-sql',
    projectId: 'taxi-trip-db',
    eyebrow: 'PRECISION T-SQL',
    title: 'Geospatial Type Conversion',
    subtitle: 'PK / FK & Check Constraints',
    badge: 'Data Cleaning',
    metrics: ['Entity Integrity', 'Decimal Coordinates', 'Set-Based Inserts'],
    theme: 'dark',
  },
];
