export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | 'clipboard-check'
    | 'bot'
    | 'webhook'
    | 'code-2'
    | 'database'
    | 'file-text'
    | 'wrench'
    | 'workflow';
  skills: string[];
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  location: string;
  employmentType: string;
  period: string;
  progressionBadge: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterKey: 'web-mobile' | 'mobile' | 'multi-platform' | 'automation';
  image: string;
  imageAlt: string;
  description: string;
  testingScope: string[];
  technologies: string[];
  externalLinks: { label: string; url: string }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  verificationUrlPlaceholder: string;
  certificateImagePlaceholder: string;
}

export const PERSONAL_INFO = {
  name: 'Muhammad Qasim',
  brandMark: 'Muhammad Qasim',
  title: 'SQA Engineer',
  fullTitle: 'Software Quality Assurance Engineer',
  headline: 'Ensuring Quality. Automating Excellence. Delivering Reliable Software.',
  intro:
    'Software Quality Assurance Engineer testing web and mobile applications across multiple product lines, who grew from a 6-month internship into a full-time role at Karsaaz EBS.',
  aboutSummary:
    'Software Quality Assurance Engineer testing web and mobile applications across multiple product lines, who grew from a 6-month internship into a full-time role at Karsaaz EBS. Skilled in manual testing (functional, regression, smoke, UI/UX, cross-browser, cross-platform), API testing with Postman, and test automation using Selenium WebDriver and Playwright. Experienced in writing test cases, executing test cycles, and documenting reproducible defects in Agile/SDLC-STLC environments. Known for clear bug reporting and close collaboration with developers to drive stable releases.',
  profileImage: './assets/images/Cinematic_Charcoal_Blazer_Portrait_0c50cddf.png',
  cvPath: './assets/cv/Muhammad-Qasim-CV.pdf',
  cvFileName: 'Muhammad-Qasim-CV.pdf',
  email: 'qasim.mughal1258@gmail.com',
  phoneDisplay: '+92 305 2715850',
  phoneRaw: '+923052715850',
  whatsappUrl: 'https://wa.me/923052715850',
  linkedinUrl: 'https://linkedin.com/in/muhammad-qasim-mughal-89a212390',
  githubUrl: 'https://github.com/dashboard',
  location: 'Gulshan Iqbal Block 11, Karachi, Pakistan',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const QA_PILLARS = [
  {
    index: '01.',
    title: 'Manual Testing',
    description:
      'Functional, regression, smoke, sanity, usability, UI/UX, responsive, cross-browser, cross-platform, and mobile app testing.',
  },
  {
    index: '02.',
    title: 'Automation Frameworks',
    description:
      'Selenium WebDriver (C#) and Playwright suites built with the Page Object Model and MSTest for regression-prone workflows.',
  },
  {
    index: '03.',
    title: 'API Validation',
    description:
      'Request/response and status-code validation in Postman to verify backend coverage across web and mobile services.',
  },
  {
    index: '04.',
    title: 'QA Documentation & Release',
    description:
      'Test cases, test scenarios, RTM, QA checklists, structured Jira bug reports, retesting, and developer collaboration for release sign-off.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'manual-testing',
    title: 'Manual Testing',
    iconName: 'clipboard-check',
    skills: [
      'Functional',
      'Regression',
      'Smoke',
      'Sanity',
      'UAT',
      'UI/UX',
      'Responsive',
      'Cross-Browser',
      'Cross-Platform',
      'Mobile App Testing',
    ],
  },
  {
    id: 'automation-testing',
    title: 'Automation Testing',
    iconName: 'bot',
    skills: ['Selenium WebDriver', 'Playwright', 'Page Object Model', 'MSTest'],
  },
  {
    id: 'api-testing',
    title: 'API Testing',
    iconName: 'webhook',
    skills: ['Postman', 'Request/Response Validation', 'Status Code Verification'],
  },
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'code-2',
    skills: ['C#', 'C++', 'Java', 'Python', 'OOP'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    skills: ['SQL', 'SQL Server', 'MySQL', 'MongoDB'],
  },
  {
    id: 'qa-documentation',
    title: 'QA Documentation',
    iconName: 'file-text',
    skills: [
      'Test Cases',
      'Test Scenarios',
      'Bug Reports',
      'Test Reports',
      'RTM',
      'QA Checklists',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    iconName: 'wrench',
    skills: ['Jira', 'Chrome DevTools', 'Visual Studio', 'Apache JMeter', 'GitHub Copilot'],
  },
  {
    id: 'methodologies',
    title: 'Methodologies',
    iconName: 'workflow',
    skills: ['Agile', 'SDLC', 'STLC', 'Defect Life Cycle'],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'sqa-engineer',
    role: 'SQA Engineer',
    company: 'Karsaaz EBS',
    location: 'Karachi, Pakistan',
    employmentType: 'Full-Time',
    period: 'Present',
    progressionBadge: 'Converted from SQA Intern to Full-Time SQA Engineer',
    responsibilities: [
      'Converted from SQA Intern to full-time SQA Engineer, continuing to test live and in-development web and mobile applications across multiple product lines.',
      'Plan and execute functional, regression, smoke, sanity, UI/UX, responsive and cross-browser test cycles for each release, maintaining test cases, QA checklists and test reports.',
      'Maintain and extend Selenium WebDriver (C#) and Playwright suites using the Page Object Model to cover regression-prone workflows and reduce repetitive manual effort.',
      'Triage defects with developers in Jira, verify fixes and sign off releases; validate APIs in Postman to support backend coverage.',
    ],
  },
  {
    id: 'sqa-intern',
    role: 'SQA Intern',
    company: 'Karsaaz EBS',
    location: 'Karachi, Pakistan',
    employmentType: 'Internship',
    period: '6 Months',
    progressionBadge: '6-Month Internship — Foundation at Karsaaz EBS',
    responsibilities: [
      'Executed functional, regression, smoke, sanity, usability, UI/UX, responsive, mobile-app, and cross-browser testing across multiple live and in-development web and mobile applications.',
      'Wrote and executed test cases and test scenarios from project requirements, maintaining QA checklists and test reports for each release cycle.',
      'Logged structured bug reports (steps to reproduce, expected vs. actual result, severity, screenshots) in Jira and verified fixes through retesting before release sign-off.',
      'Performed API request/response and status-code validation in Postman to support backend test coverage.',
      'Built Selenium WebDriver (C#) and Playwright automation scripts using the Page Object Model for regression-prone workflows, reducing repetitive manual testing effort.',
      'Explored and applied generative AI tools (GitHub Copilot) to speed up automation script writing and test case drafting.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'norai',
    title: 'NorAI',
    category: 'Web & Mobile Application Testing',
    filterKey: 'web-mobile',
    image: '/src/assets/images/project_norai_qa_1796991621701.jpg',
    imageAlt: 'NorAI web and mobile learning platform showcase',
    description:
      'Tested user flows, lesson screens, subscription restrictions, and authentication; reported functional, UI/UX, and regression issues with clear repro steps.',
    testingScope: [
      'User flows and authentication.',
      'Lesson screens and subscription restrictions.',
      'Functional, UI/UX, and regression issues with clear repro steps.',
    ],
    technologies: ['Web & Mobile QA', 'Functional', 'UI/UX', 'Regression'],
    externalLinks: [{ label: 'Visit Project', url: 'https://norai.app/' }],
  },
  {
    id: 'karsaaz-qr',
    title: 'Karsaaz QR',
    category: 'Web & Mobile Application Testing',
    filterKey: 'web-mobile',
    image: '/src/assets/images/project_karsaaz_qr_1796991621543.jpg',
    imageAlt: 'Karsaaz QR generator and authenticator mobile interface',
    description:
      'Tested QR generation, authentication, subscription logic, scanner permissions, and OTP flows; validated APIs in Postman and documented severity-tagged bugs.',
    testingScope: [
      'QR generation, authentication, and subscription logic.',
      'Scanner permissions and OTP flows.',
      'API validation in Postman and severity-tagged bug documentation.',
    ],
    technologies: ['Postman', 'API Validation', 'OTP & Auth', 'Mobile Permissions'],
    externalLinks: [{ label: 'Visit Project', url: 'https://www.karsaazqr.com/' }],
  },
  {
    id: 'karsaaz-scan',
    title: 'Karsaaz Scan',
    category: 'Mobile Application Testing',
    filterKey: 'mobile',
    image: '/src/assets/images/project_karsaaz_scan_1796991622343.jpg',
    imageAlt: 'Karsaaz Scan mobile document scanning showcase',
    description:
      'Tested document/image scanning workflows, camera permissions, upload and file-processing accuracy, and error handling across devices; validated backend responses via Postman and reported inconsistencies in scan output.',
    testingScope: [
      'Document/image scanning workflows and camera permissions.',
      'Upload and file-processing accuracy and error handling across devices.',
      'Backend response validation via Postman and scan output consistency checks.',
    ],
    technologies: ['Mobile App Testing', 'Postman', 'Camera Permissions', 'Cross-Device QA'],
    externalLinks: [{ label: 'Visit Project', url: 'https://karsaazscan.com/' }],
  },
  {
    id: 'karsaaz-agent',
    title: 'Karsaaz Agent',
    category: 'Web, WhatsApp & Telegram Testing',
    filterKey: 'multi-platform',
    image: '/src/assets/images/project_karsaaz_agent_1796991622453.jpg',
    imageAlt: 'Karsaaz Agent multi-channel bot and analytics dashboard',
    description:
      'Validated bot flows (WhatsApp/Telegram), account linking, referrals, and pricing; caught language-mismatch, navigation and dashboard data issues across channels.',
    testingScope: [
      'Bot flows across WhatsApp and Telegram.',
      'Account linking, referrals, and pricing.',
      'Language-mismatch, navigation, and dashboard data checks across channels.',
    ],
    technologies: ['WhatsApp', 'Telegram', 'Web Dashboard', 'Multi-Channel QA'],
    externalLinks: [{ label: 'Visit Project', url: 'https://www.karsaazagent.com/' }],
  },
  {
    id: 'karsaaz-corporate',
    title: 'Karsaaz EBS & Karsaaz Solutions',
    category: 'Corporate Website Testing',
    filterKey: 'automation',
    image: '/src/assets/images/project_karsaaz_corporate_1796991623054.jpg',
    imageAlt: 'Karsaaz corporate website and automated test matrix showcase',
    description:
      'Tested website modules (forms, services, careers, search) for UI, responsiveness and broken links; automated recurring regression checks with Selenium and Playwright.',
    testingScope: [
      'Website modules (forms, services, careers, search).',
      'UI, responsiveness, and broken links verification.',
      'Automated recurring regression checks with Selenium and Playwright.',
    ],
    technologies: ['Selenium WebDriver', 'Playwright', 'Responsive QA', 'Regression Automation'],
    externalLinks: [
      { label: 'Visit Karsaaz EBS', url: 'https://karsaazebs.com/' },
      { label: 'Visit Karsaaz Solutions', url: 'https://karsaazsolutions.com/' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'alison-intro-testing',
    title: 'Introduction to Software Testing',
    issuer: 'Alison',
    verificationUrlPlaceholder: '#verification-url-placeholder-alison-software-testing',
    certificateImagePlaceholder: 'public/assets/certificates/alison-intro-software-testing.png',
  },
  {
    id: 'coursera-playwright-pom',
    title: 'Page Object Model (POM) using Playwright',
    issuer: 'Coursera',
    verificationUrlPlaceholder: '#verification-url-placeholder-coursera-playwright-pom',
    certificateImagePlaceholder: 'public/assets/certificates/coursera-playwright-pom.png',
  },
  {
    id: 'alison-postman-api',
    title: 'API Testing with Postman',
    issuer: 'Alison',
    verificationUrlPlaceholder: '#verification-url-placeholder-alison-postman-api',
    certificateImagePlaceholder: 'public/assets/certificates/alison-api-testing-postman.png',
  },
  {
    id: 'workshop-genai-automation',
    title: 'Automation Testing using Generative AI',
    issuer: 'Workshop',
    verificationUrlPlaceholder: '#verification-url-placeholder-workshop-genai-automation',
    certificateImagePlaceholder: 'public/assets/certificates/workshop-genai-automation.png',
  },
  {
    id: 'coursera-testing-fundamentals',
    title: 'Software Testing Fundamentals',
    issuer: 'Coursera',
    verificationUrlPlaceholder: '#verification-url-placeholder-coursera-testing-fundamentals',
    certificateImagePlaceholder: 'public/assets/certificates/coursera-testing-fundamentals.png',
  },
  {
    id: 'coursera-git-github',
    title: 'Git & GitHub Basics',
    issuer: 'Coursera',
    verificationUrlPlaceholder: '#verification-url-placeholder-coursera-git-github',
    certificateImagePlaceholder: 'public/assets/certificates/coursera-git-github-basics.png',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'Muhammad Ali Jinnah University (MAJU)',
  location: 'Karachi, Pakistan',
  graduationDate: 'Graduated: June 2026',
};
