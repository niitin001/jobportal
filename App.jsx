import { useState } from 'react'
import { jobs } from './data/jobs'

const skills = ['React', 'JavaScript', 'Node.js', 'MongoDB', 'UI Design']

const recommendedJobs = ['React Developer', 'Frontend Engineer', 'UI/UX Designer']

const companies = [
  'Google',
  'Microsoft',
  'Amazon',
  'Adobe',
  'Tesla',
  'Stripe',
]

const contactEmail = 'lodhinitin2005@gmail.com'
const whatsappNumber = '919755952808'

export default function JobPortalUI() {
  const [currentPage, setCurrentPage] = useState('Home')
  const [authMode, setAuthMode] = useState(null)
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [searchQuery, setSearchQuery] = useState('')
  const [locationQuery, setLocationQuery] = useState('')
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' })
  const [appliedJob, setAppliedJob] = useState(null)

  const filteredJobs = jobs.filter(
    (job) =>
      (job.role + job.company)
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) &&
      (locationQuery
        ? job.location.toLowerCase().includes(locationQuery.toLowerCase())
        : true)
  )

  const navItems = ['Home', 'Jobs', 'Companies', 'Dashboard', 'Contact']

  const handleNav = (page) => {
    setCurrentPage(page)
    setAuthMode(null)
    setMessage('')
  }

  const openAuth = (mode) => {
    setAuthMode(mode)
    setMessage('')
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAuthSubmit = (event) => {
    event.preventDefault()

    if (!formData.email || !formData.password) {
      setMessage('Please enter email and password.')
      return
    }

    if (authMode === 'signup' && !formData.name) {
      setMessage('Please enter your name.')
      return
    }

    setUser({ name: formData.name || 'Candidate', email: formData.email })
    setMessage(
      authMode === 'login'
        ? 'Logged in successfully. Welcome back!'
        : 'Account created successfully. Welcome!'
    )
    setAuthMode(null)
    setCurrentPage('Dashboard')
    setFormData({ name: '', email: '', password: '' })
  }

  const handleLogout = () => {
    setUser(null)
    setMessage('Logged out successfully.')
    setCurrentPage('Home')
  }

  const handleApply = (job) => {
    if (!user) {
      setMessage('Please login or signup to apply for jobs.')
      setAuthMode('login')
      return
    }

    setAppliedJob(`${job.role} at ${job.company}`)
    setMessage(`Applied for ${job.role} at ${job.company}. Good luck!`)
  }

  const handleContactChange = (field, value) => {
    setContactData((prev) => ({ ...prev, [field]: value }))
  }

  const handleContactSubmit = (event) => {
    event.preventDefault()

    if (!contactData.name || !contactData.email || !contactData.message) {
      setMessage('Please complete the contact form.')
      return
    }

    const body = `Name: ${contactData.name}\nEmail: ${contactData.email}\nMessage: ${contactData.message}`
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent('JobSphere Contact Message')}&body=${encodeURIComponent(body)}`
    const whatsappText = encodeURIComponent(`New message from ${contactData.name} (${contactData.email}):\n\n${contactData.message}`)
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappText}`

    window.open(whatsappUrl, '_blank')
    setTimeout(() => {
      window.open(mailto, '_blank')
    }, 200)

    setMessage('Your message is ready to send. A mail draft and WhatsApp chat were opened in new tabs.')
    setContactData({ name: '', email: '', message: '' })
    setCurrentPage('Home')
  }

  const renderPageContent = () => {
    switch (currentPage) {
      case 'Jobs':
        return (
          <section className="px-8 md:px-20 py-24">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-5xl font-black">Explore Jobs</h2>
                  <p className="text-gray-400 mt-4 text-lg">
                    Find your next role from the latest openings.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full md:w-auto">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search role or company"
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-5 py-4 text-white outline-none"
                  />
                  <input
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    placeholder="Location"
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-5 py-4 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job, index) => (
                    <div
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-[35px] p-8 shadow-2xl"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold">{job.role}</h3>
                          <p className="text-cyan-300 mt-2">{job.company}</p>
                        </div>
                        <span className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-300 text-sm">
                          {job.type}
                        </span>
                      </div>

                      <div className="mt-6 text-gray-400 flex justify-between">
                        <span>{job.location}</span>
                        <span>{job.salary}</span>
                      </div>

                      <button
                        onClick={() => handleApply(job)}
                        className="w-full mt-8 py-4 rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-[1.02] transition-all duration-300"
                      >
                        Apply Now
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full rounded-[35px] bg-white/5 border border-white/10 p-10 text-center text-gray-300">
                    No matching jobs found. Try changing your search.
                  </div>
                )}
              </div>
            </div>
          </section>
        )
      case 'Companies':
        return (
          <section className="px-8 md:px-20 py-24">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-5xl font-black">Top Hiring Companies</h2>
              <p className="text-gray-400 mt-4 text-lg">
                Trusted organizations with open roles and flexible hiring.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {companies.map((company, index) => (
                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-[35px] p-10 shadow-2xl"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 mb-8 flex items-center justify-center text-2xl font-bold">
                      {company[0]}
                    </div>
                    <h3 className="text-2xl font-bold">{company}</h3>
                    <p className="text-gray-400 mt-4">
                      Hiring talented candidates for impactful product and tech roles.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      case 'Dashboard':
        return (
          <section className="px-8 md:px-20 py-24">
            <div className="max-w-5xl mx-auto">
              {user ? (
                <div className="bg-white/5 border border-white/10 rounded-[40px] p-12 shadow-2xl">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h2 className="text-5xl font-black">Welcome, {user.name}</h2>
                      <p className="text-gray-400 mt-4 text-lg">
                        Your dashboard shows your recent activity and saved jobs.
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="px-6 py-3 rounded-2xl border border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 transition"
                    >
                      Logout
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8 mt-12 text-center">
                    <div className="bg-black/20 rounded-3xl p-8">
                      <h3 className="text-3xl font-bold">Applied</h3>
                      <p className="text-cyan-300 text-4xl mt-4">
                        {appliedJob ? '1' : '0'}
                      </p>
                    </div>
                    <div className="bg-black/20 rounded-3xl p-8">
                      <h3 className="text-3xl font-bold">Saved</h3>
                      <p className="text-cyan-300 text-4xl mt-4">3</p>
                    </div>
                    <div className="bg-black/20 rounded-3xl p-8">
                      <h3 className="text-3xl font-bold">Matches</h3>
                      <p className="text-cyan-300 text-4xl mt-4">92%</p>
                    </div>
                  </div>

                  {appliedJob && (
                    <div className="mt-12 rounded-[35px] border border-cyan-400/20 bg-cyan-500/10 p-8">
                      <h3 className="text-2xl font-semibold">Latest Activity</h3>
                      <p className="text-gray-300 mt-3">You applied to {appliedJob}.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white/5 border border-white/10 rounded-[40px] p-12 text-center shadow-2xl">
                  <h2 className="text-4xl font-bold">Please login to access your dashboard</h2>
                  <p className="text-gray-400 mt-4">Your personalized job activity will appear here.</p>
                  <button
                    onClick={() => openAuth('login')}
                    className="mt-10 px-8 py-4 rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-105 transition-all duration-300"
                  >
                    Login Now
                  </button>
                </div>
              )}
            </div>
          </section>
        )
      case 'Contact':
        return (
          <section className="px-8 md:px-20 py-24">
            <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[0.9fr_0.95fr]">
              <div className="rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-2xl">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Get in touch</p>
                <h2 className="mt-6 text-5xl font-black">Send your message directly to email and WhatsApp.</h2>
                <p className="mt-6 text-gray-400 text-lg leading-8">
                  Fill out the form and your message will be prepared for both your email inbox and WhatsApp chat.
                </p>
                <div className="mt-10 space-y-6 rounded-[30px] bg-black/20 p-8">
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="mt-2 text-lg font-semibold text-white">{contactEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">WhatsApp</p>
                    <p className="mt-2 text-lg font-semibold text-white">+91 97559 52808</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6 text-gray-300">
                    <p className="font-semibold text-white">How it works:</p>
                    <ul className="mt-4 space-y-2 list-disc pl-5 text-sm text-gray-300">
                      <li>Submit your details and message.</li>
                      <li>The app opens your email draft automatically.</li>
                      <li>It also opens a WhatsApp chat with your message ready.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-[40px] border border-white/10 bg-white/5 p-12 shadow-2xl">
                <h3 className="text-3xl font-bold">Send a Message</h3>
                <p className="text-gray-400 mt-3">We'll prepare the message for both channels so you can send it instantly.</p>
                <form className="mt-10 space-y-6" onSubmit={handleContactSubmit}>
                  <input
                    value={contactData.name}
                    onChange={(e) => handleContactChange('name', e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none focus:border-cyan-400"
                  />
                  <input
                    value={contactData.email}
                    onChange={(e) => handleContactChange('email', e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none focus:border-cyan-400"
                  />
                  <textarea
                    value={contactData.message}
                    onChange={(e) => handleContactChange('message', e.target.value)}
                    placeholder="Your message"
                    rows="6"
                    className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none resize-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-4 text-black font-bold hover:-translate-y-1 transition-all duration-300"
                  >
                    Send message via Email & WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </section>
        )
      default:
        return (
          <>
            <section className="px-8 md:px-20 py-24">
              <div className="max-w-7xl mx-auto grid gap-16 lg:grid-cols-[1.05fr_0.95fr] items-center">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 shadow-sm shadow-cyan-500/10">
                    <span>✨</span>
                    AI-driven hiring for modern teams
                  </div>

                  <div className="space-y-6">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
                      Launch your career with smarter job matching.
                      <span className="block bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Professional jobs, personalized for you.
                      </span>
                    </h1>
                    <p className="max-w-2xl text-gray-400 text-lg leading-8">
                      Upload your resume, let AI analyze your skills, and receive
                      tailored openings from top companies with one click.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.4fr_0.8fr]">
                    <button
                      onClick={() => handleNav('Jobs')}
                      className="rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 px-8 py-4 text-black font-bold shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1"
                    >
                      Browse Jobs
                    </button>
                    <button
                      onClick={() => openAuth('signup')}
                      className="rounded-3xl border border-white/10 bg-white/5 px-8 py-4 text-white transition hover:bg-white/10"
                    >
                      Create Account
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 text-center">
                      <p className="text-3xl font-black text-cyan-300">10K+</p>
                      <p className="mt-3 text-sm text-gray-400">Active jobs</p>
                    </div>
                    <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 text-center">
                      <p className="text-3xl font-black text-cyan-300">5K+</p>
                      <p className="mt-3 text-sm text-gray-400">Companies</p>
                    </div>
                    <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 text-center">
                      <p className="text-3xl font-black text-cyan-300">92%</p>
                      <p className="mt-3 text-sm text-gray-400">Match accuracy</p>
                    </div>
                  </div>

                  <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 mt-10">
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">Trusted by top brands</p>
                    <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-gray-300">
                      {companies.map((company) => (
                        <span key={company} className="rounded-2xl bg-black/20 px-4 py-2">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 rounded-[40px] bg-cyan-500/10 blur-3xl"></div>
                  <div className="relative rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h2 className="text-3xl font-bold">Latest Opportunities</h2>
                        <p className="text-gray-400">Hand-picked roles with strong hiring demand.</p>
                      </div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 text-black text-xl font-bold">
                        24
                      </div>
                    </div>

                    <div className="space-y-5">
                      {jobs.map((job, index) => (
                        <div
                          key={index}
                          className="rounded-[30px] border border-white/10 bg-black/20 p-6 hover:border-cyan-400/30 transition-all"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">{job.company}</p>
                              <h3 className="text-2xl font-semibold">{job.role}</h3>
                            </div>
                            <span className="rounded-2xl bg-cyan-500/10 px-4 py-2 text-cyan-300 text-sm">
                              {job.type}
                            </span>
                          </div>
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-gray-400">
                            <span>{job.location}</span>
                            <span>{job.salary}</span>
                          </div>
                          <button
                            onClick={() => handleApply(job)}
                            className="mt-6 w-full rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-4 text-black font-semibold hover:-translate-y-1 transition"
                          >
                            Apply Now
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="px-8 md:px-20 pb-24">
              <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-3">
                {[
                  {
                    title: 'Smart Matching',
                    description: 'AI matches your profile with relevant job openings instantly.',
                  },
                  {
                    title: 'Resume Insights',
                    description: 'Understand your skill strengths and get tailored recommendations.',
                  },
                  {
                    title: 'Fast Application',
                    description: 'Apply to top jobs in one click with a polished candidate profile.',
                  },
                ].map((feature, index) => (
                  <div key={index} className="rounded-[35px] border border-white/10 bg-white/5 p-10 shadow-2xl transition hover:-translate-y-2">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 text-xl font-bold text-black">
                      {index + 1}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-gray-400 leading-8">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="px-8 md:px-20 py-24">
              <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Resume Intelligence</p>
                  <h2 className="mt-5 text-5xl font-black leading-tight">
                    Give your resume a polished, professional edge.
                  </h2>
                  <p className="mt-6 text-gray-400 text-lg leading-8">
                    Upload in seconds and let AI highlight your best skills, key achievements, and matching opportunities.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2 mt-10">
                    {['Skill analysis', 'Role recommendations', 'Resume formatting', 'Company insights'].map((item) => (
                      <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                        <p className="text-cyan-300 text-sm uppercase tracking-[0.2em]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
                  <div className="border-2 border-dashed border-cyan-400/30 rounded-4xl p-10 text-center bg-black/20">
                    <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-r from-cyan-400 to-blue-500 text-5xl">
                      📄
                    </div>
                    <h3 className="text-3xl font-bold">Upload Resume</h3>
                    <p className="text-gray-400 mt-4 mb-8">PDF, DOC, DOCX Supported</p>
                    <input
                      type="file"
                      onChange={(e) => setSelectedFile(e.target.files[0])}
                      className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-gray-200 outline-none"
                    />
                    {selectedFile && (
                      <p className="mt-4 text-cyan-300">Selected: {selectedFile.name}</p>
                    )}
                    <button className="mt-8 w-full rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-4 text-black font-semibold hover:-translate-y-1 transition">
                      Analyze Resume
                    </button>
                  </div>

                  <div className="mt-10 rounded-[30px] bg-black/20 p-6">
                    <h3 className="text-2xl font-bold">Recommended Roles</h3>
                    <div className="mt-6 space-y-4">
                      {recommendedJobs.map((job) => (
                        <div key={job} className="rounded-3xl bg-white/5 p-4">
                          <h4 className="font-semibold">{job}</h4>
                          <p className="text-gray-400 text-sm">Based on your skills and experience.</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="px-8 md:px-20 pb-24">
              <div className="text-center mb-16">
                <h2 className="text-5xl font-black">Why Choose Us?</h2>
                <p className="text-gray-400 mt-4 text-lg">
                  Powerful hiring tools designed for serious job seekers and recruiters.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                {['AI Resume Analysis', 'One Click Apply', 'Verified Companies'].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[35px] border border-white/10 bg-white/5 p-10 shadow-2xl transition hover:-translate-y-2"
                  >
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 text-xl font-bold text-black">
                      {index + 1}
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{item}</h3>
                    <p className="text-gray-400 leading-8 text-lg">
                      Experience premium hiring with advanced AI analysis and fast applications.
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )
    }
  }

  return (
    <div className="bg-[#020617] min-h-screen text-white overflow-hidden font-sans">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute w-125 h-125 bg-cyan-500/20 blur-[140px] rounded-full -top-25 -left-25"></div>
        <div className="absolute w-100 h-100 bg-blue-500/20 blur-[140px] rounded-full -bottom-25 -right-25"></div>
      </div>

      <nav className="flex items-center justify-between px-8 md:px-20 py-6 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50 bg-black/20">
        <div>
          <h1 className="text-4xl font-black bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            JobSphere AI
          </h1>
          <p className="text-sm text-gray-400 mt-1">{user ? `Signed in as ${user.name}` : 'Explore jobs, apply, and manage your profile'}</p>
        </div>

        <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleNav(item)}
                className={`transition ${currentPage === item ? 'text-cyan-400 underline decoration-cyan-400/50 underline-offset-8' : 'hover:text-cyan-400'}`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          {!user ? (
            <>
              <button
                onClick={() => openAuth('login')}
                className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
              >
                Login
              </button>
              <button
                onClick={() => openAuth('signup')}
                className="px-5 py-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-105 transition-all duration-300"
              >
                Sign Up
              </button>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      {message && (
        <div className="mx-8 md:mx-20 mt-8 rounded-3xl border border-cyan-400/20 bg-white/5 px-6 py-4 text-cyan-200">
          {message}
        </div>
      )}

      {renderPageContent()}

      <footer className="border-t border-white/10 px-8 md:px-20 py-10 text-center text-gray-400">
        © 2026 JobSphere AI. All Rights Reserved.
      </footer>

      {authMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
          <div className="w-full max-w-xl rounded-[40px] bg-[#09101c] border border-white/10 p-10 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-black">{authMode === 'login' ? 'Login' : 'Create Account'}</h2>
                <p className="text-gray-400 mt-2">
                  {authMode === 'login'
                    ? 'Access your dashboard and apply to jobs.'
                    : 'Create a free account and start applying.'}
                </p>
              </div>
              <button
                onClick={() => setAuthMode(null)}
                className="text-gray-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <form onSubmit={handleAuthSubmit} className="space-y-6">
              {authMode === 'signup' && (
                <input
                  value={formData.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none"
                />
              )}
              <input
                value={formData.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                placeholder="Email Address"
                className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none"
              />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleFormChange('password', e.target.value)}
                placeholder="Password"
                className="w-full rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-3xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-4 text-black font-bold hover:scale-105 transition-all duration-300"
              >
                {authMode === 'login' ? 'Login' : 'Sign Up'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
