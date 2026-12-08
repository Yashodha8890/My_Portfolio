import { useState } from 'react'

const industryProjects = [
  {
    name: 'AiScout',
    category: 'Project',
    type: 'Mobile App',
    company: 'Calcey Technologies',
    period: 'May 2022 – Jul 2023',
    domain: 'Sports Technology',
    description: 'An AI-powered football scouting platform connecting aspiring players with professional clubs worldwide. Players submit skill videos, receive AI analysis and get scouted by Premier League and MLS clubs — all from their phone.',
    tags: ['Mobile Testing', 'Appium', 'WebdriverIO', 'BrowserStack', 'Postman', 'TypeScript', 'Android', 'iOS'],
    storeLinks: [
      { label: '📱 App Store (Player)', url: 'https://apps.apple.com/app/id1508291341' },
      { label: '📱 App Store (Scout)', url: 'https://apps.apple.com/app/id1509000378' },
      { label: '▶ Google Play (Player)', url: 'https://play.google.com/store/apps/details?id=com.aiscout.player&hl=en' },
    ],
    color: 'border-blue-200',
    badge: 'bg-blue-50 text-blue-600',
    emoji: '⚽',
  },
  {
    name: 'DreamSave & DreamSave Insights',
    category: 'Project',
    type: 'Mobile + Web App',
    company: 'Calcey Technologies',
    period: 'May 2022 – Jan 2023',
    domain: 'FinTech / NGO',
    description: 'An award-winning digital savings platform serving unbanked communities across Africa and Asia. DreamSave is the mobile app enabling community savings groups to record transactions digitally. DreamSave Insights is its companion web analytics dashboard for field managers and NGO leadership.',
    tags: ['Mobile Testing', 'Web Testing', 'API Testing', 'Postman', 'Regression', 'Database Testing', 'FinTech'],
    storeLinks: [
      { label: '▶ Google Play', url: 'https://play.google.com/store/apps/details?id=com.dreamstartlabs.dreamsave&hl=en' },
    ],
    color: 'border-green-200',
    badge: 'bg-green-50 text-green-700',
    emoji: '💰',
  },
  {
    name: 'PickMe Driver Suite',
    category: 'Product',
    type: 'Mobile + Web Apps',
    company: 'Digital Mobility Solutions Lanka',
    period: 'Apr 2018 – May 2022',
    domain: 'Transport / Ride-hailing',
    description: "Sri Lanka's #1 ride-hailing and logistics platform with millions of users. The Driver Suite includes three distinct products — the PickMe Driver App (Android/iOS) for trip and earnings management, the Driver Registration Portal (web) used by internal operations staff, and the Dispatcher Portal (web) used by customer care for trip dispatching.",
    tags: ['Mobile Testing', 'Web Testing', 'Selenium', 'Java', 'Postman', 'JIRA', 'X-Ray', 'Kafka', 'Kibana', 'Metabase', 'Microservices'],
    storeLinks: [
      { label: '📱 App Store', url: 'https://apps.apple.com/app/id1520523477' },
      { label: '▶ Google Play', url: 'https://play.google.com/store/apps/details?id=com.pickme.driver.byod&hl=en' },
    ],
    color: 'border-amber-200',
    badge: 'bg-amber-50 text-amber-700',
    emoji: '🚗',
  },
  {
    name: 'Bonotel',
    category: 'Project',
    type: 'Web App',
    company: 'Reservation Gateway (PVT) LTD',
    period: 'Jul 2015 – Apr 2018',
    domain: 'Travel / B2B',
    description: 'A B2B hotel and travel reservation platform serving travel agents and operators globally. Bonotel handled hotel room creation, pricing, markups, discounts and availability management. For certain client integrations, the platform exposed bulk XML availability feeds via SOAP API.',
    tags: ['Web Testing', 'SoapUI', 'SOAP API', 'XML Verification', 'JIRA', 'UAT', 'Regression'],
    storeLinks: [
      //{ label: '🌐 bonotel.com', url: 'https://www.bonotel.com' },
    ],
    color: 'border-purple-200',
    badge: 'bg-purple-50 text-purple-600',
    emoji: '🏨',
  },
]

