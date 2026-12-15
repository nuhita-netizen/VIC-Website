import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronsRight } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { social, whatsappUrl } from '../config/social'

const links = [
  ['Home', '/'],
  ['Destinations', '/destinations'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Contact', '/contact']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <div className="sticky top-0 z-40">
      {/* Top Thin White Announcement Strip */}
      <div className="bg-[#FFFFFF] border-b border-[#DCE4F2] text-[#0D1B44]">
        <div className="container-shell flex items-center justify-center gap-2 py-2 text-[11px] sm:text-xs font-medium text-center">
          <span className="text-[#475569]">Free 1-on-1 Study Abroad Profile Evaluation</span>
          <Link
            to="/contact#book-counselling"
            className="inline-flex items-center gap-0.5 font-bold text-[#0D1B44] underline underline-offset-2 hover:text-[#B91C1C] transition"
          >
            <span>Get Started Now</span>
            <ChevronsRight size={13} />
          </Link>
        </div>
      </div>

      {/* Main Deep Royal Blue Navbar */}
      <header
        style={{
          backgroundColor: scrolled ? 'rgba(11, 21, 54, 0.97)' : 'rgba(15, 31, 77, 0.95)'
        }}
        className={`border-b transition-all duration-300 backdrop-blur-lg ${scrolled ? 'border-white/15 shadow-lg' : 'border-white/10'
          }`}
      >
        <div className="container-shell flex h-[68px] items-center justify-between gap-4">
          {/* Left-Aligned Brand Logo & Wordmark */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 group"
            onClick={() => setOpen(false)}
            aria-label="VIC Overseas Education, home"
          >
            <span className="brand-mark-circle transition-transform duration-200 group-hover:scale-105">
              <img
                src="/images/vic-emblem-clean.png"
                alt=""
                width="34"
                height="34"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none text-white">
              <strong className="font-display text-[17px] sm:text-[18px] font-bold tracking-tight">
                VIC Overseas
              </strong>
              <small className="text-[8px] font-medium tracking-[0.16em] text-[#FCA5A5]/85 uppercase mt-0.5">
                Vidya International
              </small>
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center justify-center gap-2" aria-label="Primary">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${isActive
                    ? 'text-[#FCA5A5] font-semibold'
                    : 'text-white/85 hover:text-[#FCA5A5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] rounded-full bg-[#FCA5A5]"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Pills (Desktop) */}
          <div className="hidden lg:flex items-center justify-end gap-2.5 shrink-0">
            <Link
              to="/contact#book-counselling"
              className="btn-cream-pill !py-1.5 !pl-4 !pr-1.5 !text-xs"
            >
              <span>Book a Session</span>
              <span className="pill-icon !w-7 !h-7">
                <ChevronsRight size={14} />
              </span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with VIC Overseas on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[#25D366] hover:border-[#25D366] hover:text-white"
            >
              <FaWhatsapp size={16} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close main navigation' : 'Open main navigation'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 lg:hidden focus:outline-none focus:ring-2 focus:ring-[#FCA5A5]"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-white/10 bg-[#0B1536] shadow-2xl lg:hidden"
            >
              <div className="container-shell space-y-1 py-5">
                {links.map(([label, path], idx) => (
                  <motion.div
                    key={path}
                    initial={shouldReduceMotion ? {} : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                  >
                    <NavLink
                      to={path}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-white/10 px-2 py-3.5 text-sm font-medium transition ${isActive
                          ? 'text-[#FCA5A5] font-semibold'
                          : 'text-white/90 hover:text-[#FCA5A5]'
                        }`
                      }
                    >
                      <span>{label}</span>
                      <ChevronsRight size={15} className="opacity-70" />
                    </NavLink>
                  </motion.div>
                ))}

                <div className="pt-4 pb-2">
                  <Link
                    to="/contact#book-counselling"
                    onClick={() => setOpen(false)}
                    className="btn-cream-pill w-full justify-between !py-2 !pl-5 !pr-2"
                  >
                    <span>Book Free Counselling</span>
                    <span className="pill-icon">
                      <ChevronsRight size={15} />
                    </span>
                  </Link>
                </div>

                {/* Mobile Social Bar */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-around">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open VIC Overseas on WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#25D366] hover:border-[#25D366] transition"
                  >
                    <FaWhatsapp size={19} />
                  </a>
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open VIC Overseas on Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#E4405F] hover:border-[#E4405F] transition"
                  >
                    <FaInstagram size={18} />
                  </a>
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open VIC Overseas on LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition"
                  >
                    <FaLinkedinIn size={17} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  )
}
