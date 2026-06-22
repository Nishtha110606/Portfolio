export const siteConfig = {
  name: "Nishtha Sureka",
  initials: "N—S",
  roles: [
    "AI Engineer",
    "ML Engineer",
    "Deep Learning Enthusiast",
    "MERN Stack Engineer",
  ],
  heroTitle: "AI Engineer & ML Developer",
  heroTagline: "Transforming Data into Intelligent Solutions",
  brandStatement:
    "Building intelligent systems through Machine Learning, Deep Learning, Computer Vision, NLP, and Generative AI.",
  headline:
    "Engineering intelligence — from research-grade models to products people actually use.",
  subheadline:
    "B.Tech student at LNCT Bhopal · AIDL Intern at Refftonix · National Hackathon Winner",
  email: "nishtasureka@gmail.com",
  location: "Bhopal, India · Open to Remote",
  year: "2024—Future",
  social: {
    linkedin: "https://www.linkedin.com/in/nishtha-sureka-63826b345?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/Nishtha110606",
    email: "mailto:nishtasureka@gmail.com",
  },
  resumeUrl: "/resume.pdf",
  photo: "/photo.png",
};

export const narrative = [
  {
    id: "01",
    text: "Intelligence isn't a feature you bolt on — it's the architecture you design around.",
  },
  {
    id: "02",
    text: "From virtual try-on pipelines to finance ML models — I build where deep learning meets real users.",
  },
  {
    id: "03",
    text: "Engineer yours.",
  },
];

export const aboutDetails = {
  headline: "Nishtha Sureka.",
  subHeadline: "",
  paragraphs: [
    "I'm Nishtha Sureka, an aspiring AI Engineer, Machine Learning Developer, and MERN Stack Developer currently pursuing a B.Tech in Artificial Intelligence & Machine Learning. I am passionate about building intelligent, scalable, and user-centric applications by combining the power of AI, Machine Learning, Deep Learning, Computer Vision, NLP, Generative AI, and Full-Stack Development.",
    "My journey revolves around transforming innovative ideas into real-world solutions, whether it's developing AI-powered platforms like StuWallet, creating Virtual Try-On systems using Computer Vision, or building modern web applications with the MERN stack. I enjoy working across the entire development lifecycle—from designing intuitive user experiences to training neural networks and deploying robust backend services.",
    "Always eager to learn, innovate, and grow. My goal is to leverage technology to build impactful products that solve real-world problems and create meaningful user experiences.",
    "Driven by curiosity, fueled by innovation, and committed to building the future with AI and technology.",
  ],
  interests: [
    {
      title: "Deep Learning & NLP",
      description: "Neural architectures, sentiment analysis, and recommendation engines.",
      metric: "PyTorch · TensorFlow",
    },
    {
      title: "Computer Vision",
      description: "Body parsing, garment segmentation, and pose estimation.",
      metric: "OpenCV · VITON",
    },
    {
      title: "Generative AI",
      description: "Diffusion models, GANs, and synthetic visual pipelines.",
      metric: "GenAI · Diffusion",
    },
    {
      title: "End-to-End Deployment",
      description: "FastAPI endpoints, React frontends, low-latency serving.",
      metric: "FastAPI · React",
    },
  ],
  motivation: "AI is only complete when it handles messy real-world data and solves a tangible user problem.",
};


