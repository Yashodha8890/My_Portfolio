import { useState } from 'react'

const companies = [
  {
    company: 'Calcey Technologies',
    location: 'Singapore / Sri Lanka',
    period: 'May 2022 – Jul 2023',
    totalDuration: '1 year 2 months',
    type: 'Project Based',
    color: 'border-blue-200',
    summary: 'Worked as a Senior QA Engineer across two client products — AiScout (sports technology) and DreamSave (NGO mobile banking). Progressed to a remote engagement for the Singapore branch, taking on broader ownership of test planning, automation and cross-platform quality.',
    highlights: [
      { icon: '📱', area: 'Mobile & Web', detail: 'Full lifecycle testing across Android, iOS and web platforms including UI revamp regression' },
      { icon: '🔄', area: 'Automation', detail: 'Built mobile automation test suite using WebdriverIO, TypeScript and Appium on real devices via BrowserStack' },
      { icon: '🔌', area: 'API & Database', detail: 'REST API testing with Postman, SQL-based database validation and cross-browser testing' },
      { icon: '⚡', area: 'Performance', detail: 'Concurrent-user testing and response-time checks' },
      { icon: '🔁', area: 'Agile', detail: 'Actively participated in Agile Scrum rituals — sprint planning, daily standups, sprint reviews and retrospectives, collaborating closely with developers and product teams' },
      { icon: '🌏', area: 'Remote Work', detail: 'Transitioned to remote Senior QA role for Singapore branch — managed independently across time zones' },
    ],
    roles: [
      {
        role: 'Senior Software QA Engineer (Remote)',
        period: 'Feb 2023 – Jul 2023',
        location: 'Singapore',
        testingTypes: ['Smoke', 'Regression', 'UI', 'API', 'Cross Browser', 'Mobile Automation'],
      },
      {
        role: 'Senior Software QA Engineer',
        period: 'May 2022 – Jan 2023',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'API', 'Database', 'Mobile', 'Regression'],
      },
    ],
  },
  
  {
    company: 'Digital Mobility Solutions Lanka (PickMe)',
    location: 'Sri Lanka',
    period: 'Apr 2018 – May 2022',
    totalDuration: '4 years 1 month',
    type: 'Product Based',
    color: 'border-green-200',
    summary: 'Longest tenure — grew from Software QA Engineer to Associate QA Lead at PickMe, Sri Lanka\'s leading ride-hailing platform. Took on increasing responsibility across test leadership, mentoring, automation and complex backend validation including microservices and event-driven architecture.',
    highlights: [
      { icon: '👥', area: 'Leadership', detail: 'Promoted to Associate QA Lead — planned testing activities, actively partcipated for the backlog refinement meetings with Product Owner and Scrum masters and tech leads, mentored QA engineers and communicated release risks to stakeholders' },
      { icon: '🏗️', area: 'Architecture Testing', detail: 'Microservices integration testing and Kafka event validation — tested a full backend migration from Kohana (PHP) to Go' },
      { icon: '☁️', area: 'Cloud Migration', detail: 'Tested web applications against server migration from Dialog servers to Google Cloud — validated system behaviour, data integrity and regression impact post-migration' },
      { icon: '📊', area: 'Data & Logs', detail: 'Used Kibana, Firebase and Metabase to investigate issues and validate backend data' },
      { icon: '🔧', area: 'Tools & Process', detail: 'X-Ray test management, Selenium + Java automation, Kafka, MQTT' },
      { icon: '🔁', area: 'Agile', detail: 'Actively participated in Agile Scrum rituals — sprint planning, daily standups, sprint reviews and retrospectives, collaborating closely with developers and product teams' },
      { icon: '📱', area: 'Full Platform', detail: 'Tested Driver App (Android/iOS), Registration Portal and Dispatcher Portal — full product suite coverage' },
    ],
    roles: [
      {
        role: 'Associate Software QA Lead',
        period: 'Jul 2021 – May 2022',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'Non-functional', 'Integration', 'Smoke', 'System', 'Regression', 'UAT', 'Exploratory'],
      },
      {
        role: 'Senior Software QA Engineer',
        period: 'Jul 2019 – Jun 2021',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'Non-functional', 'UI', 'Integration', 'Regression', 'Database'],
      },
      {
        role: 'Software QA Engineer',
        period: 'Apr 2018 – Jun 2019',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'UI', 'Integration', 'Smoke', 'Migration'],
      },
    ],
  },
  {
    company: 'Reservation Gateway (PVT) LTD',
    location: 'Sri Lanka',
    period: 'Jul 2015 – Apr 2018',
    totalDuration: '2 years 9 months',
    type: 'Project Based',
    color: 'border-purple-200',
    summary: 'Started career as a QA Intern and grew into a QA Analyst role at a B2B travel technology company. Gained strong foundations in the full testing lifecycle, SOAP API and XML validation, client coordination and Agile practices in the travel domain.',
    highlights: [
      { icon: '🚀', area: 'Career Start', detail: 'Began as a QA Intern, learning SDLC, STLC and Agile practices in a real product environment' },
      { icon: '✈️', area: 'Travel Domain', detail: 'Tested Bonotel — a B2B hotel reservation platform covering hotel/room creation, pricing, markups, discounts and availability management' },
      { icon: '🔌', area: 'API & Integration', detail: 'SOAP API testing with SoapUI, XML output verification and availability feed validation; defect tracking with Kibana and JIRA' },
      { icon: '🤝', area: 'Client Coordination', detail: 'Coordinated with clients during UAT, collaborated on testing activities and conducted client demonstrations' },
      { icon: '📋', area: 'Test Foundations', detail: 'Designed and executed test cases from SRS and requirement documents — built strong test design fundamentals' },
      { icon: '🔁', area: 'Agile', detail: 'Practiced Agile Scrum from early career — attended sprint planning, daily standups, sprint reviews and retrospectives; grew into conducting internal feature demonstrations' },
    ],
    roles: [
      {
        role: 'Quality Assurance Analyst',
        period: 'Jul 2017 – Apr 2018',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'Non-functional', 'Usability', 'Regression', 'Exploratory', 'Integration'],
      },
      {
        role: 'Associate Quality Assurance Analyst',
        period: 'Feb 2016 – Jul 2017',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'Smoke', 'Regression', 'Usability', 'Integration'],
      },
      {
        role: 'Quality Assurance Analyst · Intern',
        period: 'Jul 2015 – Feb 2016',
        location: 'Sri Lanka',
        testingTypes: ['Functional', 'Smoke', 'Usability', 'Web Testing'],
      },
    ],
  },
]

