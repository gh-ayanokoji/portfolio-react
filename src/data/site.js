export const profile = {
  name: "Ayan Mahboob",
  role: "Software Engineer",
  email: "ayanm4087@gmail.com",
  phone: "6202070154",
  phoneHref: "tel:+916202070154",
  github: "https://github.com/gh-ayanokoji",
  resumeFile: "/assets/resume/ayan-mahboob-resume.pdf",
  resumeDownloadName: "Ayan-Mahboob-Resume.pdf",
  avatar: "/assets/images/profile/ayan-avatar.jpg",
  driveFolder: "https://drive.google.com/drive/folders/16atniLhntpxNtUoTWQXb-krvWUPLgey5",
};

export const navItems = [
  { label: "Home", to: "/#home", section: "home" },
  { label: "About", to: "/#about", section: "about" },
  { label: "Services", to: "/#services", section: "services" },
  { label: "Projects", to: "/#projects", section: "projects" },
  { label: "Edits", to: "/#edits", section: "edits" },
  { label: "Contact", to: "/#contact", section: "contact" },
  { label: "Resume", to: "/resume", page: "/resume" },
];

export const sectionIds = ["home", "about", "services", "projects", "edits", "contact"];

export const socials = [
  { label: "Twitter", href: "https://twitter.com/AyanMehboob3", icon: "twitter" },
  { label: "Instagram", href: "https://www.instagram.com/ayanotkoji/", icon: "instagram" },
  { label: "GitHub", href: "https://github.com/gh-ayanokoji", icon: "github" },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC0AAqZ9V4wh1qrFDa3CDmdg",
    icon: "youtube",
  },
];