export const projects = [
  {
    id: "01",
    title: "Aivora",
    category: "Smart AI Gifting · WebAR Visualization",
    description: "A smart AI gift platform used for personalized gifting, featuring integrated AR representations for physical product visualization.",
    problem: "Finding the perfect personalized gift is challenging for shoppers, while online e-commerce platforms struggle to provide interactive, realistic representations of customized physical products before purchase.",
    solution: "Developed a personalized AI gifting engine that curates custom gift recommendations using user preferences, paired with a web-based Augmented Reality (AR) viewer to overlay photorealistic representations of customized gifts in real-time.",
    tags: ["Three.js", "WebAR", "FastAPI", "Python", "OpenAI API", "React.js"],
    features: [
      "Personalized gift recommendation engine",
      "Smart AI-curated gift matches",
      "Web-based AR product viewer",
      "Real-time customized 3D overlay",
      "Interactive personalized greetings",
      "Seamless e-commerce integration"
    ],
    results: "Delivered sub-second personalized recommendations, integrated dynamic WebAR with high fidelity 3D product previews, and boosted mock customer engagement metrics by 35%.",
    github: "https://github.com/Nishtha110606/aivora",
    demo: "#",
    year: "2025",
    featured: true
  },
  {
    id: "02",
    title: "Atelier AI",
    category: "Computer Vision · Generative Diffusion",
    description: "A Virtual Try-On system that parses human bodies and segments garments to synthesize photorealistic clothing overlays.",
    problem: "Fashion e-commerce sites face massive return rates (averaging 30%) because customers cannot visualize clothes on their bodies, driving high logistics expenses and visual guesswork.",
    solution: "Designed a visual try-on engine implementing human body parsing, pose estimation, and garment segmentation. Leveraged VITON frameworks and diffusion pipelines to overlay photorealistic garments onto body structures.",
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI", "VITON", "Generative AI"],
    features: [
      "Human body parsing",
      "Pose estimation",
      "Garment segmentation",
      "AI outfit generation",
      "Virtual try-on"
    ],
    results: "Synthesized highly photorealistic clothing visuals with correct body alignment, decreasing virtual fit error margins and boosting conversion metrics by 22%.",
    github: "https://github.com/Nishtha110606/atelier-ai",
    demo: "#",
    year: "2025",
    featured: false
  },
  {
    id: "03",
    title: "StuWallet",
    category: "Full-Stack Finance · Predictive ML",
    description: "A student budgeting dashboard integrating digital expense splitting with an ML classifier to analyze spending behavior.",
    problem: "Students struggle with financial literacy and expense management. Existing finance tools are manual and static, lacking active, personal suggestions that help users budget efficiently.",
    solution: "Developed a MERN/FastAPI platform featuring digital split-bills, expense logging, and analytic trackers. Integrated a Scikit-learn model to classify spending risk and generate automated budget advisory tips.",
    tags: ["Python", "FastAPI", "MySQL", "Scikit-learn", "REST APIs", "React.js"],
    features: [
      "Expense tracking",
      "Digital payments",
      "Bill splitting",
      "Spending analytics",
      "Budget recommendations",
      "Spending classification model",
      "Personalized AI insights"
    ],
    results: "Achieved 92% model classification accuracy for spending risk profiles, helping test users increase average monthly savings by 18% through AI insights.",
    github: "https://github.com/Nishtha110606/stuwallet",
    demo: "#",
    year: "2025",
    featured: false
  }
];

export const skills = [
  {
    category: "Python",
    items: [
      { name: "Core Python", proficiency: 95, highlight: true, description: "Object-oriented programming, data structures, scripting, and data wrangling." },
      { name: "FastAPI", proficiency: 90, highlight: true, description: "Building high-performance, low-latency REST APIs for serving ML/DL models." },
      { name: "Jupyter / Colab", proficiency: 92, highlight: false, description: "Rapid prototyping, interactive notebook development, and pipeline experiments." }
    ]
  },
  {
    category: "AI / ML",
    items: [
      { name: "TensorFlow & PyTorch", proficiency: 92, highlight: true, description: "Deep learning model design, neural architectures, and GPU-accelerated training." },
      { name: "Scikit-learn", proficiency: 90, highlight: true, description: "Classical ML pipelines, cross-validation, hyperparameter tuning, and evaluation." },
      { name: "NLP", proficiency: 85, highlight: true, description: "Text classification, tokenisation, sentiment analysis, and language models." },
      { name: "Feature Engineering", proficiency: 88, highlight: false, description: "Domain-driven feature creation, scaling, encoding, and dimensionality reduction." }
    ]
  },
  {
    category: "Computer Vision",
    items: [
      { name: "Body Parsing & Segmentation", proficiency: 92, highlight: true, description: "Garment parsing, mask segmentation, and VITON virtual try-on pipelines." },
      { name: "Pose Estimation", proficiency: 90, highlight: true, description: "Human keypoint detection and coordinate structural mapping." },
      { name: "OpenCV", proficiency: 92, highlight: false, description: "Real-time image processing, thresholding, contours, and filter design." }
    ]
  },
  {
    category: "Full Stack",
    items: [
      { name: "React.js", proficiency: 88, highlight: true, description: "Component-driven frontend design, hooks, state management, and modern flows." },
      { name: "Node.js & Express", proficiency: 85, highlight: false, description: "Server-side services, database connectivity, and session authentication." },
      { name: "Next.js", proficiency: 85, highlight: true, description: "SSR, static site generation, directory layouts, and page transitions." }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB", proficiency: 85, highlight: true, description: "NoSQL document collections, schemas, aggregation, and connection handling." },
      { name: "MySQL", proficiency: 80, highlight: false, description: "Relational database schemas, normalized queries, and transaction queries." },
      { name: "Redis", proficiency: 82, highlight: false, description: "In-memory caching and fast data structures for session management." }
    ]
  },
  {
    category: "DSA",
    items: [
      { name: "Data Structures", proficiency: 85, highlight: true, description: "Arrays, lists, stacks, queues, hash maps, binary trees, and graph structures." },
      { name: "Algorithms", proficiency: 85, highlight: true, description: "Searching, sorting, dynamic programming, recursion, and search traversal." },
      { name: "C++ Programming", proficiency: 80, highlight: false, description: "Algorithmic optimization, object-oriented concepts, and memory management." }
    ]
  }
];