function CompanyCard({ company }) {
  const [showDetails, setShowDetails] = useState(false)
  const [openRoles, setOpenRoles] = useState([])

  const toggleRole = (index) => {
    setOpenRoles((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    )
  }

  return (
    <div className={`bg-white border ${company.color} rounded-xl p-6`}>

      {/* Company Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{company.company}</h3>
          <p className="text-sm text-gray-400 mt-0.5">{company.location} · {company.period}</p>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
          <span className={`text-sm px-3 py-1 rounded-full ${
            company.type === 'Product Based'
              ? 'bg-blue-50 text-blue-600'
              : 'bg-purple-50 text-purple-600'
          }`}>
            {company.type}
          </span>
          <span className="text-sm text-gray-400 font-medium">{company.totalDuration}</span>
        </div>
      </div>

      {/* Summary */}
      <p className="text-sm text-gray-500 leading-relaxed">{company.summary}</p>

      {/* Highlights */}
      {showDetails && (
        <div className="mt-4 space-y-2">
          {company.highlights.map((h, i) => (
            <div key={i} className="flex gap-3 text-sm text-gray-500">
              <span className="shrink-0">{h.icon}</span>
              <div>
                <span className="font-medium text-gray-700">{h.area} — </span>
                {h.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="mt-3 text-sm text-blue-500 hover:text-blue-700 font-medium"
      >
        {showDetails ? '▲ Show less' : '▼ Show highlights'}
      </button>

      {/* Roles Timeline */}
      <div className="border-t border-gray-100 mt-4 pt-4 flex flex-col gap-0">
        {company.roles.map((role, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1 shrink-0"></div>
              {index !== company.roles.length - 1 && (
                <div className="w-px flex-1 bg-gray-200 my-1"></div>
              )}
            </div>
            <div className="pb-4 flex-1">
              <p className="text-base font-medium text-gray-700">{role.role}</p>
              <p className="text-gray-400 text-sm">{role.location} · {role.period}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {role.testingTypes.slice(0, 3).map((type) => (
                  <span key={type} className="text-sm px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                    {type}
                  </span>
                ))}
                {role.testingTypes.length > 3 && (
                  <span
                    onClick={() => toggleRole(index)}
                    className="text-sm px-2 py-0.5 bg-gray-100 text-blue-400 rounded-full cursor-pointer hover:bg-blue-50"
                  >
                    +{role.testingTypes.length - 3} more
                  </span>
                )}
              </div>
              {openRoles.includes(index) && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {role.testingTypes.slice(3).map((type) => (
                    <span key={type} className="text-sm px-2 py-0.5 bg-blue-50 text-blue-500 rounded-full">
                      {type}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="px-16 py-20 bg-gray-50 border-b border-gray-200">

      <h2 className="text-3xl font-bold text-gray-800 text-center mb-3">
        Work Experience
      </h2>
      <p className="text-gray-400 text-center text-base mb-12">
        8 years of professional QA journey across 3 companies
      </p>

      <div className="grid grid-cols-2 gap-6 max-w-6xl mx-auto">
        {companies.map((company, index) => (
          <CompanyCard key={index} company={company} />
        ))}
      </div>

    </section>
  )
}

export default Experience