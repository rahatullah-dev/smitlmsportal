/**
 * Mock Data Repository for SMIT Courses
 */
export const mockCourses = [
  {
    id: 'course-1',
    title: 'Certified Web & Mobile App Development',
    slug: 'web-mobile-app-development',
    category: 'Software Development',
    level: 'Beginner to Advanced',
    duration: '1 Year (3 Trimesters)',
    totalHours: '360 Hours',
    rating: 4.9,
    enrolledCount: '45,000+',
    instructor: 'SMIT Senior Faculty & Industry Experts',
    badge: 'Most Popular',
    bgGradient: 'from-teal-600 to-emerald-700',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    description: 'Master full-stack web and mobile development starting from HTML5/CSS3 to modern React 19, Next.js, Node.js, Express, and React Native mobile applications.',
    prerequisites: 'Basic Computer Literacy, Pass SMIT Entrance Test',
    skills: ['HTML5/CSS3', 'JavaScript ES6+', 'React.js', 'Node.js & Express', 'MongoDB', 'React Native', 'Git/GitHub'],
    curriculum: [
      { trimester: 'Module 1: Web Foundations', topics: ['Semantic HTML5 & Responsive CSS3', 'JavaScript ES6+ Fundamentals', 'DOM Manipulation & Git'] },
      { trimester: 'Module 2: Modern Frontend', topics: ['React.js Architecture & Hooks', 'Tailwind CSS & State Management', 'REST API Integration'] },
      { trimester: 'Module 3: Full Stack & Mobile', topics: ['Node.js & Express Server', 'MongoDB & Mongoose Database', 'React Native Cross-Platform Apps'] }
    ]
  },
  {
    id: 'course-2',
    title: 'Artificial Intelligence & Agentic AI',
    slug: 'ai-agentic-ai-engineering',
    category: 'AI & Data Science',
    level: 'Intermediate',
    duration: '6 Months',
    totalHours: '180 Hours',
    rating: 4.95,
    enrolledCount: '28,000+',
    instructor: 'SMIT AI Labs & Deep Learning Faculty',
    badge: 'Cutting Edge',
    bgGradient: 'from-emerald-700 to-teal-800',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    description: 'Learn Machine Learning algorithms, Deep Neural Networks, Large Language Models (LLMs), LangChain, and build autonomous AI agents using Python.',
    prerequisites: 'Basic Python programming knowledge or Web Development background',
    skills: ['Python 3', 'TensorFlow/PyTorch', 'LangChain', 'Prompt Engineering', 'Vector DBs (Chroma/Pinecone)', 'OpenAI API'],
    curriculum: [
      { trimester: 'Module 1: Python & Data Science', topics: ['Python for Data Science', 'NumPy, Pandas & Matplotlib', 'Exploratory Data Analysis'] },
      { trimester: 'Module 2: Machine Learning', topics: ['Supervised & Unsupervised ML', 'Scikit-Learn', 'Neural Networks with PyTorch'] },
      { trimester: 'Module 3: LLMs & AI Agents', topics: ['Transformers Architecture', 'LangChain Agent Framework', 'Autonomous Multi-Agent Deployments'] }
    ]
  },
  {
    id: 'course-3',
    title: 'Cyber Security & Ethical Hacking',
    slug: 'cyber-security-ethical-hacking',
    category: 'Cyber Security',
    level: 'Beginner to Intermediate',
    duration: '6 Months',
    totalHours: '180 Hours',
    rating: 4.85,
    enrolledCount: '18,500+',
    instructor: 'SMIT Security Operations Lab',
    badge: 'High Demand',
    bgGradient: 'from-slate-800 to-teal-900',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    description: 'Understand network security fundamentals, penetration testing methodology, threat hunting, vulnerability assessment, and Linux server hardening.',
    prerequisites: 'Basic Networking concepts & Computer fundamentals',
    skills: ['Network Security', 'Penetration Testing', 'Wireshark & Nmap', 'Metasploit', 'Linux Hardening', 'OWASP Top 10'],
    curriculum: [
      { trimester: 'Module 1: Networking & Linux', topics: ['OSI Model & TCP/IP Protocol', 'Linux Command Line Mastery', 'Network Sniffing & Analysis'] },
      { trimester: 'Module 2: Ethical Hacking', topics: ['Reconnaissance & Footprinting', 'Vulnerability Assessment', 'Web Application Security'] },
      { trimester: 'Module 3: SOC & Defense', topics: ['SIEM Tools (Splunk/ELK)', 'Incident Response', 'Security Compliance & Audit'] }
    ]
  },
  {
    id: 'course-4',
    title: 'Cloud Native & DevOps Engineering',
    slug: 'cloud-native-devops-engineering',
    category: 'Cloud & DevOps',
    level: 'Intermediate',
    duration: '6 Months',
    totalHours: '180 Hours',
    rating: 4.88,
    enrolledCount: '15,000+',
    instructor: 'Certified DevOps Architects',
    badge: 'Enterprise Level',
    bgGradient: 'from-teal-700 to-slate-900',
    thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800',
    description: 'Master Docker containerization, Kubernetes orchestration, CI/CD pipelines, Infrastructure as Code (Terraform), and AWS cloud infrastructure deployment.',
    prerequisites: 'Command line familiarity & Basic Linux',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'GitHub Actions', 'Prometheus & Grafana'],
    curriculum: [
      { trimester: 'Module 1: Containerization', topics: ['Docker Architecture & Images', 'Docker Compose', 'Multi-stage Builds'] },
      { trimester: 'Module 2: Orchestration & Cloud', topics: ['Kubernetes Clusters & Deployments', 'AWS Core Services (EC2, S3, RDS)', 'Helm Package Manager'] },
      { trimester: 'Module 3: Automation & Monitoring', topics: ['CI/CD Pipelines with GitHub Actions', 'Terraform IaC', 'Grafana & Monitoring'] }
    ]
  },
  {
    id: 'course-5',
    title: 'Graphic Design, UI/UX & Product Design',
    slug: 'graphic-design-ui-ux-product-design',
    category: 'Design & Creative',
    level: 'Beginner',
    duration: '6 Months',
    totalHours: '180 Hours',
    rating: 4.92,
    enrolledCount: '32,000+',
    instructor: 'Creative Design Mentors',
    badge: 'Creative Focus',
    bgGradient: 'from-amber-600 to-teal-700',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    description: 'Design captivating visual identities, Adobe Photoshop & Illustrator graphics, user interface wireframes, interactive Figma prototypes, and design systems.',
    prerequisites: 'Basic Computer Operations & Design Interest',
    skills: ['Figma Mastery', 'Adobe Illustrator', 'Adobe Photoshop', 'UI Design Tokens', 'UX Research', 'Design Systems'],
    curriculum: [
      { trimester: 'Module 1: Graphic Design Fundamentals', topics: ['Color Theory & Typography', 'Adobe Illustrator Vector Art', 'Adobe Photoshop Compositing'] },
      { trimester: 'Module 2: UX Research & Wireframing', topics: ['User Persona & Journey Maps', 'Information Architecture', 'Low-fidelity Wireframing'] },
      { trimester: 'Module 3: UI Design Systems & Figma', topics: ['Figma Components & Auto Layout', 'Interactive Prototyping', 'Usability Testing & Handoff'] }
    ]
  },
  {
    id: 'course-6',
    title: 'Python Programming & Data Analytics',
    slug: 'python-data-analytics',
    category: 'AI & Data Science',
    level: 'Beginner',
    duration: '4 Months',
    totalHours: '120 Hours',
    rating: 4.87,
    enrolledCount: '22,000+',
    instructor: 'SMIT Data Analytics Team',
    badge: 'Fast Track',
    bgGradient: 'from-teal-800 to-emerald-900',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
    description: 'Kickstart your data career by mastering Python syntax, SQL databases, PowerBI dashboards, and data visualization techniques.',
    prerequisites: 'High School Mathematics background',
    skills: ['Python 3', 'SQL Databases', 'Power BI', 'Excel Advanced', 'Pandas & Seaborn'],
    curriculum: [
      { trimester: 'Module 1: Python Core', topics: ['Data Types, Functions & OOP', 'File Handling & APIs', 'Data Cleaning'] },
      { trimester: 'Module 2: SQL & Business Intelligence', topics: ['Relational Database Queries', 'PostgreSQL & MySQL', 'Power BI Dashboard Creation'] }
    ]
  }
];

export const COURSE_CATEGORIES = [
  'All',
  'Software Development',
  'AI & Data Science',
  'Cyber Security',
  'Cloud & DevOps',
  'Design & Creative'
];
