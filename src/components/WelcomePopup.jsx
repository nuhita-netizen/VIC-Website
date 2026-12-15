import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { getWhatsAppUrl } from '../config/social'
import {
  sanitizeIndianPhoneInput,
  validateIndianPhone,
  validateAllowedEmail
} from '../utils/validation'

const SESSION_KEY = 'vic_welcome_popup_dismissed'

export default function WelcomePopup() {
  const shouldReduceMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    country: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return
    } catch {
      // ignore storage errors
    }
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      if (window.__lenis) window.__lenis.stop()
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      if (window.__lenis) window.__lenis.start()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const update = (e) => {
    const { name, value } = e.target
    if (name === 'phone') {
      setForm((prev) => ({ ...prev, phone: sanitizeIndianPhoneInput(value) }))
      return
    }
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const buildWhatsAppMessage = () =>
    `Hi VIC Overseas! I would like to book my free study abroad consultation:\n` +
    `Name: ${form.name || 'Student'}\n` +
    `Phone: +91 ${form.phone || 'Not provided'}\n` +
    `Email: ${form.email || 'Not provided'}\n` +
    `Preferred Destination: ${form.country || 'To discuss'}`

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      return setError('Please enter your full name.')
    }

    const phoneCheck = validateIndianPhone(form.phone)
    if (!phoneCheck.valid) {
      return setError(phoneCheck.error)
    }

    const emailCheck = validateAllowedEmail(form.email)
    if (!emailCheck.valid) {
      return setError(emailCheck.error)
    }

    setLoading(true)
    try {
      const endpoint = import.meta.env.VITE_LEAD_API_URL || '/api/send-enquiry'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          inquiryType: 'Welcome Popup Free Counselling',
          name: form.name.trim(),
          phone: `+91 ${phoneCheck.normalized}`,
          email: emailCheck.normalized,
          country: form.country || 'Not sure yet'
        })
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not send enquiry right now.')
      }

      setSent(true)
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // ignore
      }
    } catch (err) {
      setError(
        err?.message ||
          'Could not send email right now. Please tap WhatsApp below or call +91 91085 60255.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#091230]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-popup-title"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-lg bg-white border border-[#CBD7EC] border-t-4 border-t-[#C82828] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header Banner */}
            <div className="hero-haven px-6 py-5 text-white relative">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close popup"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FCA5A5]">
                <Sparkles size={12} />
                <span>Free Study Abroad Profile Evaluation</span>
              </div>
              <h2
                id="welcome-popup-title"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight pr-8"
              >
                Plan Your Global Degree Today
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#DBEAFE]/85">
                Get personalised university shortlisting &amp; scholarship guidance from VIC Overseas experts.
              </p>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto overscroll-contain" data-lenis-prevent>
              {sent ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold text-[#0F172A]">
                    Thank you! We received your request.
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Our senior counsellor will reach out to you shortly.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#1fb858] transition"
                    >
                      <FaWhatsapp size={16} />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-outline !py-2.5 !px-5 text-xs cursor-pointer"
                    >
                      Continue to Website
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={update}
                      placeholder="Your full name"
                      className="form-input !py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Indian Mobile Number (10 digits) *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 bg-[#E8EEF9] border border-r-0 border-[#CBD7EC] text-xs font-extrabold text-[#0D1B44]">
                        +91
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        value={form.phone}
                        onChange={update}
                        placeholder="9876543210"
                        className="form-input !mt-0 !py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Email (@gmail.com or @yahoo.com only) *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={update}
                      placeholder="yourname@gmail.com"
                      className="form-input !py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Preferred Destination
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={update}
                      className="form-input !py-2.5 text-sm"
                    >
                      <option value="">Select destination</option>
                      <option value="USA">USA</option>
                      <option value="UK">UK</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Europe">Europe</option>
                      <option value="Dubai (UAE)">Dubai (UAE)</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary flex-1 justify-center !py-3 text-xs sm:text-sm cursor-pointer disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Book Free Session</span>
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                    <a
                      href={getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb858] px-4 py-3 text-xs font-extrabold text-white transition"
                    >
                      <FaWhatsapp size={16} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