const academicProjects = [
  {
    name: "Theo's Factory",
    type: 'Full Stack Web App · Thesis Project',
    period: '2024 – 2025',
    domain: 'Event Services',
    description: "A full-stack event services web application developed as my Bachelor's thesis at HAMK. Features three separate user flows — public guest browsing, logged-in customer workflows, and a fully separated admin dashboard. Built with React, Node.js, Express and MongoDB with JWT authentication.",
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Axios'],
    highlights: [
      'Developed as Bachelor thesis project at HAMK University of Applied Sciences',
      'Public pages — Home, Services, Gallery, Book Appointment, Request Quotation',
      'Customer dashboard — appointments, rentals, quotations, profile management',
      'Admin dashboard — bookings, inventory, orders and gallery management',
      'JWT authentication with role-based access control (customer vs admin)',
      'Day/Night mode persisted across sessions',
    ],
    github: 'https://github.com/Yashodha8890/Theos-Factory-Web-App',
    thesis: 'https://urn.fi/URN:NBN:fi:amk-2026052818839',
    collaborative: false,
    badge: 'bg-amber-50 text-amber-700',
    color: 'border-amber-100',
  },
  {
    name: 'Daily Routine Tracker — Web App',
    type: 'Full Stack Web App',
    period: '2024',
    domain: 'Productivity',
    description: 'A full-stack web application helping users organize and monitor daily life through structured tracking of activities and expenses. Features activity planning with CRUD, expense logging, dashboard summaries and secure user authentication.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Handlebars.js', 'HTML', 'CSS', 'JavaScript', 'Passport.js'],
    highlights: [
      'Activity tracker with CRUD — to-do tasks, meals, workouts, meetings',
      'Expense tracker with income/expense logs and financial summaries',
      'Secure user authentication with Passport.js',
      'Deployed on Azure cloud service',
      'Accessibility guidelines followed throughout development',
    ],
    github: 'https://github.com/Yashodha8890/Web-Framework-Project',
    thesis: null,
    collaborative: true,
    badge: 'bg-blue-50 text-blue-600',
    color: 'border-blue-100',
  },
  {
    name: 'Daily Routine Tracker — Mobile App',
    type: 'Cross-platform Mobile App',
    period: '2024',
    domain: 'Productivity',
    description: 'A cross-platform mobile app built with React Native (Expo) and SQLite for offline data storage. Helps users plan, track and reflect on daily activities with local notifications and progress statistics.',
    techStack: ['React Native', 'Expo SDK 53+', 'SQLite', 'Expo Notifications', 'React Navigation', 'JavaScript'],
    highlights: [
      'Add, edit and delete daily routines with date-wise tracking',
      'Local push notifications for activity reminders',
      'Offline data storage with SQLite — works without internet',
      'Progress statistics and summaries dashboard',
      'Light/Dark mode support with secure login/logout',
    ],
    github: 'https://github.com/shammi22000/DailyRoutineTrackerNew',
    thesis: null,
    collaborative: true,
    badge: 'bg-purple-50 text-purple-600',
    color: 'border-purple-100',
  },
  {
    name: 'Personal Portfolio Website',
    type: 'Full Stack Web App',
    period: '2025',
    domain: 'Personal Branding',
    description: 'This portfolio website you are currently viewing, built with React, Vite, Tailwind CSS, Node.js and Express.js. Features a working contact form, dynamic components and deployed on Vercel and Render.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Resend', 'Vercel', 'Render'],
    highlights: [
      'Built entirely from scratch with React and Tailwind CSS',
      'Express.js backend with working contact form using Resend',
      'Dynamic components with useState for accordions and tab filtering',
      'Deployed frontend on Vercel and backend on Render',
      'Public GitHub repository with clean code structure',
    ],
    github: 'https://github.com/Yashodha8890/My_Portfolio',
    thesis: null,
    collaborative: false,
    badge: 'bg-indigo-50 text-indigo-600',
    color: 'border-indigo-100',
  },
  {
    name: 'Asian Delight Restaurant',
    type: 'Full Stack Web App',
    period: '2023 – 2024',
    domain: 'Restaurant / Hospitality',
    description: 'A full-stack restaurant website for a conceptual Asian restaurant built as a 4-member group project at HAMK. I was responsible for the admin panel, dynamic menu management and order handling. Built with PHP, MySQL, HTML, CSS, JavaScript and Bootstrap.',
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    highlights: [
      '👤 My contribution: Admin panel, food category & menu item management (CRUD)',
      '👤 My contribution: Order retrieval and management system from admin panel',
      '👤 My contribution: Dynamic restaurant menu loaded from MySQL database',
      '👤 My contribution: JavaScript form validations for food items and orders',
      'Table reservation and event booking system (team members)',
      'Member registration and login with different user levels (team members)',
      'Customer feedback and rating system (team members)',
      'Deployed on HAMK shell server',
    ],
    github: 'https://github.com/Yashodha8890/Web_Programming_Project',
    thesis: null,
    collaborative: true,
    badge: 'bg-red-50 text-green-600',
    color: 'border-red-100',
  },

  {
    name: 'Testing with Robot Framework - Jimms Website',
    type: 'Assignment - Testing project',
    period: '2024',
    domain: 'Automation Testing',
    description: 'UI test automation for Jimms.fi, a Finnish online computer store, built with Robot Framework and SeleniumLibrary on Chrome. The project covers manual test case design, automated end-to-end tests for key user flows, and regression testing against previously reported bugs. Set up as a reproducible Python virtual environment with pinned dependencies.',
    techStack: ['Robot Framework', 'SeleniumLibrary', 'Selenium WebDriver', 'Python', 'Chrome', 'Git'],
    highlights: [
      '👤 My contribution:',
      '• Set up an isolated Python 3.13 venv with pinned dependencies for reproducible test runs',
      '• Restructured the project into tests/, docs/ and results/ and documented setup in the README',
      '• Manual test case design and bug reporting',
      '• Executed the test suite',
      '• Updated the test case document with actual results and pass/fail status',
      'Automated tests: category landing pages, product search, add-to-cart link and icon, adding a product to the cart,logo navigation to home page, user registration form, price filter and sorting',
      'Element screenshots captured as test evidence, with HTML log and report generated on each run',      
    ],
    github: 'https://github.com/Yashodha8890/robot_framework_test_project_jimms_web',
    thesis: null,
    collaborative: true,
    badge: 'bg-red-50 text-green-600',
    color: 'border-red-100',
  },
]