export const resume = {
  headerContacts: [
    { label: "+91 6202070154", href: "tel:+916202070154" },
    { label: "ayanm4087@gmail.com", href: "mailto:ayanm4087@gmail.com" },
    { label: "GitHub", href: "https://github.com/gh-ayanokoji", external: true },
    { label: "Portfolio", href: "/" },
  ],
  summary:
    "Motivated Software Engineer with experience building scalable web applications. Proficient in React, Node.js, and cloud technologies, with strong problem-solving skills and a track record of delivering high-quality features on time. Passionate about clean code, system design, and continuous learning.",
  experience: [
    {
      role: "Freelance Video Editor",
      meta: "Ongoing",
      org: "YouTube creators · Remote",
      points: [
        "Edit short-form reels and long-form videos for YouTubers end to end — hook-first pacing, captions, sound design, colour and titles.",
        "Deliver platform-ready 9:16 and 16:9 cuts, handling review rounds and revisions directly with each creator.",
      ],
    },
    {
      role: "Frontend Developer Intern",
      meta: "Dec 2024 – Jan 2025",
      org: "ZA Charity Feed Foundation · Mumbai, India",
      points: [
        "Developed and maintained responsive, reusable UI components using modern frontend frameworks (React, HTML5, CSS3, JavaScript), ensuring cross-browser compatibility and mobile responsiveness.",
        "Identified and resolved UI bugs while optimizing page load performance and rendering speed through code refactoring and asset compression.",
      ],
    },
  ],
  education: [
    {
      title: "B.E. — Computer Engineering",
      meta: "2022 – 2026",
      org: "Savitribai Phule Pune University",
      detail: "CGPA: 8.2",
    },
    {
      title: "Class XII — BSEB",
      meta: "2022",
      org: "S.K High School, Chanda",
      detail: "Percentage: 75%",
    },
    {
      title: "Class X — CBSE",
      meta: "2020",
      org: "Agrasen D.A.V. Public School",
      detail: "Percentage: 85%",
    },
  ],
  skills: [
    { label: "Languages", value: "C/C++, Java, JavaScript, TypeScript, Python, SQL" },
    {
      label: "Technologies",
      value: "React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Redis, AWS, Docker, Git",
    },
    {
      label: "Coursework",
      value:
        "Data Structures & Algorithms, Object Oriented Programming, Operating Systems, Database Management Systems, Web Development, Cloud Computing, Cyber Security, Artificial Intelligence (AI), Machine Learning (ML), Deep Learning (DL)",
    },
    {
      label: "Soft Skills",
      value: "Leadership, Teamwork, Time Management, Problem Solving",
    },
  ],
  projects: [
    {
      title: "Indoor Positioning, Human Sensing & Pose Estimation",
      meta: "Tri-Modal RF Learning",
      stack:
        "Python, PyTorch, TensorFlow/Keras, XGBoost, Scikit-Learn, NumPy, SciPy, Pandas, Matplotlib, Seaborn, ESP32 (Wi-Fi CSI), Socket.IO",
      points: [
        "Developed a deep learning pipeline for device-free indoor positioning, human activity recognition (HAR), and 3D pose estimation using Wi-Fi CSI, RTT, and BLE signals.",
        "Built a custom Tri-Modal Cross-Attention Transformer in PyTorch with multi-task prediction heads, achieving sub-meter localization (90th percentile error < 0.85m) and ~88.5% HAR accuracy.",
        "Implemented Federated Learning (FedAvg) for privacy-preserving distributed training and MAML for few-shot adaptation to new environments.",
      ],
    },
    {
      title: "RecruitFlow — C2C Recruiting Outreach Console",
      meta: "Full-stack tool",
      stack:
        "Node.js, Express.js, React.js, Vite, Playwright, Gmail SMTP/IMAP, Gemini, Groq, OpenRouter, DOCX, JavaScript",
      points: [
        "Built a full-stack recruiting outreach console that replaces a folder of Python terminal scripts with one Node process serving a JSON API and a React SPA, keeping the original CSV and HTML-report outputs intact.",
        "Implemented LinkedIn content-search scraping with Playwright plus strict US-only, bench/staffing-agency and role-domain filters that record an auditable verdict and reason for every rejected lead.",
        "Built a JD-tailored resume engine with a Gemini → Groq → OpenRouter provider chain and a deterministic local fallback that preserves document structure, plus personalised cold email with duplicate guards and a daily cap.",
        "Added threaded follow-ups using real In-Reply-To/References headers, read-only IMAP reply sync matched to the contact database, and analytics with reply rate, funnel and a standalone HTML report.",
      ],
    },
    {
      title: "Skribblay — Real-Time Multiplayer Drawing & Guessing Game",
      meta: "Deployed on Render",
      stack:
        "React.js, Node.js, Express.js, Socket.IO, HTML5 Canvas API, Tailwind CSS, DiceBear Avatars, Axios, JavaScript",
      points: [
        "Forked and enhanced a real-time multiplayer drawing and guessing game (Skribbl.io clone) using React.js and Socket.IO, deployed on Render.",
        "Implemented live canvas synchronization across players, in-game chat with automatic guess verification, customizable avatars, timed rounds with score tracking, and a live leaderboard.",
      ],
    },
    {
      title: "Dynamic Resume Builder",
      meta: "PDF export",
      stack: "React.js, Redux, Firebase Authentication, SCSS, JavaScript, jsPDF",
      points: [
        "Built a responsive Resume Builder web application using React.js and Redux featuring Firebase-based user authentication, real-time resume preview, customizable color themes, and PDF export via HTML2Canvas and jsPDF.",
      ],
    },
  ],
  papers: [
    {
      title:
        "A Multimodal Indoor Positioning Framework Using CSI, RTT, and AoA with Staged Federated Meta-Learning",
      meta: "Ongoing",
    },
    {
      title:
        "Human-in-the-Loop AI Agents for Cloud Based Generative AI System: Ensuring Ethical Oversight and Adaptive Learning",
      meta: "TECHCON-2025",
      stack:
        "National Conference on “NextGen AI: Exploring Future Innovations, Global Trends and Sustainable Technologies”",
    },
    {
      title:
        "Auto-Agents and Continuous Learning in Cloud-Based Generative AI Systems: Enabling Self-Improving AI Through Federated Learning and Reinforcement Learning",
      meta: "TECHCON-2025",
      stack:
        "National Conference on “NextGen AI: Exploring Future Innovations, Global Trends and Sustainable Technologies”",
    },
  ],
  certifications: [
    "React Crash Course — Udemy",
    "Introduction to Cyber Security — Udemy",
    "Certified Python Programmer — Kaggle, KodeKloud",
    "AI Foundations — AMD",
  ],
  achievements: [
    "Winner — Best Project Award in College.",
    "5-Star Gold Level in Python on HackerRank (547 points).",
    "Runner-up in multiple college-level technical competitions, including Programming Quiz and Blind Coding.",
  ],
};
