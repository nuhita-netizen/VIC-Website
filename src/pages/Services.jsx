import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronsRight, CheckCircle2, Compass, ShieldCheck, BookOpenCheck, Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import ExamLeadForm from '../components/ExamLeadForm'
import { servicesSections, homeHowItWorks } from '../data/servicesData'
import { whatsappUrl } from '../config/social'

const navItems = [
  { id: 'counselling', label: 'Counselling' },
  { id: 'university-shortlisting', label: 'Shortlisting' },
  { id: 'application-assistance', label: 'Applications & SOPs' },
  { id: 'test-preparation', label: 'Test Prep' },
  { id: 'scholarships-funding', label: 'Scholarships' },
  { id: 'visa-guidance', label: 'Visa Filing' },
  { id: 'pre-departure', label: 'Pre-Departure' }
]

const servicePillars = [
  { icon: Compass, title: 'Personalised', desc: 'Roadmap matched to your exact profile.' },
  { icon: BookOpenCheck, title: 'Exam Coaching', desc: 'IELTS, TOEFL, PTE, GRE & Duolingo.' },
  { icon: ShieldCheck, title: 'Visa Readiness', desc: 'Consular mocks & financial vetting.' }
]

export default function Services() {
  const shouldReduceMotion = useReducedMotion()
  const location = useLocation()
  const [selectedExam, setSelectedExam] = useState('IELTS')
  const [activeAnchor, setActiveAnchor] = useState('counselling')

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      setActiveAnchor(targetId)
      setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 150)
    }
  }, [location.hash])

  const scrollToSection = (id) => {
    setActiveAnchor(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <SEO
        title="Study Abroad Services - University Shortlisting, SOPs & Visa Filing"
        description="Comprehensive study abroad services: career counselling, university selection (ambitious/moderate/safe), SOP & application filing, IELTS/GRE test prep, scholarships, loans, and student visas."
      />

      {/* Warm Espresso-to-Golden-Amber Hero */}
      <section className="hero-haven editorial-grid-bg relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-18">
        <div
          className="pointer-events-none absolute -top-20 right-[8%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <div className="max-w-3xl">
            <div className="eyebrow-pill-dark">
              <Sparkles size={12} className="text-[#FCA5A5]" />
              <span>Our Expertise</span>
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-[#FFFFFF] leading-[1.08]">
              End-to-end study abroad
              <span className="block text-[#FCA5A5]">guidance &amp; visa care</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85">
              From discovering your ideal career path to arriving on campus, our structured services eliminate ambiguity and maximize your admission and visa success.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#test-preparation" className="btn-cream-pill">
                <span>Book Exam Coaching</span>
                <span className="pill-icon">
                  <ChevronsRight size={15} />
                </span>
              </a>
              <Link to="/contact#book-counselling" className="btn-glass-pill">
                <span>Book Free Counselling</span>
                <span className="pill-icon">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-2xl">
            {servicePillars.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="glass-card-warm px-4 py-3.5 flex items-start gap-2.5">
                  <Icon size={15} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">{item.title}</p>
                    <p className="mt-1 text-[11px] leading-snug text-[#DBEAFE]/75">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sticky Jump-Menu Bar */}
      <div className="sticky top-[102px] z-30 border-b border-[#DCE4F2] bg-[#FFFFFF]/95 backdrop-blur-md shadow-xs">
        <div className="container-shell">
          <nav className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar" aria-label="Services jump menu">
            {navItems.map((item) => {
              const isActive = activeAnchor === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#172E6E] text-[#FFFFFF] shadow-xs'
                      : 'text-[#475569] hover:bg-[#F3F6FC] hover:text-[#0D1B44]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Anchored Alternating Cream / Off-White Services Sections */}
      <div>
        {servicesSections.map((sec, idx) => {
          const Icon = sec.icon
          const isEven = idx % 2 === 0
          return (
            <section
              key={sec.id}
              id={sec.id}
              className={`section-pad scroll-mt-40 border-b border-[#DCE4F2] ${
                isEven ? 'bg-[#FFFFFF]' : 'bg-[#F3F6FC]'
              }`}
            >
              <div className="container-shell">
                <div className={`grid gap-10 lg:grid-cols-12 items-center ${isEven ? '' : 'lg:grid-flow-dense'}`}>
                  {/* Left Column Content */}
                  <div className={`lg:col-span-7 ${isEven ? '' : 'lg:col-start-6'}`}>
                    <span className={`eyebrow-pill ${isEven ? '' : '!bg-white'}`}>
                      {sec.eyebrow}
                    </span>
                    <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
                      {sec.title}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                      {sec.shortDescription}
                    </p>

                    {/* Features checklist */}
                    <div className="mt-6 space-y-3">
                      {sec.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3 text-sm text-[#1E293B]">
                          <CheckCircle2 size={17} className="text-[#B91C1C] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Deliverable Box */}
                    <div className="mt-6 rounded-none bg-white border border-[#DCE4F2] border-l-2 border-l-[#C82828] p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 shadow-xs">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B91C1C]">
                          Key Outcome
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5">{sec.deliverables}</p>
                      </div>
                      <Link
                        to="/contact#book-counselling"
                        className="btn-sand-pill shrink-0 !py-1.5 !pl-4 !pr-1.5 !text-xs"
                      >
                        <span>Enquire</span>
                        <span className="pill-icon !w-7 !h-7">
                          <ChevronsRight size={13} />
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Column Visual / Interactive Card / Videos */}
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:col-start-1'}`}>
                    {sec.id === 'test-preparation' ? (
                      <div>
                        <ExamLeadForm
                          selectedExam={selectedExam}
                          onExamChange={(val) => setSelectedExam(val)}
                        />
                      </div>
                    ) : sec.id === 'visa-guidance' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-full max-w-[340px] rounded-none bg-white p-3 shadow-soft border border-[#DCE4F2] border-t-2 border-t-[#C82828]">
                          <div className="relative aspect-[9/16] w-full rounded-none overflow-hidden bg-[#0B1536] shadow-inner">
                            <video
                              src="/videos/VIC_OVERSEAS_EDUCATION_for_student_visas_call_91085_60255.mp4"
                              controls
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                              aria-label="VIC Overseas Education Student Visas guidance video"
                            >
                              Your browser does not support the video tag.
                            </video>
                          </div>
                          <div className="mt-3 px-2 pb-1">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-[#0F172A]">Student Visa Guidance</p>
                              <span className="rounded-none bg-[#E8EEF9] border border-[#CBD7EC] px-2.5 py-0.5 text-[10px] font-bold text-[#172E6E]">Sound On</span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#475569]">Click to play • Visa Advisory &amp; Mock Interview Prep</p>
                          </div>
                        </div>
                      </div>
                    ) : sec.id === 'scholarships-funding' ? (
                      <div className="flex flex-col items-center">
                        <div className="w-full max-w-[340px] rounded-none bg-white p-3 shadow-soft border border-[#DCE4F2] border-t-2 border-t-[#C82828]">
                          <div className="relative aspect-[9/16] w-full rounded-none overflow-hidden bg-[#0B1536] shadow-inner">
                            <video
                              src="/videos/vic_overseas_education.mp4"
                              controls
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                            >
                              Your browser does not support the video tag.
                            </video>
                          </div>
                          <div className="mt-3 px-2 pb-1">
                            <p className="text-xs font-bold text-[#0F172A]">VIC Overseas Guidance</p>
                            <p className="text-[11px] text-[#475569]">Video Guide • Scholarship &amp; Study Abroad</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        whileHover={shouldReduceMotion ? {} : { y: -4 }}
                        className="hero-haven editorial-grid-bg rounded-none border-t-2 border-t-[#FCA5A5] p-8 text-white shadow-soft"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-none bg-[#FFFFFF] text-[#172E6E] shadow-md mb-6">
                          <Icon size={26} />
                        </div>
                        <span className="eyebrow-pill-dark">Step 0{idx + 1}</span>
                        <h3 className="mt-4 font-display text-2xl font-bold text-white">Why This Matters</h3>
                        <p className="mt-2.5 text-sm text-[#DBEAFE]/85 leading-relaxed">
                          A systematic, detail-oriented approach prevents application delays and ensures your dossier stands out against thousands of global contenders.
                        </p>
                        <div className="mt-6 pt-5 border-t border-white/15">
                          <Link
                            to="/contact#book-counselling"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FCA5A5] hover:text-white transition"
                          >
                            <span>Discuss with a Mentor</span>
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* Process Timeline Section */}
      <section className="section-pad bg-[#F3F6FC] editorial-dot-bg">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow-pill !bg-white">
              <span>Chronological Roadmap</span>
            </div>
            <h2 className="section-title">The Complete Admission Timeline</h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base">
              From our first conversation to boarding your flight: a transparent 5-phase student journey.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {homeHowItWorks.map((st, i) => (
              <div
                key={st.step}
                className={`rect-card rect-card-accent p-6 flex flex-col justify-between shadow-xs ${
                  i === homeHowItWorks.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[#E8EEF9] border border-[#CBD7EC] font-display text-xs font-extrabold text-[#172E6E]">
                      {st.step}
                    </span>
                    <span className="h-[1px] w-8 bg-[#CBD7EC]" />
                  </div>
                  <h3 className="mt-4 font-bold text-[#0F172A] text-base">{st.title}</h3>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-pad page-header-haven text-white">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <p className="eyebrow-light">READY TO TAKE ACTION?</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white">
            Let’s build your study abroad application.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#DBEAFE]/85 leading-relaxed">
            Schedule a free initial counselling session with VIC Overseas to explore courses, university shortlists, and test preparation schedules.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link to="/contact#book-counselling" className="btn-cream-pill">
              <span>Book Free Consultation</span>
              <span className="pill-icon">
                <ArrowRight size={14} />
              </span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-pill"
            >
              <span>Chat on WhatsApp</span>
              <span className="pill-icon">
                <ChevronsRight size={15} />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
