import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ChevronsRight,
  ShieldCheck,
  HeartHandshake,
  Target,
  Sparkles,
  Award,
  CheckCircle2,
  MapPin
} from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import GoogleReviews from '../components/GoogleReviews'
import { aboutDifferentiators } from '../data/servicesData'
import { social, whatsappUrl } from '../config/social'

const values = [
  {
    icon: ShieldCheck,
    title: '100% Transparency',
    desc: 'Zero unverified tie-ups, no hidden costs, and honest admission likelihood assessments for every applicant.'
  },
  {
    icon: Target,
    title: 'Personalised Advisory',
    desc: 'Every student profile is unique. We craft individualized study roadmaps rather than one-size-fits-all recommendations.'
  },
  {
    icon: HeartHandshake,
    title: 'Student-First Philosophy',
    desc: 'We prioritize the long-term career growth, well-being, and return on investment for the student and their family.'
  },
  {
    icon: Award,
    title: 'Integrity in Documentation',
    desc: 'Rigorous vetting of academic transcripts, financial affidavits, and SOP narratives ensures airtight compliance with visa rules.'
  }
]

const aboutPillars = [
  { icon: ShieldCheck, title: '100% Transparent', desc: 'Honest, ethical university advisory.' },
  { icon: HeartHandshake, title: 'Student-First', desc: 'Mentors invested in your career.' },
  { icon: MapPin, title: 'Devarayamjal & Virtual', desc: 'In-person or online counselling.' }
]

const teamMembers = [
  {
    name: 'Senior Study Abroad Advisor',
    role: 'Director & Principal Counsellor',
    bio: 'Experienced overseas education consultant specializing in US & UK university shortlisting, competitive admissions, and visa interview preparation.',
    linkedin: social.linkedin
  },
  {
    name: 'Senior Admissions & Visa Specialist',
    role: 'Lead Admissions Advisor',
    bio: 'Expert in Canadian SDS processing, Australian Subclass 500 visa documentation, GTE compliance, and education loan structuring.',
    linkedin: social.linkedin
  }
]