function IndustryCard({ project }) {
  return (
    <div className={`bg-white border-2 ${project.color} rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow`}>
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-gray-100">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.emoji}</span>
            <div>
              <h3 className="text-lg font-bold text-gray-800 leading-tight">{project.name}</h3>
              <p className="text-sm text-blue-600 font-medium mt-0.5">{project.company}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${project.badge}`}>
              {project.category}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">
              {project.type}
            </span>
          </div>
        </div>
        <div className="flex gap-3 mt-2">
          <span className="text-xs text-gray-400">🏷 {project.domain}</span>
          <span className="text-xs text-gray-400">📅 {project.period}</span>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 py-4">
        <p className="text-sm text-gray-500 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-500 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-5 flex gap-2 flex-wrap">
        {project.storeLinks.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 py-1.5 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

function AcademicCard({ project }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`bg-white border ${project.color} rounded-xl p-6`}>
      <div className="flex justify-between items-start mb-1">
        <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
        <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
          <span className={`text-sm px-3 py-1 rounded-full ${project.badge}`}>
            {project.type}
          </span>
          {project.collaborative && (
            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-500">
              👥 Group Project
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-400 mt-0.5">{project.domain} · {project.period}</p>
      <p className="text-sm text-gray-500 leading-relaxed mt-3">{project.description}</p>

      {isOpen && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-sm font-medium text-gray-700 mb-2">Key Features:</p>
          <ul className="space-y-2">
            {project.highlights.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-500 leading-relaxed">
                <span className="text-blue-400 shrink-0 mt-0.5">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-3">
        {project.techStack.map((tech) => (
          <span key={tech} className="text-sm px-3 py-1 bg-gray-100 text-gray-500 rounded-full">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm text-blue-500 hover:text-blue-700 font-medium"
        >
          {isOpen ? '▲ Hide features' : '▼ Show features'}
        </button>
        <div className="flex gap-2">
          {project.thesis && (
            <a
              href={project.thesis}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 bg-amber-600 text-white rounded-full hover:bg-amber-700"
            >
              📄 Thesis →
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700"
          >
            GitHub →
          </a>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [activeTab, setActiveTab] = useState('industry')

  return (
    <section id="projects" className="px-16 py-20 bg-white border-b border-gray-200">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-3">
        Projects & Products
      </h2>
      <p className="text-gray-400 text-center text-base mb-8">
        Industry QA experience and academic development projects
      </p>

      <div className="flex gap-4 justify-center mb-12">
        <button
          onClick={() => setActiveTab('industry')}
          className={`text-base px-8 py-3 rounded-full border transition-all ${
            activeTab === 'industry'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300'
          }`}
        >
          🏢 Industry QA Projects
        </button>
        <button
          onClick={() => setActiveTab('academic')}
          className={`text-base px-8 py-3 rounded-full border transition-all ${
            activeTab === 'academic'
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300'
          }`}
        >
          🎓 Academic Projects · HAMK
        </button>
      </div>

      {activeTab === 'industry' && (
        <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">
          {industryProjects.map((project, index) => (
            <IndustryCard key={index} project={project} />
          ))}
        </div>
      )}

      {activeTab === 'academic' && (
        <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">
          {academicProjects.map((project, index) => (
            <AcademicCard key={index} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Projects