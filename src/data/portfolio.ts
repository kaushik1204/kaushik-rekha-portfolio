export type ProjectCategory = 'AI/ML' | 'Full Stack';

export type ArchitectureLayer = 'input' | 'process' | 'model' | 'backend' | 'storage' | 'ui';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: ArchitectureLayer;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  badge?: string;
  teamNote?: string;
  categories: ProjectCategory[];
  summary: string;
  bullets: string[];
  stack: string[];
  highlightMetric?: {
    value: string;
    label: string;
  };
  links: {
    github: string;
    liveDemo?: string;
  };
  caseStudy: {
    problem: string;
    approach: string[];
    architecture: {
      nodes: ArchitectureNode[];
      edges: ArchitectureEdge[];
      caption: string;
    };
    results: {
      value?: string;
      label: string;
      detail: string;
    }[];
    verificationNote?: string;
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
  span: 'wide' | 'normal';
}

export interface TimelineEntry {
  id: string;
  kind: 'achievement' | 'experience';
  period: string;
  title: string;
  organization: string;
  location?: string;
  highlight?: string;
  description: string;
  details: string[];
  certificateUrl?: string;
  certificateLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  certificateUrl: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode' | 'hackerrank';
  label: string;
  handle: string;
  url: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    shortMark: string;
    location: string;
    email: string;
    resumeUrl: string;
    resumeFileName: string;
    availability: string;
    roles: string[];
    anchorLine: string;
    summary: string;
  };
  counters: {
    cgpa: {
      value: number;
      decimals: number;
      label: string;
      sublabel: string;
    };
    hackathonRank: {
      prefix: string;
      value: number;
      suffix: string;
      label: string;
      sublabel: string;
    };
  };
  education: EducationItem[];
  orbitSkills: {
    inner: string[];
    outer: string[];
  };
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  timeline: TimelineEntry[];
  certifications: CertificationItem[];
  socials: SocialLink[];
}

/**
 * SINGLE SOURCE OF TRUTH for the entire portfolio.
 *
 * To add a new project:
 * Append one object to `PORTFOLIO.projects` below.
 * Its card, filter membership, Ctrl+K command palette entry,
 * terminal listing, and `/projects/<slug>` case study (including
 * its interactive architecture diagram) are generated automatically.
 */
