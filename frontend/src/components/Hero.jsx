import profilePhoto from '../assets/profile.jpeg'

function Hero() {
  return (
    <section id="about" className="border-b border-gray-200"
      style={{background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 40%, #ffffff 100%)'}}>
      <div className="max-w-6xl mx-auto px-16 py-20 flex items-center gap-16">

        {/* Left — Photo */}
        <div className="shrink-0">
          <img
            src={profilePhoto}
            alt="Profile"
            className="w-72 h-72 rounded-full object-cover border-4 border-blue-100"
          />
        </div>

        {/* Right — Content */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Yashodha Amarasinghe
          </h1>

          <p className="text-blue-600 font-medium text-xl mb-4">
            Software QA Engineer · 8 Years Experience
          </p>

          <p className="text-gray-500 text-base leading-relaxed max-w-xl mb-6">
  Software quality assurance professional with 8 years of experience across 
  diverse industries — finance, sports technology, ride-hailing and travel. 
  Skilled in functional, regression, end-to-end, API, database, integration 
  and mobile testing, with hands-on experience in microservices and 
  event-driven architectures. Familiar with AI-assisted development tools 
  including Claude, GitHub Copilot and ChatGPT. Holder of two Bachelor's 
  degrees — BSc (Hons) in IT from SLIIT, Sri Lanka and BBA in Computer 
  Application from HAMK, Finland (2026). During my studies at HAMK, gained 
  hands-on experience in React, React Native, Node.js, Express and MongoDB, 
  and strengthened test automation skills with Robot Framework and Python. 
  ISTQB certified and Certified ScrumMaster. Based in Tampere with full 
  right to work in Finland. Open to QA Engineer and Junior Software Engineer 
  opportunities.
</p>
  

          <div className="flex gap-3 flex-wrap mb-8">
            <span className="text-sm px-4 py-1.5 rounded-full bg-blue-50 text-blue-600">
              📍 Tampere, Finland
            </span>
            <span className="text-sm px-4 py-1.5 rounded-full bg-green-50 text-green-700">
              ✅ Open to Work
            </span>
            <span className="text-sm px-4 py-1.5 rounded-full bg-amber-50 text-amber-700">
              🎓 BBA at HAMK · Completed
            </span>
          </div>

          <div className="flex gap-4">
            <a href="#projects"
              style={{backgroundColor: '#1e3a5f'}}
              className="text-white text-base px-8 py-3 rounded-lg hover:opacity-90">
              View My Work
            </a>
            <a href="/cv.pdf" download
              className="border-2 text-base px-8 py-3 rounded-lg hover:bg-gray-50"
              style={{borderColor: '#1e3a5f', color: '#1e3a5f'}}>
              Download CV
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero