import { useState, useMemo, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Search, ArrowRight, ArrowUpRight, ChevronsRight, Globe2, GraduationCap, ShieldCheck, Briefcase } from 'lucide-react'
import { useSearchParams, Link } from 'react-router-dom'
import SEO from '../components/SEO'
import CountryModal from '../components/CountryModal'
import { destinations } from '../data/destinations'

const regions = ['All', 'North America', 'United Kingdom', 'Europe', 'Australasia', 'Asia & Middle East']

const destinationHighlights = [
  { icon: Globe2, title: 'Global Corridors', desc: 'USA, UK, Canada, Australia & Europe.' },
  { icon: GraduationCap, title: 'All Degree Tiers', desc: 'Bachelors, Masters, MBA & STEM.' },
  { icon: Briefcase, title: 'Post-Study Rights', desc: 'OPT, Graduate Route & PGWP clarity.' }
]

export default function Destinations() {
  const shouldReduceMotion = useReducedMotion()
  const [searchParams] = useSearchParams()
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const countryParam = searchParams.get('country')
    if (countryParam) {
      const target = countryParam.toLowerCase()
      const match = destinations.find(
        (c) =>
          c.slug.toLowerCase() === target ||
          c.aliases?.some((a) => a.toLowerCase() === target)
      )
      if (match) {
        setSelectedCountry(match)
        setModalOpen(true)
      }
    }
  }, [searchParams])

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.toLowerCase()
    return destinations.filter((c) => {
      const matchesRegion =
        selectedRegion === 'All' || c.region === selectedRegion
      const matchesSearch =
        c.name.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.popularCourses.some((course) => course.toLowerCase().includes(q)) ||
        (c.includedCountries?.some(
          (sub) =>
            sub.name.toLowerCase().includes(q) ||
            sub.highlight.toLowerCase().includes(q)
        ) ?? false)
      return matchesRegion && matchesSearch
    })
  }, [selectedRegion, searchQuery])

  const handleOpenCountry = (country) => {
    setSelectedCountry(country)
    setModalOpen(true)
  }

  return (
    <>
      <SEO
        title="Study Destinations - USA, UK, Canada, Australia, NZ & Europe"
        description="Explore top global study destinations. Compare degree programs, top courses, post-study work rights, and visa criteria across leading countries."
      />

      {/* Warm Espresso-to-Golden-Amber Hero Header */}
      <section className="hero-haven editorial-grid-bg relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-18">
        <div
          className="pointer-events-none absolute -top-20 right-[8%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <div className="max-w-3xl">
            <div className="eyebrow-pill-dark">
              <Globe2 size={12} className="text-[#FCA5A5]" />
              <span>Global Study Destinations</span>
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-[#FFFFFF] leading-[1.08]">
              Find the right country
              <span className="block text-[#FCA5A5]">for your next chapter</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85">
              Compare premier education destinations across North America, Europe, Australasia, and Asia. Click any destination to explore tuition fees, top courses, intakes, and post-study work visas.
            </p>
          </div>

          {/* Search & Region Filter Bar */}
          <div className="mt-8 flex flex-col md:flex-row gap-3 max-w-3xl">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                placeholder="Search by country, course, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-none border border-white/25 bg-[#FFFFFF] py-3 pl-11 pr-4 text-sm text-[#0F172A] placeholder-[#64748B] shadow-sm focus:border-[#FCA5A5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FCA5A5]/40 transition"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {regions.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    selectedRegion === region
                      ? 'bg-[#FFFFFF] text-[#0D1B44] shadow-sm'
                      : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Frosted-Glass Feature Cards */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-2xl">
            {destinationHighlights.map((item) => {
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

      {/* Countries Editorial Grid */}
      <section className="section-pad bg-[#F3F6FC] editorial-dot-bg">
        <div className="container-shell">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#DCE4F2]">
            <p className="text-sm font-medium text-[#475569]">
              Showing <span className="text-[#0F172A] font-bold">{filteredDestinations.length}</span> study destinations
            </p>
            <span className="text-xs font-medium text-[#64748B]">Click any destination card for full admissions &amp; fee dossier</span>
          </div>

          {filteredDestinations.length === 0 ? (
            <div className="py-16 text-center rounded-none bg-white border border-[#DCE4F2] mt-8 p-8">
              <Globe2 size={40} className="mx-auto text-[#CBD7EC]" />
              <h3 className="mt-4 text-xl font-bold text-[#0F172A]">No destinations matched your search</h3>
              <p className="mt-2 text-sm text-[#475569]">Try clearing your search terms or selecting &lsquo;All&rsquo; regions.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedRegion('All')
                }}
                className="btn-sand-pill mt-6"
              >
                <span>Reset Filters</span>
                <span className="pill-icon">
                  <ChevronsRight size={14} />
                </span>
              </button>
            </div>
          ) : (
            <div className="mt-8 auto-grid">
              {filteredDestinations.map((c, i) => (
                <motion.button
                  key={c.slug}
                  type="button"
                  onClick={() => handleOpenCountry(c)}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="group rect-card rect-card-accent flex flex-col justify-between overflow-hidden text-left shadow-xs hover:shadow-card hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  {/* Full-bleed warm photo header */}
                  <div className="relative h-52 w-full overflow-hidden bg-[#0D1B44]">
                    <img
                      src={c.image}
                      alt={`${c.name} study destination`}
                      width="400"
                      height="208"
                      loading={i < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(0deg, rgba(11, 21, 54, 0.86) 0%, rgba(11, 21, 54, 0.15) 60%, transparent 100%)'
                      }}
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="text-xl drop-shadow">{c.flag}</span>
                      <span className="rounded-none bg-[#FFFFFF]/95 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#0D1B44] shadow-xs">
                        {c.code}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5]">
                        {c.region}
                      </span>
                      <h2 className="font-display text-2xl font-bold leading-tight">{c.name}</h2>
                    </div>
                  </div>

                  {/* Card Body (clean — country tags removed) */}
                  <div className="p-6 flex flex-col flex-1 justify-between w-full">
                    <div>
                      <p className="text-sm leading-relaxed text-[#475569] line-clamp-2">
                        {c.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#DCE4F2] flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#172E6E] group-hover:text-[#B91C1C] transition-colors">
                        <span>View Full Guide</span>
                        <ArrowUpRight size={15} />
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-none bg-[#E8EEF9] border border-[#CBD7EC] text-[#0D1B44] group-hover:bg-[#172E6E] group-hover:text-[#FFFFFF] group-hover:border-[#172E6E] transition-colors">
                        <ChevronsRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}

              {/* Trailing CTA Card so grid stays gap-free */}
              {filteredDestinations.length > 0 && filteredDestinations.length % 3 !== 0 && (
                <div
                  className={`hidden lg:flex flex-col justify-between rounded-none hero-haven editorial-grid-bg border-t-2 border-t-[#FCA5A5] p-8 text-white shadow-soft ${
                    filteredDestinations.length % 3 === 1 ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <div>
                    <span className="eyebrow-pill-dark">Personalised Shortlisting</span>
                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                      Exploring Another Country or Specialized Program?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#DBEAFE]/85 max-w-xl">
                      Speak 1-on-1 with our study abroad advisors to compare tuition budgets, scholarship eligibility, and post-study work visas tailored to your exact academic profile.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link to="/contact#book-counselling" className="btn-cream-pill">
                      <span>Book Free Counselling</span>
                      <span className="pill-icon">
                        <ChevronsRight size={15} />
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Espresso CTA Banner */}
      <section className="section-pad page-header-haven text-white">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <div className="eyebrow-pill-dark">
            <ShieldCheck size={12} className="text-[#FCA5A5]" />
            <span>Need Guidance?</span>
          </div>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-white">
            Not sure which country suits your profile?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#DBEAFE]/85 leading-relaxed">
            Every student has unique academic grades, financial goals, and career ambitions. Let our counsellors analyze your profile and match you with the best study destination.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link to="/contact#book-counselling" className="btn-cream-pill">
              <span>Book Profile Evaluation</span>
              <span className="pill-icon">
                <ArrowRight size={14} />
              </span>
            </Link>
            <a
              href="https://wa.me/919108560255?text=Hi%20VIC%20Overseas,%20I'm%20not%20sure%20which%20country%20to%20choose.%20Can%20you%20help%20me%20decide?"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-pill"
            >
              <span>Ask on WhatsApp</span>
              <span className="pill-icon">
                <ChevronsRight size={15} />
              </span>
            </a>
          </div>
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
