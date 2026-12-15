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

      {/* Warm Espresso-to-Golden-Amber Hero */}
      <section className="hero-haven editorial-grid-bg relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-18">
        <div
          className="pointer-events-none absolute -top-20 right-[8%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <div className="max-w-3xl">
            <p className="eyebrow-light">GET IN TOUCH</p>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] text-[#FFFFFF] leading-[1.08]">
              Let’s talk about your
              <span className="block text-[#FCA5A5]">study abroad ambitions</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#DBEAFE]/85">
              Have questions about countries, test prep, universities, or visas? Connect directly with our advisory desk or visit our office in Devarayamjal, Hyderabad.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 max-w-2xl">
            <a href={`tel:${social.phoneTel}`} className="glass-card-warm px-4 py-3.5 flex items-start gap-2.5 hover:bg-white/15 transition">
              <Phone size={15} className="text-[#FCA5A5] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white leading-tight">Call Advisors</p>
                <p className="mt-1 text-[11px] text-[#DBEAFE]/80">{social.phoneDisplay}</p>
              </div>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="glass-card-warm px-4 py-3.5 flex items-start gap-2.5 hover:bg-white/15 transition">
              <FaWhatsapp size={15} className="text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white leading-tight">WhatsApp</p>
                <p className="mt-1 text-[11px] text-[#DBEAFE]/80">Instant Reply</p>
              </div>
            </a>
            <a href="mailto:apply@vicoverseas.com" className="glass-card-warm px-4 py-3.5 flex items-start gap-2.5 hover:bg-white/15 transition">
              <Mail size={15} className="text-[#FCA5A5] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white leading-tight">Admissions Email</p>
                <p className="mt-1 text-[11px] text-[#DBEAFE]/80">apply@vicoverseas.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Main Grid: Form + Contact Info */}
      <section id="book-counselling" className="section-pad scroll-mt-28 bg-[#FFFFFF]">
        <div className="container-shell grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Short Conversion Form */}
          <div className="lg:col-span-7">
            <div className="rect-card border-t-2 border-t-[#C82828] p-6 sm:p-10 shadow-soft">
              <span className="eyebrow-pill">Direct Enquiry</span>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Book Your Free Counselling Session
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-500">
                All enquiries delivered directly to <span className="font-semibold text-vic-purple">apply@vicoverseas.com</span>
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={44} />
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-vic-ink">Enquiry Received!</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-vic-ink">{submittedName || 'Student'}</strong>. Your consultation details have been delivered to <strong className="text-vic-purple">apply@vicoverseas.com</strong>. One of our senior advisors will contact you shortly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button onClick={() => setSent(false)} className="btn-outline">
                      Submit another enquiry
                    </button>
                    <a
                      href={submittedWhatsAppUrl || getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a]"
                    >
                      <FaWhatsapp size={18} />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Mobile Number (10-digit Indian) *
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
                          placeholder="9876543210"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              phone: sanitizeIndianPhoneInput(e.target.value)
                            }))
                          }
                          className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Email (@gmail.com or @yahoo.com) *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={form.email}
                        onChange={update}
                        className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Preferred Country
                      </label>
                      <select
                        name="country"
                        value={form.country}
                        onChange={update}
                        className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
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
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Course Level
                      </label>
                      <select
                        name="courseLevel"
                        value={form.courseLevel}
                        onChange={update}
                        className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                      >
                        <option value="Masters / Postgraduate">Masters / Postgraduate (MS / MA / MSc)</option>
                        <option value="Bachelors / Undergraduate">Bachelors / Undergraduate (BS / BA)</option>
                        <option value="MBA / Management">MBA / Management</option>
                        <option value="Doctorate / PhD">Doctorate / PhD</option>
                        <option value="PG Diploma / Certificate">Postgraduate Diploma</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Message / Study Plans (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us about your target intake, academic field, or specific questions..."
                      value={form.message}
                      onChange={update}
                      className="w-full rounded-none border border-[#CBD7EC] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#1D3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 transition"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary flex-1 justify-center py-3.5 text-base font-bold shadow-md hover:shadow-lg disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin mr-2" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Book Free Counselling Session</span>
                          <ArrowRight size={17} className="ml-1" />
                        </>
                      )}
                    </button>

                    <a
                      href={getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white py-3.5 px-5 text-sm font-extrabold shadow-sm transition"
                    >
                      <FaWhatsapp size={18} />
                      <span>Send on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Contact Details & Working Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Options Card — Warm Espresso Havenly Style */}
            <div className="hero-haven editorial-grid-bg rounded-none border-t-2 border-t-[#FCA5A5] p-6 sm:p-8 text-white shadow-soft">
              <span className="eyebrow-pill-dark">Direct Connect</span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">Direct Contact Options</h3>
              <div className="mt-5 space-y-3 text-sm">
                <a
                  href={`tel:${social.phoneTel}`}
                  className="glass-card-warm flex items-center gap-3.5 p-3.5 hover:bg-white/15 transition group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#FFFFFF] text-[#172E6E]">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="block text-[11px] text-[#FCA5A5] font-semibold">Call Our Advisors</span>
                    <strong className="text-white">{social.phoneDisplay}</strong>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-warm flex items-center gap-3.5 p-3.5 hover:bg-white/15 transition group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#25D366] text-white">
                    <FaWhatsapp size={20} />
                  </span>
                  <div>
                    <span className="block text-[11px] text-[#FCA5A5] font-semibold">WhatsApp Chat</span>
                    <strong className="text-white">+91 91085 60255 (Instant Reply)</strong>
                  </div>
                </a>

                <a
                  href="mailto:apply@vicoverseas.com"
                  className="glass-card-warm flex items-center gap-3.5 p-3.5 hover:bg-white/15 transition group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#FFFFFF] text-[#172E6E]">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="block text-[11px] text-[#FCA5A5] font-semibold">Admissions Email</span>
                    <strong className="text-white">apply@vicoverseas.com</strong>
                  </div>
                </a>
              </div>

              {/* Working Hours */}
              <div className="mt-6 pt-5 border-t border-white/15 flex items-start gap-3 text-xs sm:text-sm text-[#DBEAFE]/85">
                <Clock size={17} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Office Working Hours</strong>
                  <span>{officeContact.hours.weekdays}</span>
                  <span className="block">{officeContact.hours.saturday}</span>
                  <span className="block text-[#FCA5A5]/75 text-xs mt-0.5">{officeContact.hours.sunday}</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-6 pt-5 border-t border-white/15">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FCA5A5] mb-3">
                  Official Social Channels
                </p>
                <div className="flex gap-3">
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow VIC Overseas on Instagram"
                    className="flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-[#FFFFFF] hover:text-[#0D1B44] transition"
                  >
                    <FaInstagram size={15} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with VIC Overseas on LinkedIn"
                    className="flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-[#FFFFFF] hover:text-[#0D1B44] transition"
                  >
                    <FaLinkedinIn size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Address Card (Warm Sand Surface — Crisp Rectangle) */}
            <div className="rounded-none bg-[#E8EEF9]/65 p-6 border border-[#CBD7EC] border-t-2 border-t-[#C82828] space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-white border border-[#CBD7EC] text-vic-purple">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-vic-purple block">
                      OFFICE LOCATION
                    </span>
                    <h4 className="font-extrabold text-vic-ink text-base">
                      {officeContact.name}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      Area: {officeContact.area}, {officeContact.state} {officeContact.postalCode}
                    </p>
                  </div>
                </div>

                <a
                  href={officeContact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline shrink-0 inline-flex items-center gap-1.5 py-2 px-3 text-xs font-extrabold uppercase tracking-wider bg-transparent border-vic-purple/30 text-vic-purple hover:bg-white/80"
                >
                  <span>GET DIRECTIONS</span>
                  <ArrowRight size={13} />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-none border border-[#CBD7EC] h-48 bg-white">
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
          </div>
        </div>
      </section>

      {/* Mini FAQ Section */}
      <section className="section-pad bg-[#F3F6FC] editorial-dot-bg border-t border-[#DCE4F2]">
        <div className="container-shell max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="eyebrow-pill !bg-white">Quick Answers</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Frequently Asked Questions Before You Connect
            </h2>
          </div>

          <div className="grid gap-4">
            {miniFaqs.map((faq, idx) => (
              <div key={idx} className="rect-card rect-card-accent p-5 sm:p-6 shadow-xs">
                <h3 className="font-extrabold text-vic-ink text-base flex items-start gap-2.5">
                  <HelpCircle size={18} className="text-vic-purple shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
