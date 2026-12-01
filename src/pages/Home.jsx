import { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Globe2,
  ShieldCheck,
  Compass,
  FileCheck2,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Volume2,
  VolumeX
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import FAQAccordion from '../components/FAQAccordion'
import CountryModal from '../components/CountryModal'
import GoogleReviews from '../components/GoogleReviews'
import LeadForm from '../components/LeadForm'
import { destinations } from '../data/destinations'
import { homeHowItWorks, homeFaqs } from '../data/servicesData'
import { whatsappUrl } from '../config/social'
import { officeContact } from '../data/contact'

const topServices = [
  {
    icon: Compass,
    title: 'Career & Course Counselling',
    desc: 'Align your personal strengths, academic background, and budget with high-growth global disciplines.',
    anchor: '/services#counselling'
  },
  {
    icon: GraduationCap,
    title: 'University Shortlisting',
    desc: 'Data-driven curation categorised into Ambitious, Moderate, and Safe target tiers for optimal success.',
    anchor: '/services#university-shortlisting'
  },
  {
    icon: FileCheck2,
    title: 'Application & SOP Assistance',
    desc: 'Professional storycrafting for SOPs, LOR reviews, and end-to-end deadline and document tracking.',
    anchor: '/services#application-assistance'
  },
  {
    icon: BookOpenCheck,
    title: 'IELTS, GRE & Test Prep',
    desc: 'Structured score-improvement strategies and practice frameworks for IELTS, TOEFL, PTE, GRE & GMAT.',
    anchor: '/services#test-preparation'
  },
  {
    icon: ShieldCheck,
    title: 'Student Visa & Mock Interviews',
    desc: 'Embassy file curation, financial proof vetting, and 1-on-1 consular interview simulations.',
    anchor: '/services#visa-guidance'
  }
]

export default function Home() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [isHeroMuted, setIsHeroMuted] = useState(false)
  const heroVideoRef = useRef(null)

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = false
      heroVideoRef.current.play().then(() => {
        setIsHeroMuted(false)
      }).catch(() => {
        if (heroVideoRef.current) {
          heroVideoRef.current.muted = true
          heroVideoRef.current.play().catch(() => {})
          setIsHeroMuted(true)
        }
      })
    }
  }, [])

  const toggleHeroAudio = () => {
    if (heroVideoRef.current) {
      const nextMuted = !heroVideoRef.current.muted
      heroVideoRef.current.muted = nextMuted
      setIsHeroMuted(nextMuted)
      if (!nextMuted) {
        heroVideoRef.current.play().catch(() => {})
      }
    }
  }

  // ONLY first 6 countries for Home
  const topSixCountries = destinations.slice(0, 6)

  const handleOpenCountry = (country) => {
    setSelectedCountry(country)
    setModalOpen(true)
  }

  return (
    <>
      <SEO
        title="VIC Overseas - Best Guidance for Bright Future | Study Abroad Consultancy"
        description="Best Guidance for Bright Future. Trusted study abroad consultancy guiding admissions, test prep, and student visas for USA, UK, Canada, Australia, Europe, Dubai, and Singapore."
      />

      {/* 1. HERO SECTION — Deep Indigo & Red-Orange Theme */}
      <section className="hero-indigo relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div
          className="pointer-events-none absolute -top-20 right-[8%] h-[460px] w-[460px] rounded-full bg-[#CF3828]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#3B2A9E]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-12">
          {/* Hero Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FF9A8B]/45 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF9A8B]"
            >
              <Globe2 size={14} />
              <span>Your Future Has No Borders</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-6 font-display text-4xl font-bold tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Your Global Education Journey Starts Here.
              <span className="block mt-2.5 text-[#FF9A8B] font-semibold">
                Best Guidance for Bright Future.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Expert, transparent guidance for course shortlisting, university applications, test preparation, and student visas across top global destinations including the <strong className="text-white">USA, UK, Canada, Australia, Europe, Dubai, and Singapore</strong>.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <a
                href="#book-counselling"
                className="btn-accent py-3.5 px-7 text-sm sm:text-base font-bold"
              >
                <span>Book Free Counselling</span>
                <ArrowUpRight size={17} />
              </a>

              <Link
                to="/destinations"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition hover:bg-white/20 hover:border-[#FF9A8B]"
              >
                <Globe2 size={18} className="text-[#FF9A8B]" />
                <span>Explore Destinations</span>
              </Link>
            </motion.div>

            {/* Accent divider note + Key trust bullets */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 pt-6 border-t border-white/15"
            >
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-white/75 uppercase mb-4">
                <span className="h-[2px] w-8 bg-[#CF3828]" />
                <span>Guiding students towards global opportunities</span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/85">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#FF9A8B]" />
                  100% Free Consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#FF9A8B]" />
                  Direct University Applications
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#FF9A8B]" />
                  Dedicated Visa Guidance
                </span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Banner (Video + Mute/Unmute Toggle) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-sm lg:max-w-md"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#130D36] shadow-2xl border-2 border-white/20 group">
                <div className="relative aspect-[9/16] w-full max-h-[520px] sm:max-h-[560px] mx-auto overflow-hidden bg-[#130D36]">
                  <video
                    ref={heroVideoRef}
                    src="/videos/vicoverseas_com_call_91085_60255.mp4"
                    autoPlay
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover"
                    aria-label="VIC Overseas Education Study Abroad video overview"
                  >
                    Your browser does not support the video tag.
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130D36]/90 via-transparent to-black/20" />
                </div>

                {/* Floating Mute / Unmute Button */}
                <button
                  type="button"
                  onClick={toggleHeroAudio}
                  aria-label={isHeroMuted ? 'Unmute video audio' : 'Mute video audio'}
                  className="absolute top-4 right-4 z-20 flex items-center gap-1.5 rounded-full bg-[#130D36]/85 hover:bg-[#130D36] text-white backdrop-blur-md px-3.5 py-1.5 text-xs font-bold border border-white/20 shadow-lg transition-transform active:scale-95 cursor-pointer"
                >
                  {isHeroMuted ? (
                    <>
                      <VolumeX size={15} className="text-[#FF9A8B]" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={15} className="text-emerald-400 animate-pulse" />
                      <span>Mute</span>
                    </>
                  )}
                </button>

                <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#FF9A8B] mb-1.5 border border-white/15">
                    <span>USA • UK • Canada • Australia • Europe</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">Empowering Dreams Worldwide</h3>
                  <p className="text-[11px] text-white/85">From profile evaluation to campus arrival • Call +91 91085 60255</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW — Architectural Border Grid */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">HOW WE HELP</p>
            <h2 className="section-title">Comprehensive Study Abroad Services</h2>
            <p className="mt-4 text-[#575273] text-sm sm:text-base leading-relaxed">
              End-to-end guidance designed to simplify each phase of your international application process.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5E1F2]">
            {topServices.map((svc, i) => {
              const Icon = svc.icon
              return (
                <motion.article
                  key={svc.title}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="group relative flex flex-col justify-between border-r border-b border-[#E5E1F2] bg-white p-7 transition-all duration-200 hover:bg-[#F7F5FE] hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EFFD] text-[#3B2A9E] group-hover:bg-[#CF3828]/15 group-hover:text-[#B52D1E] transition-colors duration-200">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#14102E]">{svc.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#575273]">{svc.desc}</p>
                  </div>

                  <Link
                    to={svc.anchor}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#3B2A9E] group-hover:text-[#B52D1E] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowUpRight size={15} className="text-[#B52D1E]" />
                  </Link>
                </motion.article>
              )
            })}

            {/* View All Services Cell */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="flex flex-col justify-between border-r border-b border-[#E5E1F2] bg-[#1E1550] p-7 text-white"
            >
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF9A8B]">
                  FULL SUPPORT
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">Explore All Guidance Areas</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  Including course selection, university shortlisting, forex card assistance, and post-landing student housing.
                </p>
              </div>

              <Link
                to="/services"
                className="btn-accent mt-6 inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-bold"
              >
                <span>View All Services</span>
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. TOP DESTINATIONS — Lavender-Grey Surface & Full-Bleed Image Cards */}
      <section className="section-pad bg-[#F4F2FA]">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow">WHERE WILL YOU GO?</p>
              <h2 className="section-title">Top Countries for Indian Students</h2>
              <p className="mt-3 max-w-xl text-[#575273] text-sm sm:text-base leading-relaxed">
                Explore premier global education hubs. Click on any country for admissions, top courses, and post-study work rights.
              </p>
            </div>
            <Link
              to="/destinations"
              className="btn-outline hidden md:inline-flex items-center gap-2 text-sm font-bold"
            >
              <span>Explore More Destinations</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* 6 Country Cards Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topSixCountries.map((c, i) => (
              <motion.button
                key={c.slug}
                type="button"
                onClick={() => handleOpenCountry(c)}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group relative h-[330px] w-full overflow-hidden rounded-xl bg-[#1E1550] text-left text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  width="400"
                  height="330"
                  loading={i < 3 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(0deg, rgba(19, 13, 54, 0.92) 0%, rgba(19, 13, 54, 0.25) 55%, rgba(19, 13, 54, 0.08) 100%)'
                  }}
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xl drop-shadow">{c.flag}</span>
                  <span className="rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-bold text-white">
                    {c.tuitionRange.split('/')[0]?.trim()}
                  </span>
                </div>

                {/* Bottom Details */}
                <div className="absolute left-6 right-16 bottom-6">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FF9A8B]">
                    STUDY DESTINATION • {c.region.toUpperCase()}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">{c.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80 line-clamp-2">
                    {c.summary}
                  </p>
                </div>

                {/* Circular Arrow */}
                <span className="absolute right-5 bottom-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/45 text-white transition-all duration-200 group-hover:bg-[#CF3828] group-hover:border-[#CF3828]">
                  <ArrowUpRight size={18} />
                </span>
              </motion.button>
            ))}
          </div>

          {/* Button leading to Destinations page */}
          <div className="mt-12 text-center">
            <Link
              to="/destinations"
              className="btn-primary inline-flex items-center gap-2 py-3.5 px-8 text-sm sm:text-base font-bold"
            >
              <span>Explore More Destinations (10+ Countries)</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — Architectural Roadmap Grid */}
      <section className="section-pad bg-[#F8F6FC] border-y border-[#E5E1F2]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">YOUR ROADMAP</p>
            <h2 className="section-title">How It Works</h2>
            <p className="mt-4 text-[#575273] text-sm sm:text-base leading-relaxed">
              A structured 5-step roadmap engineered to turn your global education ambition into confirmed university admission.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#D6D0E8]">
            {homeHowItWorks.map((st, i) => (
              <motion.div
                key={st.step}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`flex flex-col border-r border-b border-[#D6D0E8] bg-white p-6 ${
                  i === homeHowItWorks.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span className="font-display text-2xl font-bold text-[#B52D1E]">{st.step}</span>
                <h3 className="mt-3 text-base font-bold text-[#14102E]">{st.title}</h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#575273]">
                  {st.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOOGLE REVIEWS / SUCCESS STORIES */}
      <section id="reviews" className="section-pad scroll-mt-24 bg-white">
        <div className="container-shell">
          <GoogleReviews />
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="section-pad bg-[#F4F2FA] border-t border-[#E5E1F2]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="eyebrow">COMMON QUESTIONS</p>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="mt-3 text-[#575273] text-sm sm:text-base">
              Clear answers regarding fees, eligibility, intakes, and student visas.
            </p>
          </div>

          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 7. FINAL CTA BANNER & COUNSELLING FORM — Dark Indigo Details Card + Crisp Form */}
      <section id="book-counselling" className="section-pad scroll-mt-24 bg-white border-t border-[#E5E1F2]">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[.88fr_1.12fr]">
          {/* Left Column: Dark Indigo Card */}
          <div className="rounded-2xl bg-[#1E1550] p-8 sm:p-10 text-white shadow-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF9A8B]">
              START YOUR APPLICATION
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Ready to start? Talk to a counsellor today.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
              Share your details for a 1-on-1 profile evaluation. Our senior advisors will help you evaluate universities, entry prerequisites, and post-study opportunities.
            </p>

            <div className="mt-7 space-y-3.5 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FF9A8B] shrink-0 mt-0.5" />
                <span>Zero service charges for initial profile evaluation</span>
              </div>
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FF9A8B] shrink-0 mt-0.5" />
                <span>Enquiries delivered directly to <strong className="text-[#FF9A8B] font-bold">apply@vicoverseas.com</strong></span>
              </div>
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FF9A8B] shrink-0 mt-0.5" />
                <span>In-person sessions in Devarayamjal, Hyderabad or virtual Zoom counselling</span>
              </div>
            </div>

            {/* Instant WhatsApp alternative */}
            <div className="mt-8 rounded-xl bg-white/10 border border-white/15 p-5">
              <h4 className="font-bold text-white text-sm">Prefer an immediate chat?</h4>
              <p className="mt-1 text-xs text-white/75">
                Connect directly with our study abroad helpdesk on WhatsApp for instant guidance.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1fb858] hover:-translate-y-0.5"
              >
                <FaWhatsapp size={17} />
                <span>Chat on WhatsApp (+91 91085 60255)</span>
              </a>
            </div>
          </div>

          {/* Right Column: LeadForm */}
          <div>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* 8. COMPACT VISIT OUR OFFICE STRIP */}
      <section className="bg-[#F1EFFD] border-t border-[#E5E1F2] py-6">
        <div className="container-shell flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#3B2A9E] shadow-xs border border-[#E5E1F2]">
              <MapPin size={21} />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#B52D1E] block">
                VISIT OUR OFFICE
              </span>
              <p className="text-sm font-bold text-[#14102E]">
                Area: {officeContact.displayAddress}
              </p>
            </div>
          </div>

          <a
            href={officeContact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 py-2.5 px-5 text-xs font-extrabold uppercase tracking-wider"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Country Detail Modal */}
      <CountryModal
        country={selectedCountry}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