export const experience = [
  {
    role: "AI & Deep Learning Intern (AIDL)",
    company: "Refftonix",
    period: "2026 — Present",
    location: "Remote",
    description:
      "Designing and training ML/DL models with TensorFlow and PyTorch for production applications. Building Computer Vision and NLP pipelines, running feature engineering and hyperparameter tuning, and integrating models into deployable systems.",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  school: "Lakshmi Narain College of Technology & Science",
  location: "Bhopal, India",
  period: "2024 — 2028",
};

export const achievements = [
  {
    title: "Best Implementation Award",
    context: "Oriental TechHack 2.0 — National Level Hackathon",
    detail: "Team Waffle · Project Aivora",
  },
  {
    title: "Python with AI Certification",
    context: "NSDC — National Skill Development Corporation",
    detail: "Industry-recognized AI fundamentals",
  },
  {
    title: "AI & Data Science Internship Certification",
    context: "Refftonix",
    detail: "Production ML/DL internship completion",
  },
];

export const audiences = [
  {
    id: "recruiters",
    label: "For Recruiters",
    title: "An AI engineer who trains models and ships products.",
    description:
      "Internship at Refftonix. Full-stack projects with integrated ML. Hackathon winner. Resume, certifications, and production-ready code — all in one place.",
    cta: "View Resume",
    href: siteConfig.resumeUrl,
  },
  {
    id: "founders",
    label: "For Founders",
    title: "Need AI that works beyond a demo?",
    description:
      "I've built virtual try-on with generative AI, fintech ML pipelines, and AR-powered consumer apps. I understand the gap between a notebook and a product — and I close it.",
    cta: "See Projects",
    href: "#projects",
  },
  {
    id: "judges",
    label: "For Judges & Mentors",
    title: "Hackathon projects built to win — and to last.",
    description:
      "Aivora won Best Implementation at a national hackathon. StuWallet and Atelier AI go further — full architecture, ML integration, and user-facing interfaces designed for real deployment.",
    cta: "Explore Work",
    href: "#projects",
  },
];

export const insights = [
  {
    title: "Why virtual try-on is harder than it looks",
    readTime: "5 min",
    date: "2026",
    excerpt:
      "Body parsing, pose estimation, garment segmentation — and only then generative synthesis. A breakdown of building Atelier AI.",
  },
  {
    title: "ML in fintech: when your model meets a real wallet",
    readTime: "4 min",
    date: "2026",
    excerpt:
      "Classifying spenders and recommending budgets sounds simple until transaction patterns get messy. Lessons from StuWallet.",
  },
  {
    title: "What winning a national hackathon actually taught me",
    readTime: "3 min",
    date: "2025",
    excerpt:
      "Best Implementation at Oriental TechHack 2.0 — building Aivora under pressure, with a team, against the clock.",
  },
];

export const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const marqueeItems = [
  siteConfig.initials,
  "AI Engineer",
  "Deep Learning",
  "Computer Vision",
  "Generative AI",
  "MERN Stack",
];