export default function About() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <SEO
        title="About VIC Overseas Education - Mission, Values & Team"
        description="Learn about VIC Overseas Education: our mission, transparent counselling values, student-first approach, and dedicated team guiding international students from Devarayamjal, Telangana."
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
              <span>About VIC Overseas</span>
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-[#FFFFFF] leading-[1.08]">
              Guiding ambitious minds
              <span className="block text-[#FCA5A5]">toward global horizons</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85">
              Founded with a commitment to integrity, VIC Overseas Education provides genuine, structured counselling to help Indian students navigate admissions and visas for premier global universities.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-2xl">
            {aboutPillars.map((item) => {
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

      {/* Our Story & Mission Section */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-shell grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-[#475569] leading-relaxed text-sm sm:text-base">
            <span className="eyebrow-pill">Our Story &amp; Mission</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              A Transparent Approach to Overseas Education
            </h2>
            <p>
              Applying for an international university is one of the most critical investments a student and their family will ever make. Too often, students encounter ambiguous advice, generic shortlists, and unexpected costs.
            </p>
            <p>
              VIC Overseas was established in Telangana to bring clarity, transparency, and personal accountability to study abroad consulting. We treat every application with the individual attention it deserves—ensuring students target institutions where they will genuinely thrive academically and professionally.
            </p>
            <p>
              Our mission is straightforward: to empower aspiring scholars with unbiased advice, high-standard test coaching, ethical document guidance, and seamless visa preparation across the USA, UK, Canada, Australia, New Zealand, and Europe.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold text-[#0F172A]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#B91C1C]" />
                Rooted in Telangana
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#B91C1C]" />
                Ethical &amp; Direct Advisory
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#B91C1C]" />
                Global Alumni Network
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="hero-haven editorial-grid-bg rounded-none border-t-2 border-t-[#FCA5A5] p-8 sm:p-9 text-white shadow-soft space-y-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-[#FFFFFF] text-[#172E6E] shadow-xs">
                <Sparkles size={22} />
              </div>
              <span className="eyebrow-pill-dark">Our Core Mission</span>
              <h3 className="font-display text-2xl font-bold text-white">Best Guidance for Bright Future</h3>
              <p className="text-sm leading-relaxed text-[#DBEAFE]/85">
                “To bridge the gap between Indian student potential and global academic excellence through honest mentorship, thorough preparation, and unyielding support.”
              </p>
              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#FCA5A5] font-semibold">
                <span>VIC Overseas Education</span>
                <span>Devarayamjal, Telangana</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values (4 Cards) */}
      <section className="section-pad bg-[#F3F6FC] editorial-dot-bg border-y border-[#DCE4F2]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow-pill !bg-white">
              <span>What We Stand For</span>
            </div>
            <h2 className="section-title">Our Guiding Values</h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base">
              The fundamental principles that guide every counselling conversation and university submission.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div
                  key={v.title}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="rect-card rect-card-accent p-7 shadow-xs hover:shadow-card hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-none bg-[#E8EEF9] border border-[#CBD7EC] text-[#172E6E] mb-5">
                      <Icon size={21} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{v.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569]">{v.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us (6 Differentiators) */}
      <section className="section-pad bg-[#FFFFFF]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow-pill">
              <span>The VIC Advantage</span>
            </div>
            <h2 className="section-title">Why Students &amp; Parents Trust Us</h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base">
              Key differentiators that make our counselling dependable and outcome-driven.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutDifferentiators.map((diff, i) => (
              <div
                key={diff.title}
                className="rect-card rect-card-accent p-6 shadow-xs hover:bg-[#F3F6FC] hover:shadow-card transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[#E8EEF9] border border-[#CBD7EC] font-display text-xs font-extrabold text-[#172E6E]">
                    0{i + 1}
                  </span>
                  <span className="h-[1px] w-10 bg-[#DCE4F2]" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{diff.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569]">{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Advisory Section */}
      <section className="section-pad bg-[#F3F6FC] editorial-dot-bg border-t border-[#DCE4F2]">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow-pill !bg-white">
              <span>Leadership &amp; Advisory</span>
            </div>
            <h2 className="section-title">Meet Our Counsellors</h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base">
              Dedicated overseas education specialists guiding your profile with personal accountability.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="rect-card rect-card-accent p-7 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-none bg-[#172E6E] text-[#FFFFFF] text-sm font-extrabold">
                      VIC
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A]">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#B91C1C]">{member.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#475569]">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE4F2]">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#172E6E] hover:text-[#B91C1C] transition"
                  >
                    <FaLinkedinIn size={14} />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global University Corridors Strip */}
      <section className="py-12 bg-[#FFFFFF] border-t border-[#DCE4F2]">
        <div className="container-shell text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B91C1C]">
            Global Application Corridors
          </p>
          <div className="mt-5 flex flex-wrap justify-center items-center gap-3 text-xs font-semibold text-[#172E6E]">
            <span className="px-4 py-2 rounded-full bg-[#F3F6FC] border border-[#DCE4F2]">USA Universities</span>
            <span className="px-4 py-2 rounded-full bg-[#F3F6FC] border border-[#DCE4F2]">UK Russell Group</span>
            <span className="px-4 py-2 rounded-full bg-[#F3F6FC] border border-[#DCE4F2]">Canadian DLIs</span>
            <span className="px-4 py-2 rounded-full bg-[#F3F6FC] border border-[#DCE4F2]">Australian Go8</span>
            <span className="px-4 py-2 rounded-full bg-[#F3F6FC] border border-[#DCE4F2]">European State Universities</span>
          </div>
        </div>
      </section>

      {/* Reviews Strip */}
      <section className="py-12 bg-[#F3F6FC] border-t border-[#DCE4F2]">
        <div className="container-shell">
          <GoogleReviews compact={true} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-pad page-header-haven text-white">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <p className="eyebrow-light">START WITH CONFIDENCE</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white">
            Experience the VIC Overseas Difference
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#DBEAFE]/85 leading-relaxed">
            Take the first step towards your international degree with mentors who put your career first.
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
