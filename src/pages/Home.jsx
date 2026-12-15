import { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  GraduationCap,
  Globe2,
  ShieldCheck,
  Compass,
  FileCheck2,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MapPin,
  Sparkles,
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

const heroPillars = [
  {
    icon: ShieldCheck,
    title: 'Transparent',
    desc: 'Honest, unbiased university guidance.'
  },
  {
    icon: HeartHandshake,
    title: 'Personalised',
    desc: 'Shortlists tailored to your profile.'
  },
  {
    icon: Clock,
    title: 'Flexible',
    desc: 'Devarayamjal office or virtual.'
  }
]

const arcAngles = [
  { rotate: -20, translateY: 48 },
  { rotate: -10, translateY: 12 },
  { rotate: 0, translateY: 0 },
  { rotate: 10, translateY: 12 },
  { rotate: 20, translateY: 48 }
]

function ServiceFigure({ index }) {
  // Custom clean editorial vector figures replacing boxed grid icons
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 120 84" className="w-24 h-16 shrink-0" fill="none" aria-hidden="true">
          <circle cx="44" cy="42" r="28" fill="#E8EEF9" />
          <circle cx="44" cy="42" r="19" stroke="#172E6E" strokeWidth="2.2" />
          <polygon points="44,27 50,42 44,57 38,42" fill="#C82828" />
          <circle cx="44" cy="42" r="3.5" fill="#FFFFFF" />
          <path d="M78 24H106M78 38H100M78 52H94" stroke="#1D3A8A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 1:
      return (
        <svg viewBox="0 0 120 84" className="w-24 h-16 shrink-0" fill="none" aria-hidden="true">
          <path d="M18 34L60 16L102 34L60 52L18 34Z" fill="#172E6E" />
          <path d="M32 42V60C32 60 44 68 60 68C76 68 88 60 88 60V42" stroke="#172E6E" strokeWidth="2.5" fill="#E8EEF9" />
          <path d="M96 37V58" stroke="#C82828" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="96" cy="61" r="4" fill="#C82828" />
        </svg>
      )
    case 2:
      return (
        <svg viewBox="0 0 120 84" className="w-24 h-16 shrink-0" fill="none" aria-hidden="true">
          <rect x="26" y="12" width="54" height="62" fill="#E8EEF9" stroke="#172E6E" strokeWidth="2.2" />
          <path d="M38 28H68M38 40H68M38 52H56" stroke="#172E6E" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="84" cy="58" r="16" fill="#C82828" />
          <path d="M77 58L82 63L92 52" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 3:
      return (
        <svg viewBox="0 0 120 84" className="w-24 h-16 shrink-0" fill="none" aria-hidden="true">
          <rect x="20" y="50" width="16" height="22" fill="#CBD7EC" />
          <rect x="44" y="38" width="16" height="34" fill="#1D3A8A" />
          <rect x="68" y="24" width="16" height="48" fill="#172E6E" />
          <rect x="92" y="14" width="14" height="58" fill="#C82828" />
          <path d="M16 73H110" stroke="#0D1B44" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 84" className="w-24 h-16 shrink-0" fill="none" aria-hidden="true">
          <rect x="24" y="14" width="52" height="58" fill="#172E6E" />
          <circle cx="50" cy="40" r="14" stroke="#FCA5A5" strokeWidth="2.2" />
          <path d="M36 40H64M50 26C54 31 54 49 50 54M50 26C46 31 46 49 50 54" stroke="#FCA5A5" strokeWidth="1.6" />
          <circle cx="84" cy="56" r="16" fill="#C82828" />
          <path d="M77 56L82 61L92 50" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [isHeroMuted, setIsHeroMuted] = useState(false)
  const [arcOffset, setArcOffset] = useState(0)
  const [arcPaused, setArcPaused] = useState(false)
  const heroVideoRef = useRef(null)
  const arcSectionRef = useRef(null)
  const dialSvgRef = useRef(null)
  const arcCardsRef = useRef([])
  const timelineWrapRef = useRef(null)
  const timelineFillRef = useRef(null)
  const timelineItemsRef = useRef([])
  const timelineNodesRef = useRef([])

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

  // GSAP continuous rotation + scroll-triggered entrance for the half-circle dial
  useEffect(() => {
    if (shouldReduceMotion || !dialSvgRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(dialSvgRef.current, {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      })
      if (arcSectionRef.current) {
        gsap.fromTo(
          dialSvgRef.current,
          { scale: 0.86, opacity: 0.35 },
          {
            scale: 1,
            opacity: 0.95,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: arcSectionRef.current,
              start: 'top 82%',
              once: true
            }
          }
        )
      }
    }, arcSectionRef)
    return () => ctx.revert()
  }, [shouldReduceMotion])

  // GSAP half-circle orbital animation for the 5 destination cards
  useEffect(() => {
    const cards = arcCardsRef.current.filter(Boolean)
    if (!cards.length) return
    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        const tilt = arcAngles[idx]
        const isCenter = idx === 2
        if (shouldReduceMotion) {
          gsap.set(card, {
            opacity: 1,
            scale: isCenter ? 1.06 : 1,
            rotation: tilt.rotate,
            y: tilt.translateY,
            x: 0
          })
        } else {
          gsap.fromTo(
            card,
            {
              opacity: 0.25,
              scale: 0.84,
              x: 42,
              rotation: tilt.rotate + 12,
              y: tilt.translateY + 26
            },
            {
              opacity: 1,
              scale: isCenter ? 1.08 : 0.98,
              x: 0,
              rotation: tilt.rotate,
              y: tilt.translateY,
              duration: 0.78,
              delay: idx * 0.055,
              ease: 'power3.out',
              overwrite: 'auto'
            }
          )
        }
      })
    }, arcSectionRef)
    return () => ctx.revert()
  }, [arcOffset, shouldReduceMotion])

  // GSAP ScrollTrigger progressive timeline — spine grows & milestones add step-by-step on scroll
  useEffect(() => {
    if (shouldReduceMotion || !timelineWrapRef.current) return
    const ctx = gsap.context(() => {
      if (timelineFillRef.current) {
        gsap.fromTo(
          timelineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.5
            }
          }
        )
      }

      timelineItemsRef.current.forEach((item, idx) => {
        if (!item) return
        const isLeft = idx % 2 === 0
        const node = timelineNodesRef.current[idx]

        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: isLeft ? -44 : 44,
            y: 24,
            scale: 0.95
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              toggleActions: 'play none none reverse'
            }
          }
        )

        if (node) {
          gsap.fromTo(
            node,
            {
              scale: 0.45,
              opacity: 0.2,
              backgroundColor: '#94A3B8'
            },
            {
              scale: 1,
              opacity: 1,
              backgroundColor: idx === homeHowItWorks.length - 1 ? '#C82828' : '#172E6E',
              duration: 0.5,
              ease: 'back.out(1.9)',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
              }
            }
          )
        }
      })
    }, timelineWrapRef)
    return () => ctx.revert()
  }, [shouldReduceMotion])

  // Auto-rotate destination cards smoothly along the semicircle
  useEffect(() => {
    if (shouldReduceMotion || arcPaused) return
    const timer = setInterval(() => {
      setArcOffset((prev) => (prev + 1) % destinations.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [shouldReduceMotion, arcPaused])

  const handleArcCardHover = (idx, entering) => {
    const card = arcCardsRef.current[idx]
    if (!card || shouldReduceMotion) return
    const tilt = arcAngles[idx]
    const isCenter = idx === 2
    gsap.to(card, {
      scale: entering ? 1.1 : isCenter ? 1.06 : 1,
      y: entering ? tilt.translateY - 12 : tilt.translateY,
      rotation: entering ? 0 : tilt.rotate,
      duration: 0.32,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }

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

  const topSixCountries = destinations.slice(0, 6)
  const arcCountries = Array.from({ length: 5 }, (_, idx) => {
    return destinations[(arcOffset + idx) % destinations.length]
  })

  const shiftArc = (delta) => {
    setArcOffset((prev) => (prev + delta + destinations.length) % destinations.length)
  }

  const handleOpenCountry = (country) => {
    setSelectedCountry(country)
    setModalOpen(true)
  }

  // Generate a full 360-degree ring of 120 radial tick marks so it rotates smoothly inside the clipped semicircle
  const tickMarks = Array.from({ length: 120 }, (_, i) => {
    const angleDeg = (i * 360) / 120
    const rad = (angleDeg * Math.PI) / 180
    const cx = 500
    const cy = 500
    const rInner = i % 5 === 0 ? 430 : 438
    const rOuter = 456
    return {
      x1: cx + rInner * Math.cos(rad),
      y1: cy + rInner * Math.sin(rad),
      x2: cx + rOuter * Math.cos(rad),
      y2: cy + rOuter * Math.sin(rad),
      major: i % 5 === 0
    }
  })

  return (
    <>
      <SEO
        title="VIC Overseas - Best Guidance for Bright Future | Study Abroad Consultancy"
        description="Best Guidance for Bright Future. Trusted study abroad consultancy guiding admissions, test prep, and student visas for USA, UK, Canada, Australia, Europe, Dubai, and Singapore."
      />

      {/* 1. HERO SECTION */}
      <section className="hero-haven editorial-grid-bg relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div
          className="pointer-events-none absolute -top-24 right-[10%] h-[520px] w-[520px] rounded-full bg-[#2563EB]/25 blur-3xl"
          aria-hidden="true"
        />
        {/* Decorative architectural corner lines */}
        <div className="pointer-events-none absolute top-6 left-6 h-10 w-10 border-t border-l border-[#FCA5A5]/30 hidden lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-6 right-6 h-10 w-10 border-b border-r border-[#FCA5A5]/30 hidden lg:block" aria-hidden="true" />

        <div className="container-shell relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Composition */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow-pill-dark"
            >
              <Sparkles size={12} className="text-[#FCA5A5]" />
              <span>Personalised Overseas Education & Visa Advisory</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.035em] text-[#FFFFFF] leading-[1.08]"
            >
              Make space for
              <span className="block text-[#FCA5A5]">your global future</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85"
            >
              Personalised study abroad counselling, university shortlisting, test prep, and student visa guidance across the <strong className="text-white font-semibold">USA, UK, Canada, Australia, Ireland, and Europe</strong>.
            </motion.p>

            {/* Signature Double-Circle Pill CTAs */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a href="#book-counselling" className="btn-cream-pill">
                <span>Book Your First Session</span>
                <span className="pill-icon">
                  <Calendar size={14} />
                </span>
              </a>

              <Link to="/destinations" className="btn-glass-pill">
                <span>Explore Destinations</span>
                <span className="pill-icon">
                  <ChevronsRight size={15} />
                </span>
              </Link>
            </motion.div>

            {/* 3 Frosted-Glass Feature Cards (Signature Hero Footer Trio) */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 grid gap-3 sm:grid-cols-3 max-w-xl"
            >
              {heroPillars.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="glass-card-warm px-4 py-3.5 flex items-start gap-2.5"
                  >
                    <Icon size={15} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{item.title}</p>
                      <p className="mt-1 text-[11px] leading-snug text-[#DBEAFE]/75">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Right Composition: Hero Video + Floating Interactive Frosted Destination Chip Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="relative mx-auto max-w-sm lg:max-w-md"
            >
              <div className="relative overflow-hidden rounded-none bg-[#0B1536] shadow-2xl border border-white/25 border-t-2 border-t-[#FCA5A5]">
                <div className="relative aspect-[9/16] w-full max-h-[500px] sm:max-h-[540px] mx-auto overflow-hidden bg-[#0B1536]">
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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1536]/95 via-transparent to-black/20" />
                </div>

                {/* Floating Mute / Unmute Button */}
                <button
                  type="button"
                  onClick={toggleHeroAudio}
                  aria-label={isHeroMuted ? 'Unmute video audio' : 'Mute video audio'}
                  className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 rounded-none bg-[#0B1536]/85 hover:bg-[#0B1536] text-white backdrop-blur-md px-3.5 py-1.5 text-xs font-bold border border-white/25 shadow-lg transition-transform active:scale-95 cursor-pointer"
                >
                  {isHeroMuted ? (
                    <>
                      <VolumeX size={14} className="text-[#FCA5A5]" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={14} className="text-emerald-400 animate-pulse" />
                      <span>Mute</span>
                    </>
                  )}
                </button>

                {/* Clean Editorial Caption Overlaid on Bottom (country tags removed) */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 glass-card-warm p-3.5">
                  <p className="text-[11px] font-semibold text-[#FFFFFF]">
                    “Every global journey starts with one clear conversation.”
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MOVING SEMICIRCLE SHOWCASE — Top Countries for Indian Students */}
      <section
        ref={arcSectionRef}
        className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-16 sm:pt-20 sm:pb-20"
        onMouseEnter={() => setArcPaused(true)}
        onMouseLeave={() => setArcPaused(false)}
      >
        <div className="container-shell">
          <div className="relative mx-auto max-w-4xl">
            {/* 5 GSAP-Animated Destination Cards Gliding Along the Semicircle */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 items-end justify-items-center pb-6 sm:pb-2 relative z-10">
              {arcCountries.map((country, idx) => {
                const isCenter = idx === 2
                return (
                  <button
                    key={`${country.slug}-${idx}`}
                    ref={(el) => {
                      arcCardsRef.current[idx] = el
                    }}
                    type="button"
                    onClick={() => handleOpenCountry(country)}
                    onMouseEnter={() => handleArcCardHover(idx, true)}
                    onMouseLeave={() => handleArcCardHover(idx, false)}
                    className={`group relative w-full max-w-[158px] aspect-[4/4.3] overflow-hidden rounded-none border-2 bg-[#0D1B44] shadow-soft transition-shadow duration-300 hover:z-20 hover:shadow-xl cursor-pointer will-change-transform ${
                      isCenter ? 'border-[#C82828] shadow-lg' : 'border-white'
                    } ${
                      idx === 4 ? 'col-span-2 sm:col-span-1 max-w-[180px] sm:max-w-[158px]' : ''
                    }`}
                  >
                    <img
                      src={country.image}
                      alt={country.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536]/85 via-[#0B1536]/15 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-left text-white">
                      <span className="font-display text-sm font-bold block leading-tight tracking-tight">
                        {country.name}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Continuously Rotating GSAP Radial SVG Tick-Mark Semicircle + BIG Centered Heading */}
            <div className="relative mx-auto max-w-3xl pt-12 sm:pt-20 pb-4 text-center overflow-hidden">
              <div
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[112%] max-w-[960px] h-[360px] sm:h-[420px] overflow-hidden"
                aria-hidden="true"
              >
                <svg
                  ref={dialSvgRef}
                  viewBox="0 0 1000 1000"
                  className="w-full h-auto opacity-90 will-change-transform"
                >
                  {tickMarks.map((t, i) => (
                    <line
                      key={i}
                      x1={t.x1}
                      y1={t.y1}
                      x2={t.x2}
                      y2={t.y2}
                      stroke={t.major ? '#1D3A8A' : '#B8C7E4'}
                      strokeWidth={t.major ? '2.2' : '1.4'}
                      strokeLinecap="round"
                    />
                  ))}
                </svg>
              </div>

              <div className="relative z-10 mx-auto max-w-2xl px-4">
                <div className="eyebrow-pill">
                  <Globe2 size={12} className="text-[#B91C1C]" />
                  <span>Popular Destinations</span>
                </div>

                <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.038em] text-[#0F172A] leading-[1.06]">
                  Top Countries for Indian Students
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                  Explore premier global education hubs. Click any country on the arc for admissions, tuition fees, top courses, and post-study work rights.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => shiftArc(-1)}
                    aria-label="Previous destination"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD7EC] bg-white text-[#172E6E] shadow-xs transition hover:bg-[#F3F6FC] cursor-pointer"
                  >
                    <ChevronLeft size={17} />
                  </button>

                  <Link to="/destinations" className="btn-sand-pill">
                    <span>Explore All Destinations</span>
                    <span className="pill-icon">
                      <ChevronsRight size={15} />
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => shiftArc(1)}
                    aria-label="Next destination"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD7EC] bg-white text-[#172E6E] shadow-xs transition hover:bg-[#F3F6FC] cursor-pointer"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS — INTERACTIVE TIMELINE */}
      <section className="section-pad bg-[#F3F6FC] border-y border-[#DCE4F2]">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="eyebrow-pill !bg-white">
                <Compass size={12} className="text-[#B91C1C]" />
                <span>How It Works</span>
              </div>
              <h2 className="section-title">
                Your Study Abroad Timeline
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#475569]">
              A clear, step-by-step milestone roadmap engineered to turn your international degree goal into confirmed admission and visa approval.
            </p>
          </div>

          {/* Scroll-Adding Vertical Alternating Timeline (GSAP ScrollTrigger) */}
          <div ref={timelineWrapRef} className="relative mt-14 mx-auto max-w-4xl">
            {/* Subtle background track spine */}
            <div
              className="pointer-events-none absolute top-2 bottom-2 left-6 md:left-1/2 md:-translate-x-1/2 w-[3px] bg-[#DCE4F2]"
              aria-hidden="true"
            />
            {/* Dynamic scroll-scrubbed progress spine that grows as you scroll */}
            <div
              ref={timelineFillRef}
              className="pointer-events-none absolute top-2 bottom-2 left-6 md:left-1/2 md:-translate-x-1/2 w-[3px] origin-top bg-gradient-to-b from-[#172E6E] via-[#1D3A8A] to-[#C82828] will-change-transform"
              aria-hidden="true"
            />

            <div className="space-y-8 md:space-y-12">
              {homeHowItWorks.map((st, i) => {
                const isLeft = i % 2 === 0
                return (
                  <div
                    key={st.step}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Milestone Content Panel — adds dynamically as you scroll */}
                    <div
                      ref={(el) => {
                        timelineItemsRef.current[i] = el
                      }}
                      className={`w-full md:w-[calc(50%-2.5rem)] pl-16 md:pl-0 will-change-transform ${
                        isLeft ? 'md:pr-4 md:text-right' : 'md:pl-4 md:text-left'
                      }`}
                    >
                      <div className="bg-white border-l-4 border-l-[#C82828] md:border-l-0 md:border-t-2 md:border-t-[#172E6E] p-6 sm:p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C82828]">
                          Step {st.step}
                        </span>
                        <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                          {st.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                          {st.description}
                        </p>
                      </div>
                    </div>

                    {/* Center Milestone Node — pops in as scroll line reaches it */}
                    <div
                      ref={(el) => {
                        timelineNodesRef.current[i] = el
                      }}
                      className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-5 md:top-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#172E6E] text-white font-display text-sm font-extrabold border-4 border-[#F3F6FC] shadow-md z-10 will-change-transform"
                      aria-hidden="true"
                    >
                      {st.step}
                    </div>

                    {/* Opposite spacer for desktop alternating layout */}
                    <div className="hidden md:block md:w-[calc(50%-2.5rem)]" aria-hidden="true" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW — BIG HEADING + EDITORIAL FIGURES + AUTO-LAYOUT */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-shell">
          <div className="text-center max-w-3xl mx-auto">
            <div className="eyebrow-pill">
              <GraduationCap size={12} className="text-[#B91C1C]" />
              <span>Our Services</span>
            </div>
            <h2 className="section-title">Comprehensive Study Abroad Services</h2>
            <div className="mt-4 flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-[1px] w-12 bg-[#CBD7EC]" />
              <span className="h-2 w-2 rotate-45 bg-[#C82828]" />
              <span className="h-[1px] w-12 bg-[#CBD7EC]" />
            </div>
            <p className="mt-4 text-[#475569] text-base sm:text-lg leading-relaxed">
              End-to-end guidance designed to simplify every phase of your international education journey.
            </p>
          </div>

          <div className="mt-12 auto-grid">
            {topServices.map((svc, i) => (
              <motion.article
                key={svc.title}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group flex flex-col justify-between bg-[#F8FAFC] border-t-2 border-t-[#172E6E] hover:border-t-[#C82828] p-7 transition-all duration-200 hover:bg-[#F3F6FC] hover:-translate-y-1 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <ServiceFigure index={i} />
                    <span className="font-display text-sm font-extrabold text-[#172E6E]/40">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{svc.desc}</p>
                </div>

                <Link
                  to={svc.anchor}
                  className="mt-6 pt-4 border-t border-[#DCE4F2] inline-flex items-center justify-between text-sm font-bold text-[#1D3A8A] group-hover:text-[#B91C1C] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowUpRight size={15} />
                </Link>
              </motion.article>
            ))}

            {/* Full Support Feature Card */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="hero-haven flex flex-col justify-between border-t-2 border-t-[#FCA5A5] p-7 text-white shadow-soft"
            >
              <div>
                <span className="eyebrow-pill-dark">Full Support</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white leading-snug">
                  Explore All Guidance Areas
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#DBEAFE]/80">
                  Including scholarships, education loans, forex assistance, and pre-departure accommodation support.
                </p>
              </div>

              <div className="mt-6">
                <Link to="/services" className="btn-cream-pill">
                  <span>View All Services</span>
                  <span className="pill-icon">
                    <ChevronsRight size={15} />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section className="section-pad bg-[#F3F6FC] border-y border-[#DCE4F2]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow-pill !bg-white">
              <span>Common Questions</span>
            </div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base">
              Clear answers regarding fees, eligibility, intakes, and student visas.
            </p>
          </div>

          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS */}
      <section id="reviews" className="section-pad scroll-mt-24 bg-[#FFFFFF]">
        <div className="container-shell">
          <GoogleReviews />
        </div>
      </section>

      {/* 7. FINAL CTA & COUNSELLING FORM */}
      <section id="book-counselling" className="section-pad scroll-mt-24 bg-[#F3F6FC] border-t border-[#DCE4F2]">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[.88fr_1.12fr]">
          {/* Left Column: Royal Blue Info Card */}
          <div className="hero-haven rounded-none border-t-2 border-t-[#FCA5A5] p-8 sm:p-10 text-white shadow-soft">
            <span className="eyebrow-pill-dark">Start Your Application</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Ready to start? Talk to a counsellor today.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85">
              Share your details for a 1-on-1 profile evaluation. Our senior advisors will help you evaluate universities, entry prerequisites, and post-study opportunities.
            </p>

            <div className="mt-7 space-y-3.5 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <span>Zero service charges for initial profile evaluation</span>
              </div>
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <span>Enquiries delivered directly to <strong className="text-[#FCA5A5] font-bold">apply@vicoverseas.com</strong></span>
              </div>
              <div className="flex items-start gap-3 text-sm font-medium text-white/90">
                <CheckCircle2 size={18} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <span>In-person sessions in Devarayamjal, Hyderabad or virtual Zoom counselling</span>
              </div>
            </div>

            <div className="mt-8 glass-card-warm p-5">
              <h4 className="font-bold text-white text-sm">Prefer an immediate chat?</h4>
              <p className="mt-1 text-xs text-[#DBEAFE]/80">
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

          {/* Right Column: LeadForm (Zoho Mail + WhatsApp) */}
          <div>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* 9. COMPACT VISIT OUR OFFICE STRIP */}
      <section className="bg-[#E8EEF9]/70 border-t border-[#CBD7EC] py-6">
        <div className="container-shell flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-white text-[#172E6E] shadow-xs border border-[#CBD7EC]">
              <MapPin size={20} />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B91C1C] block">
                Visit Our Office
              </span>
              <p className="text-sm font-bold text-[#0F172A]">
                Area: {officeContact.displayAddress}
              </p>
            </div>
          </div>

          <a
            href={officeContact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sand-pill !bg-white hover:!bg-[#F3F6FC]"
          >
            <span>Open in Google Maps</span>
            <span className="pill-icon">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
      </section>

      <CountryModal
        country={selectedCountry}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
