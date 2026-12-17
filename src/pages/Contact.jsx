import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  HelpCircle
} from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { useSearchParams } from 'react-router-dom'
import SEO from '../components/SEO'
import FAQAccordion from '../components/FAQAccordion'
import { social, whatsappUrl, getWhatsAppUrl } from '../config/social'
import { officeContact } from '../data/contact'
import { destinations } from '../data/destinations'
import {
  sanitizeIndianPhoneInput,
  validateIndianPhone,
  validateAllowedEmail
} from '../utils/validation'

const miniFaqs = [
  {
    q: 'Do I need to make an appointment before visiting the office?',
    a: 'While walk-ins are welcomed, we strongly recommend scheduling a free consultation slot beforehand so that a dedicated country specialist is reserved exclusively for your session.'
  },
  {
    q: 'Can I do my counselling sessions virtually over Zoom or Google Meet?',
    a: 'Yes, absolutely! We conduct virtual 1-on-1 video consultations for students across India and abroad with screen-shared university shortlisting and document reviews.'
  },
  {
    q: 'What documents should I keep ready for my initial consultation?',
    a: 'Bring or keep ready your Class 10 & 12 marksheets, Bachelor’s semester transcripts/consolidated marksheet, updated resume, and any test score reports (IELTS/GRE) if already taken.'
  }
]

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const [searchParams] = useSearchParams()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    country: '',
    courseLevel: 'Masters / Postgraduate',
    message: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [submittedName, setSubmittedName] = useState('')
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('')

  // Pre-fill country if query param exists (e.g., /contact?country=uk or /contact?country=germany)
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
        setForm((prev) => ({ ...prev, country: match.name }))
      }
    }
  }, [searchParams])

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const buildWhatsAppMessage = () =>
    `Hi VIC Overseas! I would like to book a free counselling session:\n` +
    `Name: ${form.name || 'Student'}\n` +
    `Phone: ${form.phone || 'Not provided'}\n` +
    `Email: ${form.email || 'Not provided'}\n` +
    `Preferred Country: ${form.country || 'Not specified'}\n` +
    `Course Level: ${form.courseLevel}\n` +
    `Message: ${form.message || 'No additional message provided'}`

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

    const waLink = getWhatsAppUrl(buildWhatsAppMessage())
    setSubmittedName(form.name)
    setSubmittedWhatsAppUrl(waLink)
    setLoading(true)

    try {
      const endpoint = import.meta.env.VITE_LEAD_API_URL || '/api/send-enquiry'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          inquiryType: 'Contact Page Counselling Booking',
          name: form.name,
          phone: form.phone,
          email: form.email,
          country: form.country || 'Not specified',
          courseLevel: form.courseLevel,
          message: form.message || 'No additional message provided'
        })
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not send email right now.')
      }

      setSent(true)
      setForm({
        name: '',
        phone: '',
        email: '',
        country: '',
        courseLevel: 'Masters / Postgraduate',
        message: ''
      })
    } catch (err) {
      setError(
        err?.message ||
          'Could not send email right now. Please tap "Send on WhatsApp" below or call +91 91085 60255.'
      )
    } finally {
      setLoading(false)
    }
  }

  const customWhatsAppMsg = `Hi VIC Overseas! I would like to book a free counselling session.\nName: ${form.name || 'Student'}\nPreferred Country: ${form.country || 'To discuss'}\nLevel: ${form.courseLevel}`

  return (
    <>
      <SEO
        title="Contact VIC Overseas Education - Secunderabad, Telangana"
        description="Get in touch with VIC Overseas Education. Book a free study abroad counselling session via form, WhatsApp (+91 91085 60255), phone, or visit our Secunderabad office."
      />

      {/* 50 / 50 Vertical Split Contact Section — Fits in One Desktop Frame */}
      <section
        id="book-counselling"
        className="scroll-mt-24 grid lg:grid-cols-2 lg:min-h-[calc(100vh-114px)] border-b border-[#DCE4F2]"
      >
        {/* LEFT HALF: Deep Royal Blue — Title, Subtext, Contact Info & Social Handles */}
        <div className="hero-haven editorial-grid-bg relative overflow-hidden px-6 py-7 sm:px-10 lg:px-12 lg:py-8 flex flex-col justify-center text-white">
          <div
            className="pointer-events-none absolute -top-24 right-[-10%] h-[360px] w-[360px] rounded-full bg-[#2563EB]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-xl mx-auto lg:mx-0">
            <p className="eyebrow-light !py-1 !px-2.5 !text-[9px]">GET IN TOUCH</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[38px] font-extrabold tracking-[-0.03em] text-[#FFFFFF] leading-[1.08]">
              Let’s talk about your{' '}
              <span className="text-[#FCA5A5]">study abroad ambitions</span>
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#DBEAFE]/85">
              Connect directly with our advisory desk for countries, test prep, universities, or visas — or visit us in Devarayamjal, Hyderabad.
            </p>

            {/* Compact 2x2 Contact Info Grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <a
                href={`tel:${social.phoneTel}`}
                className="glass-card-warm flex items-center gap-3 p-3 hover:bg-white/15 transition"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#FFFFFF] text-[#172E6E]">
                  <Phone size={16} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] text-[#FCA5A5] font-semibold">Call Advisors</span>
                  <strong className="text-white truncate block">{social.phoneDisplay}</strong>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-warm flex items-center gap-3 p-3 hover:bg-white/15 transition"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#25D366] text-white">
                  <FaWhatsapp size={17} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] text-[#FCA5A5] font-semibold">WhatsApp Chat</span>
                  <strong className="text-white truncate block">Instant Reply</strong>
                </div>
              </a>

              <a
                href="mailto:apply@vicoverseas.com"
                className="glass-card-warm flex items-center gap-3 p-3 hover:bg-white/15 transition"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#FFFFFF] text-[#172E6E]">
                  <Mail size={16} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] text-[#FCA5A5] font-semibold">Admissions Email</span>
                  <strong className="text-white truncate block">apply@vicoverseas.com</strong>
                </div>
              </a>

              <a
                href={officeContact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-warm flex items-center gap-3 p-3 hover:bg-white/15 transition"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#FFFFFF] text-[#172E6E]">
                  <MapPin size={16} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] text-[#FCA5A5] font-semibold">Office Location</span>
                  <strong className="text-white truncate block">{officeContact.displayAddress}</strong>
                </div>
              </a>
            </div>

            {/* Working Hours + Social Handles Compact Footer */}
            <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-xs text-[#DBEAFE]/85">
                <Clock size={15} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-[11px]">Working Hours</strong>
                  <span>{officeContact.hours.summary}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with VIC Overseas on WhatsApp"
                  className="text-white/85 hover:text-[#25D366] transition-transform hover:scale-110"
                >
                  <FaWhatsapp size={20} />
                </a>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow VIC Overseas on Instagram"
                  className="text-white/85 hover:text-[#E4405F] transition-transform hover:scale-110"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with VIC Overseas on LinkedIn"
                  className="text-white/85 hover:text-[#60A5FA] transition-transform hover:scale-110"
                >
                  <FaLinkedinIn size={19} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT HALF: Clean White Panel — Compact Single-Frame Counselling Form */}
        <div className="bg-[#FFFFFF] px-6 py-7 sm:px-10 lg:px-12 lg:py-8 flex items-center justify-center">
          <div className="w-full max-w-xl border-t-4 border-t-[#C82828] bg-[#FFFFFF] p-5 sm:p-6 shadow-soft border border-[#DCE4F2]">
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow-pill !py-1 !px-2.5 !text-[9px]">Direct Enquiry</span>
              <span className="text-[11px] font-semibold text-vic-purple">apply@vicoverseas.com</span>
            </div>
            <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              Book Your Free Counselling Session
            </h2>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={38} />
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-vic-ink">Enquiry Received!</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-vic-ink">{submittedName || 'Student'}</strong>. Your consultation details have been delivered to <strong className="text-vic-purple">apply@vicoverseas.com</strong>.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button onClick={() => setSent(false)} className="btn-outline !py-2 !px-4 text-xs">
                    Submit another
                  </button>
                  <a
                    href={submittedWhatsAppUrl || getWhatsAppUrl(buildWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] !py-2 !px-4 text-xs"
                  >
                    <FaWhatsapp size={16} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
                {error && (
                  <div className="border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Mobile (10-digit Indian) *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-2.5 bg-[#E8EEF9] border border-r-0 border-[#CBD7EC] text-xs font-extrabold text-[#0D1B44]">
                        +91
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        placeholder="9876543210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: sanitizeIndianPhoneInput(e.target.value)
                          }))
                        }
                        className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Email (@gmail / @yahoo) *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="yourname@gmail.com"
                      value={form.email}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Preferred Country
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    >
                      <option value="">Select Target Country</option>
                      {destinations.map((d) => (
                        <option key={d.slug} value={d.name}>
                          {d.flag} {d.name}
                        </option>
                      ))}
                      <option value="Undecided / Open to Suggestion">Undecided / Open to Suggestion</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Course Level
                    </label>
                    <select
                      name="courseLevel"
                      value={form.courseLevel}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    >
                      <option value="Masters / Postgraduate">Masters / Postgraduate</option>
                      <option value="Bachelors / Undergraduate">Bachelors / Undergraduate</option>
                      <option value="MBA / Management">MBA / Management</option>
                      <option value="Doctorate / PhD">Doctorate / PhD</option>
                      <option value="PG Diploma / Certificate">Postgraduate Diploma</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Message (Optional)
                    </label>
                    <input
                      type="text"
                      name="message"
                      placeholder="Target intake, course, or question..."
                      value={form.message}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    />
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary flex-1 justify-center !py-3 text-sm font-bold shadow-md hover:shadow-lg disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="animate-spin mr-1.5" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Book Free Counselling</span>
                        <ArrowRight size={16} className="ml-1" />
                      </>
                    )}
                  </button>

                  <a
                    href={getWhatsAppUrl(buildWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white py-3 px-5 text-sm font-extrabold shadow-sm transition"
                  >
                    <FaWhatsapp size={17} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Office Map Strip */}
      <section className="bg-[#FFFFFF] py-12 border-b border-[#DCE4F2]">
        <div className="container-shell">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <span className="eyebrow-pill">Visit Us</span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                {officeContact.name} — {officeContact.displayAddress}
              </h2>
            </div>
            <a
              href={officeContact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline shrink-0 inline-flex items-center gap-2 py-2.5 px-4 text-xs font-extrabold uppercase tracking-wider"
            >
              <span>Open in Google Maps</span>
              <ArrowRight size={14} />
            </a>
          </div>
          <div className="overflow-hidden border border-[#CBD7EC] h-72 bg-[#F3F6FC]">
            <iframe
              title="VIC Overseas Education Devarayamjal Office Location Map"
              src={officeContact.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Dropdown FAQ Section */}
      <section className="section-pad bg-[#F3F6FC]">
        <div className="container-shell max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="eyebrow-pill !bg-white">Quick Answers</span>
            <h2 className="section-title">
              Frequently Asked Questions
            </h2>
          </div>

          <FAQAccordion items={miniFaqs} />
        </div>
      </section>
    </>
  )
}
