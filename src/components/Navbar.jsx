import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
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
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close drawer on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      style={{ backgroundColor: scrolled ? 'rgba(30, 21, 80, 0.97)' : 'rgba(30, 21, 80, 0.94)' }}
      className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-lg ${
        scrolled
          ? 'border-white/15 shadow-lg'
          : 'border-white/10'
      }`}
    >
      <div className="container-shell flex h-[72px] items-center justify-between gap-5">
        {/* Brand Emblem & Lockup */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 group"
          onClick={() => setOpen(false)}
          aria-label="VIC – Vidya International Consultants, home"
        >
          <span className="brand-mark-circle transition-transform duration-200 group-hover:scale-105">
            <img
              src="/images/vic-emblem-clean.png"
              alt=""
              width="40"
              height="40"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none gap-1 text-white">
            <strong className="font-display text-[21px] sm:text-[23px] font-extrabold tracking-[0.08em]">
              VIC
            </strong>
            <small className="text-[8px] sm:text-[9px] font-semibold tracking-[0.14em] text-white/75 uppercase">
              VIDYA INTERNATIONAL CONSULTANTS
            </small>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#FF9A8B]'
                    : 'text-white/85 hover:text-[#FF9A8B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[#CF3828]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            className="ml-4"
          >
            <Link
              to="/contact#book-counselling"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#1E1550] shadow-md transition hover:bg-[#F1EFFD] hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight size={15} className="text-[#B52D1E]" />
            </Link>
          </motion.div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close main navigation' : 'Open main navigation'}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/15 lg:hidden focus:outline-none focus:ring-2 focus:ring-[#FF9A8B]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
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
            className="overflow-hidden border-t border-white/10 bg-[#1E1550] shadow-2xl lg:hidden"
          >
            <div className="container-shell space-y-1 py-5">
              {links.map(([label, path], idx) => (
                <motion.div
                  key={path}
                  initial={shouldReduceMotion ? {} : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                >
                  <NavLink
                    to={path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-white/10 px-2 py-3.5 text-sm font-semibold transition ${
                        isActive
                          ? 'text-[#FF9A8B]'
                          : 'text-white/90 hover:text-[#FF9A8B]'
                      }`
                    }
                  >
                    <span>{label}</span>
                    <ArrowUpRight size={16} className="opacity-70" />
                  </NavLink>
                </motion.div>
              ))}

              <div className="pt-4 pb-2">
                <Link
                  to="/contact#book-counselling"
                  onClick={() => setOpen(false)}
                  className="btn-accent flex w-full items-center justify-center gap-2 py-3.5 text-center font-bold text-sm"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight size={16} />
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
  )
}