export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Kaushik Rekha',
    shortMark: 'KR',
    location: 'Hyderabad, Telangana',
    email: 'kaushikrekhapc@gmail.com',
    resumeUrl: '/Kaushik_Rekha_Resume.pdf',
    resumeFileName: 'Kaushik_Rekha_Resume.pdf',
    availability: 'Seeking AI/ML & Software Engineering Internships',
    roles: [
      'B.Tech AIML Student',
      'AI/ML Intern Candidate',
      'Software Engineering Intern Candidate',
      'Full-Stack & ML Builder',
    ],
    anchorLine:
      'I build ML and full-stack applications with Python, Java, React and Spring Boot.',
    summary:
      'Third-year B.Tech AIML student at Anurag University (CGPA: 8.66), Top 10 of 300 teams at ZENITH ’26 Hackathon. Built ML and full-stack projects using Python, Java, React and Spring Boot. Seeking AI/ML or Software Engineering internships.',
  },

  counters: {
    cgpa: {
      value: 8.66,
      decimals: 2,
      label: 'CGPA',
      sublabel: 'Anurag University · B.Tech AIML',
    },
    hackathonRank: {
      prefix: 'Top ',
      value: 10,
      suffix: ' / 300',
      label: 'Hackathon Rank',
      sublabel: "ZENITH '26 · MLRIT",
    },
  },

  education: [
    {
      institution: 'Anurag University',
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      location: 'Hyderabad, Telangana',
      period: 'Aug 2024 – 2028',
      score: 'CGPA: 8.66',
    },
    {
      institution: 'Narayana Junior College',
      degree: 'Intermediate (MPC)',
      location: 'Hyderabad, Telangana',
      period: '2022 – 2024',
      score: '85.3%',
    },
  ],

  orbitSkills: {
    inner: ['Python', 'Java', 'React', 'SQL'],
    outer: ['Spring Boot', 'FastAPI', 'scikit-learn', 'NumPy', 'MySQL', 'MongoDB'],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Languages',
      description: 'Core programming and query languages.',
      items: ['Java', 'Python', 'C', 'SQL'],
      span: 'normal',
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      description: 'Supervised, unsupervised workflows and Python data stack.',
      items: ['Supervised Learning', 'Unsupervised Learning', 'scikit-learn', 'NumPy', 'Pandas', 'InsightFace (ArcFace)'],
      span: 'wide',
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Web',
      description: 'APIs, web interfaces, and authentication used across shipped projects.',
      items: ['React', 'Spring Boot', 'FastAPI', 'Flask', 'Spring Security', 'JWT'],
      span: 'wide',
    },
    {
      id: 'databases',
      title: 'Databases',
      description: 'Relational, document, and embedded storage used in projects.',
      items: ['MySQL', 'MongoDB', 'SQLite'],
      span: 'normal',
    },
    {
      id: 'core-cs',
      title: 'Core CS',
      description: 'Foundational computer science coursework.',
      items: ['Object-Oriented Programming', 'Database Management Systems'],
      span: 'normal',
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Version control and collaborative workflows.',
      items: ['Git', 'GitHub'],
      span: 'normal',
    },
  ],

  projects: [
    {
      slug: 'signalops',
      title: 'SignalOps',
      subtitle: 'Voice-of-Store Engine',
      badge: "ZENITH '26",
      teamNote: 'Built with Team HAT',
      categories: ['AI/ML', 'Full Stack'],
      summary:
        'Turns multilingual retail feedback (English, Hinglish, transliterated Tamil and Marathi) into prioritised weekly action lists across 60 stores with emerging-issue detection.',
      bullets: [
        'Built with Team HAT an engine that turns multilingual retail feedback (English, Hinglish, transliterated Tamil and Marathi) into prioritised weekly action lists across 60 stores.',
        'Classified issue type and severity with TF-IDF and LinearSVC, reaching 0.88 issue macro-F1 on a held-out time-based split of synthetic data.',
        'Flagged emerging store-level problems with Poisson anomaly scoring; added role-based dashboards and independent verification of fixes.',
      ],
      stack: ['Python', 'scikit-learn', 'FastAPI', 'React', 'SQLite'],
      highlightMetric: {
        value: '0.88',
        label: 'issue macro-F1 (synthetic data)',
      },
      links: {
        github: 'https://github.com/kaushik1204/SignalOps',
      },
      caseStudy: {
        problem:
          'Serious retail store issues are buried inside routine chatter across four channels (online_review, in_app, staff_shift_note, call_centre_ticket) and four Latin-script varieties (English, Hinglish, transliterated Tamil, and transliterated Marathi). High-risk safety or hygiene reports need immediate escalation rather than waiting for high volume, and store-level spikes need early detection before spreading.',
        approach: [
          'Store resolution & temporal guardrails: normalises --as-of to Monday, drops comments after Sunday 23:59:59 before training or counting, and sorts training rows deterministically by (created_at, channel, text).',
          'Classification pipeline (engine/classify.py): combines word (1, 2) and char_wb (2, 5) TF-IDF features via FeatureUnion with sublinear TF, feeding three balanced LinearSVC pipelines (C=0.5) for issue type, severity, and actionability.',
          'Policy escalation (engine/policy.py): enforces taxonomy severity floors and applies negation-aware multilingual critical-harm regex rules for illness, allergy, injury, swallowed objects, and harassment/assault.',
          'Emerging-issue detection (engine/detect.py): aggregates weekly (store, issue) counts, blends store history with a footfall-weighted chain baseline, adjusts for chain-wide shifts, and scores Poisson tail surprise (-log10(poisson.sf(k - 1, expected))) requiring count ≥ 2 and score ≥ 3.0 with repeat suppression.',
          'Role-scoped web app (FastAPI + SQLite + React/TypeScript): cookie sessions with CSRF header validation serving Head Office, Regional Managers, Store Managers, Merchandising, and HR with proof-backed fix verification and recurrence links.',
        ],
        architecture: {
          caption: 'Derived from FULL_CODE/engine/, FULL_CODE/backend/, and FULL_CODE/frontend/ in kaushik1204/SignalOps.',
          nodes: [
            {
              id: 'feedback',
              label: 'Multilingual Feedback',
              sublabel: 'CSV + /api/public/feedback (4 channels, 4 varieties)',
              layer: 'input',
            },
            {
              id: 'stores',
              label: 'Store Resolver',
              sublabel: 'engine/stores.py · text & metadata mapping',
              layer: 'process',
            },
            {
              id: 'classifier',
              label: 'TF-IDF + LinearSVC',
              sublabel: 'engine/classify.py · word + char_wb FeatureUnion',
              layer: 'model',
            },
            {
              id: 'policy',
              label: 'Policy Escalation',
              sublabel: 'engine/policy.py · floors & harm cues',
              layer: 'process',
            },
            {
              id: 'poisson',
              label: 'Poisson Detector',
              sublabel: 'engine/detect.py · causal surprise score ≥ 3.0',
              layer: 'model',
            },
            {
              id: 'fastapi',
              label: 'FastAPI Backend',
              sublabel: 'routes.py · role scopes, CSRF, task rules',
              layer: 'backend',
            },
            {
              id: 'sqlite',
              label: 'SQLite Database',
              sublabel: 'schema.sql · tasks, events, evidence, feedback',
              layer: 'storage',
            },
            {
              id: 'ui',
              label: 'React + TypeScript UI',
              sublabel: 'Shelves, Work, Insights, Task & Weekly Brief',
              layer: 'ui',
            },
          ],
          edges: [
            { from: 'feedback', to: 'stores' },
            { from: 'stores', to: 'classifier' },
            { from: 'classifier', to: 'policy', label: 'issue/sev/act' },
            { from: 'classifier', to: 'poisson', label: 'issue ID' },
            { from: 'policy', to: 'fastapi' },
            { from: 'poisson', to: 'fastapi', label: 'flags' },
            { from: 'fastapi', to: 'sqlite' },
            { from: 'fastapi', to: 'ui', label: 'REST API' },
          ],
        },
        results: [
          {
            value: '0.8824',
            label: 'Issue Macro-F1 (Temporal Split)',
            detail: 'Train Weeks 1–9, Test Weeks 10–13 (n = 957 synthetic records); rounded to 0.88 on resume.',
          },
          {
            value: '0.9153',
            label: 'Severity Weighted-F1',
            detail: 'Measured on the same held-out temporal split (n = 957); actionable F1 reached 0.9474.',
          },
          {
            value: '0.9265',
            label: '5-Fold Grouped CV Macro-F1',
            detail: 'Grouped cross-validation keeping similar texts together (n = 3,000); classification score 0.9338.',
          },
          {
            value: '50.0%',
            label: 'Critical Recall (7 / 14)',
            detail: 'Precision 70.0% on the temporal split. Rare critical samples (41 of 3,000 training rows) create high variance.',
          },
        ],
        verificationNote:
          'Metrics above are cited from the SignalOps README; the dataset is synthetic and git-ignored, so evaluation was not re-run locally during this portfolio build. Task assignments and fix verifications in the web app are simulated in SQLite for demonstration.',
      },
    },
    {
      slug: 'margdarshi',
      title: 'Margdarshi',
      subtitle: 'Campus Placement Tracker',
      categories: ['Full Stack'],
      summary:
        'Full-stack placement tracker with separate student and coordinator roles, an explainable 6-rule eligibility engine, custom per-drive stages, and analytics.',
      bullets: [
        'Built a full-stack placement tracker with separate student and coordinator roles, secured with Spring Security and JWT.',
        'Implemented an eligibility engine that checks CGPA, backlogs, branch and marks against each drive and explains rejections.',
        'Designed custom recruitment stages per drive, progress tracking and placement analytics over REST APIs.',
      ],
      stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'Spring Security', 'JWT'],
      links: {
        github: 'https://github.com/kaushik1204/Margdarshi',
        liveDemo: 'https://margdarshi-one.vercel.app/',
      },
      caseStudy: {
        problem:
          'Campus placement updates are often scattered across spreadsheets, chat forwards, and emails. Students need a single place to see which drives they qualify for (and why they do not) plus track application stages, while coordinators need structured control over companies, drives, stage verification, and final outcomes.',
        approach: [
          'Role-based security (SecurityConfig.java): stateless Spring Security filter chain using BCrypt password hashing and JJWT 0.12.5 tokens (7-day expiry). Public GET routes expose drives, companies, results, and stats; POST/PUT/DELETE management routes require ROLE_COORDINATOR.',
          'Explainable eligibility engine (EligibilityService.java): checks CGPA, allowed branches, active backlogs, 10th marks/GPA, 12th marks/GPA (auto-normalising GPA ≤ 10.0 to percentages), and graduation year, collecting human-readable rejection reasons for every failed rule.',
          'Per-drive recruitment stages (PlacementDriveController.java): stores custom ordered stage sequences per drive via RecruitmentStage rather than a rigid global template, tracking student progress in StageProgress.',
          'Analytics & funnel sanity checks: computes eligible counts, stage counts monotonically capped against the prior stage (Math.min(rawCount, runningLimit)), selected counts, and placement summary metrics over REST APIs.',
          'Frontend (React 19 + TypeScript + Vite + Tailwind CSS v4): dedicated Student and Coordinator views for drive browsing, criteria editing, stage management, and placement analytics.',
        ],
        architecture: {
          caption: 'Derived from backend/ (Spring Boot 3.2.5, Java 17) and frontend/ (React 19 + Vite) in kaushik1204/Margdarshi.',
          nodes: [
            {
              id: 'react',
              label: 'React 19 + Vite UI',
              sublabel: 'Student & Coordinator portals · Tailwind CSS v4',
              layer: 'ui',
            },
            {
              id: 'security',
              label: 'Spring Security + JWT',
              sublabel: 'SecurityConfig.java · stateless JJWT + BCrypt',
              layer: 'process',
            },
            {
              id: 'controllers',
              label: 'REST Controllers',
              sublabel: 'Auth, Drive, Company, Application, Result, Stats',
              layer: 'backend',
            },
            {
              id: 'eligibility',
              label: 'EligibilityService',
              sublabel: '6-rule evaluator returning rejection reasons',
              layer: 'process',
            },
            {
              id: 'jpa',
              label: 'Spring Data JPA',
              sublabel: '9 entities incl. Drive, Stage, Progress, Result',
              layer: 'backend',
            },
            {
              id: 'mysql',
              label: 'MySQL Database',
              sublabel: 'mysql-connector-j · Hibernate ddl-auto: update',
              layer: 'storage',
            },
          ],
          edges: [
            { from: 'react', to: 'security', label: 'Bearer JWT' },
            { from: 'security', to: 'controllers' },
            { from: 'controllers', to: 'eligibility' },
            { from: 'controllers', to: 'jpa' },
            { from: 'eligibility', to: 'jpa' },
            { from: 'jpa', to: 'mysql' },
          ],
        },
        results: [
          {
            label: 'Role-Separated Auth Flow',
            detail: 'Stateless JWT authentication separating public discovery, authenticated student actions, and coordinator-only drive/company/result mutations.',
          },
          {
            label: '6-Rule Explainable Eligibility',
            detail: 'Evaluates CGPA, branch, active backlogs, 10th/12th marks (with GPA-to-% normalisation), and graduation batch with explicit failure reasons.',
          },
          {
            label: 'Custom Per-Drive Stages',
            detail: 'Supports arbitrary ordered recruitment rounds per drive with monotonic funnel count capping and coordinator-verified outcomes.',
          },
        ],
        verificationNote:
          'No production user counts or latency benchmarks are published in the repository, so only verified architectural capabilities are listed above. Static sample package strings in the controller were omitted.',
      },
    },
    {
      slug: 'smart-attendance',
      title: 'AI Smart Attendance System',
      subtitle: 'Face-Recognition Attendance',
      categories: ['AI/ML', 'Full Stack'],
      summary:
        'Co-developed face-recognition attendance from live webcam capture or group photos using InsightFace ArcFace embeddings, cosine similarity matching, MongoDB GridFS, and automated Excel reports.',
      bullets: [
        'Co-developed face-recognition attendance from live webcam or group photos, matching ArcFace embeddings by cosine similarity.',
        'Added automated Excel attendance reports and JWT-based teacher login.',
      ],
      stack: ['Flask', 'React', 'InsightFace', 'MongoDB', 'NumPy', 'JWT'],
      links: {
        github: 'https://github.com/kaushik1204/SMART_ATTENDANCE',
      },
      caseStudy: {
        problem:
          'Manual classroom roll calls consume instructional time and are prone to transcription errors. The goal was to automate marking attendance from either live webcam frames or uploaded group photos while issuing structured Excel sheets and protecting faculty endpoints with authentication.',
        approach: [
          'Student enrolment (student_routes.py): checks duplicate roll numbers, detects a single face with InsightFace FaceAnalysis(name="buffalo_l", det_size=(640, 640)), L2-normalises the 512D ArcFace embedding, and stores it in MongoDB AttendanceDB.students.',
          'Recognition matching (attendance_live.py, attendance_group.py, recognition_routes.py): extracts embeddings from live webcam frames, uploaded image batches, or group photos and computes cosine similarity against stored vectors with threshold ARC_THRESHOLD = 0.38.',
          'Automated Excel & storage (openpyxl + GridFS): computes absent students by set difference against the target section, generates .xlsx reports with Present and Absent sheets, stores the workbooks in MongoDB GridFS, and logs records to MongoDB collections for download and analytics.',
          'Authentication & blueprints (teacher_auth.py, jwt_middleware.py, app.py): separates teacher credentials into TeacherAuthDB with bcrypt hashes and 8-hour HS256 JWT tokens checked by @token_required. Additional HOD, manual override, and event blueprints are registered in app.py.',
          'React 18 frontend: integrates react-webcam, Axios, Bootstrap 5, and React Router v6 for live capture, group upload, student lists, and report downloads.',
        ],
        architecture: {
          caption: 'Derived from backend/app.py, backend/routes/, and frontend/package.json in kaushik1204/SMART_ATTENDANCE.',
          nodes: [
            {
              id: 'frontend',
              label: 'React 18 Frontend',
              sublabel: 'react-webcam, Axios, Bootstrap 5, Router v6',
              layer: 'ui',
            },
            {
              id: 'flask',
              label: 'Flask REST API',
              sublabel: 'app.py · 11 blueprints on port 5050',
              layer: 'backend',
            },
            {
              id: 'auth',
              label: 'JWT Auth Middleware',
              sublabel: 'bcrypt + HS256 (8h expiry) · TeacherAuthDB',
              layer: 'process',
            },
            {
              id: 'insightface',
              label: 'InsightFace (buffalo_l)',
              sublabel: 'CPU mode · 512D L2-normalised ArcFace vectors',
              layer: 'model',
            },
            {
              id: 'matcher',
              label: 'Cosine Matcher',
              sublabel: 'threshold = 0.38 against enrolled students',
              layer: 'model',
            },
            {
              id: 'excel',
              label: 'OpenPyXL Generator',
              sublabel: '.xlsx workbooks (Present & Absent sheets)',
              layer: 'process',
            },
            {
              id: 'mongo',
              label: 'MongoDB + GridFS',
              sublabel: 'AttendanceDB, TeacherAuthDB & Excel files',
              layer: 'storage',
            },
          ],
          edges: [
            { from: 'frontend', to: 'flask', label: 'images / JSON' },
            { from: 'flask', to: 'auth', label: 'Bearer JWT' },
            { from: 'flask', to: 'insightface', label: 'frames / photos' },
            { from: 'insightface', to: 'matcher', label: '512D emb' },
            { from: 'matcher', to: 'excel', label: 'matched rolls' },
            { from: 'excel', to: 'mongo', label: 'GridFS' },
            { from: 'auth', to: 'mongo', label: 'teachers' },
          ],
        },
        results: [
          {
            label: 'Dual Recognition Modes',
            detail: 'Supports multi-frame live webcam capture (/api/attendance/live), batch group photos (/api/attendance/group), and frame lookup (/api/recognition/frame).',
          },
          {
            label: '512D ArcFace Matching',
            detail: 'Uses L2-normalised InsightFace buffalo_l embeddings matched by cosine similarity at ARC_THRESHOLD = 0.38.',
          },
          {
            label: 'Automated Excel + GridFS',
            detail: 'Produces Present and Absent .xlsx sheets saved to MongoDB GridFS alongside teacher-scoped JWT authentication (8-hour expiry).',
          },
        ],
        verificationNote:
          'Unbenchmarked processing-time claims in the repository README were omitted. Frontend dependency versions reflect frontend/package.json (React Router v6).',
      },
    },
  ],

  timeline: [
    {
      id: 'zenith-26',
      kind: 'achievement',
      period: '2026',
      title: "Top 10 of 300 Teams — ZENITH '26 Hackathon",
      organization: 'MLRIT',
      highlight: 'Top 10 / 300',
      description:
        'Shortlisted to 100 on Unstop PPT screening, then advanced through 3 offline elimination rounds to the top 25 and top 10.',
      details: ['Built SignalOps with Team HAT.'],
      certificateUrl: 'https://drive.google.com/file/d/1TFr6XgQ8NueMv6zo4M3rLHQlomML_iQU/view',
      certificateLabel: 'View Certificate',
    },
    {
      id: 'metaverse-gaming-club',
      kind: 'experience',
      period: 'Aug 2025 – Present',
      title: 'Content Team Lead (Promoted in 2026)',
      organization: 'Metaverse Gaming Club',
      location: 'Hyderabad, India',
      highlight: 'Promoted 2026',
      description:
        'Publish event updates and reports, and coordinate technical events with cross-functional teams.',
      details: [],
    },
  ],

  certifications: [
    {
      id: 'anthropic-mcp',
      title: 'Introduction to Model Context Protocol',
      issuer: 'Anthropic',
      certificateUrl: 'https://drive.google.com/file/d/1LAEH-qwj-17p9Dr49flGR25NysPgA_dw/view',
    },
    {
      id: 'iith-fullstack',
      title: 'Full-Stack Development Workshop',
      issuer: 'IIT Hyderabad',
      certificateUrl: 'https://drive.google.com/file/d/1foUH6OVlo3bRHTtAgloyh8tHhRR_45eL/view',
    },
  ],

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/kaushik-rekha-rk12',
      url: 'https://linkedin.com/in/kaushik-rekha-rk12',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@kaushik1204',
      url: 'https://github.com/kaushik1204',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'u/kaushikrekha',
      url: 'https://leetcode.com/u/kaushikrekha',
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      handle: '@kaushikrekha1204',
      url: 'https://www.hackerrank.com/profile/kaushikrekha1204',
    },
  ],
};

export const PROJECT_FILTERS: readonly ('All' | ProjectCategory)[] = ['All', 'AI/ML', 'Full Stack'];
