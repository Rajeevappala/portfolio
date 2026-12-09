export const SKILL_CATEGORIES = [
  {
    id: 'data-engineering',
    label: 'Data Engineering',
    filterLabel: 'Data Engineering',
    badge: 'CURRENT LEARNING FOCUS',
    featured: true,
    description:
      'Expanding hands-on capability in cloud data pipelines, lakehouse storage, and scalable transformation workflows.',
  },
  {
    id: 'databases',
    label: 'Databases',
    filterLabel: 'Databases',
    badge: 'MODELING & QUERYING',
    featured: false,
    description:
      'Relational schema design (1NF–3NF), integrity constraints, and analytical SQL querying across cloud and on-prem engines.',
  },
  {
    id: 'software-development',
    label: 'Software Development',
    filterLabel: 'Software Development',
    badge: 'PROFESSIONAL & PROJECTS',
    featured: false,
    description:
      'Production React & Vite interfaces, RESTful API integration, and full-stack Node.js application workflows.',
  },
  {
    id: 'cloud-tools',
    label: 'Cloud & Development Tools',
    filterLabel: 'Cloud & Tools',
    badge: 'ECOSYSTEM & WORKFLOW',
    featured: false,
    description:
      'Daily engineering environment, version control, API verification, scripting, and BI visualization.',
  },
];

export const PIPELINE_STAGES = [
  { id: 'adf', label: 'Azure Data Factory', role: 'Orchestrate' },
  { id: 'adls', label: 'ADLS Gen2', role: 'Store' },
  { id: 'databricks', label: 'Databricks / Spark', role: 'Transform' },
  { id: 'azuresql', label: 'Azure SQL', role: 'Serve' },
];

// Strictly verified from resume. Experience tiers distinguish real usage without percentage ratings.
export const SKILLS = [
  // 1. Data Engineering
  { id: 'adf', name: 'Azure Data Factory', category: 'data-engineering', tier: 'project', icon: 'adf' },
  { id: 'databricks', name: 'Azure Databricks', category: 'data-engineering', tier: 'learning', icon: 'databricks' },
  { id: 'pyspark', name: 'Apache Spark / PySpark', category: 'data-engineering', tier: 'learning', icon: 'spark' },
  { id: 'adls', name: 'ADLS Gen2', category: 'data-engineering', tier: 'learning', icon: 'adls' },
  { id: 'synapse', name: 'Azure Synapse', category: 'data-engineering', tier: 'learning', icon: 'synapse' },
  { id: 'etl', name: 'ETL / ELT', category: 'data-engineering', tier: 'project', icon: 'etl' },
  { id: 'event-hubs', name: 'Azure Event Hubs', category: 'data-engineering', tier: 'learning', icon: 'eventhubs' },

  // 2. Databases
  { id: 'sql', name: 'SQL / T-SQL', category: 'databases', tier: 'project', icon: 'sql' },
  { id: 'sqlserver', name: 'Microsoft SQL Server', category: 'databases', tier: 'project', icon: 'sqlserver' },
  { id: 'azure-sql', name: 'Azure SQL Database', category: 'databases', tier: 'project', icon: 'azuresql' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'databases', tier: 'project', icon: 'postgresql' },
  { id: 'mysql', name: 'MySQL', category: 'databases', tier: 'project', icon: 'mysql' },

  // 3. Software Development
  { id: 'react', name: 'React.js', category: 'software-development', tier: 'professional', icon: 'react' },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'software-development', tier: 'professional', icon: 'javascript' },
  { id: 'html-css', name: 'HTML5 / CSS3', category: 'software-development', tier: 'professional', icon: 'htmlcss' },
  { id: 'nodejs', name: 'Node.js', category: 'software-development', tier: 'project', icon: 'nodejs' },
  { id: 'express', name: 'Express.js', category: 'software-development', tier: 'project', icon: 'express' },
  { id: 'rest-api', name: 'REST APIs', category: 'software-development', tier: 'professional', icon: 'api' },
  { id: 'vite', name: 'Vite', category: 'software-development', tier: 'professional', icon: 'vite' },

  // 4. Cloud & Development Tools
  { id: 'azure', name: 'Microsoft Azure', category: 'cloud-tools', tier: 'learning', icon: 'azure' },
  { id: 'git', name: 'Git', category: 'cloud-tools', tier: 'professional', icon: 'git' },
  { id: 'github', name: 'GitHub', category: 'cloud-tools', tier: 'professional', icon: 'github' },
  { id: 'postman', name: 'Postman', category: 'cloud-tools', tier: 'professional', icon: 'postman' },
  { id: 'vscode', name: 'VS Code', category: 'cloud-tools', tier: 'professional', icon: 'vscode' },
  { id: 'powerbi', name: 'Power BI', category: 'cloud-tools', tier: 'project', icon: 'powerbi' },
  { id: 'python', name: 'Python', category: 'cloud-tools', tier: 'project', icon: 'python' },
];

export const TIER_LABELS = {
  professional: 'Professional',
  project: 'Projects',
  learning: 'Learning',
};
