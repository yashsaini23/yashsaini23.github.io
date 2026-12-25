/**
 * YASH SAINI PORTFOLIO CONFIGURATION
 * Personal details, project metadata, experience timelines, and links.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    firstName: "Yash",
    lastName: "Saini",
    fullName: "Yash Saini",
    monogram: "YS",
    role: "Fresher | Python Developer | AI & ML Engineer | Data Analyst",
    rolesArray: [
      "Fresher · Entry-Level Engineer",
      "Python & FastAPI Developer",
      "AI & Machine Learning Engineer",
      "Data Analyst (Python & SQL)",
      "Full-Stack Web Developer"
    ],
    headline: "Building Intelligent Solutions Through Code.",
    bio: "Final-year B.Tech Computer Science (AI & ML) fresher with hands-on experience in Python, SQL, Pandas, and NumPy for data cleaning, exploratory data analysis, and machine learning. Built and deployed FastAPI REST APIs and Streamlit dashboards, with Docker and Microsoft Azure exposure.",
    location: "Meerut, India",
    timezone: "Asia/Kolkata",
    availability: "Fresher · Open to Entry-Level & Internship Roles",
    isAvailable: true,
    phone: "+91 6398414062",
    email: "yashsaini23082005@gmail.com",
    github: "https://github.com/yashsaini23",
    linkedin: "https://www.linkedin.com/in/yash-saini-44035a309",
    resumeUrl: "#resume-modal"
  },

  about: {
    headline: "Engineering Ideas Into Functional Solutions.",
    lead: "I'm a final-year B.Tech Computer Science Engineering (AI & ML) fresher at IIMT University, Meerut, with practical experience in Python, SQL, machine learning, FastAPI backends, and cloud deployment.",
    paragraphs: [
      "As a fresher entering the software and AI industry, I focus on building production-minded systems rather than toy demos—pairing clean data pipelines and NLP models with containerized FastAPI services and live dashboards.",
      "My interests lie at the intersection of intelligent systems, data analytics, and scalable backend engineering.",
      "I believe good engineering isn't just about writing code. It's about building reliable, maintainable, and useful solutions."
    ],
    pillars: [
      {
        id: "mindset",
        title: "Engineering Mindset",
        subtitle: "Architecture & Problem Solving",
        description: "Breaking complex challenges into modular, deterministic components with a focus on algorithmic efficiency, clean REST contracts, and maintainability.",
        icon: "cpu"
      },
      {
        id: "ai-ml",
        title: "Applied AI & Data Analytics",
        subtitle: "ML, NLP & EDA",
        description: "Designing end-to-end workflows with Python, Pandas, NumPy, and Scikit-learn—from exploratory data analysis and probability modeling to emotion classification.",
        icon: "brain"
      },
      {
        id: "fullstack",
        title: "Backend & Cloud Deployment",
        subtitle: "FastAPI, Docker & Azure",
        description: "Building asynchronous FastAPI REST APIs, interactive Streamlit dashboards, MySQL schemas, and containerized workloads on Microsoft Azure.",
        icon: "layers"
      }
    ]
  },

  skills: {
    categories: [
      { id: "all", label: "All Skills" },
      { id: "languages", label: "Languages" },
      { id: "aiml", label: "Cloud & AI/ML" },
      { id: "web", label: "Web Development" },
      { id: "databases", label: "Backend & Databases" },
      { id: "tools", label: "Tools & Version Control" }
    ],
    items: [
      { name: "Python (Advanced)", category: "languages", level: "Core Proficiency", desc: "Backend APIs, ML pipelines, Pandas/NumPy data analysis, scripting" },
      { name: "SQL", category: "languages", level: "Core Proficiency", desc: "Complex queries, joins, aggregations, relational data modeling" },
      { name: "JavaScript", category: "languages", level: "Core Proficiency", desc: "Modern ES6+, asynchronous JS, DOM manipulation, web APIs" },
      { name: "R", category: "languages", level: "Working Knowledge", desc: "Statistical computing and exploratory data analysis" },
      { name: "Scala", category: "languages", level: "Working Knowledge", desc: "Functional & JVM data-processing fundamentals" },

      { name: "Machine Learning & NLP", category: "aiml", level: "Core Proficiency", desc: "Scikit-learn, classification, emotion detection, predictive modeling" },
      { name: "Data Cleaning & EDA", category: "aiml", level: "Core Proficiency", desc: "Pandas, NumPy, data preprocessing, exploratory data analysis" },
      { name: "Statistical & Probability Modeling", category: "aiml", level: "Core Proficiency", desc: "Data visualization, distributions, statistical analysis" },
      { name: "Microsoft Azure", category: "aiml", level: "Working Knowledge", desc: "Cloud workload deployment, configuration, monitoring, troubleshooting" },

      { name: "HTML5 & CSS3", category: "web", level: "Core Proficiency", desc: "Semantic markup, responsive web design, modern layouts" },
      { name: "Streamlit", category: "web", level: "Core Proficiency", desc: "Live interactive ML & real-time data dashboards" },
      { name: "ReactJS", category: "web", level: "Working Knowledge", desc: "Component-based UI architecture and state management" },

      { name: "FastAPI & REST APIs", category: "databases", level: "Core Proficiency", desc: "Asynchronous Python REST APIs, Pydantic validation, OpenAPI" },
      { name: "MySQL & DBMS", category: "databases", level: "Core Proficiency", desc: "100+ SQL queries, joins, relational schema design, indexing" },
      { name: "MongoDB", category: "databases", level: "Working Knowledge", desc: "NoSQL document storage and flexible schemas" },

      { name: "Git & GitHub", category: "tools", level: "Core Proficiency", desc: "Version control, branching workflows, collaborative repositories" },
      { name: "Docker", category: "tools", level: "Working Knowledge", desc: "Containerized FastAPI services and reproducible deployments" },
      { name: "Postman & Linux", category: "tools", level: "Core Proficiency", desc: "API testing, CLI workflows, VS Code debugging" }
    ]
  },

  projects: [
    {
      id: "sentiverse",
      number: "01",
      title: "SENTIVERSE",
      subtitle: "AI Recommendation Engine (05/2026 – 06/2026)",
      category: "AI / NLP / Backend",
      description: "An NLP-based entertainment recommendation engine that classifies 15+ emotions with 87% prediction accuracy, served via a containerized FastAPI backend.",
      problemStatement: "Standard recommendation systems rely on static genre tags or coarse click history, missing the user's immediate emotional context.",
      solutionOverview: "Developed an NLP-based emotion classification and recommendation pipeline exposed through FastAPI REST APIs and containerized with Docker for scalable deployment.",
      techStack: ["Python", "FastAPI", "NLP", "Scikit-learn", "Docker", "REST APIs"],
      highlights: [
        "Classifies 15+ distinct emotions with 87% prediction accuracy",
        "Engineered a modular FastAPI backend exposing clean REST APIs",
        "Containerized with Docker for reproducible, scalable deployment",
        "Built end-to-end NLP preprocessing and recommendation ranking logic"
      ],
      githubUrl: "https://github.com/yashsaini23/sentiverse-ai",
      demoUrl: "https://sentiverse-ai.streamlit.app/",
      featured: true,
      architectureBadge: "Containerized NLP API"
    },
    {
      id: "skycastai",
      number: "02",
      title: "SKYCASTAI",
      subtitle: "Live Weather Dashboard (02/2026 – 03/2026)",
      category: "Full-Stack Data App",
      description: "A live Streamlit weather dashboard integrating a third-party WeatherAPI, serving real-time forecasts for 1,000+ cities.",
      problemStatement: "Users need fast, reliable, real-time meteorological forecasts across global cities without cluttered interfaces or fragile API handling.",
      solutionOverview: "Built and deployed a live Streamlit dashboard integrating third-party WeatherAPI endpoints with structured Pandas data processing and Scikit-learn analytics.",
      techStack: ["Python", "Pandas", "Scikit-learn", "Streamlit", "WeatherAPI"],
      highlights: [
        "Serving real-time weather forecasts for 1,000+ cities worldwide",
        "Live production deployment on Streamlit Cloud",
        "Third-party WeatherAPI integration with structured error handling",
        "Clean interactive visualization of temperature, humidity, and forecast trends"
      ],
      githubUrl: "https://github.com/yashsaini23",
      demoUrl: "https://skycastweather.streamlit.app/",
      featured: true,
      architectureBadge: "Live Streamlit Deployment"
    },
    {
      id: "house-price-prediction",
      number: "03",
      title: "HOUSE PRICE PREDICTION",
      subtitle: "Machine Learning-Based Price Prediction System",
      category: "Machine Learning / Data Science",
      description: "A predictive machine learning application designed to estimate house prices using relevant property features and historical data.",
      problemStatement: "Real estate valuations involve multidimensional variables—square footage, neighborhood demographics, zoning, and condition—making manual valuation inconsistent.",
      solutionOverview: "Engineered a predictive pipeline utilizing robust feature extraction, outlier handling, and regularized regression algorithms to deliver accurate price valuations.",
      techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
      highlights: [
        "Data preprocessing and imputation of missing real estate values",
        "Feature engineering including correlation analysis and categorical encoding",
        "Model training across regularized regression and ensemble models",
        "Model evaluation and validation against unseen test sets"
      ],
      githubUrl: "https://github.com/yashsaini23",
      demoUrl: "https://github.com/yashsaini23",
      featured: true,
      architectureBadge: "Predictive Analytics Pipeline"
    }
  ],

  experience: [
    {
      id: "jspiders",
      role: "Data Analytics with Python Full Stack (Training)",
      organization: "Jspiders, Noida",
      organizationUrl: "#",
      location: "Noida, India",
      duration: "08/2026 – Present",
      status: "Ongoing",
      responsibilities: [
        "Trained in core Python and web technologies: HTML/CSS, JavaScript, FastAPI, and Streamlit.",
        "Practiced data cleaning, data analysis, and data visualization using Python, Pandas, and NumPy.",
        "Wrote 100+ SQL queries, joins, and database operations in MySQL."
      ],
      technologies: ["Python", "FastAPI", "Streamlit", "Pandas", "NumPy", "MySQL"]
    },
    {
      id: "internselite",
      role: "Cloud Computing Intern / Trainee",
      organization: "InternsElite, Meerut",
      organizationUrl: "#",
      location: "Meerut, India",
      duration: "08/2025 – 10/2025",
      status: "Completed",
      responsibilities: [
        "Deployed 10+ cloud workloads on Microsoft Azure, cutting deployment time by 20% through improved configuration, monitoring, and troubleshooting.",
        "Collaborated with a 5-member team to automate deployment workflows and document cloud configurations."
      ],
      technologies: ["Microsoft Azure", "Cloud Computing", "Automation", "Monitoring", "Troubleshooting"]
    }
  ],

  education: {
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering (AI & ML)",
    institution: "IIMT University, Meerut",
    location: "Meerut, India",
    duration: "08/2023 – Present (Final Year)",
    status: "Fresher · Final Year",
    cgpa: "Latest SGPA: 7.14",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Machine Learning",
      "Software Engineering",
      "Cloud Computing"
    ],
    schools: [
      { name: "TRM Public School", level: "Senior Secondary (Class XII), CBSE", score: "60.8%", year: "2023" },
      { name: "TRM Public School", level: "Secondary (Class X), CBSE", score: "66.7%", year: "2021" }
    ]
  },

  certifications: [
    {
      id: "nptel-iot",
      name: "Introduction to Internet of Things (IoT)",
      issuer: "NPTEL, Meerut",
      completionDate: "07/2025 – 10/2025",
      credentialUrl: "https://nptel.ac.in",
      skillsCovered: ["Sensor Networks", "IoT Protocols", "Embedded Systems", "Device-to-Cloud"],
      verified: true
    },
    {
      id: "nptel-cloud",
      name: "Cloud Computing",
      issuer: "NPTEL, Meerut",
      completionDate: "01/2025 – 04/2025",
      credentialUrl: "https://nptel.ac.in",
      skillsCovered: ["Cloud Architectures", "Virtualization", "Resource Management"],
      verified: true
    },
    {
      id: "samatrix-da",
      name: "Data Analysis Using Python",
      issuer: "Samatrix, Meerut",
      completionDate: "08/2024 – 01/2025",
      credentialUrl: "#",
      skillsCovered: ["Data Cleaning", "Pandas", "NumPy", "EDA"],
      verified: true
    },
    {
      id: "samatrix-prob",
      name: "Probability Modelling Using Python",
      issuer: "Samatrix, Meerut",
      completionDate: "08/2024 – 01/2025",
      credentialUrl: "#",
      skillsCovered: ["Probability Distributions", "Statistical Models", "Data Analysis"],
      verified: true
    },
    {
      id: "samatrix-ai",
      name: "Foundations of AI, Data Science & Analytics",
      issuer: "Samatrix, Meerut",
      completionDate: "08/2023 – 01/2024",
      credentialUrl: "#",
      skillsCovered: ["ML Algorithms", "Data Processing", "Predictive Analytics"],
      verified: true
    }
  ],

  presence: {
    github: {
      username: "yashsaini23",
      profileUrl: "https://github.com/yashsaini23",
      description: "Explore open-source repositories, NLP pipelines, and FastAPI backends."
    },
    linkedin: {
      username: "yash-saini-44035a309",
      profileUrl: "https://www.linkedin.com/in/yash-saini-44035a309",
      description: "Connect for entry-level opportunities, internships, and technical collaborations."
    }
  },

  contact: {
    headline: "Have an Interesting Problem to Solve?",
    subheadline: "I'm a final-year B.Tech (AI & ML) fresher actively seeking entry-level Python Developer, Data Analyst, and AI/ML Engineer opportunities.",
    email: "yashsaini23082005@gmail.com",
    phone: "+91 6398414062",
    location: "Meerut, India",
    availabilityNote: "Fresher · Available for Entry-Level Roles & Internships"
  },

  terminalInitialLog: [
    "> Initializing developer environment...",
    "> Profile: Yash Saini | Fresher (B.Tech CSE AI & ML)",
    "> Python: Ready | FastAPI & Docker: Operational",
    "> ML & Data: Scikit-learn, Pandas, NumPy, SQL Active",
    "> Status: Seeking entry-level Data Analyst / Python / AI roles."
  ]
};
